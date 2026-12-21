import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

// The system font carries all text. Mono is reserved for measured values:
// length scales, DOIs, simulation parameters, dates.
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F5F7' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Obed Nyavor | Advanced Polymer Networks & Multiscale Mechanics',
  description:
    'Research portfolio of Obed Nyavor, Ph.D. candidate in Mechanical Engineering at LSU, specializing in dynamic polymer networks (vitrimers), multiscale computational modeling (DFT/MD), and advanced additive manufacturing.',
  keywords: [
    'Obed Nyavor',
    'Vitrimers',
    'Dynamic Polymer Networks',
    'DFT',
    'Molecular Dynamics',
    'LAMMPS',
    'ORCA',
    'Additive Manufacturing',
    'Shape Memory Polymers',
    'Lunar Regolith',
  ],
  authors: [{ name: 'Obed Nyavor' }],
  openGraph: {
    title: 'Obed Nyavor | Materials Scientist & Mechanical Engineer',
    description:
      'Pioneering sustainable vitrimers, high-performance thermoset recycling, and high-fidelity DFT/MD simulations.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${jetbrainsMono.variable} font-sans text-body antialiased bg-canvas text-label min-h-screen flex flex-col`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 z-50 rounded-full bg-accent px-4 py-2 text-subhead font-medium text-on-accent"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
