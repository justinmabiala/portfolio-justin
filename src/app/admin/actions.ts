"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { configured, requireAdmin, serverClient } from "@/lib/supabase/server";
import { getResource } from "@/lib/admin/resources";
import { parseRecord } from "@/lib/admin/parse";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const enc = encodeURIComponent;

export async function login(form: FormData) {
  if (!configured()) redirect("/admin/login?error=config");
  const db = await serverClient();
  const { error } = await db.auth.signInWithPassword({ email: String(form.get("email")), password: String(form.get("password")) });
  if (error) redirect("/admin/login?error=credentials");
  redirect("/admin");
}

export async function logout() {
  const db = await serverClient();
  await db.auth.signOut();
  redirect("/admin/login");
}

export type SaveState = { errors: string[]; values?: Record<string, unknown> };

export async function saveRecord(key: string, id: string, _state: SaveState, form: FormData): Promise<SaveState> {
  const { db } = await requireAdmin();
  const resource = getResource(key);
  if (!resource || (id !== "new" && !uuid.test(id))) return { errors: ["Élément inconnu."] };
  const { values, errors } = parseRecord(resource, form);
  if (errors.length) return { errors };
  const query = id === "new" ? db.from(resource.table).insert(values) : db.from(resource.table).update(values).eq("id", id);
  const { data, error } = await query.select("id");
  if (error) return { errors: [error.code === "23505" ? "Cette adresse de page existe déjà." : `Enregistrement refusé : ${error.message}`] };
  if (!data?.length) return { errors: ["Aucune ligne modifiée : vérifiez vos droits."] };
  revalidatePath("/", "layout");
  redirect(`/admin/${key}?ok=${enc("Enregistré.")}`);
}

export async function deleteRecord(key: string, id: string) {
  const { db } = await requireAdmin();
  const resource = key === "messages" ? { table: "messages" } : getResource(key);
  if (!resource || !uuid.test(id)) redirect("/admin");
  const { error } = await db.from(resource.table).delete().eq("id", id);
  revalidatePath("/", "layout");
  redirect(`/admin/${key}?${error ? `error=${enc("Suppression impossible.")}` : `ok=${enc("Supprimé.")}`}`);
}

export async function setMessageStatus(id: string, status: "new" | "read" | "archived") {
  const { db } = await requireAdmin();
  if (!uuid.test(id) || !["new", "read", "archived"].includes(status)) redirect("/admin/messages");
  await db.from("messages").update({ status }).eq("id", id);
  redirect(`/admin/messages?ok=${enc("Message mis à jour.")}`);
}
