'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ExternalLink, FileText, Mail, Phone } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { ResumeDossierModal } from '@/components/portfolio/ResumeDossierModal';

interface SiteFooterProps {
  onOpenResume?: () => void;
}

export function SiteFooter({ onOpenResume }: SiteFooterProps) {
  const [localResumeOpen, setLocalResumeOpen] = useState(false);

  const handleOpenResume = () => {
    if (onOpenResume) {
      onOpenResume();
    } else {
      setLocalResumeOpen(true);
    }
  };

  return (
    <>
      <footer className="border-t border-limestone-100/10 bg-obsidian-950/90 text-limestone-300 print:hidden">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="font-display text-base font-semibold text-limestone-100">
                {PROFILE.name}
              </div>
              <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-limestone-300">
                {PROFILE.brandTagline}
              </p>
              <p className="mt-2 font-mono text-[11px] text-champagne-300">
                {PROFILE.location} · {PROFILE.coordinates}
              </p>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-champagne-400">
                Architectural Rooms
              </div>
              <ul className="mt-2.5 grid grid-cols-2 gap-y-1.5 text-xs">
                <li>
                  <Link href="/" className="hover:text-limestone-100">
                    Overview & 3D World
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-limestone-100">
                    02 · Personal Study
                  </Link>
                </li>
                <li>
                  <Link href="/experience" className="hover:text-limestone-100">
                    03 · Experience
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-limestone-100">
                    04 · Projects
                  </Link>
                </li>
                <li>
                  <Link href="/skills" className="hover:text-limestone-100">
                    05 · Skills
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-limestone-100">
                    06 · Connect Terrace
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-champagne-400">
                Verified Channels
              </div>
              <div className="mt-2.5 space-y-1.5 text-xs">
                <a
                  href={`mailto:${PROFILE.primaryEmail}`}
                  className="flex items-center gap-2 hover:text-limestone-100"
                >
                  <Mail className="h-3.5 w-3.5 text-champagne-300" aria-hidden="true" />
                  {PROFILE.primaryEmail}
                </a>
                <a
                  href={`mailto:${PROFILE.academicEmail}`}
                  className="flex items-center gap-2 hover:text-limestone-100"
                >
                  <Mail className="h-3.5 w-3.5 text-cyanGlow" aria-hidden="true" />
                  {PROFILE.academicEmail}
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-2 hover:text-limestone-100"
                >
                  <Phone className="h-3.5 w-3.5 text-champagne-300" aria-hidden="true" />
                  {PROFILE.phone}
                </a>
                <div className="flex flex-wrap items-center gap-3 pt-1.5">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-champagne-300 hover:underline"
                  >
                    LinkedIn
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-cyanGlow hover:underline"
                  >
                    GitHub
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.legacyPortfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-limestone-200 hover:underline"
                  >
                    Archive
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleOpenResume}
                    className="inline-flex items-center gap-1 text-champagne-300 hover:underline"
                  >
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    Printable Dossier
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {!onOpenResume && (
        <ResumeDossierModal
          isOpen={localResumeOpen}
          onClose={() => setLocalResumeOpen(false)}
        />
      )}
    </>
  );
}
