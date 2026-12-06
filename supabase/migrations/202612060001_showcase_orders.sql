-- CloudStack showcase checkout schema.
-- This records an explicitly simulated checkout; it must never be used as proof of a real payment.
create extension if not exists pgcrypto;

create table if not exists public.showcase_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  order_reference text not null unique,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  payment_method_selected text not null check (payment_method_selected in ('UPI','Card','PayPal')),
  payment_status text not null default 'showcase_simulated_payment_received'
    check (payment_status = 'showcase_simulated_payment_received'),
  order_status text not null default 'active'
    check (order_status in ('active','cancelled')),
  is_showcase boolean not null default true check (is_showcase = true),
  term_months integer not null default 12 check (term_months in (12,24,48)),
  total_amount_inr numeric(12,2) not null check (total_amount_inr >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.showcase_order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.showcase_orders(id) on delete cascade,
  service_code text not null,
  service_name text not null,
  quantity integer not null default 1 check (quantity > 0),
  billing_type text not null check (billing_type in ('Annual','One-time')),
  unit_price_inr numeric(12,2) not null check (unit_price_inr >= 0),
  service_status text not null default 'active' check (service_status = 'active'),
  activated_at timestamptz not null default now()
);

alter table public.showcase_orders enable row level security;
alter table public.showcase_order_items enable row level security;

-- Authenticated users can only view orders tied to their own account.
create policy "Users can view own showcase orders"
on public.showcase_orders for select
to authenticated
using (auth.uid() = user_id);

create policy "Users can view items in own showcase orders"
on public.showcase_order_items for select
to authenticated
using (exists (
  select 1 from public.showcase_orders o
  where o.id = order_id and o.user_id = auth.uid()
));

-- Writes should be performed only by a trusted server-side API using the service role.
-- Never expose the Supabase service-role key in browser code.
