-- First, drop existing foreign key constraints
ALTER TABLE messages 
DROP CONSTRAINT IF EXISTS messages_user_id_fkey;

-- Recreate the constraints with ON DELETE CASCADE
ALTER TABLE messages
ADD CONSTRAINT messages_user_id_fkey
FOREIGN KEY (user_id) 
REFERENCES auth.users(id)
ON DELETE CASCADE;

-- Also add CASCADE to profiles table if not already present
ALTER TABLE profiles
DROP CONSTRAINT IF EXISTS profiles_id_fkey;

ALTER TABLE profiles
ADD CONSTRAINT profiles_id_fkey
FOREIGN KEY (id)
REFERENCES auth.users(id)
ON DELETE CASCADE;