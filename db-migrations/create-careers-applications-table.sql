CREATE TABLE IF NOT EXISTS careers_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    mode TEXT NOT NULL,
    skills TEXT NOT NULL,
    how_you_know_us TEXT NOT NULL,
    craziest_thing TEXT NOT NULL,
    why_applying TEXT NOT NULL,
    why_perfect TEXT NOT NULL,
    projects_links TEXT NOT NULL,
    drive_link TEXT NOT NULL,
    anything_else TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE careers_applications ENABLE ROW LEVEL SECURITY;

-- Allow public inserts
CREATE POLICY "Allow public inserts on careers_applications"
ON careers_applications
FOR INSERT
TO public
WITH CHECK (true);
