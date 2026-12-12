"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";

export function Header({ lang, t }: { lang: Lang; t: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const bare = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");
  const other: Lang = lang === "fr" ? "en" : "fr";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); document.getElementById("menu-button")?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };

  const home = href(lang);
  const anchor = (id: string) => `${home}#${id}`;
  const links: [string, string][] = [
    [t.nav.home, home], [t.nav.about, anchor("about")], [t.nav.skills, anchor("skills")], [t.nav.services, anchor("services")],
    [t.nav.projects, anchor("projects")], [t.nav.experience, anchor("experience")], [t.nav.education, anchor("education")], [t.nav.contact, anchor("contact")],
  ];

  return (
    <header className="header">
      <div className="wrap header-in">
        <Link href={home} className="logo" aria-label={`Justin MABIALA, ${t.nav.home}`}><b>JM</b></Link>
        <nav id="menu" aria-label={t.navLabel} className={open ? "nav open" : "nav"}>
          {links.map(([label, to]) => <Link key={to} href={to} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="btn btn-primary nav-cta" href={anchor("contact")} onClick={() => setOpen(false)}>{t.talk}</Link>
        </nav>
        <div className="header-tools">
          {/* Navigation complète : l'attribut lang de la page doit changer. */}
          <a className="tool" href={href(other, bare)} hrefLang={other} aria-label={t.switchLang}>{other.toUpperCase()}</a>
          <button type="button" className="tool" onClick={toggleTheme} aria-label={t.theme}>
            <Icon name="sun" className="icon only-dark" /><Icon name="moon" className="icon only-light" />
          </button>
          <button type="button" id="menu-button" className="tool burger" aria-expanded={open} aria-controls="menu" aria-label={open ? t.close : t.menu} onClick={() => setOpen(!open)}>
            <i /><i /><i />
          </button>
        </div>
      </div>
    </header>
  );
}
