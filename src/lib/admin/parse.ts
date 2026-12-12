import type { Resource } from "./resources";

export const isHttps = (v: string) => { try { return new URL(v).protocol === "https:"; } catch { return false; } };
export const isImage = (v: string) =>
  /^\/images\/[\w\-./]+\.(jpe?g|png|webp|avif)$/i.test(v) && !v.includes("..")
    ? true
    : isHttps(v) && new URL(v).hostname.endsWith(".supabase.co") && new URL(v).pathname.startsWith("/storage/v1/object/public/");

/** Transforme le formulaire en ligne de base ; seuls les champs déclarés sont acceptés. */
export function parseRecord(resource: Resource, form: FormData): { values: Record<string, unknown>; errors: string[] } {
  const values: Record<string, unknown> = {};
  const errors: string[] = [];
  const read = (name: string) => String(form.get(name) ?? "").trim();
  for (const f of resource.fields) {
    const fail = (why: string) => errors.push(`${f.label} : ${why}`);
    switch (f.type) {
      case "localized":
      case "localizedArea": {
        const value = { fr: read(`${f.name}.fr`), en: read(`${f.name}.en`) };
        if (f.required && !value.fr) fail("la version française est obligatoire.");
        values[f.name] = value;
        break;
      }
      case "tags": values[f.name] = read(f.name).split(",").map((v) => v.trim()).filter(Boolean); break;
      case "checks": values[f.name] = form.getAll(f.name).map(String).filter((v) => f.options!.some(([k]) => k === v)); break;
      case "boolean": values[f.name] = form.get(f.name) === "on"; break;
      case "number": {
        const n = Number(read(f.name) || 0);
        if (!Number.isInteger(n)) fail("nombre entier attendu."); else values[f.name] = n;
        break;
      }
      default: {
        const value = read(f.name);
        if (f.required && !value) fail("champ obligatoire.");
        else if (value && f.type === "url" && !isHttps(value)) fail("adresse https:// attendue.");
        else if (value && f.type === "image" && !isImage(value)) fail("chemin /images/… ou adresse Supabase Storage attendu.");
        else if (value && f.type === "select" && !f.options!.some(([k]) => k === value)) fail("valeur inconnue.");
        else if (value && f.name === "slug" && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) fail("minuscules, chiffres et tirets uniquement.");
        else if (value && f.name === "whatsapp" && !/^\d+$/.test(value)) fail("chiffres uniquement.");
        else values[f.name] = f.type === "date" ? value || null : value;
      }
    }
  }
  return { values, errors };
}
