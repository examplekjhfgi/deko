# Dekho — Hybrid Video Website (Prototype v0.1)

Working name: **Dekho** (সব ভিডিও, এক জায়গায়). Website first, app later.

## User experience (Antony's spec, 2026-12-21)
- **Discover**: YouTube + Bilibili + Personal/Exclusive videos mixed in one feed, source badge on every card.
- **Search**: source tabs — **All (default)**, YouTube, Bilibili, Personal. In All, Exclusive ranks first, then YouTube, then Bilibili.
- **Play**: YouTube via official embed player, Bilibili via official embed player, Personal via HTML5/HLS player.
- **Download**: only Personal/Exclusive content where the creator allows it. No download for YouTube/Bilibili.
- Like, Save, Recently Watched (localStorage in prototype).
- **Live TV**: demo HLS stream plays; other channels marked "license pending" — only licensed channels / own live events go live.
- **Creator Studio**: add YouTube link (oEmbed auto-title, zero API quota), Bilibili BV link, or Personal MP4/HLS link. Prototype saves to browser localStorage.

## Files
- `index.html`, `styles.css`, `app.js` — static site, no build step. Host anywhere (Cloudflare Pages/Workers).
- Seed catalog is in `app.js` (`SEED`): 6 exclusive demo films, 6 indexed Bangla podcast YouTube videos, 4 indexed Bilibili anime.

## Next steps (real backend)
1. Database + login (OTP/Google), admin moderation + copyright takedown.
2. Cloudflare R2 + FFmpeg transcoding pipeline, signed URLs for paid exclusive videos.
3. YouTube channel RSS polling into the index; live search via API with cache (default quota: 100 searches/day).
4. Subscription/payment (bKash/Nagad/SSLCommerz) for exclusive content only.
5. Android/iOS app (Flutter/React Native) after website validation.

## v0.2 — YouTube UI + Netflix inspiration + real backend (2026-12-21)
- UI A-Z YouTube-style: sidebar, center search with suggestions, chips, watch page
  with Up Next + related chips, comments, subscribe, notifications bell, search
  results list layout. Netflix inspiration: hero billboard, Top 10 row, Shorts
  shelf, Continue Watching, hover-scale rows, My List.
- Like/Save bug fixed: actions update in place, player never reloads/restarts.
- Live in-app search: no-result search shows YouTube/Bilibili live results
  inside Dekho (backend /api/search, D1-cached 6h); no external redirect.
  YouTube blocks embedding its search page, so results render as Dekho cards
  and play via official embeds.
- Backend: Cloudflare Pages Functions (functions/api/[[path]].js),
  D1 database `dekho-db` (binding DB), R2 bucket `dekho-videos` (binding VIDEOS).
  Email+password auth (PBKDF2 + session cookie), upload to R2 (100MB prototype
  limit) served with Range, likes/saves/dislikes/history/subscriptions/comments.
- Local test passed (wrangler pages dev): register/login/logout, like/save,
  comment, upload + Range media, videos list. Live search fetch was blocked by
  the local sandbox proxy; verify on production.

## v0.3 — Authorized HTML5 playback + FFmpeg download service

- Personal/Exclusive videos continue to use Dekho's custom HTML5 player.
- The admin Add YouTube / Add Bilibili forms accept an optional `Authorized direct MP4/HLS URL`; this is saved as `media_url` and uses the custom player only for an explicitly authorized direct media source. Existing indexed provider videos without that field continue using the official embed fallback. YouTube and Bilibili continue to use their official players when no authorized direct media URL exists; this is the safe fallback because their search/index records do not contain direct media streams.
- Personal videos with `downloadable=1` can request actual source qualities from the external FFmpeg service. The service probes the source and offers only output heights at or below the source height, plus Best.
- FFmpeg maps the video stream and optional audio stream and encodes H.264 + AAC MP4, so separate video/audio tracks are muxed into one file with sound.
- Download jobs are created and authorized by the Cloudflare Pages Function. The Worker streams the completed MP4 to the browser; the frontend shows FFmpeg processing progress and browser transfer progress separately.
- D1 creates `media_download_jobs` automatically in `ensureSchema`; `schema.sql` is intentionally unchanged.

### Deploy the Railway FFmpeg service

1. Create a Railway project from this repository and set the service root directory to `media-service` (or deploy that directory as the service source).
2. Railway builds `media-service/Dockerfile`, which installs FFmpeg/ffprobe in a Node 20 container.
3. Set these Railway variables:
   - `MEDIA_SERVICE_TOKEN`: long random secret shared with the Cloudflare Worker.
   - `MEDIA_ALLOWED_SOURCE_HOSTS`: comma-separated exact hostnames allowed as media inputs. Include your Dekho site's hostname (for example `dekho.example.com`). Do not use `*`.
   - Optional: `MEDIA_MAX_CONCURRENT_JOBS=2`, `MEDIA_MAX_DURATION_SECONDS=14400`.
4. Set these Cloudflare Worker/Pages Function variables:
   - `MEDIA_SERVICE_URL`: Railway service HTTPS origin, without a trailing slash.
   - `MEDIA_SERVICE_TOKEN`: same secret as Railway.
   - `MEDIA_SOURCE_SECRET`: a different long random secret used to sign short-lived URLs for private R2/KV uploads.
   - `MEDIA_ALLOWED_SOURCE_HOSTS`: comma-separated allowlist for external direct-media hosts used by creators. Your own site host is accepted automatically for same-origin inputs.
5. Deploy the Pages Functions and static site. The existing D1, KV and asset bindings must remain configured in the Cloudflare dashboard.

### Important operational notes

- Do not use this service to extract or download YouTube/Bilibili streams. Those providers retain their official player fallback. The FFmpeg pipeline is for creator-owned or otherwise authorized direct media sources only.
- Railway's local job metadata/output is ephemeral and held in one service instance. Keep one replica for this initial implementation; a restart expires in-progress jobs. For durable multi-replica production use, move completed outputs and job state to object storage/Redis before scaling horizontally.
- The browser uses the File System Access API when available for lower-memory streamed saves; browsers without it use a Blob fallback, which can consume memory for large 4K files.
- Configure a sensible `MEDIA_ALLOWED_SOURCE_HOSTS` list. The service rejects non-HTTPS URLs, private IPs and hosts outside that allowlist.
- HLS manifests can reference additional CDN hosts. For reliable processing, ensure all manifest/segment hosts are controlled and permitted; ordinary creator uploads stored by Dekho are the recommended input.
