import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
    ArrowRight, ArrowUpRight, BookOpen, BookOpenCheck, Bot, Briefcase, Building2, ChevronDown, Database, FilePen, FileSearch,
    GraduationCap, HeartHandshake, Info, Lightbulb, ListChecks, MessageSquareWarning, MonitorPlay, Search, ShieldAlert,
    ShieldCheck, Users, Wrench, X,
} from 'lucide-react';
import {
    GUIDES, GUIDE_AUDIENCES, RESOURCES, RESOURCE_AUDIENCES, RESOURCE_KINDS, RESOURCE_SOURCE_NOTE, SAFETY_TIPS,
} from '../../data/chuyenDoiSoGuides';
import {
    C, CdsTheme, ChuyenDoiSoStyles, FONT, Reveal, themeVars, titleGradient, useCds, useSectionFont,
} from './ChuyenDoiSoShared';
import PageBanner from './ChuyenDoiSoPageBanner';

const ICONS = {
    FileSearch, Bot, FilePen, MessageSquareWarning, ShieldCheck, Database, HeartHandshake, Briefcase, Lightbulb,
    GraduationCap, Wrench, BookOpen, MonitorPlay,
};
const AUDIENCE_ICON = { 'nguoi-dan': Users, 'doanh-nghiep': Briefcase, 'co-quan': Building2 };
const AUDIENCE_TONE = { 'nguoi-dan': ['#1d4ed8', '#0ea5e9'], 'doanh-nghiep': ['#0f766e', '#2dd4bf'], 'co-quan': ['#4338ca', '#a78bfa'] };
const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };
const GOLD = { background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440' };
const CHIP_ON = { ...GOLD, borderColor: 'transparent', boxShadow: '0 8px 20px -10px rgba(255,194,25,0.7)' };
const CHIP_OFF = { background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' };
const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';
const kindOf = (k) => RESOURCE_KINDS.find((x) => x.key === k);
const toTime = (d) => { const [dd, mm, yy] = d.split('/').map(Number); return new Date(yy, mm - 1, dd).getTime(); };
const SORTED_RES = [...RESOURCES].sort((a, b) => toTime(b.date) - toTime(a.date));
const fold = (s = '') => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

const GUIDE_CSS = `
    .cds-res-card { transition: transform .35s cubic-bezier(.22,.8,.24,1), border-color .35s ease, box-shadow .35s ease; }
    .cds-res-card:hover { transform: translateY(-3px); border-color: rgba(255,214,107,0.55) !important; box-shadow: 0 22px 40px -26px rgba(0,0,0,0.7); }
    .cds-res-card:hover .cds-res-title { color: var(--cds-gold) !important; }
    .cds-aud-card { transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease; }
    .cds-aud-card:hover { transform: translateY(-3px); }
    .cds-light .cds-drum-img.cds-guide-drum { opacity: .12 !important; }
`;

// Liên kết: nội bộ dùng Link, bên ngoài mở tab mới, khối trên trang chính dẫn về trang chính kèm neo
const SmartLink = ({ link, className, style, children }) => {
    const { base } = useCds();
    if (link.external) return <a href={link.href} target="_blank" rel="noreferrer" className={className} style={style}>{children}</a>;
    const to = link.section ? `${base}${link.href}` : link.href;
    return <Link to={to} className={className} style={style}>{children}</Link>;
};

const Shell = ({ mode, base, banner, children }) => (
    <CdsTheme.Provider value={{ mode, base }}>
        <div className={`cds-${mode} relative min-h-screen overflow-hidden`} style={{ ...themeVars(mode), background: C.bg, fontFamily: FONT }}>
            <ChuyenDoiSoStyles />
            <style>{GUIDE_CSS}</style>
            {banner}
            <div className="relative container mx-auto px-4 max-w-[1100px] pb-24">{children}</div>
        </div>
    </CdsTheme.Provider>
);

/* ===================== Cẩm nang: thẻ hướng dẫn ===================== */

const GuideCard = ({ g, open, onToggle, tone }) => {
    const Icon = ICONS[g.icon] || BookOpen;
    const id = `guide-${g.key}`;
    return (
        <article id={g.key} className="cds-keep rounded-2xl border overflow-hidden scroll-mt-24" style={{ borderColor: open ? 'rgba(255,214,107,0.45)' : 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
            <h3>
                <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={id} className="w-full flex items-center gap-4 px-5 sm:px-6 py-5 text-left">
                    <span className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center text-white shadow-[0_10px_22px_-12px_rgba(0,0,0,0.7)]" style={{ background: `linear-gradient(135deg, ${tone[0]}, ${tone[1]})` }}>
                        <Icon size={22} />
                    </span>
                    <span className="flex-1 min-w-0">
                        <span className="block text-[17px] sm:text-[18px] font-semibold leading-snug" style={{ color: C.text }}>{g.title}</span>
                        <span className="block mt-1 text-[13px]" style={{ color: C.meta }}>Thực hiện tại: {g.where}</span>
                    </span>
                    <ChevronDown size={20} className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} style={{ color: C.gold }} />
                </button>
            </h3>
            {open && (
                <div id={id} className="px-5 sm:px-6 pb-6 border-t" style={DIVIDER}>
                    <p className="pt-5 text-[15px] leading-relaxed" style={{ color: C.text }}>{g.intro}</p>
                    <div className={`mt-5 grid gap-6 ${g.prepare.length ? 'md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]' : ''}`}>
                        {g.prepare.length > 0 && (
                            <div className="rounded-xl border p-4 h-fit" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-panel)' }}>
                                <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em]" style={{ color: C.gold }}><ListChecks size={15} /> Chuẩn bị</p>
                                <ul className="mt-3 space-y-2">
                                    {g.prepare.map((p) => (
                                        <li key={p} className="flex gap-2 text-[14px] leading-relaxed" style={{ color: C.text }}>
                                            <span className="mt-[9px] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: C.gold }} />{p}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <ol className="relative">
                            {g.steps.map((s, i) => (
                                <li key={s.t} className="relative flex gap-4 pb-5 last:pb-0">
                                    {i < g.steps.length - 1 && <span className="absolute left-[15px] top-9 bottom-0 w-px" style={{ background: 'var(--cds-chip-border)' }} aria-hidden="true" />}
                                    <span className="relative w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[14px] font-bold" style={GOLD}>{i + 1}</span>
                                    <span className="min-w-0 pt-1">
                                        <span className="block text-[15.5px] font-semibold" style={{ color: C.text }}>{s.t}</span>
                                        <span className="block mt-1 text-[14.5px] leading-relaxed" style={{ color: C.meta }}>{s.d}</span>
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </div>
                    {g.note && (
                        <p className="mt-5 flex gap-2.5 rounded-xl border px-4 py-3 text-[14px] leading-relaxed" style={{ borderColor: 'rgba(255,214,107,0.35)', background: 'rgba(255,194,25,0.07)', color: C.text }}>
                            <Info size={17} className="shrink-0 mt-0.5" style={{ color: C.gold }} />{g.note}
                        </p>
                    )}
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <SmartLink link={g.link} className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-transform hover:-translate-y-0.5" style={GOLD}>
                            {g.link.label}
                            {g.link.external ? <ArrowUpRight size={15} /> : <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />}
                        </SmartLink>
                        {g.guide && (
                            <SmartLink link={g.guide} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[14px] font-semibold border" style={CHIP_OFF}>
                                {g.guide.label} {g.guide.external ? <ArrowUpRight size={14} /> : <ArrowRight size={14} />}
                            </SmartLink>
                        )}
                    </div>
                    <p className="mt-4 text-[12.5px]" style={{ color: C.meta }}>Nguồn hướng dẫn: {g.source}.</p>
                </div>
            )}
        </article>
    );
};

const ResourceRow = ({ r }) => {
    const k = kindOf(r.kind);
    const Icon = ICONS[k?.icon] || BookOpen;
    return (
        <a href={r.url} target="_blank" rel="noreferrer" className="group flex items-start gap-3 py-3.5" style={DIVIDER}>
            <span className="w-9 h-9 rounded-lg shrink-0 flex items-center justify-center text-white" style={{ background: `linear-gradient(135deg, ${k.tone[0]}, ${k.tone[1]})` }}><Icon size={17} /></span>
            <span className="min-w-0">
                <span className="cds-res-title block text-[14.5px] font-semibold leading-snug transition-colors group-hover:underline" style={{ color: C.text }}>{r.title}</span>
                <span className="block mt-1 text-[12.5px]" style={{ color: C.meta }}>{k.label} · {r.issuer} · {r.date}</span>
            </span>
            <ArrowUpRight size={15} className="shrink-0 mt-1 ml-auto" style={{ color: C.gold }} />
        </a>
    );
};

/* ===================== Trang Cẩm nang sử dụng dịch vụ pháp lý số ===================== */

export default function ChuyenDoiSoGuidePage({ mode = 'dark' }) {
    const base = mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so';
    useSectionFont();
    const [params, setParams] = useSearchParams();
    const aud = GUIDE_AUDIENCES.some((a) => a.key === params.get('doi-tuong')) ? params.get('doi-tuong') : 'nguoi-dan';
    const guides = useMemo(() => GUIDES.filter((g) => g.audiences.includes(aud)), [aud]);
    const resources = useMemo(() => SORTED_RES.filter((r) => r.audiences.includes(aud)).slice(0, 4), [aud]);
    const [openKeys, setOpenKeys] = useState(() => new Set([guides[0]?.key]));
    useEffect(() => { document.title = 'Cẩm nang sử dụng dịch vụ pháp lý số - Chuyển đổi số - Cổng Pháp luật quốc gia'; window.scrollTo(0, 0); }, []);
    useEffect(() => { setOpenKeys(new Set([guides[0]?.key])); }, [aud]); // eslint-disable-line react-hooks/exhaustive-deps
    const toggle = (k) => setOpenKeys((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; });
    const tone = AUDIENCE_TONE[aud];

    return (
        <Shell
            mode={mode}
            base={base}
            banner={(
                <PageBanner
                    crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Cẩm nang sử dụng dịch vụ pháp lý số' }]}
                    title="Cẩm nang sử dụng dịch vụ pháp lý số"
                    desc="Hướng dẫn từng bước giúp người dân, doanh nghiệp, cơ quan, tổ chức tiếp cận và sử dụng các dịch vụ pháp lý trên môi trường số một cách thuận tiện, an toàn."
                />
            )}
        >
            {/* Chọn đối tượng */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="tablist" aria-label="Chọn đối tượng">
                {GUIDE_AUDIENCES.map((a) => {
                    const on = a.key === aud;
                    const Icon = AUDIENCE_ICON[a.key];
                    const t = AUDIENCE_TONE[a.key];
                    const count = GUIDES.filter((g) => g.audiences.includes(a.key)).length;
                    return (
                        <button
                            key={a.key}
                            type="button"
                            role="tab"
                            aria-selected={on}
                            onClick={() => setParams({ 'doi-tuong': a.key }, { replace: true })}
                            className="cds-aud-card cds-keep relative overflow-hidden text-left rounded-2xl border p-4 sm:p-5 flex items-start gap-3.5"
                            style={on
                                ? { borderColor: 'rgba(255,214,107,0.7)', background: `linear-gradient(135deg, ${t[0]}, ${t[1]})`, boxShadow: '0 18px 36px -22px rgba(0,0,0,0.8)' }
                                : { borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}
                        >
                            <span className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center" style={on ? { background: 'rgba(255,255,255,0.2)', color: '#fff' } : { background: `linear-gradient(135deg, ${t[0]}, ${t[1]})`, color: '#fff' }}><Icon size={21} /></span>
                            <span className="min-w-0">
                                <span className="flex items-center gap-2 text-[17px] font-semibold" style={{ color: on ? '#fff' : C.text }}>
                                    {a.label}
                                    <span className="text-[11.5px] min-w-[22px] h-[20px] px-1.5 rounded-full flex items-center justify-center" style={on ? { background: 'rgba(255,255,255,0.22)', color: '#fff' } : { background: 'var(--cds-badge-bg)', color: 'var(--cds-badge-fg)' }}>{count}</span>
                                </span>
                                <span className="block mt-1 text-[13px] leading-snug" style={{ color: on ? 'rgba(255,255,255,0.88)' : C.meta }}>{a.desc}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 pt-8">
                <div key={aud} className="flex flex-col gap-4 min-w-0">
                    {guides.map((g, i) => (
                        <Reveal key={g.key} delay={Math.min(i, 4) * 50}>
                            <GuideCard g={g} tone={tone} open={openKeys.has(g.key)} onToggle={() => toggle(g.key)} />
                        </Reveal>
                    ))}
                </div>

                <aside className="flex flex-col gap-5 lg:sticky lg:top-6 h-fit">
                    <div className="rounded-2xl border p-5" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                        <p className="text-[13px] font-semibold uppercase tracking-[0.08em]" style={{ color: C.gold }}>Nội dung hướng dẫn</p>
                        <ul className="mt-3 space-y-1">
                            {guides.map((g, i) => (
                                <li key={g.key}>
                                    <button
                                        type="button"
                                        onClick={() => { setOpenKeys((s) => new Set(s).add(g.key)); setTimeout(() => document.getElementById(g.key)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30); }}
                                        className="w-full flex gap-2.5 text-left py-1.5 text-[14px] leading-snug hover:underline"
                                        style={{ color: C.text }}
                                    >
                                        <span className="text-[12.5px] font-semibold w-5 shrink-0 pt-px" style={{ color: C.gold }}>{String(i + 1).padStart(2, '0')}</span>{g.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="cds-keep relative overflow-hidden rounded-2xl border p-5" style={{ borderColor: 'rgba(248,113,113,0.35)', background: 'var(--cds-card-bg)' }}>
                        <img src={DRUM_IMG} alt="" aria-hidden="true" className="cds-drum-img cds-guide-drum absolute -right-24 -bottom-24 w-[240px] h-[240px] max-w-none opacity-[0.12] pointer-events-none" />
                        <p className="relative flex items-center gap-2 text-[15px] font-semibold" style={{ color: C.text }}><ShieldAlert size={18} className="text-rose-400" /> An toàn khi sử dụng dịch vụ số</p>
                        <ul className="relative mt-3 space-y-2.5">
                            {SAFETY_TIPS.map((t) => (
                                <li key={t} className="flex gap-2 text-[13.5px] leading-relaxed" style={{ color: C.meta }}>
                                    <span className="mt-[8px] w-1.5 h-1.5 rounded-full shrink-0 bg-rose-400" />{t}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {resources.length > 0 && (
                        <div className="rounded-2xl border p-5" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                            <p className="text-[13px] font-semibold uppercase tracking-[0.08em]" style={{ color: C.gold }}>Tài liệu tham khảo</p>
                            <div className="mt-1 [&>a+a]:border-t">
                                {resources.map((r) => <ResourceRow key={r.key} r={r} />)}
                            </div>
                            <Link to={`${base}/tai-lieu`} className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold" style={{ color: C.gold }}>Tất cả tài liệu, hướng dẫn <ArrowRight size={14} /></Link>
                        </div>
                    )}
                </aside>
            </div>
        </Shell>
    );
}

/* ===================== Trang Tài liệu, hướng dẫn ===================== */

const ResourceCard = ({ r }) => {
    const k = kindOf(r.kind);
    const Icon = ICONS[k.icon] || BookOpen;
    return (
        <a href={r.url} target="_blank" rel="noreferrer" className="cds-res-card cds-keep group relative h-full flex flex-col overflow-hidden rounded-2xl border p-5 sm:p-6" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
            <span className="absolute -top-14 -right-14 w-40 h-40 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, ${k.tone[1]}33, transparent 70%)` }} aria-hidden="true" />
            <span className="relative flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center text-white shadow-[0_10px_22px_-12px_rgba(0,0,0,0.7)]" style={{ background: `linear-gradient(135deg, ${k.tone[0]}, ${k.tone[1]})` }}><Icon size={20} /></span>
                <span className="min-w-0">
                    <span className="block text-[12.5px] font-semibold uppercase tracking-[0.08em]" style={{ color: C.gold }}>{k.label}</span>
                    <span className="block text-[12.5px]" style={{ color: C.meta }}>{r.issuer} · {r.date}</span>
                </span>
            </span>
            <span className="cds-res-title relative mt-4 text-[17px] font-semibold leading-snug transition-colors" style={{ color: C.text }}>{r.title}</span>
            <span className="relative mt-2 text-[14px] leading-relaxed" style={{ color: C.meta }}>{r.desc}</span>
            <span className="relative mt-auto pt-4 flex flex-wrap items-center gap-2">
                {r.audiences.map((a) => (
                    <span key={a} className="rounded-full px-2.5 py-1 text-[12px] border" style={{ borderColor: 'var(--cds-chip-border)', color: C.meta }}>{RESOURCE_AUDIENCES.find((x) => x.key === a)?.label}</span>
                ))}
                <span className="ml-auto inline-flex items-center gap-1 text-[13.5px] font-semibold" style={{ color: C.gold }}>Xem tài liệu <ArrowUpRight size={14} /></span>
            </span>
        </a>
    );
};

const ChipRow = ({ label, items, value, onChange }) => (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <span className="text-[13px] font-semibold shrink-0 w-[92px]" style={{ color: C.meta }}>{label}</span>
        <div className="cds-chip-scroll flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0" role="group" aria-label={label}>
            {items.map((t) => {
                const on = value === t.key;
                return (
                    <button key={t.key} type="button" onClick={() => onChange(t.key)} aria-pressed={on} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold border transition-all" style={on ? CHIP_ON : CHIP_OFF}>
                        {t.label}
                        <span className="text-[11px] min-w-[20px] h-[19px] px-1.5 rounded-full flex items-center justify-center" style={on ? { background: 'rgba(5,20,64,0.16)' } : { background: 'var(--cds-badge-bg)', color: 'var(--cds-badge-fg)' }}>{t.count}</span>
                    </button>
                );
            })}
        </div>
    </div>
);

export function ChuyenDoiSoResourcesPage({ mode = 'dark' }) {
    const base = mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so';
    useSectionFont();
    const [q, setQ] = useState('');
    const [kind, setKind] = useState('all');
    const [aud, setAud] = useState('all');
    useEffect(() => { document.title = 'Tài liệu, hướng dẫn - Chuyển đổi số - Cổng Pháp luật quốc gia'; window.scrollTo(0, 0); }, []);
    const kw = fold(q.trim());
    const match = (r, k, a) => (k === 'all' || r.kind === k) && (a === 'all' || r.audiences.includes(a)) && (!kw || fold(`${r.title} ${r.desc} ${r.issuer}`).includes(kw));
    const list = SORTED_RES.filter((r) => match(r, kind, aud));
    const kinds = [{ key: 'all', label: 'Tất cả' }, ...RESOURCE_KINDS].map((t) => ({ ...t, count: SORTED_RES.filter((r) => match(r, t.key, aud)).length }));
    const auds = [{ key: 'all', label: 'Tất cả' }, ...RESOURCE_AUDIENCES].map((t) => ({ ...t, count: SORTED_RES.filter((r) => match(r, kind, t.key)).length }));

    return (
        <Shell
            mode={mode}
            base={base}
            banner={(
                <PageBanner
                    crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Tài liệu, hướng dẫn' }]}
                    title="Tài liệu, hướng dẫn"
                    desc="Tài liệu bồi dưỡng, hướng dẫn kỹ thuật, cẩm nang và nền tảng học trực tuyến phục vụ công tác chuyển đổi số, nâng cao kỹ năng số và bảo đảm an toàn thông tin."
                />
            )}
        >
            <div className="flex flex-col gap-3 pb-5 border-b" style={DIVIDER}>
                <label className="relative max-w-[520px]">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: C.meta }} />
                    <input
                        type="search"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Tìm theo tên tài liệu, nội dung, cơ quan..."
                        aria-label="Tìm kiếm tài liệu"
                        className="w-full rounded-full border outline-none py-3 pl-11 pr-11 text-[15px] transition-shadow focus:shadow-[0_0_0_3px_rgba(255,194,25,0.25)] [&::-webkit-search-cancel-button]:hidden"
                        style={{ background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' }}
                    />
                    {q && (
                        <button type="button" onClick={() => setQ('')} aria-label="Xóa từ khóa" className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center" style={{ color: C.meta }}><X size={16} /></button>
                    )}
                </label>
                <ChipRow label="Loại tài liệu" items={kinds} value={kind} onChange={setKind} />
                <ChipRow label="Đối tượng" items={auds} value={aud} onChange={setAud} />
            </div>

            {list.length === 0 && <p className="text-center py-16 text-[15px]" style={{ color: C.meta }}>Không tìm thấy tài liệu phù hợp.</p>}
            <div key={`${kind}-${aud}-${kw}`} className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                {list.map((r, i) => <Reveal key={r.key} delay={(i % 2) * 70} className="h-full"><ResourceCard r={r} /></Reveal>)}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between rounded-2xl border px-5 py-4" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-panel)' }}>
                <p className="text-[13.5px] leading-relaxed" style={{ color: C.meta }}><b style={{ color: C.text }}>Lưu ý:</b> {RESOURCE_SOURCE_NOTE}</p>
                <Link to={`${base}/cam-nang`} className="shrink-0 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold" style={GOLD}><BookOpenCheck size={16} /> Cẩm nang sử dụng dịch vụ</Link>
            </div>
        </Shell>
    );
}

/* ===================== Khối "Cẩm nang, tài liệu hướng dẫn" trên trang chính ===================== */

export const GuideResourcesBlock = () => {
    const { base } = useCds();
    return (
        <section id="cam-nang-tai-lieu" className="pt-14 scroll-mt-6" aria-labelledby="cds-guide-title">
            <style>{GUIDE_CSS}</style>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-3 mb-6 border-b" style={DIVIDER}>
                <div>
                    <h2 id="cds-guide-title" className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight" style={titleGradient}>Cẩm nang, tài liệu hướng dẫn</h2>
                    <p className="mt-1 text-[14.5px]" style={{ color: C.meta }}>Hướng dẫn sử dụng dịch vụ pháp lý số theo từng đối tượng và tài liệu phục vụ công tác chuyển đổi số.</p>
                </div>
                <Link to={`${base}/tai-lieu`} className="group shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold border" style={{ color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                    Tất cả tài liệu <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-8">
                <div className="flex flex-col gap-3">
                    {GUIDE_AUDIENCES.map((a, i) => {
                        const Icon = AUDIENCE_ICON[a.key];
                        const t = AUDIENCE_TONE[a.key];
                        const count = GUIDES.filter((g) => g.audiences.includes(a.key)).length;
                        return (
                            <Reveal key={a.key} delay={i * 60}>
                                <Link to={`${base}/cam-nang?doi-tuong=${a.key}`} className="cds-aud-card cds-keep group relative overflow-hidden flex items-center gap-4 rounded-2xl border p-4 sm:p-5" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                                    <img src={DRUM_IMG} alt="" aria-hidden="true" className="cds-drum-img cds-guide-drum absolute -right-16 top-1/2 -translate-y-1/2 w-[200px] h-[200px] max-w-none opacity-[0.12] pointer-events-none" />
                                    <span className="relative w-12 h-12 rounded-xl shrink-0 flex items-center justify-center text-white shadow-[0_10px_22px_-12px_rgba(0,0,0,0.7)]" style={{ background: `linear-gradient(135deg, ${t[0]}, ${t[1]})` }}><Icon size={22} /></span>
                                    <span className="relative min-w-0 flex-1">
                                        <span className="block text-[17px] font-semibold" style={{ color: C.text }}>Cẩm nang cho {a.label.toLowerCase()}</span>
                                        <span className="block mt-0.5 text-[13.5px] leading-snug" style={{ color: C.meta }}>{a.desc}</span>
                                    </span>
                                    <span className="relative shrink-0 hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold" style={{ color: C.gold }}>{count} hướng dẫn <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" /></span>
                                </Link>
                            </Reveal>
                        );
                    })}
                </div>
                <Reveal delay={80}>
                    <div className="rounded-2xl border px-5 py-2" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                        <p className="pt-3 text-[13px] font-semibold uppercase tracking-[0.08em]" style={{ color: C.gold }}>Tài liệu mới</p>
                        <div className="[&>a+a]:border-t">
                            {SORTED_RES.slice(0, 4).map((r) => <ResourceRow key={r.key} r={r} />)}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};
