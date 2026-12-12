import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { parseRecord } from "@/lib/admin/parse";
import { getResource, resources } from "@/lib/admin/resources";
import { projects, certifications } from "@/content/seed";
import { dictionaries } from "@/content/ui";
import { href } from "@/lib/i18n";

const form = (values: Record<string, string>) => { const f = new FormData(); Object.entries(values).forEach(([k, v]) => f.append(k, v)); return f; };

describe("administration", () => {
  it("n'accepte que les champs déclarés", () => {
    const { values } = parseRecord(resources.skills, form({ "name.fr": "Git", category: "tools", user_id: "x", id: "y" }));
    expect(values).not.toHaveProperty("user_id");
    expect(values).not.toHaveProperty("id");
    expect(values.published).toBe(false);
  });
  it("rejette les adresses et valeurs dangereuses", () => {
    const { errors } = parseRecord(resources.projects, form({ "name.fr": "A", slug: "Mauvais Slug", repo_url: "javascript:alert(1)", image_url: "https://evil.example/x.png" }));
    expect(errors).toHaveLength(3);
  });
  it("ignore les ressources inconnues", () => {
    expect(getResource("admins")).toBeUndefined();
    expect(getResource("toString")).toBeUndefined();
  });
});

describe("contenus", () => {
  it("a des adresses de projet uniques et les deux langues", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    for (const p of projects) expect(p.name.en && p.summary.fr && p.summary.en && p.status.fr).toBeTruthy();
  });
  it("ne publie aucune certification non vérifiée", () => expect(certifications).toEqual([]));
  it("traduit toute l'interface", () => {
    const keys = (o: object): string[] => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" ? keys(v).map((s) => `${k}.${s}`) : [k]));
    expect(keys(dictionaries.en)).toEqual(keys(dictionaries.fr));
  });
  it("construit les adresses bilingues", () => {
    expect([href("fr"), href("en"), href("fr", "/projects"), href("en", "/projects")]).toEqual(["/", "/en", "/projects", "/en/projects"]);
  });
});

describe("sécurité de la base", () => {
  const sql = readFileSync("supabase/migrations/20261209000000_portfolio.sql", "utf8");
  it("active RLS et ne donne aucune écriture aux visiteurs", () => {
    expect(sql).toContain("enable row level security");
    expect(sql).not.toMatch(/grant [^;]*(insert|update|delete)[^;]* to anon/i);
    expect(sql).not.toContain("SERVICE_ROLE");
  });
});
