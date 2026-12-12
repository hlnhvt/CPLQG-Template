import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarClock, Check, ChevronDown, ChevronLeft, ChevronRight, ListFilter } from 'lucide-react';
import { SOFTWARE, getCategory } from '../../data/chuyenDoiSoData';
import { C, SystemEmblem, titleGradient, unitLogo, useCds } from './ChuyenDoiSoShared';

// Hệ thống tiêu biểu: các hệ thống có số liệu vận hành
const FEATURED = SOFTWARE.filter((s) => s.metrics?.length > 0);
const SLIDE_MS = 7000;
const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';
const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };
const firstUnit = (u) => (Array.isArray(u) ? u[0] : u);

const FEATURED_CSS = `
    @keyframes cdsFsProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
    .cds-fs-bar { transform-origin: left; animation: cdsFsProgress ${SLIDE_MS}ms linear forwards; }
    @keyframes cdsFsIn { from { opacity: 0; transform: translateX(var(--fs-dir, 24px)); } to { opacity: 1; transform: none; } }
    .cds-fs-in { animation: cdsFsIn .6s cubic-bezier(.22,.8,.24,1) both; }
    .cds-fs-dots { background-image: radial-gradient(rgba(255,255,255,.2) 1px, transparent 1px); background-size: 18px 18px;
        -webkit-mask-image: radial-gradient(ellipse 60% 80% at 30% 50%, transparent 35%, #000 100%); mask-image: radial-gradient(ellipse 60% 80% at 30% 50%, transparent 35%, #000 100%); }
    @keyframes cdsFsTwinkle { 0%, 100% { opacity: .15; transform: scale(.8); } 50% { opacity: .9; transform: scale(1.4); } }
    .cds-fs-twinkle { animation: cdsFsTwinkle 3.6s ease-in-out infinite; box-shadow: 0 0 8px rgba(255,255,255,.8); }
    @media (prefers-reduced-motion: reduce) { .cds-fs-bar { animation: none; transform: scaleX(0); } .cds-fs-in, .cds-fs-twinkle { animation: none; } }
`;

const AccessLink = ({ url }) => {
    if (!url) return null;
    const cls = 'group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-semibold border transition-colors';
    const style = { color: '#ffffff', borderColor: 'rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.1)' };
    const inner = <>Truy cập hệ thống <ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" /></>;
    return url.startsWith('/')
        ? <Link to={url} className={cls} style={style}>{inner}</Link>
        : <a href={url} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{inner}</a>;
};

