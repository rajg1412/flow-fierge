create extension if not exists "pgcrypto";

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
  created_at timestamptz not null default now(),
  constraint projects_name_check check (btrim(name) <> ''),
  constraint projects_repo_full_name_check check (btrim(repo_full_name) <> ''),
  constraint projects_subdomain_check check (btrim(subdomain) <> '')
);

create table if not exists public.deployments (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  commit_sha text not null,
  status text not null default 'queued',
  container_id text,
  port integer,
  created_at timestamptz not null default now(),
  constraint deployments_status_check
    check (status in ('queued', 'building', 'running', 'failed', 'stopped')),
  constraint deployments_commit_sha_check check (btrim(commit_sha) <> ''),
  constraint deployments_port_check check (port is null or (port between 1 and 65535))
);

create table if not exists public.logs (
  id uuid primary key default gen_random_uuid(),
  deployment_id uuid not null references public.deployments(id) on delete cascade,
  message text not null,
  log_type text not null,
  created_at timestamptz not null default now(),
  constraint logs_log_type_check
    check (log_type in ('build', 'runtime', 'system')),
  constraint logs_message_check check (btrim(message) <> '')
);

create table if not exists public.env_secrets (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  key text not null,
  encrypted_value text not null,
  created_at timestamptz not null default now(),
  constraint env_secrets_key_check check (btrim(key) <> ''),
  constraint env_secrets_encrypted_value_check check (btrim(encrypted_value) <> ''),
  constraint env_secrets_project_key_unique unique (project_id, key)
);

create index if not exists projects_user_id_idx on public.projects (user_id);
create index if not exists projects_user_id_created_at_idx on public.projects (user_id, created_at desc);
create index if not exists projects_subdomain_idx on public.projects (subdomain);
create index if not exists deployments_project_id_idx on public.deployments (project_id);
create index if not exists deployments_project_id_created_at_idx on public.deployments (project_id, created_at desc);
create index if not exists deployments_status_idx on public.deployments (status);
create index if not exists deployments_commit_sha_idx on public.deployments (commit_sha);
create index if not exists logs_deployment_id_idx on public.logs (deployment_id);
create index if not exists logs_deployment_id_created_at_idx on public.logs (deployment_id, created_at desc);
create index if not exists logs_log_type_idx on public.logs (log_type);
create index if not exists env_secrets_project_id_idx on public.env_secrets (project_id);
create index if not exists env_secrets_project_id_created_at_idx on public.env_secrets (project_id, created_at desc);

create or replace function public.is_project_owner(p_project_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.projects p
    where p.id = p_project_id
      and p.user_id = auth.uid()
  );
$$;

create or replace function public.can_access_deployment(p_deployment_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.deployments d
    join public.projects p
      on p.id = d.project_id
    where d.id = p_deployment_id
      and p.user_id = auth.uid()
  );
$$;

grant execute on function public.is_project_owner(uuid) to authenticated;
grant execute on function public.can_access_deployment(uuid) to authenticated;

alter table public.projects enable row level security;
alter table public.deployments enable row level security;
alter table public.logs enable row level security;
alter table public.env_secrets enable row level security;

drop policy if exists "projects_select_own" on public.projects;
drop policy if exists "projects_insert_own" on public.projects;
drop policy if exists "projects_update_own" on public.projects;
drop policy if exists "projects_delete_own" on public.projects;

drop policy if exists "deployments_select_own" on public.deployments;
drop policy if exists "deployments_insert_own" on public.deployments;
drop policy if exists "deployments_update_own" on public.deployments;
drop policy if exists "deployments_delete_own" on public.deployments;

drop policy if exists "logs_select_own" on public.logs;
drop policy if exists "logs_insert_own" on public.logs;
drop policy if exists "logs_update_own" on public.logs;
drop policy if exists "logs_delete_own" on public.logs;

drop policy if exists "env_secrets_select_own" on public.env_secrets;
drop policy if exists "env_secrets_insert_own" on public.env_secrets;
drop policy if exists "env_secrets_update_own" on public.env_secrets;
drop policy if exists "env_secrets_delete_own" on public.env_secrets;

create policy "projects_select_own"
on public.projects
for select
to authenticated
using (auth.uid() = user_id);

create policy "projects_insert_own"
on public.projects
for insert
to authenticated
with check (auth.uid() = user_id);

create policy "projects_update_own"
on public.projects
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "projects_delete_own"
on public.projects
for delete
to authenticated
using (auth.uid() = user_id);

create policy "deployments_select_own"
on public.deployments
for select
to authenticated
using (public.is_project_owner(project_id));

create policy "deployments_insert_own"
on public.deployments
for insert
to authenticated
with check (public.is_project_owner(project_id));

create policy "deployments_update_own"
on public.deployments
for update
to authenticated
using (public.is_project_owner(project_id))
with check (public.is_project_owner(project_id));

create policy "deployments_delete_own"
on public.deployments
for delete
to authenticated
using (public.is_project_owner(project_id));

create policy "logs_select_own"
on public.logs
for select
to authenticated
using (public.can_access_deployment(deployment_id));

create policy "logs_insert_own"
on public.logs
for insert
to authenticated
with check (public.can_access_deployment(deployment_id));

create policy "logs_update_own"
on public.logs
for update
to authenticated
using (public.can_access_deployment(deployment_id))
with check (public.can_access_deployment(deployment_id));

create policy "logs_delete_own"
on public.logs
for delete
to authenticated
using (public.can_access_deployment(deployment_id));

create policy "env_secrets_select_own"
on public.env_secrets
for select
to authenticated
using (public.is_project_owner(project_id));

create policy "env_secrets_insert_own"
on public.env_secrets
for insert
to authenticated
with check (public.is_project_owner(project_id));

create policy "env_secrets_update_own"
on public.env_secrets
for update
to authenticated
using (public.is_project_owner(project_id))
with check (public.is_project_owner(project_id));

create policy "env_secrets_delete_own"
on public.env_secrets
for delete
to authenticated
using (public.is_project_owner(project_id));

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.deployments to authenticated;
grant select, insert, update, delete on public.logs to authenticated;
grant select, insert, update, delete on public.env_secrets to authenticated;

