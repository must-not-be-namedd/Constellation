'use client';

import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { ResumeDossierModal } from '@/components/portfolio/ResumeDossierModal';

export function ContactChannelsClient() {
  const [copied, setCopied] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Direct Channels */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-limestone-100/15 bg-obsidian-900/90 p-5 sm:p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-champagne-400">
              Direct Verified Communication
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-limestone-200">
              Every email, phone link, and profile below connects directly without
              third-party forms or intermediary proxies.
            </p>

            <div className="mt-5 space-y-3">
              {/* Primary Email */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-limestone-100/15 bg-obsidian-850/90 p-4">
                <a
                  href={`mailto:${PROFILE.primaryEmail}`}
                  className="flex min-w-0 items-center gap-3 text-limestone-100 hover:text-champagne-300"
                >
                  <Mail className="h-5 w-5 shrink-0 text-champagne-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-limestone-300">
                      Primary Email
                    </div>
                    <div className="truncate text-sm font-semibold">
                      {PROFILE.primaryEmail}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('primary', PROFILE.primaryEmail)}
                  aria-label="Copy primary email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-limestone-100/15 bg-obsidian-900 px-3 py-1.5 font-mono text-xs text-limestone-200 hover:border-champagne-400/50"
                >
                  {copied === 'primary' ? (
                    <Check className="h-3.5 w-3.5 text-cyanGlow" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied === 'primary' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Academic Email */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-limestone-100/15 bg-obsidian-850/90 p-4">
                <a
                  href={`mailto:${PROFILE.academicEmail}`}
                  className="flex min-w-0 items-center gap-3 text-limestone-100 hover:text-cyanGlow"
                >
                  <Mail className="h-5 w-5 shrink-0 text-cyanGlow" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-limestone-300">
                      Academic Email (B.M.S. College of Engineering)
                    </div>
                    <div className="truncate text-sm font-semibold">
                      {PROFILE.academicEmail}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('academic', PROFILE.academicEmail)}
                  aria-label="Copy academic email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-limestone-100/15 bg-obsidian-900 px-3 py-1.5 font-mono text-xs text-limestone-200 hover:border-champagne-400/50"
                >
                  {copied === 'academic' ? (
                    <Check className="h-3.5 w-3.5 text-cyanGlow" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied === 'academic' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Phone */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-limestone-100/15 bg-obsidian-850/90 p-4">
                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="flex min-w-0 items-center gap-3 text-limestone-100 hover:text-champagne-300"
                >
                  <Phone className="h-5 w-5 shrink-0 text-champagne-400" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-limestone-300">
                      Phone
                    </div>
                    <div className="text-sm font-semibold">{PROFILE.phone}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-limestone-100/15 bg-obsidian-900 px-3 py-1.5 font-mono text-xs text-limestone-200 hover:border-champagne-400/50"
                >
                  {copied === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-cyanGlow" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Socials & Resume Dossier */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-limestone-100/15 bg-obsidian-900/90 p-5 sm:p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-champagne-400">
              Verified Profiles & Archive
            </h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-limestone-100/15 bg-obsidian-850 px-4 py-3 text-limestone-100 transition hover:border-champagne-400/50"
              >
                <div>
                  <div className="font-semibold">LinkedIn</div>
                  <div className="font-mono text-xs text-limestone-300">
                    {PROFILE.linkedinHandle}
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-champagne-300" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-limestone-100/15 bg-obsidian-850 px-4 py-3 text-limestone-100 transition hover:border-cyanGlow/50"
              >
                <div>
                  <div className="font-semibold">GitHub</div>
                  <div className="font-mono text-xs text-limestone-300">
                    {PROFILE.githubHandle}
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-cyanGlow" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.legacyPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-limestone-100/15 bg-obsidian-850 px-4 py-3 text-limestone-100 transition hover:border-limestone-100/35"
              >
                <div>
                  <div className="font-semibold">Original Portfolio Archive</div>
                  <div className="font-mono text-xs text-limestone-300">
                    must-not-be-namedd.github.io/My_Portfolio
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-limestone-300" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-limestone-300">
              <MapPin className="h-4 w-4 text-champagne-400" aria-hidden="true" />
              <span>
                {PROFILE.location} ({PROFILE.coordinates})
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-champagne-400/30 bg-obsidian-900/90 p-5 sm:p-6">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-champagne-400 px-5 py-2.5 text-xs font-semibold text-obsidian-950 transition hover:bg-champagne-300"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Open Printable Dossier
            </button>
          </div>
        </div>
      </div>

      <ResumeDossierModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </>
  );
}
