import "server-only";
import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { profileDefaults, type Profile } from "@/config/site";
import * as seed from "@/content/seed";
import type { Project, Skill, Experience, Education, Certification } from "@/content/types";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_PUBLISHABLE_KEY;

/** Lecture publique. Le contenu local ne sert que si la base est absente ou en erreur (jamais pour une liste vide). */
async function published<T>(table: string, fallback: T[]): Promise<T[]> {
  if (!url || !key) return fallback;
  try {
    const db = createClient(url, key, {
      auth: { persistSession: false },
      global: { fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 300 } }) },
    });
    const { data, error } = await db.from(table).select("*").eq("published", true).order("sort_order");
    if (error) throw error;
    return data as T[];
  } catch (error) {
    console.error(`Lecture ${table} impossible, contenu local utilisé :`, (error as Error).message);
    return fallback;
  }
}

export const getProfile = cache(async (): Promise<Profile> => (await published<Profile>("profiles", [profileDefaults]))[0] ?? profileDefaults);
export const getProjects = cache(() => published<Project>("projects", seed.projects));
export const getSkills = cache(() => published<Skill>("skills", seed.skills));
export const getExperiences = cache(() => published<Experience>("experiences", seed.experiences));
export const getEducations = cache(() => published<Education>("educations", seed.educations));
export const getCertifications = cache(() => published<Certification>("certifications", seed.certifications));
