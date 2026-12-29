import { getProfile, getProjects, getResearch, getNow, getExperience, getActivity, getNotebooks } from "./content";
import { TOOL_DEFS } from "./tools";
import { PayloadSchema, type WebMCPPayload } from "./payload-schema";

/**
 * Builds the single public payload that feeds BOTH the WebMCP tools
 * and the content the pages display. Pages render from the content
 * collections; tools read this JSON. No duplication. Output is
 * validated against the shared schema at build time.
 */
export async function buildPayload(): Promise<WebMCPPayload> {
  const [profile, projects, research, now, experience, activity, notebooks] = await Promise.all([
    getProfile(),
    getProjects(),
    getResearch(),
    getNow(),
    getExperience(),
    getActivity(),
    getNotebooks(),
  ]);

  const raw = {
    generated: new Date().toISOString(),
    tools: TOOL_DEFS.map(({ name, title, description, inputSchema, outputSchema, annotations }) => ({
      name,
      title,
      description,
      inputSchema,
      outputSchema,
      annotations,
    })),
    profile: {
      name: profile.data.name,
      handle: profile.data.handle,
      legal: profile.data.legal,
      site: profile.data.site,
      occupation: profile.data.occupation,
      statement: profile.data.statement,
      email: profile.data.email,
      links: profile.data.links,
    },
    projects: projects.map((p) => ({
      slug: p.data.slug,
      name: p.data.name,
      dir: p.data.dir,
      section: p.data.section,
      domain: p.data.domain,
      kind: p.data.kind,
      status: p.data.status,
      title: p.data.title,
      tagline: p.data.tagline,
      purpose: p.data.purpose,
      evidence: p.data.evidence,
      scale: p.data.scale,
      synopsis: p.data.synopsis,
      stack: p.data.stack,
      license: p.data.license,
      commitStats: p.data.commitStats,
      links: p.data.links,
      description: p.data.description,
      marginalia: p.data.marginalia,
      architecture: p.data.architecture,
      measurements: p.data.measurements,
      statusText: p.data.statusText,
    })),
    research: research.map((r) => ({
      slug: r.data.slug,
      name: r.data.name,
      status: r.data.status,
      tags: r.data.tags,
      lead: r.data.lead,
      findings: r.data.findings,
    })),
    now: {
      updated: now.data.updated,
      items: now.data.items,
    },
    experience: {
      roles: experience.data.roles,
      education: experience.data.education,
      certifications: experience.data.certifications,
      awards: experience.data.awards,
    },
    activity: activity.map((a) => ({
      date: a.data.date,
      tag: a.data.tag,
      project: a.data.project,
      text: a.data.text,
    })),
    notebooks: notebooks.map((n) => ({
      slug: n.data.slug,
      title: n.data.title,
      date: n.data.date,
      project: n.data.project,
      tags: n.data.tags,
      lead: n.data.lead,
    })),
    about: profile.data.about ?? [],
    principles: profile.data.principles ?? [],
    toolchain: profile.data.toolchain ?? {},
    contact: profile.data.contact,
  };

  return PayloadSchema.parse(raw);
}