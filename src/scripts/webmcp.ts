/**
 * diwakar.sh WebMCP client — registers the 16 read-only tools from the
 * frozen catalogue (src/lib/tools.ts) on any WebMCP-capable browser.
 *
 * Spec: https://webmachinelearning.github.io/webmcp/
 * - SecureContext only: window.toolManager exists only on HTTPS/localhost.
 * - Graceful degradation: no toolManager → no-op; the site is unchanged.
 * - Payload is schema-validated at this boundary (no unchecked casts);
 *   tool inputs are validated per-call with usable rejection messages.
 */

import { PayloadSchema, type ProjectPayload } from "../lib/payload-schema";

type ToolManager = {
  registerTool(tool: {
    name: string;
    naturalLanguageProperties?: {
      title?: string;
      description: string;
      inputSchema: Record<string, unknown>;
      outputSchema: Record<string, unknown>;
      annotations?: { effectHint: string; outputTrustHint: string; audienceHint: string };
    };
    execute: (input: Record<string, unknown>, options: { signal?: AbortSignal }) => Promise<unknown>;
  }): Promise<void>;
  waitForToolsUntil(promise: Promise<unknown>): void;
};

declare global {
  interface Window {
    toolManager?: ToolManager;
  }
}

const manager = window.toolManager;
if (manager) {
  const ready = (async () => {
    const raw: unknown = await fetch(import.meta.env.BASE_URL + "webmcp-content.json").then((r) => {
      if (!r.ok) throw new Error(`webmcp-content.json: HTTP ${r.status}`);
      return r.json();
    });
    const payload = PayloadSchema.parse(raw);
    const projects = payload.projects;

    const fail = (message: string) => {
      throw new Error(message);
    };

    const getProject = (slug: unknown, forWhat: string): ProjectPayload => {
      if (typeof slug !== "string" || !slug.trim()) fail(`${forWhat}: missing required string "slug"`);
      const project = projects.find((p) => p.slug === slug);
      if (!project) {
        fail(`${forWhat}: unknown slug "${slug}" — choices: ${projects.map((p) => p.slug).join(", ")}`);
      }
      return project;
    };

    const summary = (p: ProjectPayload) => ({
      slug: p.slug,
      name: p.name,
      domain: p.domain,
      kind: p.kind,
      status: p.status,
      purpose: p.purpose,
      evidence: p.evidence,
      scale: p.scale,
    });

    const getResearch = (slug: unknown) => {
      if (typeof slug !== "string" || !slug.trim()) fail(`get_research: missing required string "slug"`);
      const research = payload.research.find((r) => r.slug === slug);
      if (!research) fail(`get_research: unknown slug "${slug}"`);
      return research;
    };

    const handlers: Record<string, (input: Record<string, unknown>) => unknown> = {
      get_profile: () => payload.profile,
      get_about: () => ({ about: payload.about, principles: payload.principles }),
      get_education: () => ({ education: payload.experience.education }),
      get_experience: () => ({
        roles: payload.experience.roles,
        certifications: payload.experience.certifications,
        awards: payload.experience.awards,
      }),
      get_skills: () => ({ toolchain: payload.toolchain }),
      get_contact: () => ({ email: payload.profile.email, contact: payload.contact }),
      get_now: () => payload.now,
      list_projects: () => ({ projects: projects.map(summary) }),
      get_project: (input) => ({ project: getProject(input.slug, "get_project") }),
      search_projects: (input) => {
        if (typeof input.q !== "string" || !input.q.trim()) fail("search_projects: missing required string \"q\"");
        const q = input.q.toLowerCase();
        const hits = projects.filter((p) =>
          [p.slug, p.name, p.purpose, p.stack, p.synopsis, p.description, p.domain, p.kind, p.status]
            .join(" ")
            .toLowerCase()
            .includes(q)
        );
        return { projects: hits.map(summary) };
      },
      filter_projects: (input) => {
        const domains = ["sensing", "simulation", "learning", "systems"];
        const kinds = ["independent", "research", "experiment", "production"];
        const statuses = ["active", "frozen", "done", "seed"];
        if (input.domain !== undefined && typeof input.domain !== "string") fail("filter_projects: domain must be a string");
        if (input.kind !== undefined && typeof input.kind !== "string") fail("filter_projects: kind must be a string");
        if (input.status !== undefined && typeof input.status !== "string") fail("filter_projects: status must be a string");
        if (input.domain && !domains.includes(input.domain)) fail(`filter_projects: domain must be one of ${domains.join(", ")}`);
        if (input.kind && !kinds.includes(input.kind)) fail(`filter_projects: kind must be one of ${kinds.join(", ")}`);
        if (input.status && !statuses.includes(input.status)) fail(`filter_projects: status must be one of ${statuses.join(", ")}`);
        const hits = projects.filter(
          (p) =>
            (!input.domain || p.domain === input.domain) &&
            (!input.kind || p.kind === input.kind) &&
            (!input.status || p.status === input.status)
        );
        return { projects: hits.map(summary) };
      },
      get_project_architecture: (input) => ({ architecture: getProject(input.slug, "get_project_architecture").architecture }),
      get_project_measurements: (input) => ({ measurements: getProject(input.slug, "get_project_measurements").measurements }),
      list_research: () => ({ research: payload.research }),
      get_research: (input) => ({ research: getResearch(input.slug) }),
      list_papers: () => ({ papers: payload.research.filter((r) => r.slug === "papers") }),
      list_activity: () => ({ entries: payload.activity }),
      list_notebooks: () => ({ notebooks: payload.notebooks }),
    };

    const registrations = payload.tools.map((tool) =>
      manager.registerTool({
        name: tool.name,
        naturalLanguageProperties: {
          title: tool.title,
          description: tool.description,
          inputSchema: tool.inputSchema,
          outputSchema: tool.outputSchema,
          annotations: tool.annotations,
        },
        execute: async (input, options) => {
          if (options.signal?.aborted) throw new DOMException("aborted", "AbortError");
          const handler = handlers[tool.name];
          if (!handler) throw new Error(`no handler for registered tool "${tool.name}"`);
          return handler(input);
        },
      })
    );
    await Promise.allSettled(registrations);
  })();

  manager.waitForToolsUntil(ready);
}