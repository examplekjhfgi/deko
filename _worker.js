/* Dekho backend — Cloudflare Pages Functions
   Bindings: DB (D1 database "dekho-db"), VIDEOS (R2 bucket "dekho-videos")
   Auth: email+password (PBKDF2), session cookie (HttpOnly).
   Upload: authenticated multipart -> R2, served back with Range support. */

const SEC_HEADERS = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "cache-control": "no-store",
};
const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...SEC_HEADERS, ...headers },
  });
const err = (msg, status = 400) => json({ error: msg }, status);
const now = () => Math.floor(Date.now() / 1000);
const uid = (p = "") => p + crypto.randomUUID().replace(/-/g, "").slice(0, 20);

// Short-lived URL signatures let the isolated media service read private R2/KV
// objects without receiving a user's session cookie.
async function mediaSourceSignature(env, key, expires) {
  const secret = env.MEDIA_SOURCE_SECRET;
  if (!secret) throw new Error("MEDIA_SOURCE_SECRET is not configured.");
  const k = await crypto.subtle.importKey("raw", enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", k, enc.encode(`${key}:${expires}`));
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
}
async function verifyMediaSourceSignature(env, key, expiresText, signature) {
  const expires = Number(expiresText || 0);
  if (!Number.isSafeInteger(expires) || expires < now() || expires > now() + 21600 || !signature) return false;
  try {
    const expected = await mediaSourceSignature(env, key, expires);
    if (expected.length !== signature.length) return false;
    let diff = 0; for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
    return diff === 0;
  } catch (e) { return false; }
}
const mediaServiceUrl = env => String(env.MEDIA_SERVICE_URL || "").replace(/\/+$/, "");
async function mediaServiceFetch(env, path, init = {}) {
  const base = mediaServiceUrl(env);
  if (!base || !env.MEDIA_SERVICE_TOKEN) throw new Error("Media service is not configured.");
  const headers = new Headers(init.headers || {});
  headers.set("authorization", `Bearer ${env.MEDIA_SERVICE_TOKEN}`);
  if (init.body && !headers.has("content-type")) headers.set("content-type", "application/json");
  const options = { ...init, headers };
  if (!path.endsWith("/file")) options.signal = AbortSignal.timeout(55000);
  return fetch(base + path, options);
}
async function resolveMediaSourceUrl(request, env, row, ttlSeconds = 600) {
  const raw = String(row.url || "");
  const origin = new URL(request.url).origin;
  if (raw.startsWith("/api/media/")) {
    const key = decodeURIComponent(raw.slice("/api/media/".length));
    if (!/^[\w./-]+$/.test(key) || key.includes("..")) throw new Error("Invalid media key.");
    const expires = now() + ttlSeconds;
    const sig = await mediaSourceSignature(env, key, expires);
    return `${origin}${raw}?media_exp=${expires}&media_sig=${sig}`;
  }
  const u = new URL(raw);
  if (u.protocol !== "https:" || u.username || u.password) throw new Error("Only HTTPS media sources are supported.");
  const allowed = String(env.MEDIA_ALLOWED_SOURCE_HOSTS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
  if (u.hostname.toLowerCase() !== new URL(origin).hostname.toLowerCase() &&
      !allowed.some(h => u.hostname.toLowerCase() === h || u.hostname.toLowerCase().endsWith("." + h)))
    throw new Error("This media host is not in MEDIA_ALLOWED_SOURCE_HOSTS.");
  return u.toString();
}

const enc = new TextEncoder();
const toHex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
const fromHex = hex => new Uint8Array(hex.match(/.{2}/g).map(h => parseInt(h, 16)));
async function sha256(text) {
  return toHex(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}
async function hashPassword(password, saltHex) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: fromHex(saltHex), iterations: 100000, hash: "SHA-256" }, key, 256);
  return toHex(bits);
}
function randomHex(bytes = 32) {
  const a = new Uint8Array(bytes); crypto.getRandomValues(a); return toHex(a.buffer);
}
function sessionCookie(token, maxAge = 60 * 60 * 24 * 30, secure = true) {
  return `dekho_session=${token}; Path=/; HttpOnly;${secure ? " Secure;" : ""} SameSite=Lax; Max-Age=${maxAge}`;
}
const isHttps = request => new URL(request.url).protocol === "https:";
function getCookie(request, name) {
  const c = request.headers.get("cookie") || "";
  const m = c.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return m ? decodeURIComponent(m[1]) : null;
}
async function currentUser(request, env) {
  const token = getCookie(request, "dekho_session");
  if (!token || !env.DB) return null;
  const th = await sha256(token);
  const row = await env.DB.prepare(
    `SELECT u.id, u.name, u.email FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > ?`).bind(th, now()).first();
  return row || null;
}
async function startSession(env, userId) {
  const token = randomHex(32);
  await env.DB.prepare(
    "INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)")
    .bind(await sha256(token), userId, now() + 60 * 60 * 24 * 30, now()).run();
  return token;
}
const ADMIN_EMAILS_DEFAULT = "antonysmith73574@gmail.com,hishanto95@gmail.com,helloshanto95@gmail.com";
const isAdminEmail = (email, env) =>
  ((env && env.ADMIN_EMAILS) || ADMIN_EMAILS_DEFAULT).split(",")
    .map(x => x.trim().toLowerCase()).includes((email || "").toLowerCase());
const publicUser = (u, env) => u ? { id: u.id, name: u.name, email: u.email,
  isAdmin: isAdminEmail(u.email, env) } : null;
const rowToVideo = r => ({
  id: r.id, source: r.source, title: r.title, channel: r.channel, category: r.category,
  duration: r.duration, tags: r.tags, url: r.url, thumb: r.thumb,
  ytId: r.yt_id, bvId: r.bv_id, mediaUrl: r.media_url || '', views: r.views || '', age: r.age || '', downloadable: !!r.downloadable, exclusive: !!r.exclusive, desc: r.desc || '', visibility: r.visibility || 'public',
  ownerId: r.owner_id, createdAt: r.created_at, channelAvatar: r.channel_avatar || '',
});


