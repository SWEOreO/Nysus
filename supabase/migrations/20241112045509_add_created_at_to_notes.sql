alter table "public"."event_plan_notes" 
    add column "created_at" timestamp with time zone default now() not null;

-- Update existing rows to have a created_at timestamp
update "public"."event_plan_notes" 
    set created_at = now() 
    where created_at is null; 