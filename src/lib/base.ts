// Deploy base path (e.g. GitHub Pages subpath "/portfolio"). "" when serving at root.
// Vite statically replaces import.meta.env.BASE_URL at build for both server and client bundles.
export const base = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");