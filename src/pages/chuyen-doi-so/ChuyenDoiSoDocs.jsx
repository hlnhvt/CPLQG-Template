import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarCheck2, CalendarDays, ChevronRight, FileText, Landmark, Loader2, Search, X } from 'lucide-react';
import { DOC_GROUPS, DOCUMENTS, getDocument, getSoftware } from '../../data/chuyenDoiSoData';
import {
    C, CdsTheme, ChuyenDoiSoStyles, FONT, Pagination, Reveal, themeVars, titleGradient, useCds, useSectionFont,
} from './ChuyenDoiSoShared';
import PageBanner from './ChuyenDoiSoPageBanner';

const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';
const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };
const DOC_CSS = `
    .cds-doc-link:hover .cds-doc-title { color: var(--cds-gold) !important; }
    .cds-doc-link:hover .cds-doc-thumb { transform: translateY(-2px); box-shadow: 0 16px 30px -18px rgba(0,0,0,0.7); }
`;
// Màu theo loại văn bản
const TYPE_TONE = {
    'Luật': ['#7c2d12', '#c2410c'],
    'Nghị định': ['#0b2a7a', '#1d4ed8'],
    'Quyết định': ['#0f5f5a', '#0d9488'],
    'Thông tư': ['#4338ca', '#7c3aed'],
};
const toTime = (d) => { const [dd, mm, yy] = d.split('/').map(Number); return new Date(yy, mm - 1, dd).getTime(); };
const SORTED = [...DOCUMENTS].sort((a, b) => toTime(b.issued) - toTime(a.issued));
const docName = (d) => `${d.type} số ${d.number}`;

/* Ảnh đại diện văn bản: thẻ giấy theo loại văn bản */
const DocThumb = ({ doc, size = 'md', className = '' }) => {
    const [from, to] = TYPE_TONE[doc.type] || TYPE_TONE['Quyết định'];
    const lg = size === 'lg'; const sm = size === 'sm';
    return (
        <div className={`cds-keep cds-doc-thumb relative overflow-hidden rounded-lg transition-all duration-300 ${className}`} style={{ background: `linear-gradient(140deg, ${from} 0%, ${to} 120%)` }}>
            <img src={DRUM_IMG} alt="" className={`absolute top-1/2 -translate-y-1/2 opacity-[0.16] ${sm ? '-right-8 w-[120px] h-[120px]' : '-right-12 w-[220px] h-[220px]'}`} style={{ filter: 'brightness(3) saturate(0)' }} />
            <div className="absolute inset-0 cds-cover-grid opacity-30" />
            <div className={`relative h-full flex flex-col justify-between ${sm ? 'p-2.5' : lg ? 'p-6' : 'p-4'}`}>
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <img src="/logo.png" alt="" className={sm ? 'w-3.5 h-3.5' : 'w-5 h-5'} />
                    <span className={`font-semibold uppercase tracking-wide text-white/90 ${sm ? 'text-[7.5px]' : 'text-[10px]'}`}>Văn bản</span>
                </span>
                <span>
                    <span className={`block font-bold uppercase text-white tracking-[0.01em] leading-none ${sm ? 'text-[13px]' : lg ? 'text-[30px]' : 'text-[22px]'}`}>{doc.type}</span>
                    <span className={`block mt-1 font-semibold text-[#ffd66b] ${sm ? 'text-[9.5px]' : 'text-[13px]'}`}>{doc.number}</span>
                </span>
            </div>
        </div>
    );
};

const DocMeta = ({ doc, size = 12.5 }) => (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-1" style={{ color: C.meta, fontSize: size }}>
        <span className="inline-flex items-center gap-1.5"><CalendarDays size={size} /> Ban hành: {doc.issued}</span>
        {doc.effective && <span className="inline-flex items-center gap-1.5"><CalendarCheck2 size={size} /> Hiệu lực: {doc.effective}</span>}
    </span>
);

const DocLink = ({ doc, className = '', style, children }) => {
    const { base } = useCds();
    return <Link to={`${base}/van-ban/${doc.key}`} className={`cds-doc-link group ${className}`} style={style} title={`${docName(doc)} ${doc.title}`}>{children}</Link>;
};

/* ===================== Khối "Văn bản pháp luật về chuyển đổi số" trên trang chuyên mục ===================== */

