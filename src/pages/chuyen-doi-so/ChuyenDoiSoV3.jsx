/* =====================================================================
   Chuyên trang Chuyển đổi số – bản v3 (/chuyen-doi-so-v3)
   Dựng theo bản thiết kế BTP_CPLQG_ThietKe_ChuyenTrang_ChuyenDoiSo_v1.1.html:
   3 màn hình (Trang chủ chuyên trang, Chỉ đạo – điều hành, Chi tiết video).
   - Dùng dữ liệu thật của chuyên trang: tin tức, văn bản, hệ thống, dịch vụ, chuyên trang liên quan.
   - Video đào tạo, tiến độ nhiệm vụ, trạng thái sáng kiến chưa có dữ liệu thật: hiển thị dữ liệu minh họa
     theo bản thiết kế, gắn nhãn "Dữ liệu minh họa".
   ===================================================================== */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Download, FileText, Lock, Play, Search } from 'lucide-react';
import {
    DIGITAL_SERVICES, DOCUMENTS, NEWS, SOFTWARE, getTopic,
} from '../../data/chuyenDoiSoData';
import { RESOURCES } from '../../data/chuyenDoiSoGuides';
import { CdsTheme, FONT, themeVars, unitLogo, useCdsBase, useSectionFont } from './ChuyenDoiSoShared';
import { RELATED_SITES, SiteLink } from './ChuyenDoiSoRelated';
import { InitiativeBlock } from './ChuyenDoiSoInitiative';

const toTime = (d = '') => { const [dd, mm, yy] = d.split('/').map(Number); return new Date(yy, (mm || 1) - 1, dd || 1).getTime(); };
const fold = (s = '') => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const NEWS_SORTED = [...NEWS].sort((a, b) => toTime(b.date) - toTime(a.date));
const TODAY = new Date(2026, 11, 13).getTime();

// Phân loại tin theo nguồn đăng (dữ liệu thật)
const NEWS_SOURCES = [
    { key: 'all', label: 'Tất cả', test: () => true },
    { key: 'btp', label: 'Cổng TTĐT Bộ Tư pháp', test: (n) => n.site === 'Cổng TTĐT Bộ Tư pháp' },
    { key: 'nganh', label: 'Báo, tạp chí ngành Tư pháp', test: (n) => ['Báo Pháp luật Việt Nam', 'Tạp chí Dân chủ và Pháp luật'].includes(n.site) },
    { key: 'khac', label: 'Cơ quan báo chí khác', test: (n) => !['Cổng TTĐT Bộ Tư pháp', 'Báo Pháp luật Việt Nam', 'Tạp chí Dân chủ và Pháp luật'].includes(n.site) },
];

/* ===================== Dữ liệu minh họa (theo bản thiết kế) ===================== */
const DEMO_TASKS = {
    total: 42, done: 27, run: 10, late: 3, wait: 2,
    items: [
        { t: 'Kết nối Cổng với Cơ sở dữ liệu quốc gia về pháp luật', st: 'ok', unit: 'Cục Công nghệ thông tin', due: '30/9/2026' },
        { t: 'Xây dựng kho video hướng dẫn sử dụng các hệ thống', st: 'run', unit: 'Đơn vị chủ trì chuyên trang', due: '31/12/2026' },
        { t: 'Công bố bộ dữ liệu mở về trợ giúp pháp lý', st: 'late', unit: 'Cục Phổ biến, giáo dục pháp luật và Trợ giúp pháp lý', due: '30/11/2026' },
        { t: 'Tích hợp IOC với chuyên trang', st: 'wait', unit: 'Cục Công nghệ thông tin', due: '31/3/2027' },
    ],
};
const DEMO_COURSE = {
    title: 'Sử dụng Cổng Pháp luật quốc gia',
    lessons: [
        { n: 1, t: 'Đăng nhập bằng VNeID và thiết lập tài khoản', d: '12:05', who: 'Dành cho người dân' },
        { n: 2, t: 'Tra cứu văn bản và góp ý dự thảo', d: '16:40', who: 'Dành cho người dân, doanh nghiệp' },
        { n: 3, t: 'Hỏi đáp với AI Pháp luật', d: '14:20', who: 'Dành cho người dân' },
        { n: 4, t: 'Biên tập, gửi duyệt tin bài trên hệ thống quản trị', d: '18:10', who: 'Dành cho cán bộ', lock: true },
        { n: 5, t: 'Duyệt và xuất bản', d: '11:30', who: 'Dành cho cán bộ', lock: true },
        { n: 6, t: 'Gửi sáng kiến chuyển đổi số', d: '12:45', who: 'Dành cho người dân' },
    ],
};
const VIDEO_FILTERS = ['Tất cả', 'Hướng dẫn sử dụng hệ thống', 'Kỹ năng số cho cán bộ', 'Dành cho người dân', 'Hội nghị, tọa đàm'];
/* ===================== Ngôn ngữ thiết kế =====================
   Phong cách cổng thông tin, báo điện tử: nền trắng, đường kẻ mảnh phân tách nội dung,
   đường kẻ đậm phía trên tiêu đề khối, tab dạng chữ gạch chân, góc ảnh vuông, không đổ bóng.
   Màu chính xanh đậm, điểm nhấn đỏ sẫm, vàng chỉ dùng cho nút tìm kiếm và phát video. */
const INK = '#0b1f4d';
const ACC = '#b3261e';
const RULE = '#e3e6eb';
const MUTED = '#5b6472';
const BODY = '#3a4250';
const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';
const V3_CSS = `
    .v3 .t a:hover, .v3 a.t:hover h4, .v3 a.t:hover .tt { color: ${ACC}; }
    .v3 .tab { position: relative; padding: 2px 0 10px; font-size: 14.5px; color: ${MUTED}; white-space: nowrap; }
    .v3 .tab:hover { color: ${INK}; }
    .v3 .tab[aria-pressed="true"] { color: ${INK}; font-weight: 600; }
    .v3 .tab[aria-pressed="true"]::after { content: ""; position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; background: ${ACC}; }
    .v3 .zoom img { transition: transform .5s ease; } .v3 .zoom:hover img { transform: scale(1.03); }
`;

