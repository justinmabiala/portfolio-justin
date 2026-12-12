"use client";
import Link from "next/link";
import { useState } from "react";
import type { Dictionary } from "@/content/ui";
import { Cover } from "@/components/ui/Cover";

export type Card = { slug: string; to: string; name: string; summary: string; context: string; status: string; categories: string[]; technologies: string[]; image: string };

export function Gallery({ cards, t, level = 3 }: { cards: Card[]; t: Dictionary; level?: 2 | 3 }) {
  const [filter, setFilter] = useState<keyof Dictionary["filters"]>("all");
  const shown = filter === "all" ? cards : cards.filter((c) => c.categories.includes(filter));
  const Title = `h${level}` as "h2" | "h3";
  return (
    <>
      <div className="filters" role="group" aria-label={t.filterLabel}>
        {(Object.keys(t.filters) as (keyof Dictionary["filters"])[]).map((key) => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{t.filters[key]}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} / {cards.length}</p>
      {shown.length === 0 ? <p className="empty">{t.noProject}</p> : (
        <ul className="projects">
          {shown.map((c) => (
            <li key={c.slug} className="project">
              <Cover slug={c.slug} image={c.image} name={c.name} label={t.illustration} />
              <div className="project-body">
                <Title><Link href={c.to}>{c.name}</Link></Title>
                <p>{c.summary}</p>
                {c.technologies.length > 0 && <p className="chips">{c.technologies.map((x) => <code key={x}>{x}</code>)}</p>}
                <p className="project-meta"><span className="badge">{c.status}</span><span aria-hidden="true" className="more">{t.caseStudy}</span></p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
