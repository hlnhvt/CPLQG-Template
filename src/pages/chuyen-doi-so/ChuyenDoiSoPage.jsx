import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronRight, Info, LayoutGrid, Search } from 'lucide-react';
import { CATEGORIES, OVERVIEW, SOFTWARE } from '../../data/chuyenDoiSoData';
import { useCdsBase,
    C, CdsTheme, ChuyenDoiSoStyles, CountUpText, FONT, Pagination, ParticleNetwork, Reveal, SoftwareCard, themeVars, titleGradient, useCds, useSectionFont,
} from './ChuyenDoiSoShared';
import { FeaturedNews, TopicNewsBlocks, TopicWideBlock } from './ChuyenDoiSoNews';
import { DocumentsBlock } from './ChuyenDoiSoDocs';
import { FeaturedSystems } from './ChuyenDoiSoFeatured';
import SideNav from './ChuyenDoiSoSideNav';
import { ServicesBlock } from './ChuyenDoiSoServices';
import { InitiativeBlock } from './ChuyenDoiSoInitiative';
import { RelatedSitesBlock } from './ChuyenDoiSoRelated';
import { GuideResourcesBlock } from './ChuyenDoiSoGuide';

// Khối danh sách hệ thống trên trang chính đang ẩn (danh sách đầy đủ ở trang /he-thong)
const SHOW_SYSTEM_LIST = false;
import { DrumBackdrop, VietnamHero } from './ChuyenDoiSoHero';

const TABS = [{ key: 'all', label: 'Tất cả', icon: LayoutGrid }, ...CATEGORIES];
const PAGE_SIZES = [6, 9, 12, 18];

// Hoạt động chuyển đổi số tiêu biểu trong xây dựng và thi hành pháp luật (theo nội dung các hệ thống)

