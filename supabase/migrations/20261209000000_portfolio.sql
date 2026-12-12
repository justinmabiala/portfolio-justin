-- Schéma du portfolio. La table contact_messages (ancien site) est conservée.
create schema if not exists private;

create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
grant usage on schema private to anon, authenticated;
grant execute on function private.is_admin() to authenticated;

-- is_admin exposé à l'application (ne renseigne que sur l'appelant)
create function public.is_admin() returns boolean
language sql stable security invoker set search_path = '' as $$ select private.is_admin() $$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

create function private.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$ begin new.updated_at = now(); return new; end $$;

create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  display_name text not null,
  headline text not null default '',
  bio jsonb not null default '{}',
  location text not null default '',
  email text not null default '',
  phone text not null default '',
  whatsapp text not null default '' check (whatsapp ~ '^[0-9]*$'),
  linkedin text not null default '' check (linkedin = '' or linkedin like 'https://%'),
  github text not null default '' check (github = '' or github like 'https://%'),
  facebook text not null default '' check (facebook = '' or facebook like 'https://%'),
  available boolean not null default true,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name jsonb not null check (name ? 'fr'),
  categories text[] not null default '{}' check (categories <@ array['web','management','mobile','database','academic']),
  context jsonb not null default '{}',
  summary jsonb not null default '{}',
  problem jsonb not null default '{}',
  solution jsonb not null default '{}',
  features jsonb not null default '{}',
  technologies text[] not null default '{}',
  role jsonb not null default '{}',
  status jsonb not null default '{}',
  image_url text not null default '',
  repo_url text not null default '' check (repo_url = '' or repo_url like 'https://%'),
  demo_url text not null default '' check (demo_url = '' or demo_url like 'https://%'),
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('web','tools','management','office','learning')),
  name jsonb not null check (name ? 'fr'),
  description jsonb not null default '{}',
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  role jsonb not null check (role ? 'fr'),
  organization text not null,
  period jsonb not null default '{}',
  description jsonb not null default '{}',
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.educations (
  id uuid primary key default gen_random_uuid(),
  degree jsonb not null check (degree ? 'fr'),
  institution text not null default '',
  period text not null default '',
  mention jsonb not null default '{}',
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.certifications (
  id uuid primary key default gen_random_uuid(),
  name jsonb not null check (name ? 'fr'),
  issuer text not null default '',
  issued_on date,
  status text not null default 'in_progress' check (status in ('obtained','in_progress')),
  credential_url text not null default '' check (credential_url = '' or credential_url like 'https://%'),
  image_url text not null default '',
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 150),
  subject text not null check (char_length(subject) between 3 and 150),
  project_type text not null check (project_type in ('website','webapp','management','database','support','training','other')),
  budget text not null default '' check (char_length(budget) <= 60),
  message text not null check (char_length(message) between 10 and 3000),
  status text not null default 'new' check (status in ('new','read','archived')),
  ip_hash text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index messages_created_idx on public.messages (created_at desc);
create index messages_email_idx on public.messages (email, created_at);
create index messages_ip_idx on public.messages (ip_hash, created_at);

do $$
declare t text;
begin
  foreach t in array array['profiles','projects','skills','experiences','educations','certifications','messages'] loop
    execute format('create trigger touch before update on public.%I for each row execute function private.touch_updated_at()', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('create policy "administrateur" on public.%I for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()))', t);
  end loop;
  foreach t in array array['profiles','projects','skills','experiences','educations','certifications'] loop
    execute format('grant select on public.%I to anon', t);
    execute format('create policy "lecture des contenus publiés" on public.%I for select to anon, authenticated using (published)', t);
    execute format('create index on public.%I (published, sort_order)', t);
  end loop;
end $$;

-- Seule porte d'entrée des visiteurs vers les messages : validation (contraintes) et limites de débit.
create function public.submit_message(
  p_full_name text, p_email text, p_subject text, p_project_type text, p_budget text, p_message text, p_ip_hash text
) returns text language plpgsql security definer set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(hashtext('submit_message'));
  if (select count(*) from public.messages where created_at > now() - interval '1 hour') >= 30
     or (select count(*) from public.messages where email = lower(p_email) and created_at > now() - interval '1 hour') >= 3
     or (p_ip_hash <> '' and (select count(*) from public.messages where ip_hash = p_ip_hash and created_at > now() - interval '10 minutes') >= 5)
  then return 'rate_limited'; end if;
  insert into public.messages (full_name, email, subject, project_type, budget, message, ip_hash)
  values (p_full_name, lower(p_email), p_subject, p_project_type, coalesce(p_budget, ''), p_message, coalesce(p_ip_hash, ''));
  return 'ok';
end $$;
revoke execute on function public.submit_message(text,text,text,text,text,text,text) from public;
grant execute on function public.submit_message(text,text,text,text,text,text,text) to anon, authenticated;
