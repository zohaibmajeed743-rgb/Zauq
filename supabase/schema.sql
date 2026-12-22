-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists products   (id text primary key, data jsonb not null, created_at timestamptz default now());
create table if not exists categories (id text primary key, data jsonb not null, created_at timestamptz default now());
create table if not exists settings   (id text primary key, data jsonb not null, created_at timestamptz default now());
create table if not exists orders     (id text primary key, data jsonb not null, created_at timestamptz default now());

alter table products   enable row level security;
alter table categories enable row level security;
alter table settings   enable row level security;
alter table orders     enable row level security;

-- Everyone can read the shop; only the signed-in admin can change it
create policy "public read products"   on products   for select using (true);
create policy "public read categories" on categories for select using (true);
create policy "public read settings"   on settings   for select using (true);
create policy "admin write products"   on products   for all to authenticated using (true) with check (true);
create policy "admin write categories" on categories for all to authenticated using (true) with check (true);
create policy "admin write settings"   on settings   for all to authenticated using (true) with check (true);
-- Orders contain customer data: admin only (customers place orders through the /api/order server function)
create policy "admin orders" on orders for all to authenticated using (true) with check (true);

-- Public image bucket for product photos
insert into storage.buckets (id, name, public) values ('products', 'products', true) on conflict (id) do nothing;
create policy "public read images"  on storage.objects for select using (bucket_id = 'products');
create policy "admin upload images" on storage.objects for insert to authenticated with check (bucket_id = 'products');
create policy "admin edit images"   on storage.objects for update to authenticated using (bucket_id = 'products');
create policy "admin delete images" on storage.objects for delete to authenticated using (bucket_id = 'products');

-- Table permissions (needed on newer Supabase projects)
grant usage on schema public to anon, authenticated, service_role;
grant select on products, categories, settings to anon, authenticated;
grant insert, update, delete on products, categories, settings to authenticated;
grant all on orders to authenticated;
grant all on all tables in schema public to service_role;

-- ADMIN LOCK: only YOUR email may change data or read orders, even if someone signs up.
-- Replace the email below with your admin email (keep it lowercase), then run.
create or replace function is_admin() returns boolean language sql stable as
$$ select lower(coalesce(auth.jwt() ->> 'email','')) = 'zohaibmajeed743@gmail.com' $$;
drop policy if exists "admin write products" on products;
drop policy if exists "admin write categories" on categories;
drop policy if exists "admin write settings" on settings;
drop policy if exists "admin orders" on orders;
create policy "admin write products"   on products   for all to authenticated using (is_admin()) with check (is_admin());
create policy "admin write categories" on categories for all to authenticated using (is_admin()) with check (is_admin());
create policy "admin write settings"   on settings   for all to authenticated using (is_admin()) with check (is_admin());
create policy "admin orders"           on orders     for all to authenticated using (is_admin()) with check (is_admin());
drop policy if exists "admin upload images" on storage.objects;
drop policy if exists "admin edit images" on storage.objects;
drop policy if exists "admin delete images" on storage.objects;
create policy "admin upload images" on storage.objects for insert to authenticated with check (bucket_id = 'products' and is_admin());
create policy "admin edit images"   on storage.objects for update to authenticated using (bucket_id = 'products' and is_admin());
create policy "admin delete images" on storage.objects for delete to authenticated using (bucket_id = 'products' and is_admin());

-- Admin login protection: remembers wrong attempts per IP (used by /api/login and the middleware)
create table if not exists login_blocks (ip text primary key, fails int not null default 0, blocked_until timestamptz, updated_at timestamptz default now());
alter table login_blocks enable row level security;
revoke all on login_blocks from anon, authenticated;
grant all on login_blocks to service_role;
