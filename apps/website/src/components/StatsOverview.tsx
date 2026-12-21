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
      sub: 'Tất cả phiên bản',
      icon: Download,
      accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10',
    },
    {
      label: 'Bản mới nhất',
      value: stats.latestVersion ?? '—',
      sub: stats.latestPublishedAt
        ? formatRelativeDate(stats.latestPublishedAt)
        : 'Chưa có dữ liệu',
      icon: Tag,
      accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10',
    },
    {
      label: 'Số phiên bản',
      value: formatNumber(stats.totalReleases),
      sub: `${stats.stableReleases} ổn định · ${stats.prereleases} thử nghiệm`,
      icon: Layers,
      accent: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-500/10',
    },
    {
      label: 'ABI phổ biến',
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
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-slate-200 bg-slate-200 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="min-w-0 bg-white p-3 sm:px-6 sm:py-5 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </span>
              <span
                className={`inline-flex size-7 sm:size-8 shrink-0 items-center justify-center rounded-lg ${card.accent}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-2 break-words text-lg font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
              {card.value}
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {card.sub}
            </p>
          </div>
        );
      })}
    </section>
  );
}
