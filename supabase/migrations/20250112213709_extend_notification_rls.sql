-- Remove any existing policies
DROP POLICY IF EXISTS "Allow authenticated users to manage notifications" ON "public"."notifications";

-- Create new policy
CREATE POLICY "Allow authenticated users to manage notifications"
ON "public"."notifications"
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);