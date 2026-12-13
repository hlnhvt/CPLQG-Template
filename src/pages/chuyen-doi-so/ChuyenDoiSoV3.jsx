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
import { ChevronRight, Download, FileText, Lock, Play, Search, Check } from 'lucide-react';
import {
    DIGITAL_SERVICES, DOCUMENTS, NEWS, SOFTWARE, getTopic,
} from '../../data/chuyenDoiSoData';
import { RESOURCES } from '../../data/chuyenDoiSoGuides';
import { CdsTheme, FONT, themeVars, unitLogo, useCdsBase, useSectionFont } from './ChuyenDoiSoShared';
import { RELATED_SITES, SiteLink } from './ChuyenDoiSoRelated';
import { InitiativeBlock } from './ChuyenDoiSoInitiative';

const NAV = '#1e3a8a';
const LINK = '#2563eb';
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
const ST = {
    ok: { label: 'Hoàn thành', cls: 'bg-emerald-50 text-emerald-700' },
    run: { label: 'Đang thực hiện', cls: 'bg-blue-50 text-blue-700' },
    late: { label: 'Quá hạn', cls: 'bg-red-50 text-red-700' },
    wait: { label: 'Chưa thực hiện', cls: 'bg-gray-100 text-gray-600' },
};

/* ===================== Thành phần dùng chung ===================== */

