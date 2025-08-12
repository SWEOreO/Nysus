-- First, drop existing foreign key constraints
ALTER TABLE messages DROP CONSTRAINT IF EXISTS messages_user_id_fkey;

-- Update the foreign key in messages table to reference auth.users
ALTER TABLE messages
ADD CONSTRAINT messages_user_id_fkey
FOREIGN KEY (user_id) REFERENCES auth.users(id);