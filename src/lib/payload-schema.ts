import { z } from "zod";

/**
 * Single wire contract for /webmcp-content.json.
 * Shared by: buildPayload (server, build-time validation) and the
 * WebMCP client script (boundary parse). One schema, one source
 * of truth for the agent-facing payload.
 */

const ToolWire = z.object({
  name: z.string(),
  title: z.string(),
  description: z.string(),
  inputSchema: z.record(z.string(), z.unknown()),
  outputSchema: z.record(z.string(), z.unknown()),
  annotations: z.object({
    effectHint: z.literal("none"),
    outputTrustHint: z.literal("trusted"),
    audienceHint: z.enum(["user", "developer"]),
  }),
});

const ProfilePayload = z.object({
  name: z.string(),
  handle: z.string(),
  legal: z.string(),
  site: z.string(),
  occupation: z.string(),
  statement: z.string(),
  email: z.string(),
  links: z.record(z.string(), z.string()),
});

const ProjectPayload = z.object({
  slug: z.string(),
  name: z.string(),
  dir: z.string(),
  section: z.string(),
  domain: z.enum(["sensing", "simulation", "learning", "systems"]),
  kind: z.enum(["independent", "research", "experiment", "production"]),
  status: z.enum(["active", "frozen", "done", "seed"]),
  title: z.string(),
  tagline: z.string(),
  purpose: z.string(),
  evidence: z.string(),
  scale: z.string(),
  synopsis: z.string(),
  stack: z.string(),
  license: z.string(),
  commitStats: z.string(),
  links: z.object({ repo: z.string().optional(), docs: z.string().optional(), results: z.string().optional() }),
  description: z.string(),
  marginalia: z.array(z.object({ ref: z.string(), text: z.string() })),
  architecture: z.array(z.object({ layer: z.string(), text: z.string() })),
  measurements: z.array(z.object({ q: z.string(), a: z.string(), src: z.string() })),
  statusText: z.string(),
});

const ResearchPayload = z.object({
  slug: z.string(),
  name: z.string(),
  status: z.enum(["done", "note"]),
  tags: z.array(z.object({ label: z.string(), kind: z.enum(["ok","warn","fail","neutral"]).default("neutral") })),
  lead: z.string(),
  findings: z.array(z.object({ k: z.string(), v: z.string() })),
});

const ExperiencePayload = z.object({
  roles: z.array(
    z.object({
      title: z.string(),
      org: z.string(),
      location: z.string().optional(),
      dates: z.string(),
      scope: z.string(),
      bullets: z.array(z.string()),
    })
  ),
  education: z.array(
    z.object({ degree: z.string(), school: z.string(), dates: z.string(), detail: z.string() })
  ),
  certifications: z.array(z.string()),
  awards: z.array(z.string()),
});

export const PayloadSchema = z.object({
  generated: z.string(),
  tools: z.array(ToolWire),
  profile: ProfilePayload,
  projects: z.array(ProjectPayload),
  research: z.array(ResearchPayload),
  now: z.object({
    updated: z.string(),
    items: z.array(
      z.object({ name: z.string(), what: z.string(), short: z.string().optional(), next: z.string(), status: z.enum(["active", "seed"]) })
    ),
  }),
  experience: ExperiencePayload,
  activity: z.array(
    z.object({ date: z.string(), tag: z.enum(["release", "benchmark", "decision", "finding", "experiment", "milestone"]), project: z.string().optional(), text: z.string() })
  ),
  notebooks: z.array(
    z.object({ slug: z.string(), title: z.string(), date: z.string(), project: z.string().optional(), tags: z.array(z.object({ label: z.string(), kind: z.enum(["ok","warn","fail","neutral"]) })), lead: z.string() })
  ),
  about: z.array(z.string()),
  principles: z.array(z.object({ n: z.string(), t: z.string(), d: z.string() })),
  toolchain: z.record(z.string(), z.string()),
  contact: z.array(z.object({ channel: z.string(), handle: z.string(), desc: z.string().optional() })),
});

export type WebMCPPayload = z.infer<typeof PayloadSchema>;
export type ProjectPayload = z.infer<typeof ProjectPayload>;
export type ResearchPayload = z.infer<typeof ResearchPayload>;