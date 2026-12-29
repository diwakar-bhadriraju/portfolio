import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// walker.sh — configurable domain (diwakar.sh for local/dev), never hardcoded.
const site = process.env.SITE_URL ?? "https://diwakar.sh";

export default defineConfig({
  site,
  base: process.env.BASE_PATH || "/",
  output: "static",
  integrations: [sitemap()],
  build: { inlineStylesheets: "auto" },
});