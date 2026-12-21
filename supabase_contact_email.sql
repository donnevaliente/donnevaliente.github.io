-- Email every contact-form message to donnevaliente@gmail.com via Resend.
-- Run once in the Supabase SQL Editor, after supabase_contact_setup.sql.
--
-- Before running: replace PASTE_RESEND_API_KEY_HERE below with your Resend API key
-- (resend.com → API Keys → Create API key, "Sending access").
-- The key is stored encrypted in Supabase Vault, never in the website.
-- Safe to run more than once; re-running updates the stored key.

CREATE EXTENSION IF NOT EXISTS pg_net;

-- 1. Store (or update) the Resend key in Vault.
DO $$
DECLARE
  new_key text := 'PASTE_RESEND_API_KEY_HERE';
  existing uuid;
BEGIN
  IF new_key = 'PASTE_RESEND_API_KEY_HERE' THEN
    RAISE EXCEPTION 'Paste your Resend API key into this script before running it.';
  END IF;
  SELECT id INTO existing FROM vault.secrets WHERE name = 'resend_api_key';
  IF existing IS NULL THEN
    PERFORM vault.create_secret(new_key, 'resend_api_key', 'Resend key for portfolio contact emails');
  ELSE
    PERFORM vault.update_secret(existing, new_key);
  END IF;
END $$;

-- 2. Send an email for each new message. Runs after the message is saved,
--    and a failed email never blocks or loses the message.
CREATE OR REPLACE FUNCTION public.email_contact_message()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  api_key text;
BEGIN
  SELECT decrypted_secret INTO api_key
  FROM vault.decrypted_secrets
  WHERE name = 'resend_api_key'
  LIMIT 1;

  IF api_key IS NULL THEN
    RAISE WARNING 'contact email skipped: resend_api_key not found in Vault';
    RETURN NEW;
  END IF;

  PERFORM net.http_post(
    url := 'https://api.resend.com/emails',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || api_key,
      'Content-Type', 'application/json'
    ),
    body := jsonb_build_object(
      'from', 'Portfolio contact <onboarding@resend.dev>',
      'to', jsonb_build_array('donnevaliente@gmail.com'),
      'reply_to', NEW.email,
      'subject', 'Portfolio message: ' || coalesce(nullif(trim(NEW.subject), ''), '(no subject)'),
      'text',
        'New message from your portfolio contact form.' || E'\n\n' ||
        'From: ' || NEW.name || ' <' || NEW.email || '>' || E'\n' ||
        'Organization: ' || coalesce(nullif(trim(NEW.affiliation), ''), '—') || E'\n' ||
        'Subject: ' || coalesce(nullif(trim(NEW.subject), ''), '—') || E'\n' ||
        'Sent: ' || to_char(NEW.created_at AT TIME ZONE 'America/Chicago', 'Mon DD, YYYY HH12:MI AM') || ' (Baton Rouge time)' ||
        E'\n\n' || NEW.message || E'\n\n' ||
        '— Reply to this email to answer ' || NEW.name || ' directly.'
    )
  );

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.email_contact_message() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS email_contact_message ON public.contact_messages;
CREATE TRIGGER email_contact_message
  AFTER INSERT ON public.contact_messages
  FOR EACH ROW
  EXECUTE FUNCTION public.email_contact_message();