/* Thanh tab: viên nền vàng trượt theo nhóm đang chọn */
const TabBar = ({ value, onChange, counts }) => {
    const box = useRef(null);
    const btns = useRef({});
    const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

    useLayoutEffect(() => {
        const update = () => {
            const b = btns.current[value];
            if (b) setPill({ left: b.offsetLeft, width: b.offsetWidth, ready: true });
        };
        update();
        const ro = new ResizeObserver(update);
        if (box.current) ro.observe(box.current);
        return () => ro.disconnect();
    }, [value]);

    return (
        <div className="rounded-2xl border border-white/[0.08] p-1.5 mb-6 overflow-x-auto" style={{ background: 'var(--cds-tab-bg)' }}>
            <div ref={box} role="tablist" className="relative flex gap-1 w-max min-w-full">
                <span
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 rounded-xl ${pill.ready ? 'transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]' : ''}`}
                    style={{
                        left: pill.left,
                        width: pill.width,
                        background: 'linear-gradient(135deg, #ffd85a 0%, #ffc219 45%, #f59e0b 100%)',
                        boxShadow: '0 8px 24px -6px rgba(255,194,25,0.55), inset 0 1px 0 rgba(255,255,255,0.6)',
                    }}
                />
                {TABS.map((t) => {
                    const on = value === t.key;
                    return (
                        <button
                            key={t.key}
                            ref={(el) => { btns.current[t.key] = el; }}
                            type="button"
                            role="tab"
                            aria-selected={on}
                            onClick={() => onChange(t.key)}
                            className={`relative z-10 flex items-center gap-2 px-4 md:px-5 py-2.5 rounded-xl text-[14.5px] md:text-[15px] whitespace-nowrap transition-colors duration-300 ${on ? 'font-semibold' : 'text-white/90 hover:text-white hover:bg-white/[0.06]'}`}
                            style={on ? { color: '#051440' } : undefined}
                        >
                            {t.label}
                            <span
                                className="text-[11.5px] font-bold min-w-[22px] h-[20px] px-1.5 rounded-full flex items-center justify-center transition-colors duration-300"
                                style={on ? { background: 'rgba(5,20,64,0.16)', color: '#051440' } : { background: 'var(--cds-badge-bg)', color: 'var(--cds-badge-fg)' }}
                            >
                                {counts[t.key]}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

/* Nút cố định giữa đáy màn hình: xuống danh sách ↔ lên đầu trang */
/* Nút vào trang "Giới thiệu chuyên trang" (gọn: biểu tượng + nhãn + mũi tên) */
const CycleLink = ({ to }) => (
    <Link
        to={to}
        className="cds-cycle-link group relative mt-[clamp(18px,3vh,28px)] inline-flex items-center gap-2.5 rounded-full border pl-1.5 pr-4 py-1.5 overflow-hidden cds-in"
        style={{ animationDelay: '180ms', borderColor: 'rgba(255,214,107,0.5)', background: 'rgba(255,194,25,0.1)' }}
    >
        <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #ffd85a, #ffc219 50%, #f59e0b)' }}>
            <Info size={16} strokeWidth={2.4} className="text-[#051440]" />
        </span>
        <span className="text-[15px] font-semibold text-white">Giới thiệu chuyên trang</span>
        <ArrowRight size={16} className="text-[#ffd66b] transition-transform group-hover:translate-x-0.5" />
    </Link>
);

/* Bản đồ và vòng quỹ đạo: màn rộng giữ nguyên; màn hẹp thu nhỏ theo bề rộng khung (chỉ dựng một bản) */
const useMinWidth = (px) => {
    const query = `(min-width: ${px}px)`;
    const [ok, setOk] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
    useEffect(() => {
        const mq = window.matchMedia(query);
        const on = () => setOk(mq.matches);
        on(); mq.addEventListener('change', on);
        return () => mq.removeEventListener('change', on);
    }, [query]);
    return ok;
};
const HERO_W = 540; // bề rộng phủ cả các nhãn hệ thống trên vòng quỹ đạo
const HERO_H = 470;
const HeroVisual = ({ visual }) => {
    const wide = useMinWidth(1024);
    const box = useRef(null);
    const [scale, setScale] = useState(0.66);
    useLayoutEffect(() => {
        if (wide || !box.current) return undefined;
        const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / HERO_W)));
        ro.observe(box.current);
        return () => ro.disconnect();
    }, [wide]);
    if (wide) return <VietnamHero visual={visual} />;
    return (
        <div ref={box} className="relative w-full mt-2" style={{ height: HERO_H * scale }}>
            <div className="absolute left-1/2 top-0" style={{ transform: `translateX(-50%) scale(${scale})`, transformOrigin: 'top center' }}>
                <VietnamHero visual={visual} />
            </div>
        </div>
    );
};

const ScrollNavButton = () => {
    const [down, setDown] = useState(true);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const onScroll = () => {
            const el = document.getElementById('he-thong-tieu-bieu');
            if (!el) return;
            setDown(el.getBoundingClientRect().top > window.innerHeight * 0.4);
        };
        onScroll();
        const t = setTimeout(() => setReady(true), 900);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
    }, []);
    const go = () => {
        const behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        if (down) document.getElementById('he-thong-tieu-bieu')?.scrollIntoView({ behavior, block: 'start' });
        else window.scrollTo({ top: 0, behavior });
    };
    return (
        <button
            type="button"
            onClick={go}
            aria-label={down ? 'Di chuyển xuống khối hệ thống tiêu biểu' : 'Di chuyển lên đầu trang'}
            className={`cds-scroll-btn group fixed left-1/2 bottom-3 z-[90] hidden md:flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-md pl-4 pr-1 py-1 text-[12.5px] text-white/70 transition-all duration-500 hover:text-white hover:bg-white/[0.1] hover:border-white/30 ${ready ? 'opacity-80 hover:opacity-100' : 'opacity-0 translate-y-3 pointer-events-none'}`}
            style={{ translate: '-50% 0', fontFamily: FONT }}
        >
            <span className="relative h-[18px] overflow-hidden min-w-[132px] text-left">
                <span className={`absolute inset-0 transition-all duration-500 ${down ? 'translate-y-0 opacity-100' : '-translate-y-5 opacity-0'}`}>Hệ thống tiêu biểu</span>
                <span className={`absolute inset-0 transition-all duration-500 ${down ? 'translate-y-5 opacity-0' : 'translate-y-0 opacity-100'}`}>Về đầu trang</span>
            </span>
            <span className="w-6 h-6 rounded-full flex items-center justify-center bg-white/10 border border-white/15 text-white/85 group-hover:bg-white/20">
                <ChevronDown size={14} strokeWidth={2.2} className={`transition-transform duration-500 ${down ? 'cds-bob' : 'rotate-180'}`} />
            </span>
        </button>
    );
};

export default function ChuyenDoiSoPage({ mode = 'dark', hero = 'map' }) {
    const { base, noMetrics } = useCdsBase(mode);
    useSectionFont();
    const [tab, setTab] = useState('all');
    const [q, setQ] = useState('');
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(9);
    const heroRef = useRef(null);
    const [heroMin, setHeroMin] = useState('calc(100svh - 170px)');

    // Hero chiếm trọn màn hình đầu tiên (trừ header), tính lại khi đổi kích thước / thu phóng
    useLayoutEffect(() => {
        const update = () => {
            const el = heroRef.current;
            if (!el) return;
            const top = el.getBoundingClientRect().top + window.scrollY;
            setHeroMin(`max(560px, calc(100svh - ${Math.round(top)}px))`);
        };
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = 'Chuyển đổi số trong Xây dựng và Thi hành pháp luật - Cổng Pháp luật quốc gia';
        // Liên kết dạng /chuyen-doi-so#khoi: cuộn tới khối sau khi trang hiển thị
        const id = window.location.hash.slice(1);
        if (!id) return undefined;
        const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 500);
        return () => clearTimeout(t);
    }, []);

    const counts = useMemo(() => {
        const c = { all: SOFTWARE.length };
        CATEGORIES.forEach((cat) => { c[cat.key] = SOFTWARE.filter((s) => s.category === cat.key).length; });
        return c;
    }, []);

    const list = useMemo(() => {
        const kw = q.trim().toLowerCase();
        return SOFTWARE.filter((s) => (tab === 'all' || s.category === tab)
            && (!kw || `${s.name} ${s.summary} ${s.cover} ${s.short}`.toLowerCase().includes(kw)));
    }, [tab, q]);

    // Về trang 1 khi đổi nhóm, từ khóa hoặc số bản ghi mỗi trang
    useEffect(() => { setPage(1); }, [tab, q, pageSize]);
    const pages = Math.max(1, Math.ceil(list.length / pageSize));
    const current = Math.min(page, pages);
    const paged = list.slice((current - 1) * pageSize, current * pageSize);
    const goPage = (n) => {
        setPage(n);
        document.getElementById('danh-sach')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <CdsTheme.Provider value={{ mode, base, noMetrics }}>
        <div className={`cds-${mode} relative min-h-screen overflow-x-clip`} style={{ ...themeVars(mode), background: C.bg, fontFamily: FONT }}>
            <ChuyenDoiSoStyles decorTop="92vh" />
            <style>{`
                .cds-cycle-link { transition: border-color .3s, box-shadow .3s; }
                .cds-cycle-link:hover { border-color: rgba(255,214,107,0.75) !important; box-shadow: 0 12px 34px -14px rgba(255,194,25,0.55); }
                .cds-cycle-link::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,.14) 50%, transparent 65%); transform: translateX(-120%); }
                .cds-cycle-link:hover::after { transform: translateX(120%); transition: transform .9s ease; }
            `}</style>
            <ScrollNavButton />

            {/* ================= HERO (trống đồng phủ mờ toàn khối) ================= */}
            <section ref={heroRef} className="relative overflow-hidden flex" style={{ minHeight: heroMin }}>
                <div className="absolute inset-0" style={{ background: 'var(--cds-hero-glow)' }} />
                <DrumBackdrop />
                <div className="absolute inset-0 cds-grid-bg pointer-events-none" />
                <ParticleNetwork />
                <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none" style={{ background: `linear-gradient(180deg, transparent, ${C.bg})` }} />

                <div className="relative container mx-auto px-4 max-w-[1100px] w-full flex flex-col">
                    <nav className="flex items-center gap-1.5 text-[13px] pt-5" style={{ color: C.meta }}>
                        <Link to="/" className="hover:text-white transition-colors">Trang chủ</Link>
                        <ChevronRight size={14} className="opacity-60" />
                        <span className="text-white/90">Chuyển đổi số</span>
                    </nav>

                    <div className="flex-1 flex flex-col justify-center pt-8 pb-9">
                    <div className="grid grid-cols-1 lg:grid-cols-[464px_1fr] items-center gap-6">
                        <div className="max-w-[464px] w-full mx-auto lg:mx-0">
                            <h1 className="text-[36px] md:text-[46px] lg:text-[clamp(40px,6.2vh,54px)] font-semibold leading-[1.12] tracking-tight cds-in" style={{ textWrap: 'balance', animationDelay: '60ms' }}>
                                <span className="block" style={titleGradient}>Chuyển đổi số</span>
                                <span className="block" style={{ ...titleGradient, backgroundImage: 'var(--cds-title-2)' }}>
                                    trong Xây dựng và Thi hành pháp luật
                                </span>
                            </h1>
                            <p className="text-[17px] leading-[1.7] mt-[clamp(12px,2vh,20px)] sm:text-justify cds-in" style={{ color: C.text, animationDelay: '120ms', textWrap: 'pretty' }}>
                                Đẩy mạnh ứng dụng công nghệ số trong xây dựng và tổ chức thi hành pháp luật; các hệ thống thông tin, cơ sở dữ liệu của Ngành được triển khai đồng bộ, kết nối thông suốt từ Trung ương đến địa phương, phục vụ người dân, doanh nghiệp ngày càng tốt hơn.
                            </p>
                            <CycleLink to={`${base}/gioi-thieu`} />
                        </div>
                        <div className="cds-in" style={{ animationDelay: '150ms' }}>
                            <HeroVisual visual={hero} />
                        </div>
                    </div>

                    {/* ================= SỐ LIỆU (hiển thị ngay khi mở trang; bản v2 không hiển thị) ================= */}
                    {!noMetrics && <div className="relative grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-white/[0.08] overflow-hidden backdrop-blur-md mt-4 cds-in" style={{ background: 'var(--cds-panel)', animationDelay: '240ms' }}>
                        {OVERVIEW.map((o, i) => (
                            <div key={o.label} className={`flex flex-col items-start sm:flex-row sm:items-center gap-1.5 sm:gap-3 px-4 py-3.5 sm:px-5 sm:py-4 ${i % 2 ? 'border-l border-white/[0.07]' : ''} ${i >= 2 ? 'border-t lg:border-t-0 border-white/[0.07]' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
                                <CountUpText value={o.value} className="text-[22px] sm:text-[24px] md:text-[26px] font-bold leading-none whitespace-nowrap" style={{ color: C.gold }} />
                                <span className="text-[12.5px] leading-snug" style={{ color: C.meta }}>{o.label}</span>
                            </div>
                        ))}
                    </div>}
                    </div>
                </div>
            </section>

            {/* ================= MENU CHUYÊN TRANG: thanh nổi mép trái, không chiếm chỗ ================= */}
            <SideNav />

            <div className="relative container mx-auto px-4 max-w-[1100px]">
                {/* ================= TIN TỨC NỔI BẬT ================= */}
                <FeaturedNews />

                {/* ================= HỆ THỐNG TIÊU BIỂU (SLIDE) ================= */}
                <FeaturedSystems />

                {/* ================= 2 CHUYÊN MỤC: KINH NGHIỆM CHUYỂN ĐỔI SỐ / HỌC TẬP SỐ ================= */}
                <TopicNewsBlocks />

                {/* ================= 2 CHUYÊN MỤC: NGHIÊN CỨU CHUYỂN ĐỔI SỐ / AN TOÀN, AN NINH THÔNG TIN ================= */}
                <TopicNewsBlocks topics={['nghien-cuu-chuyen-doi-so', 'an-toan-an-ninh-thong-tin']} />

                {/* ================= DỊCH VỤ PHÁP LÝ SỐ ================= */}
                <ServicesBlock />
                <GuideResourcesBlock />

                {/* ================= VĂN BẢN PHÁP LUẬT VỀ CHUYỂN ĐỔI SỐ ================= */}
                <DocumentsBlock />

                {/* ================= CHÍNH SÁCH HỖ TRỢ DOANH NGHIỆP SỐ ================= */}
                <TopicWideBlock topicKey="chinh-sach-ho-tro-doanh-nghiep-so" />

                {/* ================= CHUYÊN TRANG LIÊN QUAN ================= */}
                <RelatedSitesBlock />

                {/* ================= ĐÓNG GÓP SÁNG KIẾN ================= */}
                <InitiativeBlock />

                {/* ================= DANH SÁCH ================= */}
                {SHOW_SYSTEM_LIST && (
                <section id="danh-sach" className="pt-14 pb-24 scroll-mt-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                        <h2 className="text-[32px] md:text-[36px] font-semibold">
                            <Link to={`${base}/he-thong`} className="group inline-flex items-center gap-2" style={titleGradient} title="Xem danh sách hệ thống thông tin">
                                Hệ thống tiêu biểu
                                <ChevronRight size={28} className="transition-transform duration-300 group-hover:translate-x-1" style={{ color: C.gold }} />
                            </Link>
                        </h2>
                        <label className="relative w-full sm:w-[260px]">
                            <input
                                type="text"
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="Tìm kiếm hệ thống..."
                                className="w-full rounded-full border border-[#e4ecf6]/50 focus:border-cyan-200 focus:shadow-[0_0_0_3px_rgba(103,232,249,0.15)] outline-none py-2.5 pl-4 pr-11 text-[15px] placeholder:text-[#e4ecf6]/60 transition-colors"
                                style={{ background: C.bg, color: C.text }}
                            />
                            <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2" style={{ color: C.text }} />
                        </label>
                    </div>

                    <TabBar value={tab} onChange={setTab} counts={counts} />

                    {list.length ? (
                        <>
                        <div key={`${tab}-${q}-${current}-${pageSize}`} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {paged.map((s, i) => (
                                <Reveal key={s.slug} delay={(i % 3) * 70} className="h-full">
                                    <SoftwareCard item={s} />
                                </Reveal>
                            ))}
                        </div>
                        <Pagination
                            page={current}
                            pageSize={pageSize}
                            total={list.length}
                            sizes={PAGE_SIZES}
                            unit="hệ thống"
                            onPage={goPage}
                            onSize={setPageSize}
                        />
                        </>
                    ) : (
                        <p className="text-center py-16 text-[15px]" style={{ color: C.meta }}>Không tìm thấy hệ thống phù hợp.</p>
                    )}
                </section>
                )}
                <div className="pb-24" />
            </div>
        </div>
        </CdsTheme.Provider>
    );
}
