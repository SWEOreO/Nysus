create type task_status as enum (
  'todo',
  'in_progress',
  'done',
  'not_doing'
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  status public.task_status default 'todo',
  due_date timestamp with time zone
);