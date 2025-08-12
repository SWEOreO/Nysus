-- Update policy for inserting notifications to only allow authenticated users
create policy "Only authenticated users can create notifications"
  on notifications for insert
  with check (auth.role() = 'authenticated');