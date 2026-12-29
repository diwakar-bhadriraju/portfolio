# WebMCP — diwakar.sh implementation notes

Status: **implemented and functionally verified** (2026-12-29).

## What WebMCP is (verified from the spec, 2026-12-28)

WebMCP (W3C Community Group draft, webmachinelearning/webmcp) is a JavaScript API that
lets a web page expose "tools" to browser agents and assistive technologies:

- `window.toolManager` — `[SecureContext]`, present only on HTTPS (or localhost) in
  supporting browsers.
- `registerTool({ name, naturalLanguageProperties, execute })` — name charset
  `[A-Za-z0-9_.-]`, ≤128 chars; duplicate names reject with `InvalidStateError`;
  `description` must be non-empty; `inputSchema`/`outputSchema` are JSON Schema objects.
- `waitForToolsUntil(promise)` — signals asynchronous registration; consumers wait for
  the document's tools to be ready.
- Tools **with** naturalLanguageProperties are exposed to the browser agent and their
  input/result travel as JSON; tools without them are document-only (structured clone).
- Errors: tool rejection surfaces as `ToolExecutionError` whose message/cause carry the
  rejection; other failures map to `NotFoundError` / `DataCloneError` / `OperationError` /
  `AbortError`.
- Annotations: `effectHint` (`none`/`modifies`/`consequential`), `outputTrustHint`,
  `audienceHint`.

It is **not** a conventional MCP server, a JSON API, or metadata markup. This site
implements the real API and nothing that pretends to be it.

## This site's surface

16 read-only tools, one source of truth (`src/lib/tools.ts`), three consumers:

| Consumer | File |
|---|---|
| Catalog page | `src/pages/webmcp.astro` |
| Payload endpoint (static JSON) | `src/pages/webmcp-content.json.ts` → `/webmcp-content.json` |
| Client registration | `src/scripts/webmcp.ts` |

Tools: identity `get_profile get_about get_education get_experience get_skills get_contact
get_now` · projects `list_projects get_project search_projects filter_projects
get_project_architecture get_project_measurements` · research `list_research get_research
list_papers`.

- All annotations: `effectHint: "none"`, `outputTrustHint: "trusted"`, `audienceHint:
  "user"` (read-only, first-party data).
- Validation: payload parsed at the fetch boundary with a shared zod schema
  (`src/lib/payload-schema.ts`, also validating at build time); per-call input checks
  reject with actionable messages (e.g. unknown slug lists the valid choices).
- Content: the payload is generated from the same `content/` collections the pages
  render — no duplication (see `docs/ia.md`).

## Browser compatibility (measured, 2026-12-29)

- Managed headless Chromium (this test environment): `window.toolManager` is
  **undefined** → the site no-ops with zero errors; everything else works.
- Registration + execution + validation were verified against a spec-conformant
  `ToolManager` stub: 16/16 registered, `waitForToolsUntil` completed with no pending
  errors, all 16 execute paths exercised (incl. error paths).
- Chromium ships WebMCP behind its agent-tooling path; support is evolving — this site
  feature-detects and never claims universal agent compatibility.

## Verification record

`browser`-driven tests (this session): routes 200, payload JSON with 16 tools, stub
registration 16/16, `get_project`/`filter_projects`/`search_projects`/
`get_project_architecture`/`get_project_measurements`/`get_now`/`list_papers` correct,
four rejection paths correct. See the QA transcript in this session's history.

## Editing

Add/change tools in `src/lib/tools.ts`; the schema dictionary and the client's
`handlers` have to change with it — the build validates the payload against the schema,
and the QA stub test re-exercises every handler. Keep the `/webmcp` page copy in sync
(the row count test asserts 16).