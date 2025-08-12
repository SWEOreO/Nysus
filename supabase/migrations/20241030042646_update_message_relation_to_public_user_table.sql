-- Drop existing foreign key constraint
ALTER TABLE public.messages
DROP CONSTRAINT IF EXISTS messages_user_id_fkey;

-- Add new foreign key constraint pointing to public.users
ALTER TABLE public.messages
ADD CONSTRAINT messages_user_id_fkey
FOREIGN KEY (user_id)
REFERENCES public.users(id)
ON DELETE CASCADE;