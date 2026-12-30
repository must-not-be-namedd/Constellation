import type { Metadata } from 'next';
import Link from 'next/link';
import { Compass } from 'lucide-react';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProjectsCatalogClient } from '@/components/portfolio/ProjectsCatalogClient';

export const metadata: Metadata = {
  title: 'Innovation Studio — 8 Engineering Case Studies',
  description:
    'Complete 8-part engineering case studies for Protocol Daily Challenge, Flipkart GRID 7.0, Cloud AQI Dashboard, CampusPlacify, Schrödinger’s Chat, PayScale AI, Protocol Web, and Portable Electronics.',
};

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian-950 text-limestone-100">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-limestone-100/10 pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-cyanGlow">
              Room 04 · Innovation Studio
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-limestone-100 sm:text-4xl">
              My Projects (8)
            </h1>
          </div>
          <Link
            href="/?room=studio"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-cyanGlow/40 bg-cyanGlow/10 px-4 py-2 font-mono text-xs font-medium text-cyanGlow transition hover:bg-cyanGlow/20"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Inspect in 3D Studio
          </Link>
        </div>

        <div className="mt-8">
          <ProjectsCatalogClient />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
