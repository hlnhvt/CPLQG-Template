// Chuyên mục "Chuyển đổi số trong Xây dựng và Thi hành pháp luật"
// Danh sách phần mềm, hệ thống thông tin, cơ sở dữ liệu phục vụ chuyển đổi số của Bộ Tư pháp.
//
// NGUYÊN TẮC NỘI DUNG
// - Mô tả, chức năng, văn bản pháp lý và số liệu CHỈ lấy từ các nguồn trong SOURCES (tra cứu ngày 11/12/2026),
//   diễn đạt lại theo văn phong hành chính; không bổ sung số liệu ước đoán.
// - Không đưa lên giao diện các thông tin chỉ thấy ở đoạn trích kết quả tìm kiếm hoặc mâu thuẫn giữa các nguồn.
// - Cần đơn vị nghiệp vụ rà soát, cập nhật trước khi công bố chính thức.
import {
    FileCheck2, Users, Gavel, ShieldCheck, Library, Landmark, Database,
    FolderOpen, Gauge, BarChart3, Network, ScanSearch, Mic, Sparkles,
} from 'lucide-react';

/* ============================== NGUỒN ============================== */

export const SOURCES = {
    dcpl1025: {
        site: 'danchuphapluat.vn', date: '27/10/2025',
        title: 'Hoạt động ứng dụng công nghệ thông tin, chuyển đổi số tại Bộ, ngành Tư pháp – Thực trạng và định hướng phát triển trong kỷ nguyên mới',
        url: 'https://danchuphapluat.vn/hoat-dong-ung-dung-cong-nghe-thong-tin-chuyen-doi-so-tai-bo-nganh-tu-phap-thuc-trang-va-dinh-huong-phat-trien-trong-ky-nguyen-moi-7789.html',
    },
    dbnd1130: {
        site: 'daibieunhandan.vn', date: '30/11/2026',
        title: 'Bộ Tư pháp: Khơi thông điểm nghẽn, tạo đột phá trong chuyển đổi số',
        url: 'https://daibieunhandan.vn/bo-tu-phap-khoi-thong-diem-nghen-tao-dot-pha-trong-chuyen-doi-so-10445592.html',
    },
    moj1128: {
        site: 'moj.gov.vn', date: '28/11/2026',
        title: 'Bộ Tư pháp về đích 100% nhiệm vụ trong Chiến dịch 100 ngày tháo gỡ điểm nghẽn chuyển đổi số',
        url: 'https://moj.gov.vn/portal/tin-tuc/chi-tiet/bo-tu-phap-ve-ich-100-nhiem-vu-trong-chien-dich-100-ngay-thao-go-iem-nghen-chuyen-oi-so-tu-kien-tao-du-lieu-lon-en-loi-ich-o-em-uoc-cho-nguoi-dan-tp7r71aa0f.html',
    },
    bpl1128: {
        site: 'baophapluat.vn', date: '28/11/2026',
        title: 'Bộ Tư pháp về đích 100% nhiệm vụ trong Chiến dịch 100 ngày tháo gỡ điểm nghẽn chuyển đổi số',
        url: 'https://baophapluat.vn/bo-tu-phap-ve-dich-100-nhiem-vu-trong-chien-dich-100-ngay-thao-go-diem-nghen-chuyen-doi-so-tu-kien-tao-du-lieu-lon-den-loi-ich-do-dem-duoc-cho-nguoi-dan.html',
    },
    dcpl1017: {
        site: 'danchuphapluat.vn', date: '17/10/2026',
        title: 'Nâng cao chất lượng triển khai các nhiệm vụ chuyển đổi số tại Bộ Tư pháp',
        url: 'https://danchuphapluat.vn/nang-cao-chat-luong-trien-khai-cac-nhiem-vu-chuyen-doi-so-tai-bo-tu-phap-10514.html',
    },
    dcpl1009tthc: {
        site: 'danchuphapluat.vn', date: '09/10/2026',
        title: 'Bộ Tư pháp hướng dẫn thực hiện thủ tục hành chính trên môi trường điện tử',
        url: 'https://danchuphapluat.vn/bo-tu-phap-huong-dan-thuc-hien-thu-tuc-hanh-chinh-tren-moi-truong-dien-tu-10449.html',
    },
    lsvn1130: {
        site: 'lsvn.vn', date: '30/11/2026',
        title: 'Bộ Tư pháp hoàn thành các mục tiêu Kế hoạch 100 ngày tháo gỡ điểm nghẽn chuyển đổi số',
        url: 'https://lsvn.vn/bo-tu-phap-hoan-thanh-cac-muc-tieu-ke-hoach-100-ngay-thao-go-diem-nghen-chuyen-doi-so-a183320.html',
    },
    bpl0709: {
        site: 'baophapluat.vn', date: '09/07/2026',
        title: 'Tự hào chặng đường 25 năm hình thành và phát triển công tác đăng ký biện pháp bảo đảm',
        url: 'https://baophapluat.vn/tu-hao-chang-duong-25-nam-hinh-thanh-va-phat-trien-cong-tac-dang-ky-bien-phap-bao-dam.html',
    },
    vt0131: {
        site: 'viettimes.vn', date: '31/01/2025',
        title: '10.000 lượt người ngồi nhà tra cứu thông tin về tài sản bảo đảm mỗi ngày',
        url: 'https://viettimes.vn/10000-luot-nguoi-ngoi-nha-tra-cuu-thong-tin-ve-tai-san-bao-dam-moi-ngay-post182225.html',
    },
    dcpl2023gdbd: {
        site: 'danchuphapluat.vn', date: '17/09/2023',
        title: 'Nâng cao chất lượng dịch vụ đăng ký, cung cấp thông tin về biện pháp bảo đảm qua Hệ thống đăng ký trực tuyến bằng động sản',
        url: 'https://danchuphapluat.vn/nang-cao-chat-luong-dich-vu-dang-ky-cung-cap-thong-tin-ve-bien-phap-bao-dam-qua-he-thong-dang-ky-truc-tuyen-bang-dong-san-3116.html',
    },
    bpl0531: {
        site: 'baophapluat.vn', date: '31/05/2025',
        title: 'Thủ tướng Phạm Minh Chính khai trương Cổng Pháp luật quốc gia',
        url: 'https://doanhnhan.baophapluat.vn/thu-tuong-pham-minh-chinh-khai-truong-cong-phap-luat-quoc-gia-83374.html',
    },
    moj0714: {
        site: 'moj.gov.vn', date: '14/07/2026',
        title: 'Thủ tướng Chính phủ ban hành hai quyết định quan trọng về phát triển Cổng Pháp luật quốc gia',
        url: 'https://moj.gov.vn/portal/tin-tuc/chi-tiet/thu-tuong-chinh-phu-ban-hanh-hai-quyet-inh-quan-trong-ve-phat-trien-cong-phap-luat-quoc-gia-ti5ygc494f.html',
    },
    lvn35: {
        site: 'luatvietnam.vn', date: '13/07/2026',
        title: 'Quyết định 35/2026/QĐ-TTg ban hành Quy chế quản lý, vận hành, khai thác Cổng Pháp luật quốc gia',
        url: 'https://luatvietnam.vn/tu-phap/quyet-dinh-35-2026-qd-ttg-quy-che-quan-ly-cong-phap-luat-quoc-gia-440328-d1.html',
    },
    dataMoj: {
        site: 'data.moj.gov.vn', date: '11/12/2026',
        title: 'Cổng dữ liệu Bộ Tư pháp',
        url: 'https://data.moj.gov.vn',
    },
    mojHt0827: {
        site: 'moj.gov.vn', date: '27/08/2026',
        title: 'Ký Quy chế phối hợp về việc sử dụng, quản lý tài nguyên hạ tầng kỹ thuật tại Trung tâm Dữ liệu quốc gia',
        url: 'https://moj.gov.vn/portal/tin-tuc/chi-tiet/ky-quy-che-phoi-hop-ve-viec-su-dung-quan-ly-tai-nguyen-ha-tang-ky-thuat-tai-trung-tam-du-lieu-quoc-gia-giua-cuc-hanh-chinh-tu-phap-cuc-cong-nghe-thong-tin---bo-tu-phap-va-trung-tam-du-lieu-quoc-gia-bo-cong-an-tkerq263dd.html',
    },
    nd1027: {
        site: 'Báo Nhân Dân (đăng lại trên baolaocai.vn)', date: '27/10/2026',
        title: '145 triệu dữ liệu hộ tịch – Bước tiến trong xây dựng Chính phủ số',
        url: 'https://baolaocai.vn/145-trieu-du-lieu-ho-tich-buoc-tien-trong-xay-dung-chinh-phu-so-post912881.html',
    },
    luatHt: {
        site: 'xaydungchinhsach.chinhphu.vn', date: '02/06/2026',
        title: 'Toàn văn Luật Hộ tịch số 03/2026/QH16',
        url: 'https://xaydungchinhsach.chinhphu.vn/toan-van-luat-ho-tich-so-03-2026-qh16-119260527163142286.htm',
    },
    vnp0403: {
        site: 'vietnamplus.vn', date: '03/04/2026',
        title: 'Bộ Tư pháp khai trương Nền tảng số Thi hành án dân sự',
        url: 'https://www.vietnamplus.vn/bo-tu-phap-khai-truong-nen-tang-so-thi-hanh-an-dan-su-post1102782.vnp',
    },
    thads0113: {
        site: 'thads.moj.gov.vn', date: '13/01/2026',
        title: 'Một số nội dung quy định tại Luật Thi hành án dân sự năm 2025 có hiệu lực từ 20/01/2026',
        url: 'https://thads.moj.gov.vn/lamdong/tin-tuc/chi-tiet/mot-so-noi-dung-quy-inh-tai-luat-thi-hanh-an-dan-su-nam-2025-co-hieu-luc-tu-20012026-tdudd6f600.html',
    },
    dcpl0918: {
        site: 'danchuphapluat.vn', date: '18/09/2026',
        title: 'Tái cấu trúc quy trình thủ tục thi hành án dân sự: Cắt giảm 96,6% chi phí tuân thủ, nâng cao trải nghiệm trên môi trường số',
        url: 'https://danchuphapluat.vn/tai-cau-truc-quy-trinh-thu-tuc-thi-hanh-an-dan-su-cat-giam-966-chi-phi-tuan-thu-nang-cao-trai-nghiem-tren-moi-truong-so-10336.html',
    },
    vbpl: {
        site: 'vbpl.vn', date: '11/12/2026',
        title: 'Giới thiệu Cơ sở dữ liệu quốc gia về pháp luật',
        url: 'https://vbpl.vn/gioi-thieu',
    },
    nd52: {
        site: 'caselaw.vn', date: '28/05/2015',
        title: 'Nghị định 52/2015/NĐ-CP về Cơ sở dữ liệu quốc gia về pháp luật',
        url: 'https://caselaw.vn/van-ban-phap-luat/116826-nghi-dinh-52-2015-nd-cp-ve-co-so-du-lieu-quoc-gia-ve-phap-luat',
    },
    mojVbpl0423: {
        site: 'moj.gov.vn', date: '23/04/2026',
        title: 'Khai trương Cơ sở dữ liệu quốc gia về pháp luật phiên bản mới',
        url: 'https://moj.gov.vn/portal/tin-tuc/chi-tiet/khai-truong-co-so-du-lieu-quoc-gia-ve-phap-luat-phien-ban-moi-tdxgbsd58c.html',
    },
    dcplVbpl0423: {
        site: 'danchuphapluat.vn', date: '23/04/2026',
        title: 'Lễ khai trương Cơ sở dữ liệu quốc gia về pháp luật phiên bản mới và Hệ thống thông tin hỗ trợ tổng rà soát văn bản quy phạm pháp luật',
        url: 'https://danchuphapluat.vn/le-khai-truong-co-so-du-lieu-quoc-gia-ve-phap-luat-phien-ban-moi-va-he-thong-thong-tin-ho-tro-tong-ra-soat-van-ban-quy-pham-phap-luat-9289.html',
    },
    dbnd0803: {
        site: 'daibieunhandan.vn', date: '03/08/2024',
        title: 'Cơ sở dữ liệu quốc gia về pháp luật: Công khai, minh bạch và dễ tiếp cận',
        url: 'https://daibieunhandan.vn/co-so-du-lieu-quoc-gia-ve-phap-luat-cong-khai-minh-bach-va-de-tiep-can-post383130.html',
    },
    dcpl1230: {
        site: 'danchuphapluat.vn', date: '30/12/2025',
        title: 'Tổng kết 10 năm xây dựng và vận hành Cơ sở dữ liệu quốc gia về pháp luật',
        url: 'https://danchuphapluat.vn/tong-ket-10-nam-xay-dung-va-van-hanh-co-so-du-lieu-quoc-gia-ve-phap-luat-8290.html',
    },
    dcpl0318: {
        site: 'danchuphapluat.vn', date: '18/03/2026',
        title: 'Tăng tốc triển khai Hệ thống IOC, nâng cao hiệu quả Hệ thống quản lý văn bản và điều hành của Bộ Tư pháp',
        url: 'https://danchuphapluat.vn/tang-toc-trien-khai-he-thong-ioc-nang-cao-hieu-qua-he-thong-quan-ly-van-ban-va-dieu-hanh-cua-bo-tu-phap-8903.html',
    },
    mojIoc0731: {
        site: 'moj.gov.vn', date: '31/07/2026',
        title: 'Tiếp tục cập nhật, hoàn thiện Nền tảng tổng hợp, phân tích dữ liệu tập trung của Bộ Tư pháp',
        url: 'https://moj.gov.vn/portal/tin-tuc/chi-tiet/tiep-tuc-cap-nhat-hoan-thien-nen-tang-tong-hop-phan-tich-du-lieu-tap-trung-cua-bo-tu-phap-tj1j5613ae.html',
    },
    lvn2626: {
        site: 'luatvietnam.vn', date: '30/12/2020',
        title: 'Quyết định 2626/QĐ-BTP Quy chế quản lý, sử dụng Phần mềm thống kê ngành Tư pháp',
        url: 'https://luatvietnam.vn/tu-phap/quyet-dinh-2626-qd-btp-quy-che-quan-ly-su-dung-phan-mem-thong-ke-nganh-tu-phap-197564-d1.html',
    },
    sggp0310: {
        site: 'sggp.org.vn', date: '10/03/2025',
        title: 'Ứng dụng trợ lý ảo trong xây dựng và kiểm tra, rà soát văn bản pháp luật',
        url: 'https://www.sggp.org.vn/ung-dung-tro-ly-ao-trong-xay-dung-va-kiem-tra-ra-soat-van-ban-phap-luat-post785389.html',
    },
    mojAi0521: {
        site: 'moj.gov.vn', date: '21/05/2026',
        title: 'Ứng dụng AI làm trợ lý ảo cho tổng rà soát hệ thống văn bản quy phạm pháp luật',
        url: 'https://moj.gov.vn/portal/tin-tuc/chi-tiet/ung-dung-ai-lam-tro-ly-ao-cho-tong-ra-soat-he-thong-van-ban-quy-pham-phap-luat-tfdnsw1d3e.html',
    },
    dcpl1009ai: {
        site: 'danchuphapluat.vn', date: '09/10/2026',
        title: 'Ứng dụng trí tuệ nhân tạo và dữ liệu số – đòn bẩy bứt phá trong công tác xây dựng, kiểm tra, rà soát và tổ chức thi hành pháp luật',
        url: 'https://danchuphapluat.vn/ung-dung-tri-tue-nhan-tao-va-du-lieu-so-don-bay-but-pha-trong-cong-tac-xay-dung-kiem-tra-ra-soat-va-to-chuc-thi-hanh-phap-luat-10468.html',
    },
    bpl0327: {
        site: 'baophapluat.vn', date: '27/03/2026',
        title: 'Tăng tốc triển khai nhiệm vụ chuyển đổi số trong Bộ Tư pháp',
        url: 'https://doanhnhan.baophapluat.vn/tang-toc-trien-khai-nhiem-vu-chuyen-doi-so-trong-bo-tu-phap-76e2487b.html',
    },
    bpl1223: {
        site: 'baophapluat.vn', date: '23/12/2025',
        title: 'Gần 230 nghìn câu hỏi được gửi đến AI Pháp luật trên Cổng Pháp luật quốc gia',
        url: 'https://baophapluat.vn/gan-230-nghin-cau-hoi-duoc-gui-den-ai-phap-luat-tren-cong-phap-luat-quoc-gia.html',
    },
    dcpl0619: {
        site: 'danchuphapluat.vn', date: '19/06/2026',
        title: 'Xây dựng, hoàn thiện Cổng Pháp luật quốc gia phát triển xứng tầm',
        url: 'https://danchuphapluat.vn/xay-dung-hoan-thien-cong-phap-luat-quoc-gia-phat-trien-xung-tam-9721.html',
    },
    bplVda: {
        site: 'baophapluat.vn', date: '05/10/2024',
        title: 'Bộ Tư pháp lần đầu được vinh danh “Cơ quan Nhà nước chuyển đổi số xuất sắc 2024”',
        url: 'https://baophapluat.vn/bo-tu-phap-lan-dau-duoc-vinh-danh-co-quan-nha-nuoc-chuyen-doi-so-xuat-sac-2024-post527707.html',
    },
    dcplVda: {
        site: 'danchuphapluat.vn', date: '06/10/2024',
        title: 'Cục Đăng ký quốc gia giao dịch bảo đảm được vinh danh “Cơ quan Nhà nước chuyển đổi số xuất sắc 2024”',
        url: 'https://danchuphapluat.vn/cuc-dang-ky-quoc-gia-giao-dich-bao-dam-duoc-vinh-danh-co-quan-nha-nuoc-chuyen-doi-so-xuat-sac-2024-5255.html',
    },
    aipl: {
        site: 'Cổng Pháp luật quốc gia', date: '', internal: true,
        title: 'Chuyên mục AI pháp luật', url: '/ai-phap-luat',
    },
};

