-- Pro / Enterprise waitlist from the /pricing page.
-- Written only by the server (service role) via /api/waitlist; no client access.

create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  email text not null check (char_length(email) <= 254),
  tier text not null check (tier in ('pro', 'enterprise')),
  created_at timestamptz not null default now(),
  unique (email, tier)
);

alter table public.waitlist enable row level security;

revoke all on table public.waitlist from anon, authenticated;
