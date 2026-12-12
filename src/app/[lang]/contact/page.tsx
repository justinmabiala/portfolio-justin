import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries } from "@/content/ui";
import { isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getProfile } from "@/lib/data";
import { Contact } from "@/components/sections/Contact";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta(lang, "/contact", `${dictionaries[lang].nav.contact} | Justin MABIALA`, dictionaries[lang].contactTitle);
}

export default async function Page({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Contact lang={lang} t={dictionaries[lang]} profile={await getProfile()} standalone />;
}
