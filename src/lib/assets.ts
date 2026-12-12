import "server-only";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

/** Fichiers déposés dans public/ et détectés à la construction du site. */
export function profilePhoto(): string | null {
  const dir = path.join(process.cwd(), "public", "images");
  if (!existsSync(dir)) return null;
  const file = readdirSync(dir).find((f) => /^profil\.(jpe?g|png|webp|avif)$/i.test(f));
  return file ? `/images/${file}` : null;
}
export function cvFile(): string | null {
  const dir = path.join(process.cwd(), "public", "documents");
  if (!existsSync(dir)) return null;
  const file = readdirSync(dir).find((f) => /^cv\.pdf$/i.test(f));
  return file ? `/documents/${file}` : null;
}
