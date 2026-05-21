import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { getSession } from "@/lib/auth";

export const runtime = "nodejs";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const s = await getSession(); if (!s) return NextResponse.json({error:"unauth"},{status:401});
  const { id } = await params;
  const b = await req.json();
  const features = Array.isArray(b.features) ? b.features : String(b.features||"").split("\n").map((x:string)=>x.trim()).filter(Boolean);
  const rows = await sql`UPDATE services SET
    title=${b.title}, features=${JSON.stringify(features)}, price=${b.price},
    image=${b.image}, phone=${b.phone}, email=${b.email}, sort_order=${b.sort_order||0}, updated_at=NOW()
    WHERE id=${id} RETURNING *` as any[];
  return NextResponse.json(rows[0]);
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const s = await getSession(); if (!s) return NextResponse.json({error:"unauth"},{status:401});
  const { id } = await params;
  await sql`DELETE FROM services WHERE id=${id}`;
  return NextResponse.json({ ok:true });
}
