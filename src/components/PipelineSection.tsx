import React, { useState } from 'react';
import { Check, Expand, LineChart, Layers } from 'lucide-react';
import { ALL_SCREENSHOTS, COPY } from '../data/content';
import type { Language } from '../types';

interface PipelineSectionProps {
  lang: Language;
  onOpenImageLightbox: (index: number) => void;
}

export const PipelineSection: React.FC<PipelineSectionProps> = ({ lang, onOpenImageLightbox }) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [step3ChartView, setStep3ChartView] = useState<boolean>(false);

  const t = COPY[lang].pipeline;
  const currentStep = t.steps[activeStep];

  const activeScreenshotIndex =
    activeStep === 2 && step3ChartView && 'altScreenshotIndex' in currentStep && currentStep.altScreenshotIndex !== undefined
      ? currentStep.altScreenshotIndex
      : currentStep.screenshotIndex;

  const activeShot = ALL_SCREENSHOTS[activeScreenshotIndex];
  const isChartShot = activeShot.id === 'kline';

  return (
    <section
      id="workflow"
      className="border-t border-slate-200/80 bg-white py-20 sm:py-28 dark:border-slate-800/80 dark:bg-[#0E1420]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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

        {/* Interactive 3-Step Pipeline Selector */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {t.steps.map((step, index) => {
            const isActive = index === activeStep;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => {
                  setActiveStep(index);
                  if (index !== 2) setStep3ChartView(false);
                }}
                aria-pressed={isActive}
                className={`group flex cursor-pointer flex-col rounded-2xl border p-6 text-left transition-all duration-150 ${
                  isActive
                    ? 'border-blue-600/80 bg-[#F6F9FF] shadow-sm dark:border-blue-500/70 dark:bg-[#152036]'
                    : 'border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/70 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-slate-700 dark:hover:bg-[#141D2F]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums ${
                      isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {step.num}
                  </span>
                  {index === 1 && (
                    <div className="flex items-center gap-2 text-[11px] font-medium">
                      <span className="text-[#dc2626] dark:text-[#f87171]">{t.signalBadges.entry}</span>
                      <span className="text-slate-300 dark:text-slate-700">/</span>
                      <span className="text-[#2563eb] dark:text-[#60a5fa]">{t.signalBadges.hold}</span>
                      <span className="text-slate-300 dark:text-slate-700">/</span>
                      <span className="text-slate-500 dark:text-slate-400">{t.signalBadges.watch}</span>
                    </div>
                  )}
                </div>

                <h3 className="font-display mt-3 text-lg font-bold text-slate-950 dark:text-slate-50">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail + Retina Preview */}
        <div className="mt-8 grid items-stretch gap-8 rounded-2xl border border-slate-200/90 bg-[#F8FAFD] p-5 sm:p-8 lg:grid-cols-12 dark:border-slate-800 dark:bg-[#111827]">
          {/* Left Explanation Column */}
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>{currentStep.num}</span>
                <span aria-hidden="true">·</span>
                <span>{currentStep.title}</span>
              </div>
              <h3 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                {currentStep.subtitle}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                {currentStep.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                {currentStep.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step 03 Sub-view switcher (Backtest Table vs K-line Equity Chart) */}
            {activeStep === 2 && 'viewTabs' in currentStep && currentStep.viewTabs && (
              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <div className="inline-flex w-full rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800/90">
                  <button
                    type="button"
                    onClick={() => setStep3ChartView(false)}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      !step3ChartView
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-900 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{currentStep.viewTabs[0]}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep3ChartView(true)}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      step3ChartView
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-900 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    <LineChart className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{currentStep.viewTabs[1]}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Retina Screenshot Showcase */}
          <div className="flex flex-col lg:col-span-8">
            <button
              type="button"
              onClick={() => onOpenImageLightbox(activeScreenshotIndex)}
              className={`group relative flex-1 cursor-zoom-in overflow-hidden rounded-xl border border-slate-200/90 text-left dark:border-slate-700/80 ${
                isChartShot ? 'bg-white' : 'bg-slate-900'
              }`}
            >
              <img
                src={activeShot.src}
                alt={activeShot.title[lang]}
                referrerPolicy="no-referrer"
                className={
                  isChartShot
                    ? 'mx-auto h-full max-h-[540px] w-full object-contain p-2 pb-12 transition-transform duration-300 group-hover:scale-[1.012]'
                    : 'h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.012]'
                }
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-4 pt-10 pb-3.5 text-white opacity-95 transition-opacity group-hover:opacity-100">
                <div className="min-w-0 pr-3">
                  <div className="truncate text-xs font-semibold sm:text-sm">
                    {activeShot.title[lang]}
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
                  <Expand className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t.zoomHint}</span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
