"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { dictionaries } from "@/content/ui";
import { href, type Lang } from "@/lib/i18n";

export default function NotFound() {
  const pathname = usePathname();
  const lang: Lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
  const t = dictionaries[lang].notFound;
  return <section className="section wrap"><h1>{t.title}</h1><p>{t.text}</p><Link className="btn btn-primary" href={href(lang)}>{t.home}</Link></section>;
}
