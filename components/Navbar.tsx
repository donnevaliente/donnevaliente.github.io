'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Research', href: '/research' },
  { name: 'Publications', href: '/publications' },
  { name: 'Arsenal', href: '/arsenal' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="material-bar sticky top-0 z-40 border-b border-label/10">
      <div className="mx-auto flex h-[52px] w-full max-w-page items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="text-callout font-semibold tracking-tight text-label">
          Obed Nyavor
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-[36px] items-center rounded-full px-3 text-subhead transition-colors ${
                      active ? 'font-semibold text-label' : 'text-label-2 hover:text-label'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/cv.pdf"
            download
            className="hidden min-h-[32px] items-center rounded-full bg-accent px-3.5 text-subhead font-medium text-on-accent transition-colors hover:bg-accent/90 md:inline-flex"
          >
            Download CV
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-label hover:bg-label/[0.06] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-navigation" aria-label="Main" className="border-t border-label/10 bg-canvas md:hidden">
          <ul className="mx-auto max-w-page divide-y divide-label/10 px-5">
            {NAV_LINKS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center text-body ${
                      active ? 'font-semibold text-label' : 'text-label'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mx-auto max-w-page px-5 pb-5 pt-3">
            <a
              href="/cv.pdf"
              download
              className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-accent text-callout font-medium text-on-accent"
            >
              Download CV (PDF)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
