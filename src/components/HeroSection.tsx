import React from 'react';
import { ArrowDownToLine, Github } from 'lucide-react';
import { COPY, REPO_URL } from '../data/content';
import { formatBytesToMB } from '../hooks/useGitHubRelease';
import type { Language, PenguinMood, ReleaseAssetInfo, VideoQuality, VisitorOS } from '../types';
import { HeroVideoPlayer } from './HeroVideoPlayer';

interface HeroSectionProps {
  lang: Language;
  mood: PenguinMood;
  visitorOS: VisitorOS;
  version: string;
  matchedAsset: ReleaseAssetInfo;
  videoQuality: VideoQuality;
  onToggleVideoQuality: () => void;
  onToggleMood: () => void;
  onOpenVideoLightbox: () => void;
}

const OS_DOWNLOAD_LABEL: Record<VisitorOS, Record<Language, string>> = {
  'macos-arm64': {
    zh: 'macOS (Apple Silicon)',
    en: 'macOS (Apple Silicon)',
  },
  'macos-x64': {
    zh: 'macOS (Intel)',
    en: 'macOS (Intel)',
  },
  windows: {
    zh: 'Windows (x64)',
    en: 'Windows (x64)',
  },
  linux: {
    zh: 'Linux (AppImage)',
    en: 'Linux (AppImage)',
  },
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  mood,
  visitorOS,
  version,
  matchedAsset,
  videoQuality,
  onToggleVideoQuality,
  onToggleMood,
  onOpenVideoLightbox,
}) => {
  const t = COPY[lang].hero;
  const osLabel = OS_DOWNLOAD_LABEL[visitorOS][lang];
  const assetSize = formatBytesToMB(matchedAsset.sizeBytes);
  const iconSrc = mood === 'bull' ? '/icons/floe_icon_bull.png' : '/icons/floe_icon_bear.png';

  return (
    <section
      id="top"
      className="glacier-canvas-light glacier-canvas-dark relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Copy Block */}
        <div className="mx-auto max-w-4xl text-center">
          {/* Unboxed clean kicker with typographic separators */}
          <p className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-slate-600 sm:text-sm dark:text-slate-400">
            {t.kickerParts.map((part, idx) => (
              <React.Fragment key={part}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                )}
                <span>{part}</span>
              </React.Fragment>
            ))}
          </p>

          {/* Focused H1: Large Floe App Icon + Product Wordmark */}
          <h1 className="font-display mt-6 flex flex-wrap items-center justify-center gap-4 text-[clamp(2.85rem,5.2vw,4.35rem)] font-extrabold leading-none tracking-tight text-slate-950 sm:gap-5 dark:text-slate-50">
            <button
              type="button"
              onClick={onToggleMood}
              title={COPY[lang].nav.penguinToggleHint}
              aria-label={COPY[lang].nav.penguinToggleHint}
              className="group inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[1.35rem] shadow-[0_14px_30px_-10px_rgba(37,99,235,0.35)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.7)]"
            >
              <img
                src={iconSrc}
                alt="Floe App Icon"
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-[1.35rem] object-cover ring-1 ring-slate-900/10 sm:h-20 sm:w-20 dark:ring-white/15"
              />
            </button>
            <span>Floe</span>
          </h1>

          {/* Original headline promoted as crisp subtitle */}
          <p className="font-display text-balance mt-5 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl dark:text-slate-200">
            {t.headline}
          </p>

          <p className="mx-auto mt-3.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            {t.subcopy}
          </p>

          {/* Direct OS-Matched Download CTA + GitHub */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={matchedAsset.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-blue-700 active:scale-[0.99] whitespace-nowrap shrink-0 dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-blue-400"
            >
              <ArrowDownToLine className="h-4 w-4" />
              <span>
                {t.primaryCtaPrefix} {osLabel}
              </span>
              <span className="font-mono text-xs opacity-85">
                {version}
                {assetSize ? ` · ${assetSize}` : ''}
              </span>
            </a>

            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-300/90 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700/90 dark:bg-[#121926] dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-[#172033]"
            >
              <Github className="h-4 w-4" />
              <span>{t.secondaryCta}</span>
            </a>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono">{matchedAsset.name}</span>
            <span aria-hidden="true">·</span>
            <a
              href="#download"
              className="font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              {lang === 'zh' ? '其他系统 / Homebrew / npm 安装' : 'Other platforms, Homebrew & npm'}
            </a>
          </div>
        </div>

        {/* Isolated Auto-Looping Walkthrough Player */}
        <HeroVideoPlayer
          lang={lang}
          videoQuality={videoQuality}
          onToggleVideoQuality={onToggleVideoQuality}
          onOpenVideoLightbox={onOpenVideoLightbox}
        />

        {/* 4-Column Quantitative Proof Strip */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 divide-y divide-slate-200/80 border-y border-slate-200/80 sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-slate-800/80 dark:border-slate-800/80">
          {t.stats.map((stat) => (
            <div key={stat.label} className="px-4 py-5 text-center sm:px-6">
              <div className="font-display tabular-nums text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500 sm:text-[13px] dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
