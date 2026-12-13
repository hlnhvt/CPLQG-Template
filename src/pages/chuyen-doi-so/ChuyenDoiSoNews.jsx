import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Clock } from 'lucide-react';
import { NEWS, NEWS_TOPICS, getCategory, getSoftware, getTopic } from '../../data/chuyenDoiSoData';
import {
    C, CdsTheme, ChuyenDoiSoStyles, FONT, Pagination, Reveal, themeVars, titleGradient, useCds, useSectionFont,
} from './ChuyenDoiSoShared';
import PageBanner from './ChuyenDoiSoPageBanner';

const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';

const NEWS_CSS = `
    .cds-news-link:hover .cds-news-title { color: var(--cds-gold) !important; }
    .cds-news-link:hover .cds-news-img { transform: scale(1.05); }
`;

/* Ảnh tin: ảnh thật nếu có; nếu không dùng bìa theo màu nhóm của hệ thống liên quan */
const NewsThumb = ({ item, large = false, medium = false, className = '' }) => {
    const [broken, setBroken] = useState(false);
    if (item.image && !broken) {
        return (
            <div className={`cds-keep relative aspect-video overflow-hidden bg-[#0b2a7a] ${className}`}>
                <img src={item.image} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} className="cds-news-img absolute inset-0 w-full h-full object-cover transition-transform duration-500" />
            </div>
        );
    }
    const sw = item.related ? getSoftware(item.related) : null;
    const cat = sw ? getCategory(sw.category) : null;
    const bg = cat ? `linear-gradient(135deg, ${cat.from} 0%, ${cat.to} 120%)` : 'linear-gradient(135deg, #0b2a7a 0%, #1d4ed8 60%, #0891b2 130%)';
    return (
        <div className={`cds-keep relative aspect-video overflow-hidden ${className}`} style={{ background: bg }}>
            <div className="cds-news-img absolute inset-0 transition-transform duration-500">
                <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 100% 0%, rgba(255,255,255,0.22), transparent 55%)' }} />
                <img src={DRUM_IMG} alt="" className={`absolute top-1/2 -translate-y-1/2 opacity-[0.2] ${large ? '-right-20 w-[420px] h-[420px]' : medium ? '-right-12 w-[230px] h-[230px]' : '-right-8 w-[150px] h-[150px]'}`} style={{ filter: 'brightness(3) saturate(0)' }} />
                <div className="absolute inset-0 cds-cover-grid opacity-40" />
            </div>
            <div className={`relative h-full flex flex-col justify-between ${large ? 'p-6' : medium ? 'p-4' : 'p-2'}`}>
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <img src="/logo.png" alt="" className={large ? 'w-7 h-7' : medium ? 'w-5 h-5' : 'w-3.5 h-3.5'} />
                    <span className={`font-semibold uppercase whitespace-nowrap text-white/95 ${large ? 'text-[12px] tracking-wider' : medium ? 'text-[10.5px] tracking-wider' : 'text-[7.5px] tracking-wide'}`}>Bộ Tư pháp</span>
                </span>
                {large && (
                    <span className="self-start rounded-full px-3 py-1 text-[12px] font-medium text-white/95 backdrop-blur" style={{ background: 'rgba(5,20,64,0.35)', border: '1px solid rgba(255,255,255,0.25)' }}>
                        {item.site}
                    </span>
                )}
            </div>
        </div>
    );
};

const Meta = ({ item, size = 12 }) => (
    <span className="inline-flex items-center gap-1" style={{ color: C.meta, fontSize: size }}>
        <Clock size={size} /> <time>{item.date}{item.time ? ` ${item.time}` : ''}</time>
    </span>
);

const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };

const NewsLink = ({ item, className = '', style, children }) => {
    const { base } = useCds();
    return (
        <Link to={`${base}/tin-tuc/${item.key}`} style={style} className={`cds-news-link group ${className}`} title={item.title}>
            {children}
        </Link>
    );
};

/* ===================== Khối 7 tin nổi bật trên trang chuyên mục ===================== */

