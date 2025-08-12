-- Create a private bucket for note images
insert into storage.buckets (id, name, public)
values ('note-images', 'note-images', false);

-- Allow authenticated uploads
create policy "Allow authenticated uploads to note images"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'note-images' AND
  auth.role() = 'authenticated'
);

-- Allow authenticated downloads
create policy "Allow authenticated downloads of note images"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'note-images' AND
  auth.role() = 'authenticated'
);