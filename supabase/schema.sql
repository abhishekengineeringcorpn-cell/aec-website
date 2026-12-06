-- =====================================================================
-- AEC Website — Supabase setup
-- Run this ONCE in: Supabase Dashboard → SQL Editor → New query → Run
-- =====================================================================

-- 1) Tables ------------------------------------------------------------
create table if not exists public.site_content (
  id         text primary key default 'main',
  content    jsonb       not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text,
  phone      text,
  email      text,
  message    text,
  handled    boolean     not null default false,
  created_at timestamptz not null default now(),
  constraint enquiries_len check (
    char_length(coalesce(name,''))    <= 200  and
    char_length(coalesce(phone,''))   <= 40   and
    char_length(coalesce(email,''))   <= 200  and
    char_length(coalesce(message,'')) <= 3000
  )
);

-- 2) Only the business owner's login may change anything ----------------
create or replace function public.is_aec_admin()
returns boolean
language sql
stable
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = 'abhishekengineeringcorpn@gmail.com'
$$;

alter table public.site_content enable row level security;
alter table public.enquiries    enable row level security;

drop policy if exists "content public read"  on public.site_content;
drop policy if exists "content admin write"  on public.site_content;
drop policy if exists "enq public insert"    on public.enquiries;
drop policy if exists "enq admin read"       on public.enquiries;
drop policy if exists "enq admin update"     on public.enquiries;
drop policy if exists "enq admin delete"     on public.enquiries;

-- everyone can READ the website content
create policy "content public read" on public.site_content
  for select to anon, authenticated using (true);

-- only the admin can create / change / delete content
create policy "content admin write" on public.site_content
  for all to authenticated
  using (public.is_aec_admin()) with check (public.is_aec_admin());

-- visitors can SUBMIT the contact form, but cannot read anyone's enquiry
create policy "enq public insert" on public.enquiries
  for insert to anon, authenticated with check (true);

create policy "enq admin read"   on public.enquiries
  for select to authenticated using (public.is_aec_admin());
create policy "enq admin update" on public.enquiries
  for update to authenticated using (public.is_aec_admin()) with check (public.is_aec_admin());
create policy "enq admin delete" on public.enquiries
  for delete to authenticated using (public.is_aec_admin());

-- 3) Image storage bucket (public read, admin-only upload) ---------------
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do update set public = true;

drop policy if exists "media public read"   on storage.objects;
drop policy if exists "media admin insert"  on storage.objects;
drop policy if exists "media admin update"  on storage.objects;
drop policy if exists "media admin delete"  on storage.objects;

create policy "media public read" on storage.objects
  for select to anon, authenticated using (bucket_id = 'site-media');
create policy "media admin insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'site-media' and public.is_aec_admin());
create policy "media admin update" on storage.objects
  for update to authenticated using (bucket_id = 'site-media' and public.is_aec_admin());
create policy "media admin delete" on storage.objects
  for delete to authenticated using (bucket_id = 'site-media' and public.is_aec_admin());