const Demo = () => <span className="inline-flex items-center rounded-full bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 text-[11px] font-semibold">Dữ liệu minh họa</span>;
const Card = ({ className = '', children, ...rest }) => <div className={`bg-white border border-gray-200 rounded-xl shadow-[0_1px_2px_rgba(15,23,42,.05),0_4px_14px_rgba(15,23,42,.05)] ${className}`} {...rest}>{children}</div>;
const Chip = ({ on, children, ...rest }) => (
    <button type="button" aria-pressed={on} className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-[13px] transition-colors ${on ? 'bg-[#1e3a8a] border-[#1e3a8a] text-white' : 'bg-white border-gray-200 text-gray-700 hover:border-blue-600 hover:text-blue-600'}`} {...rest}>{children}</button>
);
const Head = ({ title, tag, chips, all }) => (
    <div className="flex flex-wrap items-center gap-3 mb-3.5">
        <h2 className="text-[20px] font-extrabold pl-3 border-l-4 border-[#ffc219]" style={{ color: NAV }}>{title}</h2>
        {tag}
        {chips && <div className="flex gap-1.5 overflow-x-auto max-w-full [scrollbar-width:none]">{chips}</div>}
        {all && <Link to={all.to} className="ml-auto text-[13.5px] font-semibold hover:underline" style={{ color: LINK }}>{all.label} ›</Link>}
    </div>
);
const Thumb = ({ src, className = '', label = 'Ảnh minh họa' }) => {
    const [bad, setBad] = useState(false);
    return (
        <div className={`relative overflow-hidden bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 ${className}`} role="img" aria-label={label}>
            {src && !bad && <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} className="absolute inset-0 w-full h-full object-cover" />}
        </div>
    );
};
const Meta = ({ children }) => <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-gray-500">{children}</div>;
const docName = (d) => `${d.type} số ${d.number}`;

const Shell = ({ base, crumbs, children }) => {
    useSectionFont();
    return (
        <CdsTheme.Provider value={{ mode: 'light', base }}>
            <div className="cds-light min-h-screen pb-12" style={{ ...themeVars('light'), background: '#f4f7fb', fontFamily: FONT, color: '#1f2937' }}>
                <div className="max-w-[1350px] mx-auto px-4">
                    <nav aria-label="Đường dẫn" className="py-3 text-[13px] text-gray-500 flex flex-wrap items-center gap-1">
                        {crumbs.map((c, i) => (
                            <React.Fragment key={c.label}>
                                {i > 0 && <ChevronRight size={13} className="opacity-60" />}
                                {c.to ? <Link to={c.to} className="hover:underline" style={{ color: LINK }}>{c.label}</Link> : <span>{c.label}</span>}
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
            <form role="search" onSubmit={(e) => e.preventDefault()} className="flex bg-white rounded-[10px] overflow-hidden">
                <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} aria-label="Tìm trong chuyên trang" placeholder="Tìm tin, văn bản, hệ thống, tài liệu trong chuyên trang" className="flex-1 min-w-0 border-0 px-3.5 py-3 text-[15px] text-gray-800 outline-none" />
                <button type="submit" className="bg-[#ffc219] text-[#051440] font-bold px-[18px] inline-flex items-center gap-1.5"><Search size={16} /> Tìm kiếm</button>
            </form>
            {open && kw.length >= 2 && (
                <div className="absolute z-30 left-0 right-0 mt-1.5 bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden text-gray-800">
                    {res.length === 0 && <p className="px-4 py-3 text-[14px] text-gray-500">Không tìm thấy kết quả phù hợp.</p>}
                    {res.map((r) => {
                        const inner = <><span className="shrink-0 text-[11.5px] font-bold uppercase text-blue-700 w-[70px]">{r.kind}</span><span className="text-[14px] leading-snug line-clamp-2">{r.title}</span></>;
                        return r.href
                            ? <a key={r.title} href={r.href} target="_blank" rel="noreferrer" className="flex gap-3 px-4 py-2.5 border-b last:border-0 border-gray-100 hover:bg-blue-50">{inner}</a>
                            : <Link key={r.title} to={r.to} className="flex gap-3 px-4 py-2.5 border-b last:border-0 border-gray-100 hover:bg-blue-50">{inner}</Link>;
                    })}
                </div>
            )}
        </div>
    );
};

/* ===================== Khối: Tin tức ===================== */

const NewsBlock = ({ base }) => {
    const [src, setSrc] = useState('all');
    const f = NEWS_SOURCES.find((x) => x.key === src);
    const list = NEWS_SORTED.filter(f.test).slice(0, 5);
    const [first, ...rest] = list;
    return (
        <section id="tin-tuc" className="mt-7 scroll-mt-4">
            <Head title="Tin tức chuyển đổi số" all={{ to: `${base}/tin-tuc`, label: 'Xem tất cả' }}
                chips={NEWS_SOURCES.map((s) => <Chip key={s.key} on={src === s.key} onClick={() => setSrc(s.key)}>{s.label}</Chip>)} />
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4">
                {first && (
                    <Card className="overflow-hidden flex flex-col">
                        <Link to={`${base}/tin-tuc/${first.key}`}><Thumb src={first.image} className="aspect-[16/8]" /></Link>
                        <div className="p-4">
                            <span className="text-[11.5px] font-bold uppercase text-blue-700">{first.site}</span>
                            <h3 className="text-[20px] leading-snug font-bold my-1.5"><Link to={`${base}/tin-tuc/${first.key}`} className="hover:text-blue-600">{first.title}</Link></h3>
                            {first.sapo && <p className="text-gray-600 text-[15px] leading-relaxed line-clamp-3">{first.sapo}</p>}
                            <div className="mt-2.5"><Meta><span>{first.date}{first.time ? ` · ${first.time}` : ''}</span><span>·</span><span className="font-semibold text-gray-700">Nguồn: {first.site}</span></Meta></div>
                        </div>
                    </Card>
                )}
                <Card className="flex flex-col">
                    {rest.map((n) => (
                        <article key={n.key} className="flex gap-3 px-3.5 py-3 border-b last:border-0 border-gray-200">
                            <Link to={`${base}/tin-tuc/${n.key}`} className="shrink-0"><Thumb src={n.image} className="w-[116px] aspect-[4/3] rounded-lg" /></Link>
                            <div className="min-w-0">
                                <span className="text-[11.5px] font-bold uppercase text-blue-700">{n.site}</span>
                                <h4 className="text-[15px] leading-snug font-semibold mb-1"><Link to={`${base}/tin-tuc/${n.key}`} className="hover:text-blue-600 line-clamp-2">{n.title}</Link></h4>
                                <Meta><span>{n.date}</span></Meta>
                            </div>
                        </article>
                    ))}
                    {list.length === 0 && <p className="p-4 text-gray-500">Chưa có tin.</p>}
                </Card>
            </div>
        </section>
    );
};

/* ===================== Khối: Chỉ đạo, điều hành ===================== */

const DIRECTIVES = DOCUMENTS.filter((d) => d.group === 'chi-dao').sort((a, b) => toTime(b.issued) - toTime(a.issued));

const DocRow = ({ d, base, extra }) => (
    <div className="grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] gap-3 px-4 py-3.5 border-b last:border-0 border-gray-200 items-start">
        <span className="w-[38px] h-[46px] rounded-md bg-red-50 text-red-700 border border-red-200 text-[10.5px] font-extrabold grid place-items-center">PDF</span>
        <div className="min-w-0">
            <span className="font-bold text-[14px]" style={{ color: NAV }}>Số {d.number}</span> <span className="text-[11.5px] rounded-md px-1.5 py-px bg-indigo-50 text-indigo-700 font-semibold">{d.type}</span>
            <p className="text-[14.5px] my-0.5"><Link to={`${base}/van-ban/${d.key}`} className="hover:text-blue-600">{d.title}</Link></p>
            <Meta><span>Ban hành {d.issued}</span><span>·</span><span>{d.agency}</span>{extra}</Meta>
        </div>
        {d.files?.[0] && (
            <a href={d.files[0].url} target="_blank" rel="noreferrer" className="col-start-2 sm:col-start-auto justify-self-start inline-flex items-center gap-1.5 border border-gray-200 bg-white rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap hover:border-blue-600 hover:bg-blue-50" style={{ color: LINK }}>
                <Download size={13} /> Tải văn bản
            </a>
        )}
    </div>
);

const Progress = ({ compact }) => {
    const T = DEMO_TASKS;
    const seg = [['#10b981', T.done, compact ? 'Hoàn thành' : 'Hoàn thành'], ['#3b82f6', T.run, compact ? 'Đang làm' : 'Đang thực hiện'], ['#ef4444', T.late, 'Quá hạn'], ['#9ca3af', T.wait, compact ? 'Chưa làm' : 'Chưa thực hiện']];
    return (
        <div>
            <div className="flex h-3 rounded-full overflow-hidden bg-gray-200 my-2.5" role="img" aria-label={seg.map((s) => `${s[2]} ${s[1]}`).join(', ')}>
                {seg.map(([c, v]) => <i key={c} className="block h-full" style={{ width: `${(v / T.total) * 100}%`, background: c }} />)}
            </div>
            <div className="flex flex-wrap gap-3.5 text-[12.5px] text-gray-700">
                {seg.map(([c, v, l]) => <span key={l} className="inline-flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />{l} {v}</span>)}
            </div>
        </div>
    );
};
const TaskRow = ({ x }) => (
    <div className="grid grid-cols-[1fr_auto] gap-x-2.5 gap-y-1 px-4 py-2.5 border-t border-gray-200 text-[14px]">
        <span>{x.t}</span><span className={`self-start text-[11.5px] font-bold rounded-full px-2 py-0.5 whitespace-nowrap ${ST[x.st].cls}`}>{ST[x.st].label}</span>
        <small className="col-span-2 text-[12.5px] text-gray-500">Chủ trì: {x.unit} · Hạn {x.due}</small>
    </div>
);

const DirectiveBlock = ({ base }) => (
    <section id="chi-dao" className="mt-7 scroll-mt-4">
        <Head title="Chỉ đạo, điều hành" all={{ to: `${base}/chi-dao-dieu-hanh`, label: 'Xem tất cả' }} />
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4">
            <Card>{DIRECTIVES.map((d) => <DocRow key={d.key} d={d} base={base} />)}</Card>
            <Card>
                <div className="p-4">
                    <div className="flex justify-between items-baseline gap-2 flex-wrap"><b style={{ color: NAV }}>Tiến độ nhiệm vụ theo Kế hoạch năm 2026</b><span className="flex items-center gap-2"><Demo /><span className="text-[12.5px] text-gray-500">{DEMO_TASKS.total} nhiệm vụ</span></span></div>
                    <Progress />
                </div>
                {DEMO_TASKS.items.slice(0, 3).map((x) => <TaskRow key={x.t} x={x} />)}
                <div className="px-4 py-2.5 border-t border-gray-200 text-[12.5px] text-gray-500">Chỉ hiển thị nhiệm vụ được công khai</div>
            </Card>
        </div>
    </section>
);

/* ===================== Khối: Video và tài liệu đào tạo ===================== */

const Player = ({ big, onPlay }) => (
    <div className="relative aspect-video bg-gradient-to-br from-[#0b2264] via-[#1e3a8a] to-[#2563eb] grid place-items-center text-white">
        <button type="button" onClick={onPlay} aria-label="Phát video" className="w-[68px] h-[68px] rounded-full bg-[#ffc219] text-[#051440] grid place-items-center"><Play size={28} fill="currentColor" className="ml-1" /></button>
        {big && <div className="absolute bottom-[52px] bg-black/70 px-2.5 py-1 rounded text-[14px]">Phụ đề: Chọn mục “Dự thảo VBQPPL” trên thanh menu.</div>}
        <div className="absolute inset-x-0 bottom-0 px-3.5 py-2.5 bg-gradient-to-t from-black/65 to-transparent flex items-center gap-2.5 text-[12px]">
            <b>06:12 / 16:40</b><div className="flex-1 h-1 bg-white/30 rounded relative"><i className="absolute inset-y-0 left-0 w-[38%] bg-[#ffc219] rounded" /></div>
            {['CC', '1x', '720p'].map((x) => <span key={x} className="border border-white/50 rounded px-1">{x}</span>)}
        </div>
    </div>
);
const LessonRow = ({ l, cur, done, small }) => (
    <div className={`flex gap-3 px-3.5 py-2.5 border-b last:border-0 border-gray-200 items-center ${cur ? 'bg-blue-50' : ''}`}>
        <span className="w-[18px] text-center text-[12.5px] text-gray-500 shrink-0">{done ? <Check size={14} className="inline text-emerald-600" /> : cur ? <Play size={12} className="inline" fill="currentColor" /> : l.n}</span>
        <div className={`relative shrink-0 ${small ? 'w-[104px]' : 'w-[132px]'} aspect-video rounded-lg bg-gradient-to-br from-[#1e3a8a] to-[#2563eb]`}>
            {l.lock && <span className="absolute left-1.5 top-1.5 bg-white text-[10.5px] font-bold rounded px-1.5 inline-flex items-center gap-1" style={{ color: NAV }}><Lock size={9} /> Cán bộ</span>}
            <span className="absolute right-1.5 bottom-1.5 bg-black/75 text-white text-[11px] font-semibold rounded px-1">{l.d}</span>
        </div>
        <div className="min-w-0"><h4 className="text-[14.5px] font-semibold leading-snug">Bài {l.n}. {l.t}</h4><div className="text-[12.5px] text-gray-500">{cur ? 'Đang xem · 37%' : l.lock ? 'Đăng nhập tài khoản cán bộ để xem' : l.who}</div></div>
    </div>
);

const VideoBlock = ({ base }) => {
    const [flt, setFlt] = useState(0);
    return (
        <section id="video" className="mt-7 scroll-mt-4">
            <Head title="Video và tài liệu đào tạo" tag={<Demo />} all={{ to: `${base}/video`, label: 'Thư viện video' }}
                chips={VIDEO_FILTERS.map((f, i) => <Chip key={f} on={flt === i} onClick={() => setFlt(i)}>{f}</Chip>)} />
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4">
                <Card className="overflow-hidden">
                    <Link to={`${base}/video`}><Player /></Link>
                    <div className="px-4 py-3.5">
                        <span className="text-[11.5px] font-bold uppercase text-blue-700">Khóa học · Bài 2/6</span>
                        <h3 className="text-[18px] font-bold my-1"><Link to={`${base}/video`} className="hover:text-blue-600">Tra cứu văn bản và góp ý dự thảo trên Cổng Pháp luật quốc gia</Link></h3>
                        <Meta><span>16 phút 40 giây</span><span>·</span><span>Có phụ đề</span><span>·</span><span>Tài liệu kèm: 2</span></Meta>
                    </div>
                </Card>
                <Card>
                    <div className="px-3.5 py-3 border-b border-gray-200 flex justify-between items-center gap-2.5">
                        <div><b className="text-[14.5px]">{DEMO_COURSE.title}</b><div className="text-[12.5px] text-gray-500">6 bài · 1 giờ 25 phút · đã xem 2/6</div></div>
                        <Link to={`${base}/video`} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold hover:border-blue-600 hover:bg-blue-50" style={{ color: LINK }}>Học tiếp</Link>
                    </div>
                    {DEMO_COURSE.lessons.slice(0, 4).map((l) => <LessonRow key={l.n} l={l} done={l.n === 1} cur={l.n === 2} />)}
                </Card>
            </div>
        </section>
    );
};

/* ===================== Khối: Kinh nghiệm ===================== */

const topicNews = (key, n) => { const t = getTopic(key); return t ? NEWS_SORTED.filter((x) => t.keys.includes(x.key)).slice(0, n) : []; };
const NewsCard = ({ n, base, cat }) => (
    <Card className="overflow-hidden">
        <Link to={`${base}/tin-tuc/${n.key}`}><Thumb src={n.image} className="aspect-video" /></Link>
        <div className="px-3.5 py-3">
            {cat && <span className="text-[11.5px] font-bold uppercase text-blue-700">{cat}</span>}
            <h4 className="text-[15px] leading-snug font-semibold mb-1.5"><Link to={`${base}/tin-tuc/${n.key}`} className="hover:text-blue-600 line-clamp-3">{n.title}</Link></h4>
            <Meta><span>{n.date}</span><span>·</span><span className="font-semibold text-gray-700">{n.site}</span></Meta>
        </div>
    </Card>
);
const ExperienceBlock = ({ base }) => (
    <section id="kinh-nghiem" className="mt-7 scroll-mt-4">
        <Head title="Kinh nghiệm chuyển đổi số" all={{ to: `${base}/chuyen-muc/kinh-nghiem-chuyen-doi-so`, label: 'Xem tất cả' }} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{topicNews('kinh-nghiem-chuyen-doi-so', 3).map((n) => <NewsCard key={n.key} n={n} base={base} cat="Kinh nghiệm" />)}</div>
    </section>
);

/* ===================== Khối: Hệ thống, dịch vụ ===================== */

const SYS_KEYS = ['he-thong-giai-quyet-thu-tuc-hanh-chinh', 'co-so-du-lieu-ho-tich-dien-tu', 'du-lieu-thi-hanh-an-dan-su', 'dang-ky-giao-dich-bao-dam-truc-tuyen', 'co-so-du-lieu-quoc-gia-ve-phap-luat', 'cong-du-lieu-mo'];
const firstUnit = (u) => (Array.isArray(u) ? u[0] : u) || 'Bộ Tư pháp';
const SystemsBlock = ({ base }) => {
    const sys = SYS_KEYS.map((k) => SOFTWARE.find((s) => s.slug === k)).filter(Boolean);
    const svcs = DIGITAL_SERVICES.filter((s) => s.status === 'live').slice(0, 6);
    return (
        <section id="he-thong" className="mt-7 scroll-mt-4">
            <Head title="Hệ thống tiêu biểu và dịch vụ pháp lý số" all={{ to: `${base}/he-thong`, label: `Xem đủ ${SOFTWARE.length} hệ thống` }} />
            <div className="grid grid-cols-1 lg:grid-cols-[2.1fr_1fr] gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sys.map((s) => (
                        <Card key={s.slug} className="p-3.5 flex flex-col gap-1.5">
                            <span className="w-[38px] h-[38px] rounded-[10px] bg-blue-50 p-1"><img src={unitLogo(firstUnit(s.unit))} alt="" className="w-full h-full object-contain" /></span>
                            <Link to={`${base}/${s.slug}`} className="text-[15px] font-bold leading-snug hover:text-blue-600">{s.name}</Link>
                            <p className="text-[13px] text-gray-500 flex-1 line-clamp-3">{s.summary}</p>
                            <div className="flex justify-between items-center text-[12.5px] mt-1">
                                <span className="inline-flex items-center gap-1.5 text-emerald-700"><i className="w-2 h-2 rounded-full bg-emerald-500" />{s.status}</span>
                                {s.url
                                    ? (s.url.startsWith('/') ? <Link to={s.url} className="font-semibold" style={{ color: LINK }}>Truy cập ↗</Link> : <a href={s.url} target="_blank" rel="noreferrer" className="font-semibold" style={{ color: LINK }}>Truy cập ↗</a>)
                                    : <Link to={`${base}/${s.slug}`} className="font-semibold" style={{ color: LINK }}>Thông tin ›</Link>}
                            </div>
                        </Card>
                    ))}
                </div>
                <Card>
                    {svcs.map((s) => {
                        const inner = <><div className="min-w-0">{s.name}<small className="block font-normal text-gray-500 text-[12.5px] line-clamp-1">{s.provider}</small></div><ChevronRight size={18} className="ml-auto shrink-0 text-gray-400" /></>;
                        const cls = 'flex gap-2.5 items-center px-3.5 py-3 border-b last:border-0 border-gray-200 text-[14.5px] font-semibold hover:bg-blue-50 hover:text-blue-600';
                        return s.url?.startsWith('http') ? <a key={s.key} href={s.url} target="_blank" rel="noreferrer" className={cls}>{inner}</a> : <Link key={s.key} to={s.url || `${base}/dich-vu-so`} className={cls}>{inner}</Link>;
                    })}
                    <Link to={`${base}/dich-vu-so`} className="block px-3.5 py-2.5 text-[13px] font-semibold border-t border-gray-200" style={{ color: LINK }}>Tất cả dịch vụ pháp lý số ›</Link>
                </Card>
            </div>
        </section>
    );
};

