-- Restaurangregister. Kör i Supabase SQL Editor mot den befintliga databasen.
-- Kör inte hela schema.sql. Det här skriptet kan köras igen utan att duplicera något.
-- Befintliga luncher behåller restaurant_name, restaurant_address och restaurant_url.
-- restaurant_id blir null på de raderna tills en restaurang kopplas i Dashboard.
-- Sidan ändras inte. Anon får varken läsa eller skriva i restaurants.

create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text,
  website text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint restaurants_name_length check (
    char_length(name) between 1 and 120
    and name = btrim(name)
  )
);

alter table public.lunches add column if not exists restaurant_id uuid;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'lunches_restaurant_id_fkey'
      and conrelid = 'public.lunches'::regclass
  ) then
    alter table public.lunches
      add constraint lunches_restaurant_id_fkey
      foreign key (restaurant_id) references public.restaurants (id)
      on delete restrict;
  end if;
end $$;

create index if not exists lunches_restaurant_id_idx
  on public.lunches (restaurant_id);

drop trigger if exists restaurants_set_updated_at on public.restaurants;
create trigger restaurants_set_updated_at
  before update on public.restaurants
  for each row execute function public.set_updated_at();

alter table public.restaurants enable row level security;

revoke all on public.restaurants from public, anon, authenticated;
