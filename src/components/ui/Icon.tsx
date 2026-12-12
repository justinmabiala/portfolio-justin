const paths: Record<string, string> = {
  email: "M3 6h18v12H3zM3 7l9 6 9-6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  whatsapp: "M3 21l1.7-4.8A8.5 8.5 0 1 1 8 19.4zM9 9c0 3.5 2.5 6 6 6",
  linkedin: "M4 4h16v16H4zM8 11v6M8 7v.01M12 17v-6m0 2.5c0-3.5 5-3.5 5 0V17",
  github: "m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16",
  facebook: "M14 21v-8h3l.5-3H14V8c0-1 .5-2 2-2h2V3h-3c-2.500 0-4 1.500-4 4v3H8v3h3v8",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18",
  window: "M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01",
  layers: "m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5",
  database: "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0",
  wrench: "M14 4a5 5 0 0 0-4.5 7L3 17.5 6.5 21l6.5-6.5A5 5 0 0 0 20 8l-3 3-4-4z",
  download: "M12 3v12m-5-5 5 5 5-5M4 20h16",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m3.5 5.5-2 5-5 2 2-5z",
  book: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v14",
  web: "m8 7-5 5 5 5m8-10 5 5-5 5",
  tools: "M14 4a5 5 0 0 0-4.5 7L3 17.5 6.5 21l6.5-6.5A5 5 0 0 0 20 8l-3 3-4-4z",
  management: "M4 4h6v6H4zM14 14h6v6h-6zM10 7h7v7",
  office: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  learning: "M4 19c5 0 4-14 9-14h7m-4-3 4 3-4 3",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  moon: "M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10",
};
export function Icon({ name, className = "icon" }: { name: string; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={paths[name]} /></svg>;
}
