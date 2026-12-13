import React, { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
    ArrowRight, ArrowUpRight, Award, BarChart3, CalendarClock, ChevronLeft, ChevronRight, ExternalLink,
    FileText, Images, Landmark, Layers, ShieldCheck, TrendingDown, X,
} from 'lucide-react';
import { SOFTWARE, SOURCES, getCategory, getSoftware } from '../../data/chuyenDoiSoData';
import { useCdsBase,
    C, CdsTheme, ChuyenDoiSoStyles, CountUpText, Cover, FONT, ParticleNetwork, Reveal, SoftwareCard, StatusBadge, UnitLine, themeVars, titleGradient, useSectionFont,
} from './ChuyenDoiSoShared';

const INFO_COLS = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' };

const AccessButton = ({ url }) => {
    const cls = 'group inline-flex items-center gap-2 font-semibold text-[15px] px-6 py-3 rounded-full transition-all hover:shadow-[0_0_30px_rgba(255,194,25,0.35)]';
    const style = { background: C.gold, color: C.bg };
    const inner = (<>Truy cập hệ thống <ArrowUpRight size={17} className="transition-transform group-hover:rotate-45" /></>);
    return url.startsWith('/')
        ? <Link to={url} className={cls} style={style}>{inner}</Link>
        : <a href={url} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{inner}</a>;
};

const SectionTitle = ({ children, icon: Icon }) => (
    <h2 className="flex items-center gap-2.5 text-[22px] md:text-[24px] font-semibold mb-5">
        {Icon && <span className="w-8 h-8 rounded-lg bg-white/[0.07] border border-white/10 flex items-center justify-center text-cyan-200"><Icon size={16} /></span>}
        <span style={titleGradient}>{children}</span>
    </h2>
);

// Số thứ tự nguồn để dẫn chiếu [n]
const SourceRef = ({ n }) => (n ? (
    <a href={`#nguon-${n}`} className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-md text-[10.5px] font-bold bg-white/10 text-white/95 hover:bg-white/20 hover:text-white align-middle" title="Xem nguồn">{n}</a>
) : null);

/* ===================== Hình ảnh hoạt động ===================== */

const CREDIT = {
    'moj.gov.vn': 'Cổng TTĐT Bộ Tư pháp',
    'baophapluat.vn': 'Báo Pháp luật Việt Nam',
    'danchuphapluat.vn': 'Tạp chí Dân chủ và Pháp luật',
};
const creditOf = (key) => `Ảnh: ${CREDIT[SOURCES[key]?.site] || SOURCES[key]?.site || ''}`;

