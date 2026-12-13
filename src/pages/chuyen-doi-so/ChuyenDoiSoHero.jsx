import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { SOFTWARE } from '../../data/chuyenDoiSoData';
import { VN_CITIES, VN_ISLANDS, VN_PATHS } from '../../data/vietnamMap';
import { useCds } from './ChuyenDoiSoShared';

const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';
const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ===================== Trống đồng mờ phủ toàn khối hero ===================== */

export const DrumBackdrop = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <img
            src={DRUM_IMG}
            alt=""
            className="cds-drum-img absolute left-1/2 top-1/2 w-[1500px] max-w-none h-[1500px] cds-spin"
            style={{
                '--dur': '300s',
                translate: '-50% -50%',
                opacity: 0.14,
                filter: 'drop-shadow(0 0 10px rgba(255,200,90,0.35))',
                WebkitMaskImage: 'radial-gradient(circle, #000 45%, rgba(0,0,0,0.6) 62%, transparent 71%)',
                maskImage: 'radial-gradient(circle, #000 45%, rgba(0,0,0,0.6) 62%, transparent 71%)',
            }}
        />
    </div>
);

/* ===================== Bản đồ Việt Nam công nghệ ===================== */

// Hiển thị: dịch cả cụm quần đảo Trường Sa vào gần đất liền (giữ nguyên vị trí tương đối các đảo) để bố cục gọn hơn
const TS_SHIFT = { x: -85, y: -15 };
const MAP_VIEWBOX = '0 0 345 472';
const shiftIsland = (i) => (i.g === 'truong-sa' ? { ...i, x: i.x + TS_SHIFT.x, y: i.y + TS_SHIFT.y } : i);
// Các đảo thuộc quần đảo Hoàng Sa, Trường Sa
const ARCHIPELAGOS = ['hoang-sa', 'truong-sa'].map((g) => ({ g, islands: VN_ISLANDS.filter((i) => i.g === g).map(shiftIsland) }));
// Các tỉnh, thành tiêu biểu hiển thị dạng chấm sáng tĩnh
const CITY_POINTS = Object.values(VN_CITIES);

// Lớp quần đảo Hoàng Sa, Trường Sa: vẽ riêng, đặt trên vòng quỹ đạo để luôn hiển thị rõ
const ArchipelagoLayer = () => (
    <svg viewBox={MAP_VIEWBOX} className="w-full h-full overflow-visible" aria-label="Quần đảo Hoàng Sa và quần đảo Trường Sa" role="img">
            <style>{`.cds-light .vn-isle { fill: #2563eb; stroke: #ffffff; } .cds-light .vn-isle-glow { fill: #3b82f6; opacity: .22; }`}</style>
            {/* Các đảo thuộc quần đảo Hoàng Sa, Trường Sa: chấm xanh có quầng sáng (cùng tông với bản đồ) */}
            {ARCHIPELAGOS.map((a) => (
                <g key={a.g}>
                    {a.islands.map((i) => (
                        <g key={`${i.x}-${i.y}`}>
                            <circle className="vn-isle-glow" cx={i.x} cy={i.y} r="4.2" fill="#67e8f9" opacity="0.28" />
                            <circle className="vn-isle" cx={i.x} cy={i.y} r="2.5" fill="#7dd3fc" stroke="#e0f7ff" strokeWidth="0.6" />
                        </g>
                    ))}
                </g>
            ))}
    </svg>
);

