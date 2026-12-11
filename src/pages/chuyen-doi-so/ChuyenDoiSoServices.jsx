import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight, Info, Landmark, Smartphone } from 'lucide-react';
import { DIGITAL_SERVICES, SERVICE_GROUPS, SERVICE_STATUS } from '../../data/chuyenDoiSoData';
import {
    C, CdsTheme, ChuyenDoiSoStyles, FONT, Reveal, themeVars, titleGradient, useCds, useSectionFont,
} from './ChuyenDoiSoShared';
import PageBanner from './ChuyenDoiSoPageBanner';

// Chỉ hiển thị dịch vụ đang vận hành hoặc thí điểm
const SHOWN_STATUS = ['live', 'pilot'];
const SERVICES = DIGITAL_SERVICES.filter((s) => SHOWN_STATUS.includes(s.status));
const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };

// Màu biểu tượng theo nhóm nhu cầu
const GROUP_TONE = {
    'tim-hieu': ['#1d4ed8', '#0ea5e9'],
    'xay-dung': ['#0f766e', '#2dd4bf'],
    'thu-tuc': ['#4338ca', '#a78bfa'],
};
// Màu nhãn trạng thái
const STATUS_TONE = {
    live: { dot: '#34d399', bg: 'rgba(16,185,129,0.14)', border: 'rgba(52,211,153,0.45)' },
    pilot: { dot: '#38bdf8', bg: 'rgba(56,189,248,0.14)', border: 'rgba(56,189,248,0.45)' },
    legal: { dot: '#fbbf24', bg: 'rgba(251,191,36,0.14)', border: 'rgba(251,191,36,0.45)' },
};

const SVC_CSS = `
    .cds-svc-card { transition: transform .35s cubic-bezier(.22,.8,.24,1), box-shadow .35s ease, border-color .35s ease; }
    .cds-svc-card:hover { transform: translateY(-4px); border-color: rgba(255,214,107,0.55) !important; box-shadow: 0 22px 40px -26px rgba(0,0,0,0.75); }
`;

const StatusPill = ({ status }) => {
    const st = SERVICE_STATUS[status]; const tone = STATUS_TONE[status];
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold whitespace-nowrap border" style={{ background: tone.bg, borderColor: tone.border, color: C.text }} title={st.desc}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: tone.dot, boxShadow: status === 'live' ? `0 0 8px ${tone.dot}` : 'none' }} />
            {st.label}
        </span>
    );
};

const ServiceAction = ({ svc }) => {
    const cls = 'group/cta inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all';
    const gold = { background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440' };
    if (svc.url) {
        const inner = <>{svc.cta || 'Sử dụng dịch vụ'} {svc.url.startsWith('/') ? <ArrowRight size={14} className="transition-transform group-hover/cta:translate-x-0.5" /> : <ArrowUpRight size={14} className="transition-transform group-hover/cta:rotate-45" />}</>;
        return svc.url.startsWith('/')
            ? <Link to={svc.url} className={cls} style={gold}>{inner}</Link>
            : <a href={svc.url} target="_blank" rel="noopener noreferrer" className={cls} style={gold} aria-label={`${svc.cta || 'Sử dụng dịch vụ'} (mở trang mới)`}>{inner}</a>;
    }
    if (svc.where) {
        return <span className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium border" style={{ color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}><Smartphone size={14} style={{ color: C.gold }} /> {svc.where}</span>;
    }
    return <span className="inline-flex items-center gap-1.5 text-[13px]" style={{ color: C.meta }}><Info size={14} /> Triển khai theo lộ trình của cơ quan có thẩm quyền</span>;
};

/* Thẻ dịch vụ */
export const ServiceCard = ({ svc }) => {
    const [, to] = GROUP_TONE[svc.group] || GROUP_TONE['tim-hieu'];
    const group = SERVICE_GROUPS.find((g) => g.key === svc.group);
    return (
        <article className="cds-svc-card relative h-full flex flex-col rounded-2xl border p-5 overflow-hidden" style={{ background: 'var(--cds-card-bg)', borderColor: 'var(--cds-chip-border)' }}>
            <span className="absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-30 pointer-events-none" style={{ background: `radial-gradient(circle, ${to}, transparent 70%)` }} />
            <div className="relative flex items-center justify-between gap-3">
                <span className="text-[13px] font-medium leading-snug" style={{ color: C.gold }}>{group?.label}</span>
                <StatusPill status={svc.status} />
            </div>
            <h3 className="relative mt-3 text-[17px] font-semibold leading-snug" style={{ color: C.text }}>{svc.name}</h3>
            <p className="relative mt-2 text-[14px] leading-relaxed" style={{ color: C.meta }}>{svc.benefit}</p>
            <p className="relative mt-3 flex items-start gap-1.5 text-[12.5px]" style={{ color: C.meta }}>
                <Landmark size={13} className="mt-[2px] shrink-0" /> <span>{svc.provider}</span>
            </p>
            <div className="relative mt-auto pt-5"><ServiceAction svc={svc} /></div>
        </article>
    );
};

const StatusLegend = () => (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px]" style={{ color: C.meta }}>
        {SHOWN_STATUS.map((k) => [k, SERVICE_STATUS[k]]).map(([k, st]) => (
            <span key={k} className="inline-flex items-center gap-1.5" title={st.desc}>
                <span className="w-2 h-2 rounded-full" style={{ background: STATUS_TONE[k].dot }} /> {st.label}
            </span>
        ))}
    </div>
);

