import { Suspense } from 'react';
import { DigitalWorldShell } from '@/components/world/DigitalWorldShell';

function WorldLoadingShell() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian-950 px-6 text-center text-limestone-100">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-champagne-400/25 border-t-champagne-400" />
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-champagne-300">
        Loading Khushi&apos;s Digital World…
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<WorldLoadingShell />}>
      <DigitalWorldShell />
    </Suspense>
  );
}