const VietnamMap = () => {
    const motion = !reduced();
    return (
        <svg viewBox={MAP_VIEWBOX} className="w-full h-full overflow-visible" role="img" aria-label="Bản đồ Việt Nam với quần đảo Hoàng Sa và Trường Sa">
            <defs>
                <linearGradient id="vnFill" x1="0" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.55" />
                    <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.30" />
                    <stop offset="100%" stopColor="#1e40af" stopOpacity="0.55" />
                </linearGradient>
                <pattern id="vnDots" width="5" height="5" patternUnits="userSpaceOnUse">
                    <circle cx="1.2" cy="1.2" r="0.75" fill="#a5f3fc" />
                </pattern>
                <clipPath id="vnClip">{VN_PATHS.map((d) => <path key={d.slice(0, 24)} d={d} />)}</clipPath>
                <linearGradient id="vnScan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#67e8f9" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#67e8f9" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#67e8f9" stopOpacity="0" />
                </linearGradient>
                <filter id="vnGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="b" />
                    <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
            </defs>

            {/* Lãnh thổ */}
            <g filter="url(#vnGlow)">
                {VN_PATHS.map((d) => <path key={d.slice(0, 24)} d={d} fill="url(#vnFill)" stroke="#7dd3fc" strokeWidth="1.1" strokeLinejoin="round" />)}
            </g>
            <rect width="100%" height="100%" fill="url(#vnDots)" opacity="0.35" clipPath="url(#vnClip)" />
            {motion && (
                <g clipPath="url(#vnClip)">
                    <rect x="0" y="-70" width="100%" height="70" fill="url(#vnScan)" className="vn-scan" />
                </g>
            )}

            {VN_ISLANDS.filter((i) => i.g === 'ven-bo').map((i) => (
                <circle key={`${i.x}-${i.y}`} cx={i.x} cy={i.y} r="1.3" fill="#a5f3fc" />
            ))}

            {/* Tỉnh, thành: chấm sáng tĩnh */}
            {CITY_POINTS.map(([x, y]) => (
                <g key={`${x}-${y}`}>
                    <circle cx={x} cy={y} r="4.2" fill="#67e8f9" opacity="0.22" />
                    <circle cx={x} cy={y} r="2.4" fill="#e0f7ff" />
                </g>
            ))}
        </svg>
    );
};

/* ===================== Cán cân công lý dựng từ dãy số nhị phân ===================== */

// Khung 345 × 472 (trùng tỉ lệ bản đồ để giữ nguyên bố cục)
const SC = 172.5;
const HUB = 104;
const PANS = [28, 317];
const PAN_Y = 262;

// Hình khối cổ điển; kind: body | gold | shaft | pan
const SCALE_PARTS = [
    // Mũi giáo trên đỉnh, quả cầu nhỏ, cổ trụ
    { kind: 'gold', d: `M${SC},4 C${SC + 11},20 ${SC + 12},34 ${SC},48 C${SC - 12},34 ${SC - 11},20 ${SC},4 Z` },
    { kind: 'gold', d: `M${SC - 8},56 a8,8 0 1,0 16,0 a8,8 0 1,0 -16,0 Z` },
    { kind: 'body', d: `M${SC - 6},63 L${SC + 6},63 L${SC + 7},82 L${SC - 7},82 Z` },
    // Đòn cân dày, cong nhẹ
    { kind: 'body', d: `M18,118 Q${SC},72 327,118 L327,133 Q${SC},99 18,133 Z` },
    // Trục tâm: vành vàng + lõi
    { kind: 'gold', d: `M${SC - 27},${HUB} a27,27 0 1,0 54,0 a27,27 0 1,0 -54,0 Z M${SC - 20},${HUB} a20,20 0 1,0 40,0 a20,20 0 1,0 -40,0 Z`, rule: 'evenodd' },
    { kind: 'body', d: `M${SC - 17},${HUB} a17,17 0 1,0 34,0 a17,17 0 1,0 -34,0 Z` },
    // Đầu trụ kiểu cổ điển có cuộn hai bên
    { kind: 'body', d: `M${SC - 30},128 L${SC + 30},128 Q${SC + 38},128 ${SC + 38},135 Q${SC + 38},142 ${SC + 30},142 L${SC - 30},142 Q${SC - 38},142 ${SC - 38},135 Q${SC - 38},128 ${SC - 30},128 Z` },
    { kind: 'body', d: `M${SC - 20},142 L${SC + 20},142 L${SC + 16},151 L${SC - 16},151 Z` },
    // Thân trụ tròn, thuôn
    { kind: 'shaft', d: `M${SC - 16},151 L${SC + 16},151 L${SC + 21},360 L${SC - 21},360 Z` },
    // Vành vàng giữa thân
    { kind: 'gold', d: `M${SC - 21},248 L${SC + 21},248 L${SC + 21},257 L${SC - 21},257 Z` },
    // Bệ cổ điển nhiều tầng
    { kind: 'body', d: `M${SC - 26},360 L${SC + 26},360 L${SC + 26},368 L${SC - 26},368 Z` },
    { kind: 'body', d: `M${SC - 36},368 L${SC + 36},368 Q${SC + 44},368 ${SC + 44},376 Q${SC + 44},384 ${SC + 36},384 L${SC - 36},384 Q${SC - 44},384 ${SC - 44},376 Q${SC - 44},368 ${SC - 36},368 Z` },
    { kind: 'body', d: `M${SC - 64},384 L${SC + 64},384 L${SC + 70},400 L${SC - 70},400 Z` },
    { kind: 'gold', d: `M${SC - 72},400 L${SC + 72},400 L${SC + 72},405 L${SC - 72},405 Z` },
    { kind: 'body', d: `M${SC - 90},405 L${SC + 90},405 L${SC + 96},422 L${SC - 96},422 Z` },
    { kind: 'body', d: `M${SC - 112},422 L${SC + 112},422 L${SC + 112},438 L${SC - 112},438 Z` },
    // Đầu đòn, móc treo, đĩa cân
    ...PANS.flatMap((x) => [
        { kind: 'gold', d: `M${x - 10},125 a10,10 0 1,0 20,0 a10,10 0 1,0 -20,0 Z` },
        { kind: 'body', d: `M${x - 2.5},135 L${x + 2.5},135 L${x + 2.5},146 L${x - 2.5},146 Z` },
        { kind: 'gold', d: `M${x - 7},153 a7,7 0 1,0 14,0 a7,7 0 1,0 -14,0 Z M${x - 3},153 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0 Z`, rule: 'evenodd' },
        { kind: 'pan', d: `M${x - 52},${PAN_Y - 6} L${x + 52},${PAN_Y - 6} Q${x + 55},${PAN_Y - 6} ${x + 55},${PAN_Y - 1} Q${x + 55},${PAN_Y + 4} ${x + 52},${PAN_Y + 4} L${x - 52},${PAN_Y + 4} Q${x - 55},${PAN_Y + 4} ${x - 55},${PAN_Y - 1} Q${x - 55},${PAN_Y - 6} ${x - 52},${PAN_Y - 6} Z` },
        { kind: 'pan', d: `M${x - 50},${PAN_Y + 4} C${x - 42},${PAN_Y + 52} ${x + 42},${PAN_Y + 52} ${x + 50},${PAN_Y + 4} Z` },
    ]),
];
// Dây xích: chuỗi số dọc theo đường từ móc xuống vành đĩa
const SCALE_CHAINS = PANS.flatMap((x) => [[x, 160, x - 50, PAN_Y - 7], [x, 160, x + 50, PAN_Y - 7], [x, 160, x, PAN_Y - 7, true]]);

