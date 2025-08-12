-- Create new event_plan table
CREATE TABLE event_plan (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    date DATE,
    budget TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Rename and update event_documents table
ALTER TABLE event_documents RENAME TO event_plan_documents;
ALTER TABLE event_plan_documents 
    RENAME COLUMN event_id TO event_plan_id;
ALTER TABLE event_plan_documents 
    DROP CONSTRAINT event_documents_event_id_fkey,
    ADD CONSTRAINT event_plan_documents_event_plan_id_fkey 
    FOREIGN KEY (event_plan_id) REFERENCES event_plan(id);

-- Rename and update event_expenses table
ALTER TABLE event_expenses RENAME TO event_plan_expenses;
ALTER TABLE event_plan_expenses 
    RENAME COLUMN event_id TO event_plan_id;
ALTER TABLE event_plan_expenses 
    DROP CONSTRAINT event_expenses_event_id_fkey,
    ADD CONSTRAINT event_plan_expenses_event_plan_id_fkey 
    FOREIGN KEY (event_plan_id) REFERENCES event_plan(id);

-- Rename and update event_links table
ALTER TABLE event_links RENAME TO event_plan_links;
ALTER TABLE event_plan_links 
    RENAME COLUMN event_id TO event_plan_id;
ALTER TABLE event_plan_links 
    DROP CONSTRAINT event_links_event_id_fkey,
    ADD CONSTRAINT event_plan_links_event_plan_id_fkey 
    FOREIGN KEY (event_plan_id) REFERENCES event_plan(id);

-- Update the data types of id columns in subtables to match the new UUID type
ALTER TABLE event_plan_documents 
    ALTER COLUMN event_plan_id TYPE UUID USING event_plan_id::UUID;
ALTER TABLE event_plan_expenses 
    ALTER COLUMN event_plan_id TYPE UUID USING event_plan_id::UUID;
ALTER TABLE event_plan_links 
    ALTER COLUMN event_plan_id TYPE UUID USING event_plan_id::UUID;