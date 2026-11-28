import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Download,
  Github,
  Menu,
  Moon,
  Sun,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react';
import { COPY, REPO_URL } from '../data/content';
import type { Language, PenguinMood, Theme } from '../types';

interface NavbarProps {
  lang: Language;
  theme: Theme;
  mood: PenguinMood;
  moodBubbleVisible: boolean;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onSelectMood: (nextMood: PenguinMood) => void;
  onDismissBubble: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  theme,
  mood,
  moodBubbleVisible,
  onToggleLang,
  onToggleTheme,
  onSelectMood,
  onDismissBubble,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moodMenuOpen, setMoodMenuOpen] = useState(false);
  const moodMenuRef = useRef<HTMLDivElement | null>(null);

  const t = COPY[lang].nav;
  const heroCopy = COPY[lang].hero;

  const navItems = [
    { href: '#workflow', label: t.workflow },
    { href: '#ai-engine', label: t.ai },
    { href: '#gallery', label: t.gallery },
    { href: '#download', label: t.download },
    { href: '#faq', label: t.faq },
  ];

  // Close penguin mini-menu on outside click or Escape
  useEffect(() => {
    if (!moodMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (moodMenuRef.current && !moodMenuRef.current.contains(event.target as Node)) {
        setMoodMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMoodMenuOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [moodMenuOpen]);

  const iconSrc = mood === 'bull' ? '/icons/floe_icon_bull.png' : '/icons/floe_icon_bear.png';
  const bubbleText = mood === 'bull' ? t.penguinTooltipBull : t.penguinTooltipBear;

  const moodOptions: Array<{
    value: PenguinMood;
    icon: string;
    label: string;
    shortLabel: string;
    desc: string;
  }> = [
    {
      value: 'bull',
      icon: '/icons/floe_icon_bull.png',
      label: heroCopy.moodBullLabel,
      shortLabel: lang === 'zh' ? '红涨瞭望' : 'Bullish',
      desc: t.penguinTooltipBull,
    },
    {
      value: 'bear',
      icon: '/icons/floe_icon_bear.png',
      label: heroCopy.moodBearLabel,
      shortLabel: lang === 'zh' ? '绿跌闭眼' : 'Bearish',
      desc: t.penguinTooltipBear,
    },
  ];

  const activeMoodOption = mood === 'bull' ? moodOptions[0] : moodOptions[1];

  const handleChooseMood = (nextMood: PenguinMood) => {
    setMoodMenuOpen(false);
    onSelectMood(nextMood);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F6F8FB]/88 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B0F17]/88">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand + Inviting Penguin Switcher Mini-Menu (replaces version badge) */}
        <div ref={moodMenuRef} className="relative flex shrink-0 items-center gap-2.5">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-xl"
          >
            <img
              src={iconSrc}
              alt={mood === 'bull' ? 'Floe Bullish Penguin' : 'Floe Bearish Penguin'}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-xl object-cover ring-1 ring-slate-900/10 transition-transform duration-200 hover:scale-105 dark:ring-white/15"
            />
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Floe
            </span>
          </a>

          {/* Tactile Mini-Menu Trigger for Penguin Mood Switcher */}
          <button
            type="button"
            onClick={() => {
              onDismissBubble();
              setMoodMenuOpen((prev) => !prev);
            }}
            aria-haspopup="menu"
            aria-expanded={moodMenuOpen}
            title={t.penguinToggleHint}
            className={`group inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold shadow-2xs transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 ${
              mood === 'bull'
                ? 'border-red-200/90 bg-red-50/80 text-[#dc2626] hover:border-red-300 hover:bg-red-100/75 dark:border-red-500/30 dark:bg-red-500/12 dark:text-[#f87171] dark:hover:border-red-400/45 dark:hover:bg-red-500/20'
                : 'border-emerald-200/90 bg-emerald-50/80 text-[#15803d] hover:border-emerald-300 hover:bg-emerald-100/75 dark:border-emerald-500/30 dark:bg-emerald-500/12 dark:text-[#4ade80] dark:hover:border-emerald-400/45 dark:hover:bg-emerald-500/20'
            }`}
          >
            {mood === 'bull' ? (
              <TrendingUp className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>{activeMoodOption.shortLabel}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-150 ${
                moodMenuOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'
              }`}
            />
          </button>

          {/* Popover Mini-Menu */}
          {moodMenuOpen && (
            <div
              role="menu"
              aria-label={t.penguinToggleHint}
              className="absolute top-12 left-0 z-50 w-72 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl dark:border-slate-700/80 dark:bg-[#131B2A]"
            >
              <div className="px-2.5 pt-1.5 pb-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {lang === 'zh'
                  ? '切换小企鹅状态 · 同步网页标签图标'
                  : 'Switch penguin mood · Syncs browser tab icon'}
              </div>

              <div className="space-y-1">
                {moodOptions.map((option) => {
                  const isActive = option.value === mood;
                  const isBull = option.value === 'bull';
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isActive}
                      onClick={() => handleChooseMood(option.value)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                        isActive
                          ? isBull
                            ? 'border-red-200/90 bg-red-50/70 dark:border-red-500/35 dark:bg-red-500/12'
                            : 'border-emerald-200/90 bg-emerald-50/70 dark:border-emerald-500/35 dark:bg-emerald-500/12'
                          : 'border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <img
                        src={option.icon}
                        alt={option.label}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 shrink-0 rounded-xl object-cover ring-1 ring-slate-900/10 dark:ring-white/15"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-xs font-bold ${
                              isBull
                                ? 'text-[#dc2626] dark:text-[#f87171]'
                                : 'text-[#15803d] dark:text-[#4ade80]'
                            }`}
                          >
                            {option.label}
                          </span>
                          {isActive && (
                            <Check
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isBull
                                  ? 'text-[#dc2626] dark:text-[#f87171]'
                                  : 'text-[#15803d] dark:text-[#4ade80]'
                              }`}
                            />
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                          {option.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Interactive Easter Egg Speech Bubble (hidden while menu is open) */}
          {moodBubbleVisible && !moodMenuOpen && (
            <div
              role="status"
              aria-live="polite"
              className={`absolute top-12 left-0 z-50 flex w-max max-w-[290px] items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium shadow-lg transition-all duration-200 sm:max-w-xs ${
                mood === 'bull'
                  ? 'border-red-200 bg-white text-slate-800 dark:border-red-500/35 dark:bg-[#141B29] dark:text-slate-100'
                  : 'border-emerald-200 bg-white text-slate-800 dark:border-emerald-500/35 dark:bg-[#141B29] dark:text-slate-100'
              }`}
            >
              {mood === 'bull' ? (
                <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626] dark:text-[#f87171]" />
              ) : (
                <TrendingDown className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d] dark:text-[#4ade80]" />
              )}
              <span className="leading-relaxed">{bubbleText}</span>
              <button
                type="button"
                onClick={onDismissBubble}
                aria-label="Dismiss"
                className="ml-1 shrink-0 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Center: Clean Single-Line Anchor Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-slate-950 whitespace-nowrap shrink-0 dark:text-slate-300 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Utilities + Primary CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 whitespace-nowrap shrink-0 sm:inline-flex dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span>{t.github}</span>
          </a>

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200/90 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white"
          >
            {t.switchLang}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'light' ? t.switchThemeDark : t.switchThemeLight}
            aria-label={theme === 'light' ? t.switchThemeDark : t.switchThemeLight}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 shrink-0 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:text-white"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <a
            href="#download"
            className="hidden h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 sm:inline-flex dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-blue-400"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.downloadCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#0F1522]">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-800">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <Github className="h-4 w-4" />
                <span>{t.github}</span>
              </a>
              <a
                href="#download"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 py-2.5 text-xs font-semibold text-white dark:bg-blue-500 dark:text-slate-950"
              >
                <Download className="h-4 w-4" />
                <span>{t.downloadCta}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