// Chuỗi nhị phân từ câu "THUONG TON PHAP LUAT"
const BITS = Array.from('THUONG TON PHAP LUAT ').flatMap((c) => c.charCodeAt(0).toString(2).padStart(8, '0').split(''));
const BIT_COLORS = { body: '125,211,252', shaft: '125,211,252', pan: '125,211,252', chain: '165,243,252', gold: '255,214,107' };

const BinaryScaleCanvas = () => {
    const box = useRef(null);
    const cvs = useRef(null);

    useEffect(() => {
        const el = box.current; const canvas = cvs.current;
        if (!el || !canvas) return undefined;
        const ctx = canvas.getContext('2d');
        const still = reduced();
        let pts = []; let s = 1; let ox = 0; let w = 0; let h = 0; let raf; let offset = 0; let lastShift = 0;

        const build = () => {
            const r = el.getBoundingClientRect();
            w = r.width; h = r.height; s = h / 472; ox = (w - 345 * s) / 2;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
            canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const probe = document.createElement('canvas').getContext('2d');
            probe.setTransform(s, 0, 0, s, ox, 0);
            const parts = SCALE_PARTS.map((p) => ({ ...p, path: new Path2D(p.d) }));
            const hit = (x, y) => {
                let kind = null;
                for (const p of parts) if (probe.isPointInPath(p.path, x, y, p.rule || 'nonzero')) kind = p.kind;
                return kind;
            };
            const cw = 4.5; const ch = 6.1;
            const next = [];
            for (let y = ch / 2; y < h; y += ch) {
                for (let x = cw / 2; x < w; x += cw) {
                    const kind = hit(x, y);
                    if (!kind) continue;
                    const edge = !hit(x - cw, y) || !hit(x + cw, y) || !hit(x, y - ch) || !hit(x, y + ch);
                    let b = 0.55;
                    if (kind === 'shaft') {
                        const u = ((x - ox) / s - SC) / 20;
                        const flute = Math.abs(Math.abs(u) - 0.45) < 0.08 || Math.abs(u) < 0.05;
                        b = (0.35 + 0.55 * Math.cos(u * Math.PI / 2.2)) * (flute ? 0.45 : 1);
                    } else if (kind === 'pan') {
                        b = 0.45 + 0.3 * Math.max(0, 1 - Math.abs((y / s) - PAN_Y) / 40);
                    } else if (kind === 'gold') b = 0.85;
                    next.push({ x, y, kind, b: edge ? 1 : b, edge, ph: Math.random() * Math.PI * 2 });
                }
            }
            SCALE_CHAINS.forEach(([x1, y1, x2, y2, back]) => {
                const len = Math.hypot(x2 - x1, y2 - y1) * s; const n = Math.floor(len / 6);
                for (let i = 0; i <= n; i++) {
                    const t = i / n;
                    next.push({ x: ox + (x1 + (x2 - x1) * t) * s, y: (y1 + (y2 - y1) * t) * s, kind: 'chain', b: back ? 0.35 : 0.9, edge: false, ph: Math.random() * 6.28 });
                }
            });
            next.sort((a, b2) => (a.kind < b2.kind ? -1 : 1));
            pts = next;
        };

        const draw = (now) => {
            ctx.clearRect(0, 0, w, h);
            // Khối nền mờ để cán cân có độ dày
            ctx.save(); ctx.translate(ox, 0); ctx.scale(s, s);
            ctx.fillStyle = 'rgba(30,64,175,0.30)';
            ctx.strokeStyle = 'rgba(125,211,252,0.35)'; ctx.lineWidth = 0.6;
            SCALE_PARTS.forEach((p) => { const path = new Path2D(p.d); ctx.fill(path, p.rule || 'nonzero'); ctx.stroke(path); });
            ctx.restore();

            const fs = 6.3;
            ctx.font = `600 ${fs}px Consolas, "Courier New", monospace`;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            const t = now / 1000;
            const scanY = still ? -999 : (((now % 5200) / 5200) * (h + 160)) - 80;
            let cur = '';
            for (let i = 0; i < pts.length; i++) {
                const p = pts[i];
                const tw = still ? 1 : 0.72 + 0.28 * Math.sin(t * 1.6 + p.ph);
                const d = Math.abs(p.y - scanY);
                const boost = d < 36 ? 1 - d / 36 : 0;
                const col = boost > 0.35 ? '224,247,255' : BIT_COLORS[p.kind];
                if (col !== cur) { ctx.fillStyle = `rgb(${col})`; cur = col; }
                ctx.globalAlpha = Math.min(1, p.b * tw + boost * 0.6);
                ctx.fillText(BITS[(i + offset) % BITS.length], p.x, p.y);
            }
            ctx.globalAlpha = 1;
        };

        const loop = (now) => {
            if (now - lastShift > 140) { offset = (offset + 1) % BITS.length; lastShift = now; }
            draw(now);
            raf = requestAnimationFrame(loop);
        };

        build();
        if (still) draw(0); else raf = requestAnimationFrame(loop);
        const ro = new ResizeObserver(() => { build(); if (still) draw(0); });
        ro.observe(el);
        return () => { cancelAnimationFrame(raf); ro.disconnect(); };
    }, []);

    return (
        <div ref={box} className="absolute inset-y-0" style={{ left: '-14%', right: '-14%' }}>
            <canvas ref={cvs} className="absolute inset-0" style={{ filter: 'drop-shadow(0 0 3px rgba(56,189,248,0.75)) drop-shadow(0 0 12px rgba(37,99,235,0.45))' }} />
        </div>
    );
};

