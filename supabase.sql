-- Execute no SQL Editor do seu projeto Supabase, antes do deploy.
create table if not exists public.gilgamesh_records (
 kind text not null, id text not null, data jsonb not null,
 primary key(kind,id)
);
alter table public.gilgamesh_records enable row level security;
revoke all on table public.gilgamesh_records from anon, authenticated;
grant select, insert, update, delete on table public.gilgamesh_records to service_role;
