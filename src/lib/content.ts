import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;
export type Research = CollectionEntry<"research">;

export async function getProfile() {
  const [profile] = await getCollection("profile");
  return profile;
}

export async function getProjects() {
  const projects = await getCollection("projects");
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getProject(slug: string) {
  const projects = await getProjects();
  return projects.find((p) => p.data.slug === slug);
}

export async function getResearch() {
  const research = await getCollection("research");
  return research.sort((a, b) => a.data.slug.localeCompare(b.data.slug));
}

export async function getNow() {
  const [now] = await getCollection("now");
  return now;
}

export async function getExperience() {
  const [experience] = await getCollection("experience");
  return experience;
}

export const DOMAINS = ["sensing", "simulation", "learning", "systems"] as const;
export const KINDS = ["independent", "research", "experiment", "production"] as const;
export const STATUS_CHIP: Record<string, "ok" | "warn" | "fail" | "neutral"> = {
  active: "ok",
  done: "ok",
  frozen: "warn",
  seed: "fail",
};

export async function getActivity() {
  const activity = await getCollection("activity");
  return activity.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export async function getNotebooks() {
  const notebooks = await getCollection("notebooks");
  return notebooks.sort((a, b) => b.data.date.localeCompare(a.data.date));
}