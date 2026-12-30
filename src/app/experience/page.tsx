import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase, Compass } from 'lucide-react';
import { EXPERIENCES } from '@/data/experience';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

export const metadata: Metadata = {
  title: 'Experience Gallery — Internships, Open Source & Leadership',
  description:
    'Fidelity Investments SWE Intern, Samsung R&D Institute India AI/ML Intern (4th Globally DISPLACE 2026), Meshery & AOSSIE (PictoPy), and Protocol Club Technical Head.',
};

export default function ExperiencePage() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian-950 text-limestone-100">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-limestone-100/10 pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-champagne-400">
              Room 03 · Experience Gallery
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-limestone-100 sm:text-4xl">
              Experience, Open Source &amp; Leadership
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-limestone-200">
              I have built across enterprise full-stack delivery, Top-4 global speech diarization
              research, open-source engineering, and campus technical leadership.
            </p>
          </div>
          <Link
            href="/?room=experience"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-champagne-400/40 bg-champagne-400/10 px-4 py-2 font-mono text-xs font-medium text-champagne-300 transition hover:bg-champagne-400/20"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Inspect in 3D Gallery
          </Link>
        </div>

        <div className="mt-8 space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <article
              key={exp.id}
              id={exp.id}
              className="rounded-3xl border border-limestone-100/15 bg-obsidian-900/85 p-6 shadow-lg sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-champagne-400">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pedestal 0{idx + 1} · {exp.badge}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-2xl font-semibold text-limestone-100">
                    {exp.company}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-champagne-300">
                    {exp.role}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <div className="font-mono text-xs text-cyanGlow">{exp.period}</div>
                  <div className="mt-0.5 text-xs text-limestone-300">{exp.location}</div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-limestone-200">
                {exp.summary}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {exp.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-limestone-100/10 bg-obsidian-850/80 p-3"
                  >
                    <div className="font-mono text-[11px] uppercase text-limestone-300">
                      {m.label}
                    </div>
                    <div className="mt-0.5 font-display text-sm font-semibold text-limestone-100">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <ul className="mt-5 space-y-2 text-sm text-limestone-200">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-limestone-100/10 pt-4">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-limestone-100/15 bg-obsidian-850 px-2.5 py-1 font-mono text-xs text-limestone-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
