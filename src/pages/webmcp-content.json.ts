import type { APIRoute } from "astro";
import { buildPayload } from "../lib/payload";

/**
 * The WebMCP payload: one JSON with every public fact the tools expose,
 * validated against the shared schema. The pages and the tools consume
 * the same content — this file is the wire format, nothing more.
 */
export const GET: APIRoute = async () => {
  const payload = await buildPayload();
  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300, stale-while-revalidate=3600",
    },
  });
};