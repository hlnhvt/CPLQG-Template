import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Heart, Lightbulb, Paperclip, Plus, Search } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { listInitiatives } from '../../data/cdsInitiativeStore';

/* Trang cá nhân: các sáng kiến chuyển đổi số đã gửi và thư cảm ơn của Cổng (không có trạng thái xử lý) */
const UserCdsInitiativesPage = () => {
    const { user } = useAuth();
    const owner = user?.cccd || '';
    const items = useMemo(() => (owner ? listInitiatives(owner) : []), [owner]);
    const [q, setQ] = useState('');
    const [open, setOpen] = useState(items[0]?.id || null);
    const list = items.filter((x) => x.title.toLowerCase().includes(q.toLowerCase()));

    return (
        <div className="animate-fadeIn pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#0f4c81]">Sáng kiến chuyển đổi số của tôi</h1>
                    <p className="text-gray-500 text-sm mt-1">Các sáng kiến bạn đã gửi tại Chuyên trang Chuyển đổi số và thư cảm ơn của Cổng Pháp luật quốc gia</p>
                </div>
                <Link to="/chuyen-doi-so#dong-gop-sang-kien" className="flex items-center justify-center gap-2 bg-[#0f4c81] hover:bg-blue-800 text-white px-5 py-2.5 rounded-lg font-medium transition-colors">
                    <Plus size={18} /> Gửi sáng kiến mới
                </Link>
            </div>

            {items.length > 0 && (
                <div className="bg-white p-4 rounded-xl border border-gray-100 mb-6 flex items-center gap-3">
                    <div className="relative flex-1 max-w-md">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm theo tên sáng kiến" className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-500" />
                    </div>
                    <span className="text-sm text-gray-500">{items.length} sáng kiến</span>
                </div>
            )}

            {items.length === 0 && (
                <div className="bg-white rounded-xl border border-gray-100 p-10 text-center">
                    <span className="mx-auto w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center"><Lightbulb size={22} /></span>
                    <p className="mt-3 font-semibold text-gray-800">Bạn chưa gửi sáng kiến nào</p>
                    <p className="mt-1 text-sm text-gray-500">Sáng kiến bạn gửi tại Chuyên trang Chuyển đổi số sẽ được lưu tại đây, kèm thư cảm ơn của Cổng Pháp luật quốc gia.</p>
                    <Link to="/chuyen-doi-so#dong-gop-sang-kien" className="inline-block mt-4 text-sm font-semibold text-[#0f4c81] hover:underline">Gửi sáng kiến</Link>
                </div>
            )}

            <div className="space-y-4">
                {list.map((x) => {
                    const on = open === x.id;
                    return (
                        <div key={x.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                            <button type="button" onClick={() => setOpen(on ? null : x.id)} className="w-full text-left p-5 flex gap-4 items-start">
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-gray-500">{x.id} · Gửi ngày {x.date}</p>
                                    <h3 className="mt-1 font-bold text-gray-900 leading-snug">{x.title}</h3>
                                    <p className="mt-1 text-sm text-gray-500">{x.topic}</p>
                                </div>
                                <span className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600"><Heart size={14} /> Đã nhận thư cảm ơn</span>
                                {on ? <ChevronUp size={18} className="text-gray-400 shrink-0" /> : <ChevronDown size={18} className="text-gray-400 shrink-0" />}
                            </button>
                            {on && (
                                <div className="px-5 pb-5 border-t border-gray-100">
                                    <dl className="mt-4 space-y-3 text-sm">
                                        <div><dt className="font-semibold text-gray-700">Nội dung sáng kiến, giải pháp đề xuất</dt><dd className="mt-1 text-gray-600 whitespace-pre-line">{x.solution}</dd></div>
                                        {x.issue && <div><dt className="font-semibold text-gray-700">Thực trạng, vấn đề đặt ra</dt><dd className="mt-1 text-gray-600 whitespace-pre-line">{x.issue}</dd></div>}
                                        {x.effect && <div><dt className="font-semibold text-gray-700">Hiệu quả dự kiến</dt><dd className="mt-1 text-gray-600 whitespace-pre-line">{x.effect}</dd></div>}
                                        {x.file && <div className="flex items-center gap-1.5 text-gray-600"><Paperclip size={14} /> {x.file}</div>}
                                    </dl>
                                    <div className="mt-5 rounded-lg border border-rose-100 bg-rose-50/50 p-5">
                                        <p className="flex items-center gap-2 text-sm font-bold text-rose-700"><Heart size={15} /> Thư cảm ơn</p>
                                        <p className="mt-0.5 text-xs text-gray-500">{x.thanks.from} · {x.thanks.date}</p>
                                        <p className="mt-3 text-sm leading-relaxed text-gray-700 whitespace-pre-line">{x.thanks.text}</p>
                                        <p className="mt-3 text-sm font-semibold text-gray-800 text-right">Cổng Pháp luật quốc gia</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default UserCdsInitiativesPage;
