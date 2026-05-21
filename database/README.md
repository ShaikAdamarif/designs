# Database

The live database is Neon Postgres. This folder contains the schema for reference.

Use `/api/seed?secret=YOUR_SEED_SECRET` after Vercel deployment, or run `npm run db:setup` locally after setting environment variables.

Passwords are stored only as bcrypt hashes in the `admins` table. Do not place the real admin password in this folder.