export const DocumentsBlock = () => {
    const { base } = useCds();
    const [tab, setTab] = useState(DOC_GROUPS[0].key);
    const listUrl = `${base}/van-ban?nhom=${tab}`;
    const items = SORTED.filter((d) => d.group === tab).slice(0, 6);
    return (
        <section id="van-ban-phap-luat" className="pt-14 scroll-mt-6" aria-labelledby="cds-docs-title">
            <style>{DOC_CSS}</style>
            <div className="flex items-end justify-between gap-4 pb-3 mb-6 border-b" style={DIVIDER}>
                <h2 id="cds-docs-title" className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight">
                    <Link to={`${base}/van-ban`} className="group inline" style={titleGradient}>
                        Văn bản pháp luật về chuyển đổi số
                        <ChevronRight size={26} className="inline-block ml-1.5 -mt-1 align-middle w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] transition-transform duration-300 group-hover:translate-x-1" style={{ color: C.gold }} />
                    </Link>
                </h2>
                <Link to={listUrl} className="group shrink-0 hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold border transition-colors" style={{ color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                    Xem tất cả <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
            </div>
            {/* 2 tab theo nhóm văn bản */}
            <div className="cds-chip-scroll flex flex-nowrap gap-1 overflow-x-auto mb-4 p-1 rounded-full border w-fit max-w-full" role="tablist" aria-label="Nhóm văn bản" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                {DOC_GROUPS.map((g) => {
                    const on = tab === g.key;
                    const count = SORTED.filter((d) => d.group === g.key).length;
                    return (
                        <button key={g.key} type="button" role="tab" aria-selected={on} onClick={() => setTab(g.key)} className="shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold transition-all" style={on ? { background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440' } : { color: C.text }}>
                            {g.label}
                            <span className="text-[11.5px] min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center" style={on ? { background: 'rgba(5,20,64,0.16)' } : { background: 'var(--cds-badge-bg)', color: 'var(--cds-badge-fg)' }}>{count}</span>
                        </button>
                    );
                })}
            </div>
            <ul key={tab} role="tabpanel" className="rounded-xl border overflow-hidden" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                {items.map((d, i) => {
                    const [from, to] = TYPE_TONE[d.type] || TYPE_TONE['Quyết định'];
                    return (
                        <li key={d.key} className={i ? 'border-t' : ''} style={DIVIDER}>
                            <DocLink doc={d} className="flex items-center gap-4 px-4 md:px-5 py-3.5 transition-colors hover:bg-white/[0.04]">
                                <span className="cds-keep w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-white" style={{ background: `linear-gradient(140deg, ${from}, ${to})` }}>
                                    <FileText size={18} />
                                </span>
                                <span className="flex-1 min-w-0">
                                    <span className="block text-[12.5px] font-semibold" style={{ color: C.gold }}>{docName(d)}</span>
                                    <span className="cds-doc-title block mt-0.5 text-[15px] font-semibold leading-snug line-clamp-1 transition-colors" style={{ color: C.text }}>{d.title}</span>
                                </span>
                                <span className="hidden md:flex flex-col items-end shrink-0 text-[12.5px] leading-relaxed" style={{ color: C.meta }}>
                                    <span>Ban hành: <b style={{ color: C.text }}>{d.issued}</b></span>
                                    {d.effective && <span>Hiệu lực: <b style={{ color: C.text }}>{d.effective}</b></span>}
                                </span>
                                <ChevronRight size={18} className="shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" style={{ color: C.gold }} />
                            </DocLink>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
};

/* ===================== Trang danh sách văn bản ===================== */

const SIZES = [5, 10, 20];

// Tìm kiếm không phân biệt dấu tiếng Việt
const fold = (s = '') => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const SEARCH_INDEX = SORTED.map((d) => ({ d, text: fold(`${d.type} ${d.number} ${d.title} ${d.agency} ${d.signer || ''} ${d.issued}`) }));
const TYPES = [...new Set(SORTED.map((d) => d.type))];

const PageShell = ({ mode, base, banner, children }) => (
    <CdsTheme.Provider value={{ mode, base }}>
        <div className={`cds-${mode} relative min-h-screen overflow-hidden`} style={{ ...themeVars(mode), background: C.bg, fontFamily: FONT }}>
            <ChuyenDoiSoStyles />
            <style>{DOC_CSS}</style>
            {banner || (
                <>
                    <div className="absolute inset-x-0 top-0 h-[360px] pointer-events-none" style={{ background: 'var(--cds-hero-glow)' }} />
                    <div className="absolute inset-x-0 top-0 h-[360px] cds-grid-bg pointer-events-none" style={{ WebkitMaskImage: 'linear-gradient(#000, transparent)', maskImage: 'linear-gradient(#000, transparent)' }} />
                </>
            )}
            <div className="relative container mx-auto px-4 max-w-[1100px] pb-24">{children}</div>
        </div>
    </CdsTheme.Provider>
);

const Crumbs = ({ base, current }) => (
    <nav className="flex flex-wrap items-center gap-1.5 text-[13px] pt-5" style={{ color: C.meta }}>
        <Link to="/" className="hover:underline">Trang chủ</Link>
        <ChevronRight size={14} className="opacity-60" />
        <Link to={base} className="hover:underline">Chuyển đổi số</Link>
        <ChevronRight size={14} className="opacity-60" />
        {current ? <Link to={`${base}/van-ban`} className="hover:underline">Văn bản pháp luật về chuyển đổi số</Link> : <span style={{ color: C.text }}>Văn bản pháp luật về chuyển đổi số</span>}
    </nav>
);

export default function ChuyenDoiSoDocsPage({ mode = 'dark' }) {
    const base = mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so';
    useSectionFont();
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(10);
    const [q, setQ] = useState('');
    const [type, setType] = useState('all');
    const [params] = useSearchParams();
    const [group, setGroup] = useState(() => (DOC_GROUPS.some((g) => g.key === params.get('nhom')) ? params.get('nhom') : 'all'));
    useEffect(() => { document.title = 'Văn bản pháp luật về chuyển đổi số - Cổng Pháp luật quốc gia'; window.scrollTo(0, 0); }, []);
    useEffect(() => { setPage(1); }, [q, type, group, size]);
    const list = useMemo(() => {
        const kw = fold(q.trim());
        return SEARCH_INDEX.filter(({ d, text }) => (type === 'all' || d.type === type) && (group === 'all' || d.group === group) && (!kw || text.includes(kw))).map(({ d }) => d);
    }, [q, type, group]);
    // Số lượng trên từng nút lọc tính theo lựa chọn còn lại
    const inGroup = (d, g) => g === 'all' || d.group === g;
    const inType = (d, t) => t === 'all' || d.type === t;
    const GROUP_FILTERS = [{ key: 'all', label: 'Tất cả nhóm' }, ...DOC_GROUPS].map((g) => ({ ...g, count: SORTED.filter((d) => inGroup(d, g.key) && inType(d, type)).length }));
    const TYPE_FILTERS = [{ key: 'all', label: 'Tất cả' }, ...TYPES.map((t) => ({ key: t, label: t }))].map((t) => ({ ...t, count: SORTED.filter((d) => inType(d, t.key) && inGroup(d, group)).length })).filter((t) => t.key === 'all' || t.count > 0);
    const items = list.slice((page - 1) * size, page * size);

    return (
        <PageShell
            mode={mode}
            base={base}
            banner={(
                <PageBanner
                    crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Văn bản pháp luật về chuyển đổi số' }]}
                    title="Văn bản pháp luật về chuyển đổi số"
                    desc="Văn bản quy phạm pháp luật, văn bản chỉ đạo điều hành liên quan đến chuyển đổi số trong xây dựng và thi hành pháp luật."
                />
            )}
        >
            {/* Nhóm văn bản */}
            <div className="cds-chip-scroll flex flex-nowrap gap-1 overflow-x-auto mb-4 p-1 rounded-full border w-fit max-w-full" role="group" aria-label="Lọc theo nhóm văn bản" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                {GROUP_FILTERS.map((g) => {
                    const on = group === g.key;
                    return (
                        <button key={g.key} type="button" onClick={() => setGroup(g.key)} aria-pressed={on} className="shrink-0 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold transition-all" style={on ? { background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440' } : { color: C.text }}>
                            {g.label}
                            <span className="text-[11.5px] min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center" style={on ? { background: 'rgba(5,20,64,0.16)' } : { background: 'var(--cds-badge-bg)', color: 'var(--cds-badge-fg)' }}>{g.count}</span>
                        </button>
                    );
                })}
            </div>
            {/* Tìm kiếm + lọc loại văn bản */}
            <div className="flex flex-col md:flex-row md:items-center gap-3 pb-5 border-b" style={DIVIDER}>
                <label className="relative flex-1 max-w-[520px]">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: C.meta }} />
                    <input
                        type="search"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="Tìm theo số hiệu, trích yếu, cơ quan ban hành..."
                        aria-label="Tìm kiếm văn bản"
                        className="w-full rounded-full border outline-none py-3 pl-11 pr-11 text-[15px] transition-shadow focus:shadow-[0_0_0_3px_rgba(255,194,25,0.25)] [&::-webkit-search-cancel-button]:hidden"
                        style={{ background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' }}
                    />
                    {q && (
                        <button type="button" onClick={() => setQ('')} aria-label="Xóa từ khóa" className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center hover:opacity-80" style={{ color: C.meta }}>
                            <X size={16} />
                        </button>
                    )}
                </label>
                <div className="cds-chip-scroll flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0" role="group" aria-label="Lọc theo loại văn bản">
                    {TYPE_FILTERS.map((t) => {
                        const on = type === t.key;
                        return (
                            <button
                                key={t.key}
                                type="button"
                                onClick={() => setType(t.key)}
                                aria-pressed={on}
                                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-semibold border transition-all"
                                style={on
                                    ? { background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440', borderColor: 'transparent', boxShadow: '0 8px 20px -10px rgba(255,194,25,0.7)' }
                                    : { background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' }}
                            >
                                {t.label}
                                <span className="text-[11.5px] min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center" style={on ? { background: 'rgba(5,20,64,0.16)' } : { background: 'var(--cds-badge-bg)', color: 'var(--cds-badge-fg)' }}>{t.count}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {items.length === 0 && (
                <p className="text-center py-16 text-[15px]" style={{ color: C.meta }}>Không tìm thấy văn bản phù hợp{q ? ` với từ khóa “${q}”` : ''}.</p>
            )}
            <ul key={`${q}-${type}-${group}-${page}-${size}`} className="flex flex-col">
                {items.map((d, i) => {
                    const sw = d.related ? getSoftware(d.related) : null;
                    return (
                        <li key={d.key} className={i ? 'border-t' : ''} style={DIVIDER}>
                            <Reveal delay={(i % 5) * 50}>
                                <DocLink doc={d} className="flex flex-col sm:flex-row gap-4 sm:gap-6 py-5">
                                    <DocThumb doc={d} className="w-full sm:w-[220px] shrink-0 aspect-[16/7] sm:aspect-video" />
                                    <span className="flex flex-col min-w-0 gap-2 sm:py-1">
                                        <span className="text-[13px] font-semibold" style={{ color: C.gold }}>{docName(d)}</span>
                                        <span className="cds-doc-title text-[18px] md:text-[19px] font-semibold leading-snug transition-colors" style={{ color: C.text }}>{d.title}</span>
                                        <span className="inline-flex items-center gap-1.5 text-[13px]" style={{ color: C.meta }}><Landmark size={13} /> {d.agency}</span>
                                        <DocMeta doc={d} size={13} />
                                        {sw && <span className="text-[13px]" style={{ color: C.meta }}>Hệ thống liên quan: <span style={{ color: C.text }}>{sw.name}</span></span>}
                                        <span className="mt-auto inline-flex items-center gap-1 text-[13px] font-medium" style={{ color: C.gold }}>Xem văn bản <ArrowRight size={13} /></span>
                                    </span>
                                </DocLink>
                            </Reveal>
                        </li>
                    );
                })}
            </ul>
            {list.length > 0 && (
                <Pagination page={page} pageSize={size} total={list.length} sizes={SIZES} unit="văn bản" onPage={(n) => { setPage(n); window.scrollTo({ top: 0, behavior: 'smooth' }); }} onSize={setSize} />
            )}
        </PageShell>
    );
}

/* ===================== Trình xem toàn văn ===================== */

// Bản chữ: tô đậm Chương / Mục / Điều
const TextViewer = ({ url }) => {
    const [paras, setParas] = useState(null);
    const [err, setErr] = useState(false);
    useEffect(() => {
        let live = true;
        fetch(url).then((r) => r.json()).then((d) => { if (live) setParas(d); }).catch(() => { if (live) setErr(true); });
        return () => { live = false; };
    }, [url]);
    if (err) return <p className="py-10 text-center" style={{ color: C.meta }}>Không tải được toàn văn.</p>;
    if (!paras) return <p className="py-10 flex items-center justify-center gap-2" style={{ color: C.meta }}><Loader2 size={16} className="animate-spin" /> Đang tải toàn văn...</p>;
    return (
        <div className="cds-keep rounded-xl bg-white text-[#1f2937] px-6 md:px-12 py-10 max-h-[85vh] overflow-y-auto shadow-[0_20px_50px_-30px_rgba(0,0,0,0.7)]" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
            {paras.map((p, i) => {
                if (/^Chương [IVXLC]+/.test(p)) return <p key={i} className="mt-6 text-center font-bold text-[17px]">{p}</p>;
                if (/^[A-ZÀ-Ỹ\s,]{6,}$/.test(p)) return <p key={i} className="text-center font-bold text-[16px]">{p}</p>;
                if (/^Mục \d+/.test(p)) return <p key={i} className="mt-4 text-center font-bold text-[16px]">{p}</p>;
                if (/^Điều \d+\./.test(p)) return <p key={i} className="mt-4 font-bold text-[16px]">{p}</p>;
                if (/^(Căn cứ|Theo đề nghị)/.test(p)) return <p key={i} className="mt-1.5 italic text-[16px] leading-[1.7] sm:text-justify indent-8">{p}</p>;
                return <p key={i} className="mt-2 text-[16px] leading-[1.7] sm:text-justify indent-8">{p}</p>;
            })}
        </div>
    );
};

const PdfViewer = ({ files, title }) => {
    const [idx, setIdx] = useState(0);
    const f = files[idx];
    return (
        <div>
            {files.length > 1 && (
                <div className="flex flex-wrap gap-2 mb-3" role="tablist">
                    {files.map((x, i) => (
                        <button
                            key={x.url}
                            type="button"
                            role="tab"
                            aria-selected={i === idx}
                            onClick={() => setIdx(i)}
                            className="rounded-full px-4 py-2 text-[13px] font-semibold border transition-all"
                            style={i === idx ? { background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440', borderColor: 'transparent' } : { background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' }}
                        >
                            {x.label}
                        </button>
                    ))}
                </div>
            )}
            {/* Điện thoại: nhiều trình duyệt không hiển thị PDF nhúng, mở bằng nút */}
            <a
                href={f.url}
                target="_blank"
                rel="noreferrer"
                className={`${f.noEmbed ? '' : 'md:hidden '}flex items-center justify-between gap-3 rounded-xl border px-4 py-4`}
                style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}
            >
                <span className="min-w-0">
                    <span className="block text-[15px] font-semibold" style={{ color: C.text }}>{f.label === 'Toàn văn' ? 'Mở toàn văn' : `Mở ${f.label}`}</span>
                    <span className="block mt-0.5 text-[13px]" style={{ color: C.meta }}>{f.noEmbed ? `Tệp PDF lưu trên hệ thống của ${f.from}; mở tại trang mới` : 'Tệp PDF Công báo điện tử Chính phủ'}</span>
                </span>
                <span className="shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold" style={{ background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440' }}>Xem PDF</span>
            </a>
            {!f.noEmbed && <div className="hidden md:block cds-keep rounded-xl overflow-hidden border border-white/10 bg-[#525659] shadow-[0_20px_50px_-30px_rgba(0,0,0,0.7)]">
                <iframe key={f.url} src={`${f.url}#view=FitH`} title={`${title} – ${f.label}`} className="block w-full h-[85vh] min-h-[560px]" />
            </div>}
        </div>
    );
};

/* ===================== Trang chi tiết văn bản ===================== */

export function ChuyenDoiSoDocDetail({ mode = 'dark' }) {
    const base = mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so';
    const { key } = useParams();
    useSectionFont();
    const doc = getDocument(key);
    useEffect(() => {
        window.scrollTo(0, 0);
        if (doc) document.title = `${docName(doc)} ${doc.title} - Cổng Pháp luật quốc gia`;
    }, [doc]);
    if (!doc) return <Navigate to={`${base}/van-ban`} replace />;

    const sw = doc.related ? getSoftware(doc.related) : null;
    const others = SORTED.filter((d) => d.key !== doc.key).slice(0, 5);
    const rows = [
        ['Số, ký hiệu', doc.number],
        ['Loại văn bản', doc.type],
        ['Cơ quan ban hành', doc.agency],
        ['Người ký', doc.signer],
        ['Ngày ban hành', doc.issued],
        ['Ngày có hiệu lực', doc.effective],
        ['Đăng Công báo', doc.gazette],
    ].filter(([, v]) => v);

    return (
        <PageShell mode={mode} base={base}>
            <Crumbs base={base} current />
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 pt-8">
                <article className="min-w-0">
                    <p className="text-[14px] font-semibold" style={{ color: C.gold }}>{docName(doc)}</p>
                    <h1 className="mt-2 text-[28px] md:text-[34px] font-semibold leading-[1.25] tracking-tight" style={{ ...titleGradient, textWrap: 'balance' }}>{doc.title}</h1>
                    <div className="mt-4 pb-5 border-b" style={DIVIDER}><DocMeta doc={doc} size={13.5} /></div>

                    <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 rounded-xl border overflow-hidden" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                        {rows.map(([k, v], i) => (
                            <div key={k} className={`px-5 py-3.5 ${i ? 'border-t' : ''} ${i === 1 ? 'sm:border-t-0' : ''} ${i % 2 ? 'sm:border-l' : ''}`} style={DIVIDER}>
                                <dt className="text-[12px] uppercase tracking-wide" style={{ color: C.meta }}>{k}</dt>
                                <dd className="mt-1 text-[15px] font-semibold" style={{ color: C.text }}>{v}</dd>
                            </div>
                        ))}
                    </dl>

                    <section className="mt-8">
                        <h2 className="flex items-center gap-2 text-[19px] font-semibold mb-4" style={{ color: C.text }}>
                            <FileText size={18} style={{ color: C.gold }} /> Toàn văn văn bản
                        </h2>
                        {doc.files ? <PdfViewer files={doc.files} title={docName(doc)} /> : <TextViewer url={doc.text} />}
                        <p className="mt-3 text-[13px]" style={{ color: C.meta }}>Nguồn: {doc.source}.</p>
                    </section>
                </article>

                <aside>
                    {sw && (
                        <Link to={`${base}/${sw.slug}`} className="group mb-8 flex items-center justify-between gap-4 rounded-xl border px-5 py-4" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                            <span className="min-w-0">
                                <span className="block text-[12px] uppercase tracking-wide" style={{ color: C.meta }}>Hệ thống liên quan</span>
                                <span className="block mt-1 text-[15px] font-semibold leading-snug" style={{ color: C.text }}>{sw.name}</span>
                            </span>
                            <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" style={{ color: C.gold }} />
                        </Link>
                    )}
                    <h2 className="text-[18px] font-semibold pb-3 mb-1 border-b" style={{ ...DIVIDER, color: C.text }}>Văn bản khác</h2>
                    <ul>
                        {others.map((d, i) => (
                            <li key={d.key} className={i ? 'border-t' : ''} style={DIVIDER}>
                                <DocLink doc={d} className="flex gap-3 py-3.5">
                                    <DocThumb doc={d} size="sm" className="w-[92px] shrink-0 aspect-[4/3]" />
                                    <span className="flex flex-col gap-1 min-w-0">
                                        <span className="text-[12px] font-semibold" style={{ color: C.gold }}>{docName(d)}</span>
                                        <span className="cds-doc-title text-[13.5px] font-semibold leading-snug line-clamp-2 transition-colors" style={{ color: C.text }}>{d.title}</span>
                                    </span>
                                </DocLink>
                            </li>
                        ))}
                    </ul>
                    <Link to={`${base}/van-ban`} className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold" style={{ color: C.gold }}>
                        Xem tất cả văn bản <ArrowRight size={14} />
                    </Link>
                </aside>
            </div>
        </PageShell>
    );
}
