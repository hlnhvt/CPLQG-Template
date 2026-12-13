import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowUpRight, BookOpenCheck, Briefcase, FileText, Library, Waypoints, FlaskConical, Info, ShieldCheck, Globe, GraduationCap, Home, LayoutGrid, Lightbulb, Menu, MousePointerClick, Newspaper, Server, X,
} from 'lucide-react';
import { C, useCds } from './ChuyenDoiSoShared';

// Các khối trên trang chính (cuộn tới) và các trang chuyên mục (chuyển trang)
const SECTIONS = [
    { id: 'top', label: 'Tổng quan', icon: Home },
    { id: 'tin-tuc-noi-bat', label: 'Tin tức chuyển đổi số', icon: Newspaper },
    { id: 'he-thong-tieu-bieu', label: 'Hệ thống tiêu biểu', icon: LayoutGrid },
    { id: 'chuyen-muc-kinh-nghiem-chuyen-doi-so', label: 'Kinh nghiệm chuyển đổi số', icon: Globe },
    { id: 'chuyen-muc-hoc-tap-so', label: 'Pháp luật trong phong trào Học tập số', icon: GraduationCap },
    { id: 'chuyen-muc-nghien-cuu-chuyen-doi-so', label: 'Nghiên cứu chuyển đổi số', icon: FlaskConical },
    { id: 'chuyen-muc-an-toan-an-ninh-thong-tin', label: 'An toàn, an ninh thông tin', icon: ShieldCheck },
    { id: 'dich-vu-phap-ly-so', label: 'Dịch vụ pháp lý số', icon: MousePointerClick },
    { id: 'cam-nang-chuyen-doi-so', label: 'Cẩm nang chuyển đổi số', icon: BookOpenCheck },
    { id: 'tai-lieu-chuyen-doi-so', label: 'Tài liệu chuyển đổi số', icon: Library },
    { id: 'van-ban-phap-luat', label: 'Văn bản pháp luật về chuyển đổi số', icon: FileText },
    { id: 'chuyen-muc-chinh-sach-ho-tro-doanh-nghiep-so', label: 'Chính sách hỗ trợ doanh nghiệp số', icon: Briefcase },
    { id: 'chuyen-trang-lien-quan', label: 'Chuyên trang liên quan', icon: Waypoints },
    { id: 'dong-gop-sang-kien', label: 'Đóng góp sáng kiến', icon: Lightbulb },
];
const PAGES = [
    { path: '/gioi-thieu', label: 'Giới thiệu chuyên trang', icon: Info },
    { path: '/dich-vu-so', label: 'Dịch vụ pháp lý số', icon: MousePointerClick },
    { path: '/cam-nang', label: 'Cẩm nang chuyển đổi số', icon: BookOpenCheck },
    { path: '/tai-lieu', label: 'Tài liệu chuyển đổi số', icon: Library },
    { path: '/tin-tuc', label: 'Tất cả tin tức', icon: Newspaper },
    { path: '/he-thong', label: 'Hệ thống thông tin', icon: Server },
    { path: '/van-ban', label: 'Văn bản pháp luật', icon: FileText },
];

const NAV_CSS = `
    .cds-rail-tip { opacity: 0; transform: translate(-6px, -50%); pointer-events: none; transition: opacity .2s ease, transform .2s ease; }
    .cds-rail-item:hover .cds-rail-tip, .cds-rail-item:focus-visible .cds-rail-tip { opacity: 1; transform: translate(0, -50%); }
    @keyframes cdsPanelIn { from { opacity: 0; transform: translateX(-12px) scale(.98); } to { opacity: 1; transform: none; } }
    .cds-panel-in { animation: cdsPanelIn .28s cubic-bezier(.22,.8,.24,1) both; }
    @media (prefers-reduced-motion: reduce) { .cds-panel-in { animation: none; } }
    .cds-nav-scroll { scrollbar-width: thin; scrollbar-color: rgba(255,194,25,0.55) transparent; }
    .cds-nav-scroll::-webkit-scrollbar { width: 6px; }
    .cds-nav-scroll::-webkit-scrollbar-thumb { background: rgba(255,194,25,0.55); border-radius: 999px; }
    .cds-nav-scroll::-webkit-scrollbar-track { background: transparent; margin: 12px 0; }
`;
const GOLD_FILL = { background: 'linear-gradient(135deg, #ffd85a, #ffc219 50%, #f59e0b)', color: '#051440' };
const TIP_CLS = 'cds-rail-tip absolute left-[calc(100%+12px)] top-1/2 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[12.5px] font-semibold shadow-lg';

