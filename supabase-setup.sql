-- =========================================================================
-- SETUP DATABASE & KEAMANAN ADMIN UNTUK PORTFOLIO (SUPABASE SQL EDITOR)
-- =========================================================================
-- PETUNJUK:
-- 1. Ganti 'rifanahmad.a57@gmail.com' di bawah ini dengan EMAIL ADMIN kamu
--    (pastikan sama persis dengan ADMIN_EMAIL di Source/supabase-config.js).
-- 2. Copy seluruh isi file ini -> buka Supabase Dashboard -> SQL Editor -> Run.
-- =========================================================================

-- 1. TABEL EXPERIENCES
create table if not exists public.experiences (
    id uuid primary key default gen_random_uuid(),
    category text not null default 'Organization',
    year text not null,
    title text not null,
    subtitle text not null,
    created_at timestamptz not null default now()
);

-- 2. TABEL SKILLS
create table if not exists public.skills (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    description text not null,
    icon text default '',
    created_at timestamptz not null default now()
);

-- 3. TABEL PROJECTS
create table if not exists public.projects (
    id uuid primary key default gen_random_uuid(),
    category text not null default 'logo',
    title text not null,
    role text not null default 'Graphic Designer',
    tools text not null default '',
    description text not null,
    img text default '',
    created_at timestamptz not null default now()
);

alter table public.projects add column if not exists tools text not null default '';

-- 4. TABEL ACHIEVEMENTS
create table if not exists public.achievements (
    id uuid primary key default gen_random_uuid(),
    category text not null default 'Certification',
    title text not null,
    description text not null,
    date_obtained text not null default '',
    img text default '',
    created_at timestamptz not null default now()
);

-- =========================================================================
-- 5. GRANT AKSES & AKTIFKAN ROW LEVEL SECURITY (RLS)
-- =========================================================================
grant usage on schema public to anon, authenticated;
grant select on public.experiences, public.skills, public.projects, public.achievements to anon, authenticated;
grant insert, update, delete on public.experiences, public.skills, public.projects, public.achievements to authenticated;

alter table public.experiences enable row level security;
alter table public.skills enable row level security;
alter table public.projects enable row level security;
alter table public.achievements enable row level security;

-- Helper function: cek apakah user yang login adalah Admin
create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
as $$
    select lower(coalesce(auth.jwt() ->> 'email', '')) = lower('rifanahmad1457@gmail.com');
$$;

grant execute on function public.is_portfolio_admin() to anon, authenticated;

-- Policy PUBLIC READ (semua pengunjung boleh melihat isi portofolio)
drop policy if exists "Public read experiences" on public.experiences;
create policy "Public read experiences"
    on public.experiences for select
    using (true);

drop policy if exists "Public read skills" on public.skills;
create policy "Public read skills"
    on public.skills for select
    using (true);

drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects"
    on public.projects for select
    using (true);

drop policy if exists "Public read achievements" on public.achievements;
create policy "Public read achievements"
    on public.achievements for select
    using (true);

-- Policy ADMIN WRITE (hanya ADMIN_EMAIL yang bisa tambah/edit/hapus)
drop policy if exists "Admin insert experiences" on public.experiences;
create policy "Admin insert experiences"
    on public.experiences for insert
    to authenticated
    with check (public.is_portfolio_admin());

drop policy if exists "Admin update experiences" on public.experiences;
create policy "Admin update experiences"
    on public.experiences for update
    to authenticated
    using (public.is_portfolio_admin())
    with check (public.is_portfolio_admin());

drop policy if exists "Admin delete experiences" on public.experiences;
create policy "Admin delete experiences"
    on public.experiences for delete
    to authenticated
    using (public.is_portfolio_admin());

drop policy if exists "Admin insert skills" on public.skills;
create policy "Admin insert skills"
    on public.skills for insert
    to authenticated
    with check (public.is_portfolio_admin());

drop policy if exists "Admin update skills" on public.skills;
create policy "Admin update skills"
    on public.skills for update
    to authenticated
    using (public.is_portfolio_admin())
    with check (public.is_portfolio_admin());

drop policy if exists "Admin delete skills" on public.skills;
create policy "Admin delete skills"
    on public.skills for delete
    to authenticated
    using (public.is_portfolio_admin());

drop policy if exists "Admin insert projects" on public.projects;
create policy "Admin insert projects"
    on public.projects for insert
    to authenticated
    with check (public.is_portfolio_admin());

drop policy if exists "Admin update projects" on public.projects;
create policy "Admin update projects"
    on public.projects for update
    to authenticated
    using (public.is_portfolio_admin())
    with check (public.is_portfolio_admin());

drop policy if exists "Admin delete projects" on public.projects;
create policy "Admin delete projects"
    on public.projects for delete
    to authenticated
    using (public.is_portfolio_admin());

drop policy if exists "Admin insert achievements" on public.achievements;
create policy "Admin insert achievements"
    on public.achievements for insert
    to authenticated
    with check (public.is_portfolio_admin());

drop policy if exists "Admin update achievements" on public.achievements;
create policy "Admin update achievements"
    on public.achievements for update
    to authenticated
    using (public.is_portfolio_admin())
    with check (public.is_portfolio_admin());

drop policy if exists "Admin delete achievements" on public.achievements;
create policy "Admin delete achievements"
    on public.achievements for delete
    to authenticated
    using (public.is_portfolio_admin());

-- =========================================================================
-- 5. STORAGE BUCKET UNTUK UPLOAD GAMBAR PROJECT & IKON SKILL
-- =========================================================================
insert into storage.buckets (id, name, public)
values ('portfolio-images', 'portfolio-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public view portfolio images" on storage.objects;
create policy "Public view portfolio images"
    on storage.objects for select
    using (bucket_id = 'portfolio-images');

drop policy if exists "Admin upload portfolio images" on storage.objects;
create policy "Admin upload portfolio images"
    on storage.objects for insert
    to authenticated
    with check (bucket_id = 'portfolio-images' and public.is_portfolio_admin());

drop policy if exists "Admin update portfolio images" on storage.objects;
create policy "Admin update portfolio images"
    on storage.objects for update
    to authenticated
    using (bucket_id = 'portfolio-images' and public.is_portfolio_admin())
    with check (bucket_id = 'portfolio-images' and public.is_portfolio_admin());

drop policy if exists "Admin delete portfolio images" on storage.objects;
create policy "Admin delete portfolio images"
    on storage.objects for delete
    to authenticated
    using (bucket_id = 'portfolio-images' and public.is_portfolio_admin());

