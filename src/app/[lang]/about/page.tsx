import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries } from "@/content/ui";
import { isLang } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import * as data from "@/lib/data";
import { About, Educations, Experiences, Skills } from "@/components/sections/Sections";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta(lang, "/about", `${dictionaries[lang].nav.about} | Justin MABIALA`, dictionaries[lang].seoDescription);
}

export default async function Page({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dictionaries[lang];
  const [profile, skills, experiences, educations, certifications] = await Promise.all([
    data.getProfile(), data.getSkills(), data.getExperiences(), data.getEducations(), data.getCertifications(),
  ]);
  return (
    <>
      <h1 className="sr-only">{t.nav.about} : {profile.display_name}</h1>
      <About lang={lang} t={t} profile={profile} />
      <Skills lang={lang} t={t} skills={skills} />
      <Experiences lang={lang} t={t} items={experiences} />
      <Educations lang={lang} t={t} items={educations} certifications={certifications} />
    </>
  );
}
