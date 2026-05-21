import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { sql, type Service } from "@/lib/db";
import AdminClient from "./AdminClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const rows = await sql`SELECT * FROM services ORDER BY sort_order ASC, id ASC` as any[];
  const services: Service[] = rows.map(r => ({ ...r, features: Array.isArray(r.features) ? r.features : JSON.parse(r.features||"[]") }));
  return <AdminClient initialServices={services} email={session.email}/>;
}
