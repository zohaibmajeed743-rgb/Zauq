# Zauq — online store

Cream + green premium storefront, admin panel, TCS delivery charges, COD + online transfer, order emails.

## 1. Try it now (demo mode)
Open `index.html` through any static server (or deploy as is). With `config.js` empty the site runs in **demo mode**:
products/orders live only in your browser. Admin: `/admin/` — password `zauq-admin`.

## 2. Go live (about 20 minutes)
### A. Supabase (database + photos + admin login) — free
1. supabase.com → New project.
2. SQL Editor → paste `supabase/schema.sql` → Run.
3. Authentication → Users → **Add user** (your email + a strong password). This is your admin login.
4. Authentication → Sign In / Providers → **turn OFF "Allow new users to sign up"**.
5. Project Settings → API: copy **Project URL**, **anon public key**, **service_role key** (keep this one secret).
6. Put the URL and anon key into `config.js`.

### B. Gmail (order emails) — free
1. Google Account → Security → turn on 2-Step Verification.
2. Search "App passwords" → create one called "Zauq" → copy the 16-character password.

### C. GitHub + Vercel
1. Upload this folder to a GitHub repo.
2. vercel.com → Add New Project → import the repo → Framework "Other".
3. Settings → Environment Variables:
   | Name | Value |
   |---|---|
   | SUPABASE_URL | your Project URL |
   | SUPABASE_ANON_KEY | anon key |
   | SUPABASE_SERVICE_KEY | service_role key |
   | GMAIL_USER | zohaibmajeed743@gmail.com |
   | GMAIL_APP_PASSWORD | the 16-character app password |
   | ADMIN_EMAIL | where new-order alerts go |
   | STORE_NAME | Zauq |
4. Redeploy. Open `/admin/`, sign in, press **Load sample data** on the dashboard (or add your own), then edit Settings.

## Daily use
Admin → Products (add/edit/delete, photos, price, stock) · Categories · Orders (confirm payment, add TCS tracking, the customer is emailed) · Settings (payment numbers, TCS rates, announcement).

## Logo
Put your logo at `img/logo.png` (transparent PNG, about 200px high). It appears next to the name and as the browser icon.

## Added in v3
- Order tracking page (`track.html`), wishlist, recently viewed, product reviews (admin → product → reviews), photo zoom.
- Discount codes (admin → Settings), Facebook/Instagram Pixel ID (admin → Settings), editable Delivery / Returns / About pages.
- Logo: `img/logo.png` (transparent). New server function `api/track.js`.

## Added in v4
Scroll progress bar, cursor ring, page transitions, live search (press /), quick view, price filter, sale countdown banner, new/best/on-sale tabs, testimonials (from product reviews), FAQ, sticky mobile buy bar, delivery estimate, 404 page. New file: `js/extras.js` (loaded on every page). Every HTML page now loads it.
