export type Language = 'zh' | 'en';
export type Theme = 'light' | 'dark';
export type PenguinMood = 'bull' | 'bear';
export type VisitorOS = 'macos-arm64' | 'macos-x64' | 'windows' | 'linux';
export type InstallTabId = 'installer' | 'homebrew' | 'npm' | 'source';
export type VideoQuality = 'sd' | 'hd';

export interface ScreenshotItem {
  id: string;
  src: string;
  title: Record<Language, string>;
  caption: Record<Language, string>;
  category: Record<Language, string>;
}

export interface LightboxMedia {
  type: 'image' | 'video';
  index?: number;
}

export interface ReleaseAssetInfo {
  platformKey: VisitorOS;
  name: string;
  downloadUrl: string;
  sizeBytes?: number;
}

export interface GitHubReleaseData {
  tagName: string;
  publishedAt: string;
  htmlUrl: string;
  isFallback: boolean;
  assets: Record<VisitorOS, ReleaseAssetInfo>;
}