export const FeaturedSystems = () => {
    const { base } = useCds();
    const n = FEATURED.length;
    const [index, setIndex] = useState(0);
    const [dir, setDir] = useState(1);
    const [hover, setHover] = useState(false);
    const [open, setOpen] = useState(false);
    const menuRef = useRef(null);
    const go = useCallback((i, d) => { setDir(d); setIndex((i + n) % n); }, [n]);
    const next = useCallback(() => go(index + 1, 1), [go, index]);
    const prev = useCallback(() => go(index - 1, -1), [go, index]);

    // Kéo chuột / vuốt trái, phải để chuyển slide; vuốt dọc vẫn cuộn trang (touch-action: pan-y)
    const drag = useRef(null);
    const suppressClick = useRef(false);
    const [dragX, setDragX] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [settle, setSettle] = useState(false);
    const SWIPE_PX = 50;
    const onPointerDown = (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        suppressClick.current = false;
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, horiz: null };
    };
    const onPointerMove = (e) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        if (d.horiz === null) {
            if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
            d.horiz = Math.abs(dx) > Math.abs(dy);
            if (!d.horiz) { drag.current = null; return; }
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setSettle(false);
            setDragging(true);
        }
        setDragX(dx);
    };
    const endDrag = (e, cancelled) => {
        const d = drag.current;
        drag.current = null;
        if (!d || !d.horiz) return;
        const dx = e.clientX - d.x;
        const moved = !cancelled && Math.abs(dx) >= SWIPE_PX;
        suppressClick.current = true;
        setDragging(false);
        setSettle(!moved);
        setDragX(0);
        if (moved) (dx < 0 ? next : prev)();
    };

    // Đóng danh sách khi bấm ra ngoài hoặc nhấn Esc
    useEffect(() => {
        if (!open) return undefined;
        const onDown = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false); };
        const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
        document.addEventListener('mousedown', onDown);
        document.addEventListener('keydown', onKey);
        return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
    }, [open]);

    const s = FEATURED[index];
    const cat = getCategory(s.category);
    const from = cat?.from || '#1d4ed8';
    const functions = (s.functions || []).slice(0, 3);

    return (
        <section id="he-thong-tieu-bieu" className="pt-14 scroll-mt-4" aria-labelledby="cds-fs-title">
            <style>{FEATURED_CSS}</style>
            <div className="flex items-end justify-between gap-4 pb-3 mb-6 border-b" style={DIVIDER}>
                <h2 id="cds-fs-title" className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight">
                    <Link to={`${base}/he-thong`} className="group inline" style={titleGradient}>
                        Hệ thống tiêu biểu
                        <ChevronRight size={26} className="inline-block ml-1.5 -mt-1 align-middle w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] transition-transform duration-300 group-hover:translate-x-1" style={{ color: C.gold }} />
                    </Link>
                </h2>
                <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline text-[13px] tabular-nums mr-1" style={{ color: C.meta }}>
                        <b style={{ color: C.text }}>{String(index + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}
                    </span>

                    {/* Chuyển nhanh tới một hệ thống */}
                    <div ref={menuRef} className="relative">
                        <button
                            type="button"
                            onClick={() => setOpen((o) => !o)}
                            aria-haspopup="listbox"
                            aria-expanded={open}
                            className="h-10 inline-flex items-center gap-2 rounded-full border pl-3.5 pr-3 text-[13.5px] font-semibold transition-colors"
                            style={{ color: C.text, borderColor: open ? C.gold : 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}
                        >
                            <ListFilter size={15} style={{ color: C.gold }} />
                            <span className="hidden sm:inline">Chọn hệ thống</span>
                            <ChevronDown size={15} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                        </button>
                        {open && (
                            <ul
                                role="listbox"
                                aria-label="Chọn hệ thống tiêu biểu"
                                className="cds-in absolute right-0 top-full mt-2 z-40 w-[300px] max-h-[380px] overflow-y-auto rounded-xl border p-1.5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.75)] backdrop-blur-xl"
                                style={{ background: 'var(--cds-pop-bg)', borderColor: 'var(--cds-chip-border)' }}
                            >
                                {FEATURED.map((f, i) => {
                                    const on = i === index;
                                    return (
                                        <li key={f.slug}>
                                            <button
                                                type="button"
                                                role="option"
                                                aria-selected={on}
                                                onClick={() => { go(i, i >= index ? 1 : -1); setOpen(false); }}
                                                className="w-full flex items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-white/[0.08]"
                                                style={on ? { background: 'rgba(255,194,25,0.14)' } : undefined}
                                            >
                                                <span className="w-7 text-[12px] font-bold tabular-nums shrink-0" style={{ color: on ? C.gold : C.meta }}>{String(i + 1).padStart(2, '0')}</span>
                                                <span className="flex-1 min-w-0">
                                                    <span className="block text-[13.5px] font-semibold leading-snug truncate" style={{ color: on ? C.gold : C.text }}>{f.short}</span>
                                                    <span className="block text-[11.5px] leading-snug truncate" style={{ color: C.meta }}>{getCategory(f.category)?.label}</span>
                                                </span>
                                                {on && <Check size={15} strokeWidth={2.6} className="shrink-0" style={{ color: C.gold }} />}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>

                    {[[prev, ChevronLeft, 'Hệ thống trước'], [next, ChevronRight, 'Hệ thống sau']].map(([fn, Icon, label]) => (
                        <button key={label} type="button" onClick={fn} aria-label={label} className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:-translate-y-0.5" style={{ color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                            <Icon size={18} />
                        </button>
                    ))}
                </div>
            </div>

            <div
                className={`relative mx-[calc(50%-50vw)] border-y overflow-hidden outline-none select-none touch-pan-y focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-300/70 ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                onKeyDown={(e) => { if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={(e) => endDrag(e, false)}
                onPointerCancel={(e) => endDrag(e, true)}
                onClickCapture={(e) => { if (suppressClick.current) { e.preventDefault(); e.stopPropagation(); suppressClick.current = false; } }}
                onDragStart={(e) => e.preventDefault()}
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label="Hệ thống tiêu biểu"
            >
                <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.18), transparent 70%)' }} />

                <div style={{ transform: dragX ? `translateX(${dragX * 0.6}px)` : undefined, transition: settle ? 'transform .3s ease' : 'none' }}>
                <div key={s.slug} className="cds-fs-in cds-keep relative h-[500px] sm:h-[500px] lg:h-[432px] overflow-hidden" style={{ '--fs-dir': `${dir * 28}px` }}>
                    {/* Nền: ảnh thumbnail phủ toàn khối */}
                    <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${cat?.from || '#1d4ed8'} 0%, ${cat?.to || '#0ea5e9'} 130%)` }} aria-hidden="true">
                        <span className="absolute inset-0" style={{ background: 'radial-gradient(70% 90% at 100% 0%, rgba(255,255,255,0.25), transparent 60%)' }} />
                        <span className="cds-shine" />
                    </div>
                    {/* Lớp phủ bên trái: sáng theo màu nhóm hệ thống, vẫn đủ tương phản cho chữ trắng */}
                    <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(90deg, ${from}f2 0%, ${from}d9 38%, ${from}66 66%, ${from}00 100%)` }} aria-hidden="true" />
                    <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(60% 80% at 0% 0%, rgba(255,255,255,0.18), transparent 65%)' }} aria-hidden="true" />
                    {/* Trang trí nền: lưới chấm, dải sáng, đường lượn, quầng sáng */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                        <span className="absolute inset-0 cds-fs-dots" />
                        <span className="absolute -top-1/2 left-[18%] w-[38%] h-[200%] rotate-[24deg]" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.07) 45%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.07) 55%, transparent)' }} />
                        <span className="absolute -top-1/2 left-[46%] w-[10%] h-[200%] rotate-[24deg]" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }} />
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 432" preserveAspectRatio="none" fill="none">
                            <path d="M0 330 C 240 250, 420 400, 700 320 S 1150 210, 1440 290" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                            <path d="M0 360 C 260 290, 460 430, 740 350 S 1180 250, 1440 330" stroke="rgba(255,255,255,0.1)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                            <path d="M0 390 C 280 330, 500 455, 780 385 S 1200 290, 1440 370" stroke="rgba(255,214,107,0.3)" strokeWidth="1.2" strokeDasharray="2 7" vectorEffect="non-scaling-stroke" />
                            <path d="M0 70 C 300 20, 520 140, 820 80 S 1240 10, 1440 60" stroke="rgba(255,255,255,0.08)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                        </svg>
                        <span className="absolute -left-24 -bottom-32 w-[420px] h-[420px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,214,107,0.16), transparent 65%)' }} />
                        <span className="absolute left-[38%] -top-28 w-[360px] h-[360px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(165,243,252,0.16), transparent 65%)' }} />
                        {[[8, 22], [31, 12], [44, 74], [57, 28], [66, 84], [92, 18], [86, 80], [23, 88]].map(([x, y], i) => (
                            <span key={i} className="absolute w-1 h-1 rounded-full bg-white cds-fs-twinkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.6}s` }} />
                        ))}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none" style={{ background: 'linear-gradient(0deg, rgba(5,20,64,0.28), transparent)' }} aria-hidden="true" />
                    <div className="relative h-full max-w-[1100px] mx-auto px-4">

                    {/* Trống đồng làm khung, logo đơn vị chủ quản đặt ở tâm */}
                    <span className="hidden sm:flex absolute right-[19%] top-1/2 -translate-y-1/2 translate-x-1/2 items-center justify-center pointer-events-none" aria-hidden="true">
                        <span className="absolute w-[300px] h-[300px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.28), transparent 70%)' }} />
                        <img
                            src={DRUM_IMG}
                            alt=""
                            className="absolute w-[500px] h-[500px] max-w-none opacity-[0.42] cds-spin"
                            style={{ '--dur': '160s', filter: 'brightness(3) saturate(0)', WebkitMaskImage: 'radial-gradient(circle, #000 55%, transparent 72%)', maskImage: 'radial-gradient(circle, #000 55%, transparent 72%)' }}
                        />
                        <SystemEmblem item={s} size={150} rings={false} className="ring-4 ring-white/25 rounded-full" />
                    </span>

                    {/* Cơ quan quản lý: góc phải dưới */}
                    <span className="hidden md:flex absolute right-4 bottom-7 items-center gap-2.5 rounded-full pl-1.5 pr-4 py-1.5 backdrop-blur text-[13px] text-white/95" style={{ background: 'rgba(5,20,64,0.35)', border: '1px solid rgba(255,255,255,0.25)' }}>
                        <span className="w-8 h-8 rounded-full bg-white p-[2px] shrink-0"><img src={unitLogo(firstUnit(s.unit))} alt="" className="w-full h-full object-contain" /></span>
                        <span className="max-w-[260px] leading-snug line-clamp-2">{firstUnit(s.unit)}</span>
                    </span>

                    {/* Nội dung đặt trên nền */}
                    <div className="relative h-full flex flex-col py-6 md:py-8 max-w-[700px] min-h-0">
                        <span className="shrink-0 flex items-start justify-between gap-3">
                        <span className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                                <img src="/logo.png" alt="" className="w-6 h-6" />
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/95">Bộ Tư pháp</span>
                            </span>
                            <span className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white/95" style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.28)' }}>{cat?.label}</span>
                        </span>
                        {/* Điện thoại: logo đơn vị chủ quản trong khung trống đồng xoay */}
                        <span className="sm:hidden relative w-[64px] h-[64px] shrink-0 -mt-1 flex items-center justify-center pointer-events-none" aria-hidden="true">
                            <span className="absolute w-[120px] h-[120px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.3), transparent 68%)' }} />
                            <img
                                src={DRUM_IMG}
                                alt=""
                                className="absolute w-[118px] h-[118px] max-w-none opacity-[0.5] cds-spin"
                                style={{ '--dur': '40s', filter: 'brightness(3) saturate(0)', WebkitMaskImage: 'radial-gradient(circle, #000 52%, transparent 70%)', maskImage: 'radial-gradient(circle, #000 52%, transparent 70%)' }}
                            />
                            <SystemEmblem item={s} size={56} rings={false} className="ring-2 ring-white/30 rounded-full" />
                        </span>
                        </span>
                        <h3 className="shrink-0 mt-3 sm:mt-6 text-[23px] md:text-[28px] font-bold leading-[1.2] text-white line-clamp-2">
                            <Link to={`${base}/${s.slug}`} className="hover:underline decoration-1 underline-offset-4">{s.name}</Link>
                        </h3>
                        <p className="shrink-0 mt-2.5 text-[15px] leading-relaxed text-white/80 line-clamp-2">{s.summary}</p>
                        {s.launched && (
                            <p className="shrink-0 mt-3 flex items-start gap-2 text-[13px] leading-snug text-white/90">
                                <CalendarClock size={15} className="mt-[1px] shrink-0 text-[#ffd66b]" />
                                <span className="line-clamp-1">{s.launched}</span>
                            </p>
                        )}
                        {functions.length > 0 && (
                            <ul className="shrink-0 mt-4 space-y-1.5">
                                {functions.map((f) => (
                                    <li key={f} className="flex items-start gap-2.5 text-[14px] leading-snug text-white/95">
                                        <span className="mt-[3px] w-4 h-4 rounded-full flex items-center justify-center shrink-0 bg-[#ffc219]/20">
                                            <Check size={11} strokeWidth={3} className="text-[#ffd66b]" />
                                        </span>
                                        <span className="line-clamp-1">{f}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <div className="shrink-0 mt-auto pt-4 flex flex-wrap items-center gap-3">
                            <Link to={`${base}/${s.slug}`} className="group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-semibold text-[#051440]" style={{ background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)' }}>
                                Xem chi tiết <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                            </Link>
                            <AccessLink url={s.url} />
                        </div>
                    </div>
                    </div>
                </div>
                </div>

                {/* Tiến trình tự chuyển slide */}
                <span className="absolute inset-x-0 bottom-0 h-[3px] z-10" style={{ background: 'var(--cds-badge-bg)' }} aria-hidden="true">
                    <span
                        key={index}
                        className="cds-fs-bar block h-full"
                        style={{ background: 'linear-gradient(90deg, #ffd66b, #ffc219)', animationPlayState: hover || open || dragging ? 'paused' : 'running' }}
                        onAnimationEnd={next}
                    />
                </span>
            </div>
        </section>
    );
};
