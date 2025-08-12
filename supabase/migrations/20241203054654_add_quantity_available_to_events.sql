-- Add quantity_available column to events table
ALTER TABLE events 
ADD COLUMN quantity_available INTEGER;

-- Set default value for existing events
UPDATE events 
SET quantity_available = 0
WHERE quantity_available IS NULL;

-- Make quantity_available required
ALTER TABLE events
ALTER COLUMN quantity_available SET NOT NULL;