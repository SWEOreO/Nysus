-- First, ensure any existing venue_name data is copied to venue if needed
UPDATE events 
SET venue = venue_name 
WHERE venue_name IS NOT NULL AND venue IS NULL;

-- Then drop the venue_name column
ALTER TABLE events 
DROP COLUMN IF EXISTS venue_name;