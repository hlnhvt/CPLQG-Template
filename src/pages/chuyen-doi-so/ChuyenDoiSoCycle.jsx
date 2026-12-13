import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, ChevronDown, Database, Gavel, Landmark, Lightbulb, ListTree, PenLine, RefreshCw, ScanSearch } from 'lucide-react';
import { SOFTWARE } from '../../data/chuyenDoiSoData';
import { useCdsBase,
    C, CdsTheme, ChuyenDoiSoStyles, FONT, Reveal, themeVars, titleGradient, unitLogo, useCds, useSectionFont,
} from './ChuyenDoiSoShared';
import PageBanner from './ChuyenDoiSoPageBanner';
import { RELATED_SITES, SiteLink } from './ChuyenDoiSoRelated';

const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';
const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };
const GOLD = 'linear-gradient(135deg, #ffd85a, #ffc219 50%, #f59e0b)';

// Các khâu của chu trình xây dựng và thi hành pháp luật; systems: slug hệ thống trong SOFTWARE
const STAGES = [
    {
        title: 'Xây dựng chính sách',
        icon: Lightbulb,
        short: 'Cơ quan đề xuất chính sách đánh giá tác động dựa trên dữ liệu số; người dân, doanh nghiệp góp ý trực tuyến.',
        desc: 'Cơ quan đề xuất chính sách sử dụng dữ liệu thống kê, dữ liệu thực tiễn thi hành pháp luật để đánh giá tác động của chính sách. Người dân, doanh nghiệp tham gia góp ý đối với đề nghị xây dựng văn bản trên Cổng Pháp luật quốc gia.',
        systems: ['cong-phap-luat-quoc-gia', 'thong-ke-nganh-tu-phap', 'he-thong-ioc'],
    },
    {
        title: 'Soạn thảo, lấy ý kiến',
        icon: PenLine,
        short: 'Cơ quan soạn thảo lấy ý kiến rộng rãi trên môi trường điện tử; trí tuệ nhân tạo hỗ trợ phát hiện mâu thuẫn, chồng chéo.',
        desc: 'Cơ quan chủ trì soạn thảo xây dựng dự thảo văn bản và tổ chức lấy ý kiến rộng rãi trên môi trường điện tử. Trí tuệ nhân tạo hỗ trợ cơ quan soạn thảo tra cứu, đối chiếu quy định hiện hành, phát hiện nội dung mâu thuẫn, chồng chéo.',
        systems: ['cong-phap-luat-quoc-gia', 'tro-ly-ao-ra-soat-van-ban', 'co-so-du-lieu-quoc-gia-ve-phap-luat'],
    },
    {
        title: 'Thẩm định, ban hành',
        icon: Gavel,
        short: 'Cơ quan có thẩm quyền thẩm định, thông qua, ban hành văn bản; hồ sơ được xử lý, luân chuyển trên môi trường mạng.',
        desc: 'Cơ quan có thẩm quyền thẩm định, thẩm tra, xem xét, thông qua và ban hành văn bản. Hồ sơ, tài liệu được xử lý, luân chuyển trên môi trường mạng, bảo đảm công khai, minh bạch và rút ngắn thời gian xử lý.',
        systems: ['quan-ly-van-ban-dieu-hanh', 'chuyen-giong-noi-thanh-van-ban'],
    },
    {
        title: 'Công bố, tiếp cận pháp luật',
        icon: BookOpen,
        short: 'Văn bản được cập nhật kịp thời vào Cơ sở dữ liệu quốc gia về pháp luật; người dân tra cứu, hỏi đáp pháp luật miễn phí.',
        desc: 'Văn bản quy phạm pháp luật sau khi ban hành được cập nhật kịp thời, đầy đủ vào Cơ sở dữ liệu quốc gia về pháp luật. Người dân, doanh nghiệp tra cứu văn bản và hỏi đáp pháp luật miễn phí, mọi lúc, mọi nơi.',
        systems: ['co-so-du-lieu-quoc-gia-ve-phap-luat', 'cong-phap-luat-quoc-gia', 'ai-phap-luat'],
    },
    {
        title: 'Tổ chức thi hành',
        icon: Landmark,
        short: 'Cơ quan nhà nước cung cấp dịch vụ công trực tuyến; người dân, doanh nghiệp thực hiện thủ tục trên môi trường điện tử.',
        desc: 'Cơ quan nhà nước tổ chức thi hành pháp luật và cung cấp dịch vụ công trực tuyến. Người dân, doanh nghiệp thực hiện thủ tục hành chính, đăng ký biện pháp bảo đảm, đăng ký hộ tịch trên môi trường điện tử; công tác thi hành án dân sự được quản lý trên nền tảng số.',
        systems: ['he-thong-giai-quyet-thu-tuc-hanh-chinh', 'dang-ky-giao-dich-bao-dam-truc-tuyen', 'co-so-du-lieu-ho-tich-dien-tu', 'du-lieu-thi-hanh-an-dan-su'],
    },
    {
        title: 'Theo dõi, kiểm tra, rà soát',
        icon: ScanSearch,
        short: 'Cơ quan có thẩm quyền theo dõi tình hình thi hành, kiểm tra, rà soát văn bản dựa trên dữ liệu số.',
        desc: 'Cơ quan có thẩm quyền theo dõi tình hình thi hành pháp luật, kiểm tra, rà soát văn bản dựa trên dữ liệu số. Kết quả theo dõi, kiểm tra, rà soát được tổng hợp, phân tích làm căn cứ sửa đổi, bổ sung, hoàn thiện chính sách, pháp luật.',
        systems: ['tro-ly-ao-ra-soat-van-ban', 'he-thong-ioc', 'thong-ke-nganh-tu-phap'],
    },
];
const DATA_LAYER = {
    title: 'Dữ liệu và nền tảng số dùng chung',
    short: 'Dữ liệu được kết nối, chia sẻ liên thông và phục vụ tất cả các khâu của chu trình.',
    desc: 'Dữ liệu được kết nối, chia sẻ liên thông giữa các cơ quan nhà nước từ Trung ương đến địa phương; dữ liệu mở được công bố phục vụ nghiên cứu, phát triển sản phẩm, dịch vụ. Dữ liệu là nền tảng gắn kết các khâu, bảo đảm chu trình vận hành thống nhất, liên tục.',
    systems: ['nen-tang-chia-se-du-lieu-tu-phap', 'cong-du-lieu-mo', 'co-so-du-lieu-quoc-gia-ve-phap-luat'],
};
const LOOP_TEXT = 'Kết quả theo dõi, kiểm tra, rà soát là căn cứ hoàn thiện chính sách, pháp luật';
const BY_SLUG = Object.fromEntries(SOFTWARE.map((s) => [s.slug, s]));
const stageId = (i) => `khau-${i + 1}`;

