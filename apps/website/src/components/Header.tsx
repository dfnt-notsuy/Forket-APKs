import { ExternalLink, Moon, Send, Smartphone, Star, Sun } from 'lucide-react';
import { GITHUB_RELEASES_URL, GITHUB_REPO_URL } from '../services/githubReleases';
import { formatNumber } from '../utils/apkHelper';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  repoStars: number | null;
}

export function Header({
  darkMode,
  onToggleDarkMode,
  repoStars,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm shadow-amber-500/25">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white">
                Forket for Android
              </h1>
              <span className="hidden rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 sm:inline-block dark:bg-amber-500/15 dark:text-amber-300">
                Android 12+
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://t.me/Forket_Android"
            target="_blank"
            rel="noreferrer"
            title="Kênh Telegram Forket"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Send className="h-3.5 w-3.5 text-sky-500" />
            <span className="hidden md:inline">Telegram</span>
          </a>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            title="Star repo Forket-APKs trên GitHub"
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
            <span>Star</span>
            {repoStars !== null && (
              <span className="rounded-md bg-white/80 px-1.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-slate-900/80 dark:text-amber-200">
                {formatNumber(repoStars)}
              </span>
            )}
          </a>

          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            title="Mở trên GitHub Releases"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden md:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Chuyển giao diện sáng/tối"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
