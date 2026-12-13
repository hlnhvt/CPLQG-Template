import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Landmark, Search, X } from 'lucide-react';
import { CATEGORIES, SOFTWARE, getCategory } from '../../data/chuyenDoiSoData';
import {
    C, CdsTheme, ChuyenDoiSoStyles, Cover, FONT, Pagination, Reveal, StatusBadge, themeVars, titleGradient, useSectionFont,
} from './ChuyenDoiSoShared';
import PageBanner from './ChuyenDoiSoPageBanner';

const SIZES = [5, 10, 20];
const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };
const ROW_CSS = `
    .cds-sys-link:hover .cds-sys-title { color: var(--cds-gold) !important; }
    .cds-sys-link:hover .cds-sys-cover { transform: scale(1.04); }
`;

// Tìm kiếm không phân biệt dấu tiếng Việt
const fold = (s = '') => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const unitText = (u) => (Array.isArray(u) ? u.join(', ') : u || '');
const haystack = SOFTWARE.map((s) => ({ s, text: fold(`${s.name} ${s.short} ${s.cover} ${s.summary} ${unitText(s.unit)}`) }));

/* ===================== Trang danh sách hệ thống thông tin ===================== */

export default function ChuyenDoiSoSystemsPage({ mode = 'dark' }) {
    const base = mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so';
    useSectionFont();
    const [q, setQ] = useState('');
    const [group, setGroup] = useState('all');
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(10);

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = 'Hệ thống thông tin - Chuyển đổi số - Cổng Pháp luật quốc gia';
    }, []);
    useEffect(() => { setPage(1); }, [q, group, size]);

    const list = useMemo(() => {
        const kw = fold(q.trim());
        return haystack.filter(({ s, text }) => (group === 'all' || s.category === group) && (!kw || text.includes(kw))).map(({ s }) => s);
    }, [q, group]);
    const pages = Math.max(1, Math.ceil(list.length / size));
    const current = Math.min(page, pages);
    const items = list.slice((current - 1) * size, current * size);
    const goPage = (n) => { setPage(n); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    const groups = [{ key: 'all', label: 'Tất cả', count: SOFTWARE.length }, ...CATEGORIES.map((c) => ({ ...c, count: SOFTWARE.filter((s) => s.category === c.key).length }))];

    return (
        <CdsTheme.Provider value={{ mode, base }}>
            <div className={`cds-${mode} relative min-h-screen overflow-hidden`} style={{ ...themeVars(mode), background: C.bg, fontFamily: FONT }}>
                <ChuyenDoiSoStyles />
                <style>{ROW_CSS}</style>
                <PageBanner
                    crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Hệ thống thông tin' }]}
                    title="Hệ thống thông tin"
                    desc="Các hệ thống thông tin, cơ sở dữ liệu và phần mềm phục vụ xây dựng và thi hành pháp luật của Bộ, ngành Tư pháp."
                />

                <div className="relative container mx-auto px-4 max-w-[1100px] pb-24">
                    {/* Tìm kiếm + lọc nhóm */}
                    <div className="flex flex-col md:flex-row md:items-center gap-3 pb-5 border-b" style={DIVIDER}>
                        <label className="relative flex-1 max-w-[520px]">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: C.meta }} />
                            <input
                                type="search"
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="Tìm theo tên hệ thống, đơn vị quản lý..."
                                aria-label="Tìm kiếm hệ thống"
                                className="w-full rounded-full border outline-none py-3 pl-11 pr-11 text-[15px] transition-shadow focus:shadow-[0_0_0_3px_rgba(255,194,25,0.25)] [&::-webkit-search-cancel-button]:hidden"
                                style={{ background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' }}
                            />
                            {q && (
                                <button type="button" onClick={() => setQ('')} aria-label="Xóa từ khóa" className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center hover:opacity-80" style={{ color: C.meta }}>
                                    <X size={16} />
                                </button>
                            )}
                        </label>
                        <div className="cds-chip-scroll flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0" role="group" aria-label="Lọc theo nhóm hệ thống">
                            {groups.map((g) => {
                                const on = group === g.key;
                                return (
                                    <button
                                        key={g.key}
                                        type="button"
                                        onClick={() => setGroup(g.key)}
                                        aria-pressed={on}
                                        className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-semibold border transition-all"
                                        style={on
                                            ? { background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440', borderColor: 'transparent', boxShadow: '0 8px 20px -10px rgba(255,194,25,0.7)' }
                                            : { background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' }}
                                    >
                                        {g.label}
                                        <span className="text-[11.5px] min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center" style={on ? { background: 'rgba(5,20,64,0.16)' } : { background: 'var(--cds-badge-bg)', color: 'var(--cds-badge-fg)' }}>{g.count}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {items.length ? (
                        <ul key={`${q}-${group}-${current}-${size}`} className="flex flex-col">
                            {items.map((s, i) => {
                                const cat = getCategory(s.category);
                                return (
                                    <li key={s.slug} className={i ? 'border-t' : ''} style={DIVIDER}>
                                        <Reveal delay={(i % 5) * 50}>
                                            <Link to={`${base}/${s.slug}`} className="cds-sys-link group flex flex-col sm:flex-row gap-4 sm:gap-6 py-5">
                                                <span className="block w-full sm:w-[260px] shrink-0 aspect-video rounded-lg overflow-hidden">
                                                    <Cover item={s} className="cds-sys-cover w-full h-full transition-transform duration-500" />
                                                </span>
                                                <span className="flex flex-col min-w-0 gap-2 sm:py-1">
                                                    <span className="text-[12px] font-semibold uppercase tracking-[0.05em]" style={{ color: C.gold }}>{cat?.label}</span>
                                                    <span className="cds-sys-title text-[18px] md:text-[19px] font-semibold leading-snug transition-colors" style={{ color: C.text }}>{s.name}</span>
                                                    <span className="text-[14.5px] leading-relaxed line-clamp-2" style={{ color: C.meta }}>{s.summary}</span>
                                                    <span className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1 text-[13px]" style={{ color: C.meta }}>
                                                        <StatusBadge status={s.status} />
                                                        <span className="inline-flex items-center gap-1.5 min-w-0"><Landmark size={13} className="shrink-0" /> <span className="line-clamp-1">{Array.isArray(s.unit) ? s.unit[0] : s.unit}</span></span>
                                                    </span>
                                                    <span className="mt-auto pt-1 flex flex-wrap items-end justify-between gap-3">
                                                        <span />
                                                        <span className="inline-flex items-center gap-1 text-[13px] font-medium shrink-0" style={{ color: C.gold }}>Xem chi tiết <ArrowRight size={13} /></span>
                                                    </span>
                                                </span>
                                            </Link>
                                        </Reveal>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p className="text-center py-16 text-[15px]" style={{ color: C.meta }}>Không tìm thấy hệ thống phù hợp với từ khóa “{q}”.</p>
                    )}

                    {list.length > 0 && (
                        <Pagination page={current} pageSize={size} total={list.length} sizes={SIZES} unit="hệ thống" onPage={goPage} onSize={setSize} />
                    )}
                </div>
            </div>
        </CdsTheme.Provider>
    );
}
