-- Drop existing policies first
drop policy if exists "Only authenticated users can create notifications" on notifications;
drop policy if exists "Debug notifications insert" on notifications;

-- Create a more specific policy for notifications
create policy "Authenticated users can create notifications for anyone"
  on notifications 
  for insert
  with check (
    -- Verify the user is authenticated
    auth.role() = 'authenticated' and
    -- Ensure user_id is not null
    user_id is not null
  );