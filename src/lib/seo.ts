import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";
import { href, type Lang } from "./i18n";

export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  const url = href(lang, path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { fr: href("fr", path), en: href("en", path), "x-default": href("fr", path) } },
    openGraph: { type: "website", url, title, description, siteName: "Justin MABIALA", locale: lang === "fr" ? "fr_CD" : "en_US", images: [{ url: "/og", width: 1200, height: 630, alt: "Justin MABIALA" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og"] },
  };
}

/** JSON-LD sans risque de fermeture prématurée de la balise script. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
export const absolute = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
