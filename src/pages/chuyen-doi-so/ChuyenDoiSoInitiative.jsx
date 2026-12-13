import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, Fingerprint, Lightbulb, Paperclip, Send, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { saveInitiative } from '../../data/cdsInitiativeStore';
import { C, Reveal, titleGradient } from './ChuyenDoiSoShared';

const DRUM_IMG = '/images/chuyen-doi-so/trong-dong-line.webp';
const DIVIDER = { borderColor: 'var(--cds-badge-bg)' };
const OPEN_FLAG = 'cds-open-initiative';

// Lĩnh vực của sáng kiến
const TOPICS = [
    'Hoàn thiện thể chế, chính sách về chuyển đổi số trong lĩnh vực pháp luật',
    'Xây dựng, quản lý, khai thác dữ liệu pháp luật',
    'Phát triển dịch vụ pháp lý số phục vụ người dân, doanh nghiệp',
    'Ứng dụng trí tuệ nhân tạo, công nghệ số trong xây dựng và thi hành pháp luật',
    'Khác',
];
const GOLD_BTN = { background: 'linear-gradient(135deg, #ffd85a, #ffc219 45%, #f59e0b)', color: '#051440' };

const fieldCls = 'w-full rounded-xl border px-3.5 py-2.5 text-[14.5px] outline-none transition-shadow focus:shadow-[0_0_0_3px_rgba(255,194,25,0.25)]';
const fieldStyle = { background: 'var(--cds-badge-bg)', color: C.text, borderColor: 'var(--cds-chip-border)' };
const Label = ({ children, required, htmlFor }) => (
    <label htmlFor={htmlFor} className="block text-[13.5px] font-semibold mb-1.5" style={{ color: C.text }}>
        {children}{required && <span className="ml-0.5" style={{ color: '#f87171' }}>*</span>}
    </label>
);

