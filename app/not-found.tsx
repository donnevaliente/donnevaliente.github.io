import React from 'react';
import Link from 'next/link';
import { Container, buttonClass } from '@/components/ui';

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
      <p className="font-mono text-subhead text-label-2">404</p>
      <h1 className="text-title-1 text-label">This page isn’t here.</h1>
      <p className="max-w-prose text-lead text-label-2">
        It may have moved when the research archive was reorganized. Try the research index or the publication list.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/research" className={buttonClass('filled')}>
          Browse research
        </Link>
        <Link href="/publications" className={buttonClass('tinted')}>
          Publications
        </Link>
        <Link href="/" className={buttonClass('plain')}>
          Home
        </Link>
      </div>
    </Container>
  );
}
