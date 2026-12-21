'use client';

import React, { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Container, GroupedList, PageHeader, buttonClass } from '@/components/ui';

const MIN_MESSAGE = 10;

const FIELD =
  'block w-full rounded-xl border border-label/15 bg-surface px-4 py-3 text-body text-label placeholder:text-label-2/70 transition-colors hover:border-label/25 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 disabled:opacity-60';

function Field({
  id,
  label,
  optional,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-subhead font-medium text-label">
        {label}
        {optional && <span className="ml-1.5 font-normal text-label-2">Optional</span>}
      </label>
      {children}
    </div>
  );
}

const CHANNELS = [
  {
    label: 'Email',
    value: 'donnevaliente@gmail.com',
    href: 'mailto:donnevaliente@gmail.com',
  },
  {
    label: 'Location',
    value: 'Louisiana State University',
    note: 'Mechanical & Industrial Engineering · Baton Rouge, LA',
  },
  { label: 'LinkedIn', value: 'obed-t-nyavor', href: 'https://www.linkedin.com/in/obed-t-nyavor/' },
  { label: 'Google Scholar', value: 'Profile', href: 'https://scholar.google.com/citations?user=GuBTPAYAAAAJ' },
  { label: 'GitHub', value: 'donnevaliente', href: 'https://github.com/donnevaliente' },
];

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot.trim().length > 0) {
      setError('Your message couldn’t be sent. Refresh the page and try again.');
      return;
    }

    if (message.trim().length < MIN_MESSAGE) {
      setError(`Your message needs at least ${MIN_MESSAGE} characters.`);
      requestAnimationFrame(() => document.getElementById('contact-message')?.focus());
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const { error: dbError } = await (supabase.from('contact_messages') as any).insert({
        name: fullName.trim(),
        email: email.trim().toLowerCase(),
        affiliation: affiliation.trim() || null,
        subject: subject.trim(),
        message: message.trim(),
      });

      if (dbError) throw dbError;

      setSentTo(email.trim());
      setFullName('');
      setEmail('');
      setAffiliation('');
      setSubject('');
      setMessage('');
      setHoneypot('');
    } catch (err) {
      console.error('Contact form submission failed', err);
      setError('Your message couldn’t be sent. Try again, or email donnevaliente@gmail.com directly.');
      requestAnimationFrame(() => errorRef.current?.focus());
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container className="space-y-12 pt-14 sm:pt-20">
      <PageHeader eyebrow="Contact" title="Let’s work together.">
        Open to research collaborations, speaking invitations, industrial partnerships with A2MD, and postdoctoral
        opportunities in dynamic polymer networks and additive manufacturing.
      </PageHeader>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <section aria-labelledby="channels-heading" className="lg:col-span-5">
          <h2 id="channels-heading" className="mb-2 px-4 text-footnote font-medium text-label-2">
            Direct
          </h2>
          <GroupedList>
            {CHANNELS.map((c) => (
              <li key={c.label} className="flex items-start justify-between gap-4 px-4 py-3.5">
                <span className="text-subhead text-label-2">{c.label}</span>
                <span className="min-w-0 text-right text-subhead">
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="break-words text-accent hover:underline underline-offset-4"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <span className="text-label">{c.value}</span>
                  )}
                  {c.note && <span className="block text-footnote text-label-2">{c.note}</span>}
                </span>
              </li>
            ))}
          </GroupedList>
          <p className="mt-2 px-4 text-footnote text-label-2">
            ORCID <span className="font-mono">0009-0009-6711-3281</span> · ASME{' '}
            <span className="font-mono">22099754409</span>
          </p>
        </section>

        <section aria-labelledby="form-heading" className="rounded-card bg-surface p-6 sm:p-8 lg:col-span-7">
          <h2 id="form-heading" className="text-title-3 text-label">
            Send a message
          </h2>

          {sentTo ? (
            <div role="status" className="mt-6 space-y-3">
              <p className="flex items-center gap-2 text-callout font-semibold text-label">
                <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
                Message sent
              </p>
              <p className="text-subhead text-label-2">
                Thanks for reaching out. Obed will reply to <span className="text-label">{sentTo}</span>.
              </p>
              <button type="button" onClick={() => setSentTo(null)} className={buttonClass('plain', 'small') + ' -ml-3.5'}>
                Write another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="hidden" aria-hidden="true">
                <label htmlFor="_company_honeypot">Leave blank</label>
                <input
                  type="text"
                  id="_company_honeypot"
                  name="_company_honeypot"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {error && (
                <div
                  ref={errorRef}
                  tabIndex={-1}
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl bg-danger/10 p-4 text-subhead text-danger"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{error}</p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field id="contact-name" label="Name">
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={isSubmitting}
                    className={FIELD}
                  />
                </Field>
                <Field id="contact-email" label="Email">
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                    className={FIELD}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field id="contact-affiliation" label="Organization" optional>
                  <input
                    id="contact-affiliation"
                    type="text"
                    autoComplete="organization"
                    value={affiliation}
                    onChange={(e) => setAffiliation(e.target.value)}
                    disabled={isSubmitting}
                    className={FIELD}
                    placeholder="University, lab or company"
                  />
                </Field>
                <Field id="contact-subject" label="Subject">
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    disabled={isSubmitting}
                    className={FIELD}
                    placeholder="e.g. Regolith vitrimer collaboration"
                  />
                </Field>
              </div>

              <Field id="contact-message" label="Message">
                <textarea
                  id="contact-message"
                  rows={6}
                  required
                  minLength={MIN_MESSAGE}
                  aria-describedby="contact-message-hint"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={isSubmitting}
                  className={FIELD}
                />
                <p id="contact-message-hint" className="mt-1.5 text-footnote text-label-2">
                  At least {MIN_MESSAGE} characters.
                </p>
              </Field>

              <button type="submit" disabled={isSubmitting} className={buttonClass('filled') + ' w-full sm:w-auto'}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  'Send message'
                )}
              </button>
            </form>
          )}
        </section>
      </div>
    </Container>
  );
}
