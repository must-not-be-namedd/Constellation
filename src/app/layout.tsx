import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: "Khushi's Digital World — Khushi Nataraj",
    template: "%s | Khushi's Digital World",
  },
  description:
    'A space built through ideas, engineering and innovation. Interactive 3D architectural portfolio of Khushi Nataraj — Cloud & DevOps, global Top-4 AI research, and low-latency full-stack systems.',
  keywords: [
    'Khushi Nataraj',
    'Software Engineer',
    'Cloud & DevOps',
    'AI/ML Research',
    'Speaker Diarization',
    'Full-Stack Engineering',
    'Python',
    'FastAPI',
    'Angular',
    'TypeScript',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'Kubernetes',
  ],
  authors: [{ name: 'Khushi Nataraj' }],
  openGraph: {
    title: "Khushi's Digital World — Khushi Nataraj",
    description:
      'A space built through ideas, engineering and innovation. Cloud & DevOps, global Top-4 AI research, and low-latency full-stack systems.',
    type: 'website',
    locale: 'en_IN',
  },
};

export const viewport: Viewport = {
  themeColor: '#06080d',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-obsidian-950 font-sans text-limestone-100 antialiased selection:bg-champagne-400/30 selection:text-limestone-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-champagne-400 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-obsidian-950"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
