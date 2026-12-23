# Dekho — Security Requirements & Implementation Plan
Prepared 2026-12-21 per Antony's Security.txt. No code changed yet; implementation after approval.
Baseline: OWASP ASVS Level 2 where applicable. No compliance claim.

## 1. Existing stack (verified from code)
- Frontend: vanilla HTML/CSS/JS (index.html, styles.css, app.js), no framework, no build step, no npm deps in production bundle.
- Backend: Cloudflare Pages advanced-mode Worker (_worker.js generated from functions/api/[[path]].js), REST JSON API under /api/*.
- Database: Cloudflare D1 (dekho-db), parameterized queries via prepare/bind. Tables auto-created in ensureSchema().
- Storage: Workers KV (dekho-videos, 20MB chunks, 100MB max upload); R2 code-ready, not activated (needs payment method).
- Auth: email+password (PBKDF2-SHA256 100k + salt, session token hashed in DB, HttpOnly+Secure+SameSite=Lax cookie, 30d), Continue with Google (OAuth, state cookie checked), YouTube connect OAuth (youtube.force-ssl, tokens server-side in D1).
- Roles: Guest, Registered user, Admin (email allowlist, server-side check; link-add API admin-only).
- Video: official YouTube/Bilibili embeds; personal MP4/WebM/MOV direct playback with Range; no transcoding/FFmpeg; no payments; no websockets; no live ingest (demo HLS only).
- Hosting: Cloudflare Pages direct-upload ZIP (5 files), HTTPS by default. Secrets in Cloudflare env vars (GOOGLE_CLIENT_SECRET encrypted).

## 2. Access-control matrix (current)
| Action | Guest | User | Admin |
|---|---|---|---|
| Watch public, search, live search | yes | yes | yes |
| Like/save/comment (Dekho) | local only | yes | yes |
| Real YouTube like/comment | no | if connected | if connected |
| Upload own video (<=100MB) | no | yes | yes |
| Add YouTube/Bilibili/exclusive link | no | no (403) | yes |
| Private video in lists | no | owner only | owner only |
| Set own password | no | yes | yes |

## 3. Gaps found in audit (2026-12-21)
P0:
1. Private video file URL (/api/media/*) has no ownership check — anyone with link can play a private video. Fix: check videos table visibility/owner before serving.
2. No rate limiting anywhere (login brute force, register spam, comment spam, upload abuse, search cost). Fix: D1/KV counters per IP+account on auth, register, comment, upload, index-video, download-click.
3. Upload validates extension/MIME from client only, no file-signature (magic bytes) check. Fix: verify MP4/WebM/MOV signatures server-side; reject mismatch.
4. No security headers (CSP, X-Content-Type-Options, Referrer-Policy, frame protection) on pages/API. Fix: add in Worker for HTML/API, careful not to break YouTube/Bilibili embeds.
5. index-video + download-click unauthenticated and unlimited (catalog spam / count inflation). Fix: rate limit + stricter validation.
P1:
6. No email verification / password reset flow. No logout-all-devices, no session list. Password change does not revoke other sessions.
7. Comment/title/description length limits partial; add strict server limits + link spam rules.
8. Upload quota per user (count + total storage) to protect KV cost; orphan chunk cleanup on failed upload.
9. Admin actions not audit-logged; add audit table (login, link-add, password set).
10. Error messages mix Banglish/English; standardize, no internal detail (already mostly generic).
P2:
11. Account deletion + data export + history clear (privacy).
12. Report/block/moderation queue for videos/comments; copyright takedown contact/process.
13. Backup: D1 export schedule + restore test; config backup (bindings/env names only).
14. Security tests (local wrangler): guest/user/admin matrix, private media 403, upload signature reject, rate-limit 429.
P3:
15. MFA for admin (TOTP), passkeys, signed playback URLs for paid content, R2 + transcoding isolation, payments security (when monetization starts), custom domain + Google verification.

## 4. Manual configuration (Antony)
- R2 activation (card/PayPal) if >100MB / proper storage wanted.
- Custom domain for Google sensitive-scope verification.
- Cloudflare dashboard: WAF/rate-limit rules + billing alerts (optional, after code limits).
- Admin password set in Profile (pending), Google account 2-step (done).

## 5. Rollback
Each phase = one ZIP deploy; previous deployment restorable in Cloudflare Pages dashboard. DB changes additive only (new tables/columns), no destructive migration.

## 6. Docs to create on approval
docs/security/: SECURITY_REQUIREMENTS, ACCESS_CONTROL_MATRIX, DEPLOYMENT_CHECKLIST, INCIDENT_RESPONSE, BACKUP_AND_RECOVERY + concise AGENTS.md section in project.
