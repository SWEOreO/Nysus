-- First drop the existing foreign key constraint
ALTER TABLE event_plan_notes 
DROP CONSTRAINT event_plan_notes_event_plan_id_fkey;

-- Add it back with ON DELETE CASCADE
ALTER TABLE event_plan_notes 
ADD CONSTRAINT event_plan_notes_event_plan_id_fkey 
FOREIGN KEY (event_plan_id) 
REFERENCES event_plans(id) 
ON DELETE CASCADE;

-- Do the same for other related tables
ALTER TABLE event_plan_documents 
DROP CONSTRAINT event_plan_documents_event_plan_id_fkey;

ALTER TABLE event_plan_documents 
ADD CONSTRAINT event_plan_documents_event_plan_id_fkey 
FOREIGN KEY (event_plan_id) 
REFERENCES event_plans(id) 
ON DELETE CASCADE;

ALTER TABLE event_plan_links 
DROP CONSTRAINT event_plan_links_event_plan_id_fkey;

ALTER TABLE event_plan_links 
ADD CONSTRAINT event_plan_links_event_plan_id_fkey 
FOREIGN KEY (event_plan_id) 
REFERENCES event_plans(id) 
ON DELETE CASCADE;

ALTER TABLE event_plan_expenses 
DROP CONSTRAINT event_plan_expenses_event_plan_id_fkey;

ALTER TABLE event_plan_expenses 
ADD CONSTRAINT event_plan_expenses_event_plan_id_fkey 
FOREIGN KEY (event_plan_id) 
REFERENCES event_plans(id) 
ON DELETE CASCADE;