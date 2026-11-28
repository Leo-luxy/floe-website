import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Monitor,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { COPY } from '../data/content';
import { formatBytesToMB } from '../hooks/useGitHubRelease';
import type { GitHubReleaseData, InstallTabId, Language, VisitorOS } from '../types';

interface InstallSectionProps {
  lang: Language;
  visitorOS: VisitorOS;
  release: GitHubReleaseData;
}

const HOMEBREW_CMD = `brew tap Leo-luxy/tap
brew install --cask floe`;

const NPM_CMD = `npm install -g @leo-luxy/floe
floe                # Launch native desktop window
floe --web --port 3130
floe --doctor`;

const SOURCE_CMD = `git clone https://github.com/Leo-luxy/Floe.git
cd Floe
pip install -r requirements.txt
python floe_app.py`;

const GATEKEEPER_CMD = `xattr -cr /Applications/Floe.app`;

const PLATFORM_ORDER: VisitorOS[] = ['macos-arm64', 'macos-x64', 'windows', 'linux'];

export const InstallSection: React.FC<InstallSectionProps> = ({ lang, visitorOS, release }) => {
  const [activeTab, setActiveTab] = useState<InstallTabId>('installer');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const t = COPY[lang].install;

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Fallback copy via textarea
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    }
  };

  const renderCodeBlock = (id: string, code: string) => {
    const isCopied = copiedId === id;
    return (
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0D131F] text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800/90 px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Terminal className="h-3.5 w-3.5" />
            <span>shell</span>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(id, code)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700/90 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-700 whitespace-nowrap"
          >
            {isCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#4ade80]" />
                <span className="text-[#4ade80]">{t.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t.copy}</span>
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100 sm:text-sm">
          <code>{code}</code>
        </pre>
      </div>
    );
  };

  return (
    <section
      id="download"
      className="border-t border-slate-200/80 bg-[#F6F8FB] py-20 sm:py-28 dark:border-slate-800/80 dark:bg-[#0B0F17]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Heading + Live Release Summary */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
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

          {/* Clean Release Metadata Strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-xs dark:border-slate-800 dark:bg-[#111827]">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500 dark:text-slate-400">{t.latestLabel}</span>
              <span className="font-mono font-bold tabular-nums text-slate-950 dark:text-white">
                {release.tagName}
              </span>
            </div>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500 dark:text-slate-400">{t.releasedLabel}</span>
              <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
                {release.publishedAt}
              </span>
            </div>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <a
              href={release.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              <span>{t.releaseNotes}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* 4 Installation Mode Tabs */}
        <div className="mt-10 overflow-x-auto pb-1">
          <div
            role="tablist"
            aria-label="Installation Methods"
            className="inline-flex min-w-full rounded-xl bg-slate-200/75 p-1 sm:min-w-0 dark:bg-slate-800/80"
          >
            {t.tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id as InstallTabId)}
                  className={`cursor-pointer rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-[#111827] dark:text-white'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Panels */}
        <div className="mt-6">
          {activeTab === 'installer' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PLATFORM_ORDER.map((platformKey) => {
                  const meta = t.platforms[platformKey];
                  const asset = release.assets[platformKey];
                  const isDetected = visitorOS === platformKey;
                  const sizeLabel = formatBytesToMB(asset.sizeBytes);

                  return (
                    <div
                      key={platformKey}
                      className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                        isDetected
                          ? 'border-blue-600/80 bg-white shadow-sm dark:border-blue-500/70 dark:bg-[#141D2F]'
                          : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#111827]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Monitor
                            className={`h-5 w-5 ${
                              isDetected
                                ? 'text-blue-600 dark:text-blue-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          />
                          {isDetected && (
                            <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                              {t.detectedBadge}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display mt-4 text-base font-bold text-slate-950 dark:text-slate-50">
                          {meta.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                          {meta.arch}
                          {sizeLabel ? ` · ${sizeLabel}` : ''}
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {meta.note}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                        <a
                          href={asset.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold transition-colors whitespace-nowrap ${
                            isDetected
                              ? 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:text-slate-950 dark:hover:bg-blue-400'
                              : 'border border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>{t.downloadBtn}</span>
                        </a>
                        <div className="mt-2 truncate text-center font-mono text-[11px] text-slate-400 dark:text-slate-500">
                          {asset.name}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* macOS Gatekeeper Helper */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111827]">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-slate-50">
                      <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <span>{t.gatekeeperTitle}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {t.gatekeeperDesc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0D131F] px-3.5 py-2.5 text-slate-100 lg:shrink-0">
                    <code className="font-mono text-xs text-slate-100 sm:text-sm">
                      {GATEKEEPER_CMD}
                    </code>
                    <button
                      type="button"
                      onClick={() => handleCopy('gatekeeper', GATEKEEPER_CMD)}
                      className="ml-2 inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                    >
                      {copiedId === 'gatekeeper' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#4ade80]" />
                          <span className="text-[#4ade80]">{t.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {release.isFallback && (
                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                    {t.fallbackHint}
                  </p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'homebrew' && (
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111827]">
              <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.homebrewDesc}
              </p>
              {renderCodeBlock('homebrew', HOMEBREW_CMD)}
            </div>
          )}

          {activeTab === 'npm' && (
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111827]">
              <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.npmDesc}
              </p>
              {renderCodeBlock('npm', NPM_CMD)}
            </div>
          )}

          {activeTab === 'source' && (
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#111827]">
              <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.sourceDesc}
              </p>
              {renderCodeBlock('source', SOURCE_CMD)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
