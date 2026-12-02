# Chithi — The Analog Social Network

**Live: https://chithi-xi.vercel.app/**

Hand-delivered letter service for all of Bangladesh.

Design your own letter or pick a ready-made template, customise it
(paper, handwriting, ink, envelope, wax seal, extras), choose a design
and a language — Standard Bangla, English, Noakhailla, Barishali,
Chatgaiya or Syloti — and our delivery person hand-delivers it.
Or book a pickup: we collect a letter you wrote yourself and deliver it.

- Custom handwritten letter: from **৳249**
- Pickup of your own letter: from **৳99**
- Delivery: **৳60** Dhaka / **৳120** nationwide, express +**৳80**
- Payment: **bKash, Nagad, Cash on Delivery** (confirmed manually — no live payment gateway yet)
- Every order gets a tracking code like `CTH-ABC123`

## Screenshot

![Chithi homepage](screenshot.png)

## Pages

| Page | What it does |
|---|---|
| `/` | Homepage — hero, how it works, “Pick a design” gallery (7 designs) |
| `/studio` | Letter Studio — 8 templates or blank, live preview, customisation, order form |
| `/track` | Track an order by its `CTH-…` code, with a delivery timeline |
| `/admin` | Admin panel — list orders, change delivery status, manage language greetings/sign-offs. **Password locked** — see “Admin password” below. |

## Admin password

`/admin` is protected by a password. The password is **not** stored in
the code or in GitHub (the repo is public, so a password there would be
visible to everyone). It lives only as an environment variable:

1. In Vercel → Project **chithi** → Settings → Environment Variables, add:
   ```
   ADMIN_PASSWORD=<your chosen password>
   ```
   (Production scope is enough.)
2. Redeploy the project (Deployments → ⋯ → Redeploy, or push any change).
3. Open `/admin` → you are sent to `/admin/login`. Enter the password.
   You stay signed in for 7 days on that browser, and can sign out from
   the Admin page.

Until `ADMIN_PASSWORD` is set, `/admin` stays locked for everyone —
nobody can get in, including the owner. If you forget the password,
change the value in Vercel and redeploy.

### Designs (7)

Classic Minimal (included), Lovely Hearts (+৳60), Ancient Scroll (+৳80),
Islamic Blessing (+৳70), Divine Lotus (+৳70), Floral Garden (+৳60),
Royal Heritage (+৳90). Each has a visual preview on the homepage and in the Studio.

### Languages (6)

Standard Bangla, English, Noakhailla, Barishali, Chatgaiya, Syloti.
Templates adapt their opening/closing to the chosen language.
Dialect greetings are best-effort renderings — correct them in **Admin → Letter languages**;
the admin edits are saved and used everywhere.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build / production check:

```bash
npm run build
npm start
```

Requires Node 18+.

## Deploy on Vercel (recommended)

1. Push this folder to GitHub, e.g. `t4sn33m-s4h4t/Chithi`.
2. In [Vercel](https://vercel.com) → **Add New → Project** → import that repo.
3. Framework preset: **Next.js**. Leave the build command as `npm run build`.
4. Deploy. Vercel gives you a live `*.vercel.app` link with SSL.
5. Optional: add your own domain in Vercel → Project → Settings → Domains.

No environment variables are needed for the standalone version.

## Deploy on GitHub Pages (static only — not recommended)

GitHub Pages serves static files only. This app is a Next.js app, so
Pages cannot run its ordering/admin flow as-is. Use Vercel (above) for
the full app. If you only need a brochure page, export the homepage
statically instead.

## Data — how orders are stored

**Standalone version (default):** orders and language settings live in
the browser via `localStorage`, through the `OrderStore` interface in
`src/lib/store.ts`. That means:

- It works with no database and no server.
- Orders placed on one device/browser are **not** visible on another
  device — the Admin panel on your phone will not see orders placed
  on a customer’s phone until you add a shared database (below).

## Adding a Postgres database (when you are ready)

1. Create a free Postgres database on **Supabase** or **Neon**.
2. Run the schema once:
   ```bash
   psql "$DATABASE_URL" -f db/schema.sql
   ```
3. In Vercel → Project → Settings → Environment Variables, set:
   ```
   DATABASE_URL=postgresql://user:password@host:5432/chithi
   ```
4. In `src/lib/store.ts`, replace `LocalStorageOrderStore` with the
   `PostgresOrderStore` stub (commented at the bottom of that file),
   and put the calls behind API routes in `src/app/api/orders/route.ts`
   (create that folder). The `Order` type and all pages stay the same —
   only the storage adapter changes.
5. Redeploy on Vercel and test: place an order, then check it in Admin
   from a different browser.

## Changing prices and content

- Prices, designs, templates, papers, inks, envelopes and extras:
  edit `src/lib/data.ts` and `src/lib/pricing.ts`.
- Language greetings / sign-offs: edit them in the Admin panel, or
  edit `DEFAULT_LANGUAGES` in `src/lib/data.ts` (and the seed rows in
  `db/schema.sql` if you use Postgres).
- Dialect wording is editable by design — please have a native speaker
  check the Noakhailla, Barishali, Chatgaiya and Syloti samples.

## What still needs the user to go live

- [ ] Push to GitHub (`t4sn33m-s4h4t/Chithi`) and import it in Vercel.
- [ ] (Optional, for shared orders) Create a Supabase/Neon database
      and set `DATABASE_URL` in Vercel — otherwise orders stay in each
      visitor’s own browser.
- [ ] Add your real bKash / Nagad numbers and confirm-payment flow
      (currently manual, by phone).
- [ ] Check the dialect greetings with native speakers and fix any
      wording in Admin.
- [ ] Add your own domain in Vercel, if you want one instead of
      `*.vercel.app`.

## Tech

Next.js 14 (App Router) + React 18 + TypeScript. No UI framework,
no external fonts — plain CSS in `src/app/globals.css`, so it builds
fast and works offline once loaded.
