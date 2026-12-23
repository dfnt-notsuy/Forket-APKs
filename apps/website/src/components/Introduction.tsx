import { ArrowDown, Camera, CalendarDays, Download, PanelsTopLeft } from 'lucide-react';

const features = [
  {
    icon: Camera,
    title: 'Đăng ảnh và video từ thư viện',
    text: 'Chụp ngay hoặc chọn lại ảnh và video trong máy. Chỉnh khung hình, thêm lời nhắn rồi chọn ai được xem.',
  },
  {
    icon: PanelsTopLeft,
    title: 'Tạo khung riêng cho widget',
    text: 'Xem ảnh bạn bè ngay trên màn hình chính Android. Chọn màu viền, bo góc hoặc dùng ảnh PNG của bạn làm khung.',
  },
  {
    icon: CalendarDays,
    title: 'Tìm lại khoảnh khắc của bạn bè',
    text: 'Lọc lịch sử theo người đăng để tìm lại một bức ảnh cũ. Mở lịch hoạt động để xem những ngày bạn đã đăng liên tiếp.',
  },
];

export function Introduction() {
  return (
    <>
      <section id="intro" className="intro-hero scroll-mt-24">
        <img src="/robot-3d.webp" width="880" height="880" alt="" className="mascot" />
        <div className="relative">
          <div className="intro-title">
            <span className="text-xs font-bold tracking-wide">ANDROID 12+</span>
            <h1 className="mt-3 text-balance text-[clamp(1.65rem,4.5vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight">
              Forket cho Android
            </h1>
          </div>
          <p className="mt-4 text-base leading-relaxed sm:text-lg">
            Forket là ứng dụng Android mở rộng cách bạn chia sẻ ảnh và video với bạn bè trên Locket.
            Chọn một đoạn video trong máy để gửi riêng cho nhóm bạn thân, hoặc đặt ảnh bạn bè vào khung tự thiết kế ngay trên màn hình chính.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold">
            <a href="#download" className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-white hover:bg-stone-700">
              <Download size={17} /> Tải Forket
            </a>
            <a href="#features" className="inline-flex items-center gap-1 py-3 hover:underline">
              Xem tính năng <ArrowDown size={16} />
            </a>
          </div>
          <p className="mt-4 text-xs leading-5 text-stone-700">
            Forket là ứng dụng của bên thứ ba, không được Locket bảo trợ.
          </p>
        </div>
      </section>

      <section id="features" className="scroll-mt-24 py-3 sm:py-5">
        <h2 className="text-2xl font-bold tracking-tight">Bạn có thể làm gì với Forket?</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3 md:gap-8">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="flex gap-3 md:flex-col">
              <Icon className="size-10 shrink-0 rounded-xl bg-amber-100 p-2.5 text-amber-900 dark:bg-amber-400/15 dark:text-amber-300" />
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
