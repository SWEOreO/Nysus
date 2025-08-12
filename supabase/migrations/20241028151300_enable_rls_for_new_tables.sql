-- Enable RLS and create policies for service_role on tables missing RLS

-- Enable RLS and create policy on chats
ALTER TABLE public.chats ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role has full access to chats" 
ON public.chats
FOR ALL
USING (auth.role() = 'service_role');

-- Enable RLS and create policy on event_plan_documents
ALTER TABLE public.event_plan_documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role has full access to event_plan_documents" 
ON public.event_plan_documents
FOR ALL
USING (auth.role() = 'service_role');

-- Enable RLS and create policy on event_plan_expenses
ALTER TABLE public.event_plan_expenses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role has full access to event_plan_expenses" 
ON public.event_plan_expenses
FOR ALL
USING (auth.role() = 'service_role');

-- Enable RLS and create policy on event_plan_links
ALTER TABLE public.event_plan_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role has full access to event_plan_links" 
ON public.event_plan_links
FOR ALL
USING (auth.role() = 'service_role');

-- Enable RLS and create policy on event_plans
ALTER TABLE public.event_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role has full access to event_plans" 
ON public.event_plans
FOR ALL
USING (auth.role() = 'service_role');

-- Enable RLS and create policy on messages
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role has full access to messages" 
ON public.messages
FOR ALL
USING (auth.role() = 'service_role');

-- Optionally grant SELECT, INSERT, UPDATE, DELETE privileges on each table to service_role
GRANT SELECT, INSERT, UPDATE, DELETE ON public.chats TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.event_plan_documents TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.event_plan_expenses TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.event_plan_links TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.event_plans TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.messages TO service_role;