const Demo = () => <span className="text-[12px] italic font-normal" style={{ color: '#9a6700' }}>· Dữ liệu minh họa</span>;
const Thumb = ({ src, className = '' }) => {
    const [bad, setBad] = useState(false);
    return (
        <div className={`zoom relative overflow-hidden bg-[#dfe5ee] ${className}`}>
            {src && !bad && <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} className="absolute inset-0 w-full h-full object-cover" />}
        </div>
    );
};
const Meta = ({ children }) => <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px]" style={{ color: MUTED }}>{children}</div>;
const Dot = () => <span aria-hidden="true">·</span>;
const docName = (d) => `${d.type} số ${d.number}`;
const More = ({ to, children }) => <Link to={to} className="inline-flex items-center gap-0.5 text-[13.5px] font-medium hover:underline whitespace-nowrap" style={{ color: ACC }}>{children}<ChevronRight size={15} /></Link>;

// Tiêu đề khối: đường kẻ đậm phía trên, tab chữ bên dưới
const Head = ({ title, note, tabs, all }) => (
    <div className="border-t-2 pt-3 mb-5" style={{ borderColor: INK }}>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h2 className="text-[21px] font-bold tracking-[-0.01em]" style={{ color: INK }}>{title}</h2>
            {note}
            {all && <span className="ml-auto"><More to={all.to}>{all.label}</More></span>}
        </div>
        {tabs && <div className="mt-3 flex gap-6 overflow-x-auto border-b [scrollbar-width:none]" style={{ borderColor: RULE }}>{tabs}</div>}
    </div>
);
const Tab = ({ on, children, ...rest }) => <button type="button" aria-pressed={on} className="tab" {...rest}>{children}</button>;

const Shell = ({ base, crumbs, children }) => {
    useSectionFont();
    return (
        <CdsTheme.Provider value={{ mode: 'light', base }}>
            <style>{V3_CSS}</style>
            <div className="v3 cds-light min-h-screen pb-16 bg-white" style={{ ...themeVars('light'), fontFamily: FONT, color: '#1d2430' }}>
                <div className="max-w-[1240px] mx-auto px-4">
                    <nav aria-label="Đường dẫn" className="py-3.5 text-[13px] flex flex-wrap items-center gap-1" style={{ color: MUTED }}>
                        {crumbs.map((c, i) => (
                            <React.Fragment key={c.label}>
                                {i > 0 && <ChevronRight size={13} className="opacity-50" />}
                                {c.to ? <Link to={c.to} className="hover:underline">{c.label}</Link> : <span style={{ color: '#1d2430' }}>{c.label}</span>}
                            </React.Fragment>
                        ))}
                    </nav>
                    {children}
                </div>
            </div>
        </CdsTheme.Provider>
    );
};

/* ===================== Tìm kiếm trong chuyên trang ===================== */

const useSearchIndex = (base) => useMemo(() => [
    ...NEWS.map((n) => ({ kind: 'Tin tức', title: n.title, to: `${base}/tin-tuc/${n.key}`, text: fold(`${n.title} ${n.sapo || ''}`) })),
    ...DOCUMENTS.map((d) => ({ kind: 'Văn bản', title: `${docName(d)} – ${d.title}`, to: `${base}/van-ban/${d.key}`, text: fold(`${d.number} ${d.title} ${d.type}`) })),
    ...SOFTWARE.map((s) => ({ kind: 'Hệ thống', title: s.name, to: `${base}/${s.slug}`, text: fold(`${s.name} ${s.summary}`) })),
    ...RESOURCES.map((r) => ({ kind: 'Tài liệu', title: r.title, href: r.url, text: fold(`${r.title} ${r.desc}`) })),
], [base]);

const SiteSearch = ({ base }) => {
    const idx = useSearchIndex(base);
    const [q, setQ] = useState('');
    const [open, setOpen] = useState(false);
    const box = useRef(null);
    const kw = fold(q.trim());
    const res = kw.length >= 2 ? idx.filter((x) => x.text.includes(kw)).slice(0, 8) : [];
    useEffect(() => {
        const onDown = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', onDown);
        return () => document.removeEventListener('mousedown', onDown);
    }, []);
    return (
        <div ref={box} className="relative">
            <form role="search" onSubmit={(e) => e.preventDefault()} className="flex bg-white">
                <Search size={18} className="self-center ml-3.5 shrink-0 text-gray-400" />
                <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} aria-label="Tìm trong chuyên trang" placeholder="Tìm tin, văn bản, hệ thống, tài liệu" className="flex-1 min-w-0 border-0 px-3 py-3.5 text-[15px] text-gray-800 outline-none" />
                <button type="submit" className="bg-[#ffc219] text-[#0b1f4d] font-semibold px-6 text-[14.5px] hover:bg-[#f5b800]">Tìm kiếm</button>
            </form>
            {open && kw.length >= 2 && (
                <div className="absolute z-30 left-0 right-0 mt-1 bg-white border shadow-lg text-gray-800" style={{ borderColor: RULE }}>
                    {res.length === 0 && <p className="px-4 py-3 text-[14px]" style={{ color: MUTED }}>Không tìm thấy kết quả phù hợp.</p>}
                    {res.map((r) => {
                        const inner = <><span className="shrink-0 w-[72px] text-[12px]" style={{ color: ACC }}>{r.kind}</span><span className="text-[14px] leading-snug line-clamp-2">{r.title}</span></>;
                        const cls = 'flex gap-3 px-4 py-2.5 border-b last:border-0 hover:bg-[#f6f7f9]';
                        return r.href
                            ? <a key={r.title} href={r.href} target="_blank" rel="noreferrer" className={cls} style={{ borderColor: RULE }}>{inner}</a>
                            : <Link key={r.title} to={r.to} className={cls} style={{ borderColor: RULE }}>{inner}</Link>;
                    })}
                </div>
            )}
        </div>
    );
};

