import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { C, Reveal, titleGradient } from './ChuyenDoiSoShared';

const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };

// Các chuyên trang liên quan: chỉ giới thiệu ngắn và dẫn đường, không sao chép nội dung.
// unit: đơn vị chủ quản. Phổ biến, giáo dục pháp luật: theo chân trang pbgdpl.moj.gov.vn (12/2026);
// hai chuyên trang còn lại chưa công bố đơn vị cấp Cục nên ghi Bộ Tư pháp. Logo: logo Bộ Tư pháp (chưa có logo riêng cấp Cục).
const BTP_LOGO = '/images/chuyen-doi-so/don-vi/bo-tu-phap.png';
const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';
export const RELATED_SITES = [
    {
        key: 'tro-giup-phap-ly',
        title: 'Trợ giúp pháp lý',
        href: '/tro-giup-phap-ly',
        unit: 'Bộ Tư pháp',
        logo: BTP_LOGO,
        desc: 'Chuyên trang cung cấp thông tin về chính sách, pháp luật và hoạt động trợ giúp pháp lý; hỗ trợ người dân tra cứu tổ chức, người thực hiện trợ giúp pháp lý qua danh bạ điện tử để kịp thời tiếp cận dịch vụ trợ giúp pháp lý theo quy định của pháp luật.',
    },
    {
        key: 'ho-tro-phap-ly-doanh-nghiep',
        title: 'Hỗ trợ pháp lý cho doanh nghiệp',
        href: '/ho-tro-phap-ly-doanh-nghiep',
        unit: 'Bộ Tư pháp',
        logo: BTP_LOGO,
        desc: 'Chuyên trang cung cấp thông tin pháp luật, tài liệu và biểu mẫu phục vụ hoạt động sản xuất, kinh doanh; tạo điều kiện để doanh nghiệp tiếp cận các hoạt động hỗ trợ pháp lý trên môi trường số một cách thuận lợi, kịp thời.',
    },
    {
        key: 'pho-bien-giao-duc',
        title: 'Phổ biến, giáo dục pháp luật',
        href: 'https://pbgdpl.moj.gov.vn/',
        external: true,
        unit: 'Cục Phổ biến, Giáo dục pháp luật và Trợ giúp pháp lý',
        logo: BTP_LOGO,
        desc: 'Chuyên trang cung cấp thông tin, tài liệu phổ biến, giáo dục pháp luật cho cơ quan, tổ chức và người dân; gắn với việc thực hiện Đề án “Chuyển đổi số trong công tác phổ biến, giáo dục pháp luật giai đoạn 2025 – 2030”.',
    },
];

// Liên kết nội bộ dùng Link; liên kết ngoài mở tab mới
export const SiteLink = ({ site, className, style, children }) => (site.external
    ? <a href={site.href} target="_blank" rel="noreferrer" className={className} style={style}>{children}</a>
    : <Link to={site.href} className={className} style={style}>{children}</Link>);

const RelatedCard = ({ site, delay }) => (
    <Reveal delay={delay} className="h-full">
        <SiteLink
            site={site}
            className="cds-card group relative h-full flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/50"
            style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}
        >
            <span className="absolute -top-16 -right-16 w-44 h-44 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,194,25,0.14), transparent 70%)' }} aria-hidden="true" />
            {/* Trống đồng trang trí (tĩnh) ở góc phải dưới */}
            <img src={DRUM_IMG} alt="" aria-hidden="true" className="cds-drum-img cds-rel-drum absolute -right-20 -bottom-24 w-[280px] h-[280px] max-w-none opacity-[0.16] pointer-events-none transition-opacity duration-300 group-hover:opacity-[0.24]" />
            <span className="relative flex items-center gap-3.5">
                <span className="w-14 h-14 rounded-full bg-white p-[3px] shrink-0 ring-2 ring-white/25 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)]">
                    <img src={site.logo} alt={`Logo ${site.unit}`} className="w-full h-full object-contain" />
                </span>
                <h3 className="text-[19px] font-semibold leading-snug" style={{ color: C.text }}>{site.title}</h3>
            </span>
            <p className="relative mt-4 text-[14.5px] leading-relaxed" style={{ color: C.meta }}>{site.desc}</p>
            <span className="relative mt-auto pt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: C.gold }}>
                Truy cập chuyên trang
                {site.external ? <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> : <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />}
            </span>
        </SiteLink>
    </Reveal>
);

/* ===================== Khối "Chuyên trang liên quan" trên trang chính ===================== */

export const RelatedSitesBlock = () => (
    <section id="chuyen-trang-lien-quan" className="pt-14 scroll-mt-6" aria-labelledby="cds-related-title">
        <style>{'.cds-light .cds-drum-img.cds-rel-drum { opacity: .14 !important; }'}</style>
        <div className="pb-3 mb-6 border-b" style={DIVIDER}>
            <h2 id="cds-related-title" className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight" style={titleGradient}>Chuyên trang liên quan</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RELATED_SITES.map((s, i) => <RelatedCard key={s.key} site={s} delay={i * 70} />)}
        </div>
    </section>
);
