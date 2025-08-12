BEGIN;

-- Enable realtime for event_plan_links table
ALTER TABLE public.event_plan_links REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE public.event_plan_links;

-- Enable realtime for event_plan_documents table
ALTER TABLE public.event_plan_documents REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE public.event_plan_documents;

-- Enable realtime for event_plan_expenses table
ALTER TABLE public.event_plan_expenses REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE public.event_plan_expenses;

COMMIT;