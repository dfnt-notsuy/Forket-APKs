export type ApkAbi =
  | 'arm64-v8a'
  | 'armeabi-v7a'
  | 'x86_64'
  | 'x86'
  | 'universal'
  | 'other';

export interface GitHubAsset {
  id: number;
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
  content_type: string;
  updated_at: string;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  created_at: string;
  html_url: string;
  assets: GitHubAsset[];
}

export interface ParsedAsset extends GitHubAsset {
  abi: ApkAbi;
  isApk: boolean;
}

export interface ParsedRelease extends GitHubRelease {
  parsedAssets: ParsedAsset[];
  apkAssets: ParsedAsset[];
  otherAssets: ParsedAsset[];
  totalDownloads: number;
  isLatest: boolean;
}

export interface ReleaseStats {
  totalDownloads: number;
  totalReleases: number;
  stableReleases: number;
  prereleases: number;
  latestVersion: string | null;
  latestPublishedAt: string | null;
  abiTotals: Record<ApkAbi, number>;
}

export interface FetchReleasesResult {
  releases: ParsedRelease[];
  fromCache: boolean;
  cachedAt: number;
  rateLimitRemaining: number | null;
  rateLimitReset: number | null;
  warning: string | null;
}
