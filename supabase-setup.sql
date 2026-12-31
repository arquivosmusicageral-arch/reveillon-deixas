-- Réveillon da Paz: rode tudo isso no SQL Editor do Supabase (projeto reveillon-deixas)

create table if not exists public.falas_reveillon (
  id bigint generated always as identity primary key,
  texto text not null,
  autor text not null check (autor in ('ap1', 'ap2', 'aviso')),
  bloco text not null default 'Sem bloco',
  secao text,
  ordem integer not null default 0,
  created_at timestamptz not null default now()
);

-- RLS desabilitado (uso pessoal/evento fechado)
alter table public.falas_reveillon disable row level security;

-- Libera o acesso do app à tabela
grant select, insert, update, delete on public.falas_reveillon to anon, authenticated;

-- Atualização em tempo real nos tablets
alter publication supabase_realtime add table public.falas_reveillon;
