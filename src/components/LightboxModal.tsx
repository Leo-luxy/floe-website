import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ALL_SCREENSHOTS, COPY } from '../data/content';
import type { Language, LightboxMedia } from '../types';

interface LightboxModalProps {
  media: LightboxMedia | null;
  lang: Language;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  media,
  lang,
  onClose,
  onChangeIndex,
}) => {
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (!media) return;
    setVideoFailed(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (media.type === 'image' && typeof media.index === 'number') {
        if (event.key === 'ArrowRight') {
          onChangeIndex((media.index + 1) % ALL_SCREENSHOTS.length);
        } else if (event.key === 'ArrowLeft') {
          onChangeIndex((media.index - 1 + ALL_SCREENSHOTS.length) % ALL_SCREENSHOTS.length);
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [media, onClose, onChangeIndex]);

  if (!media) return null;

  const t = COPY[lang].lightbox;
  const activeIndex = media.type === 'image' ? media.index ?? 0 : 0;
  const activeShot = ALL_SCREENSHOTS[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={media.type === 'video' ? t.videoCaption : activeShot.title[lang]}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/92 p-4 backdrop-blur-md sm:p-6"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mb-3 flex w-full max-w-6xl items-center justify-between gap-4 text-slate-100"
      >
        <div className="min-w-0">
          {media.type === 'image' ? (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-mono tabular-nums text-blue-400">
                {String(activeIndex + 1).padStart(2, '0')} / {String(ALL_SCREENSHOTS.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeShot.category[lang]}</span>
            </div>
          ) : (
            <div className="font-mono text-xs text-blue-400">2.5K QHD · 2560×1440</div>
          )}
          <div className="truncate font-display text-sm font-semibold sm:text-base">
            {media.type === 'video' ? t.videoCaption : activeShot.title[lang]}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Media Frame */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden"
      >
        {media.type === 'image' && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + ALL_SCREENSHOTS.length) % ALL_SCREENSHOTS.length)}
            aria-label={t.prev}
            className="absolute left-2 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white transition-colors hover:bg-slate-900 sm:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="flex max-h-[75vh] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl">
          {media.type === 'video' ? (
            !videoFailed ? (
              <video
                src="/media/floe-product-tour.mp4"
                poster="/media/floe-tour-poster.webp"
                autoPlay
                controls
                playsInline
                onError={() => setVideoFailed(true)}
                className="max-h-[75vh] w-full object-contain"
              />
            ) : (
              <img
                src="/media/floe-tour-poster.webp"
                alt={t.videoCaption}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full object-contain"
              />
            )
          ) : (
            <img
              src={activeShot.src}
              alt={activeShot.title[lang]}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full object-contain"
            />
          )}
        </div>

        {media.type === 'image' && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % ALL_SCREENSHOTS.length)}
            aria-label={t.next}
            className="absolute right-2 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white transition-colors hover:bg-slate-900 sm:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption & Thumbnail Strip for Screenshots */}
      {media.type === 'image' && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-4 w-full max-w-6xl space-y-3"
        >
          <p className="text-center text-xs text-slate-300 sm:text-sm">
            {activeShot.caption[lang]}
          </p>

          <div className="flex items-center justify-start gap-2 overflow-x-auto pb-1 sm:justify-center">
            {ALL_SCREENSHOTS.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={shot.title[lang]}
                className={`h-11 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all ${
                  idx === activeIndex
                    ? 'border-blue-400 ring-2 ring-blue-400/50'
                    : 'border-white/15 opacity-55 hover:opacity-90'
                }`}
              >
                <img
                  src={shot.src}
                  alt={shot.title[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
