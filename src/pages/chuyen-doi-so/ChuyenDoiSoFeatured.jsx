import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CalendarClock, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { SOFTWARE, getCategory } from '../../data/chuyenDoiSoData';
import { C, titleGradient, unitLogo, useCds } from './ChuyenDoiSoShared';

const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';

// Hệ thống tiêu biểu: các hệ thống có số liệu vận hành
const FEATURED = SOFTWARE.filter((s) => s.metrics?.length > 0);
const SLIDE_MS = 7000;
const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };
const firstUnit = (u) => (Array.isArray(u) ? u[0] : u);

const FEATURED_CSS = `
    @keyframes cdsFsProgress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
    .cds-fs-bar { transform-origin: left; animation: cdsFsProgress ${SLIDE_MS}ms linear forwards; }
    @keyframes cdsFsIn { from { opacity: 0; transform: translateX(var(--fs-dir, 24px)); } to { opacity: 1; transform: none; } }
    .cds-fs-in { animation: cdsFsIn .6s cubic-bezier(.22,.8,.24,1) both; }
    @media (prefers-reduced-motion: reduce) { .cds-fs-bar { animation: none; transform: scaleX(0); } .cds-fs-in { animation: none; } }
`;

const AccessLink = ({ url }) => {
    if (!url) return null;
    const cls = 'group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-semibold border transition-colors';
    const style = { color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' };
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
    const strip = useRef(null);
    const go = useCallback((i, d) => { setDir(d); setIndex((i + n) % n); }, [n]);
    const next = useCallback(() => go(index + 1, 1), [go, index]);
    const prev = useCallback(() => go(index - 1, -1), [go, index]);

    // Đưa tab đang chọn vào vùng nhìn thấy: chỉ cuộn ngang dải tab, không cuộn trang
    useEffect(() => {
        const box = strip.current; const el = box?.children[index];
        if (!box || !el) return;
        const left = el.getBoundingClientRect().left - box.getBoundingClientRect().left + box.scrollLeft;
        if (left < box.scrollLeft || left + el.offsetWidth > box.scrollLeft + box.clientWidth) {
            box.scrollTo({ left: left - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
        }
    }, [index]);

    const s = FEATURED[index];
    const cat = getCategory(s.category);
    const functions = (s.functions || []).slice(0, 3);

    return (
        <section id="he-thong-tieu-bieu" className="pt-14 scroll-mt-4" aria-labelledby="cds-fs-title">
            <style>{FEATURED_CSS}</style>
            <div className="flex items-end justify-between gap-4 pb-3 mb-6 border-b" style={DIVIDER}>
                <h2 id="cds-fs-title" className="text-[28px] md:text-[32px] font-semibold leading-tight">
                    <Link to={`${base}/he-thong`} className="group inline-flex items-center gap-2" style={titleGradient}>
                        Hệ thống tiêu biểu
                        <ChevronRight size={26} className="transition-transform duration-300 group-hover:translate-x-1" style={{ color: C.gold }} />
                    </Link>
                </h2>
                <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline text-[13px] tabular-nums mr-1" style={{ color: C.meta }}>
                        <b style={{ color: C.text }}>{String(index + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}
                    </span>
                    {[[prev, ChevronLeft, 'Hệ thống trước'], [next, ChevronRight, 'Hệ thống sau']].map(([fn, Icon, label]) => (
                        <button key={label} type="button" onClick={fn} aria-label={label} className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:-translate-y-0.5" style={{ color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                            <Icon size={18} />
                        </button>
                    ))}
                </div>
            </div>

            <div
                className="relative rounded-2xl border overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70"
                style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                onKeyDown={(e) => { if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); }}
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label="Hệ thống tiêu biểu"
            >
                <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.18), transparent 70%)' }} />

                <div key={s.slug} className="cds-fs-in relative grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:h-[432px]" style={{ '--fs-dir': `${dir * 28}px` }}>
                    {/* Khung hình: màu theo nhóm, trống đồng xoay, số thứ tự lớn */}
                    <Link
                        to={`${base}/${s.slug}`}
                        aria-label={s.name}
                        className="cds-keep group/vis relative block h-[230px] lg:h-full overflow-hidden"
                        style={{ background: `linear-gradient(140deg, ${cat?.from || '#1d4ed8'} 0%, ${cat?.to || '#0ea5e9'} 135%)` }}
                    >
                        <span className="absolute inset-0" style={{ background: 'radial-gradient(90% 70% at 0% 0%, rgba(255,255,255,0.22), transparent 60%)' }} />
                        <img src={DRUM_IMG} alt="" className="absolute -right-24 -bottom-28 w-[420px] h-[420px] max-w-none opacity-[0.22] cds-spin" style={{ '--dur': '90s', filter: 'brightness(3) saturate(0)' }} />
                        <span className="absolute inset-0 cds-cover-grid opacity-30" />
                        <span className="absolute right-6 top-3 text-[96px] lg:text-[120px] font-bold leading-none select-none" style={{ color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.28)' }}>
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="relative h-full flex flex-col justify-between p-6 lg:p-7">
                            <span className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                                    <img src="/logo.png" alt="" className="w-6 h-6" />
                                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white/95">Bộ Tư pháp</span>
                                </span>
                                <span className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white/95 backdrop-blur" style={{ background: 'rgba(5,20,64,0.3)', border: '1px solid rgba(255,255,255,0.28)' }}>{cat?.label}</span>
                            </span>
                            <span>
                                <span className="block text-[28px] lg:text-[34px] font-bold leading-[1.1] text-white tracking-tight transition-transform duration-500 group-hover/vis:translate-x-1">{s.short}</span>
                                <span className="mt-3 flex items-center gap-2.5 text-[13px] text-white/90">
                                    <span className="w-8 h-8 rounded-full bg-white p-[2px] shrink-0 shadow-[0_0_0_2px_rgba(255,255,255,0.35)]"><img src={unitLogo(firstUnit(s.unit))} alt="" className="w-full h-full object-contain" /></span>
                                    <span className="leading-snug line-clamp-2">{firstUnit(s.unit)}</span>
                                </span>
                            </span>
                        </span>
                        <span className="cds-shine" aria-hidden="true" />
                    </Link>

                    {/* Thông tin */}
                    <div className="px-6 py-6 md:px-8 md:py-7 flex flex-col min-w-0 min-h-0 overflow-hidden">
                        <span className="shrink-0 text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color: C.gold }}>{cat?.label}</span>
                        <h3 className="shrink-0 mt-2 text-[21px] md:text-[24px] font-semibold leading-snug line-clamp-2" style={{ color: C.text }}>
                            <Link to={`${base}/${s.slug}`} className="hover:underline decoration-1 underline-offset-4">{s.name}</Link>
                        </h3>
                        <p className="shrink-0 mt-2 text-[15px] leading-relaxed line-clamp-2" style={{ color: C.meta }}>{s.summary}</p>
                        {s.launched && (
                            <p className="shrink-0 mt-3 flex items-start gap-2 text-[13px] leading-snug" style={{ color: C.text }}>
                                <CalendarClock size={15} className="mt-[1px] shrink-0" style={{ color: C.gold }} />
                                <span className="line-clamp-1">{s.launched}</span>
                            </p>
                        )}

                        {functions.length > 0 && (
                            <div className="shrink-0 mt-3.5 pt-3.5 border-t" style={DIVIDER}>
                                <p className="text-[11.5px] font-semibold uppercase tracking-wider mb-2" style={{ color: C.meta }}>Chức năng chính</p>
                                <ul className="space-y-1.5">
                                    {functions.map((f) => (
                                        <li key={f} className="flex items-start gap-2.5 text-[14px] leading-snug" style={{ color: C.text }}>
                                            <span className="mt-[3px] w-4 h-4 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(255,194,25,0.16)' }}>
                                                <Check size={11} strokeWidth={3} style={{ color: C.gold }} />
                                            </span>
                                            <span className="line-clamp-1">{f}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="shrink-0 mt-auto pt-4 flex flex-wrap items-center gap-3">
                            <Link to={`${base}/${s.slug}`} className="group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-semibold" style={{ background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440' }}>
                                Xem chi tiết <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                            </Link>
                            <AccessLink url={s.url} />
                        </div>
                    </div>
                </div>

                {/* Dải chọn hệ thống + tiến trình tự chạy */}
                <div ref={strip} className="relative flex overflow-x-auto border-t [scrollbar-width:none]" style={DIVIDER} role="tablist">
                    {FEATURED.map((f, i) => {
                        const on = i === index;
                        return (
                            <button
                                key={f.slug}
                                type="button"
                                role="tab"
                                aria-selected={on}
                                onClick={() => go(i, i >= index ? 1 : -1)}
                                className={`relative shrink-0 min-w-[150px] flex-1 px-4 py-3.5 text-left text-[13px] font-semibold leading-snug transition-colors ${i ? 'border-l' : ''}`}
                                style={{ ...DIVIDER, color: on ? C.gold : C.meta, background: on ? 'var(--cds-badge-bg)' : 'transparent' }}
                            >
                                <span className="line-clamp-1">{f.short}</span>
                                {on && (
                                    <span className="absolute left-0 right-0 bottom-0 h-[3px]" style={{ background: 'var(--cds-badge-bg)' }}>
                                        <span
                                            key={index}
                                            className="cds-fs-bar block h-full"
                                            style={{ background: 'linear-gradient(90deg, #ffd66b, #ffc219)', animationPlayState: hover ? 'paused' : 'running' }}
                                            onAnimationEnd={next}
                                        />
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