/* ===================== Khối: Văn bản pháp luật ===================== */

const LAWS = DOCUMENTS.filter((d) => d.group === 'qppl').sort((a, b) => toTime(b.issued) - toTime(a.issued));
const lawStatus = (d) => (!d.effective ? null : toTime(d.effective) <= TODAY ? ['Đã có hiệu lực', 'bg-emerald-50 text-emerald-700'] : ['Chưa có hiệu lực', 'bg-amber-50 text-amber-700']);
const DocsBlock = ({ base }) => (
    <section id="van-ban" className="mt-7 scroll-mt-4">
        <Head title="Văn bản pháp luật về chuyển đổi số" all={{ to: `${base}/van-ban`, label: 'Xem tất cả' }} />
        <Card>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[14px]">
                    <thead><tr className="bg-[#eef2f9] text-left text-[12.5px] uppercase tracking-[0.03em]" style={{ color: NAV }}>{['Số, ký hiệu', 'Trích yếu', 'Ban hành', 'Hiệu lực', 'Tình trạng'].map((h) => <th key={h} className="px-3.5 py-2.5">{h}</th>)}</tr></thead>
                    <tbody>
                        {LAWS.map((d) => {
                            const st = lawStatus(d);
                            return (
                                <tr key={d.key} className="hover:bg-[#fafcff]">
                                    <td className="px-3.5 py-3 border-t border-gray-200 font-bold whitespace-nowrap align-top" style={{ color: NAV }}>{d.number}</td>
                                    <td className="px-3.5 py-3 border-t border-gray-200 align-top"><Link to={`${base}/van-ban/${d.key}`} className="hover:text-blue-600">{d.title.toLowerCase().startsWith(d.type.toLowerCase()) ? d.title : `${d.type} ${d.title.charAt(0).toLowerCase()}${d.title.slice(1)}`}</Link></td>
                                    <td className="px-3.5 py-3 border-t border-gray-200 align-top whitespace-nowrap">{d.issued}</td>
                                    <td className="px-3.5 py-3 border-t border-gray-200 align-top whitespace-nowrap">{d.effective || '—'}</td>
                                    <td className="px-3.5 py-3 border-t border-gray-200 align-top">{st && <span className={`text-[11.5px] font-bold rounded-full px-2 py-0.5 whitespace-nowrap ${st[1]}`}>{st[0]}</span>}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <div className="px-3.5 py-2.5 border-t border-gray-200 text-[12.5px] text-gray-500">Nguồn toàn văn: Công báo điện tử Chính phủ · Tình trạng xác định theo ngày có hiệu lực ghi trên văn bản</div>
        </Card>
    </section>
);

/* ===================== Khối: Chuyên mục khác ===================== */

const OTHER_TOPICS = ['hoc-tap-so', 'nghien-cuu-chuyen-doi-so', 'an-toan-an-ninh-thong-tin', 'chinh-sach-ho-tro-doanh-nghiep-so'];
const SHORT = { 'hoc-tap-so': 'Học tập số', 'nghien-cuu-chuyen-doi-so': 'Nghiên cứu', 'an-toan-an-ninh-thong-tin': 'An toàn, an ninh thông tin', 'chinh-sach-ho-tro-doanh-nghiep-so': 'Hỗ trợ doanh nghiệp số' };
const OtherTopicsBlock = ({ base }) => {
    const [t, setT] = useState(OTHER_TOPICS[0]);
    return (
        <section id="khac" className="mt-7 scroll-mt-4">
            <Head title="Chuyên mục khác" all={{ to: `${base}/chuyen-muc/${t}`, label: 'Xem chuyên mục' }}
                chips={OTHER_TOPICS.map((k) => <Chip key={k} on={t === k} onClick={() => setT(k)}>{SHORT[k]}</Chip>)} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">{topicNews(t, 4).map((n) => <NewsCard key={n.key} n={n} base={base} />)}</div>
        </section>
    );
};

/* ===================== Khối: Đóng góp sáng kiến ===================== */

const IdeaBlock = () => {
    const [form, setForm] = useState(false);
    return (
        <section id="sang-kien" className="mt-7 scroll-mt-4">
            <Head title="Đóng góp sáng kiến" />
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4">
                <Card className="p-[22px] bg-gradient-to-r from-blue-50 to-white">
                    <h3 className="text-[19px] font-bold mb-1.5" style={{ color: NAV }}>Bạn có sáng kiến chuyển đổi số trong xây dựng và thi hành pháp luật?</h3>
                    <p className="text-gray-600 max-w-[60ch]">Đăng nhập VNeID để gửi sáng kiến. Mỗi sáng kiến được cấp mã tiếp nhận để theo dõi trạng thái xử lý.</p>
                    <div className="flex gap-2.5 mt-3.5 flex-wrap">
                        <button type="button" onClick={() => setForm((v) => !v)} className="rounded-[10px] px-[18px] py-2.5 font-bold text-white bg-[#2563eb] hover:bg-[#1d4ed8]">{form ? 'Đóng phiếu sáng kiến' : 'Gửi sáng kiến'}</button>
                    </div>
                    <p className="text-[12px] text-gray-500 mt-1.5">Tệp đính kèm PDF, DOCX tối đa 10 MB. Thông tin cá nhân chỉ dùng để phản hồi sáng kiến.</p>
                </Card>
                <Card className="p-5">
                    <div className="flex items-center justify-between gap-2"><b style={{ color: NAV }}>Tra cứu trạng thái sáng kiến</b><Demo /></div>
                    <div className="flex gap-2 mt-2.5"><input aria-label="Mã tiếp nhận" defaultValue="SK-2026-000128" className="flex-1 min-w-0 border border-slate-300 rounded-[10px] px-3 py-2.5" /><button type="button" className="rounded-[10px] px-4 font-bold text-white bg-[#2563eb]">Tra cứu</button></div>
                    <ol className="flex mt-4 text-[12.5px] p-0 list-none">
                        {[['Đã tiếp nhận', 'done'], ['Đang xem xét', 'cur'], ['Đã phản hồi', ''], ['Được ghi nhận', '']].map(([l, s], i) => (
                            <li key={l} className={`flex-1 text-center relative ${s === 'done' ? 'text-emerald-700 font-semibold' : s === 'cur' ? 'text-blue-700 font-bold' : 'text-gray-500'}`}>
                                {i > 0 && <span className={`absolute top-[6px] left-[-50%] right-[50%] h-[3px] ${s ? 'bg-emerald-500' : 'bg-slate-300'}`} />}
                                <span className={`relative z-[1] block w-3.5 h-3.5 rounded-full mx-auto mb-1.5 border-[3px] ${s === 'done' ? 'border-emerald-500 bg-emerald-500' : s === 'cur' ? 'border-blue-600 bg-white' : 'border-slate-300 bg-white'}`} />
                                {l}
                            </li>
                        ))}
                    </ol>
                    <p className="text-[12px] text-gray-500 mt-1.5">Trạng thái khác có thể gặp: Cần bổ sung, Không tiếp nhận (kèm lý do).</p>
                </Card>
            </div>
            {form && <div className="mt-2"><InitiativeBlock /></div>}
        </section>
    );
};

/* ===================== Khối: Chuyên trang liên quan ===================== */

const RelatedBlock = () => (
    <section className="mt-7">
        <Head title="Chuyên trang liên quan" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RELATED_SITES.map((s) => (
                <SiteLink key={s.key} site={s} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-3 items-center font-bold hover:border-blue-600" style={{ color: NAV }}>
                    <span className="w-[42px] h-[42px] rounded-[10px] bg-blue-50 p-1 shrink-0"><img src={s.logo} alt="" className="w-full h-full object-contain" /></span>{s.title}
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
            <div id="top" className="rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-8 items-center text-white" style={{ background: 'radial-gradient(60% 80% at 15% 30%,rgba(59,130,246,.45),transparent 70%),linear-gradient(120deg,#0b2264,#1e3a8a 70%,#1d4ed8)' }}>
                <div className="min-w-0">
                    <div className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#ffc219]">Chuyên trang</div>
                    <h1 className="text-[27px] lg:text-[34px] leading-tight font-extrabold mt-2 mb-3 [text-wrap:balance]">Chuyển đổi số trong xây dựng và thi hành pháp luật</h1>
                    <p className="text-[#d2def3] max-w-[56ch]">Tin tức, chỉ đạo điều hành, kinh nghiệm, video đào tạo và các dịch vụ pháp lý số của Bộ, ngành Tư pháp.</p>
                </div>
                <div className="min-w-0">
                    <SiteSearch base={base} />
                    <div className="flex gap-2.5 mt-3.5 flex-wrap text-[13.5px]">
                        <Link to={`${base}/gioi-thieu`} className="border border-white/35 rounded-full px-3.5 py-1.5 bg-white/[0.06] hover:bg-white/[0.16]">Giới thiệu chuyên trang</Link>
                        <a href="#he-thong" className="border border-white/35 rounded-full px-3.5 py-1.5 bg-white/[0.06] hover:bg-white/[0.16]">{SOFTWARE.length} hệ thống số</a>
                        <a href="#sang-kien" className="border border-white/35 rounded-full px-3.5 py-1.5 bg-white/[0.06] hover:bg-white/[0.16]">Gửi sáng kiến</a>
                    </div>
                </div>
            </div>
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
    const sel = 'border border-slate-300 rounded-lg px-2.5 py-1.5 text-[14px] bg-white';
    return (
        <Shell base={base} crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyên trang' }, { label: 'Chuyển đổi số', to: base }, { label: 'Chỉ đạo, điều hành' }]}>
            <div className="flex gap-4 items-end flex-wrap mb-3.5">
                <h1 className="text-[26px] font-extrabold" style={{ color: NAV }}>Chỉ đạo, điều hành</h1>
                <div className="flex gap-1.5 overflow-x-auto max-w-full [scrollbar-width:none]">{CDDH_TABS.map((t, i) => <Chip key={t} on={tab === i} onClick={() => setTab(i)}>{t}</Chip>)}</div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[2.1fr_1fr] gap-4 items-start">
                <Card>
                    {tab === 0 && (
                        <>
                            <div className="flex gap-2.5 flex-wrap px-3.5 py-3 border-b border-gray-200 items-center">
                                <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm theo số, ký hiệu, trích yếu" aria-label="Tìm văn bản" className={`${sel} flex-1 min-w-[180px]`} />
                                <select aria-label="Năm" value={year} onChange={(e) => setYear(e.target.value)} className={sel}><option value="all">Tất cả năm</option>{years.map((y) => <option key={y} value={y}>Năm {y}</option>)}</select>
                                <select aria-label="Loại văn bản" value={type} onChange={(e) => setType(e.target.value)} className={sel}><option value="all">Tất cả loại</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
                                <select aria-label="Cơ quan ban hành" value={agency} onChange={(e) => setAgency(e.target.value)} className={sel}><option value="all">Tất cả cơ quan</option>{agencies.map((a) => <option key={a}>{a}</option>)}</select>
                                <span className="text-[12.5px] text-gray-500">{docs.length} văn bản</span>
                            </div>
                            {docs.map((d) => <DocRow key={d.key} d={d} base={base} />)}
                            {docs.length === 0 && <p className="p-5 text-gray-500">Không tìm thấy văn bản phù hợp.</p>}
                        </>
                    )}
                    {tab === 1 && <p className="p-5 text-gray-500">Chưa có kết luận, thông báo họp được công khai trên chuyên trang.</p>}
                    {tab === 2 && leaderNews.map((n) => (
                        <div key={n.key} className="grid grid-cols-[auto_1fr] gap-3 px-4 py-3.5 border-b last:border-0 border-gray-200">
                            <span className="w-[38px] h-[46px] rounded-md bg-blue-50 text-blue-700 border border-blue-200 text-[10.5px] font-extrabold grid place-items-center">TIN</span>
                            <div><p className="text-[14.5px]"><Link to={`${base}/tin-tuc/${n.key}`} className="hover:text-blue-600">{n.title}</Link></p><Meta><span>{n.date}</span><span>·</span><span>{n.site}</span></Meta></div>
                        </div>
                    ))}
                    {tab === 3 && (
                        <div>
                            <div className="p-4"><div className="flex justify-between items-center gap-2"><b style={{ color: NAV }}>Nhiệm vụ theo Kế hoạch năm 2026</b><Demo /></div><Progress /></div>
                            {DEMO_TASKS.items.map((x) => <TaskRow key={x.t} x={x} />)}
                        </div>
                    )}
                </Card>
                <Card>
                    <h3 className="text-[15px] font-bold px-3.5 py-3 border-b border-gray-200 flex items-center justify-between gap-2" style={{ color: NAV }}>Nhiệm vụ theo Kế hoạch năm 2026 <Demo /></h3>
                    <div className="px-4 pb-2"><Progress compact /></div>
                    {DEMO_TASKS.items.filter((x) => x.st !== 'ok').map((x) => <TaskRow key={x.t} x={x} />)}
                </Card>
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
            <div className="mb-3"><Demo /></div>
            <div className="grid grid-cols-1 lg:grid-cols-[2.1fr_1fr] gap-4 items-start">
                <Card className="overflow-hidden">
                    <Player big />
                    <div className="px-4 py-3.5">
                        <span className="text-[11.5px] font-bold uppercase text-blue-700">{DEMO_COURSE.title} · Bài 2/6</span>
                        <h3 className="text-[22px] font-bold my-1">Tra cứu văn bản và góp ý dự thảo trên Cổng Pháp luật quốc gia</h3>
                        <Meta><span>Đối tượng: người dân, doanh nghiệp</span><span>·</span><span>Cấp độ: cơ bản</span><span>·</span><span>Có phụ đề</span></Meta>
                        <p className="mt-2.5 text-gray-600">Hướng dẫn tìm văn bản theo số ký hiệu, lọc theo tình trạng hiệu lực và gửi góp ý cho dự thảo đang lấy ý kiến.</p>
                        <div className="flex gap-2 flex-wrap mt-3">
                            {['Tải slide (PDF)', 'Tài liệu hướng dẫn (DOCX)', 'Bản ghi lời nói', 'Chia sẻ', 'Lưu'].map((x) => <button key={x} type="button" className="inline-flex items-center gap-1.5 border border-gray-200 bg-white rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold hover:border-blue-600 hover:bg-blue-50" style={{ color: LINK }}><FileText size={13} /> {x}</button>)}
                        </div>
                    </div>
                </Card>
                <Card>
                    <h3 className="text-[15px] font-bold px-3.5 py-3 border-b border-gray-200" style={{ color: NAV }}>Khóa học · 6 bài · đã xem 2/6</h3>
                    <div className="px-3.5 py-2.5"><div className="h-3 rounded-full bg-gray-200 overflow-hidden"><i className="block h-full w-1/3 bg-emerald-500" /></div></div>
                    {DEMO_COURSE.lessons.map((l) => <LessonRow key={l.n} l={l} small done={l.n === 1} cur={l.n === 2} />)}
                </Card>
            </div>
        </Shell>
    );
}
