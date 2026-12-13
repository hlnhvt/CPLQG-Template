import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Award, Check, ChevronLeft, ChevronRight, Database, FileCheck2, Gauge, Link2, Sparkles } from 'lucide-react';
import { getCategory } from '../../data/chuyenDoiSoData';

/* ===================== Font & bảng màu (theo tinh thần AI4VN) ===================== */

export const FONT = "'Archivo', ui-sans-serif, system-ui, sans-serif";
/* ===================== Chủ đề (tối / sáng) ===================== */
// Màu dùng qua biến CSS để một bộ mã phục vụ cả hai giao diện.
export const C = {
    bg: 'var(--cds-bg)',
    text: 'var(--cds-text)',
    meta: 'var(--cds-meta)',
    metaSoft: 'var(--cds-meta-soft)',
    gold: 'var(--cds-gold)',
};
const THEME_VARS = {
    dark: {
        '--cds-bg': '#0b2264', '--cds-text': '#e4ecf6', '--cds-meta': '#d2def3', '--cds-meta-soft': 'rgba(210,222,243,0.9)', '--cds-gold': '#ffc219',
        '--cds-title': 'linear-gradient(180deg, #f5fcff 10%, #dcf4ff 50%, #b8dcfd 100%)',
        '--cds-title-2': 'linear-gradient(180deg, #dcf4ff, #b8dcfd)',
        '--cds-gold-title': 'linear-gradient(180deg, #fff6d6 0%, #ffd66b 55%, #f5a623 100%)',
        '--cds-card-bg': 'linear-gradient(180deg, #14348f 0%, #0f2a78 100%)',
        '--cds-panel': 'rgba(6,22,70,0.6)',
        '--cds-panel-2': 'rgba(0,0,0,0.3)',
        '--cds-soft': 'rgba(255,255,255,0.025)',
        '--cds-tab-bg': 'rgba(5,18,58,0.7)',
        '--cds-hero-glow': 'radial-gradient(60% 60% at 20% 40%, rgba(37,99,235,0.35), transparent 70%), radial-gradient(50% 60% at 75% 45%, rgba(14,165,233,0.18), transparent 70%)',
        '--cds-pop-bg': 'linear-gradient(160deg, rgba(22,56,150,0.97), rgba(11,34,100,0.97))',
        '--cds-metric-bg': 'linear-gradient(160deg, rgba(22,56,150,0.75), rgba(11,34,100,0.6))',
        '--cds-award-bg': 'linear-gradient(135deg, rgba(255,194,25,0.12) 0%, rgba(22,56,150,0.6) 38%, rgba(11,34,100,0.75) 100%)',
        '--cds-badge-bg': 'rgba(255,255,255,0.1)', '--cds-badge-fg': 'rgba(255,255,255,0.7)',
        '--cds-chip-bg': 'rgba(7,24,74,0.45)', '--cds-chip-border': 'rgba(255,214,107,0.25)',
    },
    light: {
        '--cds-bg': '#f3f6fb', '--cds-text': '#34445f', '--cds-meta': '#55647e', '--cds-meta-soft': 'rgba(85,100,126,0.9)', '--cds-gold': '#b45309',
        '--cds-title': 'linear-gradient(180deg, #0a2a6b 10%, #12399a 55%, #1d4ed8 100%)',
        '--cds-title-2': 'linear-gradient(180deg, #1e4fc4, #2563eb)',
        '--cds-gold-title': 'linear-gradient(180deg, #b45309 0%, #92400e 100%)',
        '--cds-card-bg': '#ffffff',
        '--cds-panel': 'rgba(255,255,255,0.88)',
        '--cds-panel-2': 'rgba(255,255,255,0.9)',
        '--cds-soft': 'rgba(11,31,77,0.03)',
        '--cds-tab-bg': '#ffffff',
        '--cds-hero-glow': 'radial-gradient(60% 60% at 20% 40%, rgba(59,130,246,0.16), transparent 70%), radial-gradient(50% 60% at 75% 45%, rgba(14,165,233,0.14), transparent 70%)',
        '--cds-pop-bg': 'linear-gradient(160deg, #ffffff, #f1f6ff)',
        '--cds-metric-bg': 'linear-gradient(160deg, #ffffff, #f2f6ff)',
        '--cds-award-bg': 'linear-gradient(135deg, rgba(255,194,25,0.16) 0%, #ffffff 42%, #f4f8ff 100%)',
        '--cds-badge-bg': 'rgba(11,31,77,0.07)', '--cds-badge-fg': 'rgba(11,31,77,0.65)',
        '--cds-chip-bg': 'rgba(255,255,255,0.85)', '--cds-chip-border': 'rgba(180,83,9,0.28)',
    },
};
export const themeVars = (mode) => THEME_VARS[mode] || THEME_VARS.dark;

export const CdsTheme = createContext({ mode: 'dark', base: '/chuyen-doi-so' });
export const useCds = () => useContext(CdsTheme);

export const titleGradient = {
    backgroundImage: 'var(--cds-title)',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
};
const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';

export const useSectionFont = () => {
    useEffect(() => {
        if (document.getElementById('font-archivo')) return;
        const link = document.createElement('link');
        link.id = 'font-archivo';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&display=swap&subset=vietnamese';
        document.head.appendChild(link);
    }, []);
};

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ===================== Hiện dần khi cuộn ===================== */

const useInView = (threshold = 0.1) => {
    const ref = useRef(null);
    const [on, setOn] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        if (typeof IntersectionObserver === 'undefined') { setOn(true); return undefined; }
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold });
        io.observe(el);
        return () => io.disconnect();
    }, [threshold]);
    return [ref, on];
};