/* ===================== Khối "Dịch vụ pháp lý số" trên trang chính ===================== */

export const ServicesBlock = () => {
    const { base } = useCds();
    const listUrl = `${base}/dich-vu-so`;
    // Trang chính: chỉ hiển thị dịch vụ đang vận hành; ưu tiên dịch vụ nổi bật, tối đa 6
    const live = SERVICES.filter((s) => s.status === 'live');
    const items = [...live.filter((s) => s.featured), ...live.filter((s) => !s.featured)].slice(0, 6);
    return (
        <section id="dich-vu-phap-ly-so" className="pt-14 scroll-mt-6" aria-labelledby="cds-svc-title">
            <style>{SVC_CSS}</style>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-3 mb-6 border-b" style={DIVIDER}>
                <div>
                    <h2 id="cds-svc-title" className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight">
                        <Link to={listUrl} className="group inline" style={titleGradient}>
                            Dịch vụ pháp lý số
                            <ChevronRight size={26} className="inline-block ml-1.5 -mt-1 align-middle w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] transition-transform duration-300 group-hover:translate-x-1" style={{ color: C.gold }} />
                        </Link>
                    </h2>
                    <p className="mt-1 text-[14.5px]" style={{ color: C.meta }}>Thực hiện trực tuyến các dịch vụ pháp lý, thủ tục hành chính lĩnh vực tư pháp.</p>
                </div>
                <div className="flex items-center gap-4">
                    <Link to={listUrl} className="group shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold border transition-colors" style={{ color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                        Xem tất cả dịch vụ <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((s, i) => (
                    <Reveal key={s.key} delay={(i % 3) * 70} className="h-full"><ServiceCard svc={s} /></Reveal>
                ))}
            </div>
        </section>
    );
};

/* ===================== Trang chuyên mục "Dịch vụ pháp lý số" ===================== */

export default function ChuyenDoiSoServicesPage({ mode = 'dark' }) {
    const base = mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so';
    useSectionFont();
    const [group, setGroup] = useState('all');
    useEffect(() => { document.title = 'Dịch vụ pháp lý số - Chuyển đổi số - Cổng Pháp luật quốc gia'; window.scrollTo(0, 0); }, []);
    const groups = [{ key: 'all', label: 'Tất cả', count: SERVICES.length }, ...SERVICE_GROUPS.map((g) => ({ ...g, count: SERVICES.filter((s) => s.group === g.key).length }))].filter((g) => g.count > 0);
    const list = useMemo(() => {
        const order = { live: 0, pilot: 1, legal: 2 };
        return SERVICES.filter((s) => group === 'all' || s.group === group).sort((a, b) => order[a.status] - order[b.status]);
    }, [group]);

    return (
        <CdsTheme.Provider value={{ mode, base }}>
            <div className={`cds-${mode} relative min-h-screen overflow-hidden`} style={{ ...themeVars(mode), background: C.bg, fontFamily: FONT }}>
                <ChuyenDoiSoStyles />
                <style>{SVC_CSS}</style>
                <PageBanner
                    crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Dịch vụ pháp lý số' }]}
                    title="Dịch vụ pháp lý số"
                    desc="Danh mục dịch vụ pháp lý, thủ tục hành chính lĩnh vực tư pháp được cung cấp trên môi trường điện tử, giúp người dân, doanh nghiệp tiếp cận pháp luật và thực hiện thủ tục thuận tiện, nhanh chóng, tiết kiệm chi phí."
                />
                <div className="relative container mx-auto px-4 max-w-[1100px] pb-24">
                    <div className="flex flex-col gap-3 pb-5 border-b" style={DIVIDER}>
                        <div className="cds-chip-scroll flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto sm:overflow-visible -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0" role="group" aria-label="Lọc theo nhu cầu">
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
                        <StatusLegend />
                    </div>

                    <div key={group} className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                        {list.map((s, i) => (
                            <Reveal key={s.key} delay={(i % 2) * 70} className="h-full"><ServiceCard svc={s} /></Reveal>
                        ))}
                    </div>

                    <div className="mt-8 rounded-2xl border px-5 py-4 text-[13.5px] leading-relaxed" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-panel)', color: C.meta }}>
                        <p><b style={{ color: C.text }}>Lưu ý:</b> Trạng thái dịch vụ được ghi theo thông tin công bố chính thức tại thời điểm cập nhật. Các dịch vụ có liên kết sẽ được mở tại cổng, hệ thống của cơ quan cung cấp dịch vụ.</p>
                    </div>
                </div>
            </div>
        </CdsTheme.Provider>
    );
}
