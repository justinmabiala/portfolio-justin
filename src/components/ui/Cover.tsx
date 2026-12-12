import Image from "next/image";

/** Capture réelle si disponible ; sinon schéma abstrait, clairement présenté comme une illustration. */
export function Cover({ slug, image, name, label, priority }: { slug: string; image: string; name: string; label: string; priority?: boolean }) {
  if (image) return <div className="cover"><Image src={image} alt={name} fill sizes="(max-width: 760px) 100vw, 560px" priority={priority} /></div>;
  const seed = [...slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const n = (i: number, range: number) => (seed >>> (i * 3)) % range;
  const a = { x: 28 + n(1, 40), y: 28 + n(2, 30) };
  const b = { x: 232 - n(3, 40), y: 24 + n(4, 36) };
  const c = { x: 110 + n(5, 50), y: 118 + n(6, 20) };
  const box = (p: { x: number; y: number }, rows: number, accent = false) => (
    <g transform={`translate(${p.x} ${p.y})`}>
      <rect className="cv-box" width="100" height={20 + rows * 12} rx="7" />
      <rect className={accent ? "cv-head2" : "cv-head"} width="100" height="14" rx="7" />
      {Array.from({ length: rows }, (_, i) => <rect key={i} className="cv-line" x="10" y={22 + i * 12} width={40 + n(i + 2, 40)} height="4" rx="2" />)}
    </g>
  );
  return (
    <div className="cover cover-art">
      <svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path className="cv-link" d={`M${a.x + 100} ${a.y + 20} C ${b.x - 20} ${a.y + 20}, ${a.x + 120} ${b.y + 20}, ${b.x} ${b.y + 20}`} />
        <path className="cv-link" d={`M${a.x + 50} ${a.y + 44} V ${c.y + 14} H ${c.x}`} />
        {box(a, 2)}{box(b, 3, true)}{box(c, 3)}
      </svg>
      <span>{label}</span>
    </div>
  );
}