export const Reveal = ({ children, delay = 0, className = '', as: Tag = 'div', style, ...rest }) => {
    const [ref, on] = useInView(0.1);
    return (
        <Tag ref={ref} className={`cds-reveal ${on ? 'is-on' : ''} ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }} {...rest}>
            {children}
        </Tag>
    );
};

/* Đếm số dạng chuỗi: '250', '83%', '4,94 triệu', '06/06' (giữ nguyên định dạng) */
export const CountUpText = ({ value, duration = 1600, className = '', style }) => {
    const [ref, on] = useInView(0.4);
    const m = /^(\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?)(.*)$/.exec(value);
    const [text, setText] = useState(m ? value.replace(m[1], '0') : value);
    useEffect(() => {
        if (!on || !m) return undefined;
        const raw = m[1];
        const thousands = /^\d{1,3}(\.\d{3})+$/.test(raw);           // 4.940.516
        const decimals = !thousands && raw.includes(',') ? raw.split(',')[1].length : 0; // 10,9
        const pad = !thousands && !decimals && raw.length > 1 && raw.startsWith('0') ? raw.length : 0; // 06
        const target = parseFloat(thousands ? raw.replace(/\./g, '') : raw.replace(',', '.'));
        const fmt = (v) => {
            let s;
            if (thousands) s = Math.round(v).toLocaleString('vi-VN');
            else if (decimals) s = v.toFixed(decimals).replace('.', ',');
            else s = String(Math.round(v));
            if (pad) s = s.padStart(pad, '0');
            return s + m[2];
        };
        if (reducedMotion()) { setText(value); return undefined; }
        let raf;
        const start = performance.now();
        const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            setText(fmt(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        const done = setTimeout(() => setText(value), duration + 150);
        return () => { cancelAnimationFrame(raf); clearTimeout(done); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [on, value]);
    return <span ref={ref} className={className} style={style}>{text}</span>;
};

/* ===================== Nền mạng lưới hạt (canvas) ===================== */

export const ParticleNetwork = ({ className = '' }) => {
    const ref = useRef(null);
    const { mode } = useCds();
    const rgb = mode === 'light' ? '30, 64, 175' : '125, 211, 252';
    const dotRgb = mode === 'light' ? '37, 99, 235' : '186, 230, 253';
    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let w = 0; let h = 0; let pts = []; let raf; let visible = true;

        const init = () => {
            const r = canvas.parentElement.getBoundingClientRect();
            w = r.width; h = r.height;
            canvas.width = w * dpr; canvas.height = h * dpr;
            canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const n = Math.min(90, Math.round((w * h) / 13000));
            pts = Array.from({ length: n }, () => ({
                x: Math.random() * w, y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
                r: Math.random() * 1.4 + 0.6,
            }));
        };
        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < pts.length; i += 1) {
                const a = pts[i];
                for (let j = i + 1; j < pts.length; j += 1) {
                    const b = pts[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < 130) {
                        ctx.strokeStyle = `rgba(${rgb}, ${0.16 * (1 - d / 130)})`;
                        ctx.lineWidth = 0.7;
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
                ctx.fillStyle = `rgba(${dotRgb}, 0.5)`;
                ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
            }
        };
        const step = () => {
            pts.forEach((p) => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;
            });
            draw();
            if (visible) raf = requestAnimationFrame(step);
        };

        init();
        if (reducedMotion()) { draw(); return undefined; }
        raf = requestAnimationFrame(step);
        const ro = new ResizeObserver(() => { init(); });
        ro.observe(canvas.parentElement);
        const io = new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            cancelAnimationFrame(raf);
            if (visible) raf = requestAnimationFrame(step);
        });
        io.observe(canvas);
        return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
    }, [rgb, dotRgb]);
    return <canvas ref={ref} className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden="true" />;
};

/* ===================== Hoạ tiết trống đồng (nét mảnh) ===================== */

export const DrumRings = ({ className = '' }) => {
    const star = Array.from({ length: 28 }, (_, i) => {
        const r = i % 2 === 0 ? 17 : 6.5;
        const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
        return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
    }).join(' ');
    return (
        <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" aria-hidden="true">
            <circle r="98" strokeWidth="0.4" />
            <circle r="92" strokeWidth="0.3" strokeDasharray="1 2.2" />
            <circle r="84" strokeWidth="0.4" />
            <circle r="72" strokeWidth="0.4" />
            <circle r="60" strokeWidth="0.3" strokeDasharray="4 3" />
            <circle r="46" strokeWidth="0.4" />
            <polygon points={star} strokeWidth="0.5" />
        </svg>
    );
};

/* ===================== Hero: trống đồng + lớp công nghệ ===================== */

const ORBIT_NODES = [
    { icon: FileCheck2, from: '#1d4ed8', to: '#0ea5e9' },
    { icon: Database, from: '#0f766e', to: '#2dd4bf' },
    { icon: Gauge, from: '#4338ca', to: '#a78bfa' },
    { icon: Sparkles, from: '#c2410c', to: '#fbbf24' },
];

// Vòng HUD: vạch chia + cung sáng
const HudRing = ({ className = '' }) => (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" aria-hidden="true">
        <circle r="99" stroke="rgba(148,197,255,0.25)" strokeWidth="0.3" />
        {Array.from({ length: 120 }, (_, i) => {
            const a = (i / 120) * Math.PI * 2;
            const long = i % 10 === 0;
            const r1 = long ? 94 : 96.5;
            return <line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * 99} y2={Math.sin(a) * 99} stroke={long ? 'rgba(165,243,252,0.6)' : 'rgba(148,197,255,0.25)'} strokeWidth={long ? 0.5 : 0.3} />;
        })}
        <circle r="91" stroke="#67e8f9" strokeWidth="0.8" strokeDasharray="40 103" strokeLinecap="round" opacity="0.8" />
        <circle r="91" stroke="#ffc219" strokeWidth="0.8" strokeDasharray="12 131" strokeDashoffset="-70" strokeLinecap="round" opacity="0.8" />
    </svg>
);

const DataChip = ({ value, label, className = '', delay = '0s' }) => (
    <div className={`absolute z-20 cds-float ${className}`} style={{ animationDelay: delay }}>
        <div className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#0a1f5c]/70 backdrop-blur-md px-3.5 py-2 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)]">
            <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-cyan-300 cds-ping" /><span className="relative w-2 h-2 rounded-full bg-cyan-300" /></span>
            <span className="text-[16px] font-bold leading-none" style={{ color: C.gold }}>{value}</span>
            <span className="text-[12px] leading-tight text-white/90 max-w-[110px]">{label}</span>
        </div>
    </div>
);

export const DrumHero = () => {
    const { noMetrics } = useCds();
    return (
    <div className="relative w-[440px] h-[440px] lg:w-[500px] lg:h-[500px] mx-auto select-none">
        {/* Hào quang */}
        <div className="absolute inset-[6%] rounded-full cds-glow" style={{ background: 'radial-gradient(circle, rgba(255,194,25,0.30) 0%, rgba(59,130,246,0.30) 45%, transparent 70%)', filter: 'blur(24px)' }} />

        {/* HUD ngoài */}
        <div className="absolute inset-0 cds-spin" style={{ '--dur': '70s' }}><HudRing className="w-full h-full" /></div>
        <div className="absolute inset-[4%] text-sky-200/20 cds-spin-rev" style={{ '--dur': '110s' }}><DrumRings className="w-full h-full" /></div>

        {/* Quỹ đạo nút dữ liệu + dòng chảy về tâm */}
        <div className="absolute inset-[2%] cds-spin" style={{ '--dur': '48s' }}>
            <svg viewBox="-100 -100 200 200" className="absolute inset-0 w-full h-full" aria-hidden="true">
                {ORBIT_NODES.map((_, i) => {
                    const a = (i / ORBIT_NODES.length) * Math.PI * 2 - Math.PI / 4;
                    return (
                        <line key={i} x1={Math.cos(a) * 92} y1={Math.sin(a) * 92} x2={Math.cos(a) * 40} y2={Math.sin(a) * 40}
                            stroke="url(#cdsFlow)" strokeWidth="0.7" strokeDasharray="3 5" className="cds-flow" />
                    );
                })}
                <defs>
                    <linearGradient id="cdsFlow" x1="0" x2="1"><stop offset="0" stopColor="#67e8f9" stopOpacity="0.9" /><stop offset="1" stopColor="#ffc219" stopOpacity="0.6" /></linearGradient>
                </defs>
            </svg>
            {ORBIT_NODES.map((n, i) => {
                const a = (i / ORBIT_NODES.length) * Math.PI * 2 - Math.PI / 4;
                const Icon = n.icon;
                return (
                    <div key={i} className="absolute" style={{ left: `${50 + Math.cos(a) * 46}%`, top: `${50 + Math.sin(a) * 46}%`, transform: 'translate(-50%, -50%)' }}>
                        <div className="cds-spin-rev" style={{ '--dur': '48s' }}>
                            <span className="relative flex w-11 h-11 rounded-xl items-center justify-center text-white border border-white/25 shadow-[0_0_24px_-4px_rgba(103,232,249,0.7)]" style={{ background: `linear-gradient(135deg, ${n.from}, ${n.to})` }}>
                                <Icon size={20} strokeWidth={1.8} />
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Mặt trống đồng */}
        <div className="absolute inset-[13%] rounded-full overflow-hidden">
            <img
                src={DRUM_IMG}
                alt="Hoa văn mặt trống đồng Đông Sơn"
                className="absolute inset-0 w-full h-full object-contain cds-spin"
                style={{ '--dur': '180s', filter: 'drop-shadow(0 0 6px rgba(255,200,90,0.55))', WebkitMaskImage: 'radial-gradient(circle, #000 66%, transparent 71%)', maskImage: 'radial-gradient(circle, #000 66%, transparent 71%)' }}
            />
            {/* Tia quét radar */}
            <div className="absolute inset-0 rounded-full cds-spin mix-blend-screen" style={{ '--dur': '6s', background: 'conic-gradient(from 0deg, transparent 0deg, transparent 290deg, rgba(103,232,249,0.08) 320deg, rgba(103,232,249,0.42) 359deg, transparent 360deg)' }} />
            {/* Dải quét hologram */}
            <div className="absolute inset-x-0 h-[22%] cds-holo" style={{ background: 'linear-gradient(180deg, transparent, rgba(103,232,249,0.22), transparent)' }} />
        </div>
        <div className="absolute inset-[13%] rounded-full border border-amber-200/30 shadow-[inset_0_0_60px_rgba(5,20,64,0.9)]" />

        {/* Tâm trống phát sáng */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16">
            <span className="absolute inset-0 rounded-full border border-amber-200/70 cds-ring-out" />
            <span className="absolute inset-0 rounded-full border border-cyan-200/60 cds-ring-out" style={{ animationDelay: '1.6s' }} />
            <span className="absolute inset-[30%] rounded-full cds-glow" style={{ background: 'radial-gradient(circle, rgba(255,230,160,0.95), rgba(255,194,25,0.2) 60%, transparent 70%)' }} />
        </div>

        {/* Thẻ số liệu nổi */}
        {!noMetrics && <DataChip value="250" label="thủ tục hành chính trực tuyến" className="left-[-20%] top-[22%]" />}
        {!noMetrics && <DataChip value="126 triệu" label="dữ liệu hộ tịch chuẩn hóa" className="right-[-22%] top-[52%]" delay="-2s" />}
        {!noMetrics && <DataChip value="95%" label="văn bản xử lý qua mạng" className="left-[-16%] bottom-[12%]" delay="-4s" />}
    </div>
    );
};

/* ===================== Ảnh bìa tự sinh cho phần mềm ===================== */

/* ===================== Logo đơn vị ===================== */
// Nguồn logo: mục "Cổng trang thành phần" trên moj.gov.vn
const LOGO_DIR = '/images/chuyen-doi-so/don-vi';
// Phiên bản chuyên trang theo đường dẫn: /chuyen-doi-so-v2 là bản không hiển thị số liệu
export const V2_BASE = '/chuyen-doi-so-v2';
// /chuyen-doi-so-v3 là bản dựng theo bản thiết kế HTML v1.1 (các trang chuyên mục dùng giao diện sáng)
export const V3_BASE = '/chuyen-doi-so-v3';
const under = (pathname, b) => pathname === b || pathname.startsWith(`${b}/`);
export const useCdsBase = (mode = 'dark') => {
    const { pathname } = useLocation();
    if (under(pathname, V2_BASE)) return { base: V2_BASE, noMetrics: true };
    if (under(pathname, V3_BASE)) return { base: V3_BASE, noMetrics: false };
    return { base: mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so', noMetrics: false };
};

export const unitLogo = (name = '') => {
    const n = name.toLowerCase();
    if (n.includes('hành chính tư pháp')) return `${LOGO_DIR}/cuc-hanh-chinh-tu-phap.png`;
    if (n.includes('thi hành án')) return `${LOGO_DIR}/cuc-quan-ly-thads.png`;
    if (n.includes('giao dịch bảo đảm')) return `${LOGO_DIR}/cuc-dang-ky-gdbd.png`;
    if (n.includes('công nghệ thông tin')) return `${LOGO_DIR}/cuc-cong-nghe-thong-tin.png`;
    return `${LOGO_DIR}/bo-tu-phap.png`;
};

export const UnitLine = ({ name, size = 'md' }) => (
    <span className="flex items-center gap-2.5">
        <span className={`rounded-full bg-white flex items-center justify-center shrink-0 p-[2px] shadow-[0_0_0_1.5px_rgba(255,214,107,0.5)] ${size === 'sm' ? 'w-6 h-6' : 'w-7 h-7'}`}>
            <img src={unitLogo(name)} alt="" className="w-full h-full object-contain" loading="lazy" />
        </span>
        <span className="leading-snug">{name}</span>
    </span>
);

/* ===================== Badge trạng thái ===================== */

const STATUS_STYLE = {
    'Đang vận hành': { dot: '#34d399', text: '#a7f3d0', bg: 'rgba(16,185,129,0.14)', border: 'rgba(52,211,153,0.45)', live: true },
    'Vận hành thử': { dot: '#38bdf8', text: '#bae6fd', bg: 'rgba(56,189,248,0.14)', border: 'rgba(56,189,248,0.45)' },
    'Đang hoàn thiện': { dot: '#38bdf8', text: '#bae6fd', bg: 'rgba(56,189,248,0.14)', border: 'rgba(56,189,248,0.45)' },
    'Thử nghiệm': { dot: '#fbbf24', text: '#fde68a', bg: 'rgba(251,191,36,0.14)', border: 'rgba(251,191,36,0.45)' },
};

// variant: 'soft' (nền nhạt, dùng trên nền tối) | 'glass' (kính mờ, dùng trên ảnh bìa)
export const StatusBadge = ({ status, variant = 'soft', className = '' }) => {
    const st = STATUS_STYLE[status] || STATUS_STYLE['Đang vận hành'];
    const glass = variant === 'glass';
    const { mode } = useCds();
    const lightText = { '#a7f3d0': '#047857', '#bae6fd': '#0369a1', '#fde68a': '#b45309' };
    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full pl-2.5 pr-3 py-1 text-[12px] font-semibold leading-none whitespace-nowrap ${glass ? 'backdrop-blur-md' : ''} ${className}`}
            style={{
                background: glass ? 'rgba(5,20,64,0.55)' : st.bg,
                border: `1px solid ${st.border}`,
                color: glass ? '#ffffff' : (mode === 'light' ? lightText[st.text] || st.text : st.text),
            }}
        >
            <span className="relative flex w-2 h-2 shrink-0">
                {st.live && <span className="absolute inset-0 rounded-full cds-ping" style={{ background: st.dot }} />}
                <span className="relative w-2 h-2 rounded-full" style={{ background: st.dot, boxShadow: `0 0 8px ${st.dot}` }} />
            </span>
            {status}
        </span>
    );
};

