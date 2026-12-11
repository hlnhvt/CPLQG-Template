import React, { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Globe, LayoutGrid, Mail, Phone, User } from 'lucide-react';
import { getAIProduct } from '../../data/aiPhapLuatData';

/* ---------- Khối nội dung ---------- */

const SectionHeading = ({ text, first }) => (
    <h4 className={`text-base font-semibold text-gray-800 ${first ? 'mt-0' : 'mt-8'} mb-3`}>{text}</h4>
);

const Paragraph = ({ content, tight }) => (
    <p className={`text-base text-gray-700 leading-relaxed ${tight ? 'mb-3' : 'mb-4'}`}>{content}</p>
);

const NumberedFeatures = ({ items }) => (
    <div className="space-y-4 mb-6">
        {items.map((it, i) => (
            <div key={i} className="flex gap-4 items-start">
                <div className="w-7 h-7 min-w-7 rounded-full bg-[#0c3e7d] text-white font-bold text-[13px] flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                </div>
                <div className="space-y-2">
                    <p className="text-gray-700 text-[15px] leading-relaxed m-0">
                        <strong className="text-[#0a3a73]">{it.label}</strong> {it.text}
                    </p>
                    {it.extra && <p className="text-gray-700 text-[15px] leading-relaxed m-0">{it.extra}</p>}
                </div>
            </div>
        ))}
    </div>
);

const StatCallout = ({ content }) => (
    <div style={{ background: '#f4f7fb', borderLeft: '4px solid #ea492a', borderRadius: '0 12px 12px 0', padding: '14px 20px', marginBottom: 24 }}>
        <p style={{ margin: 0, fontSize: 15, color: '#1e293b', fontWeight: 600 }}>{content}</p>
    </div>
);

const Dot = ({ top }) => <div className={`w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 ${top ? 'mt-2' : ''}`} />;

const LabeledBullets = ({ items }) => (
    <ul className="space-y-2.5 mb-6 pl-4">
        {items.map((it, i) => (
            <li key={i} className="flex items-start gap-2.5 text-gray-700 text-[15px]">
                <Dot top />
                <span>
                    <strong className="text-[#0a3a73]">{it.label}</strong> {it.text}
                </span>
            </li>
        ))}
    </ul>
);

const SimpleBullets = ({ items }) => (
    <ul className="space-y-2 mb-6 pl-4">
        {items.map((t, i) => (
            <li key={i} className="flex items-center gap-2.5 text-gray-700 text-[15px]">
                <Dot />
                <span>{t}</span>
            </li>
        ))}
    </ul>
);

