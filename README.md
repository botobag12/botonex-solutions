# Botonex Solutions

Commercial website for Botonex Solutions, founded by Rahat Hussain. Websites engineered to rank.
Stack: Next.js (App Router), SQLite operational database (Node built-in `node:sqlite`, no extra dependency).

## Pricing (public)
- Websites from $249 (Launch), $449 (Business/Blogging), $749 (E-commerce/Management), $1,249 (Research Platform).
- **SEO Starter: $50/month** — 20–30 quality articles per month, technical fixes, monthly Search Console report.
- **SEO Growth: $120/month** — 60 quality articles per month, everything in Starter.
- SEO Custom: quoted. No ranking or AdSense approval guarantees anywhere.

## Admin dashboard (`/admin`, private, noindex, robots-disallowed)
Authorised-email sign-in only. Sections: Overview (orders, active projects, new messages, posts, manual paid/outstanding),
Orders & projects (customer, package, status, progress done/left, due date, manual payment status — **no payment processing**),
Messages (contact-form enquiries, reply by email, Gmail inbox link), Blog (structured blocks: heading, paragraph, list,
table, quote, callout, link, image, FAQ; draft/scheduled/published/archived), Services (add/edit/delete, active toggle),
Packages & prices (website + SEO, featured/active), Promotions (home/pricing/blog slots with UTC windows), Audit log.
Security: scrypt password hash in env, HMAC session cookie (HttpOnly, SameSite=Lax, 8h), CSRF token on every mutation,
login rate limiting, fail-closed when env is not configured, every admin change audited.

Database tables (migration v1, `src/lib/db.js`): orders, messages, blog_posts, services, packages, promotions,
audit_events, schema_migrations. Public pages read services/packages/blog/promotions from the database, seeded on first
run from `src/lib/data.js` / `src/lib/blog.js`. `BOTONEX_DB_PATH` must point at **persistent storage** in production —
a serverless ephemeral filesystem would lose orders/messages, so deployment needs a persistent volume or a Postgres
migration first. Not deployed yet; no domain/DNS/spend/Fiverr/payment processing without owner approval.

## Run locally (Windows CMD)
```cmd
cd C:\projects\botonex-solutions
git pull origin main
npm install
node scripts\hash-password.mjs "choose-a-long-admin-password"
set BOTONEX_ADMIN_EMAILS=rahathussain.projects@gmail.com
set BOTONEX_ADMIN_PASSWORD_HASH=paste-the-hash-printed-above
set BOTONEX_SESSION_SECRET=any-random-string-at-least-32-characters
npm run dev
```
Why each step: `npm install` only when dependencies changed; the hash script turns your chosen password into the
stored hash (the password itself is never saved); the three `set` lines authorise your email and sign sessions —
they last only for that CMD window, so repeat them in each new window before `npm run dev`.
Then open `http://localhost:3000` and `http://localhost:3000/admin` to sign in.
Set `NEXT_PUBLIC_SITE_URL` to the production domain when purchased.

## Tests
```cmd
npm test
npm run build
```
`npm test` runs content/pricing checks plus unit tests (auth, CSRF, structured blocks, database seed/CRUD/audit).
Screenshots: `docs/screenshots/` (pricing, mobile pricing, admin overview, admin orders).
