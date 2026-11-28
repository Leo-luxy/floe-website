import { useEffect, useState } from 'react';
import { FALLBACK_DATE, FALLBACK_VERSION, RELEASES_LATEST_URL } from '../data/content';
import type { GitHubReleaseData, ReleaseAssetInfo, VisitorOS } from '../types';

function buildFallbackAssets(version: string): Record<VisitorOS, ReleaseAssetInfo> {
  const base = `https://github.com/Leo-luxy/Floe/releases/download/${version}`;
  return {
    'macos-arm64': {
      platformKey: 'macos-arm64',
      name: `Floe-${version}-macos-arm64.dmg`,
      downloadUrl: `${base}/Floe-${version}-macos-arm64.dmg`,
    },
    'macos-x64': {
      platformKey: 'macos-x64',
      name: `Floe-${version}-macos-x64.dmg`,
      downloadUrl: `${base}/Floe-${version}-macos-x64.dmg`,
    },
    windows: {
      platformKey: 'windows',
      name: `Floe-${version}-windows-x64.zip`,
      downloadUrl: `${base}/Floe-${version}-windows-x64.zip`,
    },
    linux: {
      platformKey: 'linux',
      name: `Floe-${version}-linux-x86_64.AppImage`,
      downloadUrl: `${base}/Floe-${version}-linux-x86_64.AppImage`,
    },
  };
}

const FALLBACK_RELEASE: GitHubReleaseData = {
  tagName: FALLBACK_VERSION,
  publishedAt: FALLBACK_DATE,
  htmlUrl: RELEASES_LATEST_URL,
  isFallback: true,
  assets: buildFallbackAssets(FALLBACK_VERSION),
};

function detectMacArchViaWebGL(): 'macos-arm64' | 'macos-x64' | null {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl || !('getExtension' in gl)) return null;
    const webgl = gl as WebGLRenderingContext;
    const debugInfo = webgl.getExtension('WEBGL_debug_renderer_info');
    if (!debugInfo) return null;
    const renderer = String(webgl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '').toLowerCase();
    if (renderer.includes('apple')) return 'macos-arm64';
    if (renderer.includes('intel') || renderer.includes('radeon') || renderer.includes('amd')) {
      return 'macos-x64';
    }
  } catch {
    // Ignore WebGL unavailability
  }
  return null;
}

export function detectVisitorOS(): VisitorOS {
  if (typeof navigator === 'undefined') return 'macos-arm64';
  const ua = navigator.userAgent.toLowerCase();
  const platform = (navigator.platform || '').toLowerCase();

  if (ua.includes('win') || platform.includes('win')) {
    return 'windows';
  }
  if ((ua.includes('linux') || platform.includes('linux')) && !ua.includes('android')) {
    return 'linux';
  }
  if (ua.includes('mac') || platform.includes('mac')) {
    const gpuGuess = detectMacArchViaWebGL();
    if (gpuGuess) return gpuGuess;
    return 'macos-arm64';
  }
  return 'macos-arm64';
}

export function useVisitorOS(): VisitorOS {
  const [os, setOs] = useState<VisitorOS>(() => detectVisitorOS());

  useEffect(() => {
    const nav = navigator as Navigator & {
      userAgentData?: {
        platform?: string;
        getHighEntropyValues?: (hints: string[]) => Promise<{
          architecture?: string;
          platform?: string;
        }>;
      };
    };

    if (!nav.userAgentData?.getHighEntropyValues) return;

    let active = true;
    nav.userAgentData
      .getHighEntropyValues(['architecture', 'platform'])
      .then((values) => {
        if (!active) return;
        const p = (values.platform || nav.userAgentData?.platform || '').toLowerCase();
        const arch = (values.architecture || '').toLowerCase();

        if (p.includes('win')) {
          setOs('windows');
        } else if (p.includes('linux')) {
          setOs('linux');
        } else if (p.includes('mac')) {
          if (arch.includes('x86')) {
            setOs('macos-x64');
          } else if (arch.includes('arm')) {
            setOs('macos-arm64');
          }
        }
      })
      .catch(() => {
        // Keep synchronous detection result
      });

    return () => {
      active = false;
    };
  }, []);

  return os;
}

export function formatBytesToMB(bytes?: number): string | null {
  if (!bytes || bytes <= 0) return null;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function useGitHubRelease(): { release: GitHubReleaseData; loading: boolean } {
  const [release, setRelease] = useState<GitHubReleaseData>(FALLBACK_RELEASE);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);

    async function fetchLatest() {
      try {
        const res = await fetch('https://api.github.com/repos/Leo-luxy/Floe/releases/latest', {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as {
          tag_name?: string;
          published_at?: string;
          html_url?: string;
          assets?: Array<{ name?: string; browser_download_url?: string; size?: number }>;
        };

        const tag = json.tag_name || FALLBACK_VERSION;
        const fallbackAssets = buildFallbackAssets(tag);
        const mappedAssets: Record<VisitorOS, ReleaseAssetInfo> = { ...fallbackAssets };

        if (Array.isArray(json.assets)) {
          for (const asset of json.assets) {
            const name = asset.name || '';
            const lower = name.toLowerCase();
            const url = asset.browser_download_url;
            if (!url) continue;

            if (lower.includes('macos-arm64') && lower.endsWith('.dmg')) {
              mappedAssets['macos-arm64'] = {
                platformKey: 'macos-arm64',
                name,
                downloadUrl: url,
                sizeBytes: asset.size,
              };
            } else if ((lower.includes('macos-x64') || lower.includes('macos-intel')) && lower.endsWith('.dmg')) {
              mappedAssets['macos-x64'] = {
                platformKey: 'macos-x64',
                name,
                downloadUrl: url,
                sizeBytes: asset.size,
              };
            } else if (lower.includes('windows') && lower.endsWith('.zip')) {
              mappedAssets.windows = {
                platformKey: 'windows',
                name,
                downloadUrl: url,
                sizeBytes: asset.size,
              };
            } else if (lower.includes('linux') && lower.endsWith('.appimage')) {
              mappedAssets.linux = {
                platformKey: 'linux',
                name,
                downloadUrl: url,
                sizeBytes: asset.size,
              };
            }
          }
        }

        if (active) {
          setRelease({
            tagName: tag,
            publishedAt: json.published_at ? json.published_at.slice(0, 10) : FALLBACK_DATE,
            htmlUrl: json.html_url || RELEASES_LATEST_URL,
            isFallback: false,
            assets: mappedAssets,
          });
        }
      } catch {
        // Keep clean static fallback on network timeout or rate limit
      } finally {
        window.clearTimeout(timeoutId);
        if (active) setLoading(false);
      }
    }

    fetchLatest();

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return { release, loading };
}
