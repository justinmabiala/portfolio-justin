import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/data";
import { absolute } from "@/lib/seo";
import { href, locales } from "@/lib/i18n";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["", "/about", "/projects", "/contact", ...(await getProjects()).map((p) => `/projects/${p.slug}`)];
  return paths.flatMap((path) => locales.map((lang) => ({
    url: absolute(href(lang, path)),
    alternates: { languages: { fr: absolute(href("fr", path)), en: absolute(href("en", path)) } },
  })));
}
