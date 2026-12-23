# Dekho collaboration notes (updated 2026-12-22 evening)

## Current sites
- Production (latest build, Google login set up): https://dekho-video-ewz.pages.dev
- Old site (older build, still live, do not deploy to it without Antony saying so):
  https://dekho-video.pages.dev
- Do not assume a fix is live on both. Say which site you deployed to and verified.

## Before any deploy
1. Read the current files first. Parallel edits happen.
2. Run: `node --check app.js`
3. Run: `node --check 'functions/api/[[path]].js'`
4. If API, worker or CSP changed, run: `node scripts/build-worker.mjs`
5. Run: `node --check _worker.js`
6. The Cloudflare Pages direct-upload ZIP must contain exactly these 5 root files:
   `index.html`, `styles.css`, `app.js`, `_worker.js`, `privacy.html`
7. After deploying, confirm the Deployments list shows a green success for the new
   production deployment (not only a "Success!" banner), wait about a minute,
   hard-refresh, and verify the exact user-visible behaviour.
8. `wrangler.toml` is NOT deploy-ready: production bindings (D1 `DB`, KV
   `VIDEOS_KV`, no R2) live in the Cloudflare dashboard and are authoritative.
   Do not `wrangler deploy` until the target account's database/KV IDs are
   filled in and reconciled. Dashboard ZIP upload preserves the bindings.

## Never commit
- `.wrangler/` local state
- `.dev.vars`, `.env` files, passwords, API keys, OAuth client secrets, tokens
- Secrets live in Cloudflare environment variables/secrets, never in this repo.

## Product rules already decided
- Site UI is Bangla (default) or English only, language switch in Settings.
  No Banglish anywhere in the site UI. Video titles/content are exempt.
  The English-UI change is PAUSED (2026-12-22): no language edit/deploy from
  either side until Antony/Imran say to resume, and whether it becomes
  English-default + Bangla toggle or English-only is still undecided.
- YouTube and Bilibili play through their official embed players, inside Dekho.
  No stream extraction, no download for YouTube/Bilibili content, no redirect
  out to YouTube/Bilibili for search or playback.
- Downloads are only for own/exclusive or licensed content.
- Creator Studio and video upload are ADMIN ONLY (changed 2026-12-22 evening).
  Guest/normal users do not see Create/Creator Studio at all and cannot upload;
  the backend also rejects non-admin uploads. Admin sees all upload sections
  on the same site. No separate admin panel.
- Live TV is official YouTube live embeds only. Current 6 channels: Somoy,
  Jamuna, Independent, ATN News, Channel 24, DBC. Never add iptv-org or other
  third-party rebroadcast HLS streams; that is unlicensed and risks takedown.
- The custom player settings drawer was removed (2026-12-22): YouTube's native
  gear/settings is used. No duplicate expand button, no black patch over the
  YouTube logo, and the whole expand icon must work.
- Like/comment success is silent. No success toasts.
- Search shows local results first, then live YouTube/Bilibili results expand
  in automatically (no "More" click needed). Result order is the anonymous
  order for everyone, so it can differ by a place or two from a logged-in
  YouTube account's personalised order.
- Bilibili thumbnails/channel logos load through the site's image proxy
  (verified on live cards 2026-12-22 evening). A few older Bilibili rows may
  still be missing thumbnail/logo; Bilibili metadata fetch from Cloudflare is
  often blocked (-412), so do not promise instant backfill.

## Open checks (not verified yet)
- Antony's admin Google login test on the new site (Creator Studio + upload).
- Antony's real-click expand/fullscreen test (centre, upper and lower half of
  the icon) and centre-pause test on the new site.
- Console hard-refresh recheck: the bilimeta/search 502 and Bilibili CORS
  errors now fail quietly, but automation could not read the DevTools console,
  so a human console check is still the confirmation.
- Imran's first responsibility and the launch niche (podcast / natok / course)
  are still undecided.
- Custom domain decision: needed for Google YouTube-connect verification
  (100-user cap until then) and for email verification/password reset.
