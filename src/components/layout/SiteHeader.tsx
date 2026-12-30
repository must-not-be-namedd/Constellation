'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FileText, Menu, Sparkles, X } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { ResumeDossierModal } from '@/components/portfolio/ResumeDossierModal';

interface SiteHeaderProps {
  onOpenResume?: () => void;
  onActivateConstellation?: () => void;
}

const NAV_LINKS = [
  { href: '/', label: 'Overview' },
  { href: '/about', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader({
  onOpenResume,
  onActivateConstellation,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localResumeOpen, setLocalResumeOpen] = useState(false);

  const handleResumeClick = () => {
    setMobileMenuOpen(false);
    if (onOpenResume) {
      onOpenResume();
    } else {
      setLocalResumeOpen(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full max-w-[100vw] border-b border-limestone-100/10 bg-obsidian-900/85 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:px-5 lg:px-6">
          {/* Brand */}
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-champagne-400/45 bg-obsidian-850 font-display text-xs font-bold tracking-tight text-champagne-300">
              KN
            </span>
            <span className="truncate font-display text-sm font-semibold tracking-tight text-limestone-100 sm:text-base">
              {PROFILE.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary site navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                    isActive
                      ? 'bg-obsidian-800 text-champagne-300 ring-1 ring-champagne-400/35'
                      : 'text-limestone-200 hover:bg-obsidian-850 hover:text-limestone-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action Pills */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {onActivateConstellation ? (
              <button
                type="button"
                onClick={onActivateConstellation}
                aria-label="Open 3D Knowledge Constellation"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-lavenderGlow/40 bg-lavenderGlow/10 px-2.5 py-1.5 font-mono text-[11px] font-medium text-lavenderGlow transition hover:bg-lavenderGlow/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Constellation</span>
              </button>
            ) : (
              <Link
                href="/?mode=constellation"
                aria-label="Open 3D Knowledge Constellation"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-lavenderGlow/40 bg-lavenderGlow/10 px-2.5 py-1.5 font-mono text-[11px] font-medium text-lavenderGlow transition hover:bg-lavenderGlow/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Constellation</span>
              </Link>
            )}

            <button
              type="button"
              onClick={handleResumeClick}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-champagne-400 px-2.5 py-1.5 text-xs font-semibold text-obsidian-950 transition hover:bg-champagne-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300 sm:px-3"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dossier</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-limestone-100/15 bg-obsidian-850 text-limestone-100 transition hover:border-champagne-400/45 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-limestone-100/10 bg-obsidian-950/95 px-4 py-3 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl border px-3 text-sm font-medium transition ${
                      isActive
                        ? 'border-champagne-400/50 bg-obsidian-800 text-champagne-300'
                        : 'border-limestone-100/10 bg-obsidian-900 text-limestone-200 hover:border-limestone-100/25'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {!onOpenResume && (
        <ResumeDossierModal
          isOpen={localResumeOpen}
          onClose={() => setLocalResumeOpen(false)}
        />
      )}
    </>
  );
}
