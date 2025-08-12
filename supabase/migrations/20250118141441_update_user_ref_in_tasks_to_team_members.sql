-- Modify the tasks table to use UUID reference to profiles
ALTER TABLE tasks 
DROP COLUMN assignee,
ADD COLUMN assignee_id UUID REFERENCES profiles(id);