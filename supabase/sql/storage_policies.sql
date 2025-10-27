select storage.create_bucket('product-images', public => true);

create policy if not exists "Public read product-images" on storage.objects
  for select to anon using ( bucket_id = 'product-images' );

create policy if not exists "Service write product-images" on storage.objects
  for insert to service_role with check ( bucket_id = 'product-images' );
create policy if not exists "Service update product-images" on storage.objects
  for update to service_role using ( bucket_id = 'product-images' );
create policy if not exists "Service delete product-images" on storage.objects
  for delete to service_role using ( bucket_id = 'product-images' );
