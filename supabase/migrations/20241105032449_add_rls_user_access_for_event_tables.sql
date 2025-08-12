-- Add read policies for authenticated users

-- Add policy for authenticated users to read event_plan_links
CREATE POLICY "Users can read event plan links"
ON public.event_plan_links
FOR SELECT
USING (
  auth.role() = 'authenticated'
);

-- Add policy for authenticated users to read event_plan_documents
CREATE POLICY "Users can read event plan documents"
ON public.event_plan_documents
FOR SELECT
USING (
  auth.role() = 'authenticated'
);

-- Add policy for authenticated users to read event_plans
CREATE POLICY "Users can read event plans"
ON public.event_plans
FOR SELECT
USING (
  auth.role() = 'authenticated'
);

-- Add policy for authenticated users to read messages
CREATE POLICY "Users can read messages"
ON public.messages
FOR SELECT
USING (
  auth.role() = 'authenticated'
);

-- Add policy for authenticated users to read chats
CREATE POLICY "Users can read chats"
ON public.chats
FOR SELECT
USING (
  auth.role() = 'authenticated'
);