/* Biểu mẫu gửi sáng kiến: người gửi lấy theo tài khoản VNeID; chưa đăng nhập thì khóa các trường */
const InitiativeForm = ({ user, onLogin }) => {
    const empty = { topic: '', title: '', issue: '', solution: '', effect: '', agree: false };
    const [form, setForm] = useState(empty);
    const [file, setFile] = useState('');
    const [errors, setErrors] = useState({});
    const [done, setDone] = useState(false);
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
    const locked = !user;

    const submit = (e) => {
        e.preventDefault();
        if (locked) return;
        const err = {};
        if (!form.topic) err.topic = 'Vui lòng chọn lĩnh vực.';
        if (!form.title.trim()) err.title = 'Vui lòng nhập tên sáng kiến.';
        if (!form.solution.trim()) err.solution = 'Vui lòng nhập nội dung sáng kiến, giải pháp đề xuất.';
        if (!form.agree) err.agree = 'Vui lòng xác nhận cam kết trước khi gửi.';
        setErrors(err);
        if (!Object.keys(err).length) {
            // Lưu sáng kiến vào trang cá nhân của người gửi, kèm thư cảm ơn của Cổng
            saveInitiative(user.cccd, user.name, { topic: form.topic, title: form.title.trim(), issue: form.issue.trim(), solution: form.solution.trim(), effect: form.effect.trim(), file });
            setDone(true);
        }
    };
    const reset = () => { setForm(empty); setFile(''); setErrors({}); setDone(false); };

    if (done) {
        return (
            <div className="cds-in text-center py-8 px-4">
                <span className="mx-auto w-14 h-14 rounded-full flex items-center justify-center" style={{ background: 'rgba(52,211,153,0.15)', color: '#34d399' }}><CheckCircle2 size={30} /></span>
                <h4 className="mt-4 text-[19px] font-semibold" style={{ color: C.text }}>Gửi sáng kiến thành công</h4>
                <p className="mt-2 text-[14.5px] leading-relaxed max-w-[520px] mx-auto" style={{ color: C.meta }}>
                    Cổng Pháp luật quốc gia trân trọng cảm ơn Ông/Bà đã đóng góp sáng kiến cho công tác chuyển đổi số. Sáng kiến và thư cảm ơn của Cổng đã được lưu tại mục “Sáng kiến chuyển đổi số của tôi” trong trang cá nhân.
                </p>
                <p className="mt-4"><Link to="/ca-nhan/sang-kien-chuyen-doi-so" className="text-[14px] font-semibold underline underline-offset-4" style={{ color: C.gold }}>Xem trong trang cá nhân</Link></p>
                <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold border" style={{ color: C.text, borderColor: 'var(--cds-chip-border)', background: 'var(--cds-badge-bg)' }}>
                    Gửi sáng kiến khác
                </button>
            </div>
        );
    }

    const err = (k) => errors[k] && <p className="mt-1 text-[12.5px] text-red-400">{errors[k]}</p>;

    return (
        <form onSubmit={submit} noValidate>
            {/* Người gửi: theo tài khoản VNeID */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 mb-5" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-panel)' }}>
                {user ? (
                    <p className="flex items-center gap-2 text-[14px]" style={{ color: C.meta }}>
                        <ShieldCheck size={16} style={{ color: '#34d399' }} /> Người gửi: <b style={{ color: C.text }}>{user.name}</b> <span>(đã xác thực VNeID)</span>
                    </p>
                ) : (
                    <>
                        <p className="flex items-center gap-2 text-[14px]" style={{ color: C.meta }}>
                            <Fingerprint size={16} style={{ color: C.gold }} /> Vui lòng đăng nhập bằng tài khoản định danh điện tử VNeID để gửi sáng kiến.
                        </p>
                        <button type="button" onClick={onLogin} className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-[14px] font-semibold transition-shadow hover:shadow-[0_0_24px_rgba(255,194,25,0.35)]" style={GOLD_BTN}>
                            <Fingerprint size={16} /> Đăng nhập VNeID
                        </button>
                    </>
                )}
            </div>

            <fieldset disabled={locked} className={`grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4 transition-opacity ${locked ? 'opacity-60' : ''}`}>
                <div>
                    <Label htmlFor="sk-topic" required>Lĩnh vực</Label>
                    <select id="sk-topic" value={form.topic} onChange={set('topic')} className={fieldCls} style={fieldStyle}>
                        <option value="" style={{ color: '#0b1f4d' }}>-- Chọn lĩnh vực --</option>
                        {TOPICS.map((t) => <option key={t} value={t} style={{ color: '#0b1f4d' }}>{t}</option>)}
                    </select>
                    {err('topic')}
                </div>
                <div>
                    <Label htmlFor="sk-title" required>Tên sáng kiến</Label>
                    <input id="sk-title" value={form.title} onChange={set('title')} maxLength={250} className={fieldCls} style={fieldStyle} />
                    {err('title')}
                </div>
                <div className="md:col-span-2">
                    <Label htmlFor="sk-solution" required>Nội dung sáng kiến, giải pháp đề xuất</Label>
                    <textarea id="sk-solution" rows={4} value={form.solution} onChange={set('solution')} className={fieldCls} style={fieldStyle} />
                    {err('solution')}
                </div>
                <div>
                    <Label htmlFor="sk-issue">Thực trạng, vấn đề đặt ra</Label>
                    <textarea id="sk-issue" rows={3} value={form.issue} onChange={set('issue')} className={fieldCls} style={fieldStyle} />
                </div>
                <div>
                    <Label htmlFor="sk-effect">Hiệu quả dự kiến</Label>
                    <textarea id="sk-effect" rows={3} value={form.effect} onChange={set('effect')} className={fieldCls} style={fieldStyle} />
                </div>
                <div className="md:col-span-2">
                    <Label>Tài liệu đính kèm</Label>
                    <label className={`flex items-center gap-2.5 rounded-xl border border-dashed px-4 py-3 text-[13.5px] ${locked ? '' : 'cursor-pointer'}`} style={fieldStyle}>
                        <Paperclip size={16} style={{ color: C.gold }} />
                        <span className="truncate">{file || 'Chọn tệp (PDF, DOCX; tối đa 10 MB)'}</span>
                        <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => setFile(e.target.files?.[0]?.name || '')} />
                    </label>
                </div>
                <div className="md:col-span-2 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <div>
                        <label className="flex items-start gap-2.5 text-[13.5px] leading-relaxed cursor-pointer max-w-[720px]" style={{ color: C.text }}>
                            <input type="checkbox" checked={form.agree} onChange={set('agree')} className="mt-1 accent-amber-400" />
                            <span>Tôi cam kết thông tin cung cấp là trung thực và đồng ý để Cổng Pháp luật quốc gia sử dụng nội dung sáng kiến.</span>
                        </label>
                        {err('agree')}
                    </div>
                    <button type="submit" className="shrink-0 self-end inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold" style={GOLD_BTN}>
                        <Send size={15} /> Gửi sáng kiến
                    </button>
                </div>
            </fieldset>
        </form>
    );
};

