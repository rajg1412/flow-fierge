create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  repo_full_name text not null,
  branch text not null default 'main',
  build_command text,
  start_command text,
  subdomain text not null unique,
  active_deployment_id uuid null,
  auto_deploy_enabled boolean not null default false,
  webhook_secret text,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

create policy "projects_select_own"
on public.projects
for select
using (user_id = auth.uid());

create policy "projects_insert_own"
on public.projects
for insert
with check (user_id = auth.uid());

create policy "projects_update_own"
on public.projects
for update
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "projects_delete_own"
on public.projects
for delete
using (user_id = auth.uid());