/* ============================== NHÓM HỆ THỐNG ============================== */

export const CATEGORIES = [
    { key: 'phuc-vu', label: 'Phục vụ người dân, doanh nghiệp', from: '#1d4ed8', to: '#0ea5e9' },
    { key: 'du-lieu', label: 'Dữ liệu số', from: '#0f766e', to: '#2dd4bf' },
    { key: 'dieu-hanh', label: 'Quản trị, điều hành', from: '#4338ca', to: '#a78bfa' },
    { key: 'ai', label: 'Trí tuệ nhân tạo', from: '#c2410c', to: '#fbbf24' },
];
export const getCategory = (key) => CATEGORIES.find((c) => c.key === key);

// Số liệu tổng quan (có nguồn)
export const OVERVIEW = [
    { value: '10,9 triệu', label: 'hồ sơ thủ tục hành chính, 97% nộp trực tuyến', source: 'dcpl1017' },
    { value: '126 triệu', label: 'dữ liệu hộ tịch điện tử đã được chuẩn hóa', source: 'moj1128' },
    { value: '4.940.516', label: 'bản ghi thi hành án dân sự lên CSDL quốc gia', source: 'moj1128' },
    { value: '320.707', label: 'câu hỏi pháp luật được AI trả lời', source: 'moj0714' },
];
export const OVERVIEW_SOURCES = ['dcpl1017', 'moj1128', 'moj0714'];

