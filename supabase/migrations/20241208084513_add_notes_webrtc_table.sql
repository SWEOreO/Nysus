create table public.event_plan_note_signals (
  id uuid default gen_random_uuid() primary key,
  note_id uuid not null references event_plan_notes(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  signal jsonb not null,
  created_at timestamp with time zone default now()
);

-- Enable realtime for this table
alter publication supabase_realtime add table event_plan_note_signals;