import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Expand, Loader2, Pause, Play, Sparkles } from 'lucide-react';
import { ALL_SCREENSHOTS, COPY, VIDEO_SOURCES } from '../data/content';
import type { Language, VideoQuality } from '../types';

interface HeroVideoPlayerProps {
  lang: Language;
  videoQuality: VideoQuality;
  onToggleVideoQuality: () => void;
  onOpenVideoLightbox: () => void;
}

const PREVIEW_SECONDS_PER_SLIDE = 4;

function formatTimecode(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const HeroVideoPlayer: React.FC<HeroVideoPlayerProps> = ({
  lang,
  videoQuality,
  onToggleVideoQuality,
  onOpenVideoLightbox,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const lastTimeRef = useRef(0);
  const pendingSwitchRef = useRef<{ time: number; shouldPlay: boolean } | null>(null);

  const [useFallbackReel, setUseFallbackReel] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isSwitching, setIsSwitching] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const t = COPY[lang].hero;
  const videoSrc = VIDEO_SOURCES[videoQuality];
  const isHd = videoQuality === 'hd';

  const reelFrames = [
    { id: 'poster', src: '/media/floe-tour-poster.webp', label: t.videoTitle },
    ...ALL_SCREENSHOTS.map((s) => ({ id: s.id, src: s.src, label: s.title[lang] })),
  ];
  const fallbackTotalDuration = reelFrames.length * PREVIEW_SECONDS_PER_SLIDE;
  const effectiveDuration = useFallbackReel ? fallbackTotalDuration : duration;

  // Smooth, low-overhead clock ONLY when running fallback screenshot reel
  useEffect(() => {
    if (!useFallbackReel || !isPlaying) return;
    let lastTick = performance.now();
    const timer = window.setInterval(() => {
      if (isDraggingRef.current) {
        lastTick = performance.now();
        return;
      }
      const now = performance.now();
      const delta = (now - lastTick) / 1000;
      lastTick = now;
      setCurrentTime((prev) => {
        const next = prev + delta;
        return next >= fallbackTotalDuration ? next % fallbackTotalDuration : next;
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, [useFallbackReel, isPlaying, fallbackTotalDuration]);

  const syncVideoDuration = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (Number.isFinite(video.duration) && video.duration > 0) {
      setDuration(video.duration);
    }
    if (pendingSwitchRef.current) {
      const target = Math.min(
        pendingSwitchRef.current.time,
        Math.max(0, (video.duration || pendingSwitchRef.current.time) - 0.08)
      );
      video.currentTime = target;
      lastTimeRef.current = target;
      setCurrentTime(target);
    }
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
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const handleSwitchQuality = useCallback(() => {
    if (useFallbackReel) return;
    const video = videoRef.current;
    pendingSwitchRef.current = {
      time: video ? video.currentTime : lastTimeRef.current,
      shouldPlay: video ? !video.paused : isPlaying,
    };
    setIsSwitching(true);
    onToggleVideoQuality();
  }, [useFallbackReel, isPlaying, onToggleVideoQuality]);

  const togglePlayPause = useCallback(() => {
    if (useFallbackReel) {
      setIsPlaying((prev) => !prev);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [useFallbackReel]);

  const seekToRatio = useCallback(
    (rawRatio: number) => {
      const ratio = Math.max(0, Math.min(1, rawRatio));
      const total = useFallbackReel ? fallbackTotalDuration : videoRef.current?.duration || duration;
      if (!Number.isFinite(total) || total <= 0) return;

      const targetTime = ratio * total;
      setCurrentTime(targetTime);
      if (!useFallbackReel && videoRef.current) {
        videoRef.current.currentTime = targetTime;
      }
    },
    [useFallbackReel, fallbackTotalDuration, duration]
  );

  const ratioFromClientX = (clientX: number): number => {
    const track = trackRef.current;
    if (!track) return 0;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return (clientX - rect.left) / rect.width;
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    setIsDragging(true);
    seekToRatio(ratioFromClientX(e.clientX));
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    e.stopPropagation();
    seekToRatio(ratioFromClientX(e.clientX));
  };

  const handleTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    e.stopPropagation();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    seekToRatio(ratioFromClientX(e.clientX));
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const handleTrackKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (effectiveDuration <= 0) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekToRatio((currentTime + 3) / effectiveDuration);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekToRatio((currentTime - 3) / effectiveDuration);
    }
  };

  const progressPercent =
    effectiveDuration > 0 ? Math.max(0, Math.min(100, (currentTime / effectiveDuration) * 100)) : 0;

  const activeReelIndex = Math.min(
    reelFrames.length - 1,
    Math.floor(currentTime / PREVIEW_SECONDS_PER_SLIDE)
  );
  const currentReelFrame = reelFrames[activeReelIndex];

  return (
    <div className="mx-auto mt-10 max-w-6xl">
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.14)] dark:border-slate-800 dark:bg-[#111827] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
        {/* macOS Window Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-[#151D2C]">
          <div className="flex shrink-0 items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57] ring-1 ring-black/10" />
            <span className="h-3 w-3 rounded-full bg-[#FEBC2E] ring-1 ring-black/10" />
            <span className="h-3 w-3 rounded-full bg-[#28C840] ring-1 ring-black/10" />
          </div>

          <div className="flex min-w-0 items-center gap-2 truncate px-2 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="truncate">
              {useFallbackReel ? currentReelFrame.label : t.videoTitle}
            </span>
            {!useFallbackReel && (
              <span
                className={`hidden shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold sm:inline ${
                  isHd
                    ? 'bg-blue-600/12 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
                    : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {isHd ? t.qualityHdBadge : t.qualitySdBadge}
              </span>
            )}
            {useFallbackReel && (
              <span className="hidden shrink-0 text-[11px] text-slate-400 sm:inline dark:text-slate-500">
                · {lang === 'zh' ? '静态预览轮播（部署含 mp4 后自动播放视频）' : 'Preview reel (plays mp4 once deployed)'}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {!useFallbackReel && (
              <button
                type="button"
                onClick={handleSwitchQuality}
                disabled={isSwitching}
                title={isHd ? t.switchToSd : t.switchToHd}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 disabled:cursor-wait disabled:opacity-75 ${
                  isHd
                    ? 'border-blue-600/40 bg-blue-600 text-white hover:bg-blue-700 dark:border-blue-400/40 dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-blue-400'
                    : 'border-blue-200 bg-blue-50/90 text-blue-700 hover:border-blue-300 hover:bg-blue-100 dark:border-blue-500/35 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-blue-500/25'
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
                      ? t.switchingToHd
                      : t.switchingToSd
                    : isHd
                      ? t.switchToSd
                      : t.switchToHd}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenVideoLightbox}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600"
            >
              <Expand className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.videoExpand}</span>
            </button>
          </div>
        </div>

        {/* 16:9 Stage: Real MP4 Video OR Zero-Flicker Cross-Fading Stacked Reel */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-950 select-none">
          {!useFallbackReel ? (
            <video
              ref={videoRef}
              src={videoSrc}
              poster="/media/floe-tour-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onClick={togglePlayPause}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onLoadedMetadata={syncVideoDuration}
              onDurationChange={syncVideoDuration}
              onCanPlay={handleVideoCanPlay}
              onTimeUpdate={(e) => {
                if (!isDraggingRef.current) {
                  lastTimeRef.current = e.currentTarget.currentTime;
                  setCurrentTime(e.currentTarget.currentTime);
                }
              }}
              onError={() => {
                pendingSwitchRef.current = null;
                setIsSwitching(false);
                setUseFallbackReel(true);
                setCurrentTime(0);
                setIsPlaying(true);
              }}
              className="h-full w-full cursor-pointer object-cover"
            />
          ) : (
            <div
              role="button"
              tabIndex={0}
              onClick={togglePlayPause}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  togglePlayPause();
                }
              }}
              aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
              className="relative h-full w-full cursor-pointer"
            >
              {/* All frames stay mounted & decoded in DOM so opacity cross-fade has ZERO flicker */}
              {reelFrames.map((frame, idx) => (
                <img
                  key={frame.id}
                  src={frame.src}
                  alt={frame.label}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
                    idx === activeReelIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Quality Switcher Loading Overlay */}
          {isSwitching && !useFallbackReel && (
            <div className="pointer-events-none absolute top-4 right-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-400" />
              <span>{isHd ? t.switchingToHd : t.switchingToSd}</span>
            </div>
          )}

          {/* Centered Resume Button When Manually Paused */}
          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={lang === 'zh' ? '继续播放' : 'Resume playback'}
              className="absolute top-1/2 left-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-slate-950/75 text-white shadow-xl backdrop-blur-md transition-transform hover:scale-105"
            >
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </button>
          )}

          {/* Custom Bottom Player Bar with Pointer-Capture Draggable Progress Track */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent px-4 pt-10 pb-3 text-white"
          >
            <div className="flex items-center gap-3">
              {/* Play / Pause Toggle */}
              <button
                type="button"
                onClick={togglePlayPause}
                aria-label={
                  isPlaying
                    ? lang === 'zh'
                      ? '暂停播放'
                      : 'Pause'
                    : lang === 'zh'
                      ? '播放'
                      : 'Play'
                }
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                )}
              </button>

              {/* Draggable Pointer-Capture Progress Bar */}
              <div
                ref={trackRef}
                role="slider"
                tabIndex={0}
                aria-label={lang === 'zh' ? '拖动播放进度条' : 'Seek playback progress'}
                aria-valuemin={0}
                aria-valuemax={Math.round(effectiveDuration)}
                aria-valuenow={Math.round(currentTime)}
                onPointerDown={handleTrackPointerDown}
                onPointerMove={handleTrackPointerMove}
                onPointerUp={handleTrackPointerUp}
                onPointerCancel={handleTrackPointerUp}
                onKeyDown={handleTrackKeyDown}
                className="group/bar relative flex h-7 flex-1 cursor-pointer touch-none items-center"
              >
                <div className="relative h-1.5 w-full rounded-full bg-white/25 transition-[height] duration-150 group-hover/bar:h-2">
                  <div
                    className="h-full rounded-full bg-blue-400"
                    style={{ width: `${progressPercent}%` }}
                  />
                  {/* Draggable Scrubber Thumb */}
                  <span
                    className={`pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow ring-2 ring-blue-500 transition-transform duration-150 ${
                      isDragging ? 'scale-115' : 'scale-90 group-hover/bar:scale-105'
                    }`}
                    style={{ left: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Accurate Timecode */}
              <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-slate-200">
                {formatTimecode(currentTime)} /{' '}
                {effectiveDuration > 0 ? formatTimecode(effectiveDuration) : '--:--'}
              </span>

              {/* Quick Quality Badge (720p / 2.5K) */}
              {!useFallbackReel && (
                <button
                  type="button"
                  onClick={handleSwitchQuality}
                  disabled={isSwitching}
                  title={isHd ? t.switchToSd : t.switchToHd}
                  className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2.5 font-mono text-[11px] font-semibold backdrop-blur-sm transition-colors ${
                    isHd
                      ? 'bg-blue-500 text-slate-950 hover:bg-blue-400'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {isSwitching && <Loader2 className="h-3 w-3 animate-spin" />}
                  <span>{isHd ? '2.5K' : '720p'}</span>
                </button>
              )}

              {/* Fullscreen Lightbox */}
              <button
                type="button"
                onClick={onOpenVideoLightbox}
                aria-label={t.videoExpand}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                <Expand className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
