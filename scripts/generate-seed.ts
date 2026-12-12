import { writeFileSync } from "node:fs";
import { profileDefaults } from "../src/config/site.ts";
import { projects, skills, experiences, educations } from "../src/content/seed.ts";

const q = (v: unknown): string => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "boolean" || typeof v === "number") return String(v);
  if (Array.isArray(v)) return `array[${v.map(q).join(",")}]::text[]`;
  if (typeof v === "object") return `${q(JSON.stringify(v))}::jsonb`;
  return `'${String(v).replaceAll("'", "''")}'`;
};
const insert = (table: string, rows: object[]) => {
  const cols = Object.keys(rows[0]);
  const values = rows.map((r) => `(${cols.map((c) => q((r as Record<string, unknown>)[c])).join(", ")})`).join(",\n  ");
  return `insert into public.${table} (${cols.join(", ")})\nselect * from (values\n  ${values}\n) as v\nwhere not exists (select 1 from public.${table});\n`;
};
const ordered = <T extends object>(rows: T[]) => rows.map((r, i) => ({ ...r, published: true, sort_order: (i + 1) * 10 }));

writeFileSync(
  "supabase/migrations/20261209000100_seed.sql",
  [
    "-- Généré par `npm run seed:sql` : n'insère que dans les tables vides.",
    insert("profiles", ordered([profileDefaults])),
    insert("projects", ordered(projects)),
    insert("skills", ordered(skills)),
    insert("experiences", ordered(experiences)),
    insert("educations", ordered(educations)),
  ].join("\n"),
);
