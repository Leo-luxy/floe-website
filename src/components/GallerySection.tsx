import React from 'react';
import { Check, Expand, Images } from 'lucide-react';
import { ALL_SCREENSHOTS, COPY } from '../data/content';
import type { Language } from '../types';

interface GallerySectionProps {
  lang: Language;
  onOpenImageLightbox: (index: number) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ lang, onOpenImageLightbox }) => {
  const t = COPY[lang].gallery;
  const [featuredCard, secondCard, thirdCard] = t.cards;

  return (
    <section
      id="gallery"
      className="border-t border-slate-200/80 bg-white py-20 sm:py-28 dark:border-slate-800/80 dark:bg-[#0E1420]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with View All 8 Screenshots Trigger */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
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

          <button
            type="button"
            onClick={() => onOpenImageLightbox(0)}
            className="inline-flex h-11 cursor-pointer items-center gap-2 self-start rounded-xl border border-slate-300/90 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 sm:self-auto dark:border-slate-700 dark:bg-[#111827] dark:text-slate-100 dark:hover:border-slate-600"
          >
            <Images className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>{t.viewAllBtn}</span>
          </button>
        </div>

        {/* Asymmetric Bento Grid: 1 Marquee Horizontal Card + 2 Balanced Cards Below */}
        <div className="mt-12 space-y-6">
          {/* Card 1: Full-Width Marquee Split (FIFO 3-Decimal Ledger) */}
          <article className="grid items-stretch gap-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFD] p-5 sm:p-7 lg:grid-cols-12 dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {featuredCard.label}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{featuredCard.metric}</span>
                </div>
                <h3 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                  {featuredCard.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                  {featuredCard.desc}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                {featuredCard.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onOpenImageLightbox(featuredCard.screenshotIndex)}
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200/90 bg-slate-950 text-left dark:border-slate-700/80"
              >
                <img
                  src={ALL_SCREENSHOTS[featuredCard.screenshotIndex].src}
                  alt={ALL_SCREENSHOTS[featuredCard.screenshotIndex].title[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-950/75 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  <Expand className="h-3.5 w-3.5" />
                  2x Retina
                </span>
              </button>
            </div>
          </article>

          {/* Cards 2 & 3: Balanced 2-Column Editorial Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            {[secondCard, thirdCard].map((card) => {
              const shot = ALL_SCREENSHOTS[card.screenshotIndex];
              return (
                <article
                  key={card.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFD] p-5 sm:p-7 dark:border-slate-800 dark:bg-[#111827]"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">
                        {card.label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{card.metric}</span>
                    </div>
                    <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {card.desc}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                      {card.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenImageLightbox(card.screenshotIndex)}
                    className="group relative mt-6 block aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200/90 bg-slate-950 text-left dark:border-slate-700/80"
                  >
                    <img
                      src={shot.src}
                      alt={shot.title[lang]}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-950/75 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                      <Expand className="h-3.5 w-3.5" />
                      2x Retina
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
