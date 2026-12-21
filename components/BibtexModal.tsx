'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { Publication } from '@/lib/types';
import { generateBibTeX, generateEndnote } from '@/lib/supabase';
import { buttonClass } from '@/components/ui';

interface BibtexModalProps {
  publication: Publication | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BibtexModal({ publication, isOpen, onClose }: BibtexModalProps) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setCopied(false);
    setCopyFailed(false);
    primaryRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // Keep keyboard focus inside the dialog.
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href], pre[tabindex]');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !publication) return null;

  const bibtex = generateBibTeX(publication);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(true);
      setCopyFailed(false);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyFailed(true);
    }
  };

  const downloadEndnote = () => {
    const blob = new Blob([generateEndnote(publication)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${publication.title.slice(0, 30).replace(/[^a-zA-Z0-9]+/g, '_')}.enw`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cite-title"
        aria-describedby="cite-pub"
        className="w-full max-w-xl rounded-t-card bg-surface p-6 shadow-2xl sm:rounded-card"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 id="cite-title" className="text-title-3 text-label">
              Cite
            </h2>
            <p id="cite-pub" className="mt-1 line-clamp-2 text-subhead text-label-2">
              {publication.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-label-2 hover:bg-label/[0.06] hover:text-label"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <pre
          tabIndex={0}
          aria-label="BibTeX"
          className="mt-5 max-h-72 overflow-auto rounded-xl bg-label/[0.05] p-4 font-mono text-footnote leading-relaxed text-label"
        >
          <code>{bibtex}</code>
        </pre>

        <p className="mt-2 min-h-[1.25rem] text-footnote text-label-2" aria-live="polite">
          {copied ? 'BibTeX copied to the clipboard.' : copyFailed ? 'Copy blocked by the browser. Select the text above instead.' : ''}
        </p>

        <div className="mt-3 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={downloadEndnote} className={buttonClass('tinted')}>
            Download EndNote
          </button>
          <button ref={primaryRef} type="button" onClick={copy} className={buttonClass('filled')}>
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" /> Copied
              </>
            ) : (
              'Copy BibTeX'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
