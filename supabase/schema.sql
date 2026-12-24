-- Run once in Supabase: SQL Editor > New query > paste > Run.

create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  location text not null,
  city text not null,
  property_type text not null,
  status text not null check (status in ('ongoing','upcoming','completed')),
  price_from bigint check (price_from >= 0),
  summary text not null default '',
  description text not null default '',
  cover text not null default '',
  images jsonb not null default '[]',
  amenities jsonb not null default '[]',
  specifications jsonb not null default '[]',
  floor_plans jsonb not null default '[]',
  landmarks jsonb not null default '[]',
  units jsonb not null default '[]',
  map_query text not null default '',
  brochure_url text not null default '',
  rera_number text not null default '',
  rera_url text not null default '',
  featured boolean not null default false,
  published boolean not null default false,
  is_sample boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text not null, email text not null,
  project text not null default '', message text not null default '',
  state text not null default 'new' check (state in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);

create table public.site_visits (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text not null,
  preferred_date date not null, preferred_time text not null,
  project text not null default '',
  state text not null default 'new' check (state in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);

create table public.site_content (key text primary key, value jsonb not null);

create table public.rate_limits (key text primary key, hits int not null, window_start timestamptz not null);

-- Atomic, shared across all serverless instances
create or replace function public.hit_rate_limit(p_key text, p_max int, p_window_seconds int)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_hits int;
begin
  delete from public.rate_limits where window_start < now() - interval '1 day';
  insert into public.rate_limits as r (key, hits, window_start) values (p_key, 1, now())
  on conflict (key) do update set
    hits = case when r.window_start < now() - make_interval(secs => p_window_seconds) then 1 else r.hits + 1 end,
    window_start = case when r.window_start < now() - make_interval(secs => p_window_seconds) then now() else r.window_start end
  returning hits into v_hits;
  return v_hits <= p_max;
end $$;
revoke execute on function public.hit_rate_limit from public, anon, authenticated;
grant execute on function public.hit_rate_limit to service_role;

-- Row Level Security
alter table public.admins enable row level security;
alter table public.projects enable row level security;
alter table public.inquiries enable row level security;
alter table public.site_visits enable row level security;
alter table public.site_content enable row level security;
alter table public.rate_limits enable row level security;

create policy "read own admin row" on public.admins for select to authenticated using (user_id = auth.uid());
create policy "public reads published" on public.projects for select using (published or public.is_admin());
create policy "admin writes projects" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public reads content" on public.site_content for select using (true);
create policy "admin writes content" on public.site_content for all to authenticated using (public.is_admin()) with check (public.is_admin());
-- Leads: the public has NO access. The server inserts with the service role key.
create policy "admin manages inquiries" on public.inquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manages visits" on public.site_visits for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Explicit table privileges (RLS above still applies)
grant select on public.projects, public.site_content to anon, authenticated;
grant insert, update, delete on public.projects, public.site_content to authenticated;
grant select on public.admins to authenticated;
grant select, update, delete on public.inquiries, public.site_visits to authenticated;
grant all on public.admins, public.projects, public.inquiries, public.site_visits, public.site_content, public.rate_limits to service_role;

-- Image and brochure uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760, array['image/jpeg','image/png','image/webp','application/pdf']);
create policy "admin uploads media" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "admin updates media" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "admin deletes media" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());

-- AFTER creating your admin user in Authentication > Users, run:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@yourcompany.com';
