BEGIN;

-- Rename event_plan table to event_plans
ALTER TABLE event_plan RENAME TO event_plans;

-- Update foreign key constraints in related tables
ALTER TABLE event_plan_documents
    DROP CONSTRAINT event_plan_documents_event_plan_id_fkey,
    ADD CONSTRAINT event_plan_documents_event_plan_id_fkey 
    FOREIGN KEY (event_plan_id) REFERENCES event_plans(id);

ALTER TABLE event_plan_expenses
    DROP CONSTRAINT event_plan_expenses_event_plan_id_fkey,
    ADD CONSTRAINT event_plan_expenses_event_plan_id_fkey 
    FOREIGN KEY (event_plan_id) REFERENCES event_plans(id);

ALTER TABLE event_plan_links
    DROP CONSTRAINT event_plan_links_event_plan_id_fkey,
    ADD CONSTRAINT event_plan_links_event_plan_id_fkey 
    FOREIGN KEY (event_plan_id) REFERENCES event_plans(id);

COMMIT;