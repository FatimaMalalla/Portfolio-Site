# Fatema Malalla — Portfolio

Personal site covering software engineering, UI/UX design, sketchbook drawings and paintings.
Built with **Next.js 16**, **Tailwind CSS 4** and **Supabase**, and deployed on **Vercel**.

- Public site: `/`, `/software`, `/design`, `/sketchbook`, `/paintings`, `/about`, `/contact`
- Private admin (only you): `/admin`, for adding, editing and deleting work, uploading images, editing your profile and reading contact messages

Until Supabase is connected, the site shows placeholder content from `src/lib/seed.ts`.

## Run it locally

```powershell
cd site
npm install
npm run dev
```

Open http://localhost:3000.

## Connect Supabase (one time)

1. Create a free project at https://supabase.com.
2. **SQL Editor** → paste all of [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
   This creates the tables, the `media` image bucket and the security rules.
3. **Authentication → Sign In / Providers** → turn **off** “Allow new users to sign up”.
   Nobody can create an account on your site after this.
4. **Authentication → Users → Add user** → create your own account (email + password).
5. Back in **SQL Editor**, make that account the admin (use your email):
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```
6. Copy `.env.example` to `.env.local` and fill in your project URL and publishable key
   (Supabase → **Connect** or **Project Settings → API**). Then restart `npm run dev`.
7. Go to http://localhost:3000/admin, sign in, and start uploading.

### How access is locked down

| Layer | What it does |
|---|---|
| Sign-ups disabled | Only the account you created exists |
| `admins` table | Only your user ID can edit, even if another account existed |
| Row Level Security | The database itself refuses writes from anyone except the admin; visitors can only read **published** items |
| Storage policies | Anyone can view images; only the admin can upload or delete |
| `/admin` proxy + page checks | Signed-out visitors are sent to the login page; `/admin` is hidden from search engines |

You never need to remove the admin pages after uploading. They stay private to you, and you can keep adding work after launch without redeploying.

## Deploy to Vercel

1. Push this repo to GitHub.
2. At https://vercel.com → **Add New → Project** → import the `Portfolio-Site` repo.
3. Set **Root Directory** to `site`.
4. Add environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`,
   and `NEXT_PUBLIC_SITE_URL` (your final address, e.g. `https://fatemamalalla.com`).
5. **Deploy**. To add a custom domain, go to **Settings → Domains**.

## Customising

| What | Where |
|---|---|
| Colors and fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |
| Site name, section names and blurbs | `src/lib/site.ts` |
| Projects, art, bio, links, résumé | `/admin` (no code needed) |
