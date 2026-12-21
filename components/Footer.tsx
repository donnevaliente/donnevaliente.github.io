import React from 'react';
import Link from 'next/link';

const LINKS = [
  {
    heading: 'Work',
    items: [
      { label: 'Research', href: '/research' },
      { label: 'Publications & patents', href: '/publications' },
      { label: 'Arsenal', href: '/arsenal' },
      { label: 'A2MD venture', href: '/about#a2md' },
    ],
  },
  {
    heading: 'Profiles',
    items: [
      { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=GuBTPAYAAAAJ' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/obed-t-nyavor/' },
      { label: 'ORCID', href: 'https://orcid.org/0009-0009-6711-3281' },
      { label: 'GitHub', href: 'https://github.com/donnevaliente' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-28 border-t border-label/10 text-footnote text-label-2">
      <div className="mx-auto grid w-full max-w-page grid-cols-2 gap-x-8 gap-y-10 px-5 py-12 sm:px-8 md:grid-cols-4">
        <div className="col-span-2 space-y-3">
          <p className="text-callout font-semibold text-label">Obed Tawiah Nyavor</p>
          <p className="max-w-sm">
            Mechanical Engineering, Louisiana State University. Founder, A2MD. Supported by NSF OIA-2418415 and
            OIA-1946231.
          </p>
          <p>
            <Link href="/contact" className="text-accent hover:underline underline-offset-4">
              Get in touch <span aria-hidden="true">›</span>
            </Link>
          </p>
        </div>

        {LINKS.map((group) => (
          <div key={group.heading}>
            <h2 className="mb-3 font-semibold text-label">{group.heading}</h2>
            <ul className="space-y-2.5">
              {group.items.map((item) => {
                const external = item.href.startsWith('http');
                return (
                  <li key={item.href}>
                    {external ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-label">
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className="hover:text-label">
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-3 border-t border-label/10 px-5 py-5 sm:px-8">
        <p>&copy; {new Date().getFullYear()} Obed Tawiah Nyavor</p>
        <Link href="/admin" className="hover:text-label">
          Researcher sign in
        </Link>
      </div>
    </footer>
  );
}
