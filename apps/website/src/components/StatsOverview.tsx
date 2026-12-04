import { Cpu, Download, Layers, Tag } from 'lucide-react';
import type { ApkAbi, ReleaseStats } from '../types/github';
import { formatNumber, formatRelativeDate } from '../utils/apkHelper';

interface StatsOverviewProps {
  stats: ReleaseStats;
}

export function StatsOverview({ stats }: StatsOverviewProps) {
  const topAbiEntry = (
    Object.entries(stats.abiTotals) as [ApkAbi, number][]
  )
    .filter(([abi]) => abi !== 'other')
    .sort((a, b) => b[1] - a[1])[0];

  const cards = [
    {
      label: 'Tổng lượt tải',
      value: formatNumber(stats.totalDownloads),
      sub: 'Cộng dồn mọi phiên bản & file',
      icon: Download,
      accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10',
    },
    {
      label: 'Phiên bản mới nhất',
      value: stats.latestVersion ?? '—',
      sub: stats.latestPublishedAt
        ? formatRelativeDate(stats.latestPublishedAt)
        : 'Chưa có dữ liệu',
      icon: Tag,
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10',
    },
    {
      label: 'Tổng số phiên bản',
      value: formatNumber(stats.totalReleases),
      sub: `${stats.stableReleases} ổn định · ${stats.prereleases} thử nghiệm`,
      icon: Layers,
      accent: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10',
    },
    {
      label: 'Biến thể phổ biến nhất',
      value: topAbiEntry && topAbiEntry[1] > 0 ? topAbiEntry[0] : '—',
      sub:
        topAbiEntry && topAbiEntry[1] > 0
          ? `${formatNumber(topAbiEntry[1])} lượt tải`
          : 'Chưa có thống kê',
      icon: Cpu,
      accent: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-500/10',
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </span>
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${card.accent}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-2 truncate text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
              {card.value}
            </div>
            <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
              {card.sub}
            </p>
          </div>
        );
      })}
    </section>
  );
}
