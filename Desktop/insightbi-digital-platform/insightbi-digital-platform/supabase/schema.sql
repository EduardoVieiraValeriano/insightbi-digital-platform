-- Execute este SQL no Supabase > SQL Editor
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  mercado_pago_payment_id text unique,
  product_id text not null,
  buyer_email text,
  status text,
  amount numeric,
  raw jsonb,
  created_at timestamptz default now()
);

create table if not exists entitlements (
  id uuid primary key default gen_random_uuid(),
  buyer_email text not null,
  product_id text not null,
  active boolean default true,
  created_at timestamptz default now(),
  unique (buyer_email, product_id)
);

create table if not exists products (
  id text primary key,
  slug text unique not null,
  title text not null,
  category text,
  price numeric not null,
  file_path text,
  active boolean default true,
  created_at timestamptz default now()
);

insert into products (id, slug, title, category, price, file_path) values
('eng-prompt-001','engenharia-de-prompt','Engenharia de Prompt','Inteligência Artificial',97,'ebooks/engenharia-de-prompt.pdf'),
('crente-auto-001','o-crente-automatico','O Crente Automático','Cristão',39.90,'ebooks/o-crente-automatico.pdf'),
('revista-log-001','revista-executiva-insightbi','Revista Executiva InsightBI','Logística e Inteligência',29.90,'ebooks/revista-executiva-insightbi.pdf')
on conflict (id) do nothing;