const RAYS = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2; const len = i % 2 ? 92 : 132; const wdt = 0.035;
    return `M${SC},${HUB} L${SC + Math.cos(a - wdt) * len},${HUB + Math.sin(a - wdt) * len} L${SC + Math.cos(a + wdt) * len},${HUB + Math.sin(a + wdt) * len} Z`;
});
const RING_R = 124;
const RING_TEXT = BITS.join('').repeat(3).slice(0, 190);
const SPARKS = [[34, 60], [312, 52], [-36, 178], [382, 190], [96, 30], [252, 22], [30, 372], [316, 380]];

const BinaryScaleDecor = () => (
    <svg viewBox={MAP_VIEWBOX} className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <defs>
            <radialGradient id="bsRay" cx={SC} cy={HUB} r="140" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.16" />
                <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bsFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7dd3fc" stopOpacity="0.7" />
                <stop offset="0.8" stopColor="#7dd3fc" stopOpacity="0.08" />
                <stop offset="1" stopColor="#7dd3fc" stopOpacity="0" />
            </linearGradient>
            <path id="bsRingPath" d={`M${SC},${HUB - RING_R} a${RING_R},${RING_R} 0 1,1 -0.01,0`} />
        </defs>
        <style>{`
            .bs-rot { transform-box: view-box; transform-origin: ${SC}px ${HUB}px; animation: bsRot 90s linear infinite; }
            .bs-rot-rev { transform-box: view-box; transform-origin: ${SC}px ${HUB}px; animation: bsRot 140s linear infinite reverse; }
            @keyframes bsRot { to { transform: rotate(360deg); } }
            .bs-spark { transform-box: fill-box; transform-origin: center; animation: bsSpark 3.2s ease-in-out infinite; }
            @keyframes bsSpark { 0%,100% { opacity: .15; transform: scale(.6); } 50% { opacity: 1; transform: scale(1); } }
            .bs-holo { animation: bsHolo 6s linear infinite; }
            @keyframes bsHolo { to { stroke-dashoffset: -120; } }
            @media (prefers-reduced-motion: reduce) { .bs-rot, .bs-rot-rev, .bs-spark, .bs-holo { animation: none; } }
        `}</style>

        {/* Hào quang tia sáng sau trục */}
        <g fill="url(#bsRay)">{RAYS.map((d) => <path key={d} d={d} />)}</g>

        {/* Vòng chữ số nhị phân và vạch chia xoay chậm */}
        <g className="bs-rot">
            <text fontSize="6.4" fontFamily="Consolas, monospace" fill="#7dd3fc" fillOpacity="0.55" letterSpacing="0.6">
                <textPath href="#bsRingPath">{RING_TEXT}</textPath>
            </text>
        </g>
        <g className="bs-rot-rev" stroke="url(#bsFade)" fill="none">
            <circle cx={SC} cy={HUB} r={RING_R - 9} strokeWidth="0.8" strokeDasharray="1.5 5" />
            <circle cx={SC} cy={HUB} r={RING_R + 9} strokeWidth="0.6" />
        </g>

        {/* Bệ phát sáng dạng hologram */}
        <ellipse cx={SC} cy="446" rx="150" ry="13" fill="#38bdf8" opacity="0.1" />
        <ellipse cx={SC} cy="446" rx="134" ry="10" fill="none" stroke="#67e8f9" strokeOpacity="0.55" strokeWidth="0.9" strokeDasharray="10 6" className="bs-holo" />
        <ellipse cx={SC} cy="450" rx="162" ry="15" fill="none" stroke="#67e8f9" strokeOpacity="0.25" strokeWidth="0.7" strokeDasharray="3 7" className="bs-holo" />

        {/* Điểm lấp lánh */}
        {SPARKS.map(([x, y], i) => (
            <path key={`${x}-${y}`} d={`M${x},${y - 6} L${x + 1.4},${y - 1.4} L${x + 6},${y} L${x + 1.4},${y + 1.4} L${x},${y + 6} L${x - 1.4},${y + 1.4} L${x - 6},${y} L${x - 1.4},${y - 1.4} Z`} fill="#ffe9a8" className="bs-spark" style={{ animationDelay: `${i * 0.45}s` }} />
        ))}
    </svg>
);

