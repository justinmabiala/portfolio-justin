import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dictionaries } from "@/content/ui";
import { href, isLang, t as tr } from "@/lib/i18n";
import { absolute, jsonLd, pageMeta } from "@/lib/seo";
import { getProjects } from "@/lib/data";
import { Cover } from "@/components/ui/Cover";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = (await getProjects()).find((x) => x.slug === slug);
  if (!isLang(lang) || !p) return {};
  return pageMeta(lang, `/projects/${slug}`, `${tr(p.name, lang)} | Justin MABIALA`, tr(p.summary, lang));
}

export default async function Page({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = (await getProjects()).find((p) => p.slug === slug);
  if (!isLang(lang) || !project) notFound();
  const t = dictionaries[lang];
  const name = tr(project.name, lang);
  const features = tr(project.features, lang).split("\n").map((f) => f.trim()).filter(Boolean);
  const blocks = [
    [t.project.problem, tr(project.problem, lang)],
    [t.project.solution, tr(project.solution, lang)],
    [t.project.role, tr(project.role, lang)],
  ].filter(([, text]) => text);
  const incomplete = !tr(project.role, lang) || !features.length;
  const schema = {
    "@context": "https://schema.org", "@type": "CreativeWork", name, description: tr(project.summary, lang), inLanguage: lang,
    url: absolute(href(lang, `/projects/${slug}`)), author: { "@type": "Person", name: "Justin MABIALA MABIALA", url: absolute("/") },
  };
  return (
    <article className="case wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Link className="back" href={href(lang, "/projects")}>{t.project.back}</Link>
      <h1>{name}</h1>
      <p className="lead">{tr(project.summary, lang)}</p>
      <Cover slug={project.slug} image={project.image_url} name={name} label={t.illustration} priority />
      <div className="case-grid">
        <aside>
          <dl>
            <div><dt>{t.project.context}</dt><dd>{tr(project.context, lang)}</dd></div>
            <div><dt>{t.project.status}</dt><dd>{tr(project.status, lang)}</dd></div>
            {project.technologies.length > 0 && <div><dt>{t.project.technologies}</dt><dd className="chips">{project.technologies.map((x) => <code key={x}>{x}</code>)}</dd></div>}
          </dl>
          <div className="actions">
            {project.repo_url && <a className="btn btn-ghost" href={project.repo_url} target="_blank" rel="noopener noreferrer">{t.project.repo}</a>}
            {project.demo_url && <a className="btn btn-primary" href={project.demo_url} target="_blank" rel="noopener noreferrer">{t.project.demo}</a>}
          </div>
        </aside>
        <div>
          {blocks.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
          {features.length > 0 && <section><h2>{t.project.features}</h2><ul>{features.map((f) => <li key={f}>{f}</li>)}</ul></section>}
          {incomplete && <p className="notice">{t.project.pending}</p>}
          <section className="case-cta"><h2>{t.project.discuss}</h2><Link className="btn btn-primary" href={`${href(lang)}#contact`}>{t.talk}</Link></section>
        </div>
      </div>
    </article>
  );
}
