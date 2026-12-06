-- Casal Finanças: contas próprias (cadastro) com orçamento compartilhável.
-- Rode UMA vez no SQL Editor do Supabase. Não altera nada do orçamento do casal (tabelas records/presence/activity_log).
-- ATENÇÃO: substitui as tabelas user_records/user_log da versão 0.13.0 (dados de contas cadastradas na 0.13.0 são apagados).

drop table if exists public.user_records cascade;
drop table if exists public.user_log cascade;
drop table if exists public.workspace_invites cascade;
drop table if exists public.workspace_members cascade;
drop table if exists public.workspaces cascade;

create table public.workspaces (
  id         uuid primary key default gen_random_uuid(),
  created_by uuid not null,
  created_at timestamptz not null default now()
);

create table public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id      uuid not null unique,
  person       text not null check (person in ('ele', 'ela')),
  name         text not null check (char_length(name) between 1 and 60),
  email        text,
  last_enter   timestamptz,
  last_seen    timestamptz,
  primary key (workspace_id, person)
);

create table public.workspace_invites (
  code         text primary key,
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  created_by   uuid not null,
  expires_at   timestamptz not null
);

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.workspace_invites enable row level security;
revoke all on public.workspaces, public.workspace_invites from anon, authenticated;
revoke all on public.workspace_members from anon, authenticated;

create or replace function public.my_workspace()
returns uuid language sql stable security definer set search_path = public as $$
  select workspace_id from public.workspace_members where user_id = auth.uid() limit 1
$$;
create or replace function public.my_workspace_person()
returns text language sql stable security definer set search_path = public as $$
  select person from public.workspace_members where user_id = auth.uid() limit 1
$$;
revoke all on function public.my_workspace(), public.my_workspace_person() from public, anon;
grant execute on function public.my_workspace(), public.my_workspace_person() to authenticated;

-- Membros: cada um lê os do próprio orçamento e atualiza só a própria linha (nome e presença)
create policy members_read on public.workspace_members
  for select to authenticated using (workspace_id = public.my_workspace());
create policy members_update on public.workspace_members
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select on public.workspace_members to authenticated;
grant update (name, last_enter, last_seen) on public.workspace_members to authenticated;

create table public.user_records (
  workspace_id uuid not null default public.my_workspace() references public.workspaces(id) on delete cascade,
  collection   text not null check (collection in ('incomes', 'transactions', 'payments', 'goals', 'meta')),
  id           text not null check (id ~ '^[A-Za-z0-9_.:@+~-]{1,200}$'),
  data         jsonb not null check (pg_column_size(data) < 200000),
  updated_at   timestamptz not null default now(),
  primary key (workspace_id, collection, id)
);
alter table public.user_records enable row level security;
create policy user_records_ws on public.user_records
  for all to authenticated
  using (workspace_id = public.my_workspace())
  with check (workspace_id = public.my_workspace());

create table public.user_log (
  id           uuid primary key default gen_random_uuid(),
  workspace_id uuid not null default public.my_workspace() references public.workspaces(id) on delete cascade,
  person       text not null default public.my_workspace_person(),
  at           timestamptz not null default now(),
  text         text not null check (char_length(text) <= 200)
);
alter table public.user_log enable row level security;
create policy user_log_read on public.user_log
  for select to authenticated using (workspace_id = public.my_workspace());
create policy user_log_insert on public.user_log
  for insert to authenticated
  with check (workspace_id = public.my_workspace() and person = public.my_workspace_person());

grant select, insert, update, delete on public.user_records to authenticated;
grant select, insert on public.user_log to authenticated;

-- Cria (ou devolve) o orçamento da pessoa logada
create or replace function public.get_or_create_workspace(p_name text)
returns uuid language plpgsql security definer set search_path = public as $$
declare ws uuid;
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  select workspace_id into ws from public.workspace_members where user_id = auth.uid();
  if ws is not null then return ws; end if;
  insert into public.workspaces (created_by) values (auth.uid()) returning id into ws;
  insert into public.workspace_members (workspace_id, user_id, person, name, email)
  values (ws, auth.uid(), 'ele', left(coalesce(nullif(trim(p_name), ''), 'Eu'), 60), auth.jwt() ->> 'email');
  return ws;
end $$;

-- Convite de 15 minutos (só quem é dono do orçamento e ainda está sozinho)
create or replace function public.create_invite()
returns text language plpgsql security definer set search_path = public as $$
declare ws uuid; c text;
begin
  select workspace_id into ws from public.workspace_members where user_id = auth.uid() and person = 'ele';
  if ws is null then raise exception 'not_owner'; end if;
  if (select count(*) from public.workspace_members where workspace_id = ws) >= 2 then raise exception 'workspace_full'; end if;
  delete from public.workspace_invites where expires_at < now() or workspace_id = ws;
  c := replace(gen_random_uuid()::text, '-', '');
  insert into public.workspace_invites (code, workspace_id, created_by, expires_at)
  values (c, ws, auth.uid(), now() + interval '15 minutes');
  return c;
end $$;

-- A outra pessoa (já logada na conta dela) entra no orçamento do convite
create or replace function public.join_workspace(p_code text, p_name text)
returns uuid language plpgsql security definer set search_path = public as $$
declare inv public.workspace_invites; old_ws uuid;
begin
  if auth.uid() is null then raise exception 'not_authenticated'; end if;
  select * into inv from public.workspace_invites where code = p_code and expires_at > now();
  if inv.code is null then raise exception 'invite_invalid'; end if;
  if (select count(*) from public.workspace_members where workspace_id = inv.workspace_id) >= 2 then raise exception 'workspace_full'; end if;
  if exists (select 1 from public.allowed_people where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))) then
    raise exception 'partner_in_couple';
  end if;
  select workspace_id into old_ws from public.workspace_members where user_id = auth.uid();
  if old_ws is not null then
    if old_ws = inv.workspace_id then raise exception 'workspace_full'; end if;
    if (select count(*) from public.workspace_members where workspace_id = old_ws) > 1
       or exists (select 1 from public.user_records where workspace_id = old_ws) then
      raise exception 'partner_has_data';
    end if;
    delete from public.workspaces where id = old_ws;
  end if;
  insert into public.workspace_members (workspace_id, user_id, person, name, email)
  values (inv.workspace_id, auth.uid(), 'ela', left(coalesce(nullif(trim(p_name), ''), 'Parceiro(a)'), 60), auth.jwt() ->> 'email');
  delete from public.workspace_invites where code = p_code;
  return inv.workspace_id;
end $$;

revoke all on function public.get_or_create_workspace(text), public.create_invite(), public.join_workspace(text, text) from public, anon;
grant execute on function public.get_or_create_workspace(text), public.create_invite(), public.join_workspace(text, text) to authenticated;

do $$
begin
  begin alter publication supabase_realtime add table public.user_records; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.user_log; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.workspace_members; exception when duplicate_object then null; end;
end
$$;