const JusticeScale = () => (
    <div className="relative w-full h-full" role="img" aria-label="Cán cân công lý dựng từ dãy số nhị phân – biểu tượng thượng tôn pháp luật">
        <BinaryScaleDecor />
        <BinaryScaleCanvas />
    </div>
);

/* ===================== Vòng quỹ đạo 3D các hệ thống ===================== */

const ORBIT_SLUGS = [
    'cong-phap-luat-quoc-gia',
    'he-thong-giai-quyet-thu-tuc-hanh-chinh',
    'co-so-du-lieu-ho-tich-dien-tu',
    'du-lieu-thi-hanh-an-dan-su',
    'dang-ky-giao-dich-bao-dam-truc-tuyen',
    'co-so-du-lieu-quoc-gia-ve-phap-luat',
    'he-thong-ioc',
    'ai-phap-luat',
    'cong-du-lieu-mo',
];
// Mục cuối: "Các hệ thống khác" dẫn tới trang danh sách đầy đủ
const MORE_ITEM = { slug: 'he-thong', short: 'Các hệ thống khác', name: 'Danh sách hệ thống thông tin', more: true };
const ORBIT_ITEMS = [...ORBIT_SLUGS.map((s) => SOFTWARE.find((x) => x.slug === s)).filter(Boolean), MORE_ITEM];
// Logo đơn vị chủ quản (nguồn: mục "Cổng trang thành phần" trên moj.gov.vn)
const LOGO_DIR = '/images/chuyen-doi-so/don-vi';
const UNITS = {
    btp: { name: 'Bộ Tư pháp', logo: `${LOGO_DIR}/bo-tu-phap.png` },
    hctp: { name: 'Cục Hành chính tư pháp', logo: `${LOGO_DIR}/cuc-hanh-chinh-tu-phap.png` },
    thads: { name: 'Cục Quản lý thi hành án dân sự', logo: `${LOGO_DIR}/cuc-quan-ly-thads.png` },
    dkgd: { name: 'Cục Đăng ký GDBĐ và BTNN', logo: `${LOGO_DIR}/cuc-dang-ky-gdbd.png` },
    cntt: { name: 'Cục Công nghệ thông tin', logo: `${LOGO_DIR}/cuc-cong-nghe-thong-tin.png` },
};
const ORBIT_UNIT = {
    'he-thong-giai-quyet-thu-tuc-hanh-chinh': 'btp',
    'co-so-du-lieu-ho-tich-dien-tu': 'hctp',
    'du-lieu-thi-hanh-an-dan-su': 'thads',
    'dang-ky-giao-dich-bao-dam-truc-tuyen': 'dkgd',
    'co-so-du-lieu-quoc-gia-ve-phap-luat': 'btp',
    'he-thong-ioc': 'cntt',
    'ai-phap-luat': 'btp',
    'cong-du-lieu-mo': 'btp',
};

