import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { getSession } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await sql`SELECT * FROM services ORDER BY sort_order ASC, id ASC` as any[];
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({error:"unauth"},{status:401});
  const b = await req.json();
  const features = Array.isArray(b.features) ? b.features : String(b.features||"").split("\n").map((x:string)=>x.trim()).filter(Boolean);
  const rows = await sql`INSERT INTO services (slug,title,features,price,image,phone,email,sort_order)
    VALUES (${b.slug},${b.title},${JSON.stringify(features)},${b.price},${b.image||"/assets/svc-photo.jpg"},${b.phone||"+919328017726"},${b.email||"rvrathod4567@gmail.com"},${b.sort_order||0})
    RETURNING *` as any[];
  return NextResponse.json(rows[0]);
}
