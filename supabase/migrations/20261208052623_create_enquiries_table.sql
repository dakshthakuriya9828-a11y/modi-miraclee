/*
# Create enquiries table for the website enquiry form

1. New Tables
- `enquiries`
  - `id` (uuid, primary key)
  - `name` (text, not null) — enquirer's full name
  - `email` (text, not null) — enquirer's email
  - `phone` (text, not null) — enquirer's phone number
  - `event_type` (text, not null) — e.g. Wedding, Corporate Event, Social Celebration
  - `event_date` (text) — preferred date, free text (may be approximate)
  - `guests` (text) — approximate guest count
  - `message` (text) — the enquirer's message
  - `status` (text, not null, default 'new') — for the resort team to track: new / contacted / closed
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `enquiries`.
- This is a public enquiry form with no sign-in. Visitors (anon role) may only
  INSERT new enquiries — they cannot read, update or delete any rows, so
  submitted enquiries stay private to the resort team (accessible via the
  service role / Supabase dashboard).
- Grant INSERT on `enquiries` to `anon` and `authenticated`; grant full CRUD
  to `service_role` for the resort team's future admin tooling.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  event_type text NOT NULL,
  event_date text,
  guests text,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON enquiries TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON enquiries TO service_role;

DROP POLICY IF EXISTS "Visitors can submit enquiries" ON enquiries;

CREATE POLICY "Visitors can submit enquiries"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
