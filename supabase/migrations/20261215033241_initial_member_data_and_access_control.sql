-- Baseline migration recorded by Supabase as 20261215033241.
create schema if not exists private;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  locale text not null default 'pt' check (locale in ('pt', 'en')),
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_code text not null check (plan_code in ('basic', 'premium', 'vip')),
  status text not null default 'pending' check (status in ('pending', 'trialing', 'active', 'past_due', 'canceled', 'expired')),
  provider text,
  provider_customer_id text,
  provider_subscription_id text,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (provider, provider_subscription_id)
);

create index memberships_user_status_idx on public.memberships (user_id, status);
create index memberships_period_end_idx on public.memberships (current_period_end);

create table public.content_items (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text,
  body_md text,
  content_type text not null check (content_type in ('article', 'video', 'resource')),
  access_level text not null default 'public' check (access_level in ('public', 'member')),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  cover_image_path text,
  published_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index content_items_visibility_idx on public.content_items (status, access_level, published_at desc);

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

create or replace function private.has_active_membership()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.memberships
    where user_id = (select auth.uid())
      and status in ('active', 'trialing')
      and (current_period_end is null or current_period_end > now())
  );
$$;

revoke all on function private.is_admin() from public;
revoke all on function private.has_active_membership() from public;
grant usage on schema private to anon, authenticated;
grant execute on function private.is_admin() to anon, authenticated;
grant execute on function private.has_active_membership() to anon, authenticated;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, locale)
  values (
    new.id,
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
    case when new.raw_user_meta_data ->> 'locale' = 'en' then 'en' else 'pt' end
  );
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.content_items enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.profiles to authenticated;
grant update (display_name, locale) on public.profiles to authenticated;
grant select on public.memberships to authenticated;
grant select on public.content_items to anon, authenticated;
grant insert, update, delete on public.content_items to authenticated;

create policy "profiles_select_own_or_admin"
on public.profiles for select
to authenticated
using (id = (select auth.uid()) or (select private.is_admin()));

create policy "profiles_update_own"
on public.profiles for update
to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

create policy "memberships_select_own_or_admin"
on public.memberships for select
to authenticated
using (user_id = (select auth.uid()) or (select private.is_admin()));

create policy "content_read_published"
on public.content_items for select
to anon, authenticated
using (
  status = 'published'
  and (
    access_level = 'public'
    or (select private.is_admin())
    or ((select auth.uid()) is not null and (select private.has_active_membership()))
  )
);

create policy "content_admin_insert"
on public.content_items for insert
to authenticated
with check ((select private.is_admin()));

create policy "content_admin_update"
on public.content_items for update
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "content_admin_delete"
on public.content_items for delete
to authenticated
using ((select private.is_admin()));

comment on table public.profiles is 'Public member profile; privileged role changes are reserved for trusted administrators.';
comment on table public.memberships is 'Membership entitlement records. Payment provider integration is intentionally not enabled yet.';
comment on table public.content_items is 'Editorial library with public previews and member-only content protected by RLS.';

-- Explicitly remove inherited/public read access from private member tables.
revoke all on table public.profiles from anon;
revoke all on table public.memberships from anon;
grant select on table public.profiles to authenticated;
grant update (display_name, locale) on table public.profiles to authenticated;
grant select on table public.memberships to authenticated;
