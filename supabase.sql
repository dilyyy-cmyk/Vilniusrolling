-- Supabase -> SQL Editor -> įklijuokite viską -> Run.
-- Pabaigoje bus parodytas REZULTATŲ RAKTAS. Išsisaugokite jį.
-- Paleidus dar kartą, balsai ir raktas nedingsta.

create table if not exists public.vr_settings (
  id boolean primary key default true check (id),
  is_open boolean not null default true,
  results_key text not null default replace(gen_random_uuid()::text, '-', '')
);
insert into public.vr_settings default values on conflict do nothing;

create table if not exists public.vr_ballots (
  voter uuid primary key,          -- atsitiktinis naršyklės numeris, ne asmuo
  picks jsonb not null,
  created_at timestamptz not null default now()
);

-- Tiesiogiai lentelių niekas neskaito ir nekeičia, tik per funkcijas žemiau.
alter table public.vr_settings enable row level security;
alter table public.vr_ballots enable row level security;
revoke all on public.vr_settings, public.vr_ballots from anon, authenticated;

alter table public.vr_settings add column if not exists round int not null default 1;

alter table public.vr_settings add column if not exists closes_at timestamptz;

alter table public.vr_settings add column if not exists extra_minutes int not null default 0 check (extra_minutes between 0 and 1440);

create or replace function public.voting_open() returns boolean
language sql stable security definer set search_path = '' as
$$ select is_open and (closes_at is null or now() < closes_at + make_interval(mins => extra_minutes)) from public.vr_settings $$;

-- "closes_at" grąžina dabar galiojantį terminą: iš pradžių pagrindinį, po jo – papildomo laiko pabaigą.
create or replace function public.voting_state() returns jsonb
language sql stable security definer set search_path = '' as
$$ select jsonb_build_object('open', public.voting_open(), 'round', round, 'now', now(),
     'extra', coalesce(now() >= closes_at and extra_minutes > 0, false),
     'closes_at', case when now() >= closes_at then closes_at + make_interval(mins => extra_minutes) else closes_at end)
   from public.vr_settings $$;

create or replace function public.cast_ballot(p_voter uuid, p_picks jsonb) returns text
language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  if not public.voting_open() then return 'closed'; end if;
  if p_voter is null or p_picks is null or jsonb_typeof(p_picks) <> 'object'
     or length(p_picks::text) > 2000 then
    raise exception 'bad_ballot';
  end if;
  if not exists (select 1 from jsonb_each(p_picks))
     or exists (select 1 from jsonb_each(p_picks) e where jsonb_typeof(e.value) <> 'string'
       or length(e.value #>> '{}') > 100 or btrim(e.value #>> '{}') = '') then
    raise exception 'bad_ballot';
  end if;
  insert into public.vr_ballots (voter, picks) values (p_voter, p_picks)
    on conflict (voter) do nothing;
  get diagnostics n = row_count;
  return case when n = 1 then 'ok' else 'already' end;
end $$;

create or replace function public.get_results(p_key text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare s public.vr_settings;
begin
  select * into s from public.vr_settings;
  if p_key is distinct from s.results_key then raise exception 'bad_key'; end if;
  return jsonb_build_object(
    'open', public.voting_open(),
    'closes_at', public.voting_state()->'closes_at',
    'extra', public.voting_state()->'extra',
    'ballots', (select count(*) from public.vr_ballots),
    'rows', coalesce((
      select jsonb_agg(jsonb_build_array(e.key, e.value, upper(left(md5(b.voter::text), 6))) order by b.created_at)
      from public.vr_ballots b, jsonb_each_text(b.picks) e), '[]'::jsonb));
end $$;

-- Atidarius ranka po termino, terminas panaikinamas.
create or replace function public.set_voting(p_key text, p_open boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_key is distinct from (select results_key from public.vr_settings) then
    raise exception 'bad_key';
  end if;
  update public.vr_settings set is_open = p_open,
    closes_at = case when p_open and closes_at + make_interval(mins => extra_minutes) <= now() then null else closes_at end
  where id;
end $$;

revoke all on function public.voting_open(), public.cast_ballot(uuid, jsonb),
  public.get_results(text), public.set_voting(text, boolean) from public;
grant execute on function public.voting_open(), public.cast_ballot(uuid, jsonb),
  public.get_results(text), public.set_voting(text, boolean) to anon, authenticated;

-- Išvalius balsus "round" padidėja, todėl telefonai vėl gali balsuoti.
create or replace function public.clear_votes(p_key text) returns int
language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  if p_key is distinct from (select results_key from public.vr_settings) then
    raise exception 'bad_key';
  end if;
  delete from public.vr_ballots where voter is not null;
  get diagnostics n = row_count;
  update public.vr_settings set round = round + 1 where id;
  return n;
end $$;

revoke all on function public.voting_state(), public.clear_votes(text) from public;
grant execute on function public.voting_state(), public.clear_votes(text) to anon, authenticated;

-- Balsavimo pabaiga (null – be termino):
-- update public.vr_settings set closes_at = '2026-12-29 21:30 Europe/Vilnius', extra_minutes = 10 where id;

select results_key as "REZULTATŲ RAKTAS" from public.vr_settings;
