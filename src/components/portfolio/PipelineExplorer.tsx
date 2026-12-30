'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PIPELINE_STAGES } from '@/data/skills';
import type { PipelineStageId } from '@/types/portfolio';

interface PipelineExplorerProps {
  selectedStageId?: PipelineStageId | null;
  onSelectStage?: (stageId: PipelineStageId) => void;
  compact?: boolean;
}

/**
 * 7-Stage Skills Timeline inspired by a pipeline flow theme.
 * Displays my resume skill categories concisely without verbose walls of text.
 */
export function PipelineExplorer({
  selectedStageId,
  onSelectStage,
  compact = false,
}: PipelineExplorerProps) {
  const [internalStageId, setInternalStageId] = useState<PipelineStageId>('languages-cs-core');
  const activeId = selectedStageId ?? internalStageId;
  const activeStage =
    PIPELINE_STAGES.find((stage) => stage.id === activeId) ?? PIPELINE_STAGES[0];

  const handleSelect = (id: PipelineStageId) => {
    setInternalStageId(id);
    onSelectStage?.(id);
  };

  return (
    <div className="space-y-4">
      {/* Connected 7-Stage Skills Timeline Rail */}
      <div className="relative">
        {!compact && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-[26px] hidden h-px bg-gradient-to-r from-champagne-400/20 via-cyanGlow/45 to-lavenderGlow/35 lg:block"
          />
        )}

        <div
          className={`relative grid gap-2 ${
            compact ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-7'
          }`}
          role="tablist"
          aria-label="7-stage skills timeline"
        >
          {PIPELINE_STAGES.map((stage, index) => {
            const isSelected = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelect(stage.id)}
                className={`group relative flex min-h-[72px] flex-col justify-between rounded-xl border p-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                  isSelected
                    ? 'border-cyanGlow/75 bg-obsidian-800 shadow-[0_0_20px_rgba(92,225,230,0.16)]'
                    : 'border-limestone-100/15 bg-obsidian-850/85 hover:border-champagne-400/45 hover:bg-obsidian-800/80'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: isSelected ? stage.accentHex : 'rgba(245,240,230,0.28)',
                        boxShadow: isSelected ? `0 0 10px ${stage.accentHex}` : 'none',
                      }}
                    />
                    <span
                      className={`font-mono text-[10px] font-semibold tracking-wider ${
                        isSelected ? 'text-cyanGlow' : 'text-champagne-300'
                      }`}
                    >
                      0{stage.stepNumber}
                    </span>
                  </span>
                  {index < PIPELINE_STAGES.length - 1 && (
                    <ArrowRight
                      className="hidden h-3 w-3 text-limestone-300/45 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="mt-2 font-display text-xs font-semibold leading-snug text-limestone-100">
                  {stage.shortLabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Concise Selected Timeline Node Panel */}
      <div
        role="tabpanel"
        aria-label={`${activeStage.title} skills`}
        className="rounded-2xl border border-limestone-100/15 bg-obsidian-850/90 p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div
              className="font-mono text-[11px] uppercase tracking-wider"
              style={{ color: activeStage.accentHex }}
            >
              Stage 0{activeStage.stepNumber} of 07
            </div>
            <h3 className="mt-0.5 font-display text-lg font-semibold text-limestone-100">
              {activeStage.title}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-champagne-400/30 bg-champagne-400/10 px-2.5 py-1 font-mono text-[11px] text-champagne-300">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {activeStage.experienceAnchor}
          </span>
        </div>

        {activeStage.summary && (
          <p className="mt-2 text-sm leading-relaxed text-limestone-200">
            {activeStage.summary}
          </p>
        )}

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {activeStage.tools.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-limestone-100/15 bg-obsidian-900/90 px-2.5 py-1 font-mono text-xs text-limestone-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
