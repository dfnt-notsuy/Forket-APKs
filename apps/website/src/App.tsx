import { FeatureGallery } from "./components/FeatureGallery";
import { Introduction } from './components/Introduction';
import { github } from './config';
import { SupportBanner } from './components/Support';
import {
  AlertCircle,
  Clock,
  Cpu,
  ExternalLink,
  KeyRound,
  RefreshCw,
  Tag,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RecommendedCard } from './components/RecommendedCard';
import { ReleaseCard } from './components/ReleaseCard';
import { StatsOverview } from './components/StatsOverview';
import { useReleases } from './hooks/useReleases';
import {
  getSavedGitHubToken,
  saveGitHubToken,
} from './services/githubReleases';
import type { ApkAbi } from './types/github';
import {
  SELECTABLE_ABIS,
  formatDate,
  formatNumber,
} from './utils/apkHelper';

const THEME_KEY = 'forket_website_theme';

function getInitialDarkMode(): boolean {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Ignore storage access errors
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(getInitialDarkMode);
  const [selectedReleaseId, setSelectedReleaseId] = useState<number | null>(
    null,
  );
  const [abiFilter, setAbiFilter] = useState<ApkAbi | 'all'>('all');
  const [showTokenBox, setShowTokenBox] = useState(false);
  const [tokenInput, setTokenInput] = useState(() => getSavedGitHubToken());

  const {
    releases,
    stats,
    repoStars,
    loading,
    error,
    warning,
    fromCache,
    cachedAt,
    refresh,
  } = useReleases();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  const latestRelease = useMemo(
    () => releases.find((r) => r.isLatest) ?? releases[0] ?? null,
    [releases],
  );

  const activeRelease = useMemo(() => {
    if (releases.length === 0) return null;
    if (selectedReleaseId !== null) {
      const found = releases.find((r) => r.id === selectedReleaseId);
      if (found) return found;
    }
    return latestRelease;
  }, [releases, selectedReleaseId, latestRelease]);

  // A direct fragment link can arrive before the releases finish loading.
  const versionsReady = !loading && !error && !!activeRelease;
  useEffect(() => {
    if (versionsReady && window.location.hash === '#versions') {
      document.getElementById('versions')?.scrollIntoView({ block: 'start' });
    }
  }, [versionsReady]);

  const cachedTimeLabel = useMemo(() => {
    if (!cachedAt) return null;
    return new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(new Date(cachedAt));
  }, [cachedAt]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        repoStars={repoStars}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-4 px-3 py-3 min-[375px]:px-4 sm:space-y-5 sm:py-7 sm:px-6">
        <Introduction />
        <FeatureGallery />
        <section id="download" aria-label="Tải Forket" className="scroll-mt-24 space-y-5">
          {warning && (
            <div className="space-y-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <span>{warning}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTokenBox((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-500/40 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800"
                >
                  <KeyRound className="h-3 w-3" />
                  <span>{showTokenBox ? 'Ẩn' : 'Dùng GitHub Token'}</span>
                </button>
              </div>

              {showTokenBox && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    saveGitHubToken(tokenInput);
                    setShowTokenBox(false);
                    void refresh();
                  }}
                  className="flex flex-col gap-2 pt-1 sm:flex-row"
                >
                  <input
                    type="password"
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    placeholder="Dán GitHub Personal Access Token (tăng lên 5.000 req/giờ)..."
                    className="flex-1 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-600"
                    >
                      Lưu &amp; Tải lại
                    </button>
                    {getSavedGitHubToken() && (
                      <button
                        type="button"
                        onClick={() => {
                          setTokenInput('');
                          saveGitHubToken('');
                          void refresh();
                        }}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        Xóa token
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          )}

          {loading ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                  />
                ))}
              </div>
              <div className="h-56 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
              <div className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center dark:border-rose-500/30 dark:bg-rose-950/20">
              <AlertCircle className="mx-auto h-8 w-8 text-rose-500" />
              <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                Không thể tải danh sách phiên bản
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {error}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => void refresh()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-600"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Thử lại</span>
                </button>
                <a
                  href={github.releases}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Mở GitHub Releases</span>
                </a>
              </div>
            </div>
          ) : (
            <>
              {latestRelease && <RecommendedCard release={latestRelease} />}


              <StatsOverview stats={stats} />

              {activeRelease && (
                <section id="versions" className="scroll-mt-24 space-y-4 pt-2">
                  <h2 className="text-2xl font-bold tracking-tight">Lịch sử phiên bản</h2>
                  <div className="flex flex-col gap-4 rounded-[22px] border border-slate-200 bg-white p-4 shadow-xs sm:p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
                      <label
                        htmlFor="release-select"
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        <Tag className="h-3.5 w-3.5 text-amber-500" />
                        <span>Chọn phiên bản:</span>
                      </label>
                      <select
                        id="release-select"
                        value={activeRelease.id}
                        onChange={(e) =>
                          setSelectedReleaseId(Number(e.target.value))
                        }
                        className="w-full min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                      >
                        {releases.map((release) => {
                          const badge = release.isLatest
                            ? ' (Mới nhất)'
                            : release.prerelease
                              ? ' (Thử nghiệm)'
                              : '';
                          const dateStr = formatDate(
                            release.published_at ?? release.created_at,
                          );
                          return (
                            <option key={release.id} value={release.id}>
                              {release.tag_name}
                              {badge} — {dateStr} ·{' '}
                              {formatNumber(release.totalDownloads)} lượt tải
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <Cpu className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <select
                        value={abiFilter}
                        onChange={(e) =>
                          setAbiFilter(e.target.value as ApkAbi | 'all')
                        }
                        aria-label="Lọc theo kiến trúc APK"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-medium text-slate-700 focus:border-amber-500 focus:outline-none sm:w-auto dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <option value="all">Mọi kiến trúc</option>
                        {SELECTABLE_ABIS.map((abi) => (
                          <option key={abi} value={abi}>
                            {abi}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {cachedTimeLabel && (
                    <div className="flex items-center justify-end gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
                      <Clock className="h-3 w-3" />
                      <span>
                        {fromCache ? 'Dữ liệu cache lúc' : 'Cập nhật lúc'}{' '}
                        {cachedTimeLabel}
                      </span>
                    </div>
                  )}

                  <ReleaseCard
                    key={activeRelease.id}
                    release={activeRelease}
                    abiFilter={abiFilter}
                    defaultExpandedNotes={true}
                  />
                </section>
              )}
            </>
          )}
        </section>
        <SupportBanner />
      </main>

      <Footer />
    </div>
  );
}

export default App;
