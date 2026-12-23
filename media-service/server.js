import http from 'node:http';
import { spawn } from 'node:child_process';
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { createReadStream, existsSync, mkdirSync, statSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { isIP } from 'node:net';
import { lookup } from 'node:dns/promises';

const PORT = Number(process.env.PORT || 8080);
const TOKEN = process.env.MEDIA_SERVICE_TOKEN || '';
const ALLOWED_HOSTS = (process.env.MEDIA_ALLOWED_SOURCE_HOSTS || '')
  .split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
const MAX_JOBS = Math.max(1, Number(process.env.MEDIA_MAX_CONCURRENT_JOBS || 2));
const MAX_DURATION = Math.max(60, Number(process.env.MEDIA_MAX_DURATION_SECONDS || 14400));
const JOB_TTL_MS = 8 * 60 * 60 * 1000;
const WORK_DIR = process.env.MEDIA_WORK_DIR || path.join(tmpdir(), 'dekho-media');
mkdirSync(WORK_DIR, { recursive: true });
const jobs = new Map();

function json(res, status, data) {
  const body = Buffer.from(JSON.stringify(data));
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8',
    'content-length': body.length, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
  res.end(body);
}
function readBody(req, max = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => { data += chunk; if (data.length > max) reject(new Error('Request too large.')); });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch { reject(new Error('Invalid JSON.')); } });
    req.on('error', reject);
  });
}
function authorized(req) {
  if (!TOKEN) return false;
  const supplied = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  const a = Buffer.from(supplied), b = Buffer.from(TOKEN);
  return a.length === b.length && timingSafeEqual(a, b);
}
function isPrivateAddress(ip) {
  if (ip === '::1' || ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe80:')) return true;
  if (ip.startsWith('::ffff:')) return isPrivateAddress(ip.slice(7));
  if (ip.startsWith('127.') || ip.startsWith('10.') || ip.startsWith('192.168.') || ip.startsWith('169.254.')) return true;
  const m = ip.match(/^172\.(\d+)\./); if (m && Number(m[1]) >= 16 && Number(m[1]) <= 31) return true;
  return ip === '0.0.0.0';
}
async function validateSource(raw) {
  let u;
  try { u = new URL(String(raw || '')); } catch { throw new Error('A valid media URL is required.'); }
  if (u.protocol !== 'https:' || u.username || u.password) throw new Error('Only HTTPS media URLs are accepted.');
  if (u.hostname === 'localhost' || u.hostname.endsWith('.localhost')) throw new Error('Local media hosts are blocked.');
  if (!ALLOWED_HOSTS.some(h => u.hostname.toLowerCase() === h || u.hostname.toLowerCase().endsWith('.' + h)))
    throw new Error('Media host is not allowlisted on the processing service.');
  if (isIP(u.hostname)) {
    if (isPrivateAddress(u.hostname)) throw new Error('Private network addresses are blocked.');
  } else {
    const records = await lookup(u.hostname, { all: true, verbatim: true });
    if (!records.length || records.some(r => isPrivateAddress(r.address)))
      throw new Error('Media host resolved to a non-public address.');
  }
  return u.toString();
}
function runProbe(sourceUrl) {
  return new Promise((resolve, reject) => {
    const child = spawn('ffprobe', ['-protocol_whitelist', 'https,tls,tcp,crypto,data', '-v', 'error', '-show_entries',
      'format=duration,size:stream=codec_type,width,height,codec_name', '-of', 'json', sourceUrl],
      { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error('Media inspection timed out.')); }, 30000);
    child.stdout.on('data', x => { out += x; if (out.length > 2_000_000) child.kill('SIGKILL'); });
    child.stderr.on('data', x => { err = (err + x.toString()).slice(-6000); });
    child.on('error', e => { clearTimeout(timer); reject(e); });
    child.on('close', code => {
      clearTimeout(timer);
      if (code !== 0) return reject(new Error('Could not inspect media: ' + (err.slice(-500) || 'unsupported media')));
      try {
        const meta = JSON.parse(out), video = (meta.streams || []).find(x => x.codec_type === 'video');
        if (!video?.height || !video?.width) throw new Error('No video stream found.');
        const duration = Number(meta.format?.duration || 0);
        if (duration > MAX_DURATION) throw new Error(`Video exceeds the ${MAX_DURATION}-second processing limit.`);
        const hasAudio = (meta.streams || []).some(x => x.codec_type === 'audio');
        if (!hasAudio) throw new Error('This source has no audio stream. A sound-enabled MP4 cannot be produced.');
        resolve({ width: Number(video.width), height: Number(video.height), duration,
          hasAudio, formatSize: Number(meta.format?.size || 0) });
      } catch (e) { reject(e); }
    });
  });
}
function qualities(meta) {
  const choices = [360, 480, 720, 1080, 1440, 2160].filter(h => h <= meta.height)
    .map(h => ({ value: String(h), label: `${h}p`, width: Math.round(meta.width * h / meta.height / 2) * 2, height: h }));
  choices.push({ value: 'best', label: 'Best', width: meta.width, height: meta.height });
  return choices;
}
function safeFilename(title, quality) {
  const base = String(title || 'dekho-video').normalize('NFKD').replace(/[^\w -]+/g, '')
    .trim().replace(/\s+/g, '-').slice(0, 90) || 'dekho-video';
  return `${base}-${quality === 'best' ? 'best' : quality + 'p'}.mp4`;
}
function startJob(sourceUrl, quality, title, meta) {
  const active = [...jobs.values()].filter(j => j.status === 'queued' || j.status === 'processing').length;
  if (active >= MAX_JOBS) throw new Error('The media processing queue is full. Try again shortly.');
  const id = randomUUID();
  const output = path.join(WORK_DIR, `${id}.mp4`);
  const height = quality === 'best' ? meta.height : Number(quality);
  if (!Number.isFinite(height) || height < 1 || height > meta.height) throw new Error('Requested quality is not available.');
  const filename = safeFilename(title, quality);
  const args = ['-hide_banner', '-loglevel', 'error', '-protocol_whitelist', 'https,tls,tcp,crypto,data', '-y', '-i', sourceUrl,
    '-map', '0:v:0', '-map', '0:a:0?', '-sn', '-dn'];
  if (quality !== 'best' && height < meta.height) args.push('-vf', `scale=-2:${height}:flags=lanczos`);
  args.push('-c:v', 'libx264', '-preset', 'veryfast', '-crf', '22', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', '-max_muxing_queue_size', '2048',
    '-progress', 'pipe:1', '-nostats', output);
  const job = { id, status: 'queued', stage: 'queued', progress: 0, error: '', output, filename,
    duration: meta.duration, createdAt: Date.now(), bytes: 0, child: null };
  jobs.set(id, job);
  queueMicrotask(() => {
    job.status = 'processing'; job.stage = 'processing';
    const child = spawn('ffmpeg', args, { stdio: ['ignore', 'pipe', 'pipe'] });
    job.child = child;
    let stderr = '', pending = '';
    child.stdout.on('data', chunk => {
      pending += chunk.toString();
      const lines = pending.split(/\r?\n/); pending = lines.pop() || '';
      for (const line of lines) {
        const [key, value] = line.split('=');
        if (key === 'out_time_ms' && job.duration > 0) {
          const seconds = Number(value) / 1_000_000;
          job.progress = Math.max(0, Math.min(99, seconds / job.duration * 100));
        }
        if (key === 'progress' && value === 'end') job.progress = 100;
      }
    });
    child.stderr.on('data', chunk => { stderr = (stderr + chunk.toString()).slice(-10000); });
    child.on('error', e => { job.status = 'failed'; job.stage = 'failed'; job.error = e.message; });
    child.on('close', code => {
      job.child = null;
      if (code === 0 && existsSync(output) && statSync(output).size > 0) {
        job.status = 'completed'; job.stage = 'completed'; job.progress = 100; job.bytes = statSync(output).size;
      } else {
        job.status = 'failed'; job.stage = 'failed'; job.error = stderr.slice(-1200) || `FFmpeg exited with code ${code}.`;
        try { if (existsSync(output)) unlinkSync(output); } catch {}
      }
    });
  });
  return id;
}
function publicJob(job) {
  return { jobId: job.id, status: job.status, stage: job.stage, progress: Math.round(job.progress),
    bytes: job.bytes || 0, error: job.error || '' };
}
function route(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (url.pathname === '/health' && req.method === 'GET') return json(res, 200, { ok: true, service: 'dekho-media', ffmpeg: true });
  if (!authorized(req)) return json(res, 401, { error: 'Unauthorized media service request.' });
  if (url.pathname === '/v1/qualities' && req.method === 'POST') {
    return readBody(req).then(async body => {
      const sourceUrl = await validateSource(body.sourceUrl), meta = await runProbe(sourceUrl);
      json(res, 200, { qualities: qualities(meta), source: { width: meta.width, height: meta.height,
        duration: meta.duration, hasAudio: meta.hasAudio } });
    }).catch(e => json(res, 400, { error: e.message }));
  }
  if (url.pathname === '/v1/jobs' && req.method === 'POST') {
    return readBody(req).then(async body => {
      const sourceUrl = await validateSource(body.sourceUrl), meta = await runProbe(sourceUrl);
      const quality = String(body.quality || '');
      if (quality !== 'best' && !qualities(meta).some(q => q.value === quality))
        return json(res, 400, { error: 'Selected quality is not available for this video.' });
      const jobId = startJob(sourceUrl, quality, body.title, meta);
      json(res, 202, { jobId, status: 'queued' });
    }).catch(e => json(res, 400, { error: e.message }));
  }
  const match = url.pathname.match(/^\/v1\/jobs\/([0-9a-f-]{36})(\/file)?$/i);
  if (match && req.method === 'GET') {
    const job = jobs.get(match[1]);
    if (!job || Date.now() - job.createdAt > JOB_TTL_MS) return json(res, 404, { error: 'Job not found or expired.' });
    if (match[2] === '/file') {
      if (job.status !== 'completed' || !existsSync(job.output)) return json(res, 409, { error: 'MP4 is not ready.' });
      const size = statSync(job.output).size;
      res.writeHead(200, { 'content-type': 'video/mp4', 'content-length': size,
        'content-disposition': `attachment; filename="${job.filename}"`, 'cache-control': 'no-store',
        'x-content-type-options': 'nosniff' });
      const stream = createReadStream(job.output); stream.on('error', () => res.destroy()); stream.pipe(res); return;
    }
    return json(res, 200, publicJob(job));
  }
  return json(res, 404, { error: 'Not found.' });
}
const server = http.createServer((req, res) => { Promise.resolve(route(req, res)).catch(e => {
  if (!res.headersSent) json(res, 500, { error: 'Internal media service error.' }); else res.destroy();
}); });
server.listen(PORT, '0.0.0.0', () => process.stdout.write(`Dekho media service listening on ${PORT}\n`));
setInterval(() => {
  for (const [id, job] of jobs) if (Date.now() - job.createdAt > JOB_TTL_MS && job.status !== 'processing') {
    try { if (existsSync(job.output)) unlinkSync(job.output); } catch {}
    jobs.delete(id);
  }
}, 10 * 60 * 1000).unref();
