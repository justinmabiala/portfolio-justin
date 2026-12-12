import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/server";
import { getResource } from "@/lib/admin/resources";
import { deleteRecord } from "../../actions";
import { Submit } from "@/components/admin/forms";
import { Notice } from "@/components/admin/Notice";

export default async function List({ params, searchParams }: PageProps<"/admin/[resource]">) {
  const { db } = await requireAdmin();
  const { resource: key } = await params;
  const resource = getResource(key);
  if (!resource) notFound();
  const { q, state, ok, error } = await searchParams;
  const search = typeof q === "string" ? q.toLowerCase() : "";
  const { data, error: readError } = await db.from(resource.table).select("*").order("sort_order");
  const label = (row: Record<string, unknown>) => {
    const v = row[resource.title];
    return typeof v === "string" ? v : ((v as { fr?: string })?.fr ?? "Sans titre");
  };
  const rows = (data ?? []).filter((r) => (!search || JSON.stringify(r).toLowerCase().includes(search)) && (state !== "published" || r.published) && (state !== "draft" || !r.published));
  return (
    <>
      <div className="head"><h1>{resource.label}</h1><Link className="btn btn-primary" href={`/admin/${key}/new`}>Ajouter : {resource.one}</Link></div>
      <Notice ok={ok} error={readError ? "Lecture impossible." : error} />
      <form className="toolbar" role="search">
        <input name="q" defaultValue={search} placeholder="Rechercher" aria-label="Rechercher" />
        <select name="state" defaultValue={typeof state === "string" ? state : ""} aria-label="État de publication">
          <option value="">Tout</option><option value="published">En ligne</option><option value="draft">Brouillons</option>
        </select>
        <button className="btn btn-ghost" type="submit">Filtrer</button>
      </form>
      {rows.length === 0 ? <p className="empty">Aucun élément à afficher.</p> : (
        <div className="table"><table>
          <thead><tr><th>Titre</th><th>Ordre</th><th>État</th><th><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id}>
              <td><Link href={`/admin/${key}/${r.id}`}>{label(r)}</Link></td>
              <td>{r.sort_order}</td>
              <td><span className="badge">{r.published ? "En ligne" : "Brouillon"}</span></td>
              <td><form action={deleteRecord.bind(null, key, r.id)}><Submit className="link-danger" confirm={`Supprimer définitivement « ${label(r)} » ?`}>Supprimer</Submit></form></td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
