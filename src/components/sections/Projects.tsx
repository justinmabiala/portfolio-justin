import type { Project } from "@/content/types";
import type { Dictionary } from "@/content/ui";
import { href, t as tr, type Lang } from "@/lib/i18n";
import { Gallery } from "@/components/projects/Gallery";

export function Projects({ lang, t, projects, standalone }: { lang: Lang; t: Dictionary; projects: Project[]; standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section id="projects" className="section alt">
      <div className="wrap">
        <Title>{t.projectsTitle}</Title>
        <p className="lead">{t.projectsIntro}</p>
        <Gallery t={t} level={standalone ? 2 : 3} cards={projects.map((p) => ({
          slug: p.slug, to: href(lang, `/projects/${p.slug}`), name: tr(p.name, lang), summary: tr(p.summary, lang), context: tr(p.context, lang),
          status: tr(p.status, lang), categories: p.categories, technologies: p.technologies, image: p.image_url,
        }))} />
      </div>
    </section>
  );
}
