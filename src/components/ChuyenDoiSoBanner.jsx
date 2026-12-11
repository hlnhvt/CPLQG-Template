import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';

// Đường kẻ trang trí hai bên tiêu đề: vạch mảnh + hạt thoi vàng
const Ornament = ({ flip = false }) => (
    <span className={`hidden sm:flex items-center gap-1.5 shrink-0 ${flip ? 'flex-row-reverse' : ''}`} aria-hidden="true">
        <span className={`h-px w-14 md:w-24 ${flip ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-transparent to-[#ffd66b]/80`} />
        <span className="w-1.5 h-1.5 rotate-45 bg-[#ffd66b]/70" />
        <span className="w-2.5 h-2.5 rotate-45 border border-[#ffd66b] bg-[#ffc219]/30 shadow-[0_0_10px_rgba(255,194,25,0.8)]" />
    </span>
);

/* Banner ngang trên trang chủ dẫn tới chuyên mục Chuyển đổi số */
export default function ChuyenDoiSoBanner() {
    return (
        <Link
            to="/chuyen-doi-so"
            aria-label="Chuyển đổi số trong Xây dựng và Thi hành pháp luật – xem chuyên mục"
            className="cdsb group relative block overflow-hidden rounded-2xl border border-[#1e3a8a]/40 shadow-[0_20px_50px_-25px_rgba(5,20,64,0.8)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_-25px_rgba(5,20,64,0.95)]"
            style={{ background: 'radial-gradient(120% 160% at 50% 0%, #0f3a96 0%, #0a2466 45%, #051440 100%)' }}
        >
            <style>{`
                .cdsb-drum { animation: cdsbSpin 120s linear infinite; }
                @keyframes cdsbSpin { to { rotate: 360deg; } }
                .cdsb-shine { position: absolute; inset: 0; pointer-events: none; transform: translateX(-120%);
                    background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,.13) 50%, transparent 65%); }
                .cdsb:hover .cdsb-shine { transform: translateX(120%); transition: transform 1.3s ease; }
                .cdsb-title { background-image: linear-gradient(90deg, #ffe9a8, #ffc219 30%, #fff3c4 50%, #ffc219 70%, #ffe9a8);
                    background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent;
                    animation: cdsbGleam 6s ease-in-out infinite; }
                @keyframes cdsbGleam { 0%,100% { background-position: 0% 0; } 50% { background-position: 100% 0; } }
                .cdsb-go { opacity: 0; translate: -8px -50%; transition: opacity .4s ease, translate .4s ease; }
                .cdsb:hover .cdsb-go, .cdsb:focus-visible .cdsb-go { opacity: 1; translate: 0 -50%; }
                @media (prefers-reduced-motion: reduce) { .cdsb-drum, .cdsb-title { animation: none; } .cdsb:hover .cdsb-shine { transition: none; } }
            `}</style>

            {/* Nền: trống đồng ở giữa, vầng sáng, lưới chấm mờ dần ra hai bên */}
            <img src={DRUM_IMG} alt="" className="cdsb-drum absolute left-1/2 top-1/2 w-[760px] h-[760px] max-w-none opacity-[0.13] pointer-events-none" style={{ translate: '-50% -50%' }} />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(45% 90% at 50% 50%, rgba(56,189,248,0.22), transparent 70%), radial-gradient(30% 60% at 50% 100%, rgba(255,194,25,0.14), transparent 70%)' }} />
            <div className="absolute inset-0 opacity-25 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.3) 1px, transparent 1px)', backgroundSize: '18px 18px', WebkitMaskImage: 'linear-gradient(90deg, #000, transparent 35%, transparent 65%, #000)', maskImage: 'linear-gradient(90deg, #000, transparent 35%, transparent 65%, #000)' }} />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ffd66b]/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#67e8f9]/40 to-transparent" />
            <span className="cdsb-shine" aria-hidden="true" />

            <div className="relative flex items-center justify-center gap-4 md:gap-6 px-6 py-9 md:py-11 text-center">
                <Ornament />
                <h2 className="font-bold leading-[1.2] tracking-tight">
                    <span className="cdsb-title block text-[28px] md:text-[38px]">Chuyển đổi số</span>
                    <span className="block mt-1 text-[18px] md:text-[24px] font-semibold text-white/95">trong Xây dựng và Thi hành pháp luật</span>
                </h2>
                <Ornament flip />
            </div>

            {/* Mũi tên chỉ hiện khi rê chuột */}
            <span className="cdsb-go absolute right-6 md:right-8 top-1/2 w-11 h-11 rounded-full flex items-center justify-center text-[#051440]" style={{ background: 'linear-gradient(135deg, #ffe58a, #ffc219 55%, #f59e0b)', boxShadow: '0 8px 24px -8px rgba(255,194,25,0.8)' }} aria-hidden="true">
                <ArrowRight size={20} />
            </span>
        </Link>
    );
}
