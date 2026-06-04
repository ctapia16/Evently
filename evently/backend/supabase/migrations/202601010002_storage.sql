insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
('avatars', 'avatars', true, 5242880, array['image/jpeg','image/png','image/webp']),
('providers', 'providers', true, 10485760, array['image/jpeg','image/png','image/webp']),
('services', 'services', true, 10485760, array['image/jpeg','image/png','image/webp']),
('events', 'events', false, 10485760, array['image/jpeg','image/png','image/webp','application/pdf']),
('reviews', 'reviews', true, 10485760, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "Public image buckets are readable" on storage.objects for select using (
  bucket_id in ('avatars', 'providers', 'services', 'reviews')
);

create policy "Authenticated users upload avatars" on storage.objects for insert to authenticated with check (
  bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users manage own avatars" on storage.objects for update to authenticated using (
  bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text
) with check (
  bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Providers upload business media" on storage.objects for insert to authenticated with check (
  bucket_id in ('providers', 'services') and exists (
    select 1 from public.providers where profile_id = auth.uid() and id::text = (storage.foldername(name))[1]
  )
);

create policy "Providers manage business media" on storage.objects for update to authenticated using (
  bucket_id in ('providers', 'services') and exists (
    select 1 from public.providers where profile_id = auth.uid() and id::text = (storage.foldername(name))[1]
  )
) with check (
  bucket_id in ('providers', 'services') and exists (
    select 1 from public.providers where profile_id = auth.uid() and id::text = (storage.foldername(name))[1]
  )
);

create policy "Clients read own event files" on storage.objects for select to authenticated using (
  bucket_id = 'events' and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Clients upload event files" on storage.objects for insert to authenticated with check (
  bucket_id = 'events' and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users upload review images" on storage.objects for insert to authenticated with check (
  bucket_id = 'reviews' and (storage.foldername(name))[1] = auth.uid()::text
);