const Lightbox = ({ items, index, onClose, onMove }) => {
    const it = items[index];
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onMove(1);
            if (e.key === 'ArrowLeft') onMove(-1);
        };
        window.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
    }, [onClose, onMove]);
    const src = SOURCES[it.source];
    return (
        <div className="cds-keep fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 bg-[#020a24]/90 backdrop-blur-md cds-in" onClick={onClose} role="dialog" aria-modal="true" aria-label="Xem ảnh">
            <button type="button" aria-label="Đóng" onClick={onClose} className="absolute right-4 top-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"><X size={20} /></button>
            {items.length > 1 && (
                <>
                    <button type="button" aria-label="Ảnh trước" onClick={(e) => { e.stopPropagation(); onMove(-1); }} className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"><ChevronLeft size={22} /></button>
                    <button type="button" aria-label="Ảnh sau" onClick={(e) => { e.stopPropagation(); onMove(1); }} className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"><ChevronRight size={22} /></button>
                </>
            )}
            <figure className="max-w-[1100px] w-full m-0" onClick={(e) => e.stopPropagation()}>
                <img key={it.src} src={it.src} alt={it.caption} className="w-full max-h-[74vh] object-contain rounded-xl cds-in" />
                <figcaption className="mt-4 flex flex-col md:flex-row md:items-start md:justify-between gap-2 text-[14px] text-white/90">
                    <span className="leading-relaxed">{it.caption} <span className="text-white/60 italic">{creditOf(it.source)}</span></span>
                    <span className="flex items-center gap-3 shrink-0 text-white/60">
                        {items.length > 1 && <span>{index + 1}/{items.length}</span>}
                        {src && <a href={src.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">Bài gốc <ExternalLink size={13} /></a>}
                    </span>
                </figcaption>
            </figure>
        </div>
    );
};

const SLIDE_MS = 5500;

const Gallery = ({ items }) => {
    const n = items.length;
    const [index, setIndex] = useState(0);
    const [open, setOpen] = useState(false);
    const [hover, setHover] = useState(false);
    const drag = React.useRef(null);
    const thumbs = React.useRef(null);
    const move = useCallback((d) => setIndex((i) => (i + d + n) % n), [n]);
    const close = useCallback(() => setOpen(false), []);
    const paused = hover || open;

    // Giữ ảnh nhỏ đang chọn trong vùng nhìn thấy: chỉ cuộn ngang dải ảnh nhỏ, không cuộn trang
    useEffect(() => {
        const strip = thumbs.current;
        const el = strip?.children[index];
        if (!strip || !el) return;
        const left = el.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft;
        if (left < strip.scrollLeft || left + el.offsetWidth > strip.scrollLeft + strip.clientWidth) {
            strip.scrollTo({ left: left - (strip.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
        }
    }, [index]);

    const onDown = (e) => { drag.current = { x: e.clientX, moved: false }; };
    const onUp = (e) => {
        if (!drag.current) return;
        const dx = e.clientX - drag.current.x;
        if (Math.abs(dx) > 50 && n > 1) { drag.current.moved = true; move(dx < 0 ? 1 : -1); }
    };
    const onClickStage = () => { if (!drag.current?.moved) setOpen(true); drag.current = null; };
    const onKey = (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
    };

    const it = items[index];
    return (
        <>
            <style>{`
                @keyframes cds-slide-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
                .cds-slide-bar { transform-origin: left; animation: cds-slide-progress ${SLIDE_MS}ms linear forwards; }
                @media (prefers-reduced-motion: reduce) { .cds-slide-bar { animation: none; transform: scaleX(0); } .cds-slide-track { transition: none !important; } }
            `}</style>
            <div
                className="cds-keep relative overflow-hidden rounded-2xl border border-white/10 bg-[#020a24] select-none outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                onKeyDown={onKey}
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label="Hình ảnh hoạt động"
            >
                <div
                    className="relative aspect-[16/9] md:aspect-[16/8] cursor-zoom-in touch-pan-y"
                    onPointerDown={onDown}
                    onPointerUp={onUp}
                    onClick={onClickStage}
                >
                    <div className="cds-slide-track absolute inset-0 flex transition-transform duration-700 ease-[cubic-bezier(.22,.8,.24,1)]" style={{ transform: `translateX(-${index * 100}%)` }}>
                        {items.map((g, i) => (
                            <div key={g.src} className="relative w-full h-full shrink-0" aria-hidden={i !== index}>
                                <img src={g.src} alt={g.caption} draggable={false} loading={i === 0 ? 'eager' : 'lazy'} className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${i === index ? 'scale-[1.04]' : 'scale-100'}`} />
                            </div>
                        ))}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 pt-20 pb-5 px-5 md:px-7 bg-gradient-to-t from-[#020a24]/95 via-[#020a24]/55 to-transparent pointer-events-none">
                        <p key={it.src} className="cds-in max-w-[820px] text-[14.5px] md:text-[15.5px] leading-snug text-white/95">{it.caption}</p>
                        <p className="text-[12px] text-white/60 mt-1.5 italic">{creditOf(it.source)}</p>
                    </div>
                    {n > 1 && (
                        <span className="absolute right-4 top-4 rounded-full bg-[#020a24]/60 backdrop-blur px-3 py-1 text-[12px] font-medium text-white/90 tabular-nums">
                            {String(index + 1).padStart(2, '0')} <span className="text-white/45">/ {String(n).padStart(2, '0')}</span>
                        </span>
                    )}
                </div>

                {n > 1 && (
                    <>
                        <button type="button" aria-label="Ảnh trước" onClick={() => move(-1)} className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#020a24]/45 hover:bg-[#020a24]/75 border border-white/15 backdrop-blur text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-105"><ChevronLeft size={22} /></button>
                        <button type="button" aria-label="Ảnh sau" onClick={() => move(1)} className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#020a24]/45 hover:bg-[#020a24]/75 border border-white/15 backdrop-blur text-white flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-105"><ChevronRight size={22} /></button>
                        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                            <span
                                key={index}
                                className="cds-slide-bar block h-full"
                                style={{ background: 'linear-gradient(90deg, #ffd66b, #ffc219)', animationPlayState: paused ? 'paused' : 'running' }}
                                onAnimationEnd={() => move(1)}
                            />
                        </div>
                    </>
                )}
            </div>

            {n > 1 && (
                <div ref={thumbs} className="mt-3 flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none]">
                    {items.map((g, i) => (
                        <button
                            key={g.src}
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={`Ảnh ${i + 1}: ${g.caption}`}
                            aria-current={i === index}
                            className={`cds-keep relative shrink-0 w-[120px] md:w-[150px] aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all duration-300 ${i === index ? 'opacity-100' : 'border-transparent opacity-55 hover:opacity-90'}`}
                            style={i === index ? { borderColor: 'var(--cds-gold)' } : undefined}
                        >
                            <img src={g.src} alt="" loading="lazy" draggable={false} className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
            {open && <Lightbox items={items} index={index} onClose={close} onMove={move} />}
        </>
    );
};

/* ===================== Giải thưởng ===================== */

const goldText = {
    backgroundImage: 'var(--cds-gold-title)',
    WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
};

const AwardBlock = ({ award, refIndex }) => (
    <Reveal className="relative overflow-hidden rounded-2xl border border-[#ffd66b]/30 shadow-[0_30px_70px_-35px_rgba(255,194,25,0.45)]" style={{ background: 'var(--cds-award-bg)' }}>
        <div className="absolute -top-28 -right-28 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,194,25,0.22), transparent 70%)' }} />
        <div className="relative grid grid-cols-1 md:grid-cols-[1.05fr_1fr]">
            <figure className="m-0 p-3 md:p-4">
                <div className="group relative overflow-hidden rounded-xl border border-white/10">
                    <img src={award.image} alt={award.caption} className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b2264]/80 to-transparent pointer-events-none" />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold text-[#051440]" style={{ background: 'linear-gradient(135deg, #ffe58a, #ffc219 55%, #f59e0b)', boxShadow: '0 6px 18px -6px rgba(255,194,25,0.7)' }}>
                        <Award size={13} strokeWidth={2.5} /> {award.short}
                    </span>
                </div>
                <figcaption className="text-[12.5px] leading-snug mt-2.5 text-[#d2def3]">
                    {award.caption} <span className="text-[#d2def3]/70 italic">{award.credit}</span>
                </figcaption>
            </figure>
            <div className="p-5 md:p-7 md:pl-3 flex flex-col">
                <p className="text-[12px] font-semibold uppercase tracking-[0.07em]" style={{ color: '#f7a81b' }}>{award.program}</p>
                <h3 className="text-[24px] md:text-[28px] font-semibold leading-tight mt-2" style={goldText}>{award.title}</h3>
                <dl className="mt-5 space-y-2.5 text-[14px]">
                    {[['Ngày trao giải', award.date], ['Đơn vị tổ chức', award.organizer], ['Đơn vị nhận giải', award.recipient], ['Sản phẩm được vinh danh', award.product]].map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[150px_1fr] gap-3">
                            <dt className="text-[#d2def3]/80">{k}</dt>
                            <dd className="text-white/95 font-medium leading-snug">{v}</dd>
                        </div>
                    ))}
                </dl>
                <div className="grid grid-cols-3 gap-2.5 mt-auto pt-6">
                    {award.highlights.map((h) => (
                        <div key={h.label} className="rounded-xl border px-3 py-3" style={{ background: 'var(--cds-chip-bg)', borderColor: 'var(--cds-chip-border)' }}>
                            <p className="text-[22px] font-bold leading-none" style={{ color: C.gold }}>{h.value}</p>
                            <p className="text-[11.5px] leading-snug mt-1.5" style={{ color: C.meta }}>{h.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        <div className="relative px-5 md:px-7 pb-6 pt-1 space-y-3 text-[15.5px] leading-[1.8] sm:text-justify" style={{ color: C.text }}>
            {award.description.map((p, i) => (
                <p key={p.slice(0, 30)} className="indent-6">
                    {p}{' '}
                    {i === award.description.length - 1 && award.sources.map((k) => <React.Fragment key={k}><SourceRef n={refIndex(k)} />{' '}</React.Fragment>)}
                </p>
            ))}
        </div>
    </Reveal>
);

/* ===================== Hiệu quả hoạt động ===================== */

const MetricCard = ({ m, refNo, delay }) => (
    <Reveal delay={delay} className="h-full">
        <div className="relative h-full rounded-xl border border-white/[0.08] p-5 overflow-hidden transition-colors hover:border-amber-200/30" style={{ background: 'var(--cds-metric-bg)' }}>
            <span className="absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-40" style={{ background: 'radial-gradient(circle, rgba(255,194,25,0.35), transparent 70%)' }} />
            <CountUpText value={m.value} className="relative block text-[30px] md:text-[34px] font-bold leading-none tracking-tight" style={{ color: C.gold }} />
            <p className="relative text-[14.5px] leading-snug mt-2.5 text-white/90">{m.label}</p>
            {(m.note || refNo) && (
                <p className="relative text-[12.5px] mt-3 flex items-center gap-1.5 flex-wrap" style={{ color: C.metaSoft }}>
                    {m.note && <><CalendarClock size={13} className="shrink-0" />{m.note}</>}
                    <SourceRef n={refNo} />
                </p>
            )}
        </div>
    </Reveal>
);

const CompareCard = ({ cmp, refNo }) => (
    <Reveal className="rounded-xl border border-white/[0.08] p-5 md:p-6" style={{ background: 'var(--cds-panel-2)' }}>
        <div className="flex items-start justify-between gap-4 mb-4">
            <p className="text-[15px] font-semibold text-white/90 leading-snug">{cmp.label} <SourceRef n={refNo} /></p>
            {cmp.saving && (
                <span className="shrink-0 inline-flex items-center gap-1 text-[12.5px] font-bold px-2.5 py-1 rounded-full" style={{ background: 'rgba(52,211,153,0.15)', color: '#6ee7b7' }}>
                    <TrendingDown size={14} /> {cmp.saving}
                </span>
            )}
        </div>
        <div className="space-y-3">
            {[{ k: 'Trước', v: cmp.before, w: 100, c: 'rgba(178,197,231,0.35)' }, { k: 'Hiện nay', v: cmp.after, w: cmp.ratio ?? 12, c: 'linear-gradient(90deg, #ffc219, #f59e0b)' }].map((r) => (
                <div key={r.k} className="grid grid-cols-[72px_1fr] items-center gap-3">
                    <span className="text-[13px]" style={{ color: C.meta }}>{r.k}</span>
                    <div className="relative h-8 rounded-lg bg-white/[0.04] overflow-hidden">
                        <div className="h-full rounded-lg cds-bar-grow" style={{ width: `${Math.max(r.w, 10)}%`, background: r.c }} />
                        <span className="absolute inset-y-0 left-3 flex items-center text-[13.5px] font-semibold text-white drop-shadow">{r.v}</span>
                    </div>
                </div>
            ))}
        </div>
    </Reveal>
);

const Effectiveness = ({ item, refIndex }) => {
    const hasData = item.metrics.length > 0 || (item.comparisons || []).length > 0;
    if (!hasData) {
        return (
            <Reveal className="rounded-xl border border-dashed border-white/15 p-6 md:p-7" style={{ background: 'var(--cds-soft)' }}>
                <div className="flex items-start gap-4">
                    <span className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-cyan-200 shrink-0"><BarChart3 size={20} /></span>
                    <div>
                        <p className="text-[16px] font-semibold text-white/90">Số liệu hiệu quả hoạt động đang được tổng hợp</p>
                        <p className="text-[14px] leading-relaxed mt-1" style={{ color: C.meta }}>
                            Số liệu định lượng sẽ được cập nhật khi có báo cáo chính thức của cơ quan quản lý hệ thống.
                        </p>
                        {item.results?.length > 0 && (
                            <ul className="mt-4 space-y-2">
                                {item.results.map((r) => (
                                    <li key={r.text} className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-white/95">
                                        <ShieldCheck size={16} className="shrink-0 mt-[3px] text-emerald-300" />
                                        <span>{r.text} <SourceRef n={refIndex(r.source)} /></span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </Reveal>
        );
    }
    const cols = item.metrics.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : item.metrics.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-1';
    return (
        <div className="space-y-4">
            {item.metrics.length > 0 && (
                <div className={`grid grid-cols-1 ${cols} gap-4`}>
                    {item.metrics.map((m, i) => <MetricCard key={m.label} m={m} refNo={refIndex(m.source)} delay={(i % 3) * 70} />)}
                </div>
            )}
            {(item.comparisons || []).map((cmp) => <CompareCard key={cmp.label} cmp={cmp} refNo={refIndex(cmp.source)} />)}
            {item.results?.length > 0 && (
                <ul className="space-y-2 pt-1">
                    {item.results.map((r) => (
                        <li key={r.text} className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-white/95">
                            <ShieldCheck size={16} className="shrink-0 mt-[3px] text-emerald-300" />
                            <span>{r.text} <SourceRef n={refIndex(r.source)} /></span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

/* ===================== PAGE ===================== */

export default function ChuyenDoiSoDetailPage({ mode = 'dark' }) {
    const { base, noMetrics } = useCdsBase(mode);
    useSectionFont();
    const { slug } = useParams();
    const item = getSoftware(slug);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (item) document.title = `${item.name} - Chuyển đổi số - Cổng Pháp luật quốc gia`;
    }, [item]);

    if (!item) return <Navigate to={base} replace />;

    const cat = getCategory(item.category);
    const others = SOFTWARE.filter((s) => s.category !== item.category).slice(0, 3);
    const refIndex = (key) => (key ? item.sources.indexOf(key) + 1 || null : null);

    const info = [
        { k: 'Nhóm hệ thống', v: cat.label, icon: Layers },
        { k: 'Trạng thái', v: <StatusBadge status={item.status} />, icon: ShieldCheck },
        item.unit && { k: 'Cơ quan quản lý', v: item.unit, icon: Landmark, units: true },
        item.launched && { k: 'Thời điểm vận hành', v: item.launched, icon: CalendarClock },
        item.legal?.length && { k: 'Cơ sở pháp lý', v: item.legal, icon: FileText, wide: true },
    ].filter(Boolean);

    return (
        <CdsTheme.Provider value={{ mode, base, noMetrics }}>
        <div key={item.slug} className={`cds-${mode} relative min-h-screen overflow-hidden`} style={{ ...themeVars(mode), background: C.bg, fontFamily: FONT }}>
            <ChuyenDoiSoStyles />
            <div className="absolute inset-x-0 top-0 h-[680px] pointer-events-none overflow-hidden">
                <div className="absolute inset-0" style={{ background: `radial-gradient(55% 55% at 20% 30%, rgba(37,99,235,0.32), transparent 70%), radial-gradient(45% 50% at 80% 35%, ${cat.from}40, transparent 70%)` }} />
                <div className="absolute inset-0 cds-grid-bg" />
                <ParticleNetwork />
                <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: `linear-gradient(180deg, transparent, ${C.bg})` }} />
            </div>

            <div className="relative container mx-auto px-4 max-w-[1100px] pb-16">
                {/* Breadcrumb */}
                <nav className="flex items-center flex-wrap gap-1.5 text-[13px] pt-5" style={{ color: C.meta }}>
                    <Link to="/" className="hover:text-white transition-colors">Trang chủ</Link>
                    <ChevronRight size={14} className="opacity-60" />
                    <Link to={base} className="hover:text-white transition-colors">Chuyển đổi số</Link>
                    <ChevronRight size={14} className="opacity-60" />
                    <span className="text-white/90 truncate max-w-[60vw]">{item.name}</span>
                </nav>

                {/* ================= ĐẦU TRANG ================= */}
                <section className="grid grid-cols-1 md:grid-cols-[1fr_1fr] items-center gap-8 md:gap-12 py-10 md:py-12">
                    <div className="cds-in">
                        <p className="text-[13px] font-semibold uppercase tracking-[0.06em] mb-3" style={{ color: '#f7a81b' }}>{cat.label}</p>
                        <h1 className="text-[30px] md:text-[38px] font-semibold leading-[1.2]" style={{ ...titleGradient, textWrap: 'balance' }}>{item.name}</h1>
                        {item.awards?.length > 0 && (
                            <a href="#giai-thuong" className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium border-b border-dashed pb-0.5 opacity-90 hover:opacity-100 transition-opacity" style={{ color: 'var(--cds-gold)', borderColor: 'var(--cds-chip-border)' }}>
                                <Award size={14} /> {item.awards[0].title}
                            </a>
                        )}
                        <p className="text-[16px] leading-[1.7] mt-4" style={{ color: C.text }}>{item.summary}</p>
                        {item.url && <div className="mt-7"><AccessButton url={item.url} /></div>}
                    </div>
                    <div className="cds-in" style={{ animationDelay: '120ms' }}>
                        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.8),0_0_60px_-20px_rgba(103,232,249,0.35)] aspect-[5/3]">
                            <Cover item={item} large className="h-full" />
                        </div>
                    </div>
                </section>

                {/* ================= THÔNG TIN CHUNG ================= */}
                <Reveal as="section" className={`grid grid-cols-1 sm:grid-cols-2 ${INFO_COLS[info.filter((f) => !f.wide).length]} rounded-xl border border-white/[0.08] overflow-hidden mb-14`} style={{ background: 'var(--cds-panel)' }}>
                    {info.map((f) => {
                        const Icon = f.icon;
                        return (
                            <div key={f.k} className={`p-5 border-white/[0.06] border-b sm:border-r ${f.wide ? 'col-span-full border-r-0' : ''}`}>
                                <p className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide mb-2" style={{ color: C.metaSoft }}>
                                    <Icon size={13} /> {f.k}
                                </p>
                                {f.units ? (
                                    <ul className="space-y-2">
                                        {(Array.isArray(f.v) ? f.v : [f.v]).map((u) => (
                                            <li key={u} className="text-[14.5px] font-medium text-white/90"><UnitLine name={u} /></li>
                                        ))}
                                    </ul>
                                ) : Array.isArray(f.v) ? (
                                    <ul className="space-y-1.5">
                                        {f.v.map((l) => <li key={l} className="text-[14.5px] text-white/90 leading-snug">{l}</li>)}
                                    </ul>
                                ) : (
                                    <p className="text-[15px] font-medium text-white/90 leading-snug">
                                        {f.v}
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </Reveal>

                {/* ================= NỘI DUNG ================= */}
                <div className="grid grid-cols-1 gap-10">
                    <div className="space-y-14 min-w-0">
                        {item.awards?.length > 0 && (
                            <section id="giai-thuong" className="scroll-mt-6">
                                <SectionTitle icon={Award}>Giải thưởng, ghi nhận</SectionTitle>
                                <div className="space-y-5">
                                    {item.awards.map((a) => <AwardBlock key={a.title} award={a} refIndex={refIndex} />)}
                                </div>
                            </section>
                        )}

                        {!noMetrics && (
                            <section>
                                <SectionTitle icon={BarChart3}>Hiệu quả hoạt động</SectionTitle>
                                <Effectiveness item={item} refIndex={refIndex} />
                            </section>
                        )}

                        <Reveal as="section">
                            <SectionTitle icon={FileText}>Giới thiệu</SectionTitle>
                            <div className="space-y-4 text-[16px] leading-[1.8] sm:text-justify" style={{ color: C.text }}>
                                {item.description.map((p) => <p key={p.slice(0, 40)} className="indent-6">{p}</p>)}
                            </div>
                        </Reveal>

                        {item.gallery?.length > 0 && (
                            <Reveal as="section">
                                <SectionTitle icon={Images}>Hình ảnh hoạt động</SectionTitle>
                                <Gallery items={item.gallery} />
                            </Reveal>
                        )}

                        {item.functions?.length > 0 && (
                            <Reveal as="section">
                                <SectionTitle icon={Layers}>Chức năng chính</SectionTitle>
                                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {item.functions.map((f, i) => (
                                        <li key={f} className="flex items-start gap-3 rounded-xl border border-white/[0.07] p-4 transition-colors hover:border-white/20" style={{ background: 'var(--cds-soft)' }}>
                                            <span className="w-7 h-7 rounded-lg flex items-center justify-center text-[12.5px] font-bold text-white shrink-0" style={{ background: `linear-gradient(135deg, ${cat.from}, ${cat.to})` }}>{i + 1}</span>
                                            <span className="text-[14.5px] leading-relaxed text-white/95">{f}</span>
                                        </li>
                                    ))}
                                </ol>
                            </Reveal>
                        )}

                        <Reveal as="section">
                            <h3 className="text-[15px] font-semibold mb-3" style={{ color: C.meta }}>Nguồn thông tin</h3>
                            <ol className="space-y-2.5">
                                {item.sources.map((k, i) => {
                                    const s = SOURCES[k];
                                    const body = (
                                        <span className="flex items-start gap-3">
                                            <span className="min-w-[22px] h-[22px] rounded-md bg-white/10 text-white/95 text-[11px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                                            <span>
                                                <span className="block text-[14px] text-white/95 group-hover:text-white leading-snug">{s.title}</span>
                                                <span className="block text-[12.5px] mt-0.5" style={{ color: C.metaSoft }}>{s.site}{s.date ? ` · ${s.date}` : ''}</span>
                                            </span>
                                        </span>
                                    );
                                    const cls = 'group flex items-start justify-between gap-3 rounded-xl border border-white/[0.08] px-4 py-3 hover:border-white/20 transition-colors scroll-mt-24';
                                    return (
                                        <li key={k} id={`nguon-${i + 1}`}>
                                            {s.internal
                                                ? <Link to={s.url} className={cls}>{body}<ArrowUpRight size={16} className="shrink-0 mt-0.5 text-white/50" /></Link>
                                                : <a href={s.url} target="_blank" rel="noopener noreferrer" className={cls}>{body}<ExternalLink size={15} className="shrink-0 mt-0.5 text-white/50" /></a>}
                                        </li>
                                    );
                                })}
                            </ol>
                        </Reveal>
                    </div>

                </div>

                {/* ================= HỆ THỐNG KHÁC ================= */}
                <section className="mt-16">
                    <div className="flex items-end justify-between gap-4 mb-5">
                        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold" style={titleGradient}>Hệ thống khác</h2>
                        <Link to={base} className="inline-flex items-center gap-1 text-[14px] font-medium hover:text-white transition-colors" style={{ color: '#f7a81b' }}>Xem tất cả <ArrowRight size={15} /></Link>
                    </div>
                    <div className="cds-hscroll flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scroll-px-4 sm:scroll-px-0 -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
                        {others.map((s, i) => (
                            <Reveal key={s.slug} delay={i * 70} className="h-full w-[80%] shrink-0 snap-start sm:w-auto"><SoftwareCard item={s} /></Reveal>
                        ))}
                    </div>
                </section>
            </div>
        </div>
        </CdsTheme.Provider>
    );
}
