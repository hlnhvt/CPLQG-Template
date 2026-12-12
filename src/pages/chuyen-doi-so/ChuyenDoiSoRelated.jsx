import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, HeartHandshake, Megaphone } from 'lucide-react';
import { C, Reveal, titleGradient } from './ChuyenDoiSoShared';

const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };
const GOLD = 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)';

// Các chuyên trang khác trên Cổng Pháp luật quốc gia: chỉ giới thiệu ngắn và dẫn đường, không sao chép nội dung
export const RELATED_SITES = [
    {
        key: 'tro-giup-phap-ly',
        title: 'Trợ giúp pháp lý',
        path: '/tro-giup-phap-ly',
        icon: HeartHandshake,
        desc: 'Chuyên trang cung cấp thông tin về trợ giúp pháp lý; người dân tra cứu tổ chức, người thực hiện trợ giúp pháp lý qua danh bạ điện tử.',
    },
    {
        key: 'ho-tro-phap-ly-doanh-nghiep',
        title: 'Hỗ trợ pháp lý cho doanh nghiệp',
        path: '/ho-tro-phap-ly-doanh-nghiep',
        icon: Briefcase,
        desc: 'Chuyên trang cung cấp thông tin pháp luật, tài liệu, biểu mẫu phục vụ doanh nghiệp; doanh nghiệp tiếp cận hỗ trợ pháp lý trên môi trường số.',
    },
    {
        key: 'pho-bien-giao-duc',
        title: 'Phổ biến, giáo dục pháp luật',
        path: '/pho-bien-giao-duc',
        icon: Megaphone,
        desc: 'Chuyên trang cung cấp thông tin, tài liệu phổ biến, giáo dục pháp luật, gắn với Đề án “Chuyển đổi số trong công tác phổ biến, giáo dục pháp luật giai đoạn 2025 – 2030”.',
    },
];

const RelatedCard = ({ site, delay }) => {
    const Icon = site.icon;
    return (
        <Reveal delay={delay} className="h-full">
            <Link
                to={site.path}
                className="cds-card group relative h-full flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/50"
                style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}
            >
                <span className="absolute -top-16 -right-16 w-44 h-44 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,194,25,0.14), transparent 70%)' }} aria-hidden="true" />
                <span className="relative w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: GOLD }}>
                    <Icon size={24} style={{ color: '#051440' }} />
                </span>
                <h3 className="relative mt-5 text-[19px] font-semibold leading-snug" style={{ color: C.text }}>{site.title}</h3>
                <p className="relative mt-2 text-[14.5px] leading-relaxed" style={{ color: C.meta }}>{site.desc}</p>
                <span className="relative mt-auto pt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: C.gold }}>
                    Truy cập chuyên trang <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
            </Link>
        </Reveal>
    );
};

/* ===================== Khối "Chuyên trang liên quan" trên trang chính ===================== */

export const RelatedSitesBlock = () => (
    <section id="chuyen-trang-lien-quan" className="pt-14 scroll-mt-6" aria-labelledby="cds-related-title">
        <div className="pb-3 mb-6 border-b" style={DIVIDER}>
            <h2 id="cds-related-title" className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight" style={titleGradient}>Chuyên trang liên quan</h2>
            <p className="mt-1 text-[14.5px]" style={{ color: C.meta }}>Các chuyên trang khác trên Cổng Pháp luật quốc gia có nội dung liên quan đến chuyển đổi số trong lĩnh vực pháp luật.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RELATED_SITES.map((s, i) => <RelatedCard key={s.key} site={s} delay={i * 70} />)}
        </div>
    </section>
);
