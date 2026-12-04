import { Search, X } from 'lucide-react';
import type { ApkAbi } from '../types/github';
import { SELECTABLE_ABIS } from '../utils/apkHelper';

export type ReleaseStatusFilter = 'all' | 'stable' | 'prerelease';

interface ReleaseFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: ReleaseStatusFilter;
  onStatusFilterChange: (value: ReleaseStatusFilter) => void;
  abiFilter: ApkAbi | 'all';
  onAbiFilterChange: (value: ApkAbi | 'all') => void;
  totalMatched: number;
  totalReleases: number;
}

export function ReleaseFilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  abiFilter,
  onAbiFilterChange,
  totalMatched,
  totalReleases,
}: ReleaseFilterBarProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm theo phiên bản (vd: v2.0.0) hoặc nội dung cập nhật..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-white dark:focus:bg-slate-900"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Xóa tìm kiếm"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800/80">
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'stable', label: 'Ổn định' },
                { id: 'prerelease', label: 'Thử nghiệm' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onStatusFilterChange(opt.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  statusFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <select
            value={abiFilter}
            onChange={(e) => onAbiFilterChange(e.target.value as ApkAbi | 'all')}
            aria-label="Lọc theo kiến trúc APK"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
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

      <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>
          Hiển thị <strong className="text-slate-800 dark:text-slate-200">{totalMatched}</strong> / {totalReleases} phiên bản
        </span>
      </div>
    </section>
  );
}
