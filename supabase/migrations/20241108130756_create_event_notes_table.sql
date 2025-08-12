CREATE TABLE event_plan_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  content JSONB,
  event_plan_id UUID REFERENCES event_plans(id)
);

-- Enable realtime
ALTER publication supabase_realtime ADD TABLE event_plan_notes;