ALTER TABLE event_plan_notes
ADD COLUMN view_link text UNIQUE,
ADD COLUMN edit_link text UNIQUE;