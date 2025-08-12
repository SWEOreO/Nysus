-- Add team_id column to event_plans
ALTER TABLE event_plans
ADD COLUMN team_id UUID REFERENCES teams(id);

-- Create an index for better query performance
CREATE INDEX idx_event_plans_team_id ON event_plans(team_id);

-- Add a foreign key constraint
ALTER TABLE event_plans
ADD CONSTRAINT fk_event_plans_team
FOREIGN KEY (team_id) REFERENCES teams(id)
ON DELETE CASCADE;