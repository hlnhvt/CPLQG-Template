import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AI_PRODUCTS } from '../../data/aiPhapLuatData';

const CARD_THEME = {
    red: 'border-red-200 to-red-50/50',
    blue: 'border-blue-200 to-blue-50/50',
};

const AIPhapLuatPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = 'AI pháp luật - Cổng Pháp luật quốc gia';
    }, []);

    return (
        <div className="bg-white pb-6">
            <div className="w-full max-w-[1350px] mx-auto px-4">
                <div className="my-4">
                    <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100 animate-fadeIn mt-2">
                        {/* Phần giới thiệu */}
                        <div className="border-b border-gray-200 pb-6 mb-8 bg-white">
                            <div className="md:px-2 pt-2 text-gray-800 leading-relaxed text-[15px] space-y-4">
                                <h2 className="text-2xl md:text-[30px] md:leading-[45px] font-bold text-[#ea492a] text-center uppercase mb-3 leading-snug">
                                    AI - PHÁP LUẬT
                                </h2>
                                <p className="text-lg font-semibold text-[#0a3a73] text-center leading-snug">
                                    Trí tuệ nhân tạo – Đưa pháp luật đến gần hơn với người dân
                                </p>
                                <p className="text-base leading-6 text-justify indent-6">
                                    Trong thời đại số, việc tiếp cận và tìm hiểu pháp luật không chỉ cần chính xác mà còn cần nhanh chóng, thuận tiện với định hướng xây dựng một nền pháp luật hiện đại, Cổng Pháp luật quốc gia ứng dụng công nghệ trí tuệ nhân tạo (AI) để mang đến một phương thức tiếp cận pháp luật mới, gần gũi hơn với người dân và doanh nghiệp.
                                </p>
                                <p className="text-base leading-6 text-justify indent-6">
                                    AI Pháp luật cho phép người dùng tương tác bằng chính ngôn ngữ tự nhiên, giống như người trao đổi với người (dạng trợ lý). Thay vì phải biết chính xác tên văn bản, điều khoản hay sử dụng những từ khóa pháp lý chuyên ngành, người dùng chỉ cần nêu vấn đề mình đang quan tâm. AI sẽ hỗ trợ phân tích nội dung câu hỏi, tìm kiếm và tổng hợp các thông tin pháp luật liên quan, từ đó cung cấp câu trả lời và căn cứ pháp lý để người dùng thuận tiện tìm hiểu, kiểm chứng.
                                </p>
                                <p className="text-base leading-6 text-justify indent-6">
                                    Việc ứng dụng AI giúp quá trình tra cứu pháp luật trở nên đơn giản và tiết kiệm thời gian hơn. Những vấn đề pháp lý vốn có thể yêu cầu người dân phải tìm kiếm qua nhiều văn bản, nhiều điều khoản khác nhau nay có thể được tiếp cận thông qua một cuộc hội thoại trực quan. AI cũng hỗ trợ diễn giải những nội dung pháp luật phức tạp theo cách dễ hiểu hơn, giúp người dân từng bước hình thành hiểu biết đúng về các quy định liên quan đến quyền, nghĩa vụ và các vấn đề trong đời sống.
                                </p>
                                <p className="text-base leading-6 text-justify indent-6">
                                    AI Pháp luật không thay thế vai trò của các cơ quan nhà nước, luật sư hay chuyên gia pháp lý mà đóng vai trò là <strong>công cụ hỗ trợ tiếp cận và khai thác thông tin pháp luật</strong>. Người dùng có thể sử dụng AI như một điểm bắt đầu để tìm hiểu vấn đề, tiếp cận các căn cứ pháp lý và chủ động kiểm tra thông tin trước khi đưa ra quyết định.
                                </p>
                                <p className="text-base leading-6 text-justify indent-6">
                                    Nhằm cung cấp và hỗ trợ người dân và doanh nghiệp, Cổng Pháp luật quốc gia đã phối hợp với các đơn vị cung cấp một số AI về pháp luật.
                                </p>
                                <p className="text-base leading-6 text-justify indent-6">
                                    Với sự kết hợp giữa <strong>dữ liệu pháp luật chính thống và công nghệ trí tuệ nhân tạo</strong>, Cổng Pháp luật quốc gia hướng tới việc xây dựng một môi trường pháp luật số hiện đại, nơi pháp luật không còn là những văn bản khó tiếp cận mà trở thành nguồn thông tin có thể được tìm hiểu một cách <strong>nhanh chóng, thuận tiện và dễ hiểu hơn</strong>.
                                </p>
                                <div
                                    style={{
                                        background: '#f4f7fb',
                                        borderLeft: '4px solid #ea492a',
                                        borderRadius: '0 12px 12px 0',
                                        padding: '14px 20px',
                                        marginTop: 24,
                                    }}
                                >
                                    <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#0a3a73' }}>
                                        AI Pháp luật – Đồng hành cùng người dân trên hành trình hiểu và tiếp cận pháp luật.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Danh sách AI */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                            {AI_PRODUCTS.map((p) => (
                                <div
                                    key={p.slug}
                                    className={`border ${CARD_THEME[p.cardTheme]} rounded-xl p-5 hover:shadow-md transition-shadow bg-gradient-to-br from-white text-center flex flex-col items-center group`}
                                >
                                    <div className="mb-4 flex items-center justify-center h-16 w-full overflow-hidden">
                                        <img
                                            src={p.cardLogo}
                                            alt={p.cardLogoAlt}
                                            className="h-14 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    <h3 className="font-bold text-gray-800 mb-3 uppercase text-xl px-2">{p.cardName}</h3>
                                    <div className="mt-auto w-full flex gap-3">
                                        <Link
                                            to={`/ai-phap-luat/${p.slug}`}
                                            className="flex-1 bg-white border border-gray-400 hover:border-gray-600 text-gray-700 font-bold py-2 px-3 rounded-full hover:bg-gray-50 transition text-[13px]"
                                        >
                                            Giới thiệu
                                        </Link>
                                        <a
                                            href={p.accessUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 bg-[#ea492a] border border-[#ea492a] text-white font-bold py-2 px-3 rounded-full hover:bg-[#ea492a]/95 hover:shadow-md transition text-[13px]"
                                        >
                                            Truy cập
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIPhapLuatPage;
