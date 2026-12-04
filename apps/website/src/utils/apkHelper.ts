import type {
  ApkAbi,
  GitHubRelease,
  ParsedAsset,
  ParsedRelease,
  ReleaseStats,
} from '../types/github';

export interface AbiMetadata {
  id: ApkAbi;
  label: string;
  shortDesc: string;
  recommendedFor: string;
  recommended?: boolean;
}

export const ABI_METADATA: Record<ApkAbi, AbiMetadata> = {
  'arm64-v8a': {
    id: 'arm64-v8a',
    label: 'arm64-v8a',
    shortDesc: '64-bit ARM (Khuyên dùng)',
    recommendedFor: 'Hầu hết điện thoại Android hiện đại (từ ~2018 trở lại đây).',
    recommended: true,
  },
  'armeabi-v7a': {
    id: 'armeabi-v7a',
    label: 'armeabi-v7a',
    shortDesc: '32-bit ARM',
    recommendedFor: 'Điện thoại Android đời cũ hoặc cấu hình thấp chạy 32-bit.',
  },
  universal: {
    id: 'universal',
    label: 'universal',
    shortDesc: 'Đa kiến trúc (Tất cả thiết bị)',
    recommendedFor: 'Chọn bản này nếu bạn không chắc thiết bị dùng chip gì (file nặng hơn).',
  },
  x86_64: {
    id: 'x86_64',
    label: 'x86_64',
    shortDesc: '64-bit x86',
    recommendedFor: 'Trình giả lập Android trên PC (BlueStacks, LDPlayer...) hoặc máy tính bảng Intel 64-bit.',
  },
  x86: {
    id: 'x86',
    label: 'x86',
    shortDesc: '32-bit x86',
    recommendedFor: 'Trình giả lập hoặc thiết bị Android chạy chip Intel 32-bit.',
  },
  other: {
    id: 'other',
    label: 'Khác',
    shortDesc: 'Tệp bổ sung / biến thể khác',
    recommendedFor: 'Tệp đính kèm khác trong bản phát hành.',
  },
};

export const SELECTABLE_ABIS: ApkAbi[] = [
  'arm64-v8a',
  'universal',
  'armeabi-v7a',
  'x86_64',
  'x86',
];

const ABI_ORDER: Record<ApkAbi, number> = {
  'arm64-v8a': 0,
  universal: 1,
  'armeabi-v7a': 2,
  x86_64: 3,
  x86: 4,
  other: 5,
};

export function isApkFile(filename: string): boolean {
  return filename.toLowerCase().endsWith('.apk');
}

export function detectApkAbi(filename: string): ApkAbi {
  const lower = filename.toLowerCase();
  if (lower.includes('arm64-v8a') || lower.includes('arm64')) return 'arm64-v8a';
  if (lower.includes('armeabi-v7a') || lower.includes('armv7')) return 'armeabi-v7a';
  if (lower.includes('x86_64') || lower.includes('x64')) return 'x86_64';
  if (lower.includes('x86')) return 'x86';
  if (lower.includes('universal')) return 'universal';
  return 'other';
}

export function parseReleases(rawReleases: GitHubRelease[]): ParsedRelease[] {
  const visible = rawReleases.filter((r) => !r.draft);
  const firstStableIndex = visible.findIndex((r) => !r.prerelease);

  return visible.map((release, index) => {
    const parsedAssets: ParsedAsset[] = (release.assets ?? [])
      .map((asset) => ({
        ...asset,
        abi: detectApkAbi(asset.name),
        isApk: isApkFile(asset.name),
      }))
      .sort((a, b) => {
        if (a.isApk !== b.isApk) return a.isApk ? -1 : 1;
        return ABI_ORDER[a.abi] - ABI_ORDER[b.abi];
      });

    const apkAssets = parsedAssets.filter((a) => a.isApk);
    const otherAssets = parsedAssets.filter((a) => !a.isApk);
    const totalDownloads = parsedAssets.reduce(
      (sum, asset) => sum + (asset.download_count || 0),
      0,
    );

    const isLatest =
      firstStableIndex >= 0 ? index === firstStableIndex : index === 0;

    return {
      ...release,
      parsedAssets,
      apkAssets,
      otherAssets,
      totalDownloads,
      isLatest,
    };
  });
}

export function computeReleaseStats(releases: ParsedRelease[]): ReleaseStats {
  const abiTotals: Record<ApkAbi, number> = {
    'arm64-v8a': 0,
    'armeabi-v7a': 0,
    x86_64: 0,
    x86: 0,
    universal: 0,
    other: 0,
  };

  let totalDownloads = 0;
  let stableReleases = 0;
  let prereleases = 0;

  for (const release of releases) {
    totalDownloads += release.totalDownloads;
    if (release.prerelease) {
      prereleases += 1;
    } else {
      stableReleases += 1;
    }
    for (const asset of release.parsedAssets) {
      abiTotals[asset.abi] += asset.download_count || 0;
    }
  }

  const latest = releases.find((r) => r.isLatest) ?? releases[0] ?? null;

  return {
    totalDownloads,
    totalReleases: releases.length,
    stableReleases,
    prereleases,
    latestVersion: latest?.tag_name ?? null,
    latestPublishedAt: latest?.published_at ?? latest?.created_at ?? null,
    abiTotals,
  };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, i);
  return `${value.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('vi-VN').format(value);
}

export function formatDate(isoString: string | null): string {
  if (!isoString) return 'Không rõ';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Không rõ';
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatRelativeDate(isoString: string | null): string {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';

  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Vừa xong';
  if (diffMins < 60) return `${diffMins} phút trước`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} giờ trước`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays} ngày trước`;

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths} tháng trước`;

  const diffYears = Math.floor(diffMonths / 12);
  return `${diffYears} năm trước`;
}
