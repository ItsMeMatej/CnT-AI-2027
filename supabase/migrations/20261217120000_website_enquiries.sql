-- ─────────────────────────────────────────────────────────────────────────────
--  CnT AI — website enquiries
--
--  Stores every contact / consultation enquiry submitted on the website.
--
--  Security model
--  • Row Level Security is ON. The public website (anon role, publishable key)
--    may only INSERT. It cannot SELECT, UPDATE or DELETE anything, so nobody can
--    read other people's enquiries.
--  • The anon role may only write the visitor-supplied columns. id, created_at
--    and status are always set by the database.
--  • Every value is validated by CHECK constraints, so client-side validation
--    is never the only line of defence.
--  • A trigger normalises input and applies basic rate limiting / duplicate
--    protection against bots and accidental double submissions.
--  • Your team reads enquiries in the Supabase dashboard (or later from an
--    internal dashboard using an authenticated role / server-side secret key).
-- ─────────────────────────────────────────────────────────────────────────────

create table if not exists public.website_enquiries (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),

  name             text not null,
  email            text not null,
  company          text,
  phone            text,
  service_interest text,
  message          text not null,
  source_page      text,
  campaign         text,

  status           text not null default 'new',

  constraint website_enquiries_name_len      check (char_length(name) between 2 and 120),
  constraint website_enquiries_email_len     check (char_length(email) between 6 and 254),
  constraint website_enquiries_email_format  check (email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]{2,}$'),
  constraint website_enquiries_company_len   check (company is null or char_length(company) <= 160),
  constraint website_enquiries_phone_len     check (phone is null or char_length(phone) <= 40),
  constraint website_enquiries_interest_len  check (service_interest is null or char_length(service_interest) <= 500),
  constraint website_enquiries_message_len   check (char_length(message) between 10 and 5000),
  constraint website_enquiries_source_len    check (source_page is null or char_length(source_page) <= 300),
  constraint website_enquiries_campaign_len  check (campaign is null or char_length(campaign) <= 60),
  constraint website_enquiries_status_valid  check (status in ('new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'spam', 'archived'))
);

comment on table  public.website_enquiries is 'Contact and consultation enquiries submitted through cnt-ai.com.';
comment on column public.website_enquiries.service_interest is 'Comma-separated service slugs the visitor selected, e.g. "review-automation, ai-chatbots".';
comment on column public.website_enquiries.source_page is 'Path of the page the form was submitted from, including ?interest/offer parameters.';
comment on column public.website_enquiries.campaign is 'Campaign id when the enquiry came through a promotion, e.g. "new-year-2026".';
comment on column public.website_enquiries.status is 'Pipeline status, managed by the team: new → contacted → qualified → proposal → won / lost (or spam / archived).';

create index if not exists website_enquiries_created_at_idx on public.website_enquiries (created_at desc);
create index if not exists website_enquiries_status_idx     on public.website_enquiries (status);
create index if not exists website_enquiries_email_idx      on public.website_enquiries (lower(email), created_at desc);

-- ── Normalisation, rate limiting and duplicate protection ────────────────────
-- SECURITY DEFINER so the check can count recent rows even though the anon role
-- cannot SELECT. search_path is pinned to avoid search-path hijacking.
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

  -- The public can never choose these.
  new.status     := 'new';
  new.created_at := now();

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

drop trigger if exists website_enquiries_before_insert on public.website_enquiries;
create trigger website_enquiries_before_insert
  before insert on public.website_enquiries
  for each row execute function public.website_enquiries_before_insert();

-- ── Row Level Security & privileges ──────────────────────────────────────────
alter table public.website_enquiries enable row level security;

-- Start from nothing, then grant exactly what the website needs.
revoke all on table public.website_enquiries from anon, authenticated;

-- The website may insert only the visitor-supplied columns.
grant insert (name, email, company, phone, service_interest, message, source_page, campaign)
  on table public.website_enquiries to anon;

drop policy if exists "Website visitors can submit enquiries" on public.website_enquiries;
create policy "Website visitors can submit enquiries"
  on public.website_enquiries
  for insert
  to anon
  with check (status = 'new');

-- No SELECT / UPDATE / DELETE policies exist for anon or authenticated, so those
-- operations are denied. The service role (server-side only) bypasses RLS and is
-- what the Supabase dashboard, a future internal dashboard backend or n8n would use.
