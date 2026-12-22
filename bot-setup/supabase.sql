create table public.bot_status (
  id int primary key,
  online boolean not null,
  health real,
  food int,
  online_since timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.bot_status enable row level security;
create policy "public read" on public.bot_status for select using (true);
grant select on public.bot_status to anon;
grant all on public.bot_status to service_role;
