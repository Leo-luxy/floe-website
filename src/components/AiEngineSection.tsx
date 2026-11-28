import React, { useState } from 'react';
import { ArrowDown, Cloud, Cpu, Expand, GitFork, ShieldAlert } from 'lucide-react';
import { ALL_SCREENSHOTS, COPY, DIMENSIONS_DATA } from '../data/content';
import type { Language } from '../types';

interface AiEngineSectionProps {
  lang: Language;
  onOpenImageLightbox: (index: number) => void;
}

export const AiEngineSection: React.FC<AiEngineSectionProps> = ({ lang, onOpenImageLightbox }) => {
  const [selectedDimId, setSelectedDimId] = useState<string>(DIMENSIONS_DATA[0].id);
  const t = COPY[lang].aiEngine;
  const aiShot = ALL_SCREENSHOTS[4];

  const selectedDim = DIMENSIONS_DATA.find((d) => d.id === selectedDimId) || DIMENSIONS_DATA[0];

  return (
    <section
      id="ai-engine"
      className="border-t border-slate-200/80 bg-[#F6F8FB] py-20 sm:py-28 dark:border-slate-800/80 dark:bg-[#0B0F17]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
            {t.kicker}
          </p>
          <h2 className="font-display text-balance mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50">
            {t.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {t.subheading}
          </p>
        </div>

        {/* Two-Column Quantitative Matrix + Two-Layer Flow */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: 5D Weighted Assessment Visualization */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 lg:col-span-6 dark:border-slate-800 dark:bg-[#111827]">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-slate-50">
                  {t.matrixTitle}
                </h3>
                <span className="font-mono text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                  {t.matrixTotal}
                </span>
              </div>

              {/* Stacked Proportional Bar */}
              <div
                className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                role="img"
                aria-label="5-dimensional weight distribution: 40%, 25%, 15%, 10%, 10%"
              >
                {DIMENSIONS_DATA.map((dim) => (
                  <button
                    key={dim.id}
                    type="button"
                    onClick={() => setSelectedDimId(dim.id)}
                    style={{ width: `${dim.weight}%` }}
                    title={`${dim.label[lang]} ${dim.weight}%`}
                    className={`h-full cursor-pointer transition-opacity ${dim.colorClass} ${
                      selectedDimId === dim.id ? 'opacity-100' : 'opacity-70 hover:opacity-95'
                    }`}
                  />
                ))}
              </div>

              {/* Interactive Dimension Breakdown Rows */}
              <div className="mt-6 space-y-2.5">
                {DIMENSIONS_DATA.map((dim) => {
                  const active = dim.id === selectedDimId;
                  return (
                    <button
                      key={dim.id}
                      type="button"
                      onClick={() => setSelectedDimId(dim.id)}
                      aria-pressed={active}
                      className={`w-full cursor-pointer rounded-xl border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-blue-500/60 bg-blue-50/50 dark:border-blue-500/50 dark:bg-blue-950/25'
                          : 'border-slate-200/80 bg-transparent hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {dim.label[lang]}
                        </span>
                        <span className={`font-mono text-sm font-bold tabular-nums ${dim.textClass}`}>
                          {dim.weight}%
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full ${dim.colorClass}`}
                          style={{ width: `${dim.weight * 2.1}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Dimension Thesis Box */}
            <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {selectedDim.label[lang]} · {selectedDim.weight}%
                </span>
                <span>{t.matrixHint}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedDim.question[lang]}
              </p>
            </div>
          </div>

          {/* Right: 2-Layer Conflict Reasoning + Dual Engine */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-6">
            <div className="flex-1 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111827]">
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-slate-50">
                {t.layersTitle}
              </h3>

              {/* Layer 1 */}
              <div className="mt-5 rounded-xl border border-slate-200/90 bg-[#F8FAFD] p-4 sm:p-5 dark:border-slate-800 dark:bg-[#151D2C]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#dc2626] dark:text-[#f87171]">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  <span>{t.layer1.tag}</span>
                </div>
                <div className="font-display mt-1.5 text-base font-bold text-slate-950 dark:text-slate-50">
                  {t.layer1.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.layer1.body}
                </p>
              </div>

              {/* Context Injection Bridge */}
              <div className="my-3 flex items-center justify-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <ArrowDown className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>{t.bridgeNote}</span>
              </div>

              {/* Layer 2 */}
              <div className="rounded-xl border border-slate-200/90 bg-[#F8FAFD] p-4 sm:p-5 dark:border-slate-800 dark:bg-[#151D2C]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#2563eb] dark:text-[#60a5fa]">
                  <GitFork className="h-4 w-4 shrink-0" />
                  <span>{t.layer2.tag}</span>
                </div>
                <div className="font-display mt-1.5 text-base font-bold text-slate-950 dark:text-slate-50">
                  {t.layer2.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.layer2.body}
                </p>
              </div>
            </div>

            {/* Dual LLM Engine Strip */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.enginesTitle}
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-slate-50">
                    <Cloud className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span>{t.cloudEngine.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {t.cloudEngine.desc}
                  </p>
                </div>
                <div className="border-t border-slate-200/80 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-slate-50">
                    <Cpu className="h-4 w-4 text-[#15803d] dark:text-[#4ade80]" />
                    <span>{t.localEngine.title}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {t.localEngine.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Retina Showcase for 04_ai_research_hub.webp */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => onOpenImageLightbox(4)}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950 text-left dark:border-slate-800"
          >
            <img
              src={aiShot.src}
              alt={aiShot.title[lang]}
              referrerPolicy="no-referrer"
              className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.008]"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-5 pt-12 pb-4 text-white">
              <div>
                <div className="text-sm font-semibold">{aiShot.title[lang]}</div>
                <div className="mt-0.5 text-xs text-slate-300">{t.screenshotCaption}</div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm">
                <Expand className="h-3.5 w-3.5" />
                2x Retina
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
