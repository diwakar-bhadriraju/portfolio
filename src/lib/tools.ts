/**
 * diwakar.sh WebMCP tool catalogue — pure definitions, shared by:
 *  - /webmcp (catalog page renders from this)
 *  - /webmcp-content.json (payload endpoint)
 *  - src/scripts/webmcp.ts (client registration)
 * Exactly 18 read-only tools. Never add a tool here without adding it
 * to all three consumers and to the /webmcp page copy.
 */

export type ToolCategory = "IDENTITY" | "PROJECTS" | "RESEARCH";

export interface ToolDef {
  name: string;
  category: ToolCategory;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  outputSchema: Record<string, unknown>;
  annotations: {
    effectHint: "none";
    outputTrustHint: "trusted";
    audienceHint: "user" | "developer";
  };
}

const empty = () => ({ type: "object", properties: {}, additionalProperties: false }) as const;

const id = (fields: Record<string, unknown>, required: string[] = []) => ({
  type: "object",
  properties: fields,
  required,
  additionalProperties: false,
});

const projectSlug = { slug: { type: "string", description: "project slug, e.g. anima" } };
const str = (description: string) => ({ type: "string", description } as const);

export const TOOL_DEFS: ToolDef[] = [
  // ── identity ──────────────────────────────────────────────
  {
    name: "get_profile",
    category: "IDENTITY",
    title: "diwakar.sh profile",
    description: "Identity of the site owner: name, handle, occupation, statement, and public links.",
    inputSchema: empty(),
    outputSchema: id({ name: str("legal name"), handle: str("public handle"), site: str("domain"), occupation: str("role"), statement: str("positioning line"), links: str("object of public profile URLs") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_about",
    category: "IDENTITY",
    title: "About",
    description: "Narrative about the engineer: approach, principles, agent-first workflow.",
    inputSchema: empty(),
    outputSchema: id({ about: str("array of narrative paragraphs"), principles: str("array of working principles") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_education",
    category: "IDENTITY",
    title: "Education",
    description: "Formal education record.",
    inputSchema: empty(),
    outputSchema: id({ education: str("array of education entries") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_experience",
    category: "IDENTITY",
    title: "Experience",
    description: "Employment history: roles, organizations, dates, scopes, and bullet summaries.",
    inputSchema: empty(),
    outputSchema: id({ roles: str("array of roles"), certifications: str("array"), awards: str("array") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_skills",
    category: "IDENTITY",
    title: "Skills / toolchain",
    description: "Technical toolchain grouped by domain.",
    inputSchema: empty(),
    outputSchema: id({ toolchain: str("object: domain → tools") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_contact",
    category: "IDENTITY",
    title: "Contact channels",
    description: "Public contact channels: email and verified handles.",
    inputSchema: empty(),
    outputSchema: id({ email: str("email address"), contact: str("array of channels") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_now",
    category: "IDENTITY",
    title: "Now",
    description: "What the owner is currently building, one entry per active workstream, with the last-updated date.",
    inputSchema: empty(),
    outputSchema: id({ updated: str("ISO date"), items: str("array of current workstreams") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  // ── projects ──────────────────────────────────────────────
  {
    name: "list_projects",
    category: "PROJECTS",
    title: "List projects",
    description: "All public projects: slug, name, domain, status, purpose, evidence and scale numbers.",
    inputSchema: empty(),
    outputSchema: id({ projects: str("array of project summaries with status") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_project",
    category: "PROJECTS",
    title: "Get project",
    description: "Full project record: synopsis, stack, license, description, architecture, measurements, status.",
    inputSchema: id(projectSlug, ["slug"]),
    outputSchema: id({ project: str("full project record") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "search_projects",
    category: "PROJECTS",
    title: "Search projects",
    description: "Free-text search over project purpose, stack, description and domain.",
    inputSchema: id({ q: str("search query, case-insensitive substring") }, ["q"]),
    outputSchema: id({ projects: str("array of matching project summaries") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "filter_projects",
    category: "PROJECTS",
    title: "Filter projects",
    description: "Filter projects by domain (sensing|simulation|learning|systems) and/or status (active|frozen|done|seed).",
    inputSchema: id(
      { domain: str("optional: sensing, simulation, learning, systems"), status: str("optional: active, frozen, done, seed") },
      []
    ),
    outputSchema: id({ projects: str("array of matching project summaries") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_project_architecture",
    category: "PROJECTS",
    title: "Project architecture",
    description: "Layer-by-layer architecture record for a project.",
    inputSchema: id(projectSlug, ["slug"]),
    outputSchema: id({ architecture: str("array of layer records") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_project_measurements",
    category: "PROJECTS",
    title: "Project measurements",
    description: "The project's evidence table: measured quantities, values, and their sources.",
    inputSchema: id(projectSlug, ["slug"]),
    outputSchema: id({ measurements: str("array of {quantity, value, source}") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  // ── research ──────────────────────────────────────────────
  {
    name: "list_research",
    category: "RESEARCH",
    title: "List research",
    description: "Research and experiments: name, lead, verdict tags, findings.",
    inputSchema: empty(),
    outputSchema: id({ research: str("array of research summaries") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "get_research",
    category: "RESEARCH",
    title: "Get research entry",
    description: "One full experiment record with findings by key.",
    inputSchema: id({ slug: str("research slug: skynet, echo-mini, papers, mom6") }, ["slug"]),
    outputSchema: id({ research: str("full research record") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "list_papers",
    category: "RESEARCH",
    title: "List papers",
    description: "White papers and living records published by the owner.",
    inputSchema: empty(),
    outputSchema: id({ papers: str("array of paper entries") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  // ── activity & notebooks ──────────────────────────────────
  {
    name: "list_activity",
    category: "PROJECTS",
    title: "Engineering activity log",
    description: "Chronological engineering log: releases, benchmarks, decisions, findings and experiments with ISO dates.",
    inputSchema: empty(),
    outputSchema: id({ entries: str("array of {date, tag, project?, text}") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
  {
    name: "list_notebooks",
    category: "RESEARCH",
    title: "Architecture notebooks",
    description: "Deep technical write-ups: architecture, trade-offs, measurements and failure analysis.",
    inputSchema: empty(),
    outputSchema: id({ notebooks: str("array of {slug, title, date, project?, tags, lead}") }),
    annotations: { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" },
  },
];

export const CATEGORIES: ToolCategory[] = ["IDENTITY", "PROJECTS", "RESEARCH"];
export const TOOL_COUNT = TOOL_DEFS.length;