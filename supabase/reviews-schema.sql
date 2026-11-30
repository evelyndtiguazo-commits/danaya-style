-- Tabla de reseñas para Danaya Style (ejecutar en el SQL Editor de Supabase)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 60),
  rating smallint not null check (rating between 1 and 5),
  comment text not null check (char_length(trim(comment)) between 10 and 600),
  product text check (product is null or char_length(trim(product)) <= 80),
  created_at timestamptz not null default now()
);

create index if not exists reviews_created_at_idx on public.reviews (created_at desc);

alter table public.reviews enable row level security;

-- Permite lectura pública si usas anon key, aunque el backend usa SUPABASE_SERVICE_ROLE_KEY
create policy "Lectura publica de resenas"
  on public.reviews
  for select
  to anon, authenticated
  using (true);

create policy "Insercion publica de resenas"
  on public.reviews
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 2 and 60
    and rating between 1 and 5
    and char_length(trim(comment)) between 10 and 600
  );
