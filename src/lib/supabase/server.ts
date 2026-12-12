import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const configured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY);

export async function serverClient() {
  const store = await cookies();
  return createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
    cookieOptions: { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" },
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try { list.forEach(({ name, value, options }) => store.set(name, value, options)); }
        catch { /* composant serveur : le proxy rafraîchit déjà la session */ }
      },
    },
  });
}

/** Barrière de chaque page et action d'administration. La base l'applique aussi via RLS. */
export async function requireAdmin() {
  if (!configured()) redirect("/admin/login?error=config");
  const db = await serverClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data: admin } = await db.rpc("is_admin");
  if (admin !== true) redirect("/admin/login?error=forbidden");
  return { db, user };
}
