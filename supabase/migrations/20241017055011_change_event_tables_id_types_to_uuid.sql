BEGIN;

-- Step 1: Drop existing tables if they exist
DROP TABLE IF EXISTS public.event_plan_links CASCADE;
DROP TABLE IF EXISTS public.event_plan_documents CASCADE;
DROP TABLE IF EXISTS public.event_plan_expenses CASCADE;

-- Step 2: Create new event_plan_links table
CREATE TABLE IF NOT EXISTS public.event_plan_links (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_plan_id UUID NOT NULL REFERENCES public.event_plans(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    img_url TEXT,
    description TEXT,
    title TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Step 3: Create new event_plan_documents table
CREATE TABLE IF NOT EXISTS public.event_plan_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_plan_id UUID NOT NULL REFERENCES public.event_plans(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    title TEXT,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Step 4: Create new event_plan_expenses table
CREATE TABLE IF NOT EXISTS public.event_plan_expenses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_plan_id UUID NOT NULL REFERENCES public.event_plans(id) ON DELETE CASCADE,
    line_item TEXT NOT NULL,
    is_expense BOOLEAN NOT NULL,
    category TEXT,
    amount NUMERIC(10, 2) NOT NULL,
    to_whom TEXT,
    date DATE NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Step 5: Add triggers for updated_at columns
CREATE TRIGGER update_event_plan_links_updated_at
BEFORE UPDATE ON public.event_plan_links
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_event_plan_documents_updated_at
BEFORE UPDATE ON public.event_plan_documents
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_event_plan_expenses_updated_at
BEFORE UPDATE ON public.event_plan_expenses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

COMMIT;