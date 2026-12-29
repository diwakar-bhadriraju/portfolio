import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const chip = z.enum(["ok", "warn", "fail", "neutral"]);

const markdown = { pattern: "**/*.md" } as const;

const profile = defineCollection({
  loader: glob({ ...markdown, base: "content/profile" }),
  schema: z.object({
    name: z.string(),
    handle: z.string(),
    legal: z.string(),
    site: z.string(),
    location: z.string().optional(),
    email: z.string().email(),
    occupation: z.string(),
    statement: z.string(),
    headline: z.string(),
    man: z.record(z.string()).optional(),
    chips: z.array(z.object({ text: z.string(), kind: chip.default("neutral") })),
    links: z.record(z.string()),
    about: z.array(z.string()).optional(),
    principles: z.array(z.object({ n: z.string(), t: z.string(), d: z.string() })).optional(),
    toolchain: z.record(z.string()).optional(),
    contact: z.array(z.object({ channel: z.string(), handle: z.string(), desc: z.string().optional() })),
  }),
});

const projects = defineCollection({
  loader: glob({ ...markdown, base: "content/projects" }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    dir: z.string(),
    section: z.string(),
    domain: z.enum(["sensing", "simulation", "learning", "systems"]),
    kind: z.enum(["independent", "research", "experiment", "production"]),
    status: z.enum(["active", "frozen", "done", "seed"]),
    chip: chip.default("neutral"),
    title: z.string(),
    tagline: z.string(),
    purpose: z.string(),
    evidence: z.string(),
    scale: z.string(),
    synopsis: z.string(),
    stack: z.string(),
    license: z.string(),
    commitStats: z.string(),
    order: z.number(),
    links: z.object({ repo: z.string().optional(), docs: z.string().optional(), results: z.string().optional() }),
    description: z.string(),
    marginalia: z.array(z.object({ ref: z.string(), text: z.string() })),
    architecture: z.array(z.object({ layer: z.string(), text: z.string() })),
    measurements: z.array(z.object({ q: z.string(), a: z.string(), src: z.string() })),
    decisions: z.array(z.string()).optional(),
    limitations: z.array(z.string()).optional(),
    statusText: z.string(),
  }),
});

const research = defineCollection({
  loader: glob({ ...markdown, base: "content/research" }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    status: z.enum(["done", "note"]),
    tags: z.array(z.object({ label: z.string(), kind: chip.default("neutral") })),
    lead: z.string(),
    findings: z.array(z.object({ k: z.string(), v: z.string() })),
  }),
});

const activity = defineCollection({
  loader: glob({ ...markdown, base: "content/activity" }),
  schema: z.object({
    date: z.string(), // ISO date, e.g. 2026-12-29 — reverse-chronological on /log
    tag: z.enum(["release", "benchmark", "decision", "finding", "experiment", "milestone"]),
    project: z.string().optional(),
    text: z.string(),
  }),
});

const notebooks = defineCollection({
  loader: glob({ ...markdown, base: "content/notebooks" }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    date: z.string(),
    project: z.string().optional(),
    tags: z.array(z.object({ label: z.string(), kind: chip.default("neutral") })),
    lead: z.string(),
  }),
});

const now = defineCollection({
  loader: glob({ ...markdown, base: "content/now", pattern: "*.md" }),
  schema: z.object({
    updated: z.string(),
    items: z.array(
      z.object({
        name: z.string(),
        what: z.string(),
        short: z.string().optional(),
        next: z.string(),
        status: z.enum(["active", "seed"]),
      })
    ),
  }),
});

const experience = defineCollection({
  loader: glob({ ...markdown, base: "content/experience", pattern: "*.md" }),
  schema: z.object({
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
    education: z.array(z.object({ degree: z.string(), school: z.string(), dates: z.string(), detail: z.string() })),
    certifications: z.array(z.string()),
    awards: z.array(z.string()),
  }),
});

export const collections = { profile, projects, research, now, experience, activity, notebooks };