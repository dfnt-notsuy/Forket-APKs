import githubLogo from '../assets/github.svg';
import { github } from '../config';
import { SupportMenu } from './Support';
import { Moon, Star, Sun } from 'lucide-react';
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
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <img src="/favicon.svg?v=robot" alt="" width="38" height="38" />
          <a href="#intro" className="text-xl sm:text-2xl font-extrabold tracking-tight">Forket</a>
        </div>

        <div className="flex items-center gap-2.5">

          <a
            href={github.repo}
            target="_blank"
            rel="noreferrer"
            title="Star repo Forket-APKs trên GitHub"
            className="hidden sm:inline-flex items-center h-10 gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 text-sm font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
          >
            <Star className="size-4 fill-amber-400 text-amber-500" />
            <span className="hidden sm:inline">Star</span>
            {repoStars !== null && (
              <span className="rounded-md bg-white/80 px-1.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-slate-900/80 dark:text-amber-200">
                {formatNumber(repoStars)}
              </span>
            )}
          </a>

          <a
            href={github.releases}
            target="_blank"
            rel="noreferrer"
            title="Mở trên GitHub Releases"
            className="hidden sm:inline-flex items-center h-10 gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <img src={githubLogo} alt="" className="size-4 dark:invert" />
            <span className="hidden md:inline">GitHub</span>
          </a>

          <SupportMenu />
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Chuyển giao diện sáng/tối"
            className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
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
