export function Notice({ ok, error }: { ok?: string | string[]; error?: string | string[] }) {
  if (typeof error === "string") return <p className="alert ko" role="alert">{error.slice(0, 120)}</p>;
  if (typeof ok === "string") return <p className="alert ok" role="status">{ok.slice(0, 120)}</p>;
  return null;
}
