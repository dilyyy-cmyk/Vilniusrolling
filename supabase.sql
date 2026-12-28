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

create or replace function public.voting_open() returns boolean
language sql stable security definer set search_path = '' as
$$ select is_open from public.vr_settings $$;

create or replace function public.cast_ballot(p_voter uuid, p_picks jsonb) returns text
language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  if not (select is_open from public.vr_settings) then return 'closed'; end if;
  if p_voter is null or p_picks is null or jsonb_typeof(p_picks) <> 'object'
     or length(p_picks::text) > 2000 then
    raise exception 'bad_ballot';
  end if;
  if not exists (select 1 from jsonb_each(p_picks))
     or exists (select 1 from jsonb_each(p_picks) e where jsonb_typeof(e.value) <> 'string') then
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
    'open', s.is_open,
    'ballots', (select count(*) from public.vr_ballots),
    'votes', coalesce((
      select jsonb_object_agg(x.nom, x.counts) from (
        select t.nom, jsonb_object_agg(t.cand, t.c) as counts from (
          select e.key as nom, e.value as cand, count(*) as c
          from public.vr_ballots b, jsonb_each_text(b.picks) e
          group by e.key, e.value
        ) t group by t.nom
      ) x), '{}'::jsonb));
end $$;

create or replace function public.set_voting(p_key text, p_open boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_key is distinct from (select results_key from public.vr_settings) then
    raise exception 'bad_key';
  end if;
  update public.vr_settings set is_open = p_open where id;
end $$;

revoke all on function public.voting_open(), public.cast_ballot(uuid, jsonb),
  public.get_results(text), public.set_voting(text, boolean) from public;
grant execute on function public.voting_open(), public.cast_ballot(uuid, jsonb),
  public.get_results(text), public.set_voting(text, boolean) to anon, authenticated;

select results_key as "REZULTATŲ RAKTAS" from public.vr_settings;
