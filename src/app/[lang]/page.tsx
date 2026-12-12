import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries } from "@/content/ui";
import { isLang } from "@/lib/i18n";
import { absolute, jsonLd, pageMeta } from "@/lib/seo";
import * as data from "@/lib/data";
import { cvFile, profilePhoto } from "@/lib/assets";
import { About, Educations, Experiences, Hero, Services, Skills } from "@/components/sections/Sections";
import { Projects } from "@/components/sections/Projects";
import { Contact, channels } from "@/components/sections/Contact";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMeta(lang, "", dictionaries[lang].seoTitle, dictionaries[lang].seoDescription);
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dictionaries[lang];
  const [profile, projects, skills, experiences, educations, certifications] = await Promise.all([
    data.getProfile(), data.getProjects(), data.getSkills(), data.getExperiences(), data.getEducations(), data.getCertifications(),
  ]);
  const photo = profilePhoto();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person", "@id": `${absolute("/")}/#person`, name: profile.full_name, alternateName: profile.display_name, url: absolute("/"),
        jobTitle: profile.headline, address: { "@type": "PostalAddress", addressLocality: "Boma", addressCountry: "CD" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Université de l'Alliance Chrétienne" },
        sameAs: channels(profile).filter(([k]) => ["linkedin", "github", "facebook"].includes(k)).map(([, to]) => to),
        ...(photo && { image: absolute(photo) }),
      },
      { "@type": "WebSite", url: absolute("/"), name: "Justin MABIALA", inLanguage: ["fr", "en"], publisher: { "@id": `${absolute("/")}/#person` } },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Hero lang={lang} t={t} profile={profile} photo={photo} cv={cvFile()} />
      <About lang={lang} t={t} profile={profile} />
      <Skills lang={lang} t={t} skills={skills} />
      <Services lang={lang} t={t} />
      <Projects lang={lang} t={t} projects={projects} />
      <Experiences lang={lang} t={t} items={experiences} />
      <Educations lang={lang} t={t} items={educations} certifications={certifications} />
      <Contact lang={lang} t={t} profile={profile} />
    </>
  );
}
