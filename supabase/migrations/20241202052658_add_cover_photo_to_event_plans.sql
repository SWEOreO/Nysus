-- Add cover_photo_url column to event_plans table
ALTER TABLE public.event_plans
ADD COLUMN cover_photo_url TEXT;

-- Create storage bucket for event covers if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('event-covers', 'event-covers', true)
ON CONFLICT (id) DO NOTHING;

-- Enable RLS on the bucket
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'event-covers');

-- Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload event covers"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'event-covers');