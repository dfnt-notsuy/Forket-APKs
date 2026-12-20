import type { ApkAbi } from '../types/github';

type BrowserHints = {
  platform: string;
  getHighEntropyValues(keys: string[]): Promise<{
    architecture?: string;
    bitness?: string;
    platformVersion?: string;
  }>;
};

export async function detectDevice(): Promise<{ abi?: ApkAbi; unsupported?: boolean; message: string }> {
  const hints = (navigator as Navigator & { userAgentData?: BrowserHints }).userAgentData;
  const ua = navigator.userAgent;
  if (hints?.platform ? hints.platform !== 'Android' : !/Android/i.test(ua)) {
    return { message: 'Mở trang trên thiết bị Android cần cài để kiểm tra kiến trúc.' };
  }

  try {
    const info = await hints?.getHighEntropyValues(['architecture', 'bitness', 'platformVersion']);
    // Reduced Android user agents can report Android 10 on newer devices.
    const version = Number(info?.platformVersion?.split('.')[0]);
    if (version > 0 && version < 12) {
      return { unsupported: true, message: `Trình duyệt báo Android ${version}. Forket yêu cầu Android 12 trở lên.` };
    }
    const key = info?.architecture + ':' + info?.bitness;
    const variants = new Map<string, ApkAbi>([
      ['arm:64', 'arm64-v8a'], ['arm:32', 'armeabi-v7a'],
      ['x86:64', 'x86_64'], ['x86:32', 'x86'],
    ]);
    const abi = variants.get(key);
    if (abi) return { abi, message: 'Theo thông tin kiến trúc từ trình duyệt.' };
  } catch {
    // Some browsers restrict access to client hints.
  }
  return { message: 'Trình duyệt chưa cung cấp đủ thông tin về chip.' };
}
