import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
    ArrowRight, ArrowUpRight, BookOpen, BookOpenCheck, Briefcase, Building2, ChevronLeft, ChevronRight, Flag, GraduationCap, HelpCircle,
    Info, MonitorPlay, Quote, Search, Users, Wrench, X,
} from 'lucide-react';
import {
    HANDBOOK, HANDBOOK_CHECKED, HANDBOOK_GROUPS, HANDBOOK_SOURCE, RESOURCES, RESOURCE_AUDIENCES, RESOURCE_KINDS, RESOURCE_SOURCE_NOTE,
} from '../../data/chuyenDoiSoGuides';
import {
    C, CdsTheme, ChuyenDoiSoStyles, FONT, Reveal, themeVars, titleGradient, useCds, useSectionFont,
} from './ChuyenDoiSoShared';
import PageBanner from './ChuyenDoiSoPageBanner';

const ICONS = { BookOpen, Users, Briefcase, Building2, Flag, GraduationCap, Wrench, MonitorPlay };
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

/* ===================== Trang Cẩm nang chuyển đổi số ===================== */

const groupOf = (k) => HANDBOOK_GROUPS.find((g) => g.key === k);
const itemsOf = (g) => HANDBOOK.filter((it) => it.group === g);

const HandbookArticle = ({ item, onGo }) => {
    const g = groupOf(item.group);
    const list = itemsOf(item.group);
    const idx = HANDBOOK.findIndex((x) => x.key === item.key);
    const prev = HANDBOOK[idx - 1];
    const next = HANDBOOK[idx + 1];
    const pos = list.findIndex((x) => x.key === item.key) + 1;
    return (
        <article className="cds-keep relative overflow-hidden rounded-2xl border p-5 sm:p-7" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
            <img src={DRUM_IMG} alt="" aria-hidden="true" className="cds-drum-img cds-guide-drum absolute -right-40 -top-40 w-[460px] h-[460px] max-w-none opacity-[0.1] pointer-events-none" />
            <p className="relative text-[13px] font-semibold uppercase tracking-[0.04em]" style={{ color: C.gold }}>{g.label} · Mục {pos}/{list.length}</p>
            <h2 className="relative mt-2 text-[24px] sm:text-[28px] font-semibold leading-tight" style={titleGradient}>{item.title}</h2>

            {item.pending ? (
                <p className="relative mt-5 flex gap-2.5 rounded-xl border px-4 py-3 text-[14.5px] leading-relaxed" style={{ borderColor: 'rgba(255,214,107,0.35)', background: 'rgba(255,194,25,0.07)', color: C.text }}>
                    <Info size={17} className="shrink-0 mt-0.5" style={{ color: C.gold }} />{item.pending}
                </p>
            ) : (
                <div className="relative mt-4 space-y-3">
                    {item.summary.map((p) => <p key={p} className="text-[15.5px] leading-[1.75]" style={{ color: C.text }}>{p}</p>)}
                </div>
            )}

            {item.questions.length > 0 && (
                <div className="relative mt-7">
                    <p className="flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.04em]" style={{ color: C.gold }}><HelpCircle size={16} /> Các câu hỏi trong mục</p>
                    <ol className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {item.questions.map((q, i) => (
                            <li key={q} className="flex gap-3 rounded-xl border px-3.5 py-3" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-panel)' }}>
                                <span className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[12px] font-bold" style={GOLD}>{i + 1}</span>
                                <span className="text-[14.5px] leading-snug pt-0.5" style={{ color: C.text }}>{q}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            )}

            {item.stories.length > 0 && (
                <div className="relative mt-6">
                    <p className="flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.04em]" style={{ color: C.gold }}><Quote size={15} /> Câu chuyện minh họa</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {item.stories.map((s) => <span key={s} className="rounded-full border px-3.5 py-1.5 text-[13.5px]" style={{ borderColor: 'var(--cds-chip-border)', color: C.text, background: 'var(--cds-badge-bg)' }}>{s}</span>)}
                    </div>
                </div>
            )}

            <div className="relative mt-7 flex flex-wrap items-center gap-3">
                <a href={item.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-transform hover:-translate-y-0.5" style={GOLD}>
                    Đọc toàn văn <ArrowUpRight size={15} />
                </a>
                <span className="text-[12.5px]" style={{ color: C.meta }}>Nguồn: {HANDBOOK_SOURCE}. Đối chiếu ngày {HANDBOOK_CHECKED}.</span>
            </div>

            <div className="relative mt-7 pt-5 border-t grid grid-cols-2 gap-3" style={DIVIDER}>
                {prev ? (
                    <button type="button" onClick={() => onGo(prev.key)} className="group text-left min-w-0">
                        <span className="flex items-center gap-1 text-[12.5px]" style={{ color: C.meta }}><ChevronLeft size={14} /> Mục trước</span>
                        <span className="block mt-1 text-[14.5px] font-semibold leading-snug group-hover:underline" style={{ color: C.text }}>{prev.title}</span>
                    </button>
                ) : <span />}
                {next && (
                    <button type="button" onClick={() => onGo(next.key)} className="group text-right min-w-0">
                        <span className="flex items-center justify-end gap-1 text-[12.5px]" style={{ color: C.meta }}>Mục tiếp theo <ChevronRight size={14} /></span>
                        <span className="block mt-1 text-[14.5px] font-semibold leading-snug group-hover:underline" style={{ color: C.text }}>{next.title}</span>
                    </button>
                )}
            </div>
        </article>
    );
};

export default function ChuyenDoiSoGuidePage({ mode = 'dark' }) {
    const base = mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so';
    useSectionFont();
    const [params, setParams] = useSearchParams();
    const byKey = HANDBOOK.find((x) => x.key === params.get('muc'));
    const groupKey = byKey ? byKey.group : (groupOf(params.get('nhom')) ? params.get('nhom') : 'co-ban');
    const item = byKey || itemsOf(groupKey)[0];
    useEffect(() => { document.title = `${item.title} - Cẩm nang chuyển đổi số - Cổng Pháp luật quốc gia`; }, [item.key]);
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const go = (key) => {
        setParams({ muc: key }, { replace: false });
        document.getElementById('cds-hb-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const list = itemsOf(groupKey);

    return (
        <Shell
            mode={mode}
            base={base}
            banner={(
                <PageBanner
                    crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Cẩm nang chuyển đổi số' }]}
                    title="Cẩm nang chuyển đổi số"
                    desc="Giải đáp những câu hỏi cơ bản về chuyển đổi số và hướng dẫn cách tiếp cận chuyển đổi số đối với người dân, doanh nghiệp và cơ quan nhà nước."
                />
            )}
        >
            {/* Nhóm cẩm nang */}
            <div id="cds-hb-top" className="cds-chip-scroll flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0 scroll-mt-6" role="tablist" aria-label="Nhóm cẩm nang">
                {HANDBOOK_GROUPS.map((g) => {
                    const on = g.key === groupKey;
                    const Icon = ICONS[g.icon] || BookOpen;
                    return (
                        <button key={g.key} type="button" role="tab" aria-selected={on} onClick={() => setParams({ nhom: g.key }, { replace: true })} className="shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-semibold border transition-all" style={on ? CHIP_ON : CHIP_OFF}>
                            <Icon size={15} /> {g.label}
                            <span className="text-[11.5px] min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center" style={on ? { background: 'rgba(5,20,64,0.16)' } : { background: 'var(--cds-badge-bg)', color: 'var(--cds-badge-fg)' }}>{itemsOf(g.key).length}</span>
                        </button>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-6 lg:gap-8 pt-6">
                {/* Mục lục của nhóm */}
                <nav aria-label={`Các mục của ${groupOf(groupKey).label}`} className="lg:sticky lg:top-6 h-fit rounded-2xl border p-3" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                    <p className="px-2 pt-1 pb-2 text-[13px] font-semibold uppercase tracking-[0.04em]" style={{ color: C.gold }}>{groupOf(groupKey).label}</p>
                    <ul className="space-y-1">
                        {list.map((it, i) => {
                            const on = it.key === item.key;
                            return (
                                <li key={it.key}>
                                    <button type="button" onClick={() => go(it.key)} aria-current={on ? 'page' : undefined} className="w-full flex gap-2.5 text-left rounded-xl px-2.5 py-2.5 text-[14.5px] leading-snug transition-colors" style={on ? { background: 'rgba(255,194,25,0.14)', color: C.text, boxShadow: 'inset 3px 0 0 #ffc219' } : { color: C.text }}>
                                        <span className="text-[12.5px] font-semibold w-5 shrink-0 pt-px" style={{ color: C.gold }}>{String(i + 1).padStart(2, '0')}</span>
                                        <span className={on ? 'font-semibold' : ''}>{it.title}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div key={item.key} className="min-w-0">
                    <Reveal><HandbookArticle item={item} onGo={go} /></Reveal>
                </div>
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
                    <span className="block text-[12.5px] font-semibold uppercase tracking-[0.04em]" style={{ color: C.gold }}>{k.label}</span>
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
    useEffect(() => { document.title = 'Tài liệu chuyển đổi số - Chuyển đổi số - Cổng Pháp luật quốc gia'; window.scrollTo(0, 0); }, []);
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
                    crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Tài liệu chuyển đổi số' }]}
                    title="Tài liệu chuyển đổi số"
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
                <Link to={`${base}/cam-nang`} className="shrink-0 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold" style={GOLD}><BookOpenCheck size={16} /> Cẩm nang chuyển đổi số</Link>
            </div>
        </Shell>
    );
}

/* ===================== 2 khối trên trang chính (mỗi khối 50%): Cẩm nang chuyển đổi số / Tài liệu chuyển đổi số ===================== */

const HalfHead = ({ to, title }) => (
    <div className="flex items-end justify-between gap-3 pb-3 mb-5 border-b" style={DIVIDER}>
        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight">
            <Link to={to} className="group inline" style={titleGradient}>
                {title}
                <ChevronRight size={26} className="inline-block ml-1.5 -mt-1 align-middle w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] transition-transform duration-300 group-hover:translate-x-1" style={{ color: C.gold }} />
            </Link>
        </h2>
    </div>
);

export const GuideResourcesBlock = () => {
    const { base } = useCds();
    const groups = HANDBOOK_GROUPS.filter((g) => !g.minor);
    return (
        <section className="pt-14" aria-label="Cẩm nang và tài liệu chuyển đổi số">
            <style>{GUIDE_CSS}</style>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-y-0">
                {/* Cẩm nang chuyển đổi số */}
                <Reveal id="cam-nang-chuyen-doi-so" className="flex flex-col md:grid md:grid-rows-subgrid md:row-span-2 min-w-0 scroll-mt-6">
                    <HalfHead to={`${base}/cam-nang`} title="Cẩm nang chuyển đổi số" />
                    <div className="flex flex-col gap-2.5">
                        {groups.map((g) => {
                            const Icon = ICONS[g.icon] || BookOpen;
                            return (
                                <Link key={g.key} to={`${base}/cam-nang?nhom=${g.key}`} className="cds-aud-card cds-keep group relative overflow-hidden flex-1 flex items-center gap-4 rounded-2xl border px-4 py-3.5" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                                    <img src={DRUM_IMG} alt="" aria-hidden="true" className="cds-drum-img cds-guide-drum absolute -right-24 top-1/2 -translate-y-1/2 w-[280px] h-[280px] max-w-none opacity-[0.14] pointer-events-none" />
                                    <span className="relative w-11 h-11 rounded-xl shrink-0 flex items-center justify-center text-white shadow-[0_10px_22px_-12px_rgba(0,0,0,0.7)]" style={{ background: `linear-gradient(135deg, ${g.tone[0]}, ${g.tone[1]})` }}><Icon size={20} /></span>
                                    <span className="relative min-w-0 flex-1">
                                        <span className="block text-[16.5px] font-semibold leading-snug" style={{ color: C.text }}>{g.label}</span>
                                        <span className="block mt-0.5 text-[13.5px] leading-snug" style={{ color: C.meta }}>{g.desc}</span>
                                    </span>
                                    <ChevronRight size={20} className="relative shrink-0 transition-transform group-hover:translate-x-1" style={{ color: C.gold }} />
                                </Link>
                            );
                        })}
                    </div>
                </Reveal>

                {/* Tài liệu chuyển đổi số */}
                <Reveal id="tai-lieu-chuyen-doi-so" delay={80} className="flex flex-col md:grid md:grid-rows-subgrid md:row-span-2 min-w-0 scroll-mt-6">
                    <HalfHead to={`${base}/tai-lieu`} title="Tài liệu chuyển đổi số" />
                    <div className="[&>a+a]:border-t -mt-3.5">
                        {SORTED_RES.slice(0, 5).map((r) => <ResourceRow key={r.key} r={r} />)}
                    </div>
                </Reveal>
            </div>
        </section>
    );
};
