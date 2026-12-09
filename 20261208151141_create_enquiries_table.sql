/*
# Create enquiries table for consultation requests

1. New Tables
- `enquiries` — one row per consultation request submitted from the website contact form.
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's full name
  - `phone` (text, not null) — contact phone number
  - `email` (text, nullable) — optional email address
  - `project_type` (text, not null) — apartment, villa/farmhouse, penthouse, commercial, renovation
  - `location` (text, nullable) — city or locality of the property
  - `size` (text, nullable) — property size as entered (e.g. "2,500 sq ft")
  - `budget` (text, nullable) — approximate budget range selected
  - `timeline` (text, nullable) — desired start timeline selected
  - `message` (text, nullable) — free-text description of the project
  - `created_at` (timestamptz, default now()) — submission time

2. Security
- Enable RLS on `enquiries`.
- The site has no sign-in: visitors submit as `anon`. Grant INSERT to `anon, authenticated`
  (only the columns the form collects) so the Data API can accept new enquiries.
- No SELECT/UPDATE/DELETE grants to anon or authenticated: submissions are write-only from
  the browser. The studio reads enquiries with the service role (bypasses RLS), so grant
  full CRUD on the table to `service_role`.
- INSERT policy for `anon, authenticated` allows all rows — this is a public contact form,
  intentionally open to unauthenticated visitors.

3. Important Notes
- Single-tenant, no-auth table: no user_id column and no auth.uid() usage.
- Visitors can never read other visitors' enquiries because no SELECT privilege is granted.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  project_type text NOT NULL,
  location text,
  size text,
  budget text,
  timeline text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, email, project_type, location, size, budget, timeline, message)
  ON enquiries TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON enquiries TO service_role;

DROP POLICY IF EXISTS "Public can submit enquiries" ON enquiries;
CREATE POLICY "Public can submit enquiries"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
