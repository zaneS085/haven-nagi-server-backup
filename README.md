# 凪NAGI蛙蛙的大池塘 — Haven Production Server Code Backup

Secret-free backup of the live production server code, custom Nagi Pond UI, Discord OIDC auth bridge, PWA assets, and reverse-proxy configuration running on `arm` (`source.zanes2006.top` / `chat.zanes2006.top`).

- **Snapshot Date**: 2026-12-07
- **Haven Base Image**: `ghcr.io/ancsemi/haven@sha256:2eee43f460e3ebdb9de310e49c102b87505ed7cc57f25e86d3d9ffdc74fef47e` (v4.31.1)
- **Active Frontend Release**: `a23da877f5d1896ff9ec`
- **Live Domains**: `https://source.zanes2006.top`, `https://chat.zanes2006.top`

## Directory Layout

| Path | Server Location | Purpose |
| --- | --- | --- |
| `haven/` | `/opt/haven/` | `compose.yaml`, custom Discord/Ferry/login patches, `nagi-ui/` theme/JS/assets, `ferry-sticker-png/`, and active release overlay source files (`production-repair-*`, `sso-password-settings-*`, `sync-perf-*`, `launch-deps-ws-8.23.1/package*.json`). |
| `pwa/` | `/var/www/haven-assets/pwa/` | `manifest.webmanifest` and multi-size `favicon.ico` served directly by Caddy. |
| `haven-discord-auth/` | `/opt/haven-discord-auth/` | Discord OIDC authentication bridge (`compose.yaml`, `server.js`, `issuer.js`, `discord-avatar.js`). |
| `ops/` | `/etc/caddy/Caddyfile`, `/etc/systemd/system/haven-offsite-backup.*` | Caddy reverse proxy config (with HSTS & PWA routes) and daily encrypted Google Drive offsite backup systemd units. |

## Intentionally Omitted (Server-Only Secrets & Runtime Data)

These files are **never** stored in Git and must be recreated or restored from encrypted offsite backups during disaster recovery:

- `/opt/haven-discord-auth/oidc.env` (OIDC client secret & Discord OAuth secrets)
- `/opt/haven-discord-auth/issuer-runtime/` (OIDC RSA signing key)
- `/opt/haven/registration-token`
- `/etc/caddy/haven-discord-edge-matcher.caddy` (edge proxy shared-secret header matcher)
- Docker volume `haven_data` (`/data/haven.db`, user uploads, stickers) — backed up daily via `haven-offsite-backup.timer`
- Compiled frontend bundles (`/var/www/haven-assets/assets/` & `frontend-assets/assets/`) — regenerated deterministically by `build-frontend.py`
- Vendored `node_modules` overlays under `/opt/haven/releases/launch-deps-ws-8.23.1/` — installed from `package-lock.json`

## Live `server_settings` Highlights

- `automod_link_mode = 'off'`
- `automod_link_min_account_hours = '0'`
- `automod_preview_allowlist_only = 'false'`
- `update_banner_admin_only = 'true'`
- Server-side `/api/plugins` & `/plugins/*` exclude `*Layout.plugin.js`

## Rebuilding Frontend Assets on Server

```bash
TMP=$(mktemp -d)
docker cp haven-haven-1:/app/public "$TMP/public"
(cd "$TMP" && python3 /opt/haven/releases/production-repair-075d30f23b8d0afe6395/build-frontend.py /opt/haven/releases/production-repair-075d30f23b8d0afe6395/frontend-assets)
rm -rf "$TMP"
```

> Note: Single-file Docker bind mounts (`app.html`, `login-index.html`, `nagi-pond.css`, `nagi-pond.js`, `server.js`) must be overwritten in-place to preserve file inodes, or restart the container (`docker compose up -d --force-recreate`).
