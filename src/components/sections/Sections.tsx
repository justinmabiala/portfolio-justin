import Image from "next/image";
import Link from "next/link";
import type { Profile } from "@/config/site";
import type { Certification, Education, Experience, Skill } from "@/content/types";
import type { Dictionary } from "@/content/ui";
import { services } from "@/content/services";
import { href, t as tr, type Lang } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";

type Base = { lang: Lang; t: Dictionary };

export function Hero({ lang, t, profile, photo, cv }: Base & { profile: Profile; photo: string | null; cv: string | null }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          {profile.available && <p className="status"><i aria-hidden="true" />{t.available}</p>}
          <h1>
            <span className="hero-name">{profile.display_name}</span>
            <span className="hero-title">{t.heroTitle}</span>
          </h1>
          <p className="lead">{t.heroText}</p>
          <div className="actions">
            <Link className="btn btn-primary" href={`${href(lang)}#projects`}>{t.seeProjects}</Link>
            <Link className="btn btn-ghost" href={`${href(lang)}#contact`}>{t.contactMe}</Link>
            {cv && <a className="btn btn-link" href={cv} download><Icon name="download" />{t.cv}</a>}
          </div>
        </div>
        <figure className="record">
          <div className="record-photo">
            {photo
              ? <Image src={photo} alt={t.photoAlt} fill priority sizes="(max-width: 900px) 80vw, 380px" />
              : <div className="record-empty"><b aria-hidden="true">JM</b><span>{t.photoSlot}</span></div>}
          </div>
          <figcaption>
            <dl>
              <div><dt>{t.record.location}</dt><dd>{profile.location}</dd></div>
              <div><dt>{t.record.degree}</dt><dd>{t.record.degreeValue}</dd></div>
              <div><dt>{t.record.focus}</dt><dd>{t.record.focusValue}</dd></div>
            </dl>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function About({ lang, t, profile }: Base & { profile: Profile }) {
  return (
    <section id="about" className="section">
      <div className="wrap about">
        <div className="about-intro">
          <h2>{t.aboutTitle}</h2>
          <p className="pull">{t.aboutLead}</p>
          <p>{tr(profile.bio, lang)}</p>
        </div>
        <ul className="about-list">
          {t.aboutPoints.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

const categories = ["web", "tools", "management", "office", "learning"] as const;
export function Skills({ lang, t, skills }: Base & { skills: Skill[] }) {
  return (
    <section id="skills" className="section alt">
      <div className="wrap">
        <h2>{t.skillsTitle}</h2>
        <div className="skill-grid">
          {categories.map((category) => {
            const list = skills.filter((s) => s.category === category);
            if (!list.length) return null;
            return (
              <div key={category} className={`panel skill-${category}`}>
                <h3><Icon name={category} />{t.skillCategories[category]}</h3>
                {category === "learning" && <p className="muted">{t.learningNote}</p>}
                <ul>{list.map((s) => <li key={tr(s.name, "fr")}><code>{tr(s.name, lang)}</code><span>{tr(s.description, lang)}</span></li>)}</ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Services({ lang, t }: Base) {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <h2>{t.servicesTitle}</h2>
        <ul className="service-list">
          {services.map((s) => (
            <li key={s.title.fr}>
              <Icon name={s.icon} />
              <h3>{tr(s.title, lang)}</h3>
              <p>{tr(s.text, lang)}</p>
              <ul className="benefits">{s.benefits.map((b) => <li key={b.fr}>{tr(b, lang)}</li>)}</ul>
              <Link className="more" href={`${href(lang)}?type=${s.type}#contact`} aria-label={`${t.ask} : ${tr(s.title, lang)}`}>{t.ask}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Experiences({ lang, t, items }: Base & { items: Experience[] }) {
  if (!items.length) return null;
  return (
    <section id="experience" className="section alt">
      <div className="wrap narrow">
        <h2>{t.experienceTitle}</h2>
        <ol className="timeline">
          {items.map((x) => (
            <li key={`${x.organization}-${tr(x.role, "fr")}`}>
              <p className="period">{tr(x.period, lang)}</p>
              <div><h3>{tr(x.role, lang)}</h3><p className="org">{x.organization}</p>{tr(x.description, lang) && <p>{tr(x.description, lang)}</p>}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Educations({ lang, t, items, certifications }: Base & { items: Education[]; certifications: Certification[] }) {
  return (
    <section id="education" className="section">
      <div className="wrap">
        <h2>{t.educationTitle}</h2>
        <div className="degrees">
          {items.map((e) => (
            <article key={tr(e.degree, "fr")} className="degree">
              <p className="years">{e.period}</p>
              <h3>{tr(e.degree, lang)}</h3>
              {e.institution && <p>{e.institution}</p>}
              {tr(e.mention, lang) && <p className="seal">{t.mention} : {tr(e.mention, lang)}</p>}
            </article>
          ))}
        </div>
        {certifications.length > 0 && (
          <div id="certifications" className="certs">
            <h2>{t.certTitle}</h2>
            <ul>
              {certifications.map((c) => (
                <li key={tr(c.name, "fr")} className="panel">
                  {c.image_url && <Image src={c.image_url} alt={tr(c.name, lang)} width={480} height={340} />}
                  <h3>{tr(c.name, lang)}</h3>
                  <p className="muted">{[c.issuer, c.issued_on?.slice(0, 4)].filter(Boolean).join(", ")}</p>
                  <p className={`badge ${c.status}`}>{t.certStatus[c.status]}</p>
                  {c.credential_url && <a href={c.credential_url} target="_blank" rel="noopener noreferrer">{t.credential}</a>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
