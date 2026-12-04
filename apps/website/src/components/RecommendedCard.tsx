import { CheckCircle2, Cpu, Download, Info, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { ApkAbi, ParsedRelease } from '../types/github';
import {
  ABI_METADATA,
  SELECTABLE_ABIS,
  formatBytes,
  formatDate,
  formatNumber,
} from '../utils/apkHelper';

interface RecommendedCardProps {
  release: ParsedRelease;
}

export function RecommendedCard({ release }: RecommendedCardProps) {
  const [selectedAbi, setSelectedAbi] = useState<ApkAbi>('arm64-v8a');

  const matchedAsset =
    release.apkAssets.find((a) => a.abi === selectedAbi) ??
    release.apkAssets.find((a) => a.abi === 'universal') ??
    release.apkAssets[0];

  const isExactMatch = matchedAsset?.abi === selectedAbi;
  const abiInfo = ABI_METADATA[selectedAbi];

  return (
    <section className="overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-orange-50/70 p-5 shadow-sm sm:p-6 dark:border-amber-500/25 dark:from-amber-950/30 dark:via-slate-900 dark:to-slate-900">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-3 lg:max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5" />
              Phiên bản đề xuất
            </span>
            <span className="rounded-full bg-slate-900/5 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200">
              {release.tag_name}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Phát hành: {formatDate(release.published_at ?? release.created_at)}
            </span>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              {release.name || `Forket ${release.tag_name}`}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Chọn kiến trúc thiết bị bên dưới để tải đúng tệp APK phù hợp nhất.
              Phiên bản này hiện có{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                {formatNumber(release.totalDownloads)}
              </strong>{' '}
              lượt tải.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <Cpu className="h-3.5 w-3.5" />
              Chọn kiến trúc thiết bị (ABI)
            </div>
            <div className="flex flex-wrap gap-2">
              {SELECTABLE_ABIS.map((abi) => {
                const active = selectedAbi === abi;
                const available = release.apkAssets.some((a) => a.abi === abi);
                return (
                  <button
                    key={abi}
                    type="button"
                    onClick={() => setSelectedAbi(abi)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-amber-500 bg-amber-500 text-white shadow-xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50/50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-amber-500/50'
                    } ${!available ? 'opacity-60' : ''}`}
                  >
                    <span>{abi}</span>
                    {ABI_METADATA[abi].recommended && (
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          active ? 'text-white' : 'text-emerald-500'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-white/80 px-3 py-2 text-xs text-slate-600 ring-1 ring-slate-200/70 dark:bg-slate-800/60 dark:text-slate-300 dark:ring-slate-700/70">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
              <div>
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {abiInfo.shortDesc}:
                </span>{' '}
                {abiInfo.recommendedFor}
              </div>
            </div>
          </div>
        </div>

        {matchedAsset ? (
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs lg:w-80 dark:border-slate-700 dark:bg-slate-900">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                  {matchedAsset.abi}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {matchedAsset.size > 0
                    ? formatBytes(matchedAsset.size)
                    : 'APK'}
                </span>
              </div>

              <p
                className="mt-2 truncate font-mono text-xs font-medium text-slate-800 dark:text-slate-200"
                title={matchedAsset.name}
              >
                {matchedAsset.name}
              </p>

              {!isExactMatch && (
                <p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">
                  Không có bản {selectedAbi} riêng, đã chọn bản thay thế phù hợp.
                </p>
              )}

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Lượt tải file này:{' '}
                <strong className="text-slate-800 dark:text-slate-200">
                  {formatNumber(matchedAsset.download_count)}
                </strong>
              </p>
            </div>

            <a
              href={matchedAsset.browser_download_url}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-amber-500/25 transition hover:bg-amber-600 active:scale-[0.99]"
            >
              <Download className="h-4 w-4" />
              Tải APK ngay
            </a>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
            Phiên bản này chưa có tệp APK đính kèm.
          </div>
        )}
      </div>
    </section>
  );
}
