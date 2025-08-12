-- Create notification_type enum
create type public.notification_type as enum (
  'task_assigned',
  'message_received',
  'mention'
);

-- Create notifications table
create table public.notifications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  type notification_type not null,
  title text not null,
  message text not null,
  payload jsonb, -- Flexible field for additional context data
  read boolean default false not null,
  created_at timestamp with time zone default now() not null
);

-- Create index for faster queries
create index notifications_user_id_created_at_idx on public.notifications(user_id, created_at desc);
create index notifications_read_idx on public.notifications(read) where read is false;

-- Add RLS policies
alter table public.notifications enable row level security;

create policy "Users can view their own notifications"
  on notifications for select
  using (auth.uid() = user_id);