/* ===================== Ảnh bìa tự sinh cho phần mềm ===================== */

const firstUnitOf = (u) => (Array.isArray(u) ? u[0] : u) || 'Bộ Tư pháp';

// Biểu trưng hệ thống: logo của đơn vị chủ quản (lấy theo item.unit)
export const SystemEmblem = ({ item, size = 64, rings = true, className = '' }) => {
    const unit = firstUnitOf(item.unit);
    return (
        <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size }} title={unit}>
            {rings && [1.3, 1.65, 2.05].map((k, i) => (
                <span
                    key={k}
                    aria-hidden="true"
                    className="absolute rounded-full pointer-events-none"
                    style={{ width: size * k, height: size * k, border: `1px solid rgba(255,255,255,${0.34 - i * 0.1})` }}
                />
            ))}
            <span
                className="cds-cover-icon relative w-full h-full rounded-full bg-white flex items-center justify-center"
                style={{ padding: size * 0.05, boxShadow: `0 ${size * 0.16}px ${size * 0.36}px -${size * 0.12}px rgba(3,12,40,0.65)` }}
            >
                <img src={unitLogo(unit)} alt={`Logo ${unit}`} className="w-full h-full object-contain" />
            </span>
        </span>
    );
};

// Ảnh đại diện hệ thống: logo đơn vị chủ quản trên nền màu theo nhóm hệ thống
export const Cover = ({ item, large = false, className = '' }) => {
    const cat = getCategory(item.category);
    return (
        <div
            className={`cds-keep relative overflow-hidden ${className}`}
            style={{ background: `linear-gradient(135deg, ${cat.from} 0%, ${cat.to} 120%)` }}
        >
            {/* Quầng sáng, lưới chấm, dải sáng chéo */}
            <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 75% at 50% 50%, rgba(255,255,255,0.26), transparent 70%)' }} />
            <div className="absolute inset-0 cds-cover-grid opacity-40" />
            <span className="absolute -top-1/2 left-[8%] w-[22%] h-[200%] rotate-[24deg]" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)' }} aria-hidden="true" />
            <span className="absolute -top-1/2 left-[34%] w-[6%] h-[200%] rotate-[24deg]" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)' }} aria-hidden="true" />
            <span className="absolute -bottom-1/3 -left-[12%] w-[55%] aspect-square rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,214,107,0.22), transparent 65%)' }} aria-hidden="true" />

            {/* Đường lượn phía dưới */}
            <svg className="absolute inset-x-0 bottom-0 w-full h-[45%]" viewBox="0 0 400 120" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <path d="M0 70 C 70 30, 130 110, 210 70 S 330 30, 400 60" stroke="rgba(255,255,255,0.22)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <path d="M0 88 C 80 50, 140 125, 220 88 S 340 50, 400 80" stroke="rgba(255,255,255,0.14)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <path d="M0 104 C 90 70, 150 135, 230 104 S 350 70, 400 98" stroke="rgba(255,214,107,0.45)" strokeWidth="1" strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
            </svg>

            {/* Đốm sáng nhỏ */}
            {[[12, 30], [86, 22], [78, 78], [22, 74], [64, 14]].map(([x, y], i) => (
                <span key={i} className="absolute w-1 h-1 rounded-full bg-white" style={{ left: `${x}%`, top: `${y}%`, opacity: 0.55 - i * 0.06, boxShadow: '0 0 6px rgba(255,255,255,0.9)' }} aria-hidden="true" />
            ))}

            {/* Trống đồng làm khung cho logo đơn vị chủ quản */}
            <div className="relative h-full flex items-center justify-center">
                <img
                    src={DRUM_IMG}
                    alt=""
                    aria-hidden="true"
                    className="cds-cover-ring absolute h-[150%] aspect-square max-w-none opacity-[0.38]"
                    style={{ filter: 'brightness(3) saturate(0)', WebkitMaskImage: 'radial-gradient(circle, #000 50%, transparent 70%)', maskImage: 'radial-gradient(circle, #000 50%, transparent 70%)' }}
                />
                <SystemEmblem item={item} size={large ? 124 : 72} rings={false} className="ring-4 ring-white/25 rounded-full" />
            </div>

            <span className={`absolute ${large ? 'left-5 top-5' : 'left-3 top-3'}`}>
                <StatusBadge status={item.status} variant="glass" />
            </span>
            <span className="cds-shine" aria-hidden="true" />
        </div>
    );
};

