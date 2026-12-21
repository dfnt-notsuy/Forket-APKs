import { community, github } from '../config';
import { ArrowUpRight, Bug, Github, MessageCircle, MessagesSquare, Send, X } from 'lucide-react';
import { useRef } from 'react';

const links = [
  { icon: Send, title: 'Kênh thông báo', detail: 'Theo dõi bản mới trên Telegram', href: community.telegramChannel },
  { icon: Bug, title: 'Báo lỗi hoặc góp ý', detail: 'Tạo yêu cầu trên GitHub Issues', href: github.issues },
  { icon: Github, title: 'GitHub Releases', detail: 'Xem lịch sử phát hành', href: github.releases },
  { icon: Github, title: 'Forket trên GitHub', detail: 'Xem và đánh dấu sao dự án', href: github.repo },
];

function GroupLinks({ horizontal = false }: { horizontal?: boolean }) {
  const button = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition';
  return (
    <div className={`grid shrink-0 gap-3 ${horizontal ? 'sm:grid-cols-2' : ''}`}>
      <a href={community.telegramGroup} target="_blank" rel="noreferrer"
        className={`${button} bg-sky-700 hover:bg-sky-800`}>
        <Send size={17} /> Nhóm Telegram <ArrowUpRight size={16} />
      </a>
      <a href={community.messenger} target="_blank" rel="noreferrer"
        className={`${button} bg-blue-600 hover:bg-blue-700`}>
        <MessageCircle size={17} /> Nhóm Messenger <ArrowUpRight size={16} />
      </a>
    </div>
  );
}

export function SupportBanner() {
  return (
    <aside className="flex flex-col gap-4 rounded-[22px] border border-sky-100 bg-sky-50/80 p-4 sm:py-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between dark:border-sky-900 dark:bg-sky-950/50">
      <div className="flex items-center gap-4">
        <MessagesSquare className="hidden size-12 shrink-0 rounded-2xl bg-sky-100 p-2.5 text-sky-700 sm:block dark:bg-sky-900 dark:text-sky-300" size={32} />
        <div>
          <h2 className="font-bold sm:text-lg">Cần hỗ trợ cài Forket?</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Hỏi cộng đồng cách chọn APK, cài đặt hoặc xử lý lỗi.</p>
        </div>
      </div>
      <GroupLinks horizontal />
    </aside>
  );
}

export function SupportMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}
        className="inline-flex items-center gap-2 h-10 rounded-xl bg-sky-700 px-3 sm:px-4 text-sm font-bold text-white transition hover:bg-sky-800">
        <MessagesSquare size={18} /> <span className="hidden sm:inline">Nhóm hỗ trợ</span><span className="sm:hidden">Hỗ trợ</span>
      </button>
      <dialog ref={dialog} aria-labelledby="support-title"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="support-menu fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-sm bg-white text-slate-900 shadow-2xl backdrop:bg-slate-950/45 backdrop:backdrop-blur-sm dark:bg-slate-950 dark:text-white">
        <div className="min-h-full p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 id="support-title" className="text-xl font-bold">Hỗ trợ Forket</h2>
            <button type="button" aria-label="Đóng menu hỗ trợ" onClick={() => dialog.current?.close()}
              className="grid size-10 place-items-center rounded-full bg-slate-100 dark:bg-slate-800"><X size={20} /></button>
          </div>
          <div className="my-6 rounded-[22px] bg-sky-50 p-5 dark:bg-sky-950">
            <MessagesSquare size={32} className="mb-4 text-sky-600 dark:text-sky-300" />
            <h3 className="text-lg font-bold">Tham gia nhóm hỗ trợ</h3>
            <p className="mt-1 mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Khi hỏi về lỗi cài đặt, hãy cho biết dòng máy, phiên bản Android và tên tệp APK bạn đã tải.
            </p>
            <GroupLinks />
          </div>
          <nav aria-label="Liên kết cộng đồng">
            {links.map(({ icon: Icon, title, detail, href }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer"
                className="flex items-center gap-4 rounded-xl px-3 py-4 hover:bg-slate-100 dark:hover:bg-slate-900">
                <Icon size={20} />
                <span className="flex-1 text-sm font-semibold">{title}
                  <span className="mt-1 block text-xs font-normal text-slate-500 dark:text-slate-400">{detail}</span>
                </span>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
