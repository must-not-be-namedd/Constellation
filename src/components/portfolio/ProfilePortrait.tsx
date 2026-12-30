'use client';

import Image from 'next/image';
import { useState } from 'react';
import { PROFILE } from '@/data/profile';

interface ProfilePortraitProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ProfilePortrait({
  size = 'md',
  className = '',
}: ProfilePortraitProps) {
  const [hasError, setHasError] = useState(false);

  const sizeClasses = {
    sm: 'w-20 aspect-[3/4]',
    md: 'w-28 sm:w-32 aspect-[3/4]',
    lg: 'w-40 sm:w-48 aspect-[3/4]',
  }[size];

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-2xl border border-champagne-400/35 bg-obsidian-850 shadow-lg ${sizeClasses} ${className}`}
    >
      {!hasError ? (
        <Image
          src={PROFILE.avatarPath}
          alt={`Portrait of ${PROFILE.name}, Computer Science and Engineering undergraduate`}
          fill
          sizes="(max-width: 640px) 160px, 192px"
          className="object-cover object-top"
          priority={size !== 'sm'}
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-obsidian-800 font-display text-xl font-semibold tracking-tight text-champagne-300">
          KN
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-limestone-100/10"
      />
    </div>
  );
}
