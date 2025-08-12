-- Create a public bucket for moodboard images
insert into storage.buckets (id, name, public)
values ('moodboard', 'moodboard', true);

-- Allow authenticated uploads
create policy "Allow authenticated uploads to moodboard images"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'moodboard' AND
  auth.role() = 'authenticated'
);

-- Allow public downloads since moodboard images should be viewable
create policy "Allow public downloads of moodboard images"
on storage.objects
for select
to public
using (bucket_id = 'moodboard');