import type {
  FetchReleasesResult,
  GitHubAsset,
  GitHubRelease,
} from '../types/github';
import { parseReleases } from '../utils/apkHelper';

export const GITHUB_OWNER = 'dfnt-notsuy';
export const GITHUB_REPO = 'Forket-APKs';
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const GITHUB_ISSUES_URL = `${GITHUB_REPO_URL}/issues`;
const REPO_API_URL = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}`;
const API_URL = `${REPO_API_URL}/releases?per_page=100`;
const RAW_VERSION_URL = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/main/version.json`;

const CACHE_KEY = 'forket_apks_releases_cache_v1';
const STARS_CACHE_KEY = 'forket_apks_stars_cache_v1';
const TOKEN_KEY = 'forket_apks_github_token_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

interface CachedPayload {
  timestamp: number;
  data: GitHubRelease[];
}

interface VersionJsonFallback {
  latest_version: string;
  tag: string;
  published_at: string;
  apk_assets: Record<string, string>;
}

export function getSavedGitHubToken(): string {
  try {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (saved && saved.trim()) return saved.trim();
  } catch {
    // Ignore storage errors
  }
  const envToken = import.meta.env.VITE_GITHUB_TOKEN as string | undefined;
  return envToken?.trim() ?? '';
}

export function saveGitHubToken(token: string): void {
  try {
    const trimmed = token.trim();
    if (trimmed) {
      localStorage.setItem(TOKEN_KEY, trimmed);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function readCache(): CachedPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (!Array.isArray(parsed.data) || typeof parsed.timestamp !== 'number') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(data: GitHubRelease[]): number {
  const timestamp = Date.now();
  try {
    const payload: CachedPayload = { timestamp, data };
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / private mode errors
  }
  return timestamp;
}

function formatResetTime(resetHeader: string | null): string | null {
  if (!resetHeader) return null;
  const epochSec = Number(resetHeader);
  if (!Number.isFinite(epochSec)) return null;
  const date = new Date(epochSec * 1000);
  return new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

async function fetchStaticSnapshot(): Promise<GitHubRelease[] | null> {
  try {
    const res = await fetch('./releases.json');
    if (!res.ok) return null;
    const data = (await res.json()) as GitHubRelease[];
    return Array.isArray(data) && data.length > 0 ? data : null;
  } catch {
    return null;
  }
}

async function fetchVersionJsonFallback(): Promise<GitHubRelease[] | null> {
  try {
    const res = await fetch(RAW_VERSION_URL);
    if (!res.ok) return null;
    const v = (await res.json()) as VersionJsonFallback;
    if (!v?.tag || !v?.apk_assets) return null;

    const assets: GitHubAsset[] = Object.entries(v.apk_assets).map(
      ([, filename], idx) => ({
        id: idx + 1,
        name: filename,
        size: 0,
        download_count: 0,
        browser_download_url: `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/download/${encodeURIComponent(v.tag)}/${encodeURIComponent(filename)}`,
        content_type: 'application/vnd.android.package-archive',
        updated_at: v.published_at ?? new Date().toISOString(),
      }),
    );

    const release: GitHubRelease = {
      id: 1,
      tag_name: v.tag,
      name: `Forket ${v.latest_version || v.tag}`,
      body: null,
      draft: false,
      prerelease: false,
      published_at: v.published_at ?? null,
      created_at: v.published_at ?? new Date().toISOString(),
      html_url: `${GITHUB_RELEASES_URL}/tag/${encodeURIComponent(v.tag)}`,
      assets,
    };

    return [release];
  } catch {
    return null;
  }
}

async function resolveFallback(
  reason: string,
  cached: CachedPayload | null,
  rateLimitRemaining: number | null,
  rateLimitReset: number | null,
): Promise<FetchReleasesResult | null> {
  if (cached) {
    return {
      releases: parseReleases(cached.data),
      fromCache: true,
      cachedAt: cached.timestamp,
      rateLimitRemaining,
      rateLimitReset,
      warning: `${reason} Đang hiển thị dữ liệu đã lưu tạm trước đó.`,
    };
  }

  const snapshot = await fetchStaticSnapshot();
  if (snapshot) {
    return {
      releases: parseReleases(snapshot),
      fromCache: true,
      cachedAt: Date.now(),
      rateLimitRemaining,
      rateLimitReset,
      warning: `${reason} Đang hiển thị bản sao lưu tĩnh (có thể chưa cập nhật lượt tải mới nhất).`,
    };
  }

  const versionFallback = await fetchVersionJsonFallback();
  if (versionFallback) {
    return {
      releases: parseReleases(versionFallback),
      fromCache: true,
      cachedAt: Date.now(),
      rateLimitRemaining,
      rateLimitReset,
      warning: `${reason} Đang hiển thị bản mới nhất từ version.json (tạm ẩn số lượt tải và các bản cũ).`,
    };
  }

  return null;
}

export async function fetchGitHubReleases(
  forceRefresh = false,
): Promise<FetchReleasesResult> {
  const cached = readCache();
  const now = Date.now();

  if (!forceRefresh && cached && now - cached.timestamp < CACHE_TTL_MS) {
    return {
      releases: parseReleases(cached.data),
      fromCache: true,
      cachedAt: cached.timestamp,
      rateLimitRemaining: null,
      rateLimitReset: null,
      warning: null,
    };
  }

  const token = getSavedGitHubToken();
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(API_URL, { headers });

    const remainingHeader = response.headers.get('X-RateLimit-Remaining');
    const resetHeader = response.headers.get('X-RateLimit-Reset');
    const rateLimitRemaining =
      remainingHeader !== null ? Number(remainingHeader) : null;
    const rateLimitReset = resetHeader !== null ? Number(resetHeader) : null;

    if (!response.ok) {
      const isRateLimited =
        response.status === 403 || response.status === 429;
      const resetTime = formatResetTime(resetHeader);
      const errMsg = isRateLimited
        ? `GitHub API đang giới hạn lượt truy cập cho IP của bạn${resetTime ? ` (đặt lại lúc ${resetTime})` : ''}.`
        : `Không thể tải dữ liệu từ GitHub (HTTP ${response.status}).`;

      const fallback = await resolveFallback(
        errMsg,
        cached,
        rateLimitRemaining,
        rateLimitReset,
      );
      if (fallback) return fallback;

      throw new Error(errMsg);
    }

    const data = (await response.json()) as GitHubRelease[];
    const savedAt = writeCache(data);

    return {
      releases: parseReleases(data),
      fromCache: false,
      cachedAt: savedAt,
      rateLimitRemaining,
      rateLimitReset,
      warning: null,
    };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Lỗi kết nối tới GitHub.';
    const fallback = await resolveFallback(message, cached, null, null);
    if (fallback) return fallback;
    throw err;
  }
}

interface StarsCachePayload {
  timestamp: number;
  stars: number;
}

export async function fetchRepoStars(
  forceRefresh = false,
): Promise<number | null> {
  let cachedStars: StarsCachePayload | null = null;
  try {
    const raw = localStorage.getItem(STARS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StarsCachePayload;
      if (
        typeof parsed.stars === 'number' &&
        typeof parsed.timestamp === 'number'
      ) {
        cachedStars = parsed;
      }
    }
  } catch {
    // Ignore storage errors
  }

  if (
    !forceRefresh &&
    cachedStars &&
    Date.now() - cachedStars.timestamp < CACHE_TTL_MS
  ) {
    return cachedStars.stars;
  }

  const token = getSavedGitHubToken();
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(REPO_API_URL, { headers });
    if (!res.ok) {
      return cachedStars?.stars ?? null;
    }
    const data = (await res.json()) as { stargazers_count?: number };
    if (typeof data.stargazers_count === 'number') {
      try {
        localStorage.setItem(
          STARS_CACHE_KEY,
          JSON.stringify({
            timestamp: Date.now(),
            stars: data.stargazers_count,
          }),
        );
      } catch {
        // Ignore storage errors
      }
      return data.stargazers_count;
    }
    return cachedStars?.stars ?? null;
  } catch {
    return cachedStars?.stars ?? null;
  }
}
