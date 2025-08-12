-- Temporarily disable RLS until we switch to Supabase Auth
ALTER TABLE public.event_plan_links DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_plan_documents DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_plan_expenses DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_plans DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.chats DISABLE ROW LEVEL SECURITY;