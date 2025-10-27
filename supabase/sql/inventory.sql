create table if not exists public.checkout_events (
  event_id text primary key,
  processed_at timestamptz not null default now()
);
alter table public.checkout_events enable row level security;
create policy if not exists "SRW checkout_events" on public.checkout_events for all to service_role using (true) with check (true);

create or replace function public.decrement_stock_and_status(p_product_id uuid, p_qty int)
returns json
language plpgsql
security definer
as $$
declare v_stock int;
begin
  update public.products
    set stock = greatest(stock - p_qty, 0),
        status = case when greatest(stock - p_qty, 0) = 0 then 'vendido' else status end,
        updated_at = now()
  where id = p_product_id
  returning stock into v_stock;
  return json_build_object('stock', v_stock);
end;
$$;
grant execute on function public.decrement_stock_and_status(uuid,int) to service_role;