/* ============================== HỆ THỐNG ============================== */
// metrics: [{ value, label, note, source }]  comparisons: [{ label, before, after, ratio, saving, source }]
// results: [{ text, source }]  (kết quả định tính, dùng khi chưa có hoặc bổ sung cho số liệu)

export const SOFTWARE = [
    /* ===== PHỤC VỤ NGƯỜI DÂN, DOANH NGHIỆP ===== */
    {
        slug: 'he-thong-giai-quyet-thu-tuc-hanh-chinh',
        name: 'Hệ thống thông tin giải quyết thủ tục hành chính tập trung',
        short: 'Giải quyết TTHC',
        cover: 'TTHC',
        category: 'phuc-vu',
        icon: FileCheck2,
        status: 'Đang vận hành',
        unit: 'Bộ Tư pháp',
        launched: 'Vận hành thống nhất trên toàn quốc từ ngày 01/7/2026',
        legal: [
            'Thông tư số 14/2026/TT-BTP ngày 30/9/2026 của Bộ trưởng Bộ Tư pháp hướng dẫn thực hiện thủ tục hành chính trên môi trường điện tử (có hiệu lực từ ngày 10/10/2026)',
        ],
        summary: 'Hệ thống tiếp nhận, giải quyết thủ tục hành chính thuộc phạm vi quản lý của Bộ Tư pháp, vận hành thống nhất trên toàn quốc, kết nối Cổng Dịch vụ công quốc gia và tích hợp đăng nhập qua VNeID.',
        description: [
            'Hệ thống thông tin giải quyết thủ tục hành chính tập trung của Bộ Tư pháp được vận hành thống nhất trên phạm vi toàn quốc từ ngày 01/7/2026, phục vụ tiếp nhận, giải quyết 250 thủ tục hành chính thuộc 19 lĩnh vực quản lý nhà nước của Bộ, Ngành Tư pháp.',
            'Hệ thống được kết nối thông suốt với Cổng Dịch vụ công quốc gia, cho phép tổ chức, cá nhân đăng nhập một lần thông qua tài khoản định danh điện tử VNeID; đồng thời kết nối, khai thác dữ liệu từ các cơ sở dữ liệu quốc gia, chuyên ngành như Dân cư, Đất đai, Đăng ký doanh nghiệp, Bảo hiểm, Hộ tịch. Từ ngày 24/9/2026, Hệ thống kết nối thêm Cơ sở dữ liệu ngành Giáo dục và Đào tạo (học bạ số, văn bằng số), góp phần tự động điền thông tin và cắt giảm 16 thành phần hồ sơ của 15 thủ tục hành chính.',
            'Việc vận hành Hệ thống thể hiện quyết tâm của Bộ Tư pháp trong cải cách thủ tục hành chính, chuyển mạnh từ giải quyết hồ sơ giấy sang môi trường điện tử, giảm chi phí tuân thủ và tạo thuận lợi tối đa cho người dân, doanh nghiệp.',
        ],
        functions: [
            'Tiếp nhận, giải quyết thủ tục hành chính theo hình thức trực tiếp và trực tuyến',
            'Kết nối Cổng Dịch vụ công quốc gia; đăng nhập một lần (SSO) qua VNeID',
            'Khai thác giấy tờ của công dân đã được tích hợp trên ứng dụng VNeID',
            'Kết nối, chia sẻ dữ liệu với các cơ sở dữ liệu quốc gia, chuyên ngành',
            'Lưu trữ kết quả điện tử trong Kho quản lý dữ liệu điện tử của tổ chức, cá nhân',
        ],
        metrics: [
            { value: '10,9 triệu', label: 'hồ sơ phát sinh trên Hệ thống (10.911.087 hồ sơ)', note: 'Tính đến ngày 15/10/2026', source: 'dcpl1017' },
            { value: '97%', label: 'hồ sơ được nộp trực tuyến (10.501.089 hồ sơ)', note: 'Tính đến ngày 15/10/2026', source: 'dcpl1017' },
            { value: '34/34', label: 'tỉnh, thành phố vận hành ổn định', note: 'Tháng 10/2026', source: 'dcpl1017' },
            { value: '250', label: 'thủ tục hành chính thuộc 19 lĩnh vực', note: 'Từ ngày 01/7/2026', source: 'moj1128' },
        ],
        sources: ['dcpl1017', 'moj1128', 'lsvn1130', 'dcpl1009tthc'],
    },
    {
        slug: 'dang-ky-giao-dich-bao-dam-truc-tuyen',
        name: 'Hệ thống đăng ký, cung cấp thông tin trực tuyến về biện pháp bảo đảm',
        short: 'Biện pháp bảo đảm',
        cover: 'GDBĐ',
        category: 'phuc-vu',
        icon: ShieldCheck,
        status: 'Đang vận hành',
        url: 'https://dktructuyen.moj.gov.vn',
        unit: 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, Bộ Tư pháp',
        legal: ['Nghị định số 99/2022/NĐ-CP ngày 30/11/2022 của Chính phủ về đăng ký biện pháp bảo đảm'],
        summary: 'Hệ thống cho phép đăng ký biện pháp bảo đảm bằng động sản, tra cứu thông tin về biện pháp bảo đảm trực tuyến, trả kết quả nhanh chóng, công khai, minh bạch.',
        description: [
            'Hệ thống đăng ký, cung cấp thông tin trực tuyến về biện pháp bảo đảm do Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, Bộ Tư pháp quản lý, được triển khai tại địa chỉ dktructuyen.moj.gov.vn. Hệ thống phục vụ việc đăng ký biện pháp bảo đảm bằng động sản và cung cấp thông tin về biện pháp bảo đảm cho tổ chức, cá nhân trên môi trường mạng.',
            'Trải qua hơn 20 năm triển khai công tác đăng ký biện pháp bảo đảm (từ năm 2002), Hệ thống đã trở thành công cụ quan trọng góp phần công khai hóa thông tin về tài sản bảo đảm, bảo đảm an toàn pháp lý cho các giao dịch, hỗ trợ hoạt động tín dụng và cải thiện môi trường kinh doanh. Cơ sở dữ liệu về biện pháp bảo đảm được đồng bộ hằng ngày với Trung tâm Dữ liệu quốc gia.',
        ],
        functions: [
            'Đăng ký biện pháp bảo đảm bằng động sản trực tuyến và trả kết quả qua Hệ thống',
            'Tra cứu thông tin về biện pháp bảo đảm theo số đơn đăng ký, bên bảo đảm hoặc số khung phương tiện',
            'Hỗ trợ khách hàng: cấp tài khoản, hướng dẫn phí, hướng dẫn pháp lý',
            'Đồng bộ dữ liệu biện pháp bảo đảm với Trung tâm Dữ liệu quốc gia',
        ],
        metrics: [
            { value: '10 triệu+', label: 'phiếu yêu cầu đăng ký, cung cấp thông tin được giải quyết', note: 'Lũy kế từ năm 2002 (báo cáo tháng 7/2026)', source: 'bpl0709' },
            { value: '94,7%', label: 'tỷ lệ đăng ký trực tuyến', note: 'Báo cáo tháng 7/2026', source: 'bpl0709' },
            { value: '15.000', label: 'lượt tra cứu thông tin mỗi ngày (khoảng)', note: 'Báo cáo tháng 7/2026', source: 'bpl0709' },
            { value: '330 tỷ đồng', label: 'chi phí xã hội tiết kiệm được (ước tính, gần)', note: 'Giai đoạn 2012 – 2023', source: 'vt0131' },
            { value: '100%', label: 'hồ sơ được đồng bộ hằng ngày sang Trung tâm Dữ liệu quốc gia (809.200/809.200)', note: 'Tính đến ngày 26/11/2026', source: 'moj1128' },
        ],
        comparisons: [
            { label: 'Thời gian trả kết quả đăng ký', before: '30 – 45 phút', after: '10 – 15 phút', ratio: 33, source: 'vt0131' },
        ],
        awards: [
            {
                title: 'Cơ quan Nhà nước chuyển đổi số xuất sắc năm 2024',
                program: 'Giải thưởng Chuyển đổi số Việt Nam – Vietnam Digital Awards 2024',
                short: 'Giải thưởng Chuyển đổi số Việt Nam 2024',
                tag: 'Giải thưởng CĐS 2024',
                date: '05/10/2024',
                organizer: 'Hội Truyền thông số Việt Nam chủ trì, Bộ Thông tin và Truyền thông bảo trợ',
                recipient: 'Cục Đăng ký quốc gia giao dịch bảo đảm (nay là Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước)',
                product: 'Hệ thống đăng ký trực tuyến về biện pháp bảo đảm bằng động sản',
                description: [
                    'Ngày 05/10/2024, tại Lễ trao Giải thưởng Chuyển đổi số Việt Nam năm 2024 (lần thứ 7), Cục Đăng ký quốc gia giao dịch bảo đảm thuộc Bộ Tư pháp là một trong 11 cơ quan nhà nước được vinh danh “Cơ quan Nhà nước chuyển đổi số xuất sắc năm 2024” với Hệ thống đăng ký trực tuyến về biện pháp bảo đảm bằng động sản. Đây là lần đầu tiên Bộ Tư pháp có đơn vị được vinh danh ở hạng mục này.',
                    'Được vận hành từ ngày 19/3/2012, Hệ thống đến nay đã đáp ứng yêu cầu dịch vụ công trực tuyến toàn trình, tích hợp thanh toán trực tuyến và chữ ký số trên nền web của Ban Cơ yếu Chính phủ, phục vụ hơn 10.500 tổ chức tín dụng cùng nhiều tổ chức, cá nhân khác.',
                ],
                highlights: [
                    { value: '98%', label: 'hồ sơ dịch vụ công trực tuyến của Bộ Tư pháp (theo kết quả nâng cao Chỉ số DTI năm 2023)' },
                    { value: '3.300+', label: 'yêu cầu đăng ký, cung cấp thông tin mỗi ngày' },
                    { value: '1/11', label: 'cơ quan nhà nước được vinh danh ở hạng mục' },
                ],
                image: '/images/chuyen-doi-so/giai-thuong/vda-2024-dang-ky-bpbd.webp',
                caption: 'Thay mặt Cục Đăng ký quốc gia giao dịch bảo đảm, Cục trưởng Nguyễn Hồng Hải nhận giải “Cơ quan Nhà nước chuyển đổi số xuất sắc năm 2024”.',
                credit: 'Ảnh: Cổng TTĐT Bộ Tư pháp',
                sources: ['dcplVda', 'bplVda'],
            },
        ],
        sources: ['bpl0709', 'vt0131', 'moj1128', 'dcpl2023gdbd', 'dcplVda', 'bplVda'],
    },
    {
        slug: 'cong-phap-luat-quoc-gia',
        name: 'Cổng Pháp luật quốc gia',
        short: 'Cổng Pháp luật quốc gia',
        cover: 'PLQG',
        category: 'phuc-vu',
        icon: Landmark,
        status: 'Đang vận hành',
        url: 'https://phapluat.gov.vn',
        unit: 'Bộ Tư pháp',
        launched: 'Khai trương ngày 31/5/2025',
        legal: [
            'Quyết định số 35/2026/QĐ-TTg ngày 13/7/2026 của Thủ tướng Chính phủ ban hành Quy chế quản lý, vận hành, khai thác Cổng Pháp luật quốc gia (có hiệu lực từ ngày 01/9/2026)',
            'Quyết định số 1264/QĐ-TTg của Thủ tướng Chính phủ phê duyệt Đề án “Phát triển Cổng Pháp luật quốc gia giai đoạn 2026 – 2030”',
        ],
        summary: 'Nền tảng số dùng chung quốc gia về pháp luật, cung cấp thông tin pháp luật, lấy ý kiến về chính sách, dự thảo và hỗ trợ giải đáp pháp luật bằng trí tuệ nhân tạo.',
        description: [
            'Cổng Pháp luật quốc gia được khai trương ngày 31/5/2025, là nền tảng số dùng chung quốc gia về pháp luật do Bộ Tư pháp chịu trách nhiệm quản lý, vận hành. Cổng được xây dựng nhằm thể chế hóa chủ trương tại Nghị quyết số 66-NQ/TW và Nghị quyết số 68-NQ/TW của Bộ Chính trị, tạo kênh tiếp cận thông tin pháp luật thống nhất, chính thống cho người dân, doanh nghiệp.',
            'Ngày 13/7/2026, Thủ tướng Chính phủ ban hành Quyết định số 35/2026/QĐ-TTg về Quy chế quản lý, vận hành, khai thác Cổng và Quyết định số 1264/QĐ-TTg phê duyệt Đề án phát triển Cổng giai đoạn 2026 – 2030, tạo hành lang pháp lý để Cổng tiếp tục được hoàn thiện, phát triển xứng tầm.',
        ],
        functions: [
            'Cung cấp thông tin pháp luật, tra cứu văn bản quy phạm pháp luật',
            'Hỗ trợ lấy ý kiến về chính sách, dự thảo văn bản quy phạm pháp luật',
            'Cung cấp thông tin về thủ tục hành chính và trợ giúp pháp lý',
            'Công khai tình hình xử lý phản ánh, kiến nghị về văn bản quy phạm pháp luật',
            'Trợ lý AI Pháp luật hỗ trợ giải đáp pháp luật',
        ],
        metrics: [
            { value: 'gần 10 triệu', label: 'lượt truy cập', note: 'Báo cáo tháng 7/2026', source: 'moj0714' },
            { value: '320.707', label: 'câu hỏi được trợ lý AI trả lời (khoảng)', note: 'Báo cáo tháng 7/2026', source: 'moj0714' },
            { value: '2.500+', label: 'tin, bài được đăng tải', note: 'Báo cáo tháng 7/2026', source: 'moj0714' },
        ],
        results: [
            { text: 'Hoàn thành 100% phát triển và kiểm thử độc lập 1.023 use case (đến ngày 16/10/2026)', source: 'dcpl1017' },
        ],
        gallery: [
            { src: '/images/chuyen-doi-so/hinh-anh/plqg-1.webp', caption: 'Giao diện Cổng Pháp luật quốc gia (ảnh chụp màn hình).', source: 'moj0714' },
            { src: '/images/chuyen-doi-so/hinh-anh/plqg-2.webp', caption: 'Thủ tướng Phạm Minh Chính dự Lễ khai trương Cổng Pháp luật quốc gia.', source: 'bpl0531' },
            { src: '/images/chuyen-doi-so/hinh-anh/plqg-3.webp', caption: 'Toàn cảnh Lễ khai trương Cổng Pháp luật quốc gia.', source: 'bpl0531' },
        ],
        sources: ['moj0714', 'lvn35', 'bpl0531', 'dcpl1017'],
    },

    /* ===== DỮ LIỆU SỐ ===== */
    {
        slug: 'co-so-du-lieu-ho-tich-dien-tu',
        name: 'Cơ sở dữ liệu hộ tịch điện tử',
        short: 'Hộ tịch điện tử',
        cover: 'Hộ tịch',
        category: 'du-lieu',
        icon: Users,
        status: 'Đang vận hành',
        unit: ['Bộ Tư pháp', 'Cục Hành chính tư pháp – đầu mối nghiệp vụ', 'Cục Công nghệ thông tin – đầu mối kỹ thuật'],
        legal: [
            'Luật Hộ tịch số 03/2026/QH16 được Quốc hội thông qua ngày 23/4/2026 (có hiệu lực từ ngày 01/3/2027)',
            'Quyết định số 2836/QĐ-TTg của Thủ tướng Chính phủ phê duyệt Chương trình hành động quốc gia về đăng ký và thống kê hộ tịch giai đoạn 2026 – 2030',
        ],
        summary: 'Cơ sở dữ liệu tập trung, thống nhất từ Trung ương đến địa phương, phục vụ đăng ký, quản lý hộ tịch và kết nối, chia sẻ với Cơ sở dữ liệu quốc gia về dân cư.',
        description: [
            'Cơ sở dữ liệu hộ tịch điện tử do Bộ Tư pháp quản lý, được triển khai tại các cơ quan đăng ký hộ tịch trên toàn quốc và các Cơ quan đại diện của Việt Nam ở nước ngoài. Theo Luật Hộ tịch số 03/2026/QH16, Cơ sở dữ liệu hộ tịch là cơ sở dữ liệu quốc gia, được xây dựng tập trung, thống nhất từ Trung ương đến địa phương; dữ liệu hộ tịch điện tử có giá trị như giấy tờ hộ tịch bản giấy.',
            'Cơ sở dữ liệu được kết nối, chia sẻ với Cơ sở dữ liệu quốc gia về dân cư; dữ liệu khai sinh được kết nối để cấp mã số định danh cá nhân và thẻ bảo hiểm y tế cho trẻ em. Ngày 26/8/2026, Cục Hành chính tư pháp, Cục Công nghệ thông tin (Bộ Tư pháp) và Trung tâm Dữ liệu quốc gia (Bộ Công an) ký Quy chế phối hợp sử dụng, quản lý hạ tầng kỹ thuật, chuẩn bị đưa Cơ sở dữ liệu vận hành trên hạ tầng Trung tâm Dữ liệu quốc gia.',
            'Trong Chiến dịch 100 ngày tháo gỡ điểm nghẽn chuyển đổi số, Bộ Tư pháp đã đẩy mạnh làm sạch, chuẩn hóa dữ liệu hộ tịch, vượt chỉ tiêu đề ra; các nhóm thủ tục hành chính liên thông điện tử về khai sinh, khai tử được vận hành ổn định.',
        ],
        functions: [
            'Phục vụ đăng ký, quản lý hộ tịch và giải quyết thủ tục hành chính về hộ tịch',
            'Hỗ trợ các thủ tục khai sinh, khai tử, kết hôn, giám hộ, nhận cha mẹ con, cải chính thông tin, cấp bản sao trích lục',
            'Kết nối, chia sẻ dữ liệu với Cơ sở dữ liệu quốc gia về dân cư',
            'Bảng điều hành (dashboard) theo thời gian thực và xác thực giấy tờ điện tử',
        ],
        metrics: [
            { value: '126 triệu', label: 'dữ liệu đã được chuẩn hóa, đạt 83% tổng số 151 triệu dữ liệu', note: 'Tính đến ngày 26/11/2026', source: 'moj1128' },
            { value: '113,61 triệu', label: 'dữ liệu có số định danh cá nhân được ký số, bàn giao cho Trung tâm Dữ liệu quốc gia', note: 'Tính đến ngày 26/11/2026', source: 'moj1128' },
            { value: '3.321', label: 'xã, phường cùng 90 Cơ quan đại diện ở nước ngoài triển khai', note: 'Báo cáo tháng 10/2026', source: 'nd1027' },
            { value: '24.425', label: 'tài khoản người dùng', note: 'Báo cáo tháng 10/2026', source: 'nd1027' },
        ],
        results: [
            { text: '02 nhóm thủ tục hành chính liên thông điện tử về khai sinh, khai tử vận hành ổn định từ ngày 05/9/2026', source: 'moj1128' },
        ],
        gallery: [
            { src: '/images/chuyen-doi-so/hinh-anh/hotich-1.webp', caption: 'Lễ ký kết Quy chế phối hợp sử dụng, quản lý tài nguyên hạ tầng kỹ thuật tại Trung tâm Dữ liệu quốc gia.', source: 'mojHt0827' },
            { src: '/images/chuyen-doi-so/hinh-anh/hotich-2.webp', caption: 'Quang cảnh lễ ký kết giữa Cục Hành chính tư pháp, Cục Công nghệ thông tin (Bộ Tư pháp) và Trung tâm Dữ liệu quốc gia (Bộ Công an).', source: 'mojHt0827' },
        ],
        sources: ['moj1128', 'nd1027', 'mojHt0827', 'luatHt'],
    },
    {
        slug: 'du-lieu-thi-hanh-an-dan-su',
        name: 'Cơ sở dữ liệu và Nền tảng số thi hành án dân sự',
        short: 'Thi hành án dân sự',
        cover: 'THADS',
        category: 'du-lieu',
        icon: Gavel,
        status: 'Đang vận hành',
        unit: 'Bộ Tư pháp',
        launched: 'Vận hành trên toàn quốc từ ngày 20/01/2026; khai trương ngày 03/4/2026',
        legal: [
            'Luật Thi hành án dân sự năm 2025 (Điều 5 về chuyển đổi số trong thi hành án dân sự có hiệu lực từ ngày 20/01/2026)',
            'Quyết định số 2088/QĐ-BTP ngày 18/9/2026 của Bộ trưởng Bộ Tư pháp về tái cấu trúc quy trình thủ tục hành chính trong lĩnh vực thi hành án dân sự',
        ],
        summary: 'Nền tảng số quản lý toàn diện công tác thi hành án dân sự, kết nối Cơ sở dữ liệu tổng hợp quốc gia và hệ thống định danh điện tử.',
        description: [
            'Theo Luật Thi hành án dân sự năm 2025, Cơ sở dữ liệu về thi hành án dân sự do Bộ Tư pháp quản lý, được kết nối, chia sẻ với Cơ sở dữ liệu tổng hợp quốc gia. Nền tảng số Thi hành án dân sự được vận hành trên toàn quốc từ ngày 20/01/2026 và chính thức khai trương ngày 03/4/2026.',
            'Nền tảng hỗ trợ số hóa toàn bộ quy trình nghiệp vụ, từ tài chính – kế toán với biên lai điện tử, tổ chức thi hành án, quản lý hồ sơ đến tiếp công dân, giải quyết khiếu nại, tố cáo; tích hợp Trung tâm giám sát, điều hành thông minh phục vụ chỉ đạo, điều hành.',
            'Thủ tục “Yêu cầu thi hành án dân sự” được tái cấu trúc, sử dụng bản án điện tử liên thông từ Tòa án nhân dân tối cao, cho phép người dân nộp hồ sơ qua Cổng Dịch vụ công hoặc ứng dụng VNeID, giúp rút ngắn đáng kể thời gian và chi phí tuân thủ.',
        ],
        functions: [
            'Quản lý tài chính – kế toán thi hành án với biên lai điện tử',
            'Tổ chức thi hành án và quản lý hồ sơ trên môi trường số',
            'Tiếp công dân, giải quyết khiếu nại, tố cáo',
            'Trung tâm giám sát, điều hành thông minh (IOC) hỗ trợ ra quyết định',
            'Kết nối Trung tâm Dữ liệu quốc gia và hệ thống định danh điện tử',
        ],
        metrics: [
            { value: '4.940.516', label: 'bản ghi được chuyển vào Cơ sở dữ liệu tổng hợp quốc gia', note: 'Tính đến ngày 26/11/2026', source: 'moj1128' },
            { value: '88,68%', label: 'đương sự cá nhân được xác thực định danh (2.072.652/2.337.263 trường hợp)', note: 'Tính đến ngày 26/11/2026', source: 'moj1128' },
            { value: 'gần 900.000', label: 'biên lai điện tử được phát hành', note: 'Từ 01/10/2025 đến 31/3/2026', source: 'vnp0403' },
        ],
        comparisons: [
            { label: 'Thời gian thực hiện thủ tục “Yêu cầu thi hành án dân sự”', before: '5 giờ', after: '15 phút', ratio: 12, source: 'dcpl0918' },
            { label: 'Chi phí tuân thủ mỗi hồ sơ', before: '295.000 đồng', after: '10.000 đồng', ratio: 12, saving: 'Giảm 96,6%', source: 'dcpl0918' },
        ],
        sources: ['moj1128', 'vnp0403', 'dcpl0918', 'thads0113'],
    },
    {
        slug: 'co-so-du-lieu-quoc-gia-ve-phap-luat',
        name: 'Cơ sở dữ liệu quốc gia về pháp luật',
        short: 'CSDL pháp luật',
        cover: 'CSDL PL',
        category: 'du-lieu',
        icon: Library,
        status: 'Đang vận hành',
        url: 'https://vbpl.vn',
        unit: 'Bộ Tư pháp',
        launched: 'Vận hành chính thức từ năm 2014; phiên bản mới vận hành từ ngày 23/4/2026',
        legal: ['Nghị định số 52/2015/NĐ-CP ngày 28/5/2015 của Chính phủ về Cơ sở dữ liệu quốc gia về pháp luật'],
        summary: 'Tập hợp văn bản quy phạm pháp luật được xây dựng thống nhất, dùng chung trên toàn quốc; cung cấp miễn phí văn bản chính xác, kịp thời cho người dân, doanh nghiệp.',
        description: [
            'Cơ sở dữ liệu quốc gia về pháp luật là tập hợp các văn bản quy phạm pháp luật và văn bản hợp nhất, được xây dựng thống nhất, dùng chung trên toàn quốc theo Nghị định số 52/2015/NĐ-CP của Chính phủ; Bộ Tư pháp có trách nhiệm xây dựng, quản lý và duy trì. Cơ sở dữ liệu được vận hành thử nghiệm từ cuối năm 2013 và vận hành chính thức từ năm 2014 tại địa chỉ vbpl.vn.',
            'Từ ngày 23/4/2026, phiên bản mới của Cơ sở dữ liệu được vận hành chính thức, quản lý văn bản chi tiết đến từng điều, khoản, điểm, chuyển văn bản thành dữ liệu có cấu trúc và ứng dụng trí tuệ nhân tạo trong biên tập; gồm phân hệ tra cứu miễn phí cho người dân và phân hệ biên tập dành cho cơ quan có thẩm quyền cập nhật văn bản.',
        ],
        functions: [
            'Tra cứu toàn văn văn bản, mục lục tự động, liên kết văn bản liên quan',
            'Tự động xác định hiệu lực và theo dõi lịch sử hiệu lực văn bản',
            'Quản lý văn bản chi tiết đến điều, khoản, điểm dưới dạng dữ liệu có cấu trúc',
            'Liên kết văn bản Trung ương – địa phương, lược đồ văn bản, bản tiếng Anh',
            'Kết nối với Cổng Pháp luật quốc gia',
        ],
        metrics: [
            { value: '140.462', label: 'văn bản quy phạm pháp luật được cập nhật (43.847 văn bản Trung ương, 96.613 văn bản địa phương)', note: 'Tính đến ngày 23/7/2024', source: 'dbnd0803' },
            { value: 'Trên 90%', label: 'tỷ lệ cập nhật văn bản đúng hạn của các bộ, ngành, địa phương', note: 'Tổng kết 10 năm (12/2025)', source: 'dcpl1230' },
        ],
        gallery: [
            { src: '/images/chuyen-doi-so/hinh-anh/vbpl-1.webp', caption: 'Các đại biểu thực hiện nghi thức bấm nút khai trương Cơ sở dữ liệu quốc gia về pháp luật (phiên bản mới).', source: 'dcplVbpl0423' },
            { src: '/images/chuyen-doi-so/hinh-anh/vbpl-2.webp', caption: 'Bộ Tư pháp tổ chức Lễ khai trương Cơ sở dữ liệu quốc gia về pháp luật (phiên bản mới) và Hệ thống thông tin hỗ trợ tổng rà soát văn bản quy phạm pháp luật.', source: 'dcplVbpl0423' },
        ],
        sources: ['vbpl', 'nd52', 'mojVbpl0423', 'dcplVbpl0423', 'dbnd0803', 'dcpl1230'],
    },
    {
        slug: 'cong-du-lieu-mo',
        name: 'Cổng dữ liệu Bộ Tư pháp',
        short: 'Cổng dữ liệu mở',
        cover: 'Open Data',
        category: 'du-lieu',
        icon: Database,
        status: 'Đang vận hành',
        url: 'https://data.moj.gov.vn',
        unit: 'Bộ Tư pháp',
        legal: ['Quyết định số 1634/QĐ-BTP ngày 30/6/2026 của Bộ trưởng Bộ Tư pháp về lộ trình công bố dữ liệu mở'],
        summary: 'Đầu mối công bố dữ liệu mở, danh mục dữ liệu dùng chung và hiện trạng kết nối, chia sẻ dữ liệu của Bộ, ngành Tư pháp.',
        description: [
            'Cổng dữ liệu Bộ Tư pháp (data.moj.gov.vn) là đầu mối công bố dữ liệu mở, danh mục dùng chung và thông tin về hiện trạng kết nối, chia sẻ dữ liệu của Bộ, ngành Tư pháp; giới thiệu các cơ sở dữ liệu chuyên ngành như quốc tịch, pháp luật, hộ tịch điện tử, phổ biến giáo dục pháp luật và hòa giải ở cơ sở, thi hành án dân sự, trợ giúp pháp lý.',
            'Bộ Tư pháp đã công bố công khai 6/6 nhóm dữ liệu mở theo đúng lộ trình và tiếp tục công bố 21 loại dữ liệu mở còn lại theo Quyết định số 1634/QĐ-BTP ngày 30/6/2026.',
        ],
        functions: [
            'Công bố dữ liệu mở và dữ liệu giao dịch',
            'Công khai danh mục dữ liệu dùng chung',
            'Theo dõi hiện trạng kết nối, chia sẻ dữ liệu',
            'Tiếp nhận yêu cầu cung cấp dữ liệu và ý kiến phản hồi',
            'Thống kê lượt xem, lượt tải và lượt gọi API',
        ],
        metrics: [
            { value: '6/6', label: 'nhóm dữ liệu mở đã được công bố theo lộ trình', note: 'Tính đến ngày 26/11/2026', source: 'moj1128' },
            { value: '30+', label: 'đơn vị kết nối', note: 'Hiển thị trên Cổng ngày 11/12/2026', source: 'dataMoj' },
            { value: '30+', label: 'hệ thống thông tin kết nối', note: 'Hiển thị trên Cổng ngày 11/12/2026', source: 'dataMoj' },
        ],
        sources: ['moj1128', 'dataMoj'],
    },

    /* ===== QUẢN TRỊ, ĐIỀU HÀNH ===== */
    {
        slug: 'quan-ly-van-ban-dieu-hanh',
        name: 'Hệ thống quản lý văn bản và điều hành của Bộ Tư pháp',
        short: 'Quản lý văn bản',
        cover: 'QLVB',
        category: 'dieu-hanh',
        icon: FolderOpen,
        status: 'Đang vận hành',
        unit: 'Bộ Tư pháp',
        summary: 'Hệ thống xử lý văn bản, hồ sơ công việc và điều hành nội bộ trên môi trường mạng tại các đơn vị thuộc Bộ.',
        description: [
            'Hệ thống quản lý văn bản, điều hành và hồ sơ lưu trữ được triển khai đồng bộ tại các đơn vị thuộc Bộ Tư pháp, phục vụ xử lý văn bản, hồ sơ công việc trên môi trường mạng, giảm mạnh việc sử dụng văn bản giấy.',
            'Năm 2026, Hệ thống tiếp tục được nâng cấp hạ tầng, hoàn thiện phân hệ trình ký, luồng xử lý văn bản, bổ sung chức năng nhắc việc, theo dõi hạn xử lý và cảnh báo nguy cơ chậm muộn; việc nâng cấp được thực hiện đồng bộ với Nền tảng tổng hợp, phân tích dữ liệu tập trung (IOC) của Bộ.',
        ],
        functions: [
            'Tiếp nhận, xử lý, luân chuyển văn bản điện tử nội bộ',
            'Trình ký văn bản trên môi trường mạng',
            'Nhắc việc, theo dõi hạn xử lý, cảnh báo nguy cơ chậm muộn',
            'Trao đổi văn bản điện tử qua Trục liên thông',
        ],
        metrics: [
            { value: '95%', label: 'văn bản nội bộ được xử lý qua mạng', note: 'Kết quả giai đoạn 2015 – 2020', source: 'dcpl1025' },
        ],
        results: [
            { text: 'Trao đổi văn bản điện tử với Viện kiểm sát nhân dân tối cao qua Trục liên thông', source: 'dbnd1130' },
        ],
        gallery: [
            { src: '/images/chuyen-doi-so/hinh-anh/qlvb-1.webp', caption: 'Thứ trưởng Bộ Tư pháp Nguyễn Thanh Tịnh chủ trì buổi làm việc với Cục Công nghệ thông tin về tình hình triển khai Hệ thống IOC và Hệ thống quản lý văn bản và điều hành của Bộ.', source: 'dcpl0318' },
        ],
        sources: ['dcpl1025', 'dcpl0318', 'dbnd1130'],
    },
    {
        slug: 'he-thong-ioc',
        name: 'Nền tảng tổng hợp, phân tích dữ liệu tập trung (IOC) Bộ Tư pháp',
        short: 'IOC Bộ Tư pháp',
        cover: 'IOC',
        category: 'dieu-hanh',
        icon: Gauge,
        status: 'Vận hành thử',
        unit: 'Cục Công nghệ thông tin, Bộ Tư pháp (đơn vị xây dựng)',
        launched: 'Thí điểm từ tháng 9/2025; vận hành thử từ cuối tháng 4/2026',
        summary: 'Nền tảng tích hợp, phân tích dữ liệu phục vụ công tác chỉ đạo, điều hành của Lãnh đạo Bộ dựa trên dữ liệu số.',
        description: [
            'Nền tảng tổng hợp, phân tích dữ liệu tập trung (IOC) do Cục Công nghệ thông tin xây dựng, tích hợp và phân tích dữ liệu từ các hệ thống thông tin của Bộ, phục vụ công tác chỉ đạo, điều hành dựa trên dữ liệu. Nền tảng được thí điểm từ tháng 9/2025 và vận hành thử từ cuối tháng 4/2026, có giao diện web và ứng dụng di động, đăng nhập tập trung, kết nối dữ liệu qua giao diện lập trình ứng dụng (API).',
            'Các nhóm chỉ số được theo dõi gồm thủ tục hành chính, xây dựng văn bản quy phạm pháp luật, thi hành án dân sự, theo dõi nhiệm vụ và giải ngân vốn đầu tư công. Nền tảng được sử dụng để giám sát trực tiếp tiến độ các nhiệm vụ chuyển đổi số kèm minh chứng điện tử.',
        ],
        functions: [
            'Tích hợp, phân tích dữ liệu phục vụ chỉ đạo, điều hành',
            'Theo dõi chỉ số về TTHC, xây dựng VBQPPL, thi hành án dân sự, giải ngân đầu tư công',
            'Giám sát tiến độ nhiệm vụ kèm minh chứng điện tử',
            'Giao diện web, ứng dụng di động; kết nối dữ liệu qua API',
        ],
        metrics: [
            { value: '296/323', label: 'chỉ số được hiển thị trên Nền tảng (91,6%)', note: 'Tháng 10/2026', source: 'dcpl1017' },
            { value: '15/17', label: 'hệ thống thông tin được kết nối API (88%)', note: 'Tháng 10/2026', source: 'dcpl1017' },
            { value: '57,8%', label: 'chỉ số tích hợp được đồng bộ tự động theo thời gian thực', note: 'Tháng 10/2026', source: 'dcpl1017' },
        ],
        gallery: [
            { src: '/images/chuyen-doi-so/hinh-anh/ioc-1.webp', caption: 'Bộ trưởng Hoàng Thanh Tùng chủ trì cuộc họp giao ban Ban Chỉ đạo Nghị quyết 57 của Bộ Tư pháp, chuyên đề triển khai Hệ thống IOC.', source: 'mojIoc0731' },
            { src: '/images/chuyen-doi-so/hinh-anh/ioc-3.webp', caption: 'Toàn cảnh cuộc họp.', source: 'mojIoc0731' },
            { src: '/images/chuyen-doi-so/hinh-anh/qlvb-1.webp', caption: 'Buổi làm việc về tình hình triển khai Hệ thống IOC và Hệ thống quản lý văn bản và điều hành của Bộ Tư pháp.', source: 'dcpl0318' },
        ],
        sources: ['dcpl1017', 'mojIoc0731', 'dcpl0318', 'dbnd1130'],
    },
    {
        slug: 'thong-ke-nganh-tu-phap',
        name: 'Phần mềm thống kê ngành Tư pháp',
        short: 'Thống kê ngành Tư pháp',
        cover: 'Thống kê',
        category: 'dieu-hanh',
        icon: BarChart3,
        status: 'Đang vận hành',
        unit: ['Bộ Tư pháp', 'Cục Công nghệ thông tin – vận hành kỹ thuật', 'Cục Kế hoạch – Tài chính – tổng hợp báo cáo'],
        legal: ['Quyết định số 2626/QĐ-BTP ngày 30/12/2020 của Bộ Tư pháp ban hành Quy chế quản lý, sử dụng Phần mềm thống kê ngành Tư pháp'],
        summary: 'Phần mềm số hóa việc cập nhật, tổng hợp, theo dõi và sử dụng số liệu thống kê phục vụ báo cáo thống kê ngành Tư pháp.',
        description: [
            'Phần mềm thống kê ngành Tư pháp được quản lý, sử dụng theo Quy chế ban hành kèm theo Quyết định số 2626/QĐ-BTP ngày 30/12/2020, nhằm số hóa việc cập nhật, tổng hợp, theo dõi và sử dụng số liệu thống kê phục vụ công tác báo cáo thống kê của ngành Tư pháp.',
            'Trong giai đoạn 2020 – 2025, Bộ Tư pháp tiếp tục xây dựng hệ thống báo cáo số liệu thống kê ngành Tư pháp, góp phần bảo đảm số liệu thống kê được cập nhật kịp thời, phục vụ hiệu quả công tác quản lý, điều hành.',
        ],
        functions: [
            'Cập nhật số liệu thống kê trên môi trường mạng',
            'Tổng hợp, theo dõi số liệu thống kê toàn ngành',
            'Phục vụ lập báo cáo thống kê ngành Tư pháp',
        ],
        metrics: [],
        sources: ['lvn2626', 'dcpl1025'],
    },
    {
        slug: 'nen-tang-chia-se-du-lieu-tu-phap',
        name: 'Nền tảng tích hợp, chia sẻ dữ liệu tư pháp (NIIS)',
        short: 'Chia sẻ dữ liệu NIIS',
        cover: 'NIIS',
        category: 'dieu-hanh',
        icon: Network,
        status: 'Đang hoàn thiện',
        unit: 'Bộ Tư pháp',
        summary: 'Nền tảng bảo đảm kết nối, chia sẻ dữ liệu liên thông giữa Bộ Tư pháp với các bộ, ngành, địa phương và Nền tảng NDXP.',
        description: [
            'Cùng với Trục tích hợp, chia sẻ thông tin Bộ Tư pháp (LGSP) được triển khai trong giai đoạn 2015 – 2020, Nền tảng tích hợp, chia sẻ dữ liệu tư pháp (NIIS) là hạ tầng kết nối các hệ thống thông tin của Bộ với Nền tảng tích hợp, chia sẻ dữ liệu quốc gia (NDXP).',
            'Định hướng thời gian tới, Bộ Tư pháp tiếp tục hoàn thiện Nền tảng NIIS, bảo đảm kết nối thông suốt với Nền tảng NDXP, phục vụ chia sẻ dữ liệu liên thông giữa Bộ Tư pháp với các bộ, ngành, địa phương.',
        ],
        functions: [
            'Kết nối các hệ thống thông tin của Bộ với Nền tảng NDXP',
            'Chia sẻ dữ liệu liên thông giữa Bộ Tư pháp với các bộ, ngành, địa phương',
        ],
        metrics: [],
        sources: ['dcpl1025'],
    },

    /* ===== TRÍ TUỆ NHÂN TẠO ===== */
    {
        slug: 'ai-phap-luat',
        name: 'AI Pháp luật trên Cổng Pháp luật quốc gia',
        short: 'AI Pháp luật',
        cover: 'AI pháp luật',
        category: 'ai',
        icon: Sparkles,
        status: 'Đang vận hành',
        url: '/ai-phap-luat',
        launched: 'Cùng thời điểm khai trương Cổng Pháp luật quốc gia (31/5/2025)',
        summary: 'Trợ lý ứng dụng trí tuệ nhân tạo hỗ trợ người dân, doanh nghiệp hỏi đáp pháp luật bằng ngôn ngữ tự nhiên, trả lời kèm căn cứ pháp lý.',
        description: [
            'AI Pháp luật là ứng dụng trí tuệ nhân tạo được tích hợp trên Cổng Pháp luật quốc gia, hỗ trợ người dùng tương tác bằng ngôn ngữ tự nhiên. Hệ thống phân tích nội dung câu hỏi, tìm kiếm, tổng hợp thông tin pháp luật liên quan và cung cấp câu trả lời kèm căn cứ pháp lý để người dùng thuận tiện tìm hiểu, kiểm chứng.',
            'AI Pháp luật đóng vai trò công cụ hỗ trợ tiếp cận và khai thác thông tin pháp luật, không thay thế vai trò của cơ quan nhà nước, luật sư hay chuyên gia pháp lý. Cổng Pháp luật quốc gia phối hợp với các đơn vị cung cấp AI về pháp luật, gồm AI Luật – LuatVietnam.vn và Trợ lý pháp chế AI LEXcentra.',
        ],
        functions: [
            'Hỏi đáp pháp luật bằng ngôn ngữ tự nhiên',
            'Trả lời kèm căn cứ pháp lý, dẫn chiếu điều, khoản',
            'Diễn giải nội dung pháp luật phức tạp theo cách dễ hiểu',
        ],
        metrics: [
            { value: '320.707', label: 'câu hỏi được trợ lý ảo pháp luật trả lời (khoảng)', note: 'Báo cáo tháng 7/2026', source: 'moj0714' },
            { value: 'gần 84%', label: 'mức độ hài lòng của người dùng', note: 'Từ 31/5 đến 22/12/2025', source: 'bpl1223' },
            { value: '3.000', label: 'tài khoản AI Pháp luật (cùng 1.400 tài khoản AI LEXcentra)', note: 'Tính đến ngày 17/6/2026', source: 'dcpl0619' },
        ],
        results: [
            { text: 'Đất đai và thuế là các lĩnh vực được người dân hỏi nhiều nhất', source: 'bpl1223' },
        ],
        gallery: [
            { src: '/images/chuyen-doi-so/hinh-anh/aipl-1.webp', caption: 'Chủ tịch Quốc hội Trần Thanh Mẫn, Bộ trưởng Bộ Tư pháp Nguyễn Hải Ninh trải nghiệm AI Pháp luật.', source: 'bpl1223' },
            { src: '/images/chuyen-doi-so/hinh-anh/aipl-2.webp', caption: 'Giới thiệu tính năng AI Pháp luật tại Lễ khai trương Cổng Pháp luật quốc gia ngày 31/5/2025.', source: 'bpl1223' },
        ],
        sources: ['moj0714', 'bpl1223', 'dcpl0619', 'aipl'],
    },
    {
        slug: 'tro-ly-ao-ra-soat-van-ban',
        name: 'Trợ lý ảo rà soát văn bản quy phạm pháp luật',
        short: 'Trợ lý ảo rà soát',
        cover: 'AI rà soát',
        category: 'ai',
        icon: ScanSearch,
        status: 'Thử nghiệm',
        summary: 'Ứng dụng trí tuệ nhân tạo hỗ trợ phát hiện mâu thuẫn, chồng chéo, kiểm tra hiệu lực văn bản phục vụ công tác xây dựng, kiểm tra, rà soát văn bản.',
        description: [
            'Trợ lý ảo rà soát văn bản quy phạm pháp luật được Bộ Tư pháp triển khai thử nghiệm tại các đơn vị làm công tác xây dựng, kiểm tra, rà soát văn bản, tập trung vào ba nhóm chức năng: rà soát, phát hiện mâu thuẫn về thẩm quyền và hình thức văn bản; kiểm tra hiệu lực của văn bản căn cứ, văn bản tham chiếu; tìm kiếm, xác định điều, khoản, điểm và văn bản liên quan cần rà soát.',
            'Phục vụ công cuộc tổng rà soát hệ thống văn bản quy phạm pháp luật, ngày 21/5/2026, Lãnh đạo Bộ Tư pháp đã nghe giới thiệu, vận hành thử và đánh giá các giải pháp ứng dụng trí tuệ nhân tạo hỗ trợ phát hiện quy định chồng chéo, mâu thuẫn, không còn phù hợp và theo dõi hiệu lực văn bản.',
        ],
        functions: [
            'Phát hiện mâu thuẫn về thẩm quyền, hình thức văn bản',
            'Kiểm tra hiệu lực của văn bản căn cứ, văn bản tham chiếu',
            'Tìm kiếm, xác định điều, khoản, điểm và văn bản liên quan cần rà soát',
        ],
        metrics: [],
        results: [
            { text: 'Ngày 21/5/2026, Lãnh đạo Bộ nghe giới thiệu, vận hành thử và đánh giá 03 giải pháp AI phục vụ tổng rà soát văn bản', source: 'mojAi0521' },
            { text: 'Hệ thống thông tin hỗ trợ tổng rà soát văn bản quy phạm pháp luật được đưa vào sử dụng từ tháng 4/2026', source: 'dcpl1009ai' },
        ],
        gallery: [
            { src: '/images/chuyen-doi-so/hinh-anh/ai-ra-soat-1.webp', caption: 'Bộ trưởng Hoàng Thanh Tùng, Thứ trưởng Nguyễn Thanh Tịnh và các đại biểu nghe giới thiệu giải pháp ứng dụng AI phục vụ tổng rà soát văn bản.', source: 'mojAi0521' },
            { src: '/images/chuyen-doi-so/hinh-anh/ai-ra-soat-2.webp', caption: 'Quang cảnh cuộc làm việc.', source: 'mojAi0521' },
        ],
        sources: ['sggp0310', 'mojAi0521', 'dcpl1009ai'],
    },
    {
        slug: 'chuyen-giong-noi-thanh-van-ban',
        name: 'Phần mềm chuyển đổi giọng nói thành văn bản',
        short: 'Giọng nói thành văn bản',
        cover: 'Giọng nói',
        category: 'ai',
        icon: Mic,
        status: 'Thử nghiệm',
        summary: 'Ứng dụng chuyển đổi giọng nói thành văn bản, hỗ trợ rút ngắn thời gian xử lý công việc sau các cuộc họp.',
        description: [
            'Phần mềm chuyển đổi giọng nói thành văn bản nằm trong nhóm ứng dụng mới được Bộ Tư pháp triển khai thử nghiệm, nhằm hỗ trợ ghi nhận nội dung, rút ngắn thời gian xử lý công việc sau các cuộc họp.',
            'Ngày 27/3/2026, Lãnh đạo Bộ yêu cầu đẩy nhanh việc ứng dụng phần mềm, xác định rõ lộ trình, thời hạn cụ thể và tổ chức đánh giá khi kết thúc giai đoạn thử nghiệm.',
        ],
        functions: [
            'Chuyển đổi nội dung phát biểu thành văn bản',
            'Hỗ trợ rút ngắn thời gian xử lý công việc sau họp',
        ],
        metrics: [],
        results: [
            { text: 'Lãnh đạo Bộ chỉ đạo đẩy nhanh ứng dụng, xác định lộ trình và đánh giá kết quả thử nghiệm (27/3/2026)', source: 'bpl0327' },
        ],
        sources: ['dcpl1025', 'bpl0327'],
    },
];

export const getSoftware = (slug) => SOFTWARE.find((s) => s.slug === slug);
