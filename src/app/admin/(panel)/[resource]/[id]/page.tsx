import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/server";
import { getResource } from "@/lib/admin/resources";
import { RecordForm } from "@/components/admin/forms";

export default async function Edit({ params }: PageProps<"/admin/[resource]/[id]">) {
  const { db } = await requireAdmin();
  const { resource: key, id } = await params;
  const resource = getResource(key);
  if (!resource) notFound();
  let row: Record<string, unknown> = { sort_order: 100 };
  if (id !== "new") {
    const { data } = await db.from(resource.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    row = data;
  }
  return (
    <>
      <h1>{id === "new" ? "Ajouter" : "Modifier"} : {resource.one}</h1>
      <RecordForm resourceKey={key} resource={resource} id={id} row={row} />
    </>
  );
}
