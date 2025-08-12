-- First drop existing relationships and constraints
ALTER TABLE team_members DROP CONSTRAINT IF EXISTS team_members_user_id_fkey;

-- Modify the team_members table
ALTER TABLE team_members 
  DROP COLUMN user_id,
  ADD COLUMN email TEXT NOT NULL,
  ADD CONSTRAINT team_members_email_team_id_key UNIQUE (email, team_id);