/* Menu chuyên trang: thanh biểu tượng nổi ở mép trái (không chiếm chỗ trên trang), mở rộng thành bảng nổi */
export default function SideNav() {
    const { base } = useCds();
    const [active, setActive] = useState('top');
    const [visible, setVisible] = useState(false);
    const [open, setOpen] = useState(false);
    const boxRef = useRef(null);
    // Cỡ nút trên thanh biểu tượng co theo chiều cao màn hình để thanh luôn nằm gọn trong màn hình
    const [vh, setVh] = useState(() => (typeof window === 'undefined' ? 900 : window.innerHeight));
    useEffect(() => {
        const onResize = () => setVh(window.innerHeight);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);
    const railItem = Math.max(26, Math.min(40, Math.floor((vh - 72) / (SECTIONS.length + 1)) - 4));
    const railIcon = railItem >= 36 ? 17 : railItem >= 30 ? 15 : 13;

    // Hiện sau khi cuộn qua phần hero; tô sáng mục đang xem
    useEffect(() => {
        const onScroll = () => {
            setVisible(window.scrollY > window.innerHeight * 0.6);
            const line = window.innerHeight * 0.35;
            let cur = 'top';
            let curTop = -Infinity;
            SECTIONS.slice(1).forEach((s) => {
                const el = document.getElementById(s.id);
                if (!el) return;
                const top = el.getBoundingClientRect().top;
                // Hai khối nằm cùng hàng: giữ mục đứng trước
                if (top <= line && top > curTop + 4) { cur = s.id; curTop = top; }
            });
            setActive(cur);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Đóng bảng khi bấm ra ngoài hoặc nhấn Esc
    useEffect(() => {
        if (!open) return undefined;
        const onDown = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
        const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
        document.addEventListener('mousedown', onDown);
        document.addEventListener('keydown', onKey);
        return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
    }, [open]);

    const goTo = (id) => {
        setOpen(false);
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        if (id === 'top') window.scrollTo({ top: 0, behavior });
        else document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' });
    };

    const shown = visible || open;

    return (
        <div
            ref={boxRef}
            className={`hidden xl:block fixed left-4 top-1/2 z-[80] transition-[opacity,transform] duration-500 ${shown ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6 pointer-events-none'}`}
            style={{ translate: '0 -50%' }}
        >
            <style>{NAV_CSS}</style>

            {/* Thanh biểu tượng */}
            {!open && (
                <nav
                    aria-label="Mục lục chuyên trang"
                    className="flex flex-col items-center gap-1 rounded-full border p-1 backdrop-blur-xl shadow-[0_18px_40px_-20px_rgba(0,0,0,0.7)]"
                    style={{ background: 'var(--cds-pop-bg)', borderColor: 'var(--cds-chip-border)' }}
                >
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        aria-label="Mở menu chuyên trang"
                        aria-expanded={false}
                        className="cds-rail-item relative rounded-full flex items-center justify-center transition-colors hover:bg-white/[0.08]"
                        style={{ color: C.gold, width: railItem, height: railItem }}
                    >
                        <Menu size={railIcon + 1} />
                        <span className={TIP_CLS} style={{ background: 'var(--cds-pop-bg)', color: C.text, border: '1px solid var(--cds-chip-border)' }}>Mở menu</span>
                    </button>
                    <span className="w-6 h-px my-0.5" style={{ background: 'var(--cds-chip-border)' }} />
                    {SECTIONS.map((s) => {
                        const on = active === s.id;
                        const Icon = s.icon;
                        return (
                            <button
                                key={s.id}
                                type="button"
                                onClick={() => goTo(s.id)}
                                aria-label={s.label}
                                aria-current={on ? 'location' : undefined}
                                className={`cds-rail-item relative rounded-full flex items-center justify-center transition-all duration-300 ${on ? '' : 'hover:bg-white/[0.08]'}`}
                                style={{ width: railItem, height: railItem, ...(on ? { ...GOLD_FILL, boxShadow: '0 6px 18px -6px rgba(255,194,25,0.8)' } : { color: C.meta }) }}
                            >
                                <Icon size={railIcon} strokeWidth={on ? 2.4 : 2} />
                                <span className={TIP_CLS} style={{ background: 'var(--cds-pop-bg)', color: on ? C.gold : C.text, border: '1px solid var(--cds-chip-border)' }}>{s.label}</span>
                            </button>
                        );
                    })}
                </nav>
            )}

            {/* Bảng menu mở rộng: nổi đè lên trang, không đẩy nội dung */}
            {open && (
                <nav
                    aria-label="Menu chuyên trang"
                    className="cds-panel-in cds-nav-scroll w-[300px] max-h-[min(620px,calc(100vh-4rem))] overflow-y-auto overscroll-contain rounded-2xl border p-3 pt-0 backdrop-blur-xl shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)]"
                    style={{ background: 'var(--cds-pop-bg)', borderColor: 'var(--cds-chip-border)' }}
                >
                    <div className="sticky top-0 z-10 flex items-center justify-between pl-2 pr-0.5 pt-3 pb-2 mb-1 border-b" style={{ borderColor: 'var(--cds-badge-bg)', background: 'var(--cds-pop-bg)' }}>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: C.gold }}>Chuyển đổi số</span>
                        <button type="button" onClick={() => setOpen(false)} aria-label="Thu gọn menu" className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/[0.08]" style={{ color: C.text }}>
                            <X size={16} />
                        </button>
                    </div>
                    <ul className="space-y-0.5">
                        {SECTIONS.map((s) => {
                            const on = active === s.id;
                            const Icon = s.icon;
                            return (
                                <li key={s.id}>
                                    <button
                                        type="button"
                                        onClick={() => goTo(s.id)}
                                        aria-current={on ? 'location' : undefined}
                                        className="w-full flex items-center gap-3 rounded-xl px-2.5 py-2 text-left text-[13.5px] font-medium leading-snug transition-colors hover:bg-white/[0.06]"
                                        style={{ color: on ? C.gold : C.text, background: on ? 'rgba(255,194,25,0.12)' : undefined }}
                                    >
                                        <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={on ? GOLD_FILL : { background: 'var(--cds-badge-bg)', color: C.meta }}>
                                            <Icon size={15} />
                                        </span>
                                        <span className="min-w-0">{s.label}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                    <p className="px-2.5 mt-3 mb-1 text-[11px] font-semibold uppercase tracking-[0.07em]" style={{ color: C.meta }}>Trang chuyên mục</p>
                    <ul>
                        {PAGES.map((pg) => {
                            const Icon = pg.icon;
                            return (
                                <li key={pg.path}>
                                    <Link to={`${base}${pg.path}`} onClick={() => setOpen(false)} className="group flex items-center gap-3 rounded-xl px-2.5 py-2 text-[13.5px] font-medium transition-colors hover:bg-white/[0.06]" style={{ color: C.text }}>
                                        <span className="w-8 flex justify-center shrink-0"><Icon size={15} style={{ color: C.meta }} /></span>
                                        <span className="flex-1 min-w-0">{pg.label}</span>
                                        <ArrowUpRight size={14} className="shrink-0 opacity-50 transition-opacity group-hover:opacity-100" />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            )}
        </div>
    );
}