/* ===================== Banner ===================== */

const Banner = ({ base }) => (
    <div className="relative overflow-hidden text-white" style={{ background: INK }}>
        <img src={DRUM_IMG} alt="" aria-hidden="true" className="absolute -right-40 top-1/2 -translate-y-1/2 w-[620px] h-[620px] max-w-none opacity-[0.09] pointer-events-none" style={{ filter: 'brightness(3) saturate(0)' }} />
        <div className="relative grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 items-end px-6 sm:px-10 py-9 sm:py-11">
            <div className="min-w-0">
                <p className="text-[13.5px] text-white/70">Chuyên trang</p>
                <h1 className="mt-1.5 text-[28px] lg:text-[36px] leading-[1.18] font-bold tracking-[-0.015em] [text-wrap:balance]">Chuyển đổi số trong xây dựng và thi hành pháp luật</h1>
                <p className="mt-3 text-[15.5px] leading-relaxed text-white/80 max-w-[58ch]">Tin tức, chỉ đạo điều hành, kinh nghiệm, video đào tạo và các dịch vụ pháp lý số của Bộ, ngành Tư pháp.</p>
            </div>
            <div className="min-w-0">
                <SiteSearch base={base} />
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-white/85">
                    <Link to={`${base}/gioi-thieu`} className="underline underline-offset-4 decoration-white/30 hover:decoration-white">Giới thiệu chuyên trang</Link>
                    <a href="#he-thong" className="underline underline-offset-4 decoration-white/30 hover:decoration-white">{SOFTWARE.length} hệ thống số</a>
                    <a href="#sang-kien" className="underline underline-offset-4 decoration-white/30 hover:decoration-white">Gửi sáng kiến</a>
                </div>
            </div>
        </div>
        <div className="h-1" style={{ background: `linear-gradient(90deg, ${ACC} 0 50%, #ffc219 50% 100%)` }} />
    </div>
);

/* ===================== Khối: Tin tức ===================== */

const NewsBlock = ({ base }) => {
    const [src, setSrc] = useState('all');
    const f = NEWS_SOURCES.find((x) => x.key === src);
    const list = NEWS_SORTED.filter(f.test).slice(0, 5);
    const [first, ...rest] = list;
    return (
        <section id="tin-tuc" className="mt-10 scroll-mt-4">
            <Head title="Tin tức chuyển đổi số" all={{ to: `${base}/tin-tuc`, label: 'Xem tất cả' }}
                tabs={NEWS_SOURCES.map((s) => <Tab key={s.key} on={src === s.key} onClick={() => setSrc(s.key)}>{s.label}</Tab>)} />
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8">
                {first && (
                    <article className="t">
                        <Link to={`${base}/tin-tuc/${first.key}`}><Thumb src={first.image} className="aspect-[16/9]" /></Link>
                        <h3 className="mt-4 text-[23px] leading-[1.3] font-bold" style={{ color: INK }}><Link to={`${base}/tin-tuc/${first.key}`}>{first.title}</Link></h3>
                        {first.sapo && <p className="mt-2 text-[15.5px] leading-relaxed line-clamp-3" style={{ color: BODY }}>{first.sapo}</p>}
                        <div className="mt-2.5"><Meta><span>{first.site}</span><Dot /><span>{first.date}</span></Meta></div>
                    </article>
                )}
                <div className="flex flex-col">
                    {rest.map((n, i) => (
                        <article key={n.key} className={`t flex gap-4 py-4 ${i ? 'border-t' : 'pt-0'}`} style={{ borderColor: RULE }}>
                            <div className="min-w-0 flex-1">
                                <h4 className="text-[15.5px] leading-snug font-semibold" style={{ color: INK }}><Link to={`${base}/tin-tuc/${n.key}`} className="line-clamp-3">{n.title}</Link></h4>
                                <div className="mt-1.5"><Meta><span>{n.site}</span><Dot /><span>{n.date}</span></Meta></div>
                            </div>
                            <Link to={`${base}/tin-tuc/${n.key}`} className="shrink-0"><Thumb src={n.image} className="w-[132px] aspect-[3/2]" /></Link>
                        </article>
                    ))}
                    {list.length === 0 && <p style={{ color: MUTED }}>Chưa có tin.</p>}
                </div>
            </div>
        </section>
    );
};

/* ===================== Khối: Chỉ đạo, điều hành ===================== */

const DIRECTIVES = DOCUMENTS.filter((d) => d.group === 'chi-dao').sort((a, b) => toTime(b.issued) - toTime(a.issued));

const DocRow = ({ d, base, first }) => (
    <div className={`t grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] gap-x-4 gap-y-1.5 py-4 ${first ? 'pt-0' : 'border-t'}`} style={{ borderColor: RULE }}>
        <FileText size={20} className="mt-0.5" style={{ color: ACC }} />
        <div className="min-w-0">
            <p className="text-[13px] font-semibold" style={{ color: MUTED }}>{d.type} số {d.number}</p>
            <p className="mt-0.5 text-[15.5px] leading-snug font-medium" style={{ color: INK }}><Link to={`${base}/van-ban/${d.key}`}>{d.title}</Link></p>
            <div className="mt-1"><Meta><span>Ban hành {d.issued}</span><Dot /><span>{d.agency}</span></Meta></div>
        </div>
        {d.files?.[0] && (
            <a href={d.files[0].url} target="_blank" rel="noreferrer" className="col-start-2 sm:col-start-auto self-start inline-flex items-center gap-1.5 text-[13px] font-medium hover:underline whitespace-nowrap" style={{ color: ACC }}>
                <Download size={14} /> Tải văn bản
            </a>
        )}
    </div>
);

