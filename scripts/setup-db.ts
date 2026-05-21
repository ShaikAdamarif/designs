import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Set DATABASE_URL before running db:setup");
  process.exit(1);
}

const adminEmail = process.env.ADMIN_EMAIL || "rvrathod4567@gmail.com";
const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";
if (!adminPassword) {
  console.error("Set ADMIN_PASSWORD before running db:setup");
  process.exit(1);
}

const sql = neon(url);

const defaultServices = [
  { slug:"photo-editing", title:"Photo Editing", features:["Background Remove","HD Enhance","Face Retouch","Color Correction"], price:"Starting ₹99", image:"/assets/svc-photo.jpg" },
  { slug:"video-editing", title:"Video Editing", features:["Reels Editing","YouTube Videos","Cinematic Effects","Shorts Editing"], price:"Starting ₹399", image:"/assets/svc-video.jpg" },
  { slug:"thumbnail", title:"YouTube Thumbnail", features:["Gaming Thumbnail","Vlog Thumbnail","Podcast Thumbnail"], price:"Starting ₹149", image:"/assets/svc-thumb.jpg" },
  { slug:"logo", title:"Brand Logo Design", features:["Modern Logos","Minimal Logos","Gaming Logos"], price:"Starting ₹499", image:"/assets/svc-logo.jpg" },
  { slug:"card", title:"Business Card Design", features:["Professional Cards","Visiting Cards","Digital Cards"], price:"Starting ₹199", image:"/assets/svc-card.jpg" },
];

async function main() {
  await sql`CREATE TABLE IF NOT EXISTS admins (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
  )`;

  await sql`CREATE TABLE IF NOT EXISTS services (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    features JSONB NOT NULL DEFAULT '[]',
    price TEXT NOT NULL,
    image TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '+919328017726',
    email TEXT NOT NULL DEFAULT 'rvrathod4567@gmail.com',
    sort_order INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ DEFAULT NOW()
  )`;

  const hash = await bcrypt.hash(adminPassword, 12);
  await sql`INSERT INTO admins (email,password_hash) VALUES (${adminEmail},${hash})
            ON CONFLICT (email) DO UPDATE SET password_hash=EXCLUDED.password_hash`;
  console.log("Admin seeded:", adminEmail);

  for (let i=0;i<defaultServices.length;i++){
    const s = defaultServices[i];
    await sql`INSERT INTO services (slug,title,features,price,image,sort_order)
              VALUES (${s.slug},${s.title},${JSON.stringify(s.features)},${s.price},${s.image},${i})
              ON CONFLICT (slug) DO NOTHING`;
  }
  console.log("Services seeded.");
}

main().catch(e => { console.error(e); process.exit(1); });
