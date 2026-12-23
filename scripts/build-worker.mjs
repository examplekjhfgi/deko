import { readFileSync, writeFileSync } from "node:fs";
let s = readFileSync("functions/api/[[path]].js", "utf8");
s = s.replace("export async function onRequest(context)", "async function handleApi(context)");
s += `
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
`;
writeFileSync("_worker.js", s);
console.log("worker built");
