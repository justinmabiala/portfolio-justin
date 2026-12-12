import Link from "next/link";
import { requireAdmin } from "@/lib/supabase/server";
import { resources } from "@/lib/admin/resources";

export default async function Dashboard() {
  const { db } = await requireAdmin();
  const count = async (table: string, column?: string, value?: string | boolean) => {
    let query = db.from(table).select("*", { count: "exact", head: true });
    if (column) query = query.eq(column, value!);
    const { count: n, error } = await query;
    return error ? "?" : (n ?? 0);
  };
  const [unread, total, cards] = await Promise.all([
    count("messages", "status", "new"),
    count("messages"),
    Promise.all(Object.entries(resources).filter(([k]) => k !== "profiles").map(async ([key, r]) => ({ key, label: r.label, total: await count(r.table), published: await count(r.table, "published", true) }))),
  ]);
  return (
    <>
      <h1>Tableau de bord</h1>
      <ul className="stats">
        <li className="panel"><Link href="/admin/messages?status=new">Messages non lus</Link><b>{unread}</b><span>{total} au total</span></li>
        {cards.map((c) => <li key={c.key} className="panel"><Link href={`/admin/${c.key}`}>{c.label}</Link><b>{c.total}</b><span>{c.published} en ligne</span></li>)}
      </ul>
    </>
  );
}
