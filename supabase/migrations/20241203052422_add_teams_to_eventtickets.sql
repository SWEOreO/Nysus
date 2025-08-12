-- Add team_id column to events table
ALTER TABLE events 
ADD COLUMN team_id UUID REFERENCES teams(id);

-- Update existing events to belong to a specific team (replace TEAM_ID with your actual team ID)
UPDATE events 
SET team_id = '2516b615-34b1-4deb-8780-df8fbd23c4e1'
WHERE team_id IS NULL;

-- Make team_id required
ALTER TABLE events
ALTER COLUMN team_id SET NOT NULL;