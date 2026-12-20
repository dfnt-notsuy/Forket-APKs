import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { Suspense, lazy, useState } from 'react';
import type { ApkAbi, ParsedRelease } from '../types/github';
import {
  formatDate,
  formatNumber,
  formatRelativeDate,
} from '../utils/apkHelper';
import { AssetRow } from './AssetRow';

const MarkdownNotes = lazy(() => import('./MarkdownNotes'));

interface ReleaseCardProps {
  release: ParsedRelease;
  abiFilter: ApkAbi | 'all';
  defaultExpandedNotes?: boolean;
}

export function ReleaseCard({
  release,
  abiFilter,
  defaultExpandedNotes = false,
}: ReleaseCardProps) {
  const [notesExpanded, setNotesExpanded] = useState(defaultExpandedNotes);

  const visibleApks =
    abiFilter === 'all'
      ? release.apkAssets
      : release.apkAssets.filter((a) => a.abi === abiFilter);

  const publishedAt = release.published_at ?? release.created_at;
  const hasNotes = Boolean(release.body && release.body.trim().length > 0);

  return (
    <article className="rounded-[22px] border border-slate-200 bg-white p-4 sm:p-6 shadow-xs transition hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {release.name || release.tag_name}
            </h3>

            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {release.tag_name}
            </span>

            {release.isLatest && (
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                Mới nhất
              </span>
            )}

            {release.prerelease && (
              <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-orange-800 dark:bg-orange-500/15 dark:text-orange-300">
                Thử nghiệm (Pre-release)
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {formatDate(publishedAt)}
              {publishedAt && (
                <span className="text-slate-400 dark:text-slate-500">
                  ({formatRelativeDate(publishedAt)})
                </span>
              )}
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Download className="h-3.5 w-3.5 text-amber-500" />
              Tổng lượt tải bản này:{' '}
              <strong className="font-semibold text-slate-800 dark:text-slate-200">
                {formatNumber(release.totalDownloads)}
              </strong>
            </span>
          </div>
        </div>

        <a
          href={release.html_url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 self-start min-h-10 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Xem trên GitHub</span>
        </a>
      </div>

      {hasNotes && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setNotesExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>
              {notesExpanded
                ? 'Thu gọn ghi chú phát hành'
                : 'Xem ghi chú phát hành (Release Notes)'}
            </span>
            {notesExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {notesExpanded && (
            <div className="release-markdown mt-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
              <Suspense
                fallback={
                  <p className="text-xs text-slate-400">
                    Đang tải ghi chú phát hành...
                  </p>
                }
              >
                <MarkdownNotes content={release.body ?? ''} />
              </Suspense>
            </div>
          )}
        </div>
      )}

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span>Tệp APK ({visibleApks.length})</span>
          {abiFilter !== 'all' && visibleApks.length < release.apkAssets.length && (
            <span className="font-normal">
              Đang lọc theo {abiFilter} (ẩn{' '}
              {release.apkAssets.length - visibleApks.length} tệp khác)
            </span>
          )}
        </div>

        {visibleApks.length > 0 ? (
          <div className="space-y-2">
            {visibleApks.map((asset) => (
              <AssetRow key={asset.id} asset={asset} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-slate-200 px-3 py-2.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            Không có tệp APK nào khớp với bộ lọc hiện tại trong phiên bản này.
          </p>
        )}

        {release.otherAssets.length > 0 && abiFilter === 'all' && (
          <div className="pt-2">
            <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Tệp bổ sung ({release.otherAssets.length})
            </p>
            <div className="space-y-2">
              {release.otherAssets.map((asset) => (
                <AssetRow key={asset.id} asset={asset} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
