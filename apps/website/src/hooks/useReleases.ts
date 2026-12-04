import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  fetchGitHubReleases,
  fetchRepoStars,
} from '../services/githubReleases';
import type { ParsedRelease, ReleaseStats } from '../types/github';
import { computeReleaseStats } from '../utils/apkHelper';

interface UseReleasesState {
  releases: ParsedRelease[];
  stats: ReleaseStats;
  repoStars: number | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  warning: string | null;
  fromCache: boolean;
  cachedAt: number | null;
  refresh: () => Promise<void>;
}

export function useReleases(): UseReleasesState {
  const [releases, setReleases] = useState<ParsedRelease[]>([]);
  const [repoStars, setRepoStars] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [fromCache, setFromCache] = useState(false);
  const [cachedAt, setCachedAt] = useState<number | null>(null);

  const load = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const [releasesRes, starsRes] = await Promise.allSettled([
        fetchGitHubReleases(forceRefresh),
        fetchRepoStars(forceRefresh),
      ]);

      if (starsRes.status === 'fulfilled' && starsRes.value !== null) {
        setRepoStars(starsRes.value);
      }

      if (releasesRes.status === 'fulfilled') {
        const result = releasesRes.value;
        setReleases(result.releases);
        setFromCache(result.fromCache);
        setCachedAt(result.cachedAt);
        setWarning(result.warning);
      } else {
        throw releasesRes.reason;
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Đã xảy ra lỗi khi tải danh sách phiên bản.';
      setError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  const refresh = useCallback(async () => {
    await load(true);
  }, [load]);

  const stats = useMemo(() => computeReleaseStats(releases), [releases]);

  return {
    releases,
    stats,
    repoStars,
    loading,
    refreshing,
    error,
    warning,
    fromCache,
    cachedAt,
    refresh,
  };
}
