-- inZOI Legacy Challenge Studio: community challenges and likes.
-- Run once in the Supabase dashboard: SQL Editor > New query > paste > Run.
-- Visitors never log in: the site signs each browser in anonymously
-- (Authentication > Sign In / Providers > "Allow anonymous sign-ins" must be ON).

create extension if not exists pgcrypto;

-- Published challenges ------------------------------------------------------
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
create index if not exists challenges_likes_idx on public.challenges (likes desc, created_at desc) where not hidden;
create index if not exists challenges_new_idx   on public.challenges (created_at desc) where not hidden;

-- One like per browser identity
create table if not exists public.likes (
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  user_id      uuid not null default auth.uid(),
  created_at   timestamptz not null default now(),
  primary key (challenge_id, user_id)
);

-- One report per browser identity; a challenge is hidden after 5 reports
create table if not exists public.reports (
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  user_id      uuid not null default auth.uid(),
  created_at   timestamptz not null default now(),
  primary key (challenge_id, user_id)
);

-- Counters and limits -------------------------------------------------------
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

-- At most 5 new challenges per browser identity per day
create or replace function public.publish_limit() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from challenges
       where owner = new.owner and created_at > now() - interval '1 day') >= 5 then
    raise exception 'rate limit: too many challenges published today';
  end if;
  return new;
end $$;
drop trigger if exists challenges_limit on public.challenges;
create trigger challenges_limit before insert on public.challenges
  for each row execute function public.publish_limit();

create or replace function public.touch_updated() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists challenges_touch on public.challenges;
create trigger challenges_touch before update on public.challenges
  for each row execute function public.touch_updated();

-- Row level security --------------------------------------------------------
alter table public.challenges enable row level security;
alter table public.likes      enable row level security;
alter table public.reports    enable row level security;

-- Columns visitors may write (likes, reports, hidden and owner stay server-side)
revoke all on public.challenges from anon, authenticated;
grant select on public.challenges to anon, authenticated;
grant insert (title, author, diff, lang, gens, packs, colors, data) on public.challenges to authenticated;
grant update (title, author, diff, lang, gens, packs, colors, data) on public.challenges to authenticated;
grant delete on public.challenges to authenticated;

revoke all on public.likes from anon, authenticated;
grant select, insert, delete on public.likes to authenticated;
revoke all on public.reports from anon, authenticated;
grant insert on public.reports to authenticated;

drop policy if exists "read visible"   on public.challenges;
drop policy if exists "publish own"    on public.challenges;
drop policy if exists "update own"     on public.challenges;
drop policy if exists "delete own"     on public.challenges;
create policy "read visible" on public.challenges for select to anon, authenticated
  using (not hidden or owner = auth.uid());
create policy "publish own" on public.challenges for insert to authenticated
  with check (owner = auth.uid());
create policy "update own" on public.challenges for update to authenticated
  using (owner = auth.uid()) with check (owner = auth.uid());
create policy "delete own" on public.challenges for delete to authenticated
  using (owner = auth.uid());

drop policy if exists "my likes"     on public.likes;
drop policy if exists "like"         on public.likes;
drop policy if exists "unlike"       on public.likes;
create policy "my likes" on public.likes for select to authenticated using (user_id = auth.uid());
create policy "like"     on public.likes for insert to authenticated with check (user_id = auth.uid());
create policy "unlike"   on public.likes for delete to authenticated using (user_id = auth.uid());

drop policy if exists "report" on public.reports;
create policy "report" on public.reports for insert to authenticated with check (user_id = auth.uid());
