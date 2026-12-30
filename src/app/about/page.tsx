import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Compass, ExternalLink, GraduationCap } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
} from '@/data';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ProfilePortrait } from '@/components/portfolio/ProfilePortrait';

export const metadata: Metadata = {
  title: 'Personal Study — About, Education & Certifications',
  description:
    'Computer Science & Engineering at B.M.S. College of Engineering (CGPA 9.65/10), 4 Licenses & Certifications, Honours & Achievements, and off-duty curations.',
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian-950 text-limestone-100">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        {/* Room Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-limestone-100/10 pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-champagne-400">
              Room 02 · Personal Study
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-limestone-100 sm:text-4xl">
              About, Education &amp; Credentials
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-limestone-200">
              {PROFILE.brandTagline}
            </p>
          </div>
          <Link
            href="/?room=study"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-champagne-400/40 bg-champagne-400/10 px-4 py-2 font-mono text-xs font-medium text-champagne-300 transition hover:bg-champagne-400/20"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Inspect in 3D Study
          </Link>
        </div>

        {/* Bio & Portrait */}
        <section className="mt-8 grid items-start gap-8 rounded-3xl border border-limestone-100/15 bg-obsidian-900/85 p-6 sm:p-8 lg:grid-cols-[auto_1fr]">
          <ProfilePortrait size="lg" className="mx-auto lg:mx-0" />
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-limestone-100">
                {PROFILE.name}
              </h2>
              <p className="mt-1 font-mono text-xs text-champagne-300">
                {PROFILE.title} · {PROFILE.location}
              </p>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-limestone-200">
              {PROFILE.extendedBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {PROFILE.preferredTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-champagne-400/30 bg-obsidian-850 px-2.5 py-1 font-mono text-xs text-champagne-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mt-10">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-champagne-400">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            Academic Lectern
          </div>
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="mt-3 rounded-2xl border border-champagne-400/25 bg-obsidian-900/85 p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-display text-xl font-semibold text-limestone-100">
                    {edu.institution}
                  </h2>
                  <p className="mt-0.5 text-sm text-limestone-200">
                    {edu.degree} · {edu.location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-champagne-400/40 bg-champagne-400/15 px-3 py-1 font-mono text-xs font-semibold text-champagne-300">
                    CGPA {edu.cgpa}
                  </span>
                  <span className="font-mono text-xs text-limestone-300">
                    {edu.period}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 text-sm text-limestone-200">
                {edu.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {edu.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-lg border border-limestone-100/10 bg-obsidian-850 px-2.5 py-1 font-mono text-xs text-limestone-200"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Licenses & Certifications */}
        <section className="mt-10">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-champagne-400">
            <Award className="h-4 w-4" aria-hidden="true" />
            Licenses &amp; Certifications (4 Verified Entries)
          </div>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-limestone-100/15 bg-obsidian-900/85 p-5"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-cyanGlow">
                    {cert.issuer}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-limestone-100">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-champagne-300">
                    {cert.validityLabel}
                  </p>
                </div>

                <div className="mt-4 border-t border-limestone-100/10 pt-3">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-cyanGlow hover:underline"
                    >
                      Verify Credential
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-limestone-300">
                      {cert.placeholderNote}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Honours & Achievements */}
        <section className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-wider text-champagne-400">
            Honours, Competitions &amp; Leadership
          </h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.id}
                className="rounded-2xl border border-limestone-100/15 bg-obsidian-900/85 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-cyanGlow">
                    {ach.metricBadge}
                  </span>
                  <span className="font-mono text-[11px] text-limestone-300">
                    {ach.period}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-semibold text-limestone-100">
                  {ach.title}
                </h3>
                <p className="mt-1.5 text-sm text-limestone-200">{ach.summary}</p>
                <ul className="mt-2.5 space-y-1 text-xs text-limestone-300">
                  {ach.details.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-champagne-400" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Off-Duty Curations */}
        <section className="mt-10">
          <h2 className="font-mono text-xs uppercase tracking-wider text-champagne-400">
            Off-Duty Curations (6)
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.interests.map((interest) => (
              <div
                key={interest.name}
                className="rounded-2xl border border-limestone-100/10 bg-obsidian-900/75 p-4"
              >
                <h3 className="font-display text-base font-semibold text-limestone-100">
                  {interest.name}
                </h3>
                <p className="mt-1 text-xs text-limestone-300">{interest.note}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
