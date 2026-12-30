'use client';

import { useEffect } from 'react';
import {
  Award,
  ExternalLink,
  FileText,
  GraduationCap,
  Printer,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_DOMAINS,
} from '@/data';

interface ResumeDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeDossierModal({
  isOpen,
  onClose,
}: ResumeDossierModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/80 p-3 backdrop-blur-md sm:p-6 print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-dossier-title"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-champagne-400/35 bg-obsidian-900 text-limestone-100 shadow-2xl print:max-h-none print:rounded-none print:border-none print:bg-white print:text-black print:shadow-none">
        {/* Top Action Bar (hidden in print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-limestone-100/10 bg-obsidian-950/70 px-4 py-3 sm:px-6 print:hidden">
          <div className="flex items-center gap-2.5">
            <FileText className="h-4 w-4 text-champagne-400" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-wider text-champagne-300">
              Engineering Dossier · Verified Archive
            </span>
          </div>
          <div className="flex items-center gap-2">
            {PROFILE.resume.pdfPath && (
              <a
                href={PROFILE.resume.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyanGlow/40 bg-cyanGlow/10 px-3 py-1.5 text-xs font-medium text-cyanGlow transition hover:bg-cyanGlow/20"
              >
                Open PDF
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-champagne-400 px-3.5 py-1.5 text-xs font-semibold text-obsidian-950 transition hover:bg-champagne-300"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save as PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close engineering dossier"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-limestone-100/15 bg-obsidian-850 text-limestone-200 transition hover:border-champagne-400/40 hover:text-limestone-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Content */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 print:overflow-visible print:p-0">
          {/* Header */}
          <header className="border-b border-limestone-100/15 pb-4 print:border-neutral-300">
            <h2
              id="resume-dossier-title"
              className="font-display text-2xl font-bold tracking-tight text-limestone-100 print:text-black"
            >
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-sm text-champagne-300 print:text-neutral-700">
              {PROFILE.title} · {PROFILE.location}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-limestone-300 print:text-neutral-700">
              <a href={`mailto:${PROFILE.primaryEmail}`} className="underline-offset-2 hover:underline">
                {PROFILE.primaryEmail}
              </a>
              <a href={`mailto:${PROFILE.academicEmail}`} className="underline-offset-2 hover:underline">
                {PROFILE.academicEmail}
              </a>
              <a href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}>{PROFILE.phone}</a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                linkedin.com{PROFILE.linkedinHandle}
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                github.com{PROFILE.githubHandle}
              </a>
            </div>
          </header>

          {/* Summary & Education */}
          <section className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-champagne-400 print:text-neutral-900">
                Engineering Summary
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-limestone-200 print:text-neutral-800">
                {PROFILE.shortBio}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {PROFILE.preferredTechnologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-limestone-100/15 bg-obsidian-850 px-2 py-0.5 font-mono text-[11px] text-limestone-200 print:border-neutral-300 print:bg-neutral-100 print:text-black"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-champagne-400 print:text-neutral-900">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Education
              </h3>
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="mt-2 text-sm">
                  <div className="font-semibold text-limestone-100 print:text-black">
                    {edu.institution}
                  </div>
                  <div className="text-limestone-200 print:text-neutral-800">
                    {edu.degree} ({edu.period})
                  </div>
                  <div className="mt-1 font-mono text-xs text-champagne-300 print:text-neutral-700">
                    CGPA: {edu.cgpa}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="mt-6">
            <h3 className="border-b border-limestone-100/10 pb-1.5 font-mono text-xs uppercase tracking-wider text-champagne-400 print:border-neutral-300 print:text-neutral-900">
              Experience & Technical Leadership
            </h3>
            <div className="mt-3 space-y-3.5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-semibold text-limestone-100 print:text-black">
                        {exp.company}
                      </span>{' '}
                      <span className="text-limestone-300 print:text-neutral-700">
                        — {exp.role}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-champagne-300 print:text-neutral-700">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-relaxed text-limestone-300 print:text-neutral-800">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-6">
            <h3 className="border-b border-limestone-100/10 pb-1.5 font-mono text-xs uppercase tracking-wider text-champagne-400 print:border-neutral-300 print:text-neutral-900">
              Engineered Projects (All 8 Systems)
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-lg border border-limestone-100/10 bg-obsidian-850/60 p-3 text-xs print:border-neutral-300 print:bg-white"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-limestone-100 print:text-black">
                      {proj.shortTitle}
                    </span>
                    <span className="font-mono text-[11px] text-champagne-300 print:text-neutral-700">
                      {proj.period}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-cyanGlow print:text-neutral-700">
                    {proj.metricBadge}
                  </div>
                  <p className="mt-1 text-limestone-300 print:text-neutral-800">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications & Honours */}
          <section className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-1.5 border-b border-limestone-100/10 pb-1.5 font-mono text-xs uppercase tracking-wider text-champagne-400 print:border-neutral-300 print:text-neutral-900">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Licenses & Certifications
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="text-limestone-200 print:text-neutral-800">
                    <span className="font-semibold text-limestone-100 print:text-black">
                      {cert.title}
                    </span>{' '}
                    · {cert.issuer}
                    <div className="font-mono text-[11px] text-limestone-300 print:text-neutral-600">
                      {cert.validityLabel}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="border-b border-limestone-100/10 pb-1.5 font-mono text-xs uppercase tracking-wider text-champagne-400 print:border-neutral-300 print:text-neutral-900">
                Honours & Skill Domains
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-limestone-300 print:text-neutral-800">
                {ACHIEVEMENTS.map((ach) => (
                  <li key={ach.id}>
                    <strong className="text-limestone-100 print:text-black">{ach.title}:</strong>{' '}
                    {ach.metricBadge}
                  </li>
                ))}
              </ul>
              <div className="mt-3 text-xs text-limestone-300 print:text-neutral-800">
                <strong className="text-limestone-100 print:text-black">Core Domains:</strong>{' '}
                {SKILL_DOMAINS.map((d) => d.shortTitle).join(' · ')}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
