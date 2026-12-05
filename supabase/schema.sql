-- inZOI Legacy Challenge Studio: community challenges, likes, credits and reports.
-- Run in the Supabase dashboard: SQL Editor > New query > paste > Run.
-- Safe to run again: it creates what is missing and replaces rules and functions.
--
-- Accounts: people sign in with Discord or Google (Supabase Auth providers).
-- Without an account you can still create challenges and download PDFs;
-- publishing, liking and reporting need an account and a display name.

create extension if not exists pgcrypto;
create extension if not exists pg_net with schema extensions;

-- Public profile: only the display name is public, the email stays in Supabase Auth
create table if not exists public.profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  name       text not null check (char_length(btrim(name)) between 2 and 30),
  created_at timestamptz not null default now()
);
create unique index if not exists profiles_name_unique on public.profiles (lower(btrim(name)));

-- Published challenges
create table if not exists public.challenges (
  id          uuid primary key default gen_random_uuid(),
  owner       uuid not null default auth.uid(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  title       text not null check (char_length(title) between 1 and 80),
  author      text not null default '' check (char_length(author) <= 60),
  diff        text not null default 'normal' check (diff in ('easy','normal','hard','extreme')),
  lang        text not null default 'en' check (char_length(lang) <= 5),
  gens        int  not null default 0 check (gens between 0 and 20),
  packs       text[] not null default '{}' check (cardinality(packs) <= 12),
  colors      text[] not null default '{}' check (cardinality(colors) <= 20),
  likes       int  not null default 0,
  reports     int  not null default 0,
  hidden      boolean not null default false,
  data        jsonb not null check (pg_column_size(data) < 200000)
);
alter table public.challenges add column if not exists based_on uuid;
alter table public.challenges add column if not exists credits jsonb not null default '[]'::jsonb;
create index if not exists challenges_likes_idx on public.challenges (likes desc, created_at desc) where not hidden;
create index if not exists challenges_new_idx   on public.challenges (created_at desc) where not hidden;
create index if not exists challenges_owner_idx on public.challenges (owner);

-- Who made what. Kept when a challenge is deleted, so remixes keep their credits.
create table if not exists public.lineage (
  id         uuid primary key,
  owner      uuid,
  author     text not null default '',
  title      text not null default '',
  credits    jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.likes (
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  user_id      uuid not null default auth.uid(),
  created_at   timestamptz not null default now(),
  primary key (challenge_id, user_id)
);

create table if not exists public.reports (
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  user_id      uuid not null default auth.uid(),
  created_at   timestamptz not null default now(),
  primary key (challenge_id, user_id)
);
alter table public.reports add column if not exists reason text not null default 'other';
alter table public.reports add column if not exists details text not null default '';
alter table public.reports drop constraint if exists reports_reason_check;
alter table public.reports add constraint reports_reason_check
  check (reason in ('inappropriate','hateful','spam','credit','other'));
alter table public.reports drop constraint if exists reports_details_check;
alter table public.reports add constraint reports_details_check check (char_length(details) <= 500);

-- Helpers -----------------------------------------------------------------
-- A signed-in, non-anonymous person who has chosen a display name
create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null
     and coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false
     and exists (select 1 from profiles where id = auth.uid())
$$;

-- Owner, author name and credits are always set here, never trusted from the browser
create or replace function public.challenge_prepare() returns trigger
language plpgsql security definer set search_path = public as $$
declare p record; nm text;
begin
  select name into nm from profiles where id = auth.uid();
  if tg_op = 'INSERT' then
    if nm is null then raise exception 'profile required'; end if;
    new.owner   := auth.uid();
    new.author  := nm;
    new.likes   := 0; new.reports := 0; new.hidden := false;
    new.credits := '[]'::jsonb;
    if new.based_on is not null then
      select * into p from lineage where id = new.based_on;
      if not found then
        new.based_on := null;
      elsif p.owner = new.owner then
        new.credits := p.credits;              -- remixing your own challenge
      else
        new.credits := (select coalesce(jsonb_agg(e), '[]'::jsonb)
                          from (select e from jsonb_array_elements(p.credits) e limit 19) s)
                       || jsonb_build_array(jsonb_build_object('id', p.id, 'name', p.author, 'title', p.title));
      end if;
    end if;
  else
    new.owner := old.owner; new.based_on := old.based_on; new.credits := old.credits;
    -- likes/reports counters are changed by other triggers, the owner edits the rest
    new.author := case when auth.uid() = old.owner and nm is not null then nm else old.author end;
    if auth.uid() = old.owner then new.updated_at := now(); end if;
  end if;
  return new;
end $$;
drop trigger if exists challenges_prepare on public.challenges;
create trigger challenges_prepare before insert or update on public.challenges
  for each row execute function public.challenge_prepare();
drop trigger if exists challenges_touch on public.challenges;
drop function if exists public.touch_updated();

create or replace function public.challenge_lineage() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into lineage (id, owner, author, title, credits)
  values (new.id, new.owner, new.author, new.title, new.credits)
  on conflict (id) do update set author = excluded.author, title = excluded.title;
  return null;
end $$;
drop trigger if exists challenges_lineage on public.challenges;
create trigger challenges_lineage after insert or update of title, author on public.challenges
  for each row execute function public.challenge_lineage();

-- At most 5 new challenges per account per day
create or replace function public.publish_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from challenges
       where owner = auth.uid() and created_at > now() - interval '1 day') >= 5 then
    raise exception 'rate limit: too many challenges published today';
  end if;
  return new;
end $$;
drop trigger if exists challenges_limit on public.challenges;
create trigger challenges_limit before insert on public.challenges
  for each row execute function public.publish_limit();

create or replace function public.bump_likes() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    update challenges set likes = likes + 1 where id = new.challenge_id;
  else
    update challenges set likes = greatest(likes - 1, 0) where id = old.challenge_id;
  end if;
  return null;
end $$;
drop trigger if exists likes_count on public.likes;
create trigger likes_count after insert or delete on public.likes
  for each row execute function public.bump_likes();

create or replace function public.bump_reports() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update challenges set reports = reports + 1, hidden = hidden or reports + 1 >= 5
   where id = new.challenge_id;
  return null;
end $$;
drop trigger if exists reports_count on public.reports;
create trigger reports_count after insert on public.reports
  for each row execute function public.bump_reports();

-- Alert in a Discord channel for each report (see README, "Report alerts").
-- Does nothing until the Vault secret 'discord_webhook' exists.
create or replace function public.report_alert() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
declare hook text; c record; who text; msg text;
begin
  select decrypted_secret into hook from vault.decrypted_secrets where name = 'discord_webhook';
  if hook is null then return null; end if;
  select id, title, author, reports, hidden into c from challenges where id = new.challenge_id;
  select name into who from profiles where id = new.user_id;
  msg := '**Challenge reported:** ' || coalesce(c.title, '?') || ' by ' || coalesce(c.author, '?') || E'
' ||
         '**Reason:** ' || new.reason || E'
' ||
         '**Details:** ' || coalesce(nullif(new.details, ''), '(none)') || E'
' ||
         '**Reported by:** ' || coalesce(who, '?') || E'
' ||
         '**Reports so far:** ' || coalesce(c.reports, 0) ||
         case when c.hidden then ' (now hidden)' else '' end || E'
' ||
         'ID: `' || new.challenge_id || '` (Supabase > Table Editor > challenges)';
  perform net.http_post(
    url := hook,
    headers := jsonb_build_object('Content-Type', 'application/json'),
    body := jsonb_build_object('username', 'Legacy Challenge Studio',
                               'content', left(msg, 1900),
                               'allowed_mentions', jsonb_build_object('parse', '[]'::jsonb)));
  return null;
exception when others then
  return null;  -- a failed alert never blocks the report
end $$;
drop trigger if exists reports_zalert on public.reports;
create trigger reports_zalert after insert on public.reports
  for each row execute function public.report_alert();

-- Row level security ------------------------------------------------------
alter table public.profiles   enable row level security;
alter table public.challenges enable row level security;
alter table public.lineage    enable row level security;
alter table public.likes      enable row level security;
alter table public.reports    enable row level security;

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant insert (id, name), update (name) on public.profiles to authenticated;

revoke all on public.challenges from anon, authenticated;
grant select on public.challenges to anon, authenticated;
grant insert (title, diff, lang, gens, packs, colors, data, based_on) on public.challenges to authenticated;
grant update (title, diff, lang, gens, packs, colors, data) on public.challenges to authenticated;
grant delete on public.challenges to authenticated;

revoke all on public.lineage from anon, authenticated;   -- read only by the triggers

revoke all on public.likes from anon, authenticated;
grant select, insert (challenge_id), delete on public.likes to authenticated;
revoke all on public.reports from anon, authenticated;
grant insert (challenge_id, reason, details) on public.reports to authenticated;

drop policy if exists "names are public" on public.profiles;
drop policy if exists "create my profile" on public.profiles;
drop policy if exists "rename me" on public.profiles;
create policy "names are public" on public.profiles for select to anon, authenticated using (true);
create policy "create my profile" on public.profiles for insert to authenticated
  with check (id = auth.uid() and coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) = false);