const ST = { ok: ['Hoàn thành', '#15803d'], run: ['Đang thực hiện', '#1d4ed8'], late: ['Quá hạn', ACC], wait: ['Chưa thực hiện', '#6b7280'] };
const Progress = () => {
    const T = DEMO_TASKS;
    const seg = [['ok', T.done], ['run', T.run], ['late', T.late], ['wait', T.wait]];
    return (
        <div>
            <div className="flex h-2 overflow-hidden bg-[#eceef2] my-3" role="img" aria-label={seg.map(([k, v]) => `${ST[k][0]} ${v}`).join(', ')}>
                {seg.map(([k, v]) => <i key={k} className="block h-full" style={{ width: `${(v / T.total) * 100}%`, background: ST[k][1] }} />)}
            </div>
            <div className="grid grid-cols-4 gap-2">
                {seg.map(([k, v]) => <div key={k}><p className="text-[22px] font-bold leading-none tabular-nums" style={{ color: ST[k][1] }}>{v}</p><p className="mt-1 text-[12px]" style={{ color: MUTED }}>{ST[k][0]}</p></div>)}
            </div>
        </div>
    );
};
const TaskRow = ({ x }) => (
    <div className="py-3 border-t" style={{ borderColor: RULE }}>
        <div className="flex gap-3 justify-between items-start">
            <span className="text-[14.5px] leading-snug" style={{ color: INK }}>{x.t}</span>
            <span className="shrink-0 inline-flex items-center gap-1.5 text-[12.5px] font-medium" style={{ color: ST[x.st][1] }}><i className="w-1.5 h-1.5 rounded-full" style={{ background: ST[x.st][1] }} />{ST[x.st][0]}</span>
        </div>
        <p className="mt-0.5 text-[12.5px]" style={{ color: MUTED }}>{x.unit} · Hạn {x.due}</p>
    </div>
);
const TaskPanel = ({ items, title = 'Tiến độ nhiệm vụ theo Kế hoạch năm 2026' }) => (
    <div className="border p-5" style={{ borderColor: RULE, background: '#fafbfc' }}>
        <p className="text-[15px] font-semibold" style={{ color: INK }}>{title} <Demo /></p>
        <p className="text-[12.5px]" style={{ color: MUTED }}>{DEMO_TASKS.total} nhiệm vụ</p>
        <Progress />
        <div className="mt-4">{items.map((x) => <TaskRow key={x.t} x={x} />)}</div>
    </div>
);

const DirectiveBlock = ({ base }) => (
    <section id="chi-dao" className="mt-12 scroll-mt-4">
        <Head title="Chỉ đạo, điều hành" all={{ to: `${base}/chi-dao-dieu-hanh`, label: 'Xem tất cả' }} />
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8">
            <div>{DIRECTIVES.map((d, i) => <DocRow key={d.key} d={d} base={base} first={i === 0} />)}</div>
            <TaskPanel items={DEMO_TASKS.items.slice(0, 3)} />
        </div>
    </section>
);

/* ===================== Khối: Video và tài liệu đào tạo ===================== */

const Player = ({ big }) => (
    <div className="relative aspect-video grid place-items-center text-white overflow-hidden" style={{ background: INK }}>
        <img src={DRUM_IMG} alt="" aria-hidden="true" className="absolute inset-0 m-auto w-[70%] max-w-none opacity-[0.07] pointer-events-none" style={{ filter: 'brightness(3) saturate(0)' }} />
        <span className="relative w-16 h-16 rounded-full bg-[#ffc219] text-[#0b1f4d] grid place-items-center"><Play size={26} fill="currentColor" className="ml-1" /></span>
        {big && <div className="absolute bottom-12 bg-black/70 px-2.5 py-1 text-[14px]">Phụ đề: Chọn mục “Dự thảo VBQPPL” trên thanh menu.</div>}
        <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 bg-gradient-to-t from-black/60 to-transparent flex items-center gap-3 text-[12px]">
            <span className="tabular-nums">06:12 / 16:40</span><div className="flex-1 h-[3px] bg-white/30 relative"><i className="absolute inset-y-0 left-0 w-[38%] bg-[#ffc219]" /></div><span>CC</span><span>1x</span><span>720p</span>
        </div>
    </div>
);
const LessonRow = ({ l, cur, done, first }) => (
    <div className={`flex gap-3 py-3 items-start ${first ? '' : 'border-t'}`} style={{ borderColor: RULE }}>
        <span className="w-6 shrink-0 text-[13px] tabular-nums pt-0.5" style={{ color: cur ? ACC : MUTED }}>{done ? <Check size={15} className="text-green-700" /> : String(l.n).padStart(2, '0')}</span>
        <div className="min-w-0 flex-1">
            <p className={`text-[14.5px] leading-snug ${cur ? 'font-semibold' : ''}`} style={{ color: INK }}>{l.t}</p>
            <p className="mt-0.5 text-[12.5px] inline-flex items-center gap-1.5" style={{ color: MUTED }}>{l.lock && <Lock size={11} />}{cur ? 'Đang xem · 37%' : l.lock ? 'Cần tài khoản cán bộ' : l.who}</p>
        </div>
        <span className="shrink-0 text-[12.5px] tabular-nums" style={{ color: MUTED }}>{l.d}</span>
    </div>
);
const VideoBlock = ({ base }) => {
    const [flt, setFlt] = useState(0);
    return (
        <section id="video" className="mt-12 scroll-mt-4">
            <Head title="Video và tài liệu đào tạo" note={<Demo />} all={{ to: `${base}/video`, label: 'Thư viện video' }}
                tabs={VIDEO_FILTERS.map((f, i) => <Tab key={f} on={flt === i} onClick={() => setFlt(i)}>{f}</Tab>)} />
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8">
                <article className="t">
                    <Link to={`${base}/video`}><Player /></Link>
                    <p className="mt-4 text-[13px]" style={{ color: MUTED }}>Khóa học “{DEMO_COURSE.title}” · Bài 2/6</p>
                    <h3 className="mt-1 text-[20px] font-bold leading-snug" style={{ color: INK }}><Link to={`${base}/video`}>Tra cứu văn bản và góp ý dự thảo trên Cổng Pháp luật quốc gia</Link></h3>
                    <div className="mt-1.5"><Meta><span>16 phút 40 giây</span><Dot /><span>Có phụ đề</span><Dot /><span>2 tài liệu kèm</span></Meta></div>
                </article>
                <div>
                    <div className="flex items-baseline justify-between gap-3 pb-3 border-b" style={{ borderColor: RULE }}>
                        <div><p className="text-[15px] font-semibold" style={{ color: INK }}>{DEMO_COURSE.title}</p><p className="text-[12.5px]" style={{ color: MUTED }}>6 bài · 1 giờ 25 phút · đã xem 2/6</p></div>
                        <More to={`${base}/video`}>Học tiếp</More>
                    </div>
                    {DEMO_COURSE.lessons.slice(0, 5).map((l, i) => <LessonRow key={l.n} l={l} first={i === 0} done={l.n === 1} cur={l.n === 2} />)}
                </div>
            </div>
        </section>
    );
};

