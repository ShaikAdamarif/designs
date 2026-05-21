import { neon } from "@neondatabase/serverless";
const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL not set");
export const sql = neon(url);

export type Service = {
  id: number; slug: string; title: string;
  features: string[]; price: string; image: string;
  phone: string; email: string; sort_order: number;
};
