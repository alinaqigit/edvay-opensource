-- Create table
CREATE TABLE IF NOT EXISTS waitlist (
    id BIGSERIAL PRIMARY KEY,

    name TEXT NOT NULL,
    email TEXT NOT NULL,

    referral_code TEXT UNIQUE,
    referred_by TEXT,

    referral_count INTEGER DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Case-insensitive unique email
CREATE UNIQUE INDEX IF NOT EXISTS waitlist_email_unique
ON waitlist (LOWER(email));

-- Referral foreign key
ALTER TABLE waitlist
ADD CONSTRAINT waitlist_referral_fk
FOREIGN KEY (referred_by)
REFERENCES waitlist(referral_code)
ON DELETE SET NULL;

-- Enable RLS
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Allow public inserts
CREATE POLICY "Allow public waitlist signup"
ON waitlist
FOR INSERT
TO public
WITH CHECK (true);