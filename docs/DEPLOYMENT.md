# Deployment — diwakar.sh

The build output is fully static (`dist/` after `bun run build`) — no server runtime,
no database, no API keys. Any static host works.

## Build

```sh
bun install
SITE_URL=https://diwakar.sh bun run build
```

`SITE_URL` drives the canonical/OG URLs and the sitemap index. The default is
`https://diwakar.sh` — set it to your real domain before publishing. (The repo folder is
`diwakar.sh`; the brand/domain is configurable precisely because the final domain had not
been purchased at build time.)

## Hosts

### Cloudflare Pages / Netlify / Vercel

- Build command: `bun run build`
- Output directory: `dist`
- Environment: `SITE_URL=https://<your-domain>`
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
(`/projects/ruview/` → `dist/projects/ruview/index.html`).

### GitHub Pages

`bun run build`, push `dist/` to the Pages branch (or use an action with
`with: path: dist`). `astro.config.mjs` uses an absolute `site`; a subpath deployment
would need `base` — not preconfigured.

## Post-deploy checks

1. `curl -I https://<domain>/` → 200; `/webmcp-content.json` → JSON with 16 tools.
2. Sitemap: `https://<domain>/sitemap-index.xml`.
3. OG image renders (`/og.png`).
4. WebMCP: open in a WebMCP-capable browser (Chromium with the agent tooling enabled) —
   `window.toolManager` truthy and 16 tools listed. Browsers without it are unaffected.

## Not deployed yet

No domain has been purchased or any service created — that awaits your authorization
(see `research/content-gaps.md`).