/* ===================== Khối: Kinh nghiệm ===================== */

const topicNews = (key, n) => { const t = getTopic(key); return t ? NEWS_SORTED.filter((x) => t.keys.includes(x.key)).slice(0, n) : []; };
const NewsCol = ({ n, base }) => (
    <article className="t">
        <Link to={`${base}/tin-tuc/${n.key}`}><Thumb src={n.image} className="aspect-[3/2]" /></Link>
        <h4 className="mt-3 text-[16px] leading-snug font-semibold" style={{ color: INK }}><Link to={`${base}/tin-tuc/${n.key}`} className="line-clamp-3">{n.title}</Link></h4>
        <div className="mt-1.5"><Meta><span>{n.site}</span><Dot /><span>{n.date}</span></Meta></div>
    </article>
);
const ExperienceBlock = ({ base }) => (
    <section id="kinh-nghiem" className="mt-12 scroll-mt-4">
        <Head title="Kinh nghiệm chuyển đổi số" all={{ to: `${base}/chuyen-muc/kinh-nghiem-chuyen-doi-so`, label: 'Xem tất cả' }} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">{topicNews('kinh-nghiem-chuyen-doi-so', 3).map((n) => <NewsCol key={n.key} n={n} base={base} />)}</div>
    </section>
);

/* ===================== Khối: Hệ thống, dịch vụ ===================== */

const SYS_KEYS = ['he-thong-giai-quyet-thu-tuc-hanh-chinh', 'co-so-du-lieu-ho-tich-dien-tu', 'du-lieu-thi-hanh-an-dan-su', 'dang-ky-giao-dich-bao-dam-truc-tuyen', 'co-so-du-lieu-quoc-gia-ve-phap-luat', 'cong-du-lieu-mo'];
const firstUnit = (u) => (Array.isArray(u) ? u[0] : u) || 'Bộ Tư pháp';
const unitLine = (u) => (Array.isArray(u) ? (u[1] || u[0]).split(' – ')[0] : u) || 'Bộ Tư pháp';
const SystemsBlock = ({ base }) => {
    const sys = SYS_KEYS.map((k) => SOFTWARE.find((s) => s.slug === k)).filter(Boolean);
    const svcs = DIGITAL_SERVICES.filter((s) => s.status === 'live').slice(0, 6);
    return (
        <section id="he-thong" className="mt-12 scroll-mt-4">
            <Head title="Hệ thống tiêu biểu và dịch vụ pháp lý số" all={{ to: `${base}/he-thong`, label: `Xem đủ ${SOFTWARE.length} hệ thống` }} />
            <div className="grid grid-cols-1 lg:grid-cols-[2.1fr_1fr] gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px border" style={{ background: RULE, borderColor: RULE }}>
                    {sys.map((s) => (
                        <div key={s.slug} className="t bg-white p-5 flex flex-col">
                            <div className="flex items-center gap-3">
                                <img src={unitLogo(firstUnit(s.unit))} alt="" className="w-9 h-9 object-contain shrink-0" />
                                <span className="text-[12px] leading-tight" style={{ color: MUTED }}>{unitLine(s.unit)}</span>
                            </div>
                            <h4 className="mt-3 text-[16px] font-semibold leading-snug" style={{ color: INK }}><Link to={`${base}/${s.slug}`}>{s.name}</Link></h4>
                            <p className="mt-1.5 text-[13.5px] leading-relaxed line-clamp-3 flex-1" style={{ color: MUTED }}>{s.summary}</p>
                            <div className="mt-3 flex justify-between items-center text-[13px]">
                                <span className="inline-flex items-center gap-1.5 text-green-700"><i className="w-1.5 h-1.5 rounded-full bg-green-600" />{s.status}</span>
                                {s.url
                                    ? (s.url.startsWith('/') ? <Link to={s.url} className="font-medium hover:underline" style={{ color: ACC }}>Truy cập ↗</Link> : <a href={s.url} target="_blank" rel="noreferrer" className="font-medium hover:underline" style={{ color: ACC }}>Truy cập ↗</a>)
                                    : <Link to={`${base}/${s.slug}`} className="font-medium hover:underline" style={{ color: ACC }}>Chi tiết</Link>}
                            </div>
                        </div>
                    ))}
                </div>
                <div>
                    <p className="text-[15px] font-semibold pb-3 border-b" style={{ color: INK, borderColor: RULE }}>Dịch vụ pháp lý số đang vận hành</p>
                    {svcs.map((s) => {
                        const inner = <><span className="min-w-0"><span className="tt block text-[15px] leading-snug" style={{ color: INK }}>{s.name}</span><span className="block mt-0.5 text-[12.5px]" style={{ color: MUTED }}>{s.provider}</span></span><ChevronRight size={17} className="ml-auto shrink-0 text-gray-400" /></>;
                        const cls = 't flex gap-3 items-center py-3 border-b';
                        return s.url?.startsWith('http')
                            ? <a key={s.key} href={s.url} target="_blank" rel="noreferrer" className={cls} style={{ borderColor: RULE }}>{inner}</a>
                            : <Link key={s.key} to={s.url || `${base}/dich-vu-so`} className={cls} style={{ borderColor: RULE }}>{inner}</Link>;
                    })}
                    <div className="mt-3"><More to={`${base}/dich-vu-so`}>Tất cả dịch vụ pháp lý số</More></div>
                </div>
            </div>
        </section>
    );
};

