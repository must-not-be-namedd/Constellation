import type { Metadata } from 'next';
import Link from 'next/link';
import { Compass } from 'lucide-react';
import { PIPELINE_STAGES, PROFILE } from '@/data';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { PipelineExplorer } from '@/components/portfolio/PipelineExplorer';

export const metadata: Metadata = {
  title: 'Skills — 7-Stage Technical Timeline',
  description:
    'The technologies and skills I work with across Languages & CS Core, Full-Stack Development, Databases & Data, AI & Generative AI, AI-Assisted Dev, System Design, and Cloud & DevOps.',
};

export default function SkillsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian-950 text-limestone-100">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-limestone-100/10 pb-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-cyanGlow">
              Room 05 · Skills
            </div>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-limestone-100 sm:text-4xl">
              My Skills
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-limestone-200">
              Here is a 7-stage timeline of the languages, frameworks, data tools, AI systems,
              and cloud technologies I work with.
            </p>
          </div>
          <Link
            href="/?room=lab"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-cyanGlow/40 bg-cyanGlow/10 px-4 py-2 font-mono text-xs font-medium text-cyanGlow transition hover:bg-cyanGlow/20"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Inspect in 3D Room
          </Link>
        </div>

        {/* Core Stack */}
        <section className="mt-8 rounded-2xl border border-champagne-400/25 bg-obsidian-900/85 p-5">
          <h2 className="font-mono text-xs uppercase tracking-wider text-champagne-400">
            My Core Stack
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {PROFILE.preferredTechnologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-champagne-400/35 bg-obsidian-850 px-3 py-1 font-mono text-xs font-medium text-champagne-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Interactive 7-Stage Skills Timeline */}
        <section className="mt-8">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-wider text-cyanGlow">
            7-Stage Skills Timeline
          </h2>
          <PipelineExplorer />
        </section>

        {/* Full Resume Skill Timeline List */}
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-champagne-400">
            All 7 Skill Sets
          </h2>
          <div className="relative mt-5 space-y-4 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-limestone-100/15 sm:before:left-[19px]">
            {PIPELINE_STAGES.map((stage) => (
              <article
                key={stage.id}
                className="relative flex gap-4 sm:gap-5"
              >
                <div
                  className="relative z-10 mt-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-limestone-100/20 bg-obsidian-900 font-mono text-[11px] font-semibold sm:h-10 sm:w-10"
                  style={{
                    color: stage.accentHex,
                    boxShadow: `0 0 14px ${stage.accentHex}28`,
                  }}
                >
                  0{stage.stepNumber}
                </div>

                <div className="min-w-0 flex-1 rounded-2xl border border-limestone-100/15 bg-obsidian-900/85 p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-limestone-100">
                      {stage.title}
                    </h3>
                    <span className="font-mono text-[11px] text-limestone-300">
                      {stage.experienceAnchor}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {stage.tools.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-limestone-100/15 bg-obsidian-850 px-2.5 py-1 font-mono text-xs text-limestone-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
