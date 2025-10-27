insert into public.categories (name, slug, sort_order)
values ('Electrónicos','electronicos',1),
       ('Hogar','hogar',2),
       ('Herramientas','herramientas',3)
on conflict do nothing;