/* Pure-JS MD5 (Workers subtle has no guaranteed MD5) — for Bilibili WBI signing */
function md5(input){
  const S=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
    4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K=[]; for(let i=0;i<64;i++) K[i]=Math.floor(Math.abs(Math.sin(i+1))*4294967296);
  const bytes=[...new TextEncoder().encode(input)];
  const bitLen=bytes.length*8;
  bytes.push(0x80);
  while(bytes.length%64!==56) bytes.push(0);
  for(let i=0;i<8;i++) bytes.push(Math.floor(bitLen/Math.pow(2,8*i))%256);
  let a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
  const rot=(x,c)=>((x<<c)|(x>>>(32-c)))|0;
  for(let off=0;off<bytes.length;off+=64){
    const M=[]; for(let i=0;i<16;i++)
      M[i]=bytes[off+i*4]|(bytes[off+i*4+1]<<8)|(bytes[off+i*4+2]<<16)|(bytes[off+i*4+3]<<24);
    let A=a0,B=b0,C=c0,D=d0;
    for(let i=0;i<64;i++){
      let F,g;
      if(i<16){ F=(B&C)|(~B&D); g=i; }
      else if(i<32){ F=(D&B)|(~D&C); g=(5*i+1)%16; }
      else if(i<48){ F=B^C^D; g=(3*i+5)%16; }
      else { F=C^(B|~D); g=(7*i)%16; }
      F=(F+A+K[i]+M[g])|0; A=D; D=C; C=B;
      B=(B+rot(F,S[i]))|0;
    }
    a0=(a0+A)|0; b0=(b0+B)|0; c0=(c0+C)|0; d0=(d0+D)|0;
  }
  return [a0,b0,c0,d0].map(n=>[0,8,16,24].map(sh=>((n>>>sh)&255).toString(16).padStart(2,"0")).join("")).join("");
}
async function bilibiliSearch(q, UA){
  const diag=[]; bilibiliSearch.diag=diag;
  const headers={ "user-agent":UA, "referer":"https://search.bilibili.com/",
    "accept":"application/json", "accept-language":"zh-CN,zh;q=0.9,en;q=0.8" };
  // 1) anonymous device cookies (buvid3/buvid4) — search risk-control wants these
  try{
    const spiR=await fetch("https://api.bilibili.com/x/frontend/finger/spi",{headers});
    diag.push("spi:"+spiR.status);
    const spi=await spiR.json().catch(()=>({}));
    if(spi?.data?.b_3) headers.cookie=`buvid3=${spi.data.b_3}; buvid4=${spi.data.b_4||""}`;
  }catch(e){}
  const mapList=list=>(list||[]).filter(v=>v.bvid).slice(0,24).map(v=>({
    id:"bi-"+v.bvid, source:"bilibili", bvId:v.bvid,
    title:String(v.title||"").replace(/<[^>]+>/g,""),
    channel:v.author||"Bilibili", category:"Bilibili",
    duration:v.duration||"", tags:(q+" bilibili").toLowerCase(),
    url:"", thumb:v.pic?(v.pic.startsWith("http")?v.pic:"https:"+v.pic):"",
    channelAvatar:v.upic?(v.upic.startsWith("http")?v.upic:"https:"+v.upic):"",
    ytId:"", downloadable:false, exclusive:false,
  }));
  // 2) plain endpoint with cookies
  try{
    const r=await fetch("https://api.bilibili.com/x/web-interface/search/type?search_type=video&page=1&keyword="+
      encodeURIComponent(q),{headers});
    const j=await r.json().catch(()=>({}));
    diag.push("plain:"+r.status+"/"+(j?.code??"?"));
    const vids=mapList(j?.data?.result);
    if(vids.length) return vids;
  }catch(e){ diag.push("plain:err"); }
  // 3) WBI-signed endpoint
  const navR=await fetch("https://api.bilibili.com/x/web-interface/nav",{headers});
  diag.push("nav:"+navR.status);
  const nav=await navR.json().catch(()=>({}));
  const img=nav?.data?.wbi_img?.img_url||"", sub=nav?.data?.wbi_img?.sub_url||"";
  const keyOf=u=>(u.split("/").pop()||"").split(".")[0];
  const rawKey=keyOf(img)+keyOf(sub);
  if(rawKey.length>=64){
  const tab=[46,47,18,2,53,8,23,32,15,50,10,31,58,3,45,35,27,43,5,49,33,9,42,19,29,28,14,39,12,38,41,13,
    37,48,7,16,24,55,40,61,26,17,0,1,60,51,30,4,22,25,54,21,56,59,6,63,57,62,11,36,20,34,44,52];
  const mixin=tab.map(i=>rawKey[i]).join("").slice(0,32);
  const params={keyword:q,page:"1",search_type:"video",wts:String(Math.floor(Date.now()/1000))};
  const query=Object.keys(params).sort().map(k=>
    `${encodeURIComponent(k)}=${encodeURIComponent(params[k].replace(/[!'()*]/g,""))}`).join("&");
  const wrid=md5(query+mixin);
  const r=await fetch(`https://api.bilibili.com/x/web-interface/wbi/search/type?${query}&w_rid=${wrid}`,
    {headers});
  const j=await r.json().catch(()=>({}));
  diag.push("wbi:"+r.status+"/"+(j?.code??"?"));
  const signed=mapList(j?.data?.result);
  if(signed.length) return signed;
  }

  // 4) Bilibili risk-controls datacenter IPs: fall back to web search indexes
  //    for bilibili.com/video pages. Results are real Bilibili videos and
  //    still play through the official Bilibili embed player.
  const stripTags=t=>String(t||"").replace(/<[^>]+>/g,"")
    .replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'")
    .replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim()
    .replace(/[_|-]\s*哔哩哔哩.*$/,"").replace(/\s*-\s*bilibili.*$/i,"");
  const fromPairs=pairs=>{
    const seen=new Set(), out=[];
    for(const [bv,title] of pairs){
      if(!bv||seen.has(bv)) continue; seen.add(bv);
      out.push({ id:"bi-"+bv, source:"bilibili", bvId:bv,
        title:stripTags(title)||"Bilibili Video", channel:"Bilibili",
        category:"Bilibili", duration:"", tags:(q+" bilibili").toLowerCase(),
        url:"", thumb:"", ytId:"", downloadable:false, exclusive:false });
      if(out.length>=24) break;
    }
    return out;
  };
  try{ // Bing RSS
    const r=await fetch("https://www.bing.com/search?format=rss&count=30&q="+
      encodeURIComponent("site:bilibili.com/video "+q),{headers:{"user-agent":UA}});
    const xml=await r.text();
    diag.push("bing:"+r.status+"/"+xml.length);
    const pairs=[];
    for(const m of xml.matchAll(/<item>[\s\S]*?<title>([\s\S]*?)<\/title>[\s\S]*?<link>([\s\S]*?)<\/link>/g)){
      const bv=(m[2].match(/BV[\w]{10}/)||[])[0];
      if(bv) pairs.push([bv,m[1]]);
    }
    const vids=fromPairs(pairs);
    if(vids.length) return vids;
  }catch(e){}
  try{ // DuckDuckGo HTML
    const r=await fetch("https://html.duckduckgo.com/html/?q="+
      encodeURIComponent("site:bilibili.com/video "+q),{headers:{"user-agent":UA}});
    const html=await r.text();
    diag.push("ddg:"+r.status+"/"+html.length);
    const pairs=[];
    for(const m of html.matchAll(/<a[^>]+class="result__a"[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)){
      let href=m[1].replace(/&amp;/g,"&");
      const uddg=href.match(/uddg=([^&]+)/);
      if(uddg) href=decodeURIComponent(uddg[1]);
      const bv=(href.match(/BV[\w]{10}/)||[])[0];
      if(bv) pairs.push([bv,m[2]]);
    }
    const vids=fromPairs(pairs);
    if(vids.length) return vids;
  }catch(e){}

  try{ // Brave search HTML
    const r=await fetch("https://search.brave.com/search?q="+
      encodeURIComponent("site:bilibili.com/video "+q)+"&source=web",
      {headers:{"user-agent":UA,"accept":"text/html"}});
    const html=await r.text();
    diag.push("brave:"+r.status+"/"+html.length);
    const pairs=[];
    for(const m of html.matchAll(/href="https:\/\/www\.bilibili\.com\/video\/(BV[\w]{10})[^"]*"[^>]*>([\s\S]{0,200}?)<\/a>/g))
      pairs.push([m[1],m[2]]);
    const vids=fromPairs(pairs);
    if(vids.length) return vids;
  }catch(e){ diag.push("brave:err"); }
  try{ // Mojeek
    const r=await fetch("https://www.mojeek.com/search?q="+
      encodeURIComponent("site:bilibili.com/video "+q),{headers:{"user-agent":UA}});
    const html=await r.text();
    diag.push("mojeek:"+r.status+"/"+html.length);
    const pairs=[];
    for(const m of html.matchAll(/href="https:\/\/www\.bilibili\.com\/video\/(BV[\w]{10})[^"]*"[^>]*>([\s\S]{0,200}?)<\/a>/g))
      pairs.push([m[1],m[2]]);
    const vids=fromPairs(pairs);
    if(vids.length) return vids;
  }catch(e){ diag.push("mojeek:err"); }
  try{ // Generic: any BV id mentioned in Brave results
    const r=await fetch("https://search.brave.com/search?q="+
      encodeURIComponent("bilibili "+q)+"&source=web",
      {headers:{"user-agent":UA,"accept":"text/html"}});
    const html=await r.text();
    const pairs=[];
    for(const m of html.matchAll(/BV[\w]{10}/g)) pairs.push([m[0],q+" — Bilibili"]);
    const vids=fromPairs(pairs);
    if(vids.length) return vids;
  }catch(e){ diag.push("generic:err"); }
  return [];
}


/* ---------- YouTube real meta + comments (public data, official player playback) ---------- */
async function ytNext(payload) {
  const r = await fetch("https://www.youtube.com/youtubei/v1/next?prettyPrint=false", {
    method: "POST",
    headers: { "content-type": "application/json",
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36" },
    body: JSON.stringify({ context: { client: { clientName: "WEB",
      clientVersion: "2.20251222.01.00", hl: "en", gl: "BD" } }, ...payload }),
  });
  if (!r.ok) throw new Error("yt " + r.status);
  return r.json();
}
const txt = o => o?.simpleText || (o?.runs || []).map(x => x.text).join("") || "";
function parseYtMeta(d) {
  const contents = d?.contents?.twoColumnWatchNextResults?.results?.results?.contents || [];
  const primary = contents.find(c => c.videoPrimaryInfoRenderer)?.videoPrimaryInfoRenderer || {};
  const secondary = contents.find(c => c.videoSecondaryInfoRenderer)?.videoSecondaryInfoRenderer || {};
  const owner = secondary.owner?.videoOwnerRenderer || {};
  let likes = "";
  try {
    likes = primary.videoActions.menuRenderer.topLevelButtons[0]
      .segmentedLikeDislikeButtonViewModel.likeButtonViewModel.likeButtonViewModel
      .toggleButtonViewModel.toggleButtonViewModel.defaultButtonViewModel.buttonViewModel.title || "";
  } catch (e) {}
  let commentCount = "";
  try {
    const panel = (d.engagementPanels || []).map(p => p.engagementPanelSectionListRenderer)
      .find(p => p?.panelIdentifier === "engagement-panel-comments-section");
    commentCount = txt(panel.header.engagementPanelTitleHeaderRenderer.contextualInfo);
  } catch (e) {}
  const thumbs = owner.thumbnail?.thumbnails || [];
  return {
    views: txt(primary.viewCount?.videoViewCountRenderer?.viewCount),
    shortViews: txt(primary.viewCount?.videoViewCountRenderer?.shortViewCount),
    date: txt(primary.dateText), age: txt(primary.relativeDateText),
    likes, subs: txt(owner.subscriberCountText),
    channelAvatar: thumbs.length ? thumbs[thumbs.length - 1].url : "",
    description: secondary.attributedDescription?.content || "",
    commentCount,
  };
}
async function ytComments(ytId) {
  const d = await ytNext({ videoId: ytId });
  const meta = parseYtMeta(d);
  const panel = (d.engagementPanels || []).map(p => p.engagementPanelSectionListRenderer)
    .find(p => p?.panelIdentifier === "engagement-panel-comments-section");
  const token = panel?.content?.sectionListRenderer?.contents?.[0]?.itemSectionRenderer
    ?.contents?.[0]?.continuationItemRenderer?.continuationEndpoint?.continuationCommand?.token;
  if (!token) return { meta, comments: [] };
  const c = await ytNext({ continuation: token });
  const muts = c?.frameworkUpdates?.entityBatchUpdate?.mutations || [];
  const comments = [];
  for (const m of muts) {
    const p = m?.payload?.commentEntityPayload;
    if (!p || p.properties?.replyLevel > 0) continue;
    comments.push({
      author: p.author?.displayName || "",
      avatar: p.author?.avatarThumbnailUrl || "",
      verified: !!p.author?.isVerified,
      time: p.properties?.publishedTime || "",
      text: p.properties?.content?.content || "",
      likes: p.toolbar?.likeCountNotliked || "0",
      replies: p.toolbar?.replyCount || "0",
    });
    if (comments.length >= 20) break;
  }
  return { meta, comments };
}

async function ensureSchema(env) {
  // Safe to run repeatedly; lets a fresh D1 work without a manual migration step.
  const stmts = [
    `CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL, salt TEXT NOT NULL, created_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL,
      expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS videos (id TEXT PRIMARY KEY, source TEXT NOT NULL, title TEXT NOT NULL,
      channel TEXT NOT NULL DEFAULT '', category TEXT NOT NULL DEFAULT 'Video', duration TEXT NOT NULL DEFAULT '',
      tags TEXT NOT NULL DEFAULT '', url TEXT NOT NULL DEFAULT '', thumb TEXT NOT NULL DEFAULT '',
      yt_id TEXT NOT NULL DEFAULT '', bv_id TEXT NOT NULL DEFAULT '', media_url TEXT NOT NULL DEFAULT '',
      downloadable INTEGER NOT NULL DEFAULT 0, exclusive INTEGER NOT NULL DEFAULT 0,
      owner_id TEXT, created_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS likes (user_id TEXT NOT NULL, video_id TEXT NOT NULL,
      created_at INTEGER NOT NULL, PRIMARY KEY (user_id, video_id))`,
    `CREATE TABLE IF NOT EXISTS saves (user_id TEXT NOT NULL, video_id TEXT NOT NULL,
      created_at INTEGER NOT NULL, PRIMARY KEY (user_id, video_id))`,
    `CREATE TABLE IF NOT EXISTS history (user_id TEXT NOT NULL, video_id TEXT NOT NULL,
      watched_at INTEGER NOT NULL, PRIMARY KEY (user_id, video_id))`,
    `CREATE TABLE IF NOT EXISTS subscriptions (user_id TEXT NOT NULL, channel TEXT NOT NULL,
      created_at INTEGER NOT NULL, PRIMARY KEY (user_id, channel))`,
    `CREATE TABLE IF NOT EXISTS search_cache (cache_key TEXT PRIMARY KEY, payload TEXT NOT NULL,
      expires_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS comments (id TEXT PRIMARY KEY, video_id TEXT NOT NULL,
      user_id TEXT NOT NULL, name TEXT NOT NULL, body TEXT NOT NULL, created_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS dislikes (user_id TEXT NOT NULL, video_id TEXT NOT NULL,
      created_at INTEGER NOT NULL, PRIMARY KEY (user_id, video_id))`,
    `CREATE TABLE IF NOT EXISTS download_clicks (video_id TEXT PRIMARY KEY,
      clicks INTEGER NOT NULL DEFAULT 0)`,
    `CREATE TABLE IF NOT EXISTS media_download_jobs (id TEXT PRIMARY KEY, video_id TEXT NOT NULL,
      service_job_id TEXT NOT NULL, user_id TEXT, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS audit_log (id TEXT PRIMARY KEY, user_id TEXT, email TEXT NOT NULL DEFAULT '',
      action TEXT NOT NULL, detail TEXT NOT NULL DEFAULT '', ip TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS rate_limits (bucket TEXT PRIMARY KEY,
      count INTEGER NOT NULL DEFAULT 0, window_start INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS connected_accounts (user_id TEXT NOT NULL, provider TEXT NOT NULL,
      access_token TEXT NOT NULL DEFAULT '', refresh_token TEXT NOT NULL DEFAULT '',
      expires_at INTEGER NOT NULL DEFAULT 0, channel_title TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL, PRIMARY KEY (user_id, provider))`,
  ];
  for (const s of stmts) await env.DB.prepare(s).run();
  // One-time demo/test cleanup (Antony asked to remove all demo videos).
  try { await env.DB.prepare(
    `DELETE FROM videos WHERE title IN ('Regular Upload Test','Big Upload Test',
      'P1 Upload Test','Dekho Test Upload','Private Sec Test','Dbg Private')
     OR id LIKE 'p-%' OR id LIKE 'bi-anisora-%' OR id IN ('bi-BV1KGe1zrE3G','bi-BV1uAe1zmEmu','bi-BV18Ne1zjE7X','bi-BV1NGe1zrEHp','bi-BV1KosJ6AE3e','bi-BV7UEA4Qk98j','bi-BVvyyvEMaCwa','bi-BV12x41167i9','bi-BV1jqScz6EWj')`).run(); } catch (e) { /* ignore */ }
  for (const col of ["views", "age", "desc", "visibility", "size", "channel_avatar", "media_url"]) {
    try { await env.DB.prepare(`ALTER TABLE videos ADD COLUMN ${col} ${col === "size" ? "INTEGER NOT NULL DEFAULT 0" : "TEXT NOT NULL DEFAULT ''"}`).run(); }
    catch (e) { /* column exists */ }
  }
}


/* Fixed-window rate limit in D1. Returns true when allowed. */
async function rateLimit(env, key, limit, windowSec) {
  const t = now();
  const row = await env.DB.prepare("SELECT count, window_start FROM rate_limits WHERE bucket = ?")
    .bind(key).first();
  if (!row || t - row.window_start >= windowSec) {
    await env.DB.prepare(
      `INSERT INTO rate_limits (bucket, count, window_start) VALUES (?, 1, ?)
       ON CONFLICT(bucket) DO UPDATE SET count = 1, window_start = excluded.window_start`)
      .bind(key, t).run();
    return true;
  }
  if (row.count >= limit) return false;
  await env.DB.prepare("UPDATE rate_limits SET count = count + 1 WHERE bucket = ?").bind(key).run();
  return true;
}
const clientIp = request =>
  request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
async function audit(env, request, user, action, detail = "") {
  try { await env.DB.prepare(
    "INSERT INTO audit_log (id, user_id, email, action, detail, ip, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(uid("a_"), user?.id || null, user?.email || "", action, String(detail).slice(0, 200),
      clientIp(request), now()).run(); } catch (e) { /* audit must not break request */ }
}
const tooMany = () => err("Too many requests. Please wait and try again.", 429);

async function handleApi(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/?/, "");
  const method = request.method;

  if (!env.DB) return err("Database binding (DB) is not configured yet.", 503);

  try {
    await ensureSchema(env);

    /* ---------- health ---------- */
    if (path === "health" && method === "GET")
      return json({ ok: true, db: true, storage: !!(env.VIDEOS || env.VIDEOS_KV), storageType: env.VIDEOS ? "r2" : env.VIDEOS_KV ? "kv" : null });


    /* ---------- download click count ---------- */
    if (path === "download-click" && method === "POST") {
      if (!await rateLimit(env, `dlclick:${clientIp(request)}`, 60, 60)) return tooMany();
      const b = await request.json().catch(() => ({}));
      if (!b.videoId) return err("videoId lagbe.");
      await env.DB.prepare(
        `INSERT INTO download_clicks (video_id, clicks) VALUES (?, 1)
         ON CONFLICT(video_id) DO UPDATE SET clicks = clicks + 1`).bind(String(b.videoId).slice(0, 80)).run();
      const row = await env.DB.prepare("SELECT clicks FROM download_clicks WHERE video_id = ?")
        .bind(String(b.videoId).slice(0, 80)).first();
      return json({ ok: true, clicks: row?.clicks || 1 });
    }
    if (path === "download-click" && method === "GET") {
      const id = url.searchParams.get("id") || "";
      const row = await env.DB.prepare("SELECT clicks FROM download_clicks WHERE video_id = ?").bind(id).first();
      return json({ ok: true, clicks: row?.clicks || 0 });
    }

    /* ---------- authorized media quality + FFmpeg download jobs ---------- */
    if (path === "media/qualities" && method === "GET") {
      if (!await rateLimit(env, `media-probe:${clientIp(request)}`, 30, 3600)) return tooMany();
      const videoId = (url.searchParams.get("id") || "").slice(0, 80);
      if (!videoId) return err("Video ID lagbe.");
      const video = await env.DB.prepare(
        "SELECT id, source, url, downloadable, visibility, owner_id, title FROM videos WHERE id = ?")
        .bind(videoId).first();
      if (!video || video.source !== "personal" || !video.downloadable)
        return err("This video is not available for download.", 403);
      if (video.visibility === "private") {
        const user = await currentUser(request, env);
        if (!user || (user.id !== video.owner_id && !isAdminEmail(user.email, env))) return err("Video not found.", 404);
      }
      try {
        const sourceUrl = await resolveMediaSourceUrl(request, env, video);
        const upstream = await mediaServiceFetch(env, "/v1/qualities", {
          method: "POST", body: JSON.stringify({ sourceUrl })
        });
        const data = await upstream.json().catch(() => ({}));
        return json(data, upstream.status);
      } catch (e) { return err(e.message || "Could not inspect this media.", 503); }
    }
    if (path === "media-download" && method === "POST") {
      if (!await rateLimit(env, `media-dl:${clientIp(request)}`, 12, 3600)) return tooMany();
      const body = await request.json().catch(() => ({}));
      const videoId = String(body.videoId || "").slice(0, 80);
      const quality = String(body.quality || "");
      if (!videoId || !/^(best|360|480|720|1080|1440|2160)$/.test(quality)) return err("Invalid video or quality.");
      const video = await env.DB.prepare(
        "SELECT id, source, url, downloadable, visibility, owner_id, title FROM videos WHERE id = ?")
        .bind(videoId).first();
      if (!video || video.source !== "personal" || !video.downloadable) return err("Download is not allowed.", 403);
      const user = await currentUser(request, env);
      if (video.visibility === "private" && (!user || (user.id !== video.owner_id && !isAdminEmail(user.email, env))))
        return err("Video not found.", 404);
      try {
        const sourceUrl = await resolveMediaSourceUrl(request, env, video, 21600);
        const upstream = await mediaServiceFetch(env, "/v1/jobs", {
          method: "POST", body: JSON.stringify({ sourceUrl, quality, title: video.title })
        });
        const data = await upstream.json().catch(() => ({}));
        if (!upstream.ok || !data.jobId) return json(data, upstream.status || 502);
        const id = uid("dj_");
        await env.DB.prepare(`INSERT INTO media_download_jobs
          (id, video_id, service_job_id, user_id, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?)`)
          .bind(id, videoId, data.jobId, user?.id || null, now(), now() + 8 * 3600).run();
        return json({ ok: true, jobId: id, status: data.status || "queued" }, 202);
      } catch (e) { return err(e.message || "Could not start the download.", 503); }
    }
    if (path === "media-download/status" && method === "GET") {
      const id = (url.searchParams.get("id") || "").slice(0, 80);
      const job = await env.DB.prepare(`SELECT j.*, v.visibility, v.owner_id FROM media_download_jobs j
        JOIN videos v ON v.id = j.video_id WHERE j.id = ?`).bind(id).first();
      if (!job || job.expires_at < now()) return err("Download job expired.", 404);
      if (job.visibility === "private") {
        const user = await currentUser(request, env);
        if (!user || (user.id !== job.owner_id && !isAdminEmail(user.email, env))) return err("Download job not found.", 404);
      }
      try {
        const upstream = await mediaServiceFetch(env, `/v1/jobs/${encodeURIComponent(job.service_job_id)}`);
        const data = await upstream.json().catch(() => ({}));
        return json(data, upstream.status);
      } catch (e) { return err("Media service is temporarily unavailable.", 503); }
    }
    if (path === "media-download/file" && method === "GET") {
      const id = (url.searchParams.get("id") || "").slice(0, 80);
      const job = await env.DB.prepare(`SELECT j.*, v.visibility, v.owner_id, v.title FROM media_download_jobs j
        JOIN videos v ON v.id = j.video_id WHERE j.id = ?`).bind(id).first();
      if (!job || job.expires_at < now()) return err("Download job expired.", 404);
      if (job.visibility === "private") {
        const user = await currentUser(request, env);
        if (!user || (user.id !== job.owner_id && !isAdminEmail(user.email, env))) return err("Download job not found.", 404);
      }
      try {
        const upstream = await mediaServiceFetch(env, `/v1/jobs/${encodeURIComponent(job.service_job_id)}/file`);
        if (!upstream.ok) return err("The prepared MP4 is not ready.", upstream.status);
        const headers = new Headers({
          "content-type": upstream.headers.get("content-type") || "video/mp4",
          "content-disposition": upstream.headers.get("content-disposition") || `attachment; filename="dekho-video.mp4"`,
          "cache-control": "no-store", "x-content-type-options": "nosniff"
        });
        const len = upstream.headers.get("content-length"); if (len) headers.set("content-length", len);
        return new Response(upstream.body, { status: 200, headers });
      } catch (e) { return err("Could not stream the completed MP4.", 503); }
    }

    if (path === "reactions" && method === "GET") {
      const id = (url.searchParams.get("id") || "").slice(0, 80);
      const [l, d] = await Promise.all([
        env.DB.prepare("SELECT COUNT(*) AS n FROM likes WHERE video_id = ?").bind(id).first(),
        env.DB.prepare("SELECT COUNT(*) AS n FROM dislikes WHERE video_id = ?").bind(id).first()]);
      return json({ ok: true, likes: l?.n || 0, dislikes: d?.n || 0 });
    }

    /* ---------- YouTube real meta/comments ---------- */
    if (path === "ytmeta" && method === "GET") {
      const id = url.searchParams.get("id") || "";
      if (!/^[\w-]{11}$/.test(id)) return err("Valid YouTube id lagbe.");
      try {
        const { meta, comments } = await ytComments(id);
        if (meta.channelAvatar) { try { await env.DB.prepare(
          "UPDATE videos SET channel_avatar=? WHERE yt_id=?").bind(meta.channelAvatar.slice(0,500), id).run(); } catch(e){} }
        return json({ ok: true, meta, comments });
      } catch (e) { return json({ ok: false, meta: null, comments: [] }); }
    }


    /* Related videos exactly as YouTube's own "More videos" list:
       fetch Innertube watch-next secondary results, index them into our
       backend, and return them for the in-site More videos panel. */
    if (path === "related" && method === "GET") {
      if (!await rateLimit(env, `related:${clientIp(request)}`, 90, 60)) return tooMany();
      const id = url.searchParams.get("id") || "";
      if (!/^[\w-]{11}$/.test(id)) return err("Valid YouTube id required.");
      try {
        const d = await ytNext({ videoId: id });
        const results = d?.contents?.twoColumnWatchNextResults?.secondaryResults
          ?.secondaryResults?.results || [];
        const videos = [];
        for (const r of results) {
          let v = null;
          const lv = r.lockupViewModel;
          if (lv?.contentId && lv.contentType === "LOCKUP_CONTENT_TYPE_VIDEO") {
            const md = lv.metadata?.lockupMetadataViewModel || {};
            const rows = md.metadata?.contentMetadataViewModel?.metadataRows || [];
            const parts = rows.flatMap(row =>
              (row.metadataParts || []).map(x => x.text?.content).filter(Boolean));
            const badge = lv.contentImage?.thumbnailViewModel?.overlays
              ?.find(o => o.thumbnailBottomOverlayViewModel)
              ?.thumbnailBottomOverlayViewModel?.badges?.[0]?.thumbnailBadgeViewModel?.text || "";
            v = { ytId: lv.contentId, title: md.title?.content || "",
              channel: (parts[0] || "").trim(), duration: badge,
              views: parts[1] ? parts[1] + " views" : "", age: parts[2] || "" };
          } else if (r.compactVideoRenderer?.videoId) {
            const c = r.compactVideoRenderer;
            v = { ytId: c.videoId,
              title: c.title?.simpleText || (c.title?.runs || []).map(x => x.text).join(""),
              channel: (c.longBylineText?.runs || c.shortBylineText?.runs || [])
                .map(x => x.text).join(""),
              duration: c.lengthText?.simpleText || "",
              views: c.viewCountText?.simpleText ||
                (c.viewCountText?.runs || []).map(x => x.text).join(""),
              age: c.publishedTimeText?.simpleText || "" };
          }
          if (!v || v.ytId === id || !v.title) continue;
          v = { ...v, id: "yt-" + v.ytId, source: "youtube", category: "Video",
            thumb: `https://i.ytimg.com/vi/${v.ytId}/hqdefault.jpg` };
          videos.push(v);
          await env.DB.prepare(
            `INSERT OR IGNORE INTO videos (id, source, title, channel, category, duration, tags,
              url, thumb, yt_id, bv_id, views, age, downloadable, exclusive, owner_id, created_at)
             VALUES (?, 'youtube', ?, ?, 'Video', ?, ?, '', ?, ?, '', ?, ?, 0, 0, NULL, ?)`)
            .bind(v.id, v.title.slice(0, 300), v.channel.slice(0, 120), v.duration,
              (v.title + " " + v.channel).toLowerCase().slice(0, 500), v.thumb,
              v.ytId, v.views, v.age, now()).run();
          if (videos.length >= 20) break;
        }
        return json({ ok: true, videos });
      } catch (e) { return json({ ok: false, videos: [] }); }
    }

    /* ---------- connected accounts (YouTube official OAuth) ---------- */
    if (path === "connections" && method === "GET") {
      const user = await currentUser(request, env);
      if (!user) return json({ user: null, connections: [], youtubeConfigured: !!env.GOOGLE_CLIENT_ID });
      const { results } = await env.DB.prepare(
        "SELECT provider, channel_title, created_at FROM connected_accounts WHERE user_id = ?")
        .bind(user.id).all();
      return json({ user: publicUser(user, env), youtubeConfigured: !!env.GOOGLE_CLIENT_ID,
        connections: results.map(r => ({ provider: r.provider, channelTitle: r.channel_title, since: r.created_at })) });
    }
    if (path === "connect/youtube/start" && method === "GET") {
      const user = await currentUser(request, env);
      if (!user) return Response.redirect(new URL("/#profile", url.origin).href, 302);
      if (!env.GOOGLE_CLIENT_ID)
        return json({ error: "YouTube connect ekhono setup hoyni (Google OAuth client lagbe)." }, 503);
      const state = randomHex(16);
      const redirectUri = url.origin + "/api/connect/youtube/callback";
      const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
      auth.searchParams.set("client_id", env.GOOGLE_CLIENT_ID);
      auth.searchParams.set("redirect_uri", redirectUri);
      auth.searchParams.set("response_type", "code");
      auth.searchParams.set("scope", "https://www.googleapis.com/auth/youtube.force-ssl");
      auth.searchParams.set("access_type", "offline");
      auth.searchParams.set("prompt", "consent");
      auth.searchParams.set("state", state);
      return new Response(null, { status: 302, headers: {
        location: auth.href,
        "set-cookie": `dekho_oauth_state=${state}; Path=/api/connect; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      }});
    }
    if (path === "connect/youtube/callback" && method === "GET") {
      const user = await currentUser(request, env);
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      const savedState = getCookie(request, "dekho_oauth_state");
      if (!user || !code || !state || state !== savedState)
        return Response.redirect(new URL("/#profile?connect=failed", url.origin).href, 302);
      const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code, client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET || "",
          redirect_uri: url.origin + "/api/connect/youtube/callback",
          grant_type: "authorization_code",
        }),
      });
      const tok = await tokenRes.json().catch(() => ({}));
      if (!tok.access_token)
        return Response.redirect(new URL("/#profile?connect=failed", url.origin).href, 302);
      let channelTitle = "YouTube";
      try {
        const ch = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true",
          { headers: { authorization: "Bearer " + tok.access_token } });
        const cj = await ch.json().catch(() => ({}));
        channelTitle = cj.items?.[0]?.snippet?.title || channelTitle;
      } catch (e) {}
      await env.DB.prepare(
        `INSERT INTO connected_accounts (user_id, provider, access_token, refresh_token, expires_at, channel_title, created_at)
         VALUES (?, 'youtube', ?, ?, ?, ?, ?)
         ON CONFLICT(user_id, provider) DO UPDATE SET access_token = excluded.access_token,
           refresh_token = CASE WHEN excluded.refresh_token != '' THEN excluded.refresh_token ELSE refresh_token END,
           expires_at = excluded.expires_at, channel_title = excluded.channel_title`)
        .bind(user.id, tok.access_token, tok.refresh_token || "",
          now() + (tok.expires_in || 3600), channelTitle, now()).run();
      return Response.redirect(new URL("/#profile?connect=youtube-ok", url.origin).href, 302);
    }
    if (path === "connect/youtube/disconnect" && method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return err("Login koro age.", 401);
      await env.DB.prepare("DELETE FROM connected_accounts WHERE user_id = ? AND provider = 'youtube'")
        .bind(user.id).run();
      return json({ ok: true });
    }
    async function youtubeToken(userId) {
      const row = await env.DB.prepare(
        "SELECT * FROM connected_accounts WHERE user_id = ? AND provider = 'youtube'").bind(userId).first();
      if (!row) return null;
      if (row.expires_at > now() + 60) return row.access_token;
      if (!row.refresh_token || !env.GOOGLE_CLIENT_ID) return null;
      const r = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET || "",
          refresh_token: row.refresh_token, grant_type: "refresh_token",
        }),
      });
      const tok = await r.json().catch(() => ({}));
      if (!tok.access_token) return null;
      await env.DB.prepare(
        "UPDATE connected_accounts SET access_token = ?, expires_at = ? WHERE user_id = ? AND provider = 'youtube'")
        .bind(tok.access_token, now() + (tok.expires_in || 3600), userId).run();
      return tok.access_token;
    }
    if (path === "yt-like" && method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return err("Age Dekho account e login koro.", 401);
      const b = await request.json().catch(() => ({}));
      if (!/^[\w-]{11}$/.test(b.ytId || "")) return err("Valid YouTube video lagbe.");
      const rating = ["like", "dislike", "none"].includes(b.rating) ? b.rating : "like";
      const token = await youtubeToken(user.id);
      if (!token) return json({ ok: false, needConnect: true,
        error: "Real like er jonno YouTube account connect koro (Profile theke)." }, 409);
      const r = await fetch(`https://www.googleapis.com/youtube/v3/videos/rate?id=${b.ytId}&rating=${rating}`,
        { method: "POST", headers: { authorization: "Bearer " + token } });
      if (!r.ok) return json({ ok: false, error: "YouTube like holo na (" + r.status + ")." }, 502);
      return json({ ok: true, rating });
    }
    if (path === "yt-comment" && method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return err("Age Dekho account e login koro.", 401);
      const b = await request.json().catch(() => ({}));
      if (!/^[\w-]{11}$/.test(b.ytId || "") || !b.text?.trim()) return err("Video ar comment lagbe.");
      if (String(b.text).trim().length > 2000)
        return err("Comment is too long (max 2000 characters).");
      const token = await youtubeToken(user.id);
      if (!token) return json({ ok: false, needConnect: true,
        error: "Real comment er jonno YouTube account connect koro (Profile theke)." }, 409);
      const r = await fetch("https://www.googleapis.com/youtube/v3/commentThreads?part=snippet", {
        method: "POST",
        headers: { authorization: "Bearer " + token, "content-type": "application/json" },
        body: JSON.stringify({ snippet: { videoId: b.ytId,
          topLevelComment: { snippet: { textOriginal: b.text.trim() } } } }),
      });
      if (!r.ok) return json({ ok: false, error: "YouTube comment holo na (" + r.status + ")." }, 502);
      return json({ ok: true });
    }

    /* ---------- Continue with Google (Dekho account + YouTube connect) ---------- */
    if (path === "auth/google/start" && method === "GET") {
      if (!env.GOOGLE_CLIENT_ID)
        return json({ error: "Google login setup baki ache." }, 503);
      const state = randomHex(16);
      const auth = new URL("https://accounts.google.com/o/oauth2/v2/auth");
      auth.searchParams.set("client_id", env.GOOGLE_CLIENT_ID);
      auth.searchParams.set("redirect_uri", url.origin + "/api/auth/google/callback");
      auth.searchParams.set("response_type", "code");
      auth.searchParams.set("scope", "openid email profile");
      auth.searchParams.set("access_type", "offline");
      auth.searchParams.set("prompt", "consent");
      auth.searchParams.set("state", state);
      return new Response(null, { status: 302, headers: {
        location: auth.href,
        "set-cookie": `dekho_oauth_state=${state}; Path=/api/auth; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      }});
    }
    if (path === "auth/google/callback" && method === "GET") {
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      if (!code || !state || state !== getCookie(request, "dekho_oauth_state"))
        return Response.redirect(new URL("/#profile?connect=failed", url.origin).href, 302);
      const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code, client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET || "",
          redirect_uri: url.origin + "/api/auth/google/callback",
          grant_type: "authorization_code",
        }),
      });
      const tok = await tokenRes.json().catch(() => ({}));
      if (!tok.access_token)
        return Response.redirect(new URL("/#profile?connect=failed", url.origin).href, 302);
      const uiRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo",
        { headers: { authorization: "Bearer " + tok.access_token } });
      const ui = await uiRes.json().catch(() => ({}));
      if (!ui.email)
        return Response.redirect(new URL("/#profile?connect=failed", url.origin).href, 302);
      const em = ui.email.trim().toLowerCase();
      let row = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(em).first();
      if (!row) {
        const salt = randomHex(16);
        row = { id: uid("u_"), name: (ui.name || em.split("@")[0]).slice(0, 60), email: em };
        await env.DB.prepare(
          "INSERT INTO users (id, name, email, password_hash, salt, created_at) VALUES (?, ?, ?, ?, ?, ?)")
          .bind(row.id, row.name, em, await hashPassword(randomHex(24), salt), salt, now()).run();
      }
      if ((tok.scope || "").includes("youtube")) {
        let channelTitle = "YouTube";
        try {
          const ch = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true",
            { headers: { authorization: "Bearer " + tok.access_token } });
          const cj = await ch.json().catch(() => ({}));
          channelTitle = cj.items?.[0]?.snippet?.title || channelTitle;
        } catch (e) {}
        await env.DB.prepare(
          `INSERT INTO connected_accounts (user_id, provider, access_token, refresh_token, expires_at, channel_title, created_at)
           VALUES (?, 'youtube', ?, ?, ?, ?, ?)
           ON CONFLICT(user_id, provider) DO UPDATE SET access_token = excluded.access_token,
             refresh_token = CASE WHEN excluded.refresh_token != '' THEN excluded.refresh_token ELSE refresh_token END,
             expires_at = excluded.expires_at, channel_title = excluded.channel_title`)
          .bind(row.id, tok.access_token, tok.refresh_token || "",
            now() + (tok.expires_in || 3600), channelTitle, now()).run();
      }
      const session = await startSession(env, row.id);
      if (isAdminEmail(row.email, env)) await audit(env, request, row, "admin_login", "google");
      return new Response(null, { status: 302, headers: {
        location: new URL("/#profile?connect=youtube-ok", url.origin).href,
        "set-cookie": sessionCookie(session, undefined, isHttps(request)),
      }});
    }

    if (path === "auth/set-password" && method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return err("Login koro age.", 401);
      const b = await request.json().catch(() => ({}));
      if ((b.password || "").length < 6) return err("Kompokkhe 6 character password dao.");
      const salt = randomHex(16);
      await env.DB.prepare("UPDATE users SET password_hash = ?, salt = ? WHERE id = ?")
        .bind(await hashPassword(b.password, salt), salt, user.id).run();
      const token = getCookie(request, "dekho_session");
      await env.DB.prepare("DELETE FROM sessions WHERE user_id = ? AND token_hash != ?")
        .bind(user.id, token ? await sha256(token) : "").run();
      await audit(env, request, user, "password_set");
      return json({ ok: true });
    }
    /* ---------- auth ---------- */
    if (path === "auth/register" && method === "POST") {
      if (!await rateLimit(env, `register:${clientIp(request)}`, 5, 3600)) return tooMany();
      const { name, email, password } = await request.json().catch(() => ({}));
      if (!name?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "") || (password || "").length < 6)
        return err("Name, valid email ar kompokkhe 6 character password dao.");
      const em = email.trim().toLowerCase();
      const exists = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(em).first();
      if (exists) return err("Ei email diye agei account ache. Login koro.", 409);
      const salt = randomHex(16);
      const user = { id: uid("u_"), name: name.trim().slice(0, 60), email: em };
      await env.DB.prepare(
        "INSERT INTO users (id, name, email, password_hash, salt, created_at) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(user.id, user.name, em, await hashPassword(password, salt), salt, now()).run();
      const token = await startSession(env, user.id);
      return json({ user }, 201, { "set-cookie": sessionCookie(token, undefined, isHttps(request)) });
    }
    if (path === "auth/login" && method === "POST") {
      if (!await rateLimit(env, `login:${clientIp(request)}`, 20, 600)) return tooMany();
      const { email, password } = await request.json().catch(() => ({}));
      const em = (email || "").trim().toLowerCase();
      const row = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(em).first();
      if (!row || (await hashPassword(password || "", row.salt)) !== row.password_hash)
        return err("Email ba password bhul.", 401);
      const token = await startSession(env, row.id);
      if (isAdminEmail(row.email, env)) await audit(env, request, row, "admin_login");
      return json({ user: publicUser(row, env) }, 200, { "set-cookie": sessionCookie(token, undefined, isHttps(request)) });
    }
    if (path === "auth/logout" && method === "POST") {
      const token = getCookie(request, "dekho_session");
      if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?")
        .bind(await sha256(token)).run();
      return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0, isHttps(request)) });
    }
    if (path === "auth/logout-all" && method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return err("Please log in first.", 401);
      await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id).run();
      await audit(env, request, user, "logout_all");
      return json({ ok: true }, 200, { "set-cookie": sessionCookie("", 0, isHttps(request)) });
    }
    if (path === "me" && method === "GET") {
      const user = await currentUser(request, env);
      if (!user) return json({ user: null });
      const [likes, saves, hist, subs, dislikes] = await Promise.all([
        env.DB.prepare("SELECT video_id FROM likes WHERE user_id = ?").bind(user.id).all(),
        env.DB.prepare("SELECT video_id FROM saves WHERE user_id = ?").bind(user.id).all(),
        env.DB.prepare("SELECT video_id FROM history WHERE user_id = ? ORDER BY watched_at DESC LIMIT 30").bind(user.id).all(),
        env.DB.prepare("SELECT channel FROM subscriptions WHERE user_id = ?").bind(user.id).all(),
        env.DB.prepare("SELECT video_id FROM dislikes WHERE user_id = ?").bind(user.id).all(),
      ]);
      return json({
        user: publicUser(user, env),
        likes: likes.results.map(r => r.video_id),
        saves: saves.results.map(r => r.video_id),
        history: hist.results.map(r => r.video_id),
        subscriptions: subs.results.map(r => r.channel),
        dislikes: dislikes.results.map(r => r.video_id),
      });
    }

    /* ---------- videos ---------- */
    if (path === "videos" && method === "GET") {
      const viewer = await currentUser(request, env);
      const { results } = await env.DB.prepare(
        `SELECT * FROM videos WHERE COALESCE(visibility,'public') != 'private' OR owner_id = ?
         ORDER BY created_at DESC LIMIT 200`).bind(viewer?.id || "").all();
      return json({ videos: results.map(rowToVideo) });
    }
    if (path === "videos" && method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return err("Video add korte login koro.", 401);
      if (!isAdminEmail(user.email, env))
        return err("Link diye video add sudhu admin account thekei hobe.", 403);
      const b = await request.json().catch(() => ({}));
      if (!["personal", "youtube", "bilibili"].includes(b.source) || !b.title?.trim())
        return err("Source ar title lagbe.");
      const v = {
        id: uid("v_"), source: b.source, title: String(b.title).trim().slice(0, 160),
        channel: String(b.channel || user.name).slice(0, 80),
        category: String(b.category || "Video").slice(0, 40),
        duration: String(b.duration || "").slice(0, 20),
        tags: String(b.tags || b.title).toLowerCase().slice(0, 300),
        url: String(b.url || "").slice(0, 1000), thumb: String(b.thumb || "").slice(0, 1000),
        ytId: String(b.ytId || "").slice(0, 40), bvId: String(b.bvId || "").slice(0, 40),
        mediaUrl: "",
        downloadable: b.source === "personal" && b.downloadable ? 1 : 0,
        exclusive: b.source === "personal" ? 1 : 0,
        desc: String(b.desc || b.description || "").slice(0, 2000),
        visibility: b.visibility === "private" ? "private" : "public",
      };
      if (["youtube", "bilibili"].includes(v.source) && b.mediaUrl) {
        try {
          const direct = new URL(String(b.mediaUrl).trim());
          if (direct.protocol !== "https:" || direct.username || direct.password) return err("Authorized media URL must be a valid HTTPS URL.");
          v.mediaUrl = direct.toString().slice(0, 1500);
        } catch (e) { return err("Authorized media URL is invalid."); }
      }
      await env.DB.prepare(
        `INSERT INTO videos (id, source, title, channel, category, duration, tags, url, thumb,
          yt_id, bv_id, downloadable, exclusive, owner_id, created_at, desc, visibility, size, media_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .bind(v.id, v.source, v.title, v.channel, v.category, v.duration, v.tags, v.url, v.thumb,
          v.ytId, v.bvId, v.downloadable, v.exclusive, user.id, now(), v.desc, v.visibility, 0, v.mediaUrl).run();
      await audit(env, request, user, "link_add", v.id);
      return json({ video: { ...v, downloadable: !!v.downloadable, exclusive: !!v.exclusive, ownerId: user.id } }, 201);
    }

    /* ---------- admin audit log (admin only) ---------- */
    if (path === "admin/audit-log" && method === "GET") {
      const user = await currentUser(request, env);
      if (!user || !isAdminEmail(user.email, env))
        return err("Admin access required.", 403);
      const limit = Math.min(200, Math.max(1,
        parseInt(url.searchParams.get("limit") || "100", 10) || 100));
      const { results } = await env.DB.prepare(
        `SELECT id, email, action, detail, ip, created_at FROM audit_log
         ORDER BY created_at DESC, rowid DESC LIMIT ?`).bind(limit).all();
      return json({ entries: results.map(r => ({
        id: r.id, email: r.email, action: r.action, target: r.detail,
        detail: r.detail, ip: r.ip, createdAt: r.created_at })) });
    }


    if (path === "img" && method === "GET") {
      const u = url.searchParams.get("u") || "";
      if (!/^https:\/\/[a-z0-9]+\.hdslb\.com\//.test(u)) return err("Invalid image.", 400);
      const r = await fetch(u, {headers:{Referer:"https://www.bilibili.com/","User-Agent":"Mozilla/5.0"}});
      if (!r.ok) return err("Image paoa gelo na.", 404);
      return new Response(r.body, {headers:{"Content-Type":r.headers.get("Content-Type")||"image/jpeg","Cache-Control":"public, max-age=86400"}});
    }
    if (path === "bilimeta" && method === "GET") {
      const bv = url.searchParams.get("bv") || "";
      if (!/^BV[\w]{10}$/.test(bv)) return err("Valid BV id lagbe.");
      const ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36";
      let cookie = "";
      try { const home = await fetch("https://www.bilibili.com/", {headers:{"User-Agent":ua}});
        cookie = (home.headers.get("set-cookie")||"").split(",").map(x=>x.split(";")[0]).join("; "); } catch(e){}
      const r = await fetch("https://api.bilibili.com/x/web-interface/view?bvid="+bv,
        {headers:{"User-Agent":ua, Referer:"https://www.bilibili.com/video/"+bv, Cookie:cookie}});
      const j = await r.json().catch(()=>({})); const d = j.data || {};
      if (!d.pic && !d.owner) return json({thumb:"",channelAvatar:"",channel:"",title:""});
      const thumb = String(d.pic||"").replace(/^http:/,"https:");
      const face = String(d.owner?.face||"").replace(/^http:/,"https:");
      const channel = String(d.owner?.name||"").slice(0,80);
      try { await env.DB.prepare(
        `UPDATE videos SET thumb=CASE WHEN (thumb='' OR thumb IS NULL) THEN ? ELSE thumb END,
         channel_avatar=CASE WHEN (channel_avatar='' OR channel_avatar IS NULL) THEN ? ELSE channel_avatar END,
         channel=CASE WHEN channel='Bilibili' AND ?<>'' THEN ? ELSE channel END WHERE bv_id=?`)
        .bind(thumb,face,channel,channel,bv).run(); } catch(e){}
      return json({thumb, channelAvatar:face, channel, title:d.title||""});
    }

    /* Auto-index: a YouTube/Bilibili video a user plays (e.g. from Load More
       live results) is saved into the site catalog permanently. */
    if (path === "index-video" && method === "POST") {
      if (!await rateLimit(env, `index:${clientIp(request)}`, 60, 60)) return tooMany();
      const b = await request.json().catch(() => ({}));
      const isYt = b.source === "youtube" && /^[\w-]{11}$/.test(b.ytId || "");
      const isBi = b.source === "bilibili" && /^BV[\w]{10}$/.test(b.bvId || "");
      if ((!isYt && !isBi) || !b.title?.trim()) return err("Valid YouTube/Bilibili video lagbe.");
      const id = isYt ? "yt-" + b.ytId : "bi-" + b.bvId;
      const res = await env.DB.prepare(
        `INSERT OR IGNORE INTO videos (id, source, title, channel, category, duration, tags,
          url, thumb, yt_id, bv_id, views, age, downloadable, exclusive, owner_id, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, '', ?, ?, ?, ?, ?, 0, 0, NULL, ?)`)
        .bind(id, b.source, String(b.title).slice(0, 200),
          String(b.channel || (isYt ? "YouTube" : "Bilibili")).slice(0, 80),
          String(b.category || (isYt ? "YouTube" : "Bilibili")).slice(0, 40),
          String(b.duration || "").slice(0, 20),
          String(b.tags || b.title).toLowerCase().slice(0, 300),
          String(b.thumb || "").slice(0, 500),
          isYt ? b.ytId : "", isBi ? b.bvId : "",
          String(b.views || "").slice(0, 40), String(b.age || "").slice(0, 40), now()).run();
      try { await env.DB.prepare(
        `UPDATE videos SET
           thumb=CASE WHEN (thumb='' OR thumb IS NULL) AND ?<>'' THEN ? ELSE thumb END,
           channel_avatar=CASE WHEN (channel_avatar='' OR channel_avatar IS NULL) AND ?<>'' THEN ? ELSE channel_avatar END,
           channel=CASE WHEN channel IN ('Bilibili','YouTube') AND ?<>'' THEN ? ELSE channel END
         WHERE id=?`)
        .bind(String(b.thumb||"").slice(0,500),String(b.thumb||"").slice(0,500),
          String(b.channelAvatar||"").slice(0,500),String(b.channelAvatar||"").slice(0,500),
          String(b.channel||"").slice(0,80),String(b.channel||"").slice(0,80),id).run(); } catch(e){}
      return json({ ok: true, added: !!(res.meta && res.meta.changes) });
    }
    /* ---------- upload to R2 ---------- */
    if (path === "upload" && method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return err("Please log in to upload.", 401);
      if (!isAdminEmail(user.email, env)) return err("Video upload sudhu admin account thekei hobe.", 403);
      if (!await rateLimit(env, `upload:${user.id}`, 30, 86400)) return tooMany();
      /* Per-user upload quota (cost protection); admin exempt.
         Defaults: 100 stored uploads / 2GB total. Env vars exist so local
         tests can use small quotas; production needs no config. */
      const quotaCount = parseInt(env.UPLOAD_QUOTA_COUNT || "100", 10) || 100;
      const quotaBytes = parseInt(env.UPLOAD_QUOTA_BYTES || String(2 * 1024 * 1024 * 1024), 10)
        || 2 * 1024 * 1024 * 1024;
      let quotaUsed = null;
      if (!isAdminEmail(user.email, env)) {
        quotaUsed = await env.DB.prepare(
          "SELECT COUNT(*) AS n, COALESCE(SUM(size),0) AS bytes FROM videos WHERE owner_id = ? AND source = 'personal'")
          .bind(user.id).first();
        if (quotaUsed.n >= quotaCount)
          return err(`Upload limit reached (${quotaCount} videos).`, 403);
        if (quotaUsed.bytes >= quotaBytes)
          return err("Storage limit reached. Delete old uploads or contact the admin.", 403);
      }
      if (!env.VIDEOS && !env.VIDEOS_KV) return err("Storage binding (VIDEOS R2 ba VIDEOS_KV) is not configured yet.", 503);
      const form = await request.formData().catch(() => null);
      const file = form?.get("file");
      if (!file || typeof file === "string") return err("Video file dao.");
      const ext = (file.name.split(".").pop() || "mp4").toLowerCase();
      if (!["mp4", "webm", "mov", "m4v"].includes(ext)) return err("Please upload an MP4, WebM or MOV file.");
      const maxSize = 100 * 1024 * 1024;
      if (file.size > maxSize) return err("File must not be larger than 100MB.", 413);
      // Quota must include the incoming file, checked before anything is stored.
      if (quotaUsed && quotaUsed.bytes + file.size > quotaBytes)
        return err("Storage limit reached. Delete old uploads or contact the admin.", 403);
      // Read once and reuse: reading a form file twice can fail in Workers.
      const buf = await file.arrayBuffer();
      // File-signature (magic bytes) check: never trust extension/MIME alone.
      const head = new Uint8Array(buf.slice(0, 16));
      const ascii = (a, b) => String.fromCharCode(...head.slice(a, b));
      const isMp4Family = head.length >= 12 && ascii(4, 8) === "ftyp";
      const isWebm = head.length >= 4 && head[0] === 0x1a && head[1] === 0x45 && head[2] === 0xdf && head[3] === 0xa3;
      if (ext === "webm" ? !isWebm : !isMp4Family)
        return err("File content does not match a valid video format.");
      const title = String(form.get("title") || file.name.replace(/\.[^.]+$/, "")).slice(0, 160);
      const category = String(form.get("category") || "Exclusive").slice(0, 40);
      const downloadable = form.get("downloadable") === "1" ? 1 : 0;
      const desc = String(form.get("description") || "").slice(0, 2000);
      const visibility = form.get("visibility") === "private" ? "private" : "public";
      let thumb = String(form.get("thumb") || "");
      if (!thumb.startsWith("data:image/") || thumb.length > 400000) thumb = "";
      const key = `videos/${user.id}/${uid()}${Date.now()}.${ext}`;
      if (env.VIDEOS) {
        await env.VIDEOS.put(key, buf, {
          httpMetadata: { contentType: file.type || "video/mp4" },
          customMetadata: { owner: user.id, title },
        });
      } else {
        // Workers KV values cap at 25MB: store large files in 20MB chunks.
        const CHUNK = 20 * 1024 * 1024;
        const chunks = Math.ceil(buf.byteLength / CHUNK);
        if (chunks <= 1) {
          await env.VIDEOS_KV.put(key, buf, {
            metadata: { contentType: file.type || "video/mp4", owner: user.id, title },
          });
        } else {
          for (let i = 0; i < chunks; i++)
            await env.VIDEOS_KV.put(`${key}#${i}`, buf.slice(i * CHUNK, (i + 1) * CHUNK));
          await env.VIDEOS_KV.put(key, new Uint8Array(0), {
            metadata: { contentType: file.type || "video/mp4", owner: user.id, title,
              chunks, size: buf.byteLength, chunkSize: CHUNK },
          });
        }
      }
      const v = {
        id: uid("v_"), source: "personal", title, channel: user.name, category,
        duration: "", tags: (title + " exclusive upload").toLowerCase(),
        url: "/api/media/" + key, thumb, ytId: "", bvId: "", desc, visibility,
        downloadable, exclusive: 1,
      };
      await env.DB.prepare(
        `INSERT INTO videos (id, source, title, channel, category, duration, tags, url, thumb,
          yt_id, bv_id, downloadable, exclusive, owner_id, created_at, desc, visibility, size)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .bind(v.id, v.source, v.title, v.channel, v.category, v.duration, v.tags, v.url, v.thumb,
          v.ytId, v.bvId, v.downloadable, v.exclusive, user.id, now(), desc, visibility, file.size).run();
      await audit(env, request, user,
        isAdminEmail(user.email, env) ? "admin_upload" : "upload", v.id);
      return json({ video: { ...v, downloadable: !!downloadable, exclusive: true, ownerId: user.id } }, 201);
    }

    /* ---------- serve uploaded media (Range) ---------- */
    if (path.startsWith("media/") && (method === "GET" || method === "HEAD")) {
      if (!env.VIDEOS && !env.VIDEOS_KV) return err("Storage not configured.", 503);
      const key = decodeURIComponent(path.slice("media/".length));
      if (!/^[\w./-]+$/.test(key) || key.includes("..")) return err("Video not found.", 404);
      // Private videos: only the owner (or admin) may fetch the file.
      const owner = await env.DB.prepare(
        "SELECT owner_id, visibility FROM videos WHERE url = ?").bind("/api/media/" + key).first();
      if (owner && owner.visibility === "private") {
        const signedServiceRead = await verifyMediaSourceSignature(env, key,
          url.searchParams.get("media_exp"), url.searchParams.get("media_sig"));
        const user = signedServiceRead ? null : await currentUser(request, env);
        if (!signedServiceRead && (!user || (user.id !== owner.owner_id && !isAdminEmail(user.email, env))))
          return err("Video not found.", 404);
      }
      if (!env.VIDEOS) {
        const { value, metadata } = await env.VIDEOS_KV.getWithMetadata(key, { type: "arrayBuffer" });
        if (!value && !metadata?.chunks) return err("Video not found.", 404);
        if (metadata?.chunks) {
          const total = metadata.size, CH = metadata.chunkSize;
          const headers = new Headers({
            "content-type": metadata.contentType || "video/mp4",
            "accept-ranges": "bytes", "cache-control": "public, max-age=86400",
          });
          const rm = (request.headers.get("range") || "").match(/bytes=(\d*)-(\d*)/);
          let start = 0, end = total - 1;
          if (rm && (rm[1] || rm[2])) {
            start = rm[1] ? Number(rm[1]) : Math.max(0, total - Number(rm[2]));
            end = rm[1] && rm[2] ? Math.min(Number(rm[2]), total - 1) : total - 1;
            if (start > end) start = 0;
          }
          const first = Math.floor(start / CH), last = Math.floor(end / CH);
          const parts = [];
          for (let i = first; i <= last; i++) {
            const part = await env.VIDEOS_KV.get(`${key}#${i}`, { type: "arrayBuffer" });
            if (!part) return err("Video not found.", 404);
            const from = i === first ? start - i * CH : 0;
            const to = i === last ? end - i * CH + 1 : part.byteLength;
            parts.push(part.slice(from, to));
          }
          const body = parts.length === 1 ? parts[0]
            : await new Blob(parts).arrayBuffer();
          headers.set("content-length", String(end - start + 1));
          if (rm && (rm[1] || rm[2]))
            headers.set("content-range", `bytes ${start}-${end}/${total}`);
          return new Response(method === "HEAD" ? null : body,
            { status: rm && (rm[1] || rm[2]) ? 206 : 200, headers });
        }
        const total = value.byteLength;
        const headers = new Headers({
          "content-type": metadata?.contentType || "video/mp4",
          "accept-ranges": "bytes", "cache-control": "public, max-age=86400",
        });
        const rangeHeader = request.headers.get("range");
        const m = rangeHeader && rangeHeader.match(/bytes=(\d*)-(\d*)/);
        if (m && (m[1] || m[2])) {
          let start = m[1] ? Number(m[1]) : Math.max(0, total - Number(m[2]));
          let end = m[1] && m[2] ? Math.min(Number(m[2]), total - 1) : total - 1;
          if (start > end) start = 0;
          const slice = value.slice(start, end + 1);
          headers.set("content-range", `bytes ${start}-${end}/${total}`);
          headers.set("content-length", String(slice.byteLength));
          return new Response(method === "HEAD" ? null : slice, { status: 206, headers });
        }
        headers.set("content-length", String(total));
        return new Response(method === "HEAD" ? null : value, { status: 200, headers });
      }
      const rangeHeader = request.headers.get("range");
      let range;
      if (rangeHeader) {
        const m = rangeHeader.match(/bytes=(\d*)-(\d*)/);
        if (m) {
          if (m[1]) range = { offset: Number(m[1]), length: m[2] ? Number(m[2]) - Number(m[1]) + 1 : undefined };
          else if (m[2]) range = { suffix: Number(m[2]) };
        }
      }
      const obj = await env.VIDEOS.get(key, range ? { range } : undefined);
      if (!obj) return err("Video not found.", 404);
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set("accept-ranges", "bytes");
      headers.set("cache-control", "public, max-age=86400");
      if (range && obj.range) {
        const start = obj.range.offset ?? Math.max(0, obj.size - (obj.range.suffix || 0));
        const len = obj.range.length ?? (obj.size - start);
        headers.set("content-range", `bytes ${start}-${start + len - 1}/${obj.size}`);
        headers.set("content-length", String(len));
        return new Response(method === "HEAD" ? null : obj.body, { status: 206, headers });
      }
      headers.set("content-length", String(obj.size));
      return new Response(method === "HEAD" ? null : obj.body, { status: 200, headers });
    }


    /* ---------- live in-app search (YouTube / Bilibili) ----------
       Results render inside Dekho as cards; playback uses official embeds.
       No external redirect. Cached in D1 for 6 hours. */
    if (path === "search" && method === "GET") {
      if (!await rateLimit(env, `search:${clientIp(request)}`, 90, 60)) return tooMany();
      const source = url.searchParams.get("source") || "";
      const q = (url.searchParams.get("q") || "").trim().slice(0, 120);
      if (!["youtube", "bilibili"].includes(source) || !q) return err("source ar q lagbe.");
      const cacheKey = "v7:" + source + ":" + q.toLowerCase();
      const cached = await env.DB.prepare(
        "SELECT payload FROM search_cache WHERE cache_key = ? AND expires_at > ?")
        .bind(cacheKey, now()).first();
      if (cached) return json({ videos: JSON.parse(cached.payload), cached: true });

      let videos = [];
      const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
      if (source === "bilibili") {
        try { videos = await bilibiliSearch(q, UA); } catch (e) { videos = []; }
      } else {
        if (env.YOUTUBE_API_KEY) {
          const api = "https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=24&regionCode=BD&relevanceLanguage=bn&q=" +
            encodeURIComponent(q) + "&key=" + env.YOUTUBE_API_KEY;
          const r = await fetch(api);
          const j = await r.json().catch(() => ({}));
          videos = (j.items || []).filter(i => i.id?.videoId).map(i => ({
            id: "yt-" + i.id.videoId, source: "youtube", ytId: i.id.videoId,
            title: i.snippet?.title || "YouTube Video",
            channel: i.snippet?.channelTitle || "YouTube", channelId: i.snippet?.channelId || "", category: "YouTube",
            duration: "", tags: (q + " youtube").toLowerCase(), url: "",
            thumb: i.snippet?.thumbnails?.high?.url || "", bvId: "",
            downloadable: false, exclusive: false,
          }));
          try {
            const ids = videos.map(v => v.ytId).join(",");
            const vr = await fetch("https://www.googleapis.com/youtube/v3/videos?part=contentDetails,statistics,snippet&id=" +
              ids + "&key=" + env.YOUTUBE_API_KEY, { signal: AbortSignal.timeout(8000) });
            const vj = await vr.json().catch(() => ({}));
            const byId = {};
            (vj.items || []).forEach(i => byId[i.id] = i);
            const fmtDur = iso => { const m = String(iso||"").match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
              if (!m) return ""; const h=+m[1]||0,mi=+m[2]||0,se=+m[3]||0;
              return h ? h+":"+String(mi).padStart(2,"0")+":"+String(se).padStart(2,"0")
                       : mi+":"+String(se).padStart(2,"0"); };
            const fmtViews = n => { n=+n||0; if(n>=1e6)return (n/1e6).toFixed(1).replace(/\.0$/,"")+"M views";
              if(n>=1e3)return (n/1e3).toFixed(1).replace(/\.0$/,"")+"K views"; return n+" views"; };
            const fmtAge = d => { const days=(Date.now()-new Date(d))/864e5;
              if(days<1)return Math.max(1,Math.round(days*24))+" hours ago";
              if(days<30)return Math.round(days)+" days ago";
              if(days<365)return Math.round(days/30)+" months ago";
              return Math.round(days/365)+" years ago"; };
            try {
              const cids = [...new Set(videos.map(v => v.channelId).filter(Boolean))].join(",");
              if (cids) {
                const cr = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&id=" +
                  cids + "&key=" + env.YOUTUBE_API_KEY, { signal: AbortSignal.timeout(8000) });
                const cj = await cr.json().catch(() => ({}));
                const cmap = {};
                (cj.items || []).forEach(c => cmap[c.id] =
                  c.snippet?.thumbnails?.default?.url || c.snippet?.thumbnails?.medium?.url || "");
                videos.forEach(v => { if (cmap[v.channelId]) v.channelAvatar = cmap[v.channelId]; });
              }
            } catch (e) {}
            videos.forEach(v => { const i = byId[v.ytId]; if (!i) return;
              v.duration = fmtDur(i.contentDetails?.duration);
              v.views = fmtViews(i.statistics?.viewCount);
              v.age = fmtAge(i.snippet?.publishedAt); });
          } catch (e) {}
        } else {
          // YouTube web search endpoint (same one youtube.com uses), results
          // shown in-app with official embed playback + source attribution.
          let r;
          try {
          r = await fetch("https://www.youtube.com/youtubei/v1/search?prettyPrint=false", {
            method: "POST",
            headers: { "content-type": "application/json", "user-agent": UA,
              "accept-language": "en-US,en;q=0.9" },
            body: JSON.stringify({
              context: { client: { clientName: "WEB", clientVersion: "2.20251222.01.00",
                hl: "en", gl: "BD" } },
              query: q,
            }), signal: AbortSignal.timeout(8000),
          });
          } catch (e) { r = null; }
          const j = r ? await r.json().catch(() => ({})) : {};
          const sections = j?.contents?.twoColumnSearchResultsRenderer?.primaryContents
            ?.sectionListRenderer?.contents || [];
          for (const sec of sections) {
            for (const item of sec?.itemSectionRenderer?.contents || []) {
              const v = item.videoRenderer;
              if (!v?.videoId) continue;
              videos.push({
                id: "yt-" + v.videoId, source: "youtube", ytId: v.videoId,
                title: (v.title?.runs || []).map(x => x.text).join("") || "YouTube Video",
                channel: (v.ownerText?.runs || []).map(x => x.text).join("") || "YouTube",
                category: "YouTube", duration: v.lengthText?.simpleText || "",
                views: v.shortViewCountText?.simpleText || v.viewCountText?.simpleText || "",
                age: v.publishedTimeText?.simpleText || "",
                tags: (q + " youtube").toLowerCase(), url: "",
                thumb: v.thumbnail?.thumbnails?.slice(-1)[0]?.url || "", bvId: "",
                channelAvatar: v.channelThumbnailSupportedRenderers?.channelThumbnailWithLinkRenderer?.thumbnail?.thumbnails?.slice(-1)[0]?.url || "",
                downloadable: false, exclusive: false,
              });
              if (videos.length >= 24) break;
            }
            if (videos.length >= 24) break;
          }
        }
      }
      if (!videos.length && source === "youtube") {
        // Fallback: public Invidious instances (results still play via official embed)
        for (const host of ["yewtu.be", "inv.nadeko.net", "invidious.nerdvpn.de"]) {
          try {
            const r = await fetch(`https://${host}/api/v1/search?type=video&q=${encodeURIComponent(q)}`,
              { headers: { "user-agent": UA }, signal: AbortSignal.timeout(6000) });
            if (!r.ok) continue;
            const list = await r.json().catch(() => []);
            videos = (Array.isArray(list) ? list : []).filter(v => v.videoId).slice(0, 24).map(v => ({
              id: "yt-" + v.videoId, source: "youtube", ytId: v.videoId,
              title: v.title || "YouTube Video", channel: v.author || "YouTube",
              category: "YouTube",
              duration: v.lengthSeconds ? Math.floor(v.lengthSeconds/60) + ":" + String(v.lengthSeconds%60).padStart(2,"0") : "",
              tags: (q + " youtube").toLowerCase(), url: "",
              thumb: v.videoThumbnails?.slice(-1)[0]?.url || "", bvId: "",
              downloadable: false, exclusive: false,
            }));
            if (videos.length) break;
          } catch (e) { /* next instance */ }
        }
      }
      if (!videos.length && source === "youtube") {
        try {
          const r = await fetch("https://www.bing.com/search?format=rss&count=30&q=" +
            encodeURIComponent(q + " site:youtube.com/watch"),
            { headers: { "user-agent": UA }, signal: AbortSignal.timeout(8000) });
          const xml = await r.text();
          const seen = new Set();
          for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
            const link = (m[1].match(/<link>([^<]+)<\/link>/) || [])[1] || "";
            const idm = link.match(/[?&]v=([\w-]{11})/) || link.match(/youtu\.be\/([\w-]{11})/);
            if (!idm || seen.has(idm[1])) continue;
            seen.add(idm[1]);
            let title = ((m[1].match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "YouTube Video")
              .replace(/<!\[CDATA\[|\]\]>/g, "").replace(/ - YouTube$/, "").trim();
            videos.push({ id: "yt-" + idm[1], source: "youtube", ytId: idm[1], title,
              channel: "YouTube", category: "YouTube", duration: "", views: "", age: "",
              tags: (q + " youtube").toLowerCase(), url: "", bvId: "",
              thumb: "https://i.ytimg.com/vi/" + idm[1] + "/hqdefault.jpg",
              downloadable: false, exclusive: false });
            if (videos.length >= 24) break;
          }
        } catch (e) {}
      }
      if (!videos.length && source === "youtube") {
        try {
          const r = await fetch("https://lite.duckduckgo.com/lite/?q=" +
            encodeURIComponent(q + " youtube"),
            { headers: { "user-agent": UA }, signal: AbortSignal.timeout(8000) });
          const html = decodeURIComponent((await r.text()).replace(/\+/g, " "));
          const ids = [...new Set([...html.matchAll(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/g)].map(m => m[1]))].slice(0, 20);
          const metas = await Promise.all(ids.map(async id => {
            try {
              const o = await fetch("https://www.youtube.com/oembed?format=json&url=" +
                encodeURIComponent("https://www.youtube.com/watch?v=" + id),
                { headers: { "user-agent": UA }, signal: AbortSignal.timeout(5000) });
              return o.ok ? await o.json() : null;
            } catch (e) { return null; }
          }));
          ids.forEach((id, i) => {
            const m = metas[i];
            videos.push({ id: "yt-" + id, source: "youtube", ytId: id,
              title: m?.title || "YouTube Video", channel: m?.author_name || "YouTube",
              category: "YouTube", duration: "", views: "", age: "",
              tags: (q + " youtube").toLowerCase(), url: "", bvId: "",
              thumb: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg",
              downloadable: false, exclusive: false });
          });
        } catch (e) {}
      }
      if (!videos.length) return json({ videos: [], cached: false });
      await env.DB.prepare(
        `INSERT INTO search_cache (cache_key, payload, expires_at) VALUES (?, ?, ?)
         ON CONFLICT(cache_key) DO UPDATE SET payload = excluded.payload, expires_at = excluded.expires_at`)
        .bind(cacheKey, JSON.stringify(videos), now() + 900).run();
      return json({ videos, cached: false });
    }


    /* ---------- comments ---------- */
    if (path === "comments" && method === "GET") {
      const videoId = (url.searchParams.get("videoId") || "").slice(0, 80);
      if (!videoId) return err("videoId lagbe.");
      const { results } = await env.DB.prepare(
        "SELECT id, name, body, created_at FROM comments WHERE video_id = ? ORDER BY created_at DESC LIMIT 100")
        .bind(videoId).all();
      return json({ comments: results.map(r => ({ id: r.id, name: r.name, body: r.body, createdAt: r.created_at })) });
    }
    if (path === "comments" && method === "POST") {
      if (!await rateLimit(env, `comment:${clientIp(request)}`, 30, 60)) return tooMany();
      const user = await currentUser(request, env);
      if (!user) return err("Please log in to comment.", 401);
      const b = await request.json().catch(() => ({}));
      const videoId = String(b.videoId || "").slice(0, 80);
      const body = String(b.body || "").trim();
      if (!videoId || !body) return err("Write a comment first.");
      if (body.length > 2000) return err("Comment is too long (max 2000 characters).");
      if ((body.match(/https?:\/\//gi) || []).length > 2)
        return err("Too many links in one comment.");
      const spam = /(whatsapp|telegram|imo|bkash|nagad)\s*(number|no\.?|:)?\s*\+?\d{6,}|earn money|make money online|crypto|bitcoin|investment|free follower|subscribe.*channel.*link|check my channel|visit my profile/i.test(body)
        || /(.)\1{9,}/.test(body) || (body.match(/[!?]{4,}/g) || []).length > 2;
      if (spam) return err("This comment looks like spam and was blocked.");
      const dup = await env.DB.prepare(
        "SELECT 1 FROM comments WHERE user_id = ? AND body = ? AND created_at > ?")
        .bind(user.id, body, now() - 3600).first();
      if (dup) return err("You already posted this comment.");
      const c = { id: uid("c_"), name: user.name, body, createdAt: now() };
      await env.DB.prepare(
        "INSERT INTO comments (id, video_id, user_id, name, body, created_at) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(c.id, videoId, user.id, user.name, body, c.createdAt).run();
      return json({ comment: c }, 201);
    }
    if (path === "dislike" && method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return err("Login koro age.", 401);
      const b = await request.json().catch(() => ({}));
      const videoId = String(b.videoId || "").slice(0, 80);
      if (!videoId) return err("videoId lagbe.");
      const ex = await env.DB.prepare(
        "SELECT 1 FROM dislikes WHERE user_id = ? AND video_id = ?").bind(user.id, videoId).first();
      if (ex) await env.DB.prepare("DELETE FROM dislikes WHERE user_id = ? AND video_id = ?")
        .bind(user.id, videoId).run();
      else {
        await env.DB.prepare("INSERT INTO dislikes (user_id, video_id, created_at) VALUES (?, ?, ?)")
          .bind(user.id, videoId, now()).run();
        await env.DB.prepare("DELETE FROM likes WHERE user_id = ? AND video_id = ?")
          .bind(user.id, videoId).run();
      }
      return json({ active: !ex });
    }

    /* ---------- like / save / history / subscribe toggles ---------- */
    const toggle = path.match(/^(like|save|history|subscribe)$/);
    if (toggle && method === "POST") {
      const user = await currentUser(request, env);
      if (!user) return err("Login koro age.", 401);
      const b = await request.json().catch(() => ({}));
      const kind = toggle[1];
      if (kind === "subscribe") {
        const channel = String(b.channel || "").slice(0, 80);
        if (!channel) return err("Channel lagbe.");
        const ex = await env.DB.prepare(
          "SELECT 1 FROM subscriptions WHERE user_id = ? AND channel = ?").bind(user.id, channel).first();
        if (ex) await env.DB.prepare("DELETE FROM subscriptions WHERE user_id = ? AND channel = ?")
          .bind(user.id, channel).run();
        else await env.DB.prepare(
          "INSERT INTO subscriptions (user_id, channel, created_at) VALUES (?, ?, ?)")
          .bind(user.id, channel, now()).run();
        return json({ subscribed: !ex });
      }
      const videoId = String(b.videoId || "").slice(0, 80);
      if (!videoId) return err("videoId lagbe.");
      if (kind === "history") {
        await env.DB.prepare(
          `INSERT INTO history (user_id, video_id, watched_at) VALUES (?, ?, ?)
           ON CONFLICT(user_id, video_id) DO UPDATE SET watched_at = excluded.watched_at`)
          .bind(user.id, videoId, now()).run();
        return json({ ok: true });
      }
      const table = kind === "like" ? "likes" : "saves";
      const ex = await env.DB.prepare(
        `SELECT 1 FROM ${table} WHERE user_id = ? AND video_id = ?`).bind(user.id, videoId).first();
      if (ex) await env.DB.prepare(`DELETE FROM ${table} WHERE user_id = ? AND video_id = ?`)
        .bind(user.id, videoId).run();
      else {
        await env.DB.prepare(`INSERT INTO ${table} (user_id, video_id, created_at) VALUES (?, ?, ?)`)
          .bind(user.id, videoId, now()).run();
        if (kind === "like") await env.DB.prepare(
          "DELETE FROM dislikes WHERE user_id = ? AND video_id = ?").bind(user.id, videoId).run();
      }
      return json({ active: !ex });
    }

    return err("Not found.", 404);
  } catch (e) {
    return err("Server error: " + (e?.message || "unknown"), 500);
  }
}

const CSP = [
  "default-src 'self'",
  "script-src 'self' https://cdn.jsdelivr.net",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' https: data: blob:",
  "media-src 'self' https: blob:",
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.bilibili.com",
  "connect-src 'self' https://api.bilibili.com https://cdn.jsdelivr.net",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "form-action 'self' https://accounts.google.com",
].join("; ");
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return handleApi({ request, env, ctx });
    const res = await env.ASSETS.fetch(request);
    const headers = new Headers(res.headers);
    headers.set("content-security-policy", CSP);
    headers.set("x-content-type-options", "nosniff");
    headers.set("referrer-policy", "strict-origin-when-cross-origin");
    headers.set("x-frame-options", "SAMEORIGIN");
    headers.set("permissions-policy", "camera=(), microphone=(), geolocation=(), fullscreen=*");
    return new Response(res.body, { status: res.status, headers });
  }
};
