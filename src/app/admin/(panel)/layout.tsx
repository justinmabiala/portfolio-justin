import Link from "next/link";
import { logout } from "../actions";
import { requireAdmin } from "@/lib/supabase/server";
import { resources } from "@/lib/admin/resources";
import { Submit } from "@/components/admin/forms";

// Jamais pré-rendu : chaque requête revérifie la session.
export const dynamic = "force-dynamic";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();
  return (
    <div className="admin">
      <aside className="sidebar">
        <Link href="/admin" className="logo"><b>JM</b></Link>
        <nav aria-label="Administration">
          <Link href="/admin">Tableau de bord</Link>
          <Link href="/admin/messages">Messages</Link>
          {Object.entries(resources).map(([key, r]) => <Link key={key} href={`/admin/${key}`}>{r.label}</Link>)}
        </nav>
      </aside>
      <div>
        <header className="topbar">
          <span className="muted">{user.email}</span>
          <a href="/" target="_blank">Voir le site</a>
          <form action={logout}><Submit className="btn btn-ghost">Se déconnecter</Submit></form>
        </header>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