const s = {
    barTitle: { color: '#fff', fontWeight: 700, fontSize: 16, textTransform: 'uppercase', letterSpacing: '0.05em' },
    label: { fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', margin: '0 0 8px' },
    miniLabel: { fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', margin: '0 0 2px' },
    value: { fontWeight: 700, color: '#1e293b', fontSize: 14, margin: 0 },
    iconCircle: { width: 36, height: 36, minWidth: 36, borderRadius: '50%', background: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    divider: { borderTop: '1px dashed #e2e8f0', marginBottom: 16 },
};

const ContactRow = ({ icon: Icon, label, children, last }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: last ? 0 : 16 }}>
        <div style={s.iconCircle}>
            <Icon size={16} color="#ea492a" strokeWidth={2} />
        </div>
        <div>
            <p style={s.miniLabel}>{label}</p>
            {children}
        </div>
    </div>
);

const AccessBlock = ({ linkLabel, linkUrl, registerLabel, contactName, phone, email, qr, qrAlt }) => (
    <div className="two-col-grid">
        {/* Truy cập sản phẩm */}
        <div>
            <div style={{ background: '#0c3e7d', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <Globe size={20} color="white" strokeWidth={2} />
                <span style={s.barTitle}>Truy cập sản phẩm</span>
            </div>
            <div style={{ padding: '24px 32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <p style={s.label}>Link sản phẩm</p>
                <a
                    href={linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f4f7fb', border: '1px solid #e2e8f0', borderRadius: 12, padding: '12px 16px', textDecoration: 'none', boxSizing: 'border-box' }}
                >
                    <span style={{ color: '#0c3e7d', fontWeight: 700, fontSize: 15, wordBreak: 'break-all' }}>{linkLabel}</span>
                    <span style={{ width: 32, height: 32, minWidth: 32, borderRadius: '50%', background: '#ea492a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 12 }}>
                        <ArrowUpRight size={16} color="white" strokeWidth={2} />
                    </span>
                </a>

                <p style={{ ...s.label, margin: '24px 0 8px' }}>{registerLabel}</p>
                <p style={{ fontSize: 14, color: '#6b7280', margin: '0 0 16px', lineHeight: 1.6 }}>
                    Cơ quan, tổ chức có nhu cầu đăng ký tài khoản vui lòng liên hệ:
                </p>
                <ContactRow icon={User} label="Người liên hệ">
                    <p style={s.value}>{contactName}</p>
                </ContactRow>
                <div style={s.divider} />
                <ContactRow icon={Phone} label="Số điện thoại">
                    <p style={s.value}>{phone}</p>
                </ContactRow>
                <div style={s.divider} />
                <ContactRow icon={Mail} label="Email" last>
                    <a href={`mailto:${email}`} style={{ fontWeight: 700, color: '#2563eb', fontSize: 14, textDecoration: 'none', wordBreak: 'break-all' }}>
                        {email}
                    </a>
                </ContactRow>
            </div>
        </div>

        {/* QR hướng dẫn sử dụng */}
        <div>
            <div style={{ background: '#b81432', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <LayoutGrid size={20} color="white" strokeWidth={2} />
                <span style={s.barTitle}>QR Hướng dẫn sử dụng</span>
            </div>
            <div style={{ padding: '32px 24px', flex: 1, background: '#f8fafc', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 24 }}>
                <div style={{ background: '#fff', padding: 16, borderRadius: 16, border: '1px solid #e2e8f0' }}>
                    <img src={qr} alt={qrAlt} style={{ width: 144, height: 144, objectFit: 'contain', display: 'block' }} />
                </div>
                <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.6, maxWidth: 220, margin: 0 }}>
                    Quét mã QR để xem <span style={{ color: '#0c3e7d', fontWeight: 700 }}>tài liệu hướng dẫn sử dụng chi tiết</span>
                </p>
            </div>
        </div>
    </div>
);

const renderBlock = (b, i) => {
    switch (b.type) {
        case 'heading': return <SectionHeading key={i} {...b} />;
        case 'p': return <Paragraph key={i} {...b} />;
        case 'numbered': return <NumberedFeatures key={i} items={b.items} />;
        case 'stat': return <StatCallout key={i} content={b.content} />;
        case 'bullets': return <LabeledBullets key={i} items={b.items} />;
        case 'simpleBullets': return <SimpleBullets key={i} items={b.items} />;
        case 'access': return <AccessBlock key={i} {...b} />;
        default: return null;
    }
};

/* ---------- Trang ---------- */

const crumbLink = 'text-sm transition-colors font-medium text-[#0958d9] hover:text-[#69b1ff]';

const AIPhapLuatDetailPage = () => {
    const { slug } = useParams();
    const product = getAIProduct(slug);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (product) document.title = `${product.pageTitle} - Cổng Pháp luật quốc gia`;
    }, [product]);

    if (!product) return <Navigate to="/ai-phap-luat" replace />;

    return (
        <div className="bg-white pt-8 pb-6">
            {/* Breadcrumb */}
            <nav className="w-full max-w-[1350px] mx-auto px-4 mb-1 pt-2">
                <ol className="flex items-center text-sm">
                    <li className="flex items-center shrink-0">
                        <Link to="/" className={crumbLink}>Trang chủ</Link>
                    </li>
                    <li className="flex items-center shrink-0">
                        <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
                        <Link to="/ai-phap-luat" className={crumbLink}>AI Pháp luật</Link>
                    </li>
                    <li className="flex items-center min-w-0">
                        <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
                        <span className="truncate text-sm font-medium text-[#293981]">{product.breadcrumb}</span>
                    </li>
                </ol>
            </nav>

            <div className="mb-4">
                <div className="container mx-auto px-4 max-w-[1286px] mt-14">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                        {/* Đầu thẻ */}
                        <div className="p-8 pb-6 border-b border-gray-100 flex flex-col md:flex-row gap-6 items-center justify-between text-center md:text-left">
                            <div className="flex flex-col md:flex-row gap-6 items-center md:items-center">
                                <div className="w-24 h-24 bg-gray-50 rounded-2xl border border-gray-100 p-4 flex items-center justify-center shrink-0 shadow-inner">
                                    <img src={product.logo} alt={product.logoAlt} className={`max-h-full max-w-full object-contain ${product.logoClassName}`} />
                                </div>
                                <div className="space-y-3 max-w-2xl">
                                    <h1 className="text-2xl md:text-4xl font-bold text-[#0a3a73] leading-normal">{product.title}</h1>
                                </div>
                            </div>
                            <div className="shrink-0 w-full md:w-auto mt-2 md:mt-0 flex justify-center">
                                <a
                                    href={product.accessUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#ea492a] hover:bg-[#ea492a]/95 text-white font-bold px-8 py-3.5 rounded-full hover:shadow-lg transition-all duration-300 text-sm active:scale-[0.98] select-none uppercase group"
                                >
                                    Truy cập hệ thống
                                    <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-300" />
                                </a>
                            </div>
                        </div>

                        {/* Nội dung */}
                        <div className="px-8 pt-5 pb-8">
                            <div className="max-w-none text-gray-800 text-[16px] leading-relaxed mb-6">
                                {product.blocks.map(renderBlock)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIPhapLuatDetailPage;
