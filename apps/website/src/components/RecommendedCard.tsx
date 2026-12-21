import { ArrowDown, Download, FileArchive } from 'lucide-react';
import { useEffect, useState } from 'react';
import { detectDevice } from '../utils/deviceAbi';
import type { ApkAbi, ParsedRelease } from '../types/github';
import { ABI_METADATA, SELECTABLE_ABIS, formatBytes, formatDate } from '../utils/apkHelper';

export function RecommendedCard({ release }: { release: ParsedRelease }) {
  const [choice, setChoice] = useState<ApkAbi | null>(null);
  const [device, setDevice] = useState<Awaited<ReturnType<typeof detectDevice>>>();
  useEffect(() => {
    let active = true;
    void detectDevice().then(result => {
      if (active) setDevice(result);
    });
    return () => { active = false; };
  }, []);

  const assets = release.apkAssets;
  const match = assets.find(a => a.abi === device?.abi);
  const universal = assets.find(a => a.abi === 'universal');
  const asset = assets.find(a => a.abi === choice) ?? match ?? (device && !device.unsupported ? universal : undefined);
  const reason = device?.abi && !match
    ? `Phiên bản này không có tệp riêng cho ${device.abi}.`
    : device?.message;
  const options = [...SELECTABLE_ABIS, 'other' as const].filter(abi =>
    assets.some(a => a.abi === abi));

  return (
    <section className="download-hero">
      <img src="/robot-3d.webp" width="880" height="880" alt="" className="mascot" />
      <div className="relative">
        <div className="hero-meta flex flex-wrap items-center gap-3 text-xs font-medium">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-1.5 font-bold">
            <span className="size-2 rounded-full bg-green-600" />
            {release.prerelease ? 'Thử nghiệm' : 'Mới nhất'} · {release.tag_name}
          </span>
          <span>{formatDate(release.published_at ?? release.created_at)}</span>
        </div>
        <h2 className="mt-4 text-[clamp(1.65rem,7.8vw,2.2rem)] sm:text-[clamp(2rem,4.3vw,3.65rem)] leading-tight font-extrabold tracking-[-.055em]">Forket cho Android</h2>
        <p className="mt-2 text-sm sm:text-base">Chọn bản APK cho thiết bị Android 12+.</p>
        {assets.length > 0 ? (
          <>
            <div role="group" aria-label="Kiến trúc thiết bị" className="abi-options mt-6 flex flex-wrap gap-2.5">
              {options.map(abi => (
                <button key={abi} data-abi={abi} aria-pressed={abi === asset?.abi} onClick={() => setChoice(abi)}
                  className="inline-flex min-h-10 items-center justify-center rounded-xl border border-amber-900/15 bg-white/50 px-3.5 text-[13px] font-semibold transition hover:bg-white aria-pressed:border-stone-800 aria-pressed:bg-stone-800 aria-pressed:text-white max-sm:grow">
                  {ABI_METADATA[abi].label}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="mt-4 text-[13px] leading-5 text-stone-700">
              <p>
                {match && <strong>Gợi ý cài {match.abi}. </strong>}
                {reason ?? 'Đang kiểm tra thiết bị…'}
              </p>
              {asset ? (
                <>
                  {!choice && !match && universal && <p>Bản universal dùng được cho nhiều kiến trúc.</p>}
                  {choice && <p>{ABI_METADATA[asset.abi].recommendedFor}</p>}
                  <p className="mt-3 flex items-center gap-2 font-semibold [overflow-wrap:anywhere]"><FileArchive size={16} className="shrink-0" />{asset.name}</p>
                </>
              ) : device && !device.unsupported && <p>Hãy chọn kiến trúc của thiết bị để tải APK.</p>}
            </div>
            <div className="hero-actions mt-5 flex flex-wrap items-center gap-3">
              {asset && <a href={asset.browser_download_url} title={asset.name}
                className="inline-flex items-center justify-center min-h-13 gap-2.5 rounded-2xl bg-stone-950 px-4 sm:px-6 text-sm sm:text-base font-bold text-white shadow-sm transition hover:bg-stone-800 max-sm:w-full">
                <Download size={20} /> Tải APK ngay
                {asset.size > 0 && <span className="border-l border-white/30 pl-3 text-sm font-medium text-stone-200">{formatBytes(asset.size)}</span>}
              </a>}
              <a href="#versions" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl border border-stone-900/15 bg-white/35 px-5 text-sm font-semibold transition hover:bg-white/75 max-sm:w-full">Bản khác <ArrowDown size={16}/></a>
            </div>
          </>
        ) : <p className="mt-6">Phiên bản này chưa có tệp APK đính kèm.</p>}
      </div>
    </section>
  );
}
