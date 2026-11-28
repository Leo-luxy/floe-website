import React from 'react';
import { AlertTriangle, Github, Mail } from 'lucide-react';
import {
  CONTACT_EMAIL,
  COPY,
  ISSUES_URL,
  RELEASES_URL,
  REPO_URL,
} from '../data/content';
import type { Language, PenguinMood } from '../types';

interface FooterProps {
  lang: Language;
  mood: PenguinMood;
  version: string;
}

export const Footer: React.FC<FooterProps> = ({ lang, mood, version }) => {
  const t = COPY[lang].footer;

  return (
    <footer className="border-t border-slate-200/80 bg-[#F6F8FB] pt-14 pb-12 dark:border-slate-800/80 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Prominent, Restrained Investment Risk Disclaimer */}
        <div className="rounded-2xl border border-slate-300/80 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <h3 className="font-display text-sm font-bold text-slate-950 dark:text-slate-100">
                {t.disclaimerTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px] dark:text-slate-300">
                {t.disclaimerBody}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Footer Row */}
        <div className="mt-10 flex flex-col justify-between gap-8 border-t border-slate-200/80 pt-8 md:flex-row md:items-center dark:border-slate-800/80">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <img
                src={mood === 'bull' ? '/icons/floe_icon_bull.png' : '/icons/floe_icon_bear.png'}
                alt="Floe"
                referrerPolicy="no-referrer"
                className="h-7 w-7 rounded-lg object-cover"
              />
              <span className="font-display text-base font-bold text-slate-950 dark:text-slate-50">
                Floe
              </span>
              <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                {version}
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {t.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <nav aria-label="Footer Links" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{t.links.repo}</span>
              </a>
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-950 dark:hover:text-white"
              >
                {t.links.releases}
              </a>
              <a
                href={ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-950 dark:hover:text-white"
              >
                {t.links.issues}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </nav>

            <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-400 dark:text-slate-500">
              <span>{t.license}</span>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()} Floe Contributors</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
