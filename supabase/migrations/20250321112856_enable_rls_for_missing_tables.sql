-- Enable RLS for moodboard_files
ALTER TABLE public.moodboard_files ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access moodboard files"
ON public.moodboard_files
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for moodboards
ALTER TABLE public.moodboards ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access moodboards"
ON public.moodboards
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for tasks
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access tasks"
ON public.tasks
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for team_members
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access team members"
ON public.team_members
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for teams
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access teams"
ON public.teams
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for waitlist
ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access waitlist"
ON public.waitlist
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for event_plan_notes
ALTER TABLE public.event_plan_notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access event plan notes"
ON public.event_plan_notes
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for event_plan_note_signals
ALTER TABLE public.event_plan_note_signals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access event plan note signals"
ON public.event_plan_note_signals
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Add missing entries for:
-- Enable RLS for chats
ALTER TABLE public.chats ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access chats"
ON public.chats
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for event_plan_documents
ALTER TABLE public.event_plan_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access event plan documents"
ON public.event_plan_documents
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for event_plan_expenses
ALTER TABLE public.event_plan_expenses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access event plan expenses"
ON public.event_plan_expenses
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for event_plan_links
ALTER TABLE public.event_plan_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access event plan links"
ON public.event_plan_links
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for event_plans
ALTER TABLE public.event_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access event plans"
ON public.event_plans
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Enable RLS for messages
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Authenticated users can access messages"
ON public.messages
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);
