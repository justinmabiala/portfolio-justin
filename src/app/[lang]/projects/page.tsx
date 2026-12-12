import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries } from "@/content/ui";
import { isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getProjects } from "@/lib/data";
import { Projects } from "@/components/sections/Projects";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta(lang, "/projects", `${dictionaries[lang].projectsTitle} | Justin MABIALA`, dictionaries[lang].projectsIntro);
}

export default async function Page({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Projects lang={lang} t={dictionaries[lang]} projects={await getProjects()} standalone />;
}
