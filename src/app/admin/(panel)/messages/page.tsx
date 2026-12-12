import { requireAdmin } from "@/lib/supabase/server";
import { deleteRecord, setMessageStatus } from "../../actions";
import { Submit } from "@/components/admin/forms";
import { Notice } from "@/components/admin/Notice";

const labels = { new: "Non lu", read: "Lu", archived: "Archivé" } as const;

export default async function Messages({ searchParams }: PageProps<"/admin/messages">) {
  const { db } = await requireAdmin();
  const { q, status, ok, error } = await searchParams;
  const search = typeof q === "string" ? q.toLowerCase() : "";
  let query = db.from("messages").select("*").order("created_at", { ascending: false }).limit(200);
  if (typeof status === "string" && status in labels) query = query.eq("status", status);
  const { data, error: readError } = await query;
  const rows = (data ?? []).filter((m) => !search || [m.full_name, m.email, m.subject, m.message].join(" ").toLowerCase().includes(search));
  return (
    <>
      <h1>Messages</h1>
      <Notice ok={ok} error={readError ? "Lecture impossible." : error} />
      <form className="toolbar" role="search">
        <input name="q" defaultValue={search} placeholder="Rechercher" aria-label="Rechercher" />
        <select name="status" defaultValue={typeof status === "string" ? status : ""} aria-label="État">
          <option value="">Tous</option>{Object.entries(labels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <button className="btn btn-ghost" type="submit">Filtrer</button>
      </form>
      {rows.length === 0 ? <p className="empty">Aucun message.</p> : rows.map((m) => (
        <details key={m.id} className="panel message">
          <summary><b>{m.subject}</b><span className="muted">{m.full_name}, {new Date(m.created_at).toLocaleString("fr-FR", { timeZone: "Africa/Kinshasa" })}</span><span className="badge">{labels[m.status as keyof typeof labels]}</span></summary>
          <p><a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}>{m.email}</a> · {m.project_type} · Budget : {m.budget || "non précisé"}</p>
          <p className="body">{m.message}</p>
          <div className="actions">
            {(["read", "new", "archived"] as const).filter((s) => s !== m.status).map((s) => (
              <form key={s} action={setMessageStatus.bind(null, m.id, s)}><Submit className="btn btn-ghost">Marquer : {labels[s].toLowerCase()}</Submit></form>
            ))}
            <form action={deleteRecord.bind(null, "messages", m.id)}><Submit className="link-danger" confirm="Supprimer définitivement ce message ?">Supprimer</Submit></form>
          </div>
        </details>
      ))}
    </>
  );
}