/* ===================== Phân trang ===================== */

// Dãy số trang rút gọn: 1 … 4 5 6 … 12
const pageItems = (page, total) => {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const out = [1];
    const from = Math.max(2, page - 1); const to = Math.min(total - 1, page + 1);
    if (from > 2) out.push('…l');
    for (let i = from; i <= to; i++) out.push(i);
    if (to < total - 1) out.push('…r');
    out.push(total);
    return out;
};

export const Pagination = ({ page, pageSize, total, sizes, onPage, onSize, unit = 'mục' }) => {
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const from = total ? (page - 1) * pageSize + 1 : 0;
    const to = Math.min(total, page * pageSize);
    const btn = 'min-w-[38px] h-[38px] px-2 rounded-xl text-[14px] font-semibold flex items-center justify-center border transition-all duration-200';
    const idle = { background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' };
    return (
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px]" style={{ color: C.meta }}>
                <label className="flex items-center gap-2">
                    <span>Hiển thị</span>
                    <span className="relative">
                        <select
                            value={pageSize}
                            onChange={(e) => onSize(Number(e.target.value))}
                            aria-label={`Số ${unit} mỗi trang`}
                            className="appearance-none rounded-xl border pl-3 pr-8 py-2 text-[14px] font-semibold outline-none cursor-pointer focus:shadow-[0_0_0_3px_rgba(255,194,25,0.25)]"
                            style={{ background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' }}
                        >
                            {sizes.map((n) => <option key={n} value={n} style={{ color: '#0b1f4d' }}>{n}</option>)}
                        </select>
                        <ChevronRight size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 rotate-90 pointer-events-none" />
                    </span>
                    <span>{unit}/trang</span>
                </label>
                <span className="opacity-80">·</span>
                <span><b style={{ color: C.text }}>{from}–{to}</b> trong <b style={{ color: C.text }}>{total}</b> {unit}</span>
            </div>
            {pages > 1 && (
                <nav className="flex items-center gap-1.5" aria-label="Phân trang">
                    <button type="button" disabled={page === 1} onClick={() => onPage(page - 1)} className={`${btn} disabled:opacity-35 disabled:cursor-not-allowed hover:-translate-y-0.5`} style={idle} aria-label="Trang trước"><ChevronLeft size={17} /></button>
                    {pageItems(page, pages).map((it) => (typeof it === 'string'
                        ? <span key={it} className="px-1" style={{ color: C.meta }}>…</span>
                        : (
                            <button
                                key={it}
                                type="button"
                                onClick={() => onPage(it)}
                                aria-current={it === page ? 'page' : undefined}
                                className={`${btn} ${it === page ? '' : 'hover:-translate-y-0.5'}`}
                                style={it === page ? { background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440', borderColor: 'transparent', boxShadow: '0 8px 20px -8px rgba(255,194,25,0.7)' } : idle}
                            >
                                {it}
                            </button>
                        )))}
                    <button type="button" disabled={page === pages} onClick={() => onPage(page + 1)} className={`${btn} disabled:opacity-35 disabled:cursor-not-allowed hover:-translate-y-0.5`} style={idle} aria-label="Trang sau"><ChevronRight size={17} /></button>
                </nav>
            )}
        </div>
    );
};

/* ===================== Thẻ phần mềm ===================== */


export const SoftwareCard = ({ item }) => {
    const cat = getCategory(item.category);
    const [copied, setCopied] = useState(false);
    const { base } = useCds();
    const to = `${base}/${item.slug}`;

    const copy = (e) => {
        e.preventDefault();
        navigator.clipboard?.writeText(`${window.location.origin}${to}`).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        });
    };

    return (
        <Link
            to={to}
            className="group cds-card flex flex-col h-full rounded-xl overflow-hidden border border-white/[0.07] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/25 hover:shadow-[0_20px_44px_-18px_rgba(0,0,0,0.85),0_0_0_1px_rgba(103,232,249,0.08)]"
            style={{ background: 'var(--cds-card-bg)' }}
        >
            <div className="p-2 pb-0">
                <div className="aspect-[5/3] overflow-hidden rounded-lg">
                    <Cover item={item} className="h-full transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
            </div>
            <div className="flex-1 flex flex-col p-5">
                <h3 className="text-[19px] font-bold leading-snug mb-3 line-clamp-2" style={titleGradient}>{item.name}</h3>
                <p className="text-[14.5px] font-medium mb-4" style={{ color: C.meta }}>Nhóm hệ thống: {cat.label}</p>
                <div className="mt-auto flex items-center gap-3 pt-1">
                    <span className="flex-1 inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: C.gold }}>
                        Xem chi tiết <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                    <button
                        type="button"
                        onClick={copy}
                        aria-label="Sao chép liên kết"
                        className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center shrink-0 transition-colors"
                    >
                        {copied ? <Check size={14} className="text-emerald-300" /> : <Link2 size={14} />}
                    </button>
                </div>
            </div>
        </Link>
    );
};

/* ===================== CSS ===================== */

/* ===================== Ánh xạ màu cho chủ đề sáng ===================== */
// Các lớp màu trắng/nhạt dùng cho nền tối được đổi sang sắc xanh đậm khi ở chủ đề sáng.
// Vùng có lớp .cds-keep (ảnh bìa, ảnh chụp, thẻ trên quỹ đạo, trình xem ảnh) giữ nguyên màu gốc.
const esc = (c) => c.replace(/([/:.[\]#])/g, '\\$1');
const NAVY = '11,31,77';
const WHITE_TEXT = { '': [1, 1], '/95': [0.95, 0.94], '/90': [0.9, 0.9], '/85': [0.85, 0.86], '/80': [0.8, 0.82], '/75': [0.75, 0.78], '/70': [0.7, 0.74], '/60': [0.6, 0.66], '/50': [0.5, 0.58] };
const WHITE_BG = { '/[0.04]': [0.04, 0.035], '/[0.05]': [0.05, 0.04], '/[0.06]': [0.06, 0.045], '/10': [0.1, 0.06], '/15': [0.15, 0.07], '/20': [0.2, 0.09], '/[0.1]': [0.1, 0.06] };
const WHITE_BORDER = { '/[0.06]': [0.06, 0.08], '/[0.07]': [0.07, 0.09], '/[0.08]': [0.08, 0.1], '/10': [0.1, 0.12], '/15': [0.15, 0.14], '/20': [0.2, 0.18], '/25': [0.25, 0.2], '/30': [0.3, 0.24] };
const selOf = (cls) => {
    if (cls.startsWith('hover:')) return `.${esc(cls)}:hover`;
    if (cls.startsWith('group-hover:')) return `.group:hover .${esc(cls)}`;
    if (cls.startsWith('placeholder:')) return `.${esc(cls)}::placeholder`;
    return `.${esc(cls)}`;
};
const rules = [];
const add = (cls, light, keep) => {
    rules.push(`.cds-light ${selOf(cls)}{${light}!important}`);
    if (keep) rules.push(`.cds-light .cds-keep ${selOf(cls)}{${keep}!important}`);
};
['', 'hover:', 'group-hover:'].forEach((pre) => {
    Object.entries(WHITE_TEXT).forEach(([k, [o, l]]) => add(`${pre}text-white${k}`, `color:rgba(${NAVY},${l})`, `color:rgba(255,255,255,${o})`));
    Object.entries(WHITE_BG).forEach(([k, [o, l]]) => add(`${pre}bg-white${k}`, `background-color:rgba(${NAVY},${l})`, `background-color:rgba(255,255,255,${o})`));
    Object.entries(WHITE_BORDER).forEach(([k, [o, l]]) => add(`${pre}border-white${k}`, `border-color:rgba(${NAVY},${l})`, `border-color:rgba(255,255,255,${o})`));
});
add('text-[#e4ecf6]', 'color:#34445f', 'color:#e4ecf6');
add('text-[#d2def3]', 'color:#55647e', 'color:#d2def3');
add('text-[#d2def3]/80', 'color:rgba(85,100,126,0.85)', 'color:rgba(210,222,243,0.8)');
add('text-[#d2def3]/70', 'color:rgba(85,100,126,0.8)', 'color:rgba(210,222,243,0.7)');
add('border-[#e4ecf6]/50', `border-color:rgba(${NAVY},0.2)`);
add('placeholder:text-[#e4ecf6]/60', 'color:rgba(85,100,126,0.7)');
const LIGHT_CSS = rules.join('\n') + `
.cds-light .cds-grid-bg { background-image: linear-gradient(rgba(30,64,175,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(30,64,175,.06) 1px, transparent 1px) !important; }
.cds-light .cds-drum-img { filter: brightness(0) saturate(100%) invert(16%) sepia(64%) saturate(2400%) hue-rotate(212deg) !important; opacity: .07 !important; }
.cds-light .cds-card { box-shadow: 0 14px 34px -22px rgba(15,23,42,.45); border-color: rgba(11,31,77,.08) !important; }
.cds-light .cds-card:hover { box-shadow: 0 22px 44px -22px rgba(15,23,42,.5); }
.cds-light .cds-orbit-pill { box-shadow: 0 10px 24px -12px rgba(15,23,42,.55); }
.cds-pop-title:hover { color: #ffd66b; }
.cds-light .cds-pop-title:hover { color: #b45309 !important; }
.cds-light .cds-scroll-btn { background: rgba(255,255,255,.78) !important; border-color: rgba(11,31,77,.14) !important; color: #34445f !important; box-shadow: 0 8px 22px -14px rgba(15,23,42,.45); }
.cds-light .cds-scroll-btn:hover { color: #0b1f4d !important; border-color: rgba(11,31,77,.28) !important; }
.cds-light .cds-scroll-btn > span:last-child { background: rgba(11,31,77,.06) !important; border-color: rgba(11,31,77,.12) !important; color: #34445f !important; }
`;

/* Nền trang trí tĩnh cho phần thân trang (sau banner/hero): lưới chấm, quầng sáng, đường lượn */
const DECOR_GLOWS = [
    { top: 300, left: '-12%', size: 760, color: 'var(--cds-decor-glow-1)' },
    { top: 1000, left: '62%', size: 680, color: 'var(--cds-decor-glow-2)' },
    { top: 2000, left: '-8%', size: 720, color: 'var(--cds-decor-glow-2)' },
    { top: 2900, left: '58%', size: 760, color: 'var(--cds-decor-glow-1)' },
    { top: 4000, left: '-10%', size: 720, color: 'var(--cds-decor-glow-1)' },
    { top: 5000, left: '60%', size: 700, color: 'var(--cds-decor-glow-2)' },
    { top: 6100, left: '-6%', size: 720, color: 'var(--cds-decor-glow-1)' },
];
const DECOR_WAVES = [700, 3300, 5900];

export const PageDecor = ({ top = 400 }) => (
    <div aria-hidden="true" className="cds-page-decor absolute inset-x-0 bottom-0 -z-10 pointer-events-none overflow-hidden" style={{ top }}>
        <div className="absolute inset-0 cds-decor-dots" />
        {DECOR_GLOWS.map((g, i) => (
            <span key={`g${i}`} className="absolute rounded-full" style={{ top: g.top, left: g.left, width: g.size, height: g.size, background: `radial-gradient(circle, ${g.color}, transparent 68%)` }} />
        ))}
        {DECOR_WAVES.map((t) => (
            <svg key={`w${t}`} className="absolute left-0 w-full h-[220px]" style={{ top: t }} viewBox="0 0 1440 220" preserveAspectRatio="none" fill="none">
                <path d="M0 120 C 260 40, 480 200, 760 120 S 1200 30, 1440 100" stroke="var(--cds-decor-line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <path d="M0 150 C 280 70, 500 230, 780 150 S 1220 60, 1440 130" stroke="var(--cds-decor-line)" strokeWidth="1" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
                <path d="M0 180 C 300 100, 520 260, 800 180 S 1240 90, 1440 160" stroke="var(--cds-decor-line-gold)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
        ))}
    </div>
);

export const ChuyenDoiSoStyles = ({ decorTop = 400 }) => (
    <>
    <style>{`
        .cds-dark, .cds-light { isolation: isolate; }
        .cds-chip-scroll, .cds-hscroll { scrollbar-width: none; -webkit-overflow-scrolling: touch; }
        .cds-chip-scroll::-webkit-scrollbar, .cds-hscroll::-webkit-scrollbar { display: none; }
        @media (max-width: 639px) { .cds-chip-scroll > * { flex-shrink: 0; white-space: nowrap; } }
        .cds-dark { --cds-decor-glow-1: rgba(56,132,255,0.24); --cds-decor-glow-2: rgba(255,194,25,0.08); --cds-decor-line: rgba(148,197,255,0.2); --cds-decor-line-gold: rgba(255,214,107,0.24); --cds-decor-dot: rgba(148,197,255,0.13); }
        .cds-light { --cds-decor-glow-1: rgba(59,130,246,0.14); --cds-decor-glow-2: rgba(245,158,11,0.09); --cds-decor-line: rgba(30,64,175,0.16); --cds-decor-line-gold: rgba(217,119,6,0.2); --cds-decor-dot: rgba(30,64,175,0.11); }
        .cds-decor-dots { background-image: radial-gradient(var(--cds-decor-dot) 1px, transparent 1px); background-size: 26px 26px; }
        .cds-reveal { opacity: 0; transform: translateY(18px); transition: opacity .6s ease, transform .7s cubic-bezier(.16,1,.3,1); }
        .cds-reveal.is-on { opacity: 1; transform: none; }
        .cds-in { animation: cdsIn .8s cubic-bezier(.16,1,.3,1) both; }
        @keyframes cdsIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

        .cds-spin { animation: cdsSpin var(--dur, 90s) linear infinite; }
        .cds-spin-rev { animation: cdsSpin var(--dur, 140s) linear infinite reverse; }
        @keyframes cdsSpin { to { transform: rotate(360deg); } }
        .cds-glow { animation: cdsGlow 5s ease-in-out infinite; }
        @keyframes cdsGlow { 0%,100% { opacity: .6; transform: scale(1); } 50% { opacity: 1; transform: scale(1.06); } }
        .cds-holo { animation: cdsHolo 4.5s ease-in-out infinite; }
        @keyframes cdsHolo { 0% { top: -25%; } 100% { top: 105%; } }
        .cds-flow { animation: cdsFlow 1.6s linear infinite; }
        @keyframes cdsFlow { to { stroke-dashoffset: -16; } }
        .cds-float { animation: cdsFloat 6s ease-in-out infinite; }
        @keyframes cdsFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .cds-ping { animation: cdsPing 2s cubic-bezier(0,0,.2,1) infinite; }
        @keyframes cdsPing { 75%,100% { transform: scale(2.4); opacity: 0; } }
        .cds-ring-out { animation: cdsRingOut 3.2s ease-out infinite; }
        @keyframes cdsRingOut { 0% { transform: scale(.4); opacity: .9; } 100% { transform: scale(3.2); opacity: 0; } }

        .cds-bar-grow { transform-origin: left; animation: cdsBarGrow 1.4s cubic-bezier(.16,1,.3,1) both .2s; }
        @keyframes cdsBarGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .cds-orbit-pill { transition: border-color .35s ease, box-shadow .35s ease, background-color .35s ease; }
        .cds-orbit-badge[data-active="1"] .cds-orbit-pill { border-color: rgba(255,214,107,0.95); background-color: #0e2a7a;
            box-shadow: 0 0 0 4px rgba(255,194,25,0.12), 0 0 32px -4px rgba(255,194,25,0.55), 0 16px 34px -12px rgba(0,0,0,0.9); }
        .cds-orbit-badge:focus-visible .cds-orbit-pill { outline: 2px solid #ffd66b; outline-offset: 3px; }
        .cds-pop-in-up { animation: cdsPopUp .38s cubic-bezier(.16,1,.3,1) both; transform-origin: bottom center; }
        .cds-pop-in-down { animation: cdsPopDown .38s cubic-bezier(.16,1,.3,1) both; transform-origin: top center; }
        @keyframes cdsPopUp { from { opacity: 0; transform: translateY(10px) scale(.94); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
        @keyframes cdsPopDown { from { opacity: 0; transform: translateY(-10px) scale(.94); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
        .cds-bob { animation: cdsBob 1.8s ease-in-out infinite; }
        @keyframes cdsBob { 0%,100% { transform: translateY(-1px); } 50% { transform: translateY(2px); } }
        .vn-scan { animation: vnScan 5s linear infinite; }
        @keyframes vnScan { from { transform: translateY(0); } to { transform: translateY(560px); } }
        .vn-ping { transform-box: fill-box; transform-origin: center; animation: vnPing 2.6s ease-out infinite; }
        @keyframes vnPing { 0% { transform: scale(1); opacity: .8; } 100% { transform: scale(3.2); opacity: 0; } }
        .vn-ripple { transform-box: fill-box; transform-origin: center; animation: vnRipple 2.6s ease-out infinite; }
        @keyframes vnRipple { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(5); opacity: 0; } }

        .cds-grid-bg { background-image: linear-gradient(rgba(148,197,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148,197,255,.05) 1px, transparent 1px);
            background-size: 44px 44px; -webkit-mask-image: radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 75%); mask-image: radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 75%); }
        .cds-cover-grid { background-image: radial-gradient(rgba(255,255,255,.22) 1px, transparent 1px); background-size: 14px 14px;
            -webkit-mask-image: linear-gradient(120deg, transparent 30%, #000 100%); mask-image: linear-gradient(120deg, transparent 30%, #000 100%); }

        .cds-cover-ring { transition: transform 1.2s cubic-bezier(.16,1,.3,1); }
        .group:hover .cds-cover-ring { transform: rotate(40deg) scale(1.05); }
        .cds-cover-icon { transition: transform .5s cubic-bezier(.16,1,.3,1); }
        .group:hover .cds-cover-icon { transform: translateY(-4px); }
        .cds-shine { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,.28) 50%, transparent 65%); transform: translateX(-120%); }
        .group:hover .cds-shine { transform: translateX(120%); transition: transform 1s ease; }

        ${LIGHT_CSS}
        @media (prefers-reduced-motion: reduce) {
            .cds-in, .cds-spin, .cds-spin-rev, .cds-glow, .cds-holo, .cds-flow, .cds-float, .cds-ping, .cds-ring-out,
            .vn-scan, .vn-ping, .vn-ripple, .cds-bar-grow, .cds-pop-in-up, .cds-pop-in-down, .cds-bob { animation: none !important; }
            .cds-reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
            .cds-holo { display: none; }
        }
    `}</style>
    <PageDecor top={decorTop} />
    </>
);
