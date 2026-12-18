-- ─────────────────────────────────────────────────────────────────────────────
--  CnT AI — website enquiries: language + fields for future enquiry management
--
--  Additive and safe to run more than once. Builds on
--  20261217120000_website_enquiries.sql. It does not create or replace the table.
--
--  • locale          which language version of the site the enquiry came from (en / mk)
--  • updated_at      maintained automatically whenever the team changes a row
--  • internal_notes  for the team only (Supabase dashboard / a future lead dashboard)
--
--  The public website can still ONLY insert. It may now also send `locale`.
--  It can never write status, notes or timestamps, and still cannot read anything.
-- ─────────────────────────────────────────────────────────────────────────────

alter table public.website_enquiries
  add column if not exists locale         text,
  add column if not exists updated_at     timestamptz not null default now(),
  add column if not exists internal_notes text;

do $$
begin
  alter table public.website_enquiries
    add constraint website_enquiries_locale_valid check (locale is null or locale in ('en', 'mk'));
exception when duplicate_object then null;
end $$;

do $$
begin
  alter table public.website_enquiries
    add constraint website_enquiries_notes_len check (internal_notes is null or char_length(internal_notes) <= 10000);
exception when duplicate_object then null;
end $$;

comment on column public.website_enquiries.locale is 'Language version of the website the enquiry was sent from: en or mk.';
comment on column public.website_enquiries.updated_at is 'Last change by the team (set automatically).';
comment on column public.website_enquiries.internal_notes is 'Team-only notes. Never writable by the public website.';

-- The website may additionally send the language. Nothing else changes.
grant insert (locale) on table public.website_enquiries to anon;

-- ── Insert trigger: same rules as before, plus the new columns ──────────────
create or replace function public.website_enquiries_before_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent_from_email integer;
  recent_total      integer;
begin
  -- Normalise: trim whitespace, lowercase email, turn empty optionals into NULL.
  new.name             := btrim(new.name);
  new.email            := lower(btrim(new.email));
  new.message          := btrim(new.message);
  new.company          := nullif(btrim(new.company), '');
  new.phone            := nullif(btrim(new.phone), '');
  new.service_interest := nullif(btrim(new.service_interest), '');
  new.source_page      := nullif(btrim(new.source_page), '');
  new.campaign         := nullif(btrim(new.campaign), '');
  new.locale           := nullif(lower(btrim(new.locale)), '');

  -- The public can never choose these.
  new.status         := 'new';
  new.created_at     := now();
  new.updated_at     := now();
  new.internal_notes := null;

  -- Same person, same message within 10 minutes → treat as a duplicate.
  if exists (
    select 1 from public.website_enquiries e
    where lower(e.email) = new.email
      and e.message = new.message
      and e.created_at > now() - interval '10 minutes'
  ) then
    raise exception 'duplicate_enquiry' using errcode = 'P0001', hint = 'This enquiry was already received.';
  end if;

  -- At most 3 enquiries per email address per 10 minutes.
  select count(*) into recent_from_email
  from public.website_enquiries e
  where lower(e.email) = new.email
    and e.created_at > now() - interval '10 minutes';
  if recent_from_email >= 3 then
    raise exception 'rate_limited' using errcode = 'P0001', hint = 'Too many enquiries from this address. Please try again later.';
  end if;

  -- Flood protection: at most 30 enquiries site-wide per minute.
  select count(*) into recent_total
  from public.website_enquiries e
  where e.created_at > now() - interval '1 minute';
  if recent_total >= 30 then
    raise exception 'rate_limited' using errcode = 'P0001', hint = 'Too many enquiries right now. Please try again shortly.';
  end if;

  return new;
end;
$$;

revoke all on function public.website_enquiries_before_insert() from public;

-- ── Keep updated_at current when the team edits an enquiry ──────────────────
create or replace function public.website_enquiries_touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke all on function public.website_enquiries_touch_updated_at() from public;

drop trigger if exists website_enquiries_touch_updated_at on public.website_enquiries;
create trigger website_enquiries_touch_updated_at
  before update on public.website_enquiries
  for each row execute function public.website_enquiries_touch_updated_at();

create index if not exists website_enquiries_locale_idx on public.website_enquiries (locale);
