import { Check, Copy, Download, FileArchive, Package } from 'lucide-react';
import { useState } from 'react';
import type { ApkAbi, ParsedAsset } from '../types/github';
import { ABI_METADATA, formatBytes, formatNumber } from '../utils/apkHelper';

interface AssetRowProps {
  asset: ParsedAsset;
}

const ABI_BADGE_STYLES: Record<ApkAbi, string> = {
  'arm64-v8a':
    'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  universal:
    'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  'armeabi-v7a':
    'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300',
  x86_64:
    'bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300',
  x86: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  other:
    'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
};

export function AssetRow({ asset }: AssetRowProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(asset.browser_download_url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  const abiMeta = ABI_METADATA[asset.abi];

  return (
    <div className="flex flex-col gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 transition hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-slate-700">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          {asset.isApk ? (
            <Package className="h-4 w-4 shrink-0 text-amber-500" />
          ) : (
            <FileArchive className="h-4 w-4 shrink-0 text-slate-400" />
          )}
          <span
            className="min-w-0 flex-1 max-sm:basis-[calc(100%_-_24px)] [overflow-wrap:anywhere] font-mono text-xs font-medium text-slate-900 sm:text-sm dark:text-slate-100"
            title={asset.name}
          >
            {asset.name}
          </span>
          {asset.isApk && (
            <span
              className={`max-sm:ml-6 rounded-md px-2 py-0.5 text-[11px] font-semibold ${ABI_BADGE_STYLES[asset.abi]}`}
              title={abiMeta.recommendedFor}
            >
              {abiMeta.label}
            </span>
          )}
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 pl-6 text-xs text-slate-500 dark:text-slate-400">
          <span>
            Dung lượng:{' '}
            {asset.size > 0 ? formatBytes(asset.size) : 'Không rõ'}
          </span>
          <span>
            Lượt tải:{' '}
            <strong className="font-semibold text-slate-700 dark:text-slate-200">
              {formatNumber(asset.download_count)}
            </strong>
          </span>
        </div>
      </div>

      <div className="flex items-center shrink-0 gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          title="Sao chép liên kết tải trực tiếp"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl max-sm:flex-1 border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-emerald-600 dark:text-emerald-400">
                Đã chép
              </span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Sao chép</span>
            </>
          )}
        </button>

        <a
          href={asset.browser_download_url}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl max-sm:flex-1 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-amber-300 dark:text-stone-950 dark:hover:bg-amber-200"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Tải về</span>
        </a>
      </div>
    </div>
  );
}
