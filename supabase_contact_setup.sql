-- Contact form setup: run once in the Supabase SQL Editor.
-- Creates only the contact_messages table and its access rules.
-- Safe to run more than once. Does NOT touch publications, projects or news.

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  affiliation TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Visitors can submit messages but cannot read them.
DROP POLICY IF EXISTS "Allow anonymous visitor submissions" ON public.contact_messages;
CREATE POLICY "Allow anonymous visitor submissions"
  ON public.contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(trim(name)) >= 2 AND
    length(trim(email)) >= 5 AND
    length(trim(message)) >= 10
  );

-- Only the signed-in admin can read and delete messages.
DROP POLICY IF EXISTS "Authenticated admin can view contact messages" ON public.contact_messages;
CREATE POLICY "Authenticated admin can view contact messages"
  ON public.contact_messages FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Authenticated admin can delete contact messages" ON public.contact_messages;
CREATE POLICY "Authenticated admin can delete contact messages"
  ON public.contact_messages FOR DELETE
  TO authenticated
  USING (true);

GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT SELECT, DELETE ON public.contact_messages TO authenticated;

-- Make the new table visible to the API immediately.
NOTIFY pgrst, 'reload schema';