export const FeaturedNews = () => {
    const { base } = useCds();
    const listUrl = `${base}/tin-tuc`;
    // Không lặp lại tin đã hiển thị ở 2 khối chuyên mục bên dưới
    const topicKeys = new Set(NEWS_TOPICS.flatMap((t) => t.keys));
    const pool = NEWS.filter((n) => !topicKeys.has(n.key));
    const main = pool.find((n) => n.image) || pool[0];
    const rest = pool.filter((n) => n !== main).slice(0, 6);
    const left = rest.slice(0, 4);
    const right = rest.slice(4, 6);

    return (
        <section id="tin-tuc-noi-bat" className="pt-10 scroll-mt-6" aria-labelledby="cds-news-title">
            <style>{NEWS_CSS}</style>
            <div className="flex items-end justify-between gap-4 pb-3 mb-6 border-b" style={DIVIDER}>
                <h2 id="cds-news-title" className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight">
                    <Link to={listUrl} className="group inline" style={titleGradient}>
                        Tin tức chuyển đổi số
                        <ChevronRight size={26} className="inline-block ml-1.5 -mt-1 align-middle w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] transition-transform duration-300 group-hover:translate-x-1" style={{ color: C.gold }} />
                    </Link>
                </h2>
                <Link to={listUrl} className="group shrink-0 hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold border transition-colors" style={{ color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                    Xem tất cả <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-0 lg:gap-6">
                {/* Cột trái: 4 tin nhỏ */}
                <div className="flex flex-col">
                    {left.map((n, i) => (
                        <Reveal key={n.key} delay={i * 60}>
                            <NewsLink item={n} className={`flex items-start gap-3 py-3.5 ${i ? 'border-t' : 'pt-0'}`} style={DIVIDER}>
                                <NewsThumb item={n} className="w-[38%] shrink-0 rounded-md" />
                                <span className="flex flex-col min-w-0 gap-1.5">
                                    <span className="cds-news-title font-semibold text-[13.5px] leading-snug line-clamp-3 transition-colors" style={{ color: C.text }}>{n.title}</span>
                                    <Meta item={n} size={11} />
                                </span>
                            </NewsLink>
                        </Reveal>
                    ))}
                </div>

                {/* Cột giữa: tin lớn */}
                <Reveal className="order-first lg:order-none lg:col-span-2 mb-5 lg:mb-0" delay={80}>
                    <NewsLink item={main} className="flex flex-col">
                        <NewsThumb item={main} large className="rounded-xl border border-white/10 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)]" />
                        <span className="cds-news-title mt-4 text-[21px] md:text-[23px] font-semibold leading-tight transition-colors" style={{ color: C.text }}>{main.title}</span>
                        <span className="mt-2.5 inline-flex items-center gap-3 flex-wrap">
                            <Meta item={main} size={13} />
                            <span className="inline-flex items-center gap-1 text-[13px] font-medium" style={{ color: C.gold }}>Xem chi tiết <ArrowRight size={13} /></span>
                        </span>
                        {main.sapo && <span className="mt-2.5 text-[14.5px] leading-relaxed line-clamp-2" style={{ color: C.meta }}>{main.sapo}</span>}
                    </NewsLink>
                </Reveal>

                {/* Cột phải: 2 tin */}
                <div className="flex flex-col">
                    {right.map((n, i) => (
                        <Reveal key={n.key} delay={120 + i * 60}>
                            <NewsLink item={n} className={`flex flex-row lg:flex-col items-start lg:items-stretch gap-3 lg:gap-2.5 border-t pt-3.5 lg:pt-0 ${i ? 'lg:pt-5 lg:mt-5' : 'lg:border-t-0'}`} style={DIVIDER}>
                                <NewsThumb item={n} className="w-[38%] lg:w-full shrink-0 rounded-md lg:rounded-lg" />
                                <span className="flex flex-col min-w-0 gap-1.5 lg:gap-2.5">
                                    <span className="cds-news-title font-semibold text-[13.5px] lg:text-[14px] leading-snug line-clamp-3 transition-colors" style={{ color: C.text }}>{n.title}</span>
                                    <Meta item={n} size={11} />
                                </span>
                            </NewsLink>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* ===================== 2 khối chuyên mục tin (mỗi khối 50%) ===================== */

const TopicBlock = ({ topic, delay = 0 }) => {
    const { base } = useCds();
    const url = `${base}/chuyen-muc/${topic.key}`;
    const items = NEWS.filter((n) => topic.keys.includes(n.key)).slice(0, 3);
    const [first, ...rest] = items;
    return (
        <Reveal id={`chuyen-muc-${topic.key}`} delay={delay} className="flex flex-col md:grid md:grid-rows-subgrid md:row-span-2 min-w-0 scroll-mt-6">
            <div className="flex items-end justify-between gap-3 pb-3 mb-5 border-b" style={DIVIDER}>
                <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight xl:whitespace-nowrap">
                    <Link to={url} className="group inline" style={titleGradient}>
                        {topic.title}
                        <ChevronRight size={26} className="inline-block ml-1.5 -mt-1 align-middle w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] transition-transform duration-300 group-hover:translate-x-1" style={{ color: C.gold }} />
                    </Link>
                </h2>
            </div>
            <div className="min-w-0">
            {first && (
                <NewsLink item={first} className="flex flex-col">
                    {/* Ảnh tin đầu cao bằng nhau ở 2 cột (kể cả khi tỉ lệ cột khác nhau) */}
                    <NewsThumb item={first} medium className="rounded-xl border border-white/10 xl:aspect-auto xl:h-[280px]" />
                    <span className="cds-news-title mt-3 text-[17px] font-semibold leading-snug line-clamp-2 transition-colors" style={{ color: C.text }}>{first.title}</span>
                    <span className="mt-1.5"><Meta item={first} size={12} /></span>
                    {first.sapo && <span className="mt-1.5 text-[14px] leading-relaxed line-clamp-2" style={{ color: C.meta }}>{first.sapo}</span>}
                </NewsLink>
            )}
            <div className="mt-2">
                {rest.map((n) => (
                    <NewsLink key={n.key} item={n} className="flex items-start gap-3 py-3.5 border-t" style={DIVIDER}>
                        <NewsThumb item={n} className="w-[34%] shrink-0 rounded-md" />
                        <span className="flex flex-col min-w-0 gap-1.5">
                            <span className="cds-news-title font-semibold text-[14px] leading-snug line-clamp-3 transition-colors" style={{ color: C.text }}>{n.title}</span>
                            <Meta item={n} size={11} />
                        </span>
                    </NewsLink>
                ))}
            </div>
            </div>
        </Reveal>
    );
};

// topics: danh sách key chuyên mục hiển thị cạnh nhau (mỗi khối 50%)
// cols: tỉ lệ cột riêng (mặc định 50/50); cặp Kinh nghiệm / Học tập số dùng 5:7 để tiêu đề dài không xuống dòng
const PAIR_COLS = { 'hoc-tap-so': 'xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-x-8' };
export const TopicNewsBlocks = ({ topics = ['kinh-nghiem-chuyen-doi-so', 'hoc-tap-so'] }) => (
    <section className="pt-14" aria-label="Chuyên mục tin">
        <style>{NEWS_CSS}</style>
        {/* Tiêu đề 2 khối cùng hàng luôn cao bằng nhau (subgrid) */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-y-0 ${topics.map((k) => PAIR_COLS[k] || '').join(' ')}`}>
            {topics.map(getTopic).filter(Boolean).map((t, i) => <TopicBlock key={t.key} topic={t} delay={i * 80} />)}
        </div>
    </section>
);

/* ===================== Khối chuyên mục rộng toàn chiều ngang: 1 tin nổi bật + danh sách ===================== */

export const TopicWideBlock = ({ topicKey }) => {
    const { base } = useCds();
    const topic = getTopic(topicKey);
    if (!topic) return null;
    const url = `${base}/chuyen-muc/${topic.key}`;
    const items = NEWS.filter((n) => topic.keys.includes(n.key)).slice(0, 4);
    const [first, ...rest] = items;
    return (
        <section id={`chuyen-muc-${topic.key}`} className="pt-14 scroll-mt-6" aria-labelledby={`cds-topic-${topic.key}`}>
            <style>{NEWS_CSS}</style>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-3 mb-6 border-b" style={DIVIDER}>
                <div>
                    <h2 id={`cds-topic-${topic.key}`} className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight">
                        <Link to={url} className="group inline" style={titleGradient}>
                            {topic.title}
                            <ChevronRight size={26} className="inline-block ml-1.5 -mt-1 align-middle w-[22px] h-[22px] sm:w-[26px] sm:h-[26px] transition-transform duration-300 group-hover:translate-x-1" style={{ color: C.gold }} />
                        </Link>
                    </h2>
                    <p className="mt-1 text-[14.5px]" style={{ color: C.meta }}>{topic.desc}</p>
                </div>
                <Link to={url} className="group shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-semibold border transition-colors" style={{ color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                    Xem tất cả <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-8">
                {first && (
                    <Reveal>
                        <NewsLink item={first} className="flex flex-col">
                            <NewsThumb item={first} medium className="rounded-xl border border-white/10" />
                            <span className="cds-news-title mt-4 text-[20px] font-semibold leading-snug line-clamp-2 transition-colors" style={{ color: C.text }}>{first.title}</span>
                            <span className="mt-2"><Meta item={first} size={12} /></span>
                            {first.sapo && <span className="mt-2 text-[14.5px] leading-relaxed line-clamp-3" style={{ color: C.meta }}>{first.sapo}</span>}
                        </NewsLink>
                    </Reveal>
                )}
                {/* Cột phải: 3 tin có sapo, chia đều chiều cao để ngang bằng tin chính */}
                <Reveal delay={80} className="flex flex-col h-full">
                    {rest.map((n, i) => (
                        <NewsLink key={n.key} item={n} className={`flex-1 flex items-start gap-4 py-4 ${i ? 'border-t' : 'pt-0'} ${i === rest.length - 1 ? 'pb-0' : ''}`} style={DIVIDER}>
                            <NewsThumb item={n} className="w-[38%] shrink-0 rounded-lg" />
                            <span className="flex flex-col min-w-0 gap-1.5">
                                <span className="cds-news-title font-semibold text-[15.5px] leading-snug line-clamp-2 transition-colors" style={{ color: C.text }}>{n.title}</span>
                                <Meta item={n} size={11} />
                                {n.sapo && <span className="text-[13.5px] leading-relaxed line-clamp-3" style={{ color: C.meta }}>{n.sapo}</span>}
                            </span>
                        </NewsLink>
                    ))}
                </Reveal>
            </div>
        </section>
    );
};

/* ===================== Trang danh sách tin tức chuyển đổi số ===================== */

const NEWS_SIZES = [5, 10, 20];

export default function ChuyenDoiSoNewsPage({ mode = 'dark' }) {
    const base = mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so';
    useSectionFont();
    const { topic: topicKey } = useParams();
    const topic = topicKey ? getTopic(topicKey) : null;
    const list = useMemo(() => (topic ? NEWS.filter((n) => topic.keys.includes(n.key)) : NEWS), [topic]);
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(10);

    useEffect(() => {
        document.title = `${topic ? topic.title : 'Tin tức chuyển đổi số'} - Cổng Pháp luật quốc gia`;
        setPage(1);
    }, [topic]);
    useEffect(() => { window.scrollTo({ top: 0, behavior: page === 1 && size === 10 ? 'auto' : 'smooth' }); }, [page, size]);

    const items = useMemo(() => list.slice((page - 1) * size, page * size), [list, page, size]);
    if (topicKey && !topic) return <Navigate to={`${base}/tin-tuc`} replace />;

    return (
        <CdsTheme.Provider value={{ mode, base }}>
            <div className={`cds-${mode} relative min-h-screen overflow-hidden`} style={{ ...themeVars(mode), background: C.bg, fontFamily: FONT }}>
                <ChuyenDoiSoStyles />
                <style>{NEWS_CSS}</style>
                <PageBanner
                    crumbs={topic
                        ? [{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Tin tức', to: `${base}/tin-tuc` }, { label: topic.title }]
                        : [{ label: 'Trang chủ', to: '/' }, { label: 'Chuyển đổi số', to: base }, { label: 'Tin tức' }]}
                    title={topic ? topic.title : 'Tin tức chuyển đổi số'}
                    desc={topic ? topic.desc : 'Tổng hợp tin, bài về chuyển đổi số trong xây dựng và thi hành pháp luật của Bộ, ngành Tư pháp.'}
                />

                <div className="relative container mx-auto px-4 max-w-[1100px] pb-24">
                    <ul className="flex flex-col">
                        {items.map((n, i) => (
                            <li key={n.key} className={i ? 'border-t' : ''} style={DIVIDER}>
                                <Reveal delay={(i % 5) * 50}>
                                    <NewsLink item={n} className="flex flex-col sm:flex-row gap-4 sm:gap-6 py-5">
                                        <NewsThumb item={n} medium className="w-full sm:w-[260px] shrink-0 rounded-lg" />
                                        <span className="flex flex-col min-w-0 gap-2.5 sm:py-1">
                                            <span className="cds-news-title text-[18px] md:text-[19px] font-semibold leading-snug transition-colors" style={{ color: C.text }}>{n.title}</span>
                                            <Meta item={n} size={13} />
                                            {n.sapo && <span className="text-[14.5px] leading-relaxed line-clamp-2" style={{ color: C.meta }}>{n.sapo}</span>}
                                            <span className="mt-auto inline-flex items-center gap-1 text-[13px] font-medium" style={{ color: C.gold }}>Xem chi tiết <ArrowRight size={13} /></span>
                                        </span>
                                    </NewsLink>
                                </Reveal>
                            </li>
                        ))}
                    </ul>

                    <Pagination
                        page={page}
                        pageSize={size}
                        total={list.length}
                        sizes={NEWS_SIZES}
                        unit="tin"
                        onPage={setPage}
                        onSize={(n) => { setSize(n); setPage(1); }}
                    />
                </div>
            </div>
        </CdsTheme.Provider>
    );
}

/* ===================== Trang chi tiết tin ===================== */

export function ChuyenDoiSoNewsDetail({ mode = 'dark' }) {
    const base = mode === 'light' ? '/chuyen-doi-so-sang' : '/chuyen-doi-so';
    const { key } = useParams();
    useSectionFont();
    const item = NEWS.find((n) => n.key === key);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (item) document.title = `${item.title} - Cổng Pháp luật quốc gia`;
    }, [item]);

    if (!item) return <Navigate to={`${base}/tin-tuc`} replace />;
    const related = item.related ? getSoftware(item.related) : null;
    const others = NEWS.filter((n) => n.key !== item.key).slice(0, 6);

    return (
        <CdsTheme.Provider value={{ mode, base }}>
            <div className={`cds-${mode} relative min-h-screen overflow-hidden`} style={{ ...themeVars(mode), background: C.bg, fontFamily: FONT }}>
                <ChuyenDoiSoStyles />
                <style>{NEWS_CSS}</style>
                <div className="absolute inset-x-0 top-0 h-[360px] pointer-events-none" style={{ background: 'var(--cds-hero-glow)' }} />
                <div className="absolute inset-x-0 top-0 h-[360px] cds-grid-bg pointer-events-none" style={{ WebkitMaskImage: 'linear-gradient(#000, transparent)', maskImage: 'linear-gradient(#000, transparent)' }} />

                <div className="relative container mx-auto px-4 max-w-[1100px] pb-24">
                    <nav className="flex flex-wrap items-center gap-1.5 text-[13px] pt-5" style={{ color: C.meta }}>
                        <Link to="/" className="hover:underline">Trang chủ</Link>
                        <ChevronRight size={14} className="opacity-60" />
                        <Link to={base} className="hover:underline">Chuyển đổi số</Link>
                        <ChevronRight size={14} className="opacity-60" />
                        <Link to={`${base}/tin-tuc`} className="hover:underline">Tin tức</Link>
                    </nav>

                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 pt-8">
                        <article className="min-w-0">
                            <h1 className="text-[28px] md:text-[36px] font-semibold leading-[1.22] tracking-tight" style={{ ...titleGradient, textWrap: 'balance' }}>{item.title}</h1>
                            <div className="mt-4 pb-5 border-b" style={DIVIDER}>
                                <Meta item={item} size={13.5} />
                            </div>

                            <p className="mt-6 text-[17.5px] font-semibold leading-[1.7]" style={{ color: C.text }}>{item.sapo}</p>

                            <figure className="mt-6 m-0">
                                <NewsThumb item={item} large className="rounded-xl border border-white/10" />
                                <figcaption className="mt-2 text-[12.5px] italic" style={{ color: C.meta }}>Ảnh: {item.site}</figcaption>
                            </figure>

                            {item.points.length > 0 && (
                                <section className="mt-8">
                                    <h2 className="flex items-center gap-2 text-[19px] font-semibold mb-4" style={{ color: C.text }}>
                                        <BookOpen size={18} style={{ color: C.gold }} /> Nội dung chính
                                    </h2>
                                    <ul className="space-y-3.5">
                                        {item.points.map((pt) => (
                                            <li key={pt.slice(0, 40)} className="flex gap-3 text-[16px] leading-[1.75]" style={{ color: C.text }}>
                                                <span className="mt-[11px] w-1.5 h-1.5 rotate-45 shrink-0" style={{ background: C.gold }} />
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}

                            <p className="mt-8 rounded-xl px-4 py-3 text-[13.5px] leading-relaxed border" style={{ color: C.meta, borderColor: 'var(--cds-badge-bg)', background: 'var(--cds-badge-bg)' }}>
                                Nguồn tin: <b style={{ color: C.text }}>{item.site}</b>, ngày {item.date}. Nội dung được biên tập, tóm lược từ bài viết gốc.
                            </p>

                            {related && (
                                <Link to={`${base}/${related.slug}`} className="group mt-6 flex items-center justify-between gap-4 rounded-xl border px-5 py-4 transition-colors" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                                    <span className="min-w-0">
                                        <span className="block text-[12px] uppercase tracking-wider" style={{ color: C.meta }}>Hệ thống liên quan</span>
                                        <span className="block mt-1 text-[16px] font-semibold" style={{ color: C.text }}>{related.name}</span>
                                    </span>
                                    <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" style={{ color: C.gold }} />
                                </Link>
                            )}
                        </article>

                        <aside>
                            <h2 className="text-[18px] font-semibold pb-3 mb-1 border-b" style={{ ...DIVIDER, color: C.text }}>Tin khác</h2>
                            <ul>
                                {others.map((n, i) => (
                                    <li key={n.key} className={i ? 'border-t' : ''} style={DIVIDER}>
                                        <NewsLink item={n} className="flex gap-3 py-3.5">
                                            <NewsThumb item={n} className="w-[42%] shrink-0 rounded-md" />
                                            <span className="flex flex-col gap-1.5 min-w-0">
                                                <span className="cds-news-title text-[13.5px] font-semibold leading-snug line-clamp-3 transition-colors" style={{ color: C.text }}>{n.title}</span>
                                                <Meta item={n} size={11} />
                                            </span>
                                        </NewsLink>
                                    </li>
                                ))}
                            </ul>
                            <Link to={`${base}/tin-tuc`} className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold" style={{ color: C.gold }}>
                                Xem tất cả tin <ArrowRight size={14} />
                            </Link>
                        </aside>
                    </div>
                </div>
            </div>
        </CdsTheme.Provider>
    );
}
