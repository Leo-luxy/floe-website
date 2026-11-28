import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, Sparkles, X } from 'lucide-react';
import { ALL_SCREENSHOTS, COPY, VIDEO_SOURCES } from '../data/content';
import type { Language, LightboxMedia, VideoQuality } from '../types';

interface LightboxModalProps {
  media: LightboxMedia | null;
  lang: Language;
  videoQuality: VideoQuality;
  onToggleVideoQuality: () => void;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  media,
  lang,
  videoQuality,
  onToggleVideoQuality,
  onClose,
  onChangeIndex,
}) => {
  const [videoFailed, setVideoFailed] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pendingSwitchRef = useRef<{ time: number; shouldPlay: boolean } | null>(null);

  useEffect(() => {
    if (!media) return;
    setVideoFailed(false);
    setIsSwitching(false);
    pendingSwitchRef.current = null;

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

  const handleToggleQuality = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      pendingSwitchRef.current = {
        time: video.currentTime,
        shouldPlay: !video.paused,
      };
      setIsSwitching(true);
    }
    onToggleVideoQuality();
  }, [onToggleVideoQuality]);

  const handleVideoLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    const pending = pendingSwitchRef.current;
    if (!video || !pending) return;
    const target = Math.min(pending.time, Math.max(0, (video.duration || pending.time) - 0.08));
    video.currentTime = target;
  }, []);

  const handleVideoCanPlay = useCallback(() => {
    const pending = pendingSwitchRef.current;
    if (!pending) return;
    pendingSwitchRef.current = null;
    setIsSwitching(false);
    const video = videoRef.current;
    if (!video) return;
    if (pending.shouldPlay) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  if (!media) return null;

  const t = COPY[lang].lightbox;
  const heroCopy = COPY[lang].hero;
  const isHd = videoQuality === 'hd';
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
            <div className="font-mono text-xs text-blue-400">
              {isHd ? `${heroCopy.qualityHdBadge} · 2560×1440` : `${heroCopy.qualitySdBadge} · 1280×720`}
            </div>
          )}
          <div className="truncate font-display text-sm font-semibold sm:text-base">
            {media.type === 'video' ? t.videoCaption : activeShot.title[lang]}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {media.type === 'video' && !videoFailed && (
            <button
              type="button"
              onClick={handleToggleQuality}
              disabled={isSwitching}
              className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap disabled:cursor-wait disabled:opacity-75 ${
                isHd
                  ? 'border-blue-400/50 bg-blue-500 text-slate-950 hover:bg-blue-400'
                  : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {isSwitching ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              <span>
                {isSwitching
                  ? isHd
                    ? heroCopy.switchingToHd
                    : heroCopy.switchingToSd
                  : isHd
                    ? heroCopy.switchToSd
                    : heroCopy.switchToHd}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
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
                ref={videoRef}
                src={VIDEO_SOURCES[videoQuality]}
                poster="/media/floe-tour-poster.webp"
                autoPlay
                controls
                playsInline
                onLoadedMetadata={handleVideoLoadedMetadata}
                onCanPlay={handleVideoCanPlay}
                onError={() => {
                  pendingSwitchRef.current = null;
                  setIsSwitching(false);
                  setVideoFailed(true);
                }}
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