create policy "rename me" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "read visible" on public.challenges;
drop policy if exists "publish own"  on public.challenges;
drop policy if exists "update own"   on public.challenges;
drop policy if exists "delete own"   on public.challenges;
create policy "read visible" on public.challenges for select to anon, authenticated
  using (not hidden or owner = auth.uid());
create policy "publish own" on public.challenges for insert to authenticated
  with check (owner = auth.uid() and public.is_member());
create policy "update own" on public.challenges for update to authenticated
  using (owner = auth.uid() and public.is_member()) with check (owner = auth.uid());
create policy "delete own" on public.challenges for delete to authenticated
  using (owner = auth.uid());

drop policy if exists "my likes" on public.likes;
drop policy if exists "like"     on public.likes;
drop policy if exists "unlike"   on public.likes;
create policy "my likes" on public.likes for select to authenticated using (user_id = auth.uid());
create policy "like"     on public.likes for insert to authenticated with check (user_id = auth.uid() and public.is_member());
create policy "unlike"   on public.likes for delete to authenticated using (user_id = auth.uid());

drop policy if exists "report" on public.reports;
create policy "report" on public.reports for insert to authenticated
  with check (user_id = auth.uid() and public.is_member());

-- Delete my account: profile, published challenges, likes, reports and the login itself.
-- The creator name stays in the credits (lineage) of challenges other people built on.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public, auth as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'not signed in'; end if;
  delete from public.likes      where user_id = u;
  delete from public.reports    where user_id = u;
  delete from public.challenges where owner = u;
  delete from public.profiles   where id = u;
  delete from auth.users        where id = u;
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
