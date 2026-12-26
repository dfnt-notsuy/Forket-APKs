import { ChevronLeft, ChevronRight, Pause, Play, Maximize2, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const screens = [
  { id: 'depth', title: 'Chữ sau chủ thể', detail: 'Đặt chữ phía sau nhân vật, rồi chỉnh vị trí, phông và màu chữ.' },
  { id: 'frames', title: 'Khung ảnh & Photobooth', detail: 'Xem thử khung ngay trên camera và lưu mẫu bạn thích.' },
  { id: 'caption', title: 'Caption Studio', detail: 'Thêm thời tiết, bài hát hoặc một cuộc bình chọn vào ảnh.' },
  { id: 'music', title: 'Bài hát trong ảnh', detail: 'Xem tên bài hát và mở nghe trên Spotify hoặc Apple Music.' },
  { id: 'calendar', title: 'Lịch Locket', detail: 'Xem lại ảnh theo ngày và theo dõi chuỗi ngày đăng trong tháng.' },
  { id: 'filters', title: 'Bộ lọc màu', detail: 'Thử màu phim ngay khi chụp hoặc nhập bộ lọc riêng từ tệp .cube.' },
  { id: 'camera', title: 'Camera mùa lễ hội', detail: 'Khám phá giao diện Giáng sinh với tuyết rơi và cây thông quanh nút chụp.' },
];

export function FeatureGallery() {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [viewing, setViewing] = useState(false);
  const [touching, setTouching] = useState(false);

  const [hovered, setHovered] = useState(false);
  const origin = useRef<HTMLImageElement | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const closing = useRef(false);

  function zoom(out: boolean) {
    const image = preview.current;
    if (!image || !origin.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const from = origin.current.getBoundingClientRect();
    const to = image.getBoundingClientRect();
    const x = from.left + from.width / 2 - to.left - to.width / 2;
    const y = from.top + from.height / 2 - to.top - to.height / 2;
    return image.animate([
      { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})` },
      { transform: 'none' },
    ], {
      duration: out ? 250 : 350,
      direction: out ? 'reverse' : 'normal',
      easing: 'cubic-bezier(.22,.8,.3,1)',
    });
  }

  useLayoutEffect(() => {
    if (!viewing) return;
    dialog.current?.showModal();
    zoom(false);
  }, [viewing]);

  async function closePreview() {
    if (closing.current) return;
    closing.current = true;
    dialog.current?.classList.add('closing');
    await zoom(true)?.finished;
    dialog.current?.close();
    dialog.current?.classList.remove('closing');
    closing.current = false;
  }

  function change(step: number) {
    if (!closing.current) setSelected(value => (value + step + screens.length) % screens.length);
  }

  useEffect(() => {
    const row = track.current;
    if (!row || paused || viewing || hovered || touching) return;

    let frame: number;
    let last = performance.now();
    let remainder = 0;
    function advance(now: number) {
      if (!row) return;
      // Keep fractional pixels so the speed stays consistent across refresh rates.
      remainder += Math.min(now - last, 50) * 0.030;
      last = now;
      const pixels = Math.floor(remainder);
      if (pixels > 0) {
        remainder -= pixels;
        const distance = row.children[screens.length].getBoundingClientRect().left
          - row.children[0].getBoundingClientRect().left;
        if (distance > 0) row.scrollLeft = (row.scrollLeft + pixels) % distance;
      }
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [paused, viewing, hovered, touching]);

  const current = screens[selected];
  const control = 'grid size-11 place-items-center rounded-full border border-slate-300 hover:bg-amber-100 hover:text-stone-900 dark:border-slate-600';
  return (
    <section aria-labelledby="gallery-title" className="pb-4">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 id="gallery-title" className="text-balance text-2xl font-bold tracking-tight">Trải nghiệm Forket</h2>
        <button className={`${control} shrink-0`} onClick={() => setPaused(value => !value)}
          aria-label={paused ? 'Tiếp tục chạy ảnh' : 'Tạm dừng chạy ảnh'}>
          {paused ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </div>
      <div ref={track} className="gallery-track flex gap-4 overflow-x-auto py-4 [scrollbar-width:none]"
        onTouchStart={() => setTouching(true)}
        onTouchEnd={() => setTouching(false)}
        onTouchCancel={() => setTouching(false)}
        onKeyDown={event => { if (event.key === 'Tab') setPaused(true); }}>
        {[...screens, ...screens].map(({ id, title, detail }, index) => (
          <button key={index} tabIndex={index >= screens.length ? -1 : 0}
            aria-hidden={index >= screens.length || undefined} aria-label={`Phóng to ảnh ${title}`} aria-haspopup="dialog"
            className="group flex w-[68%] max-w-60 shrink-0 flex-col text-left focus-visible:outline-offset-[-3px] sm:w-[31%] lg:w-[23%]"
            onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
            onPointerLeave={() => setHovered(false)}
            onClick={event => {
              origin.current = event.currentTarget.querySelector('img');
              setHovered(false);
              setSelected(index % screens.length);
              setViewing(true);
            }}>
            <span className="relative w-full overflow-hidden rounded-[26px] shadow-lg motion-safe:transition-transform motion-safe:duration-250 motion-safe:group-hover:scale-105 border-4 border-stone-900 dark:border-slate-700">
              <img src={`/screens/${id}.jpg`} loading="lazy" alt="" className="aspect-[12/25] w-full object-cover object-bottom" />
              <span className="absolute top-3 right-3 rounded-full bg-black/65 p-2 text-white group-hover:bg-black"><Maximize2 size={15} /></span>
            </span>
            <span className="mt-5 font-bold">{title}</span>
            <span className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-300">{detail}</span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="gallery-dialog m-auto w-full max-w-none bg-transparent text-white backdrop:bg-black/75 backdrop:backdrop-blur-[16px]"
        aria-label="Xem ảnh Forket" onClose={() => setViewing(false)}
        onCancel={event => { event.preventDefault(); void closePreview(); }}
        onClick={event => { if (event.target === event.currentTarget) void closePreview(); }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') change(-1);
          if (event.key === 'ArrowRight') change(1);
        }}>
        <div className="gallery-tools mx-auto mb-2 flex max-w-sm items-center justify-between px-3">
          <span className="text-sm font-semibold tabular-nums">{String(selected + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')}</span>
          <button aria-label="Đóng ảnh" className={control} onClick={closePreview}><X size={20} /></button>
        </div>
        <div ref={preview} className="mx-auto aspect-[12/25] w-[min(88vw,34dvh)] touch-pan-y overflow-hidden rounded-[24px] shadow-2xl"
          onTouchStart={event => { swipe.current = event.touches[0].clientX; }}
          onTouchEnd={event => {
            if (swipe.current === null) return;
            const dx = event.changedTouches[0].clientX - swipe.current;
            if (Math.abs(dx) > 40) change(dx < 0 ? 1 : -1);
            swipe.current = null;
          }}>
          <img key={current.id} src={`/screens/${current.id}.jpg`} alt={current.title}
            className="size-full object-cover object-bottom" />
        </div>
        <div className="gallery-tools mx-auto mt-3 flex max-w-lg items-center gap-2 px-2">
          <button aria-label="Ảnh trước" className={control + ' shrink-0'} onClick={() => change(-1)}><ChevronLeft /></button>
          <div aria-live="polite" className="min-h-24 flex-1 text-center">
            <strong>{current.title}</strong>
            <p className="mt-1 text-sm text-white/85">{current.detail}</p>
          </div>
          <button aria-label="Ảnh tiếp theo" className={control + ' shrink-0'} onClick={() => change(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </section>
  );
}