/* ===================== Khối "Đóng góp sáng kiến trong công tác chuyển đổi số" ===================== */

// bare: chỉ hiển thị phiếu gửi (dùng khi trang đã có tiêu đề, lời mời riêng)
export const InitiativeBlock = ({ bare = false }) => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const ref = useRef(null);

    // Quay lại sau khi đăng nhập VNeID: cuộn tới khối
    useEffect(() => {
        let flag = false;
        try { flag = sessionStorage.getItem(OPEN_FLAG) === '1'; } catch { /* bỏ qua */ }
        if (user && flag) {
            try { sessionStorage.removeItem(OPEN_FLAG); } catch { /* bỏ qua */ }
            setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400);
        }
    }, [user]);

    const login = () => {
        try { sessionStorage.setItem(OPEN_FLAG, '1'); } catch { /* bỏ qua */ }
        navigate('/dang-nhap', { state: { from: location } });
    };

    if (bare) {
        return (
            <div ref={ref} id="dong-gop-sang-kien" className="scroll-mt-6 rounded-2xl border p-6 md:p-8" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                <InitiativeForm user={user} onLogin={login} />
            </div>
        );
    }

    return (
        <section ref={ref} id="dong-gop-sang-kien" className="pt-14 scroll-mt-6" aria-labelledby="cds-init-title">
            <div className="pb-3 mb-6 border-b" style={DIVIDER}>
                <h2 id="cds-init-title" className="text-[24px] sm:text-[28px] md:text-[32px] font-semibold leading-tight" style={titleGradient}>Đóng góp sáng kiến trong công tác chuyển đổi số</h2>
            </div>

            <Reveal className="relative overflow-hidden rounded-2xl border" style={{ borderColor: 'var(--cds-chip-border)', background: 'var(--cds-card-bg)' }}>
                <img src={DRUM_IMG} alt="" aria-hidden="true" className="cds-drum-img absolute -right-40 -top-48 w-[620px] h-[620px] max-w-none opacity-[0.08] pointer-events-none" />
                <span className="absolute -top-24 -left-24 w-72 h-72 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,194,25,0.14), transparent 70%)' }} />

                <div className="relative p-6 md:p-9">
                    {/* Mô tả */}
                    <div className="pb-6 mb-6 border-b" style={DIVIDER}>
                        <span className="inline-flex items-center gap-2 text-[13px] font-semibold" style={{ color: C.gold }}>
                            <Lightbulb size={16} /> Chung tay hoàn thiện, thúc đẩy chuyển đổi số
                        </span>
                        <p className="mt-3 text-[16px] leading-[1.75] sm:text-justify max-w-[900px]" style={{ color: C.text }}>
                            Cổng Pháp luật quốc gia trân trọng mời người dân, doanh nghiệp, cơ quan, tổ chức, chuyên gia, nhà khoa học tham gia đóng góp ý kiến, sáng kiến, giải pháp nhằm hoàn thiện và thúc đẩy công tác chuyển đổi số trong xây dựng và thi hành pháp luật, góp phần xây dựng hệ thống pháp luật công khai, minh bạch, dễ tiếp cận, lấy người dân, doanh nghiệp làm trung tâm.
                        </p>
                    </div>

                    {/* Biểu mẫu */}
                    <InitiativeForm user={user} onLogin={login} />
                </div>
            </Reveal>
        </section>
    );
};