const CYCLE_CSS = `
    .cds-cy-panel { background: radial-gradient(90% 70% at 50% 0%, rgba(56,132,255,0.28), transparent 70%), linear-gradient(165deg, #123590 0%, #0a1f5c 100%); }
    .cds-cy-dots { background-image: radial-gradient(rgba(255,255,255,.14) 1px, transparent 1px); background-size: 20px 20px;
        -webkit-mask-image: linear-gradient(180deg, #000, transparent 85%); mask-image: linear-gradient(180deg, #000, transparent 85%); }

    /* Đường dẫn giữa các khâu: nét đứt chạy theo chiều chu trình */
    .cds-cy-track { background: rgba(255,214,107,0.18); }
    .cds-cy-track::after { content: ''; position: absolute; inset: 0; background: repeating-linear-gradient(90deg, #ffd66b 0 12px, transparent 12px 24px); animation: cdsCyFlowX 1.4s linear infinite; opacity: .85; }
    .cds-cy-track.is-v::after { background: repeating-linear-gradient(180deg, #ffd66b 0 12px, transparent 12px 24px); animation-name: cdsCyFlowY; }
    @keyframes cdsCyFlowX { to { background-position: 24px 0; } }
    @keyframes cdsCyFlowY { to { background-position: 0 24px; } }
    .cds-cy-runner { animation: cdsCyRunX 7s cubic-bezier(.45,.05,.55,.95) infinite; }
    .cds-cy-runner.is-v { animation-name: cdsCyRunY; }
    @keyframes cdsCyRunX { from { left: 0; } to { left: 100%; } }
    @keyframes cdsCyRunY { from { top: 0; } to { top: 100%; } }

    /* Cung hồi tiếp từ khâu cuối về khâu đầu */
    .cds-cy-loop { stroke-dasharray: 6 8; animation: cdsCyDash 1.2s linear infinite; }
    @keyframes cdsCyDash { to { stroke-dashoffset: -28; } }

    .cds-cy-node { transition: transform .35s cubic-bezier(.22,.8,.24,1), box-shadow .35s, background .35s; }
    .cds-cy-step:hover .cds-cy-node { transform: scale(1.1); background: ${GOLD} !important; box-shadow: 0 0 0 6px rgba(255,194,25,.16), 0 12px 30px -8px rgba(255,194,25,.7) !important; }
    .cds-cy-step:hover .cds-cy-icon { color: #051440 !important; }
    .cds-cy-step:hover .cds-cy-title { color: #ffd66b; }
    .cds-cy-chip { transition: background .25s, border-color .25s, color .25s; }
    .cds-cy-chip:hover { background: rgba(255,214,107,.16); border-color: rgba(255,214,107,.6); color: #fff; }

    .cds-cy-link:hover .cds-cy-name { color: var(--cds-gold, #ffc219) !important; }

    @media (prefers-reduced-motion: reduce) { .cds-cy-track::after, .cds-cy-runner, .cds-cy-loop { animation: none; } }
`;

const SystemChip = ({ slug, base }) => {
    const s = BY_SLUG[slug];
    if (!s) return null;
    return (
        <Link
            to={`${base}/${s.slug}`}
            title={s.name}
            className="cds-cy-chip inline-flex items-center rounded-full border px-2.5 py-[3px] text-[11.5px] font-medium leading-snug text-white/80"
            style={{ borderColor: 'rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.06)' }}
        >
            {s.short || s.name}
        </Link>
    );
};

