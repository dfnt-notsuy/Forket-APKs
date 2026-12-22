import telegram from '../assets/telegram.svg';
import discord from '../assets/discord.svg';
import messenger from '../assets/messenger.svg';
import { community, github } from '../config';
import { AlertTriangle, Bug } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200 bg-white/70 py-8 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
          <div className="mb-2 flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <span>Lưu ý khi tải &amp; cài đặt APK</span>
          </div>
          <ul className="list-disc space-y-1 pl-5">
            <li>Yêu cầu hệ điều hành Android 12 trở lên.</li>
            <li>
              Nếu không rõ kiến trúc CPU của máy, hãy ưu tiên thử{' '}
              <code>arm64-v8a</code> trước, hoặc dùng bản <code>universal</code>.
            </li>
            <li>
              Android chỉ cho phép cập nhật đè trực tiếp nếu bản mới được ký
              bằng cùng khóa với bản đang cài trên máy.
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            Forket được phát triển trong dự án Locket Dio · Dữ liệu lấy trực
            tiếp từ GitHub Releases.
          </p>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:gap-5">
            <a
              href={github.issues}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <Bug className="h-3.5 w-3.5" />
              <span>Báo lỗi / Góp ý</span>
            </a>
            <a
              href={community.telegramChannel}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <img src={telegram} alt="" className="size-4 object-contain" />
              <span>Kênh Telegram</span>
            </a>
            <a
              href={community.telegramGroup}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <img src={telegram} alt="" className="size-4 object-contain" />
              <span>Nhóm Telegram</span>
            </a>
            <a
              href={community.discord}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <img src={discord} alt="" className="size-4 object-contain" />
              <span>Nhóm Discord</span>
            </a>
            <a
              href={community.messenger}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-slate-800 dark:hover:text-slate-200"
            >
              <img src={messenger} alt="" className="size-4 object-contain" />
              <span>Nhóm Messenger</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
