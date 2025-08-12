-- Make event_plan_id required and add foreign key constraint
ALTER TABLE event_plan_notes 
  ALTER COLUMN event_plan_id SET NOT NULL,
  ADD CONSTRAINT fk_event_plan_notes_event_plan 
    FOREIGN KEY (event_plan_id) 
    REFERENCES event_plans(id) 
    ON DELETE CASCADE;