const scrollToStage = (i) => (e) => {
    e.preventDefault();
    document.getElementById(stageId(i))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/* ===================== Sơ đồ tổng quan chu trình ===================== */

const CycleOverview = () => {
    const { base } = useCds();
    return (
        <Reveal className="cds-keep cds-cy-panel relative overflow-hidden rounded-2xl border" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
            <span className="cds-cy-dots absolute inset-0 pointer-events-none" aria-hidden="true" />
            <img src={DRUM_IMG} alt="" aria-hidden="true" className="absolute -right-56 -top-64 w-[640px] h-[640px] max-w-none opacity-[0.1] pointer-events-none" style={{ filter: 'brightness(3) saturate(0)' }} />

            <div className="relative px-5 py-7 md:px-9 md:py-9">
                {/* Cung hồi tiếp (màn hình rộng) */}
                <div className="hidden xl:block relative h-[70px]" aria-hidden="true">
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 70" preserveAspectRatio="none" fill="none">
                        <path d="M 916.7 70 L 916.7 34 Q 916.7 14 896 14 L 104 14 Q 83.3 14 83.3 34 L 83.3 62" stroke="rgba(255,214,107,0.25)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                        <path className="cds-cy-loop" d="M 916.7 70 L 916.7 34 Q 916.7 14 896 14 L 104 14 Q 83.3 14 83.3 34 L 83.3 62" stroke="#ffd66b" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <ChevronDown size={18} strokeWidth={3} className="absolute bottom-[-4px] left-[8.333%] -translate-x-1/2 text-[#ffd66b]" />
                    <span className="absolute left-1/2 top-[14px] -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-[#ffd66b] whitespace-nowrap" style={{ background: '#0f2b7a', border: '1px solid rgba(255,214,107,0.45)' }}>
                        <RefreshCw size={14} /> {LOOP_TEXT}
                    </span>
                </div>

                {/* Các khâu */}
                <ol className="relative xl:mt-1 grid grid-cols-1 xl:grid-cols-6 gap-y-7 xl:gap-x-4">
                    <span className="cds-cy-track hidden xl:block absolute top-[27px] left-[8.333%] right-[8.333%] h-[2px] overflow-hidden" aria-hidden="true" />
                    <span className="hidden xl:block absolute top-[27px] left-[8.333%] right-[8.333%] h-[2px] pointer-events-none" aria-hidden="true">
                        <span className="cds-cy-runner absolute top-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffe08a]" style={{ boxShadow: '0 0 14px 4px rgba(255,214,107,0.7)' }} />
                    </span>
                    <span className="cds-cy-track is-v xl:hidden absolute left-[27px] top-7 bottom-7 w-[2px] overflow-hidden" aria-hidden="true" />
                    <span className="xl:hidden absolute left-[27px] top-7 bottom-7 w-[2px] pointer-events-none" aria-hidden="true">
                        <span className="cds-cy-runner is-v absolute left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffe08a]" style={{ boxShadow: '0 0 14px 4px rgba(255,214,107,0.7)' }} />
                    </span>

                    {STAGES.map((st, i) => {
                        const Icon = st.icon;
                        return (
                            <li key={st.title} className="cds-cy-step relative flex xl:flex-col items-start xl:items-center gap-4 xl:gap-0 xl:text-center">
                                <a
                                    href={`#${stageId(i)}`}
                                    onClick={scrollToStage(i)}
                                    aria-label={`Xem chi tiết khâu ${i + 1}: ${st.title}`}
                                    className="cds-cy-node relative z-10 shrink-0 w-14 h-14 rounded-full flex items-center justify-center"
                                    style={{ background: '#0d2a78', border: '2px solid rgba(255,214,107,0.7)', boxShadow: '0 0 0 6px rgba(10,31,92,0.9)' }}
                                >
                                    <Icon size={24} className="cds-cy-icon" style={{ color: '#ffd66b' }} />
                                </a>
                                <div className="min-w-0 xl:mt-4 flex flex-col xl:items-center">
                                    <span className="text-[12px] font-bold tracking-[0.08em] text-white/45">{String(i + 1).padStart(2, '0')}</span>
                                    <h3 className="cds-cy-title mt-0.5 xl:min-h-[44px] text-[16px] font-bold leading-snug text-white transition-colors">
                                        <a href={`#${stageId(i)}`} onClick={scrollToStage(i)}>{st.title}</a>
                                    </h3>
                                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">{st.short}</p>
                                    <div className="mt-3 flex flex-wrap xl:justify-center gap-1.5">
                                        {st.systems.slice(0, 2).map((slug) => <SystemChip key={slug} slug={slug} base={base} />)}
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ol>

                {/* Hồi tiếp (màn hình hẹp) */}
                <p className="xl:hidden mt-6 flex items-start gap-2 rounded-xl px-4 py-3 text-[13.5px] font-semibold leading-snug text-[#ffd66b]" style={{ background: 'rgba(255,214,107,0.08)', border: '1px dashed rgba(255,214,107,0.45)' }}>
                    <RefreshCw size={16} className="mt-[1px] shrink-0" /> {LOOP_TEXT}
                </p>

                {/* Nền tảng dữ liệu dùng chung */}
                <div className="relative mt-8">
                    <div className="hidden xl:grid grid-cols-6 gap-x-4 h-7" aria-hidden="true">
                        {STAGES.map((st) => (
                            <span key={st.title} className="mx-auto w-px h-full" style={{ backgroundImage: 'linear-gradient(180deg, rgba(103,232,249,0.6) 50%, transparent 50%)', backgroundSize: '1px 6px' }} />
                        ))}
                    </div>
                    <div className="relative overflow-hidden rounded-xl px-5 py-4 md:px-6 flex flex-col md:flex-row md:items-center gap-4" style={{ background: 'linear-gradient(90deg, rgba(34,211,238,0.16), rgba(59,130,246,0.14) 50%, rgba(34,211,238,0.16))', border: '1px solid rgba(103,232,249,0.35)' }}>
                        <span className="flex items-center gap-3 shrink-0">
                            <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(103,232,249,0.18)', border: '1px solid rgba(103,232,249,0.5)' }}>
                                <Database size={22} className="text-cyan-200" />
                            </span>
                            <span>
                                <span className="block text-[15.5px] font-bold text-white">{DATA_LAYER.title}</span>
                                <span className="block text-[13px] text-white/70">{DATA_LAYER.short}</span>
                            </span>
                        </span>
                        <span className="md:ml-auto flex flex-wrap gap-1.5">
                            {DATA_LAYER.systems.map((slug) => <SystemChip key={slug} slug={slug} base={base} />)}
                        </span>
                    </div>
                </div>
            </div>
        </Reveal>
    );
};

/* ===================== Chi tiết từng khâu ===================== */

const firstUnit = (u) => (Array.isArray(u) ? u[0] : u) || 'Bộ Tư pháp';

const SystemLink = ({ slug, base }) => {
    const s = BY_SLUG[slug];
    if (!s) return null;
    return (
        <li className="border-b" style={DIVIDER}>
            <Link to={`${base}/${s.slug}`} className="cds-cy-link group flex items-center gap-3 py-3">
                <span className="w-7 h-7 rounded-full bg-white p-[2px] shrink-0">
                    <img src={unitLogo(firstUnit(s.unit))} alt="" className="w-full h-full object-contain" />
                </span>
                <span className="cds-cy-name min-w-0 flex-1 text-[15px] font-medium leading-snug transition-colors" style={{ color: C.text }}>{s.name}</span>
                <span className="hidden sm:block shrink-0 text-[13px]" style={{ color: C.meta }}>{s.status}</span>
                <ArrowUpRight size={15} className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: C.gold }} />
            </Link>
        </li>
    );
};

// Một khâu trong phần chi tiết: số thứ tự bên trái, nội dung bên phải
const StageRow = ({ id, mark, label, item, base }) => (
    <li id={id} className="scroll-mt-24 grid grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)] gap-x-12 gap-y-4 py-10 border-b" style={DIVIDER}>
        <Reveal className="md:sticky md:top-24 self-start">
            {mark}
            <span className="mt-4 block h-[2px] w-10 rounded-full" style={{ background: C.gold }} />
            <span className="mt-3 block text-[13px] font-medium" style={{ color: C.meta }}>{label}</span>
        </Reveal>
        <Reveal delay={60}>
            <h3 className="text-[23px] md:text-[25px] font-semibold leading-snug" style={{ color: C.text }}>{item.title}</h3>
            <p className="mt-3 max-w-[760px] text-[16px] leading-[1.85] sm:text-justify" style={{ color: C.text }}>{item.desc}</p>
            <p className="mt-7 mb-1 text-[13px] font-semibold" style={{ color: C.meta }}>Hệ thống, nền tảng hỗ trợ</p>
            <ul className="max-w-[760px] border-t" style={DIVIDER}>
                {item.systems.map((slug) => <SystemLink key={slug} slug={slug} base={base} />)}
            </ul>
        </Reveal>
    </li>
);

/* ===================== Nội dung giới thiệu chuyên trang ===================== */

// Cấu trúc theo phần Giới thiệu của Hiến kế: tiêu đề + đoạn dẫn, 3 cột (Tầm nhìn / Mục tiêu ưu tiên / Giá trị cốt lõi), trích dẫn
const INTRO = {
    title: 'Chuyển đổi số trong xây dựng và thi hành pháp luật',
    lead: 'Thực hiện Nghị quyết số 57-NQ/TW ngày 22/12/2024 và Nghị quyết số 66-NQ/TW ngày 30/4/2025 của Bộ Chính trị, Chuyên trang Chuyển đổi số trong xây dựng và thi hành pháp luật được xây dựng trên Cổng Pháp luật quốc gia. Tại chuyên trang, người dân, doanh nghiệp, cơ quan, tổ chức có thể theo dõi kết quả chuyển đổi số, khai thác các hệ thống thông tin, dịch vụ pháp lý số và tham gia đóng góp sáng kiến.',
    vision: 'Chuyên trang trở thành kênh thông tin tập trung, chính thống về chuyển đổi số trong xây dựng và thi hành pháp luật, kết nối cơ quan nhà nước với người dân, doanh nghiệp trên môi trường số.',
    goals: [
        'Thông tin về kết quả, định hướng chuyển đổi số được công khai, cập nhật thường xuyên.',
        'Người dân, doanh nghiệp được hỗ trợ sử dụng các hệ thống thông tin, dịch vụ pháp lý số.',
        'Kinh nghiệm, kết quả nghiên cứu về chuyển đổi số được chia sẻ rộng rãi.',
        'Ý kiến, sáng kiến của toàn xã hội được ghi nhận, lưu tại trang cá nhân của người gửi kèm lời cảm ơn của Cổng.',
    ],
    values: 'Dữ liệu được kết nối, chia sẻ và sử dụng thống nhất; người dân, doanh nghiệp là trung tâm phục vụ; các giải pháp số hướng tới nâng cao chất lượng, hiệu quả công tác xây dựng và thi hành pháp luật.',
    // Trích nhiệm vụ nêu tại Nghị quyết số 66-NQ/TW (theo trích dẫn trong bài dcplBaoCaoKas, Tạp chí Dân chủ và Pháp luật, 25/9/2026)
    quote: 'Tăng cường chuyển đổi số, ứng dụng trí tuệ nhân tạo, dữ liệu lớn trong công tác xây dựng và thi hành pháp luật.',
    quoteBy: 'Nghị quyết số 66-NQ/TW ngày 30/4/2025 của Bộ Chính trị',
    quoteNote: '(Trích nhiệm vụ về đổi mới công tác xây dựng và thi hành pháp luật đáp ứng yêu cầu phát triển đất nước trong kỷ nguyên mới)',
};
const SECTIONS_LIST = [
    { title: 'Tin tức chuyển đổi số', path: '/tin-tuc', desc: 'Chuyên mục cập nhật tin tức, sự kiện về chuyển đổi số trong xây dựng và thi hành pháp luật.' },
    { title: 'Hệ thống thông tin', path: '/he-thong', desc: 'Chuyên mục giới thiệu các hệ thống thông tin, cơ sở dữ liệu phục vụ xây dựng và thi hành pháp luật.' },
    { title: 'Dịch vụ pháp lý số', path: '/dich-vu-so', desc: 'Chuyên mục hướng dẫn người dân, doanh nghiệp thực hiện trực tuyến các dịch vụ pháp lý, thủ tục hành chính.' },
    { title: 'Cẩm nang chuyển đổi số', path: '/cam-nang', desc: 'Chuyên mục hướng dẫn từng bước người dân, doanh nghiệp, cơ quan, tổ chức sử dụng các dịch vụ pháp lý trên môi trường số.' },
    { title: 'Tài liệu chuyển đổi số', path: '/tai-lieu', desc: 'Chuyên mục giới thiệu tài liệu bồi dưỡng, hướng dẫn kỹ thuật, cẩm nang phục vụ công tác chuyển đổi số và bảo đảm an toàn thông tin.' },
    { title: 'Văn bản pháp luật về chuyển đổi số', path: '/van-ban', desc: 'Chuyên mục hệ thống hóa các văn bản quy phạm pháp luật, văn bản chỉ đạo, điều hành về chuyển đổi số.' },
    { title: 'Kinh nghiệm chuyển đổi số', path: '/chuyen-muc/kinh-nghiem-chuyen-doi-so', desc: 'Chuyên mục giới thiệu kinh nghiệm chuyển đổi số, ứng dụng trí tuệ nhân tạo trong xây dựng và thi hành pháp luật của các quốc gia, tổ chức quốc tế.' },
    { title: 'Pháp luật trong phong trào Học tập số', path: '/chuyen-muc/hoc-tap-so', desc: 'Chuyên mục phản ánh hoạt động lồng ghép phổ biến, giáo dục pháp luật trong phong trào “Bình dân học vụ số”.' },
    { title: 'Nghiên cứu chuyển đổi số', path: '/chuyen-muc/nghien-cuu-chuyen-doi-so', desc: 'Chuyên mục đăng tải kết quả nghiên cứu, trao đổi về thể chế, dữ liệu và giải pháp chuyển đổi số trong lĩnh vực pháp luật.' },
    { title: 'An toàn, an ninh thông tin', path: '/chuyen-muc/an-toan-an-ninh-thong-tin', desc: 'Chuyên mục cung cấp thông tin về bảo đảm an toàn, an ninh thông tin mạng và bảo vệ dữ liệu trong quá trình chuyển đổi số.' },
    { title: 'Chính sách hỗ trợ doanh nghiệp số', path: '/chuyen-muc/chinh-sach-ho-tro-doanh-nghiep-so', desc: 'Chuyên mục cập nhật chính sách hỗ trợ doanh nghiệp chuyển đổi số, ứng dụng công nghệ số và tiếp cận pháp luật trên môi trường số.' },
    { title: 'Đóng góp sáng kiến', path: '#dong-gop-sang-kien', desc: 'Chuyên mục để người dân, doanh nghiệp, cơ quan, tổ chức gửi sáng kiến về công tác chuyển đổi số; sáng kiến được lưu tại trang cá nhân của người gửi kèm thư cảm ơn của Cổng.' },
];
const PARTS = [
    { id: 'gioi-thieu-chung', title: 'Giới thiệu chung' },
    { id: 'noi-dung-chuyen-trang', title: 'Nội dung chuyên trang' },
    { id: 'chu-trinh-chuyen-doi-so', title: 'Chu trình chuyển đổi số' },
];

const INTRO_COL_IDS = { 'Tầm nhìn': 'tam-nhin', 'Mục tiêu ưu tiên': 'muc-tieu-uu-tien', 'Giá trị cốt lõi': 'gia-tri-cot-loi' };

// Mục lục đầy đủ (phần và mục con)
const TOC = [
    { ...PARTS[0], items: [{ id: 'tam-nhin', title: 'Tầm nhìn' }, { id: 'muc-tieu-uu-tien', title: 'Mục tiêu ưu tiên' }, { id: 'gia-tri-cot-loi', title: 'Giá trị cốt lõi' }] },
    { ...PARTS[1], items: [{ id: 'chuyen-trang-lien-quan', title: 'Chuyên trang liên quan' }] },
    {
        ...PARTS[2],
        items: [
            { id: 'so-do-chu-trinh', title: 'Sơ đồ chu trình' },
            ...STAGES.map((st, i) => ({ id: stageId(i), title: `Khâu ${i + 1}. ${st.title}` })),
            { id: 'du-lieu-dung-chung', title: DATA_LAYER.title },
        ],
    },
];
const TOC_IDS = TOC.flatMap((p) => [p.id, ...p.items.map((it) => it.id)]);
const partOf = (id) => TOC.find((p) => p.id === id || p.items.some((it) => it.id === id))?.id;
const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 88, behavior: 'smooth' });
};

