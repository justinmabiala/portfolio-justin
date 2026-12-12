import type { Profile } from "@/config/site";
import type { Dictionary } from "@/content/ui";
import type { Lang } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "@/components/contact/ContactForm";

export function channels(profile: Profile) {
  return ([
    ["email", profile.email && `mailto:${profile.email}`, profile.email],
    ["phone", profile.phone && `tel:${profile.phone}`, profile.phone],
    ["whatsapp", profile.whatsapp && `https://wa.me/${profile.whatsapp}`, "wa.me"],
    ["linkedin", profile.linkedin, "linkedin.com"],
    ["github", profile.github, "github.com"],
    ["facebook", profile.facebook, "facebook.com"],
  ] as const).filter(([, to]) => to);
}

export function Contact({ lang, t, profile, standalone }: { lang: Lang; t: Dictionary; profile: Profile; standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section id="contact" className="section contact">
      <div className="wrap contact-grid">
        <div>
          <Title>{t.contactTitle}</Title>
          <ul className="channels">
            {channels(profile).map(([kind, to, text]) => (
              <li key={kind}>
                <a href={to} {...(to.startsWith("https") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <Icon name={kind} /><span><b>{t.channels[kind]}</b><small>{text}</small></span>
                  {to.startsWith("https") && <span className="sr-only">({t.newTab})</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm lang={lang} t={t.form} />
      </div>
    </section>
  );
}
