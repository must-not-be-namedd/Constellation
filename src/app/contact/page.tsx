import type { Metadata } from 'next';
import Link from 'next/link';
import { Compass } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ContactChannelsClient } from '@/components/portfolio/ContactChannelsClient';

export const metadata: Metadata = {
  title: 'Connect Terrace — Contact & Printable Dossier',
  description:
    'Reach out to me directly via email, BMSCE academic email, phone, LinkedIn, GitHub, legacy portfolio, or my printable dossier.',
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian-950 text-limestone-100">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-limestone-100/10 pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-champagne-400">
              Room 06 · Connect Terrace
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-limestone-100 sm:text-4xl">
              Connect &amp; Engineering Dossier
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-limestone-200">
              Reach out to me directly via email, phone, GitHub, or LinkedIn — or grab my printable dossier.
            </p>
          </div>
          <Link
            href="/?room=terrace"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-champagne-400/40 bg-champagne-400/10 px-4 py-2 font-mono text-xs font-medium text-champagne-300 transition hover:bg-champagne-400/20"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Inspect in 3D Terrace
          </Link>
        </div>

        <div className="mt-8">
          <ContactChannelsClient />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