/* ===================== Khối: Văn bản pháp luật ===================== */

const LAWS = DOCUMENTS.filter((d) => d.group === 'qppl').sort((a, b) => toTime(b.issued) - toTime(a.issued));
const lawStatus = (d) => (!d.effective ? null : toTime(d.effective) <= TODAY ? ['Đã có hiệu lực', '#15803d'] : ['Chưa có hiệu lực', '#9a6700']);
const lawTitle = (d) => (d.title.toLowerCase().startsWith(d.type.toLowerCase()) ? d.title : `${d.type} ${d.title.charAt(0).toLowerCase()}${d.title.slice(1)}`);
const DocsBlock = ({ base }) => (
    <section id="van-ban" className="mt-12 scroll-mt-4">
        <Head title="Văn bản pháp luật về chuyển đổi số" all={{ to: `${base}/van-ban`, label: 'Xem tất cả' }} />
        <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[14.5px]">
                <thead>
                    <tr className="text-left text-[13px] border-b" style={{ color: MUTED, borderColor: '#c9ced6' }}>
                        {['Số, ký hiệu', 'Trích yếu', 'Ban hành', 'Hiệu lực', 'Tình trạng'].map((h) => <th key={h} className="font-semibold pb-2.5 pr-4">{h}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {LAWS.map((d) => {
                        const st = lawStatus(d);
                        return (
                            <tr key={d.key} className="t border-b align-top hover:bg-[#fafbfc]" style={{ borderColor: RULE }}>
                                <td className="py-3.5 pr-4 font-semibold whitespace-nowrap" style={{ color: INK }}>{d.number}</td>
                                <td className="py-3.5 pr-4"><Link to={`${base}/van-ban/${d.key}`}>{lawTitle(d)}</Link></td>
                                <td className="py-3.5 pr-4 whitespace-nowrap tabular-nums">{d.issued}</td>
                                <td className="py-3.5 pr-4 whitespace-nowrap tabular-nums">{d.effective || '—'}</td>
                                <td className="py-3.5 whitespace-nowrap">{st && <span className="inline-flex items-center gap-1.5 text-[13px]" style={{ color: st[1] }}><i className="w-1.5 h-1.5 rounded-full" style={{ background: st[1] }} />{st[0]}</span>}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
        <p className="mt-2.5 text-[12.5px]" style={{ color: MUTED }}>Toàn văn theo Công báo điện tử Chính phủ. Tình trạng xác định theo ngày có hiệu lực ghi trên văn bản.</p>
    </section>
);

/* ===================== Khối: Chuyên mục khác ===================== */

const OTHER_TOPICS = ['hoc-tap-so', 'nghien-cuu-chuyen-doi-so', 'an-toan-an-ninh-thong-tin', 'chinh-sach-ho-tro-doanh-nghiep-so'];
const SHORT = { 'hoc-tap-so': 'Học tập số', 'nghien-cuu-chuyen-doi-so': 'Nghiên cứu', 'an-toan-an-ninh-thong-tin': 'An toàn, an ninh thông tin', 'chinh-sach-ho-tro-doanh-nghiep-so': 'Hỗ trợ doanh nghiệp số' };
const OtherTopicsBlock = ({ base }) => {
    const [t, setT] = useState(OTHER_TOPICS[0]);
    return (
        <section id="khac" className="mt-12 scroll-mt-4">
            <Head title="Chuyên mục khác" all={{ to: `${base}/chuyen-muc/${t}`, label: 'Xem chuyên mục' }}
                tabs={OTHER_TOPICS.map((k) => <Tab key={k} on={t === k} onClick={() => setT(k)}>{SHORT[k]}</Tab>)} />
            <div key={t} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">{topicNews(t, 4).map((n) => <NewsCol key={n.key} n={n} base={base} />)}</div>
        </section>
    );
};

/* ===================== Khối: Đóng góp sáng kiến ===================== */

const IdeaBlock = () => {
    const [form, setForm] = useState(false);
    return (
        <section id="sang-kien" className="mt-12 scroll-mt-4">
            <Head title="Đóng góp sáng kiến" />
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] border" style={{ borderColor: RULE }}>
                <div className="p-6 sm:p-7 border-b lg:border-b-0 lg:border-r" style={{ borderColor: RULE }}>
                    <h3 className="text-[20px] font-bold leading-snug" style={{ color: INK }}>Bạn có sáng kiến chuyển đổi số trong xây dựng và thi hành pháp luật?</h3>
                    <p className="mt-2 text-[15px] leading-relaxed max-w-[60ch]" style={{ color: BODY }}>Đăng nhập VNeID để gửi sáng kiến. Mỗi sáng kiến được cấp mã tiếp nhận để theo dõi trạng thái xử lý.</p>
                    <button type="button" onClick={() => setForm((v) => !v)} className="mt-5 px-6 py-3 text-[14.5px] font-semibold text-white hover:opacity-90" style={{ background: INK }}>{form ? 'Đóng phiếu sáng kiến' : 'Gửi sáng kiến'}</button>
                    <p className="mt-3 text-[12.5px]" style={{ color: MUTED }}>Tệp đính kèm PDF, DOCX tối đa 10 MB. Thông tin cá nhân chỉ dùng để phản hồi sáng kiến.</p>
                </div>
                <div className="p-6 sm:p-7" style={{ background: '#fafbfc' }}>
                    <p className="text-[15px] font-semibold" style={{ color: INK }}>Tra cứu trạng thái sáng kiến <Demo /></p>
                    <div className="flex mt-3 border" style={{ borderColor: '#c9ced6' }}>
                        <input aria-label="Mã tiếp nhận" defaultValue="SK-2026-000128" className="flex-1 min-w-0 px-3 py-2.5 bg-white outline-none tabular-nums" />
                        <button type="button" className="px-5 text-[14px] font-semibold text-white" style={{ background: INK }}>Tra cứu</button>
                    </div>
                    <ol className="mt-5 space-y-2.5 list-none p-0">
                        {[['Đã tiếp nhận', '02/12', 'done'], ['Đang xem xét', '', 'cur'], ['Đã phản hồi', '', ''], ['Được ghi nhận', '', '']].map(([l, d, s]) => (
                            <li key={l} className="flex items-center gap-3 text-[14px]">
                                <span className="w-2.5 h-2.5 rounded-full shrink-0 border-2" style={{ borderColor: s === 'done' ? '#15803d' : s === 'cur' ? ACC : '#c9ced6', background: s === 'done' ? '#15803d' : '#fff' }} />
                                <span style={{ color: s ? INK : MUTED, fontWeight: s === 'cur' ? 600 : 400 }}>{l}</span>
                                {d && <span className="text-[12.5px] tabular-nums" style={{ color: MUTED }}>{d}</span>}
                            </li>
                        ))}
                    </ol>
                    <p className="mt-4 text-[12.5px]" style={{ color: MUTED }}>Trạng thái khác có thể gặp: Cần bổ sung, Không tiếp nhận (kèm lý do).</p>
                </div>
            </div>
            {form && <div className="mt-2"><InitiativeBlock /></div>}
        </section>
    );
};

/* ===================== Khối: Chuyên trang liên quan ===================== */

const RelatedBlock = () => (
    <section className="mt-12">
        <Head title="Chuyên trang liên quan" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RELATED_SITES.map((s) => (
                <SiteLink key={s.key} site={s} className="group flex gap-4 items-start">
                    <img src={s.logo} alt="" className="w-11 h-11 object-contain shrink-0" />
                    <span className="min-w-0">
                        <span className="block text-[16px] font-semibold leading-snug group-hover:underline" style={{ color: INK }}>{s.title}</span>
                        <span className="mt-1 text-[13.5px] leading-relaxed line-clamp-3" style={{ color: MUTED }}>{s.desc}</span>
                    </span>
                </SiteLink>
            ))}
        </div>
    </section>
);

/* ===================== 1. Trang chủ chuyên trang ===================== */

export default function ChuyenDoiSoV3Page() {
    const { base } = useCdsBase('light');
    useEffect(() => { document.title = 'Chuyển đổi số trong xây dựng và thi hành pháp luật - Cổng Pháp luật quốc gia'; window.scrollTo(0, 0); }, []);
    return (
        <Shell base={base} crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyên trang' }, { label: 'Chuyển đổi số' }]}>
            <Banner base={base} />
            <NewsBlock base={base} />
            <DirectiveBlock base={base} />
            <VideoBlock base={base} />
            <ExperienceBlock base={base} />
            <SystemsBlock base={base} />
            <DocsBlock base={base} />
            <OtherTopicsBlock base={base} />
            <IdeaBlock />
            <RelatedBlock />
        </Shell>
    );
}

/* ===================== 2. Chỉ đạo, điều hành ===================== */

const CDDH_TABS = ['Văn bản chỉ đạo', 'Kết luận, thông báo họp', 'Hoạt động lãnh đạo Bộ', 'Kế hoạch và tiến độ'];
export function ChuyenDoiSoV3DirectivePage() {
    const { base } = useCdsBase('light');
    const [tab, setTab] = useState(0);
    const [q, setQ] = useState('');
    const [year, setYear] = useState('all');
    const [type, setType] = useState('all');
    const [agency, setAgency] = useState('all');
    useEffect(() => { document.title = 'Chỉ đạo, điều hành - Chuyển đổi số - Cổng Pháp luật quốc gia'; window.scrollTo(0, 0); }, []);
    const years = [...new Set(DIRECTIVES.map((d) => d.issued.split('/')[2]))];
    const types = [...new Set(DIRECTIVES.map((d) => d.type))];
    const agencies = [...new Set(DIRECTIVES.map((d) => d.agency))];
    const kw = fold(q.trim());
    const docs = DIRECTIVES.filter((d) => (year === 'all' || d.issued.endsWith(year)) && (type === 'all' || d.type === type) && (agency === 'all' || d.agency === agency) && (!kw || fold(`${d.number} ${d.title}`).includes(kw)));
    const leaderNews = NEWS_SORTED.filter((n) => n.site === 'Cổng TTĐT Bộ Tư pháp');
    const sel = 'border px-3 py-2 text-[14px] bg-white outline-none focus:border-[#0b1f4d]';
    const bd = { borderColor: '#c9ced6' };
    return (
        <Shell base={base} crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyên trang' }, { label: 'Chuyển đổi số', to: base }, { label: 'Chỉ đạo, điều hành' }]}>
            <h1 className="text-[30px] font-bold tracking-[-0.015em] mt-2" style={{ color: INK }}>Chỉ đạo, điều hành</h1>
            <p className="mt-1.5 text-[15px]" style={{ color: MUTED }}>Văn bản chỉ đạo, kết luận, hoạt động của lãnh đạo Bộ và tiến độ thực hiện kế hoạch chuyển đổi số.</p>
            <div className="mt-6 flex gap-6 overflow-x-auto border-b [scrollbar-width:none]" style={{ borderColor: RULE }}>
                {CDDH_TABS.map((t, i) => <Tab key={t} on={tab === i} onClick={() => setTab(i)}>{t}</Tab>)}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[2.1fr_1fr] gap-10 items-start mt-6">
                <div className="min-w-0">
                    {tab === 0 && (
                        <>
                            <div className="flex gap-2.5 flex-wrap pb-5 items-center">
                                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm theo số, ký hiệu, trích yếu" aria-label="Tìm văn bản" className={`${sel} flex-1 min-w-[200px]`} style={bd} />
                                <select aria-label="Năm" value={year} onChange={(e) => setYear(e.target.value)} className={sel} style={bd}><option value="all">Tất cả năm</option>{years.map((y) => <option key={y} value={y}>Năm {y}</option>)}</select>
                                <select aria-label="Loại văn bản" value={type} onChange={(e) => setType(e.target.value)} className={sel} style={bd}><option value="all">Tất cả loại</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
                                <select aria-label="Cơ quan ban hành" value={agency} onChange={(e) => setAgency(e.target.value)} className={sel} style={bd}><option value="all">Tất cả cơ quan</option>{agencies.map((a) => <option key={a}>{a}</option>)}</select>
                            </div>
                            <p className="text-[13px] pb-3 mb-4 border-b" style={{ color: MUTED, borderColor: RULE }}>{docs.length} văn bản</p>
                            {docs.map((d, i) => <DocRow key={d.key} d={d} base={base} first={i === 0} />)}
                            {docs.length === 0 && <p className="py-6" style={{ color: MUTED }}>Không tìm thấy văn bản phù hợp.</p>}
                        </>
                    )}
                    {tab === 1 && <p className="py-2" style={{ color: MUTED }}>Chưa có kết luận, thông báo họp được công khai trên chuyên trang.</p>}
                    {tab === 2 && leaderNews.map((n, i) => (
                        <article key={n.key} className={`t flex gap-4 py-4 ${i ? 'border-t' : 'pt-0'}`} style={{ borderColor: RULE }}>
                            <div className="min-w-0 flex-1">
                                <h3 className="text-[16px] leading-snug font-semibold" style={{ color: INK }}><Link to={`${base}/tin-tuc/${n.key}`}>{n.title}</Link></h3>
                                {n.sapo && <p className="mt-1 text-[14px] leading-relaxed line-clamp-2" style={{ color: BODY }}>{n.sapo}</p>}
                                <div className="mt-1.5"><Meta><span>{n.site}</span><Dot /><span>{n.date}</span></Meta></div>
                            </div>
                            <Thumb src={n.image} className="w-[150px] aspect-[3/2] shrink-0" />
                        </article>
                    ))}
                    {tab === 3 && <TaskPanel items={DEMO_TASKS.items} title="Nhiệm vụ theo Kế hoạch năm 2026" />}
                </div>
                <aside className="lg:sticky lg:top-6">
                    <TaskPanel items={DEMO_TASKS.items.filter((x) => x.st !== 'ok')} title="Nhiệm vụ cần theo dõi" />
                </aside>
            </div>
        </Shell>
    );
}

/* ===================== 3. Chi tiết video ===================== */

export function ChuyenDoiSoV3VideoPage() {
    const { base } = useCdsBase('light');
    useEffect(() => { document.title = 'Video đào tạo - Chuyển đổi số - Cổng Pháp luật quốc gia'; window.scrollTo(0, 0); }, []);
    return (
        <Shell base={base} crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyên trang' }, { label: 'Chuyển đổi số', to: base }, { label: 'Video đào tạo' }, { label: DEMO_COURSE.title }]}>
            <div className="grid grid-cols-1 lg:grid-cols-[2.1fr_1fr] gap-10 items-start mt-2">
                <article className="min-w-0">
                    <Player big />
                    <p className="mt-5 text-[13px]" style={{ color: MUTED }}>Khóa học “{DEMO_COURSE.title}” · Bài 2/6 <Demo /></p>
                    <h1 className="mt-1 text-[26px] font-bold leading-snug tracking-[-0.01em]" style={{ color: INK }}>Tra cứu văn bản và góp ý dự thảo trên Cổng Pháp luật quốc gia</h1>
                    <div className="mt-2"><Meta><span>Đối tượng: người dân, doanh nghiệp</span><Dot /><span>Cấp độ: cơ bản</span><Dot /><span>Có phụ đề</span></Meta></div>
                    <p className="mt-4 text-[15.5px] leading-relaxed" style={{ color: BODY }}>Hướng dẫn tìm văn bản theo số ký hiệu, lọc theo tình trạng hiệu lực và gửi góp ý cho dự thảo đang lấy ý kiến.</p>
                    <div className="mt-5 pt-4 border-t flex gap-x-6 gap-y-2 flex-wrap" style={{ borderColor: RULE }}>
                        {['Tải slide (PDF)', 'Tài liệu hướng dẫn (DOCX)', 'Bản ghi lời nói', 'Chia sẻ'].map((x) => <button key={x} type="button" className="inline-flex items-center gap-1.5 text-[14px] font-medium hover:underline" style={{ color: ACC }}><FileText size={14} /> {x}</button>)}
                    </div>
                </article>
                <aside>
                    <div className="border-t-2 pt-3" style={{ borderColor: INK }}>
                        <p className="text-[16px] font-semibold" style={{ color: INK }}>Nội dung khóa học</p>
                        <p className="text-[12.5px]" style={{ color: MUTED }}>6 bài · 1 giờ 25 phút · đã xem 2/6</p>
                        <div className="mt-3 h-1 bg-[#eceef2]"><i className="block h-full w-1/3 bg-green-600" /></div>
                    </div>
                    <div className="mt-2">{DEMO_COURSE.lessons.map((l, i) => <LessonRow key={l.n} l={l} first={i === 0} done={l.n === 1} cur={l.n === 2} />)}</div>
                </aside>
            </div>
        </Shell>
    );
}