const OrbitBadge = React.forwardRef(({ item, onEnter, onLeave }, ref) => {
    const unit = UNITS[ORBIT_UNIT[item.slug]] || UNITS.btp;
    const { base } = useCds();
    if (item.more) {
        return (
            <Link
                ref={ref}
                to={`${base}/he-thong`}
                className="cds-orbit-badge cds-keep absolute left-0 top-0 group will-change-transform outline-none"
                aria-label={`Các hệ thống khác – xem tất cả ${SOFTWARE.length} hệ thống`}
                onMouseEnter={onEnter}
                onMouseLeave={onLeave}
                onFocus={onEnter}
                onBlur={onLeave}
            >
                <span className="cds-orbit-pill flex items-center gap-2.5 rounded-full border border-[#ffd66b]/60 bg-[#081a52] pl-1 pr-4 py-1 shadow-[0_10px_28px_-12px_rgba(0,0,0,0.9)] whitespace-nowrap">
                    <span className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-[#051440] shadow-[0_0_0_1.5px_rgba(255,214,107,0.55)]" style={{ background: 'linear-gradient(135deg, #ffe58a, #ffc219 55%, #f59e0b)' }}>
                        <LayoutGrid size={17} strokeWidth={2.4} />
                    </span>
                    <span className="leading-tight">
                        <span className="block text-[12.5px] font-semibold text-white">{item.short}</span>
                        <span className="flex items-center gap-1 text-[10px] text-[#ffd66b]">Xem tất cả {SOFTWARE.length} hệ thống <ArrowRight size={10} /></span>
                    </span>
                </span>
            </Link>
        );
    }
    return (
        <Link
            ref={ref}
            to={`${base}/${item.slug}`}
            className="cds-orbit-badge cds-keep absolute left-0 top-0 group will-change-transform outline-none"
            aria-label={`${item.name} – ${unit.name}`}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            onFocus={onEnter}
            onBlur={onLeave}
        >
            <span className="cds-orbit-pill flex items-center gap-2.5 rounded-full border border-[#ffd66b]/30 bg-[#081a52] pl-1 pr-4 py-1 shadow-[0_10px_28px_-12px_rgba(0,0,0,0.9)] whitespace-nowrap">
                <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 p-[3px] shadow-[0_0_0_1.5px_rgba(255,214,107,0.55)]">
                    <img src={unit.logo} alt="" className="w-full h-full object-contain" loading="lazy" />
                </span>
                <span className="leading-tight">
                    <span className="block text-[12.5px] font-semibold text-white">{item.short}</span>
                    <span className="block text-[10px] text-[#d2def3]">{unit.name}</span>
                </span>
            </span>
        </Link>
    );
});
OrbitBadge.displayName = 'OrbitBadge';

/* Thẻ thông tin nổi khi rê chuột vào một hệ thống */
const SystemPopover = React.forwardRef(({ item, below, onEnter, onLeave }, ref) => {
    const unit = UNITS[ORBIT_UNIT[item.slug]] || UNITS.btp;
    const { base, noMetrics } = useCds();
    const metrics = noMetrics ? [] : item.metrics.slice(0, 2);
    return (
        <div ref={ref} className="absolute left-0 top-0 z-[80] w-[330px] pointer-events-auto" onMouseEnter={onEnter} onMouseLeave={onLeave}>
            <div
                className={`rounded-2xl border border-[#ffd66b]/35 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95),0_0_40px_-12px_rgba(255,194,25,0.35)] backdrop-blur-xl ${below ? 'cds-pop-in-down' : 'cds-pop-in-up'}`}
                style={{ background: 'var(--cds-pop-bg)' }}
            >
                <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 p-1 shadow-[0_0_0_2px_rgba(255,214,107,0.6)]">
                        <img src={unit.logo} alt={unit.name} className="w-full h-full object-contain" />
                    </span>
                    <div className="min-w-0">
                        <Link
                            to={`${base}/${item.slug}`}
                            className="cds-pop-title block text-[14.5px] font-semibold text-white leading-snug line-clamp-2 underline-offset-4 decoration-[#ffc219]/70 hover:underline transition-colors"
                        >
                            {item.name}
                        </Link>
                        <p className="text-[11.5px] text-[#d2def3] mt-0.5">{unit.name}</p>
                    </div>
                </div>
                <p className="text-[12.5px] leading-relaxed text-[#e4ecf6] mt-3 line-clamp-2">{item.summary}</p>
                {metrics.length > 0 ? (
                    <div className={`grid ${metrics.length > 1 ? 'grid-cols-2' : 'grid-cols-1'} gap-2 mt-3`}>
                        {metrics.map((m) => (
                            <div key={m.label} className="rounded-xl bg-white/[0.05] border border-white/[0.07] px-3 py-2.5">
                                <p className="text-[18px] font-bold leading-none" style={{ color: 'var(--cds-gold)' }}>{m.value}</p>
                                <p className="text-[11px] leading-snug text-white/90 mt-1.5 line-clamp-2">{m.label}</p>
                                {m.note && <p className="text-[10px] text-[#d2def3]/80 mt-1">{m.note}</p>}
                            </div>
                        ))}
                    </div>
                ) : !noMetrics && (
                    <p className="mt-3 rounded-xl border border-dashed border-white/15 px-3 py-2.5 text-[11.5px] text-[#d2def3]">Số liệu vận hành đang được tổng hợp</p>
                )}
            </div>
        </div>
    );
});
SystemPopover.displayName = 'SystemPopover';

export const VietnamHero = ({ visual = 'map' }) => {
    const wrap = useRef(null);
    const refs = useRef([]);
    const popRef = useRef(null);
    const activeRef = useRef(null);
    const leaveTimer = useRef(null);
    const [active, setActive] = useState(null);
    const [below, setBelow] = useState(false);
    const belowRef = useRef(false);

    const enter = (i) => () => {
        clearTimeout(leaveTimer.current);
        activeRef.current = i;
        setActive(i);
    };
    const keep = () => clearTimeout(leaveTimer.current);
    const leave = () => {
        clearTimeout(leaveTimer.current);
        leaveTimer.current = setTimeout(() => { activeRef.current = null; setActive(null); }, 160);
    };

    useEffect(() => {
        const n = ORBIT_ITEMS.length;
        const pop = new Array(n).fill(0);
        let dim = 0; let speed = 1;
        const still = reduced();
        let raf; let t = 0.3; let last = performance.now();

        const loop = (now) => {
            const dt = Math.min(now - last, 60); last = now;
            const el = wrap.current;
            if (el) {
                const act = activeRef.current;
                // Giảm tốc / tăng tốc mượt khi dừng – chạy lại
                speed += ((act == null ? 1 : 0) - speed) * 0.06;
                if (!still) t += dt * (Math.PI * 2 / 46000) * speed;
                dim += ((act == null ? 0 : 1) - dim) * 0.12;

                const w = el.clientWidth; const h = el.clientHeight;
                const cx = w * 0.55; const cy = h * 0.56;
                const rx = w * 0.40; const ry = h * 0.15;
                refs.current.forEach((b, i) => {
                    if (!b) return;
                    pop[i] += ((act === i ? 1 : 0) - pop[i]) * 0.16;
                    const a = t + (i / n) * Math.PI * 2;
                    const depth = Math.sin(a);
                    const x = cx + Math.cos(a) * rx;
                    const y = cy + depth * ry - pop[i] * 10;
                    const s = (0.78 + (depth + 1) * 0.13) * (1 + pop[i] * 0.22);
                    let op = 0.45 + (depth + 1) * 0.275;
                    op = op * (1 - 0.6 * dim * (1 - pop[i])) + (1 - op) * pop[i];
                    b.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${s.toFixed(3)})`;
                    // Lớp hiển thị theo độ sâu: mục ở chính giữa phía trước nằm trên cùng (vẫn dưới lớp quần đảo z-35)
                    b.style.zIndex = pop[i] > 0.05 ? '70' : String(depth > 0 ? 20 + Math.round(depth * 14) : 1 + Math.round((depth + 1) * 8));
                    b.style.opacity = op.toFixed(3);
                    b.style.filter = depth < -0.2 && pop[i] < 0.5 ? 'blur(0.6px)' : 'none';
                    b.dataset.active = act === i ? '1' : '0';

                    // Thẻ thông tin bám theo hệ thống đang chọn
                    if (act === i && popRef.current) {
                        const isBelow = y < h * 0.42;
                        if (isBelow !== belowRef.current) { belowRef.current = isBelow; setBelow(isBelow); }
                        const px = Math.min(Math.max(x, 150), w - 90);
                        popRef.current.style.transform = isBelow
                            ? `translate(${px}px, ${y + 32}px) translate(-50%, 0)`
                            : `translate(${px}px, ${y - 32}px) translate(-50%, -100%)`;
                    }
                });
            }
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => { cancelAnimationFrame(raf); clearTimeout(leaveTimer.current); };
    }, []);

    const activeItem = active != null ? ORBIT_ITEMS[active] : null;

    return (
        <div ref={wrap} className="relative w-[460px] h-[470px] lg:w-[520px] lg:h-[clamp(380px,56vh,500px)] mx-auto">
            {/* Hào quang sau bản đồ */}
            <div className="absolute left-[55%] top-[48%] -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full cds-glow" style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.32), rgba(37,99,235,0.18) 45%, transparent 70%)', filter: 'blur(30px)' }} />

            {/* Vành quỹ đạo: nửa sau */}
            <svg className="absolute inset-0 w-full h-full z-[4] pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <ellipse cx="55" cy="56" rx="40" ry="15" fill="none" stroke="rgba(125,211,252,0.35)" strokeWidth="0.25" vectorEffect="non-scaling-stroke" strokeDasharray="2 3" />
            </svg>

            {/* Bản đồ */}
            <div className={`absolute left-[55%] top-0 -translate-x-1/2 h-full aspect-[345/472] z-10 pointer-events-none transition-opacity duration-500 ${activeItem ? 'opacity-60' : 'opacity-100'}`}>
                {visual === 'scale' ? <JusticeScale /> : <VietnamMap />}
            </div>
            {visual !== 'scale' && (
                <div className={`absolute left-[55%] top-0 -translate-x-1/2 h-full aspect-[345/472] z-[35] pointer-events-none transition-opacity duration-500 ${activeItem ? 'opacity-60' : 'opacity-100'}`}>
                    <ArchipelagoLayer />
                </div>
            )}

            {/* Vành quỹ đạo: nửa trước */}
            <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <linearGradient id="orbFront" x1="0" x2="1">
                        <stop offset="0" stopColor="#67e8f9" stopOpacity="0" />
                        <stop offset="0.5" stopColor="#ffc219" stopOpacity="0.9" />
                        <stop offset="1" stopColor="#67e8f9" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d="M15,56 A40,15 0 0,0 95,56" fill="none" stroke="url(#orbFront)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
            </svg>

            {ORBIT_ITEMS.map((it, i) => (
                <OrbitBadge key={it.slug} item={it} onEnter={enter(i)} onLeave={leave} ref={(el) => { refs.current[i] = el; }} />
            ))}

            {activeItem && !activeItem.more && (
                <SystemPopover key={activeItem.slug} ref={popRef} item={activeItem} below={below} onEnter={keep} onLeave={leave} />
            )}
        </div>
    );
};
