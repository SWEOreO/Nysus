-- Add missing columns to events table
ALTER TABLE events 
ADD COLUMN venue_name TEXT,
ADD COLUMN organizer_id UUID,
ADD COLUMN stripe_payment_link TEXT;
