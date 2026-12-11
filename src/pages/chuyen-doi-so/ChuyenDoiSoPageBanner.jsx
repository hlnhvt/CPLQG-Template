import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { C, ParticleNetwork, titleGradient } from './ChuyenDoiSoShared';
import { DrumBackdrop } from './ChuyenDoiSoHero';

/* Banner đầu trang danh sách: cùng phong cách hero (trống đồng mờ, lưới, mạng hạt, vầng sáng) */
export default function PageBanner({ crumbs = [], title, desc, children, wide = false }) {
    return (
        <section className="relative overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'var(--cds-hero-glow)' }} />
            <DrumBackdrop />
            <div className="absolute inset-0 cds-grid-bg pointer-events-none" />
            <ParticleNetwork />
            <div className="absolute inset-x-0 bottom-0 h-16 pointer-events-none" style={{ background: `linear-gradient(180deg, transparent, ${C.bg})` }} />

            <div className={`relative container mx-auto px-4 ${wide ? 'max-w-[1280px]' : 'max-w-[1100px]'}`}>
                <nav className="flex flex-wrap items-center gap-1.5 text-[13px] pt-5" style={{ color: C.meta }}>
                    {crumbs.map((c, i) => (
                        <React.Fragment key={c.label}>
                            {i > 0 && <ChevronRight size={14} className="opacity-60" />}
                            {c.to ? <Link to={c.to} className="hover:underline">{c.label}</Link> : <span style={{ color: C.text }}>{c.label}</span>}
                        </React.Fragment>
                    ))}
                </nav>
                <div className="pt-6 pb-9 md:pt-8 md:pb-11 max-w-[760px] cds-in">
                    <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em]" style={{ color: C.gold }}>
                        <span className="w-6 h-px" style={{ background: C.gold }} /> Chuyển đổi số
                    </span>
                    <h1 className="mt-2 text-[32px] md:text-[42px] font-semibold leading-[1.1] tracking-tight" style={titleGradient}>{title}</h1>
                    {desc && <p className="mt-3 text-[16px] leading-relaxed" style={{ color: C.text, textWrap: 'pretty' }}>{desc}</p>}
                    {children}
                </div>
            </div>
        </section>
    );
}
