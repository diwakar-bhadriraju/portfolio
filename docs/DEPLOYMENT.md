# Deployment — diwakar.sh

The build output is fully static (`dist/` after `bun run build`) — no server runtime,
no database, no API keys. Any static host works.

## Build

```sh
bun install
SITE_URL=https://diwakar.sh bun run build
```

| Env var | Default | Purpose |
|---|---|---|
| `SITE_URL` | `https://diwakar.sh` | Canonical/OG URLs + sitemap. Set to the real deployment URL. |
| `BASE_PATH` | `/` | Subpath deployments (e.g. `/portfolio/` on GitHub Pages). All internal links, assets and the WebMCP payload fetch are base-aware (`src/lib/base.ts`). Empty/`/` = domain root. |

## GitHub Pages (CI/CD — the live setup)

`.github/workflows/deploy.yml` builds with Bun and deploys with `actions/deploy-pages`
on every push to `main` (manual `workflow_dispatch` trigger available).

- **URL:** `https://diwakar-bhadriraju.github.io/portfolio/` (repo `portfolio` on `main`).
- **Base path:** the workflow sets `BASE_PATH=/portfolio/` (this repo's Pages subpath) and
  `SITE_URL` to the Pages URL — overridable with repository variables of the same names
  (Settings → Secrets and variables → Actions), e.g. when a custom domain lands.
- **Required repo setting (one-time):** Pages must use the workflow source —
  *Settings → Pages → Build and deployment → Source: GitHub Actions*. The old
  deployment's setting persists across the history reset, so it should already be wired.
- **Verification:** after the first run, open the Pages URL: the pathbar brand, footer,
  project pages and `webmcp-content.json` must all resolve under `/portfolio/`. This was
  tested locally against a subpath-served build (all links prefixed, payload 200,
  zero console errors).

## Other hosts

### Cloudflare Pages / Netlify / Vercel

- Build command: `bun run build`
- Output directory: `dist`
- Environment: `SITE_URL=https://<your-domain>` (no `BASE_PATH` at the root)
- No functions needed; the `webmcp-content.json` endpoint is a static generated file.

### Nginx (self-host or VPS)

```nginx
server {
  listen 443 ssl http2;
  server_name diwakar.sh;
  root /var/www/diwakar.sh/dist;
  index index.html;

  location / {
    try_files $uri $uri.html $uri/ =404;
  }
  location ~* \.(js|css|woff2|png|svg|json)$ {
    expires 7d;
    add_header Cache-Control "public, immutable";
  }
}
```

`try_files $uri $uri.html $uri/` covers Astro's `page/` + `page.html` emission
(`/projects/orbis/` → `dist/projects/orbis/index.html`).

## Post-deploy checks

1. `curl -I https://<domain>/` → 200; `/webmcp-content.json` → JSON with 16 tools (13 projects).
2. Sitemap: `https://<domain>/sitemap-index.xml`.
3. OG image renders (`/og.png`).
4. WebMCP: open in a WebMCP-capable browser (Chromium with the agent tooling enabled) —
   `window.toolManager` truthy and 16 tools listed. Browsers without it are unaffected.

## Not deployed yet

The only live deployment until now is the preview server on `localhost:4399`; the
GitHub Pages workflow will publish the site on the next push once the Pages setting is
confirmed. Publishing to a custom domain awaits your authorization.