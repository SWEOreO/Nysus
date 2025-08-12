ALTER TABLE tasks
ADD COLUMN team_id UUID REFERENCES teams(id);

-- Create an index for better query performance
CREATE INDEX idx_tasks_team_id ON tasks(team_id);

-- Add a foreign key constraint
ALTER TABLE tasks
ADD CONSTRAINT fk_tasks_team
FOREIGN KEY (team_id) REFERENCES teams(id)
ON DELETE CASCADE; 