-- Casal Finanças: contas próprias (cadastro). Rode UMA vez no SQL Editor do Supabase.
-- É só ADICIONAR tabelas novas: nada do orçamento do casal é alterado ou apagado.
-- Cada pessoa que se cadastrar só enxerga e altera as próprias linhas (owner = auth.uid()).

create table if not exists public.user_records (
  owner      uuid not null default auth.uid(),
  collection text not null check (collection in ('incomes', 'transactions', 'payments', 'goals', 'meta')),
  id         text not null check (id ~ '^[A-Za-z0-9_.:@+~-]{1,200}$'),
  data       jsonb not null check (pg_column_size(data) < 200000),
  updated_at timestamptz not null default now(),
  primary key (owner, collection, id)
);
alter table public.user_records enable row level security;
drop policy if exists user_records_dono on public.user_records;
create policy user_records_dono on public.user_records
  for all to authenticated
  using (owner = auth.uid())
  with check (owner = auth.uid());

create table if not exists public.user_log (
  id    uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid(),
  at    timestamptz not null default now(),
  text  text not null check (char_length(text) <= 200)
);
alter table public.user_log enable row level security;
drop policy if exists user_log_leitura on public.user_log;
create policy user_log_leitura on public.user_log
  for select to authenticated using (owner = auth.uid());
drop policy if exists user_log_escrita on public.user_log;
create policy user_log_escrita on public.user_log
  for insert to authenticated with check (owner = auth.uid());

grant select, insert, update, delete on public.user_records to authenticated;
grant select, insert on public.user_log to authenticated;

do $$
begin
  begin alter publication supabase_realtime add table public.user_records; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.user_log; exception when duplicate_object then null; end;
end
$$;
