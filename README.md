# Bestie Visuals

Premium Next.js 15 site for Bestie Visuals Studio, ready for Vercel deployment with Neon Postgres.

## What is included

- Public portfolio website
- Admin login at `/admin/login`
- Add, edit, and delete services from the admin panel
- Services are stored permanently in Neon Postgres
- QR scanners are kept for Instagram, WhatsApp, and Facebook
- WhatsApp/Instagram direct contact buttons have been removed from the contact section

## Important security note

Do **not** keep the real admin password inside the ZIP, GitHub, or code files. The ZIP contains placeholders only. Add the real password securely in Vercel Environment Variables.

Admin email:

```txt
rvrathod4567@gmail.com
```

Admin password:

```txt
Set this in Vercel as ADMIN_PASSWORD
```

## 1. Create Neon database

1. Go to https://neon.tech
2. Create a Postgres database
3. Copy the connection string
4. It should look like:

```txt
postgresql://USER:PASSWORD@HOST/DB?sslmode=require
```

## 2. Deploy to Vercel

1. Upload/push this project folder to GitHub.
2. Go to https://vercel.com → New Project → Import the repo.
3. Add these Environment Variables in Vercel:
   - `DATABASE_URL` — Neon Postgres connection string
   - `JWT_SECRET` — long random string, minimum 32 characters
   - `ADMIN_EMAIL` — `rvrathod4567@gmail.com`
   - `ADMIN_PASSWORD` — your private admin password
   - `SEED_SECRET` — long random string used only for database setup
4. Click Deploy.

## 3. Create database tables and admin user

After deployment, open this URL one time in your browser:

```txt
https://YOUR-VERCEL-DOMAIN.vercel.app/api/seed?secret=YOUR_SEED_SECRET
```

This creates:

- `admins` table
- `services` table
- admin login from your Vercel env variables
- default service data

After it returns `{ "ok": true }`, you can log in at:

```txt
https://YOUR-VERCEL-DOMAIN.vercel.app/admin/login
```

## 4. Local setup

```bash
npm install
cp .env.example .env.local
# Fill DATABASE_URL, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, SEED_SECRET
npm run db:setup
npm run dev
```

## Notes

- The database itself cannot live inside a ZIP file for a live website. The ZIP contains the code and database setup scripts; live data is stored in Neon on the server.
- Keep `ADMIN_PASSWORD`, `DATABASE_URL`, `JWT_SECRET`, and `SEED_SECRET` private.
