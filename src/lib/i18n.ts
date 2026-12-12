export const locales = ["fr", "en"] as const;
export type Lang = (typeof locales)[number];
export const isLang = (v: string): v is Lang => (locales as readonly string[]).includes(v);
export const t = (v: { fr?: string; en?: string } | null | undefined, lang: Lang) => v?.[lang]?.trim() || v?.fr?.trim() || "";
/** Chemin public : le français est à la racine, l'anglais sous /en. */
export const href = (lang: Lang, path = "") => (lang === "en" ? `/en${path}` : path || "/");