// Mục đang xem theo vị trí cuộn
const useTocActive = () => {
    const [active, setActive] = useState(TOC_IDS[0]);
    useEffect(() => {
        const onScroll = () => {
            let cur = TOC_IDS[0];
            TOC_IDS.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 120) cur = id; });
            setActive(cur);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    return active;
};

/* Mục lục cột trái (màn hình rộng): bám theo khi cuộn, đánh dấu mục đang xem */
const TocSidebar = () => {
    const active = useTocActive();
    const activePart = partOf(active);
    const go = (id) => (e) => { e.preventDefault(); jumpTo(id); };
    return (
        <nav aria-label="Mục lục trang" className="sticky top-6 max-h-[calc(100vh-48px)] overflow-y-auto rounded-2xl border p-4" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
            <p className="flex items-center gap-2 px-2 pb-3 mb-2 border-b text-[13px] font-semibold uppercase tracking-[0.06em]" style={{ ...DIVIDER, color: C.gold }}>
                <ListTree size={16} /> Mục lục
            </p>
            {TOC.map((p) => {
                const partOn = activePart === p.id;
                return (
                    <div key={p.id} className="py-1">
                        <a
                            href={`#${p.id}`}
                            onClick={go(p.id)}
                            aria-current={active === p.id ? 'true' : undefined}
                            className="flex items-start gap-2 rounded-lg px-2 py-2 text-[14.5px] font-semibold leading-snug transition-colors hover:bg-white/[0.06]"
                            style={{ color: partOn ? C.gold : C.text }}
                        >
                            {p.title}
                        </a>
                        {p.items.length > 0 && (
                            <ul className="ml-2 border-l" style={{ borderColor: 'var(--cds-chip-border)' }}>
                                {p.items.map((it) => {
                                    const on = active === it.id;
                                    return (
                                        <li key={it.id} className="relative">
                                            {on && <span className="absolute -left-px top-1 bottom-1 w-[2px] rounded-full" style={{ background: '#ffc219' }} aria-hidden="true" />}
                                            <a
                                                href={`#${it.id}`}
                                                onClick={go(it.id)}
                                                aria-current={on ? 'true' : undefined}
                                                className="block rounded-lg ml-1 px-3 py-1.5 text-[13.5px] leading-snug transition-colors hover:bg-white/[0.06]"
                                                style={{ color: on ? C.gold : C.meta, fontWeight: on ? 600 : 400 }}
                                            >
                                                {it.title}
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                );
            })}
        </nav>
    );
};

/* Thanh mục lục (màn hình hẹp): bám đầu màn hình khi cuộn, nút mở mục lục chi tiết */
const TocBar = () => {
    const active = useTocActive();
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    useEffect(() => {
        if (!open) return undefined;
        const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
        document.addEventListener('mousedown', onDown);
        document.addEventListener('keydown', onKey);
        return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
    }, [open]);

    const go = (id) => (e) => { e.preventDefault(); setOpen(false); jumpTo(id); };
    const activePart = partOf(active);

    return (
        <div ref={ref} className="lg:hidden sticky top-3 z-40 mt-2 mb-6">
            <nav
                aria-label="Mục lục trang"
                className="flex items-center gap-1.5 rounded-2xl border p-1.5 backdrop-blur-md shadow-[0_14px_34px_-18px_rgba(0,0,0,0.6)]"
                style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-pop-bg)' }}
            >
                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    aria-haspopup="true"
                    className="shrink-0 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[14px] font-semibold"
                    style={{ background: 'linear-gradient(135deg, #ffd85a, #ffc219 50%, #f59e0b)', color: '#051440' }}
                >
                    <ListTree size={16} /> Mục lục
                    <ChevronDown size={15} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                <div className="flex-1 min-w-0 flex items-center gap-1 overflow-x-auto">
                    {PARTS.map((p) => {
                        const on = activePart === p.id;
                        return (
                            <a
                                key={p.id}
                                href={`#${p.id}`}
                                onClick={go(p.id)}
                                aria-current={on ? 'true' : undefined}
                                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[14px] font-medium transition-colors whitespace-nowrap"
                                style={on ? { background: 'var(--cds-badge-bg)', color: C.text, boxShadow: 'inset 0 -2px 0 #ffc219' } : { color: C.meta }}
                            >
                                {p.title}
                            </a>
                        );
                    })}
                </div>
            </nav>

            {open && (
                <div
                    className="absolute left-0 top-[calc(100%+8px)] w-[min(380px,calc(100vw-32px))] max-h-[70vh] overflow-y-auto rounded-2xl border p-3 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md cds-in"
                    style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-pop-bg)' }}
                >
                    {TOC.map((p) => (
                        <div key={p.id} className="py-1">
                            <a
                                href={`#${p.id}`}
                                onClick={go(p.id)}
                                className="flex items-center gap-2 rounded-lg px-3 py-2 text-[14.5px] font-semibold transition-colors hover:bg-white/[0.06]"
                                style={{ color: activePart === p.id ? C.gold : C.text }}
                            >
                                {p.title}
                            </a>
                            {p.items.length > 0 && (
                                <ul className="ml-3 pl-2 border-l" style={{ borderColor: 'var(--cds-chip-border)' }}>
                                    {p.items.map((it) => (
                                        <li key={it.id}>
                                            <a
                                                href={`#${it.id}`}
                                                onClick={go(it.id)}
                                                className="block rounded-lg px-3 py-1.5 text-[13.5px] leading-snug transition-colors hover:bg-white/[0.06]"
                                                style={{ color: active === it.id ? C.gold : C.meta, fontWeight: active === it.id ? 600 : 400 }}
                                            >
                                                {it.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

/* Khối giới thiệu theo bố cục trang Giới thiệu của Hiến kế */
const IntroPanel = () => (
    <Reveal className="relative overflow-hidden rounded-[1.5rem] md:rounded-[2rem] border p-5 sm:p-7 md:p-12" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
        <img src={DRUM_IMG} alt="" aria-hidden="true" className="cds-drum-img absolute left-1/2 -top-[340px] -translate-x-1/2 w-[900px] h-[900px] max-w-none opacity-[0.06] pointer-events-none" style={{ filter: 'brightness(3) saturate(0)' }} />
        <div className="relative">
            {/* Tiêu đề và đoạn dẫn */}
            <div className="text-center max-w-3xl mx-auto mb-10">
                <h3 className="text-[25px] md:text-[31px] font-bold leading-tight" style={titleGradient}>{INTRO.title}</h3>
                <div className="w-20 h-1.5 mx-auto rounded-full mt-4 mb-6" style={{ background: GOLD }} />
                <p className="text-[15.5px] md:text-[16.5px] leading-[1.8] italic font-medium text-left sm:text-center" style={{ color: C.text }}>{INTRO.lead}</p>
            </div>

            {/* Tầm nhìn / Mục tiêu ưu tiên / Giá trị cốt lõi */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
                {[
                    { h: 'Tầm nhìn', body: <p className="text-[14.5px] leading-relaxed" style={{ color: C.text }}>{INTRO.vision}</p> },
                    {
                        h: 'Mục tiêu ưu tiên',
                        body: (
                            <ul className="space-y-2.5 text-[14.5px] leading-relaxed" style={{ color: C.text }}>
                                {INTRO.goals.map((g) => (
                                    <li key={g} className="flex gap-2.5"><span className="mt-[9px] w-1.5 h-1.5 rounded-full shrink-0" style={{ background: C.gold }} />{g}</li>
                                ))}
                            </ul>
                        ),
                    },
                    { h: 'Giá trị cốt lõi', body: <p className="text-[14.5px] leading-relaxed" style={{ color: C.text }}>{INTRO.values}</p> },
                ].map((c) => (
                    <div key={c.h} id={INTRO_COL_IDS[c.h]} className="rounded-2xl border p-5 md:p-6" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                        <h4 className="text-center text-[19px] font-bold" style={{ color: C.text }}>{c.h}</h4>
                        <div className="w-10 h-[2px] mx-auto rounded-full mt-2.5 mb-4" style={{ background: C.gold }} />
                        {c.body}
                    </div>
                ))}
            </div>

            {/* Trích dẫn */}
            <figure className="max-w-4xl mx-auto relative overflow-hidden rounded-3xl border p-8 text-center" style={{ borderColor: 'var(--cds-chip-border)', background: 'linear-gradient(135deg, rgba(255,194,25,0.08), transparent 60%), var(--cds-panel)' }}>
                <span className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl pointer-events-none" style={{ background: 'rgba(255,194,25,0.12)' }} aria-hidden="true" />
                <blockquote className="relative text-[18px] md:text-[20px] italic font-medium leading-relaxed" style={{ color: C.text }}>
                    “{INTRO.quote}”
                </blockquote>
                <div className="w-12 h-0.5 mx-auto my-4" style={{ background: C.gold }} />
                <figcaption className="relative">
                    <span className="block text-[14px] font-bold uppercase tracking-[0.01em]" style={{ color: C.gold }}>— {INTRO.quoteBy} —</span>
                    <span className="block mt-2 text-[12.5px] italic" style={{ color: C.meta }}>{INTRO.quoteNote}</span>
                </figcaption>
            </figure>
        </div>
    </Reveal>
);
const part = (id) => PARTS.find((p) => p.id === id);

const PartHead = ({ id }) => {
    const p = part(id);
    return (
        <div className="pt-16 pb-3 border-b" style={DIVIDER}>
            <h2 className="text-[23px] sm:text-[26px] md:text-[30px] font-semibold leading-tight" style={titleGradient}>{p.title}</h2>
        </div>
    );
};

/* ===================== Trang "Giới thiệu chuyên trang" (bao gồm Chu trình chuyển đổi số) ===================== */

export default function ChuyenDoiSoIntroPage({ mode = 'dark' }) {
    const { base } = useCdsBase(mode);
    useSectionFont();
    useEffect(() => { document.title = 'Giới thiệu chuyên trang - Chuyển đổi số - Cổng Pháp luật quốc gia'; window.scrollTo(0, 0); }, []);
    
    return (
        <CdsTheme.Provider value={{ mode, base }}>
            <div className={`cds-${mode} relative min-h-screen overflow-x-clip`} style={{ ...themeVars(mode), background: C.bg, fontFamily: FONT }}>
                <ChuyenDoiSoStyles />
                <style>{CYCLE_CSS}</style>
                <PageBanner
                    crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Giới thiệu chuyên trang' }]}
                    title="Giới thiệu chuyên trang"
                    wide
                    desc="Chuyên trang Chuyển đổi số trong xây dựng và thi hành pháp luật cung cấp thông tin tập trung, chính thống về kết quả, định hướng chuyển đổi số và các hệ thống, dịch vụ số phục vụ công tác xây dựng, thi hành pháp luật."
                />

                <div className="relative container mx-auto px-4 max-w-[1280px] pb-24">
                    <TocBar />
                    <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-10 items-start">
                    <aside className="hidden lg:block self-stretch pt-2"><TocSidebar /></aside>
                    <div className="min-w-0">

                    {/* Giới thiệu chung (theo bố cục Giới thiệu của Hiến kế) */}
                    <section id="gioi-thieu-chung" className="scroll-mt-24 -mt-14 lg:-mt-16">
                        <PartHead id="gioi-thieu-chung" />
                        <div className="pt-8"><IntroPanel /></div>
                    </section>

                    {/* Nội dung chuyên trang */}
                    <section id="noi-dung-chuyen-trang" className="scroll-mt-24">
                        <PartHead id="noi-dung-chuyen-trang" />
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                            {SECTIONS_LIST.map((it, i) => (
                                <Reveal as="li" key={it.title} delay={(i % 2) * 60} className="border-b" style={DIVIDER}>
                                    <Link to={it.path.startsWith('#') ? `${base}${it.path}` : `${base}${it.path}`} className="cds-cy-link group flex items-start gap-4 py-5">
                                        <span className="min-w-0 flex-1">
                                            <span className="cds-cy-name block text-[17px] font-semibold leading-snug transition-colors" style={{ color: C.text }}>{it.title}</span>
                                            <span className="block mt-1.5 text-[14.5px] leading-relaxed" style={{ color: C.meta }}>{it.desc}</span>
                                        </span>
                                        <ArrowUpRight size={18} className="shrink-0 mt-1 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: C.gold }} />
                                    </Link>
                                </Reveal>
                            ))}
                        </ul>

                        {/* Chuyên trang liên quan trên Cổng Pháp luật quốc gia */}
                        <div id="chuyen-trang-lien-quan" className="pt-10">
                            <h3 className="text-[19px] md:text-[21px] font-semibold" style={{ color: C.text }}>Chuyên trang liên quan</h3>
                            <p className="mt-2 max-w-[900px] text-[15.5px] leading-[1.75]" style={{ color: C.meta }}>
                                Bên cạnh các chuyên mục nêu trên, trợ giúp pháp lý, hỗ trợ pháp lý cho doanh nghiệp và phổ biến, giáo dục pháp luật có chuyên trang riêng. Chuyên trang Chuyển đổi số không trùng lặp nội dung với các chuyên trang này mà dẫn liên kết để người dùng tiếp cận.
                            </p>
                            <ul className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-x-8">
                                {RELATED_SITES.map((it) => (
                                    <li key={it.key} className="border-b" style={DIVIDER}>
                                        <SiteLink site={it} className="cds-cy-link group flex items-start gap-3 py-4">
                                            <span className="min-w-0 flex-1">
                                                <span className="cds-cy-name block text-[16.5px] font-semibold leading-snug transition-colors" style={{ color: C.text }}>{it.title}</span>
                                                <span className="block mt-1 text-[14px] leading-relaxed" style={{ color: C.meta }}>{it.desc}</span>
                                            </span>
                                            <ArrowUpRight size={18} className="shrink-0 mt-1 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: C.gold }} />
                                        </SiteLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Chu trình chuyển đổi số */}
                    <section id="chu-trinh-chuyen-doi-so" className="scroll-mt-24">
                        <PartHead id="chu-trinh-chuyen-doi-so" />
                        <p className="pt-8 pb-8 max-w-[900px] text-[16.5px] leading-[1.85] sm:text-justify" style={{ color: C.text }}>
                            Chuyển đổi số được triển khai xuyên suốt toàn bộ chu trình xây dựng và thi hành pháp luật, từ khâu xây dựng chính sách đến khâu theo dõi, kiểm tra, rà soát. Dữ liệu được kết nối, chia sẻ và sử dụng thống nhất giữa các khâu, tạo thành chu trình khép kín; kết quả theo dõi, kiểm tra, rà soát là căn cứ để tiếp tục hoàn thiện chính sách, pháp luật.
                        </p>
                        <div id="so-do-chu-trinh"><CycleOverview /></div>

                        <h3 className="pt-14 pb-3 border-b text-[21px] md:text-[23px] font-semibold leading-tight" style={{ ...DIVIDER, color: C.text }}>Chi tiết các khâu</h3>
                        <ol>
                            {STAGES.map((st, i) => (
                                <StageRow
                                    key={st.title}
                                    id={stageId(i)}
                                    mark={<span className="block text-[44px] md:text-[64px] font-semibold leading-none tracking-tight" style={{ color: C.gold }}>{String(i + 1).padStart(2, '0')}</span>}
                                    label={`Khâu ${i + 1} / ${STAGES.length}`}
                                    item={st}
                                    base={base}
                                />
                            ))}
                            <StageRow
                                id="du-lieu-dung-chung"
                                mark={<span className="w-16 h-16 rounded-full flex items-center justify-center border-2" style={{ borderColor: C.gold }}><Database size={28} style={{ color: C.gold }} /></span>}
                                label="Nền tảng xuyên suốt các khâu"
                                item={DATA_LAYER}
                                base={base}
                            />
                        </ol>
                    </section>
                    </div>
                    </div>
                </div>
            </div>
        </CdsTheme.Provider>
    );
}
