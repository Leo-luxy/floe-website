import { useCallback, useEffect, useRef, useState } from 'react';
import { AiEngineSection } from './components/AiEngineSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InstallSection } from './components/InstallSection';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { PipelineSection } from './components/PipelineSection';
import { useGitHubRelease, useVisitorOS } from './hooks/useGitHubRelease';
import type { Language, LightboxMedia, PenguinMood, Theme, VideoQuality } from './types';

function readInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('floe-lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'zh';
}

function readInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('floe-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage read errors
  }
  return 'light';
}

export function App() {
  const [lang, setLang] = useState<Language>(readInitialLanguage);
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [mood, setMood] = useState<PenguinMood>('bull');
  const [moodBubbleVisible, setMoodBubbleVisible] = useState<boolean>(false);
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);
  const [videoQuality, setVideoQuality] = useState<VideoQuality>('sd');

  const bubbleTimerRef = useRef<number | null>(null);
  const visitorOS = useVisitorOS();
  const { release } = useGitHubRelease();

  // Sync dark mode class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('floe-theme', theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  // Sync <html lang> and document title on language switch
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? 'Floe — A 股趋势选股与五维 AI 量化桌面工作台'
        : 'Floe — Disciplined A-Share Screening & Conflict-Aware AI Workbench';
    try {
      localStorage.setItem('floe-lang', lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  // Dynamically update browser <link rel="icon"> when penguin mood switches
  useEffect(() => {
    const faviconPath = mood === 'bull' ? '/icons/favicon_bull.png' : '/icons/favicon_bear.png';
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/png';
      document.head.appendChild(link);
    }
    link.href = faviconPath;
  }, [mood]);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) {
        window.clearTimeout(bubbleTimerRef.current);
      }
    };
  }, []);

  const triggerMoodBubble = useCallback(() => {
    setMoodBubbleVisible(true);
    if (bubbleTimerRef.current) {
      window.clearTimeout(bubbleTimerRef.current);
    }
    bubbleTimerRef.current = window.setTimeout(() => {
      setMoodBubbleVisible(false);
    }, 4500);
  }, []);

  const handleToggleMood = useCallback(() => {
    setMood((prev) => (prev === 'bull' ? 'bear' : 'bull'));
    triggerMoodBubble();
  }, [triggerMoodBubble]);

  const handleSelectMood = useCallback(
    (nextMood: PenguinMood) => {
      setMood(nextMood);
      triggerMoodBubble();
    },
    [triggerMoodBubble]
  );

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleOpenImageLightbox = useCallback((index: number) => {
    setLightboxMedia({ type: 'image', index });
  }, []);

  const handleOpenVideoLightbox = useCallback(() => {
    setLightboxMedia({ type: 'video' });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxMedia(null);
  }, []);

  const handleChangeLightboxIndex = useCallback((newIndex: number) => {
    setLightboxMedia({ type: 'image', index: newIndex });
  }, []);

  const handleToggleVideoQuality = useCallback(() => {
    setVideoQuality((prev) => (prev === 'sd' ? 'hd' : 'sd'));
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-slate-900 transition-colors duration-200 dark:bg-[#0B0F17] dark:text-slate-100">
      <Navbar
        lang={lang}
        theme={theme}
        mood={mood}
        moodBubbleVisible={moodBubbleVisible}
        onToggleLang={handleToggleLang}
        onToggleTheme={handleToggleTheme}
        onSelectMood={handleSelectMood}
        onDismissBubble={() => setMoodBubbleVisible(false)}
      />

      <main>
        <HeroSection
          lang={lang}
          mood={mood}
          visitorOS={visitorOS}
          version={release.tagName}
          matchedAsset={release.assets[visitorOS]}
          videoQuality={videoQuality}
          onToggleVideoQuality={handleToggleVideoQuality}
          onToggleMood={handleToggleMood}
          onOpenVideoLightbox={handleOpenVideoLightbox}
        />

        <PipelineSection lang={lang} onOpenImageLightbox={handleOpenImageLightbox} />

        <AiEngineSection lang={lang} onOpenImageLightbox={handleOpenImageLightbox} />

        <GallerySection lang={lang} onOpenImageLightbox={handleOpenImageLightbox} />

        <InstallSection lang={lang} visitorOS={visitorOS} release={release} />

        <FaqSection lang={lang} />
      </main>

      <Footer lang={lang} mood={mood} version={release.tagName} />

      <LightboxModal
        media={lightboxMedia}
        lang={lang}
        videoQuality={videoQuality}
        onToggleVideoQuality={handleToggleVideoQuality}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeLightboxIndex}
      />
    </div>
  );
}

export default App;
