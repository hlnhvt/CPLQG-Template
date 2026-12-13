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
    // Nguồn cho chuyên mục Dịch vụ pháp lý số (không có ngày nên không vào danh sách tin)
    svcLltp: {
        site: 'luatvietnam.vn',
        title: 'Từ 01/10/2024: Thí điểm cấp Phiếu lý lịch tư pháp qua ứng dụng VNeID trên toàn quốc',
        url: 'https://luatvietnam.vn/tin-van-ban-moi/tu-01-10-2024-mo-rong-thi-diem-cap-phieu-ly-lich-tu-phap-qua-ung-dung-vneid-186-98972-article.html',
    },
    svcThads: {
        site: 'vietnamplus.vn',
        title: 'Từ 1/7/2026, nhiều thủ tục thi hành án dân sự sẽ thực hiện trực tuyến',
        url: 'https://www.vietnamplus.vn/tu-172026-nhieu-thu-tuc-thi-hanh-an-dan-su-se-thuc-hien-truc-tuyen-post1110384.html',
    },
    svcCongChung: {
        site: 'lsvn.vn',
        title: 'Công chứng điện tử được áp dụng từ 01/7/2025',
        url: 'https://lsvn.vn/cong-chung-dien-tu-duoc-ap-dung-tu-01-7-2025-a154059.html',
    },
    // Chuyên mục "Chính sách hỗ trợ doanh nghiệp số"
    vcciDeAnDnnvv: {
        site: 'vcci.com.vn', date: '17/03/2026',
        title: 'Phê duyệt Đề án chuyển đổi số các doanh nghiệp nhỏ và vừa giai đoạn 2026 – 2030',
        url: 'https://www.vcci.com.vn/tin-tuc/phe-duyet-de-an-chuyen-doi-so-cac-doanh-nghiep-nho-va-vua-giai-doan-2026-2030',
    },
    vcciDongHanhDn: {
        site: 'vcci.com.vn', date: '17/07/2026',
        title: 'Đồng hành sâu sát với doanh nghiệp',
        url: 'https://www.vcci.com.vn/tin-tuc/dong-hanh-sau-sat-voi-doanh-nghiep',
    },
    dnhnBinhTrungAi: {
        site: 'doanhnghiephoinhap.vn', date: '17/07/2026',
        title: 'TP. Hồ Chí Minh: Doanh nghiệp phường Bình Trưng được hướng dẫn tra cứu pháp luật bằng AI, giảm rủi ro khi kinh doanh',
        url: 'https://doanhnghiephoinhap.vn/tp-ho-chi-minh-doanh-nghiep-phuong-binh-trung-duoc-huong-dan-tra-cuu-phap-luat-bang-ai-giam-rui-ro-khi-kinh-doanh-143502.html',
    },
    dbndHtplSo: {
        site: 'daibieunhandan.vn', date: '10/12/2025',
        title: 'Số hóa công tác hỗ trợ pháp lý cho doanh nghiệp',
        url: 'https://daibieunhandan.vn/so-hoa-cong-tac-ho-tro-phap-ly-cho-doanh-nghiep-10401004.html',
    },
    // Chuyên mục "Nghiên cứu chuyển đổi số"
    dcplCsdlLon: {
        site: 'danchuphapluat.vn', date: '19/11/2026',
        title: 'Xây dựng Cơ sở dữ liệu lớn về pháp luật: Tạo nền tảng dữ liệu cho quản trị pháp luật thông minh',
        url: 'https://danchuphapluat.vn/xay-dung-co-so-du-lieu-lon-ve-phap-luat-tao-nen-tang-du-lieu-cho-quan-tri-phap-luat-thong-minh-10713.html',
    },
    dcplBaoCaoKas: {
        site: 'danchuphapluat.vn', date: '25/09/2026',
        title: 'Chuyển đổi số công tác báo cáo: Tạo lập dữ liệu dùng chung, nâng cao hiệu quả thi hành pháp luật',
        url: 'https://danchuphapluat.vn/chuyen-doi-so-cong-tac-bao-cao-tao-lap-du-lieu-dung-chung-nang-cao-hieu-qua-thi-hanh-phap-luat-10381.html',
    },
    dcplTheCheKhcn: {
        site: 'danchuphapluat.vn', date: '15/02/2026',
        title: 'Hoàn thiện thể chế pháp luật để khoa học, công nghệ và chuyển đổi số trở thành động lực phát triển quốc gia',
        url: 'https://danchuphapluat.vn/hoan-thien-the-che-phap-luat-de-khoa-hoc-cong-nghe-va-chuyen-doi-so-tro-thanh-dong-luc-phat-trien-quoc-gia-8690.html',
    },
    // Chuyên mục "An toàn, an ninh thông tin"
    dbndDienTapAnm: {
        site: 'daibieunhandan.vn', date: '27/10/2026',
        title: 'Diễn tập an ninh mạng quốc gia 2026: Lấy hạ tầng tài chính làm bài toán “thực chiến” trọng tâm',
        url: 'https://daibieunhandan.vn/dien-tap-an-ninh-mang-quoc-gia-2026-lay-ha-tang-tai-chinh-lam-bai-toan-thuc-chien-trong-tam-10440759.html',
    },
    dcplThamDinhAnm: {
        site: 'danchuphapluat.vn', date: '16/08/2025',
        title: 'Nâng cao hiệu quả quản lý và tăng cường khả năng ứng phó trong lĩnh vực an ninh mạng',
        url: 'https://danchuphapluat.vn/nang-cao-hieu-qua-quan-ly-va-tang-cuong-kha-nang-ung-pho-trong-linh-vuc-an-ninh-mang-7269.html',
    },
    vnnDienTapBtp: {
        site: 'vietnamnet.vn', date: '23/12/2023',
        title: 'Bộ Tư pháp diễn tập thực chiến bảo đảm an toàn thông tin mạng',
        url: 'https://vietnamnet.vn/bo-tu-phap-dien-tap-thuc-chien-bao-dam-an-toan-an-ninh-thong-tin-mang-2231180.html',
    },
    bplDoiUngCuu: {
        site: 'baophapluat.vn', date: '01/12/2022',
        title: 'Ra mắt Đội ứng cứu sự cố an toàn thông tin mạng Bộ Tư pháp',
        url: 'https://doanhnhan.baophapluat.vn/ra-mat-doi-ung-cuu-su-co-an-toan-thong-tin-mang-bo-tu-phap-48829.html',
    },
    ndHopTac: {
        site: 'nhandan.vn', date: '11/09/2026',
        title: "Hợp tác để thích ứng với công nghệ",
        url: 'https://nhandan.vn/hop-tac-de-thich-ung-voi-cong-nghe-post987553.html',
    },
    dcplHeSinhThai: {
        site: 'danchuphapluat.vn', date: '19/08/2026',
        title: "Thiết kế hệ sinh thái trí tuệ nhân tạo hỗ trợ toàn bộ vòng đời xây dựng và thi hành pháp luật",
        url: 'https://danchuphapluat.vn/thiet-ke-he-sinh-thai-tri-tue-nhan-tao-ho-tro-toan-bo-vong-doi-xay-dung-va-thi-hanh-phap-luat-10167.html',
    },
    bplAsean: {
        site: 'baophapluat.vn', date: '18/08/2026',
        title: "Khai mạc Diễn đàn Pháp luật ASEAN năm 2026: Đưa ASEAN thành hình mẫu ứng dụng trí tuệ nhân tạo có trách nhiệm",
        url: 'https://doanhnhan.baophapluat.vn/khai-mac-dien-dan-phap-luat-asean-nam-2026-dua-asean-thanh-hinh-mau-ung-dung-tri-tue-nhan-tao-co-trach-nhiem-55df3472.html',
    },
    dcpl0625: {
        site: 'danchuphapluat.vn', date: '03/06/2025',
        title: "Cổng Pháp luật quốc gia phải trở thành nền tảng kết nối giữa Nhà nước pháp quyền và người dân trong kỷ nguyên số",
        url: 'https://danchuphapluat.vn/cong-phap-luat-quoc-gia-phai-tro-thanh-nen-tang-ket-noi-giua-nha-nuoc-phap-quyen-va-nguoi-dan-trong-ky-nguyen-so-6420.html',
    },
    lsvnDeAn: {
        site: 'lsvn.vn', date: '21/10/2026',
        title: "Bộ Tư pháp triển khai Đề án phát triển Cổng Pháp luật quốc gia giai đoạn 2026 – 2030",
        url: 'https://lsvn.vn/bo-tu-phap-trien-khai-de-an-phat-trien-cong-phap-luat-quoc-gia-giai-doan-2026-2030-a181206.html',
    },
    ndBdhvs: {
        site: 'nhandan.vn', date: '24/07/2025',
        title: "Bộ Tư pháp: Triển khai sâu rộng Phong trào “Bình dân học vụ số”",
        url: 'https://nhandan.vn/bo-tu-phap-trien-khai-sau-rong-phong-trao-binh-dan-hoc-vu-so-post896198.html',
    },
    dbndBdhvs: {
        site: 'daibieunhandan.vn', date: '19/10/2026',
        title: "Tuyên truyền pháp luật gắn với phong trào “Bình dân học vụ số”",
        url: 'https://daibieunhandan.vn/tuyen-truyen-phap-luat-gan-voi-phong-trao-binh-dan-hoc-vu-so-10434608.html',
    },
    ndPhaLong: {
        site: 'nhandan.vn', date: '02/07/2026',
        title: "Đưa pháp luật và “Bình dân học vụ số” đến với đồng bào biên giới Pha Long",
        url: 'https://nhandan.vn/dua-phap-luat-va-binh-dan-hoc-vu-so-den-voi-dong-bao-bien-gioi-pha-long-post972885.html',
    },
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
    { key: 'xay-dung', label: 'Xây dựng pháp luật', from: '#1d4ed8', to: '#0ea5e9' },
    { key: 'thi-hanh', label: 'Thi hành pháp luật', from: '#0f766e', to: '#2dd4bf' },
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
        category: 'thi-hanh',
        icon: FileCheck2,
        status: 'Đang vận hành',
        unit: ['Bộ Tư pháp', 'Cục Công nghệ thông tin – xây dựng, vận hành'],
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
        category: 'thi-hanh',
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
        category: 'xay-dung',
        icon: Landmark,
        status: 'Đang vận hành',
        url: 'https://phapluat.gov.vn',
        unit: ['Bộ Tư pháp', 'Cục Phổ biến, giáo dục pháp luật và Trợ giúp pháp lý – giúp Bộ trưởng quản lý', 'Cục Công nghệ thông tin – hạ tầng kỹ thuật, phần mềm'],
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
        gallery: [
            { src: '/images/chuyen-doi-so/hinh-anh/plqg-1.webp', caption: 'Giao diện Cổng Pháp luật quốc gia (ảnh chụp màn hình).', source: 'moj0714' },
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
        category: 'thi-hanh',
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
        category: 'thi-hanh',
        icon: Gavel,
        status: 'Đang vận hành',
        unit: ['Bộ Tư pháp', 'Cục Quản lý thi hành án dân sự – quản lý, triển khai'],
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
        category: 'xay-dung',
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
        category: 'thi-hanh',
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
        category: 'xay-dung',
        icon: FolderOpen,
        status: 'Đang vận hành',
        unit: ['Bộ Tư pháp', 'Cục Công nghệ thông tin – xây dựng, vận hành'],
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
        category: 'thi-hanh',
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
        metrics: [],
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
        category: 'thi-hanh',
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
        category: 'thi-hanh',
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
        category: 'thi-hanh',
        icon: Sparkles,
        status: 'Đang vận hành',
        unit: ['Bộ Tư pháp', 'Cục Phổ biến, giáo dục pháp luật và Trợ giúp pháp lý – quản lý Cổng Pháp luật quốc gia'],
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
        category: 'xay-dung',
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
        category: 'thi-hanh',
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

/* ===================== Tin tức chuyển đổi số (dựng từ các bài báo nguồn) ===================== */

// Tên cơ quan báo chí hiển thị theo tên miền
export const SITE_NAMES = {
    'moj.gov.vn': 'Cổng TTĐT Bộ Tư pháp',
    'baophapluat.vn': 'Báo Pháp luật Việt Nam',
    'danchuphapluat.vn': 'Tạp chí Dân chủ và Pháp luật',
    'daibieunhandan.vn': 'Báo Đại biểu Nhân dân',
    'lsvn.vn': 'Tạp chí Luật sư Việt Nam',
    'vietnamplus.vn': 'VietnamPlus',
    'viettimes.vn': 'VietTimes',
    'sggp.org.vn': 'Báo Sài Gòn Giải Phóng',
    'nhandan.vn': 'Báo Nhân Dân',
    'vietnamnet.vn': 'VietNamNet',
    'vcci.com.vn': 'VCCI',
    'doanhnghiephoinhap.vn': 'Doanh nghiệp và Hội nhập',
};

// Nguồn là văn bản pháp luật hoặc trang giới thiệu hệ thống, không phải tin bài
// dcpl2023gdbd: bài nghiên cứu không có ảnh trong bài
const NEWS_EXCLUDE = new Set(['dataMoj', 'luatHt', 'thads0113', 'vbpl', 'nd52', 'lvn2626', 'lvn35', 'aipl', 'dcpl2023gdbd']);
// Tóm lược nội dung (biên tập lại, không sao chép nguyên văn) và ảnh đại diện của bài gốc
export const NEWS_CONTENT = {
    vcciDeAnDnnvv: { image: "https://api.vcci.com.vn/storage/filestin-tuc/f54481f9444abc41b53bd1d5fa9f0ed0.jpg", sapo: "Ngày 16/3/2026, Phó Thủ tướng Chính phủ Nguyễn Chí Dũng ký Quyết định số 433/QĐ-TTg phê duyệt Đề án chuyển đổi số các doanh nghiệp nhỏ và vừa giai đoạn 2026 – 2030.", points: ["Đến năm 2030, ít nhất 500 nghìn doanh nghiệp nhỏ và vừa được hỗ trợ thông qua các hoạt động của Đề án; trong đó ít nhất 300 nghìn doanh nghiệp được hỗ trợ ứng dụng sản phẩm, giải pháp công nghệ số, nền tảng số, trí tuệ nhân tạo.", "Đề án hướng tới hình thành nhóm 200 doanh nghiệp nhỏ và vừa tiêu biểu về chuyển đổi số và mạng lưới ít nhất 500 tổ chức, cá nhân tư vấn chuyển đổi số.", "Luật Hỗ trợ doanh nghiệp nhỏ và vừa năm 2017 và các văn bản hướng dẫn được nghiên cứu sửa đổi, bổ sung nhằm tháo gỡ vướng mắc trong chính sách hỗ trợ ứng dụng công nghệ số."] },
    vcciDongHanhDn: { image: "https://api.vcci.com.vn/storage/files/f64654af93101068809c6194ed318d38.png", sapo: "Doanh nghiệp nhỏ và vừa chiếm gần 98% tổng số doanh nghiệp đang hoạt động nhưng là nhóm dễ chịu tác động trước rủi ro pháp lý; công tác hỗ trợ pháp lý cần được đổi mới, lấy chuyển đổi số làm động lực.", points: ["Theo Trung tâm hỗ trợ pháp lý cho doanh nghiệp nhỏ và vừa (Cục Pháp luật dân sự – kinh tế, Bộ Tư pháp), vẫn còn khoảng cách lớn giữa chính sách và khả năng tiếp cận thực tế của doanh nghiệp, hộ kinh doanh.", "Nhiều doanh nghiệp siêu nhỏ và hộ kinh doanh chưa có bộ phận pháp chế hoặc nhân sự chuyên trách về pháp luật.", "Chương trình hỗ trợ pháp lý giai đoạn 2026 – 2030 định hướng tích hợp dữ liệu pháp luật trên Cổng Pháp luật quốc gia, đẩy mạnh học trực tuyến, trợ lý ảo, chatbot và tư vấn trực tuyến."] },
    dnhnBinhTrungAi: { image: "https://doanhnghiephoinhap.vn/stores/news_dataimages/2026/072026/17/07/in_social/748216078-122166170504715826-6529272020283754795-n20260717070034.jpg", sapo: "Ngày 16/7/2026, Trung tâm Chuyển đổi số TP. Hồ Chí Minh phối hợp với Viện Khoa học Pháp lý và Phát triển Doanh nghiệp tổ chức tập huấn “Hướng dẫn tiếp cận thông tin pháp lý và ứng dụng công nghệ số” tại phường Bình Trưng.", points: ["Chương trình được tổ chức theo Kế hoạch số 314/KH-UBND ngày 19/6/2026 về hỗ trợ pháp lý liên ngành, với sự tham gia của hơn 220 doanh nghiệp nhỏ và vừa, hộ kinh doanh trên địa bàn.", "Doanh nghiệp được hướng dẫn tra cứu văn bản trên Cơ sở dữ liệu quốc gia về pháp luật và các nền tảng chính thống để xác định hiệu lực văn bản trước khi áp dụng.", "Giảng viên giới thiệu Trợ lý AI pháp luật như công cụ hỗ trợ tìm kiếm nhanh quy định, thủ tục; kết quả tra cứu cần được đối chiếu với nguồn dữ liệu chính thức."] },
    dbndHtplSo: { image: "https://dbnd.1cdn.vn/thumbs/1200x630/2025/12/18/image3.jpg", sapo: "Dự thảo Chương trình Hỗ trợ pháp lý liên ngành cho doanh nghiệp nhỏ và vừa, hộ kinh doanh, hợp tác xã giai đoạn 2026 – 2031 xác định ứng dụng khoa học công nghệ và chuyển đổi số là giải pháp mang tính nền tảng.", points: ["Thông tin pháp luật được cung cấp trên các nền tảng số, trước hết là Trang Thông tin hỗ trợ pháp lý cho doanh nghiệp của Bộ Tư pháp và Cổng Pháp luật quốc gia.", "Chương trình định hướng cung cấp tư vấn pháp lý cơ bản 24/7 qua AI Chatbot trên Cổng Pháp luật quốc gia và các cổng, trang thông tin điện tử của cơ quan thực hiện hỗ trợ pháp lý.", "Phản ánh, kiến nghị pháp lý của doanh nghiệp được sàng lọc theo lĩnh vực bằng công cụ công nghệ thông tin, phân tích dữ liệu và chuyển đúng cơ quan có thẩm quyền."] },
    dcplCsdlLon: { image: "https://danchuphapluat.vn/stores/news_dataimages/2026/112026/18/17/in_social/co-so-du-lieu-lon-ve-phap-luat-18-11-2620261118174136.png?v=2.720260907143942", sapo: "Bộ Tư pháp đang triển khai Đề án xây dựng Cơ sở dữ liệu lớn về pháp luật do Thủ tướng Chính phủ phê duyệt, hướng tới hình thành hạ tầng dữ liệu pháp luật quốc gia thống nhất, hiện đại, dùng chung.", points: ["Quyết định số 1949/QĐ-TTg ngày 08/10/2026 phê duyệt Đề án, xác định Cơ sở dữ liệu lớn về pháp luật là hạ tầng dữ liệu quan trọng của quốc gia, làm nền tảng cho quản trị pháp luật thông minh.", "Dữ liệu lấy văn bản quy phạm pháp luật làm cốt lõi, mở rộng sang hồ sơ xây dựng văn bản, điều ước quốc tế, bản án, án lệ và tài liệu nghiệp vụ; đây là nền tảng phát triển các ứng dụng trí tuệ nhân tạo.", "Ngày 11/11/2026, Bộ Tư pháp ban hành Quyết định số 2472/QĐ-BTP về Kế hoạch triển khai Đề án, phân công rõ trách nhiệm, sản phẩm, lộ trình và thời hạn hoàn thành."] },
    dcplBaoCaoKas: { image: "https://danchuphapluat.vn/stores/news_dataimages/2026/092026/25/18/in_social/1790336355092-1489635037647758387-g6953067757442450145-5bba9cb4c6ba806fa792b644f2f35b7220260925184036.jpg?v=2.720260907143942", sapo: "Ngày 25/9/2026, Bộ Tư pháp phối hợp với Viện Konrad-Adenauer-Stiftung (KAS) tổ chức Hội thảo “Nhu cầu và giải pháp chuyển đổi số trong công tác báo cáo về tổ chức thi hành pháp luật”.", points: ["Công tác báo cáo về tổ chức thi hành pháp luật hiện vẫn thực hiện thủ công, chưa có phần mềm thống nhất, chuyên biệt trên phạm vi toàn quốc.", "Đại diện Cục Quản lý thi hành án dân sự đề xuất giải pháp dựa trên 3 trụ cột: dữ liệu tập trung, người dùng là trung tâm, liên thông đa cấp; áp dụng nguyên tắc “một lần nhập, dùng chung toàn hệ thống”.", "Đại diện Vụ Công tác xây dựng văn bản quy phạm pháp luật đề xuất mô hình quản trị vòng đời văn bản dựa trên dữ liệu, gồm 7 giai đoạn từ nhận diện vấn đề, xây dựng chính sách đến sửa đổi, thay thế văn bản."] },
    dcplTheCheKhcn: { image: "https://danchuphapluat.vn/stores/news_dataimages/2026/022026/13/13/in_social/03-63831745105445367420260213135151.jpg?v=2.720260907143942", sapo: "Bài viết phân tích yêu cầu hoàn thiện thể chế pháp luật nhằm đưa khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số trở thành động lực chính cho phát triển bền vững của đất nước.", points: ["Nghị quyết số 57-NQ/TW ngày 22/12/2024 của Bộ Chính trị xác định khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số là trung tâm của chiến lược phát triển quốc gia.", "Tác giả đề cập mô hình “quản lý kiến tạo”, kết hợp tư duy thiết kế với cơ chế thử nghiệm có kiểm soát (sandbox).", "Năm 2025, Quốc hội thông qua nhiều đạo luật quan trọng; Luật Trí tuệ nhân tạo năm 2025 là đạo luật đầu tiên của Việt Nam điều chỉnh toàn diện về phát triển, ứng dụng và quản trị trí tuệ nhân tạo."] },
    dbndDienTapAnm: { image: "https://dbnd.1cdn.vn/thumbs/1200x630/2026/10/27/nth09916.jpeg", sapo: "Ngày 27/10/2026, Cục An ninh mạng, Bộ Công an phối hợp với Hiệp hội An ninh mạng quốc gia tổ chức Chương trình Diễn tập an ninh mạng quốc gia năm 2026, mô phỏng tấn công vào hệ thống thông tin của một tổ chức tài chính.", points: ["Phiên thực hành kéo dài 7,5 giờ liên tục, với 90 cán bộ, chuyên viên thuộc 46 đơn vị, gồm đơn vị thường trực bảo vệ an ninh mạng của 14 bộ, ngành và Phòng An ninh mạng Công an 32 tỉnh, thành phố.", "Năm 2026 là năm Luật Bảo vệ dữ liệu cá nhân (hiệu lực từ ngày 01/01/2026) và Luật An ninh mạng năm 2025 (hiệu lực từ ngày 01/7/2026) chính thức đi vào cuộc sống.", "Phiên hội thảo phổ biến nội dung mới của Luật An ninh mạng, Luật Bảo vệ dữ liệu cá nhân và các văn bản hướng dẫn thi hành."] },
    dcplThamDinhAnm: { image: "https://danchuphapluat.vn/stores/news_dataimages/2025/082025/15/20/in_social/tc20250815204157.png?v=2.720260907143942", sapo: "Ngày 15/8/2025, Thứ trưởng Bộ Tư pháp Đặng Hoàng Oanh chủ trì Hội đồng thẩm định dự án Luật An ninh mạng năm 2025.", points: ["Theo cơ quan chủ trì soạn thảo, hoạt động tấn công mạng, gián điệp mạng nhằm vào cơ quan, tổ chức, doanh nghiệp Việt Nam diễn ra ngày càng phức tạp, tinh vi.", "Việc kiểm soát, bảo vệ dữ liệu, nhất là dữ liệu cá nhân, chưa tương xứng với giá trị và mức độ khai thác dữ liệu trong nền kinh tế số, xã hội số.", "Trong 6 tháng đầu năm 2025, đơn vị chuyên trách (A05) phát hiện 25 vụ việc hệ thống thông tin của một số cơ quan, đơn vị tồn tại lỗ hổng bảo mật nghiêm trọng hoặc lây nhiễm mã độc."] },
    vnnDienTapBtp: { image: "https://static-images.vnncdn.net/files/publish/2023/12/26/bo-tu-phap-dien-tap-thuc-chien-bao-dam-an-toan-thong-tin-mang-145.png?width=0&s=9iQDiLLDG9gdVxc8EcFBeA", sapo: "Chiều 22/12/2023, Bộ Tư pháp tổ chức diễn tập thực chiến bảo đảm an toàn thông tin mạng nhằm nâng cao năng lực xử lý của đội ứng cứu sự cố, bảo đảm sẵn sàng ứng phó khi có sự cố trên hệ thống.", points: ["Diễn tập được triển khai theo Kế hoạch số 01/KH-CNTT ngày 15/3/2023 của Cục Công nghệ thông tin, thực hiện Chỉ thị số 60/CT-BTTTT ngày 16/9/2021 của Bộ Thông tin và Truyền thông.", "Diễn tập thực chiến được thực hiện trên hệ thống thật, không có kịch bản trước nhưng được giới hạn về mục tiêu, đối tượng, công cụ và thời gian để giảm thiểu rủi ro.", "Tham dự có đại diện Cục Công nghệ thông tin, Bộ Tư pháp và Ban Cơ yếu Chính phủ."] },
    bplDoiUngCuu: { image: "https://cdn.baophapluat.vn/600x315/uploaded/images/2026/01/07/52c004bd-2aea-48f6-94dd-3b88b151d237.jpg", sapo: "Ngày 30/11/2022, Bộ Tư pháp tổ chức Lễ ra mắt Đội ứng cứu sự cố an toàn thông tin mạng của Bộ, nhằm kịp thời ứng cứu, khắc phục sự cố an toàn thông tin mạng.", points: ["Tham dự có đại diện các đơn vị thuộc Bộ Tư pháp, Cục An toàn thông tin (Bộ Thông tin và Truyền thông) và lực lượng an ninh mạng của Bộ Công an.", "Hoạt động ứng cứu sự cố cần chuyển từ bị động sang chủ động: chủ động săn lùng mối nguy hại và rà quét lỗ hổng trên các hệ thống thông tin.", "Tại buổi lễ, các đại biểu trao đổi, thảo luận và diễn tập thực chiến ứng cứu sự cố, bảo đảm an toàn, an ninh thông tin mạng tại Bộ Tư pháp."] },
    ndHopTac: { image: "https://cdn.nhandan.vn/images/IvCZyovHroGqKo00FqhL-NRxqCmVYH4S9hcWLXTfWF8xkSt2smczGF8Hz2pIsonY/221.jpg.webp", sapo: "Tại Diễn đàn Pháp luật ASEAN năm 2026, đại biểu các nước và tổ chức quốc tế chia sẻ kinh nghiệm ứng dụng trí tuệ nhân tạo (AI) trong xây dựng và thi hành pháp luật, đồng thời nhấn mạnh yêu cầu tăng cường hợp tác trong ASEAN.", points: ["Philippines: một số cơ quan Chính phủ phát triển mô hình ngôn ngữ lớn phù hợp nhu cầu trong nước, như “eLegis Reference System” của Bộ Nội vụ và “iTanong” của Bộ Khoa học và Công nghệ.", "Theo chuyên gia Viện Nghiên cứu Kinh tế ASEAN và Đông Á, AI được dùng để phân tích tài liệu tại Brazil, Hy Lạp; phân luồng vụ việc tại Pháp; ghi âm, dịch thuật ở Tây Ban Nha, Slovenia, Hy Lạp.", "Singapore áp dụng khuôn khổ quản trị việc sử dụng AI gồm 5 lớp, từ luật do cơ quan lập pháp ban hành đến các khuôn khổ tự nguyện, tương ứng với mức độ rủi ro của công cụ."] },
    dcplHeSinhThai: { image: "https://danchuphapluat.vn/stores/news_dataimages/2026/082026/18/21/in_article/in_social/1787048452875-2177887111381105279-2177887111381105279-3f9df8d2f5e54e26e25f9dc8dfe06ce6-120260818212403.jpg?v=2.720260907143942", sapo: "Chiều 18/8, phiên toàn thể 2 của Diễn đàn Pháp luật ASEAN năm 2026 thảo luận các mô hình, kinh nghiệm và định hướng ứng dụng trí tuệ nhân tạo trong xây dựng, tổ chức thi hành pháp luật và hoạt động tư pháp.", points: ["Kinh nghiệm quốc tế cho thấy AI không thay thế vai trò của chủ thể có thẩm quyền mà là công cụ hỗ trợ phân tích dữ liệu, xây dựng chính sách, hoàn thiện hệ thống pháp luật.", "Đề xuất Việt Nam chuyển từ ứng dụng AI ở một số công đoạn sang thiết kế hệ sinh thái AI hỗ trợ toàn bộ vòng đời xây dựng và thi hành pháp luật; tăng cường trao đổi kinh nghiệm với OECD, Liên hợp quốc, Ngân hàng Thế giới và các nước ASEAN.", "Các nước ASEAN chọn điểm khởi đầu khác nhau nhưng đều không xem AI là giải pháp tách rời dữ liệu, quy trình và trách nhiệm của cơ quan sử dụng; hợp tác khu vực nên tập trung chia sẻ phương pháp, dữ liệu, kết quả thử nghiệm và bài học quản trị."] },
    bplAsean: { image: "https://cdn.baophapluat.vn/1200x630/uploaded/images/2026/08/18/b2d47aea-901c-4859-8307-ea71434f715d.jpg", sapo: "Sáng 18/8, Diễn đàn Pháp luật ASEAN năm 2026 với chủ đề “Ứng dụng trí tuệ nhân tạo trong công tác xây dựng và thi hành pháp luật trong kỷ nguyên số” do Bộ Tư pháp Việt Nam đăng cai đã khai mạc tại Hà Nội.", points: ["Tham dự có lãnh đạo Bộ Tư pháp các nước ASEAN, Ban Thư ký ASEAN, Bộ Tư pháp Nhật Bản và các đối tác phát triển.", "Phó Thủ tướng Lê Tiến Châu nêu 3 câu hỏi lớn: pháp luật điều chỉnh AI thế nào để vừa bảo vệ quyền con người vừa không cản trở đổi mới sáng tạo; AI hỗ trợ nâng cao chất lượng xây dựng và thi hành pháp luật ra sao; AI mang lại lợi ích gì cho người dân, doanh nghiệp.", "Các thách thức về bảo mật dữ liệu, đạo đức thuật toán, an ninh mạng vượt quá năng lực của một quốc gia đơn lẻ, đòi hỏi các nước cùng hợp tác."] },
    dcpl0625: { image: "https://danchuphapluat.vn/stores/news_dataimages/2025/062025/03/01/in_social/026-bo-tuong-kl220250603013040.png?v=2.720260907143942", sapo: "Chiều 02/6, Bộ trưởng Nguyễn Hải Ninh chủ trì buổi làm việc với các đơn vị về hoàn thiện Cổng Pháp luật quốc gia; Thứ trưởng Nguyễn Thanh Tịnh đồng chủ trì.", points: ["Với các doanh nghiệp công nghệ mong muốn hợp tác, Bộ Tư pháp sẽ đưa ra các “bài toán mở” về dịch vụ, yêu cầu kỹ thuật và kinh phí, trên tinh thần minh bạch, hiệu quả.", "Cơ chế định mức, đơn giá có thể được xây dựng linh hoạt, cập nhật hằng năm theo hiệu quả vận hành thực tế.", "Mô hình hợp tác công – tư tiếp tục được phát huy trên nguyên tắc rõ ràng, hài hòa lợi ích giữa khu vực công và tư, minh bạch trách nhiệm và chi phí."] },
    lsvnDeAn: { image: "http://img.lsvn.vn/resize/862qvqci5hp4spWhLQdwDg2/upload/2026/10/21/doi-moi-manh-me-cong-tac-pho-bien-giao-duc-phap-luat-tren-moi-truong-so-2264-10024915.jpg", sapo: "Ngày 20/10/2026, Bộ trưởng Bộ Tư pháp ký Quyết định số 2285/QĐ-BTP ban hành Kế hoạch triển khai Đề án “Phát triển Cổng Pháp luật quốc gia giai đoạn 2026 – 2030”.", points: ["Kế hoạch xác định 6 nhóm nhiệm vụ, giải pháp, triển khai theo hai giai đoạn.", "Từ năm 2027 đến năm 2030, Bộ Tư pháp thúc đẩy hợp tác phát triển các sản phẩm, dịch vụ ứng dụng công nghệ số, khai thác dữ liệu và trí tuệ nhân tạo phục vụ nhu cầu của xã hội trong lĩnh vực xây dựng, thi hành pháp luật.", "Bộ Tư pháp tăng cường hợp tác, thu hút cá nhân, cơ quan, tổ chức, doanh nghiệp tham gia cung cấp, phát triển sản phẩm, dịch vụ ứng dụng công nghệ số trong lĩnh vực pháp luật."] },
    ndBdhvs: { image: "https://cdn.nhandan.vn/images/IvCZyovHroGqKo00FqhL-DGVXsdcMNSAR4cJbWyx-FCoqoBIYryjD5c5BawCpvoIjmazFDnuVqBulG_K2WR9Slz6zV7omNGBApAQlI2YRqA/cna-bo-truc-tuyen-1082.jpg.webp", sapo: "Bộ Tư pháp ban hành Kế hoạch thực hiện Phong trào “Bình dân học vụ số” nhằm nâng cao nhận thức và hành động về vai trò của chuyển đổi số trong bộ, ngành tư pháp.", points: ["Mục tiêu đến năm 2026, 100% công chức, viên chức và người lao động thuộc Bộ có hiểu biết về chuyển đổi số, kiến thức, kỹ năng số; 80% tham gia các khóa đào tạo do Bộ phát động trên Nền tảng học trực tuyến “Bình dân học vụ số”.", "Kế hoạch yêu cầu lồng ghép nội dung phổ biến, giáo dục pháp luật vào phong trào “học tập số”.", "Xây dựng bộ tài liệu truyền thông (infographic, video clip, tài liệu hỏi đáp) phục vụ phổ biến kiến thức pháp luật và kỹ năng số."] },
    dbndBdhvs: { image: "https://dbnd.1cdn.vn/thumbs/1200x630/2026/10/18/file_000000004a108206b060d688d7113596.png", sapo: "Bộ đội Biên phòng tỉnh Lào Cai phối hợp với UBND xã Bát Xát tổ chức hội nghị tuyên truyền phong trào “Bình dân học vụ số”, phổ biến, giáo dục pháp luật và thông tin đối ngoại năm 2026, thu hút 400 đại biểu tham dự.", points: ["Đại biểu được phổ biến nội dung 3 văn kiện pháp lý về biên giới đất liền Việt Nam – Trung Quốc.", "Người dân được hướng dẫn thực hành bán hàng, sản xuất video trên nền tảng số.", "Nội dung tuyên truyền chú trọng kỹ năng nhận diện thông tin xấu, độc trên không gian mạng và cảnh giác trước thủ đoạn lừa đảo trực tuyến."] },
    ndPhaLong: { image: "https://cdn.nhandan.vn/images/IvCZyovHroGqKo00FqhL-HR-Vx6ud9cs41GODlKwgFrff0KuI0wIuKwUu8zTN5p-dLrlVWNnF8WidOn98E98eQ/pha-long2.jpg.webp", sapo: "Trong hai ngày 30/6 và 1/7, Bộ đội Biên phòng tỉnh Lào Cai phối hợp Sở Tư pháp và Sở Văn hóa, Thể thao và Du lịch tổ chức tuyên truyền pháp luật, thông tin đối ngoại và Phong trào “Bình dân học vụ số” cho cán bộ, nhân dân xã biên giới Pha Long.", points: ["Các Đồn Biên phòng Pha Long và Tả Gia Khâu phối hợp với chính quyền địa phương vận động đông đảo nhân dân các dân tộc tham gia.", "Địa bàn biên giới có địa hình rộng, dân cư phân tán, điều kiện tiếp cận thông tin còn hạn chế.", "Lực lượng biên phòng đổi mới nội dung, đa dạng hình thức tuyên truyền, bám sát phong tục, tập quán từng khu vực."] },
    dbnd1130: { image: "https://dbnd.1cdn.vn/thumbs/1200x630/2026/11/30/1795881078674_6693587633655878866_g6454210391152977063_4279c19591aaa82528999a1bd1a58ad5-50ac1c0421d2248d524f1d97737590d3.jpg", sapo: "Bộ Tư pháp hoàn thành toàn bộ nhiệm vụ trong Chiến dịch 100 ngày xử lý điểm nghẽn chuyển đổi số, nhiều nhiệm vụ về đích trước hạn; dữ liệu sau khi làm sạch được đưa vào phục vụ thực tiễn, giảm thời gian và chi phí cho người dân, doanh nghiệp.", points: ["Theo Báo cáo số 160/BC-CNTT ngày 27/11/2026, đến ngày 26/11/2026 Bộ hoàn thành 21/21 nhiệm vụ Trung ương giao (67% trước hạn) và 28/28 nhiệm vụ nội bộ (79% trước hạn).","Công tác chỉ đạo bám sát nguyên tắc “6 rõ”: rõ người, rõ việc, rõ trách nhiệm, rõ thẩm quyền, rõ thời gian, rõ kết quả; tiến độ được giám sát qua 10 phiên họp liên tiếp.","Hoàn thành 2/2 nhiệm vụ hoàn thiện thể chế; nhiệm vụ rà soát quy định mâu thuẫn, chồng chéo, cản trở chuyển đổi số về đích sớm 2 tháng."] },
    lsvn1130: { image: "http://img.lsvn.vn/resize/C1MObpz_eHzNshcIvrrmdw2/upload/2026/11/30/images-11024405.jpg", sapo: "Theo báo cáo tổng kết của Cục Công nghệ thông tin, đến hết ngày 26/11/2026 Bộ Tư pháp đã hoàn thành toàn bộ mục tiêu của Kế hoạch hành động 100 ngày xử lý điểm nghẽn về chuyển đổi số.", points: ["21/21 nhiệm vụ được theo dõi trên hệ thống của Văn phòng Trung ương Đảng đã hoàn thành: 14 nhiệm vụ trước hạn, 7 nhiệm vụ đúng hạn.","Phong trào thi đua cao điểm được phát động theo Quyết định số 1858/QĐ-BTP ngày 09/8/2026; tiến độ được rà soát tại 10 phiên họp Ban Chỉ đạo 57 của Bộ (Phiên XI – XX).","Hoàn thành 7/7 nhiệm vụ về dữ liệu số và 5/5 nhiệm vụ về hạ tầng số; ban hành Khung kiến trúc dữ liệu, Khung quản trị dữ liệu và Từ điển dữ liệu dùng chung phiên bản 1.0."] },
    moj1128: { image: "/images/chuyen-doi-so/tin-tuc/moj-1128.jpg", sapo: "Bộ Tư pháp hoàn thành 100% nhiệm vụ trong Chiến dịch 100 ngày xử lý điểm nghẽn chuyển đổi số; 67% nhiệm vụ Trung ương giao và 79% nhiệm vụ nội bộ về đích trước thời hạn.", points: ["Bên cạnh tháo gỡ vướng mắc pháp lý và làm sạch hàng trăm triệu bản ghi dữ liệu, trọng tâm của chiến dịch là đưa dữ liệu vào phục vụ đời sống.","Kết quả hướng tới cắt giảm thời gian, chi phí cho người dân và doanh nghiệp."] },
    nd1027: { image: "https://cdn.baolaocai.vn/images/Rjl0zm2X2MuN84e75xVyGwpbGl-gcXIPhw1RVmQnwfbTYynkU38Q_gkVHb5BIQ_CFEonIO8O687Yn8CySLDu9wGMV28bawUkZJorHHWFYOk3OuFPDz0D0zZuMqlQxzooqQ-5w7a7cThh88H-oIcq6YyReUw759rwi-X8wqz0WHs/1wupuksonuuqbzug58zvaxmkkytejojo21dhpbvff1bewtvlbmq88nic9onkngyypjc-9649.jpg.webp", sapo: "Hơn 145 triệu dữ liệu hộ tịch điện tử đã được ghi nhận, trong đó 78,8 triệu dữ liệu đã được đối soát, đồng bộ thành công với Cơ sở dữ liệu quốc gia về dân cư.", points: ["Hồ sơ giấy lưu trữ qua nhiều năm, cách ghi chép khác nhau và thông tin chưa thống nhất là những thách thức khi xây dựng cơ sở dữ liệu.","Khoảng mười năm trước, Bộ Tư pháp phối hợp với Viettel thí điểm phần mềm đăng ký, quản lý hộ tịch từ Trung ương đến cấp xã; năm 2024 nền tảng được nâng cấp thành Cơ sở dữ liệu quốc gia về hộ tịch.","Dữ liệu hộ tịch ghi nhận thông tin cơ bản của mỗi cá nhân, từ khai sinh, kết hôn đến khai tử."] },
    dcpl1017: { image: "https://danchuphapluat.vn/stores/news_dataimages/2026/102026/16/22/in_social/120261016222630.jpg?v=2.720260907143942", sapo: "Chiều 16/10, Bộ trưởng Hoàng Thanh Tùng chủ trì cuộc họp giao ban Ban Chỉ đạo Nghị quyết 57-NQ/TW của Bộ Tư pháp phiên thứ XVIII.", points: ["Hệ thống thông tin giải quyết thủ tục hành chính vận hành ổn định tại 34/34 tỉnh, thành phố; đến 15/10/2026 có 10.911.087 hồ sơ, 97% nộp trực tuyến; đã kết nối 06 cơ sở dữ liệu quốc gia, chuyên ngành.","Hoàn thành xây dựng và tập huấn toàn quốc Phần mềm quản lý Chương trình xây dựng văn bản quy phạm pháp luật và Phần mềm hỗ trợ dự thảo văn bản quy phạm pháp luật."] },
    dcpl1009tthc: { image: "https://danchuphapluat.vn/stores/news_dataimages/2026/102026/08/16/in_social/anh-tthc-dien-tu20261008163932.png?v=2.720260907143942", sapo: "Thông tư số 14/2026/TT-BTP ngày 30/9/2026 hướng dẫn thực hiện thủ tục hành chính trên môi trường điện tử, tập trung vào số hóa hồ sơ, tái cấu trúc quy trình và cung cấp dịch vụ công trực tuyến chủ động.", points: ["Quy định phạm vi số hóa giấy tờ trong hồ sơ, tài liệu thẩm tra, xác minh và kết quả giải quyết thủ tục hành chính.","Không số hóa lại dữ liệu đã được các cơ sở dữ liệu quốc gia, chuyên ngành hoặc Cổng Dịch vụ công quốc gia chia sẻ và có giá trị pháp lý.","Việc số hóa phải bảo đảm đầy đủ, chính xác, toàn vẹn dữ liệu và tuân thủ nguyên tắc bảo vệ dữ liệu cá nhân."] },
    dcpl1009ai: { image: "https://danchuphapluat.vn/stores/news_dataimages/2026/102026/09/15/in_social/tt-tinh-ngoi-mac-vest20261009155612.jpg?v=2.720260907143942", sapo: "Nhân Ngày Chuyển đổi số quốc gia (10/10), Thứ trưởng Nguyễn Thanh Tịnh trao đổi về yêu cầu đổi mới công tác xây dựng, kiểm tra, rà soát và tổ chức thi hành pháp luật trong bối cảnh chuyển đổi số.", points: ["Nghị quyết số 66-NQ/TW yêu cầu đổi mới mạnh mẽ công tác xây dựng và thi hành pháp luật, đưa thể chế trở thành lợi thế cạnh tranh.","Bộ Tư pháp xác định chuyển đổi số và ứng dụng AI từng bước trở thành năng lực đổi mới phương thức hoạt động của Ngành.","Kiểm tra, rà soát văn bản quy phạm pháp luật được coi là “bộ lọc” quan trọng để tháo gỡ khó khăn cho sản xuất, kinh doanh."] },
    dcpl0918: { image: "https://danchuphapluat.vn/stores/news_dataimages/2026/092026/18/16/in_social/thi-hanh-an-18-920260918160611.jpg?v=2.720260907143942", sapo: "Quyết định số 2088/QĐ-BTP ngày 18/9/2026 phê duyệt Phương án tái cấu trúc quy trình thủ tục hành chính lĩnh vực thi hành án dân sự, trọng tâm là thủ tục “Yêu cầu thi hành án dân sự”, cắt giảm 96,6% chi phí tuân thủ.", points: ["Thay việc nộp bản án, quyết định bằng giấy bằng dữ liệu điện tử liên thông trực tiếp từ Tòa án.","Rút ngắn thời gian kiểm tra, đối chiếu hồ sơ nhờ khai thác cơ sở dữ liệu dùng chung.","Trước đây, người dân, doanh nghiệp phải tự chuẩn bị bản chính hoặc bản sao chứng thực bản án cùng nhiều giấy tờ kèm theo."] },
    mojHt0827: { sapo: "Ngày 26/8/2026, Cục Hành chính tư pháp, Cục Công nghệ thông tin (Bộ Tư pháp) và Trung tâm Dữ liệu quốc gia (Bộ Công an) ký Quy chế phối hợp sử dụng, quản lý tài nguyên, hạ tầng kỹ thuật tại Trung tâm Dữ liệu quốc gia.", points: ["Quy chế tạo cơ sở phối hợp triển khai, vận hành Cơ sở dữ liệu hộ tịch trên hạ tầng của Trung tâm Dữ liệu quốc gia."] },
    mojIoc0731: { sapo: "Ngày 31/7, Bộ trưởng Hoàng Thanh Tùng chủ trì cuộc họp giao ban Ban Chỉ đạo 57 của Bộ Tư pháp với chuyên đề triển khai Hệ thống IOC của Bộ.", points: ["Dự họp có Thứ trưởng Nguyễn Thanh Tịnh, Phó Trưởng ban thường trực Ban Chỉ đạo, và Thứ trưởng Mai Lương Khôi.","Nội dung trọng tâm là tiếp tục cập nhật, hoàn thiện Nền tảng tổng hợp, phân tích dữ liệu tập trung của Bộ."] },
    moj0714: { sapo: "Ngày 13/7/2026, Phó Thủ tướng Lê Tiến Châu, thay mặt Thủ tướng, ký ban hành Quyết định số 35/2026/QĐ-TTg về Quy chế quản lý, vận hành, khai thác Cổng Pháp luật quốc gia và Quyết định số 1264/QĐ-TTg phê duyệt Đề án phát triển Cổng giai đoạn 2026 – 2030.", points: ["Hai quyết định được đánh giá là bước phát triển quan trọng trong tiến trình chuyển đổi số lĩnh vực pháp luật."] },
    bpl0709: { image: "https://cdn.baophapluat.vn/1200x630/uploaded/images/2026/07/09/41d8b429-8a5d-40fd-a178-3de3e37fe55f.jpg", sapo: "Nhân dịp 25 năm thành lập Cục Đăng ký quốc gia giao dịch bảo đảm (10/7/2001 – 10/7/2026), Báo Pháp luật Việt Nam phỏng vấn lãnh đạo Bộ Tư pháp về chặng đường và định hướng của công tác đăng ký biện pháp bảo đảm.", points: ["Cục được thành lập theo Quyết định số 104/2001/QĐ-TTg, nay là Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.","Thiết chế đăng ký biện pháp bảo đảm gắn với việc công nhận, bảo vệ và thực thi quyền về tài sản trong đời sống dân sự."] },
    dcpl0619: { image: "https://danchuphapluat.vn/stores/news_dataimages/2026/062026/19/02/in_social/ht-cong-plqg-toan-canh-18-6-2620260619020042.jpg?v=2.720260907143942", sapo: "Ngày 18/6/2026, Thứ trưởng Nguyễn Thanh Ngọc chủ trì Hội thảo khoa học “Hoàn thiện và nâng cao chất lượng, hiệu quả hoạt động của Cổng Pháp luật quốc gia”.", points: ["Cổng được xây dựng trong thời gian ngắn để thực hiện Nghị quyết số 66-NQ/TW của Bộ Chính trị.","Sau hơn một năm, Cổng đạt nhiều kết quả tích cực, được các cơ quan và xã hội ghi nhận.","Lãnh đạo Bộ nhìn nhận Cổng vẫn còn bất cập, cần tiếp tục hoàn thiện để phát triển xứng tầm quốc gia."] },
    mojAi0521: { sapo: "Ngày 21/5, Bộ trưởng Hoàng Thanh Tùng chủ trì cuộc làm việc nghe giới thiệu, vận hành thử nghiệm và đánh giá 3 giải pháp ứng dụng trí tuệ nhân tạo hỗ trợ rà soát, tra cứu, phân tích văn bản quy phạm pháp luật.", points: ["Các giải pháp phục vụ nhiệm vụ tổng rà soát hệ thống văn bản quy phạm pháp luật."] },
    mojVbpl0423: { image: "/images/chuyen-doi-so/tin-tuc/moj-vbpl-0423.jpg", sapo: "Ngày 23/4, Bộ Tư pháp khai trương Cơ sở dữ liệu quốc gia về pháp luật (phiên bản mới), Hệ thống thông tin hỗ trợ tổng rà soát văn bản quy phạm pháp luật và tổ chức hội nghị tập huấn triển khai tổng rà soát.", points: ["Hai hệ thống phục vụ trực tiếp nhiệm vụ tổng rà soát hệ thống văn bản quy phạm pháp luật."] },
    dcplVbpl0423: { sapo: "Sáng 23/4, Bộ Tư pháp tổ chức Lễ khai trương Cơ sở dữ liệu quốc gia về pháp luật (phiên bản mới) và Hệ thống thông tin hỗ trợ tổng rà soát văn bản quy phạm pháp luật.", points: ["Dự lễ có Bộ trưởng Hoàng Thanh Tùng và các Thứ trưởng Bộ Tư pháp.","Tổng rà soát hệ thống văn bản quy phạm pháp luật được xác định là nhiệm vụ quan trọng; Ủy ban Thường vụ Quốc hội đã ban hành Nghị quyết số 2092/NQ-UBTVQH15 về nhiệm vụ này."] },
    vnp0403: { image: "https://media.vietnamplus.vn/images/wU9keeg-MVtM86KQbMalHvfOBP8_AMImVa91KAarK1O0nj7PNkdWy8DvLm1fOfZ6d83P-ICldqeRpFqnXKcHAlrBNhOh_mXSFTGbuWnqSpZe2MaXj0eA2-5SVWpJ5Y31eDHi2OyjFiM1uYtCrHLG-A/ttxvn-bo-tu-phap-khai-truong-nen-tang-so-ve-thi-hanh-an-dan-su-0304-1.jpg.webp", sapo: "Chiều 3/4, tại Hà Nội, Bộ Tư pháp khai trương Nền tảng số Thi hành án dân sự, hướng tới nền hành chính tư pháp hiện đại, minh bạch, hiệu quả.", points: ["Dự lễ có Phó Thủ tướng Hồ Quốc Dũng, Bộ trưởng Bộ Tư pháp Nguyễn Hải Ninh và Bộ trưởng Bộ Khoa học và Công nghệ Nguyễn Mạnh Hùng.","Phó Thủ tướng đề nghị tiếp tục hoàn thiện nền tảng theo nguyên tắc ổn định, an toàn, hiệu quả, thực chất.","Nền tảng được xây dựng khi khối lượng việc và tiền phải thi hành ngày càng tăng, nhiều vụ việc giá trị lớn, phức tạp."] },
    bpl0327: { image: "https://cdn.baophapluat.vn/1200x630/uploaded/images/2026/03/27/0eaaa9c0-1ac9-4f54-8b06-7641439505f0.jpg", sapo: "Sáng 27/3, Thứ trưởng Mai Lương Khôi chủ trì cuộc họp giao ban Ban Chỉ đạo 57 của Bộ Tư pháp.", points: ["Cục Công nghệ thông tin sẽ xây dựng kế hoạch chuyển đổi số giai đoạn 2026 – 2030, hoàn thiện quy định về an ninh mạng, phát triển cơ sở dữ liệu và nền tảng số của Ngành.","Một số nhiệm vụ còn chậm như quy trình xử lý văn bản điện tử, nền tảng pháp luật, hệ thống dịch vụ công và báo cáo định kỳ.","Các đơn vị được đề nghị đẩy nhanh tiến độ và gửi báo cáo hằng tuần."] },
    dcpl0318: { sapo: "Ngày 17/3, Thứ trưởng Nguyễn Thanh Tịnh làm việc với Cục Công nghệ thông tin về tình hình triển khai Hệ thống IOC và Hệ thống quản lý văn bản và điều hành của Bộ Tư pháp.", points: ["Phân hệ trình cơ bản đã hoàn thiện và có thể triển khai trên các dự thảo; chức năng cảnh báo tiếp tục được xây dựng.","Cục đã nâng cấp hạ tầng, mua bản quyền để đáp ứng yêu cầu xử lý, chia sẻ trực tuyến.","Cục đề xuất sớm ban hành quy chế quản lý, vận hành hệ thống thống nhất trong toàn Bộ."] },
    dcpl1230: { image: "https://danchuphapluat.vn/stores/news_dataimages/2025/122025/30/16/in_social/dsc0912820251230162349.jpg?v=2.720260907143942", sapo: "Hội nghị tổng kết 10 năm thực hiện Nghị định số 52/2015/NĐ-CP về cơ sở dữ liệu quốc gia về pháp luật ghi nhận nhiều kết quả toàn diện trong công khai, minh bạch hệ thống pháp luật.", points: ["Cơ sở dữ liệu quốc gia về pháp luật từng bước được hoàn thiện, vận hành ổn định.","Thứ trưởng Phan Chí Hiếu phát biểu khai mạc hội nghị.","Cơ sở dữ liệu góp phần bảo đảm quyền tiếp cận thông tin pháp luật của người dân, doanh nghiệp."] },
    bpl1223: { sapo: "Tại cuộc họp về vận hành Cổng Pháp luật quốc gia sáng 23/12, đơn vị vận hành cho biết gần 230 nghìn câu hỏi đã được gửi đến AI Pháp luật.", points: ["Thông tin do ông Trần Văn Trí, Giám đốc LuatVietnam.vn, báo cáo tại cuộc họp do Bộ Tư pháp tổ chức.","Thuế là một trong các lĩnh vực được người dùng quan tâm nhiều, như mức thuế, cách kê khai và cách tính thuế.","Theo phản hồi trực tiếp của người dùng, tỷ lệ hài lòng với AI Pháp luật đạt gần 84%."] },
    dcpl1025: { image: "https://danchuphapluat.vn/stores/news_dataimages/2025/102025/24/11/in_social/efbf8aaacbca42941bdb420251024114516.jpg?v=2.720260907143942", sapo: "Bài viết đánh giá thực trạng và định hướng phát triển hoạt động ứng dụng công nghệ thông tin, chuyển đổi số tại Bộ, ngành Tư pháp trong kỷ nguyên mới.", points: ["Bộ Tư pháp đã trang bị máy chủ ảo hóa, lưu trữ SAN, máy chủ ứng dụng và máy chủ cơ sở dữ liệu cho Trung tâm dữ liệu điện tử.","Giai đoạn 2015 – 2020 tập trung xây dựng nền tảng phục vụ Chính phủ điện tử, bước đầu tiếp cận chuyển đổi số."] },
    bpl0531: { sapo: "Sáng 31/5, Thủ tướng Phạm Minh Chính dự lễ khai trương Cổng Pháp luật quốc gia tại địa chỉ phapluat.gov.vn.", points: ["Bộ trưởng Nguyễn Hải Ninh cho biết Cổng là sản phẩm của sự hợp tác công – tư.","Việc đưa Cổng vào vận hành là dấu mốc thực hiện Nghị quyết số 66-NQ/TW ngày 30/4/2025 của Bộ Chính trị.","Bộ Tư pháp cam kết tiếp tục hoàn thiện tính năng, làm giàu dữ liệu, lấy người dân, doanh nghiệp làm trung tâm."] },
    sggp0310: { image: "https://image.sggp.org.vn/1200x630/Uploaded/2026/bcgmbliv/2025_03_10/img-275829384569-1-8685-5772.jpeg.webp", sapo: "Ngày 10/3, Bộ trưởng Nguyễn Hải Ninh làm việc với Cục Công nghệ thông tin về kết quả thử nghiệm trợ lý ảo rà soát văn bản quy phạm pháp luật.", points: ["Hai vấn đề dự kiến trình Quốc hội: sử dụng trợ lý ảo trong xây dựng, kiểm tra văn bản quy phạm pháp luật và xây dựng nguồn cơ sở dữ liệu lớn.","Thử nghiệm tập trung vào 3 nhóm chức năng chính, trong đó có hỗ trợ rà soát văn bản.","Việc thử nghiệm còn hạn chế về dữ liệu, chức năng, kỹ thuật và trải nghiệm người dùng."] },
    vt0131: { image: "https://cdn.viettimes.vn/images/j1fjEJDG5qj4jWuFLIsE91OTqlWlYGlWemW7A5CVP_CRVmo2se3KeKvua_TH-Lq05rAHhpFQwr06PS6XfrGdvm7VLdTaomu6r4GDGfm_UdY/cuc-dang-ky-dam-bao-3023-8781.jpg.webp", sapo: "Hệ thống đăng ký trực tuyến về biện pháp bảo đảm bằng động sản đáp ứng hơn 10.000 lượt tra cứu và hơn 3.300 yêu cầu đăng ký, cung cấp thông tin mỗi ngày, tiết kiệm gần 330 tỷ đồng chi phí xã hội.", points: ["Người dùng có thể tra cứu ngay tại văn phòng thay vì đến trực tiếp trung tâm đăng ký.","Thông tin về tình trạng thế chấp của tài sản được công khai; bên cho vay chỉ mất vài phút để tra cứu."] },
    dcplVda: { sapo: "Ngày 05/10/2024, Cục Đăng ký quốc gia giao dịch bảo đảm được vinh danh “Cơ quan Nhà nước chuyển đổi số xuất sắc” tại Giải thưởng Chuyển đổi số Việt Nam – Vietnam Digital Awards 2024 với Hệ thống đăng ký trực tuyến về biện pháp bảo đảm bằng động sản.", points: ["Cục là một trong 11 cơ quan nhà nước được vinh danh ở hạng mục này.","Cục trưởng Nguyễn Hồng Hải thay mặt đơn vị nhận giải.","Hệ thống chính thức vận hành từ ngày 19/3/2012."] },
    bplVda: { sapo: "Bộ Tư pháp lần đầu có đơn vị được vinh danh “Cơ quan Nhà nước chuyển đổi số xuất sắc” tại Vietnam Digital Awards 2024, với Hệ thống đăng ký trực tuyến về biện pháp bảo đảm bằng động sản của Cục Đăng ký quốc gia giao dịch bảo đảm.", points: ["Hệ thống phục vụ bên bảo đảm, bên nhận bảo đảm trong giao dịch bảo đảm bằng động sản và người có nhu cầu tra cứu thông tin.","Hệ thống chính thức vận hành từ ngày 19/3/2012."] },
    dbnd0803: { image: "https://dbnd.1cdn.vn/thumbs/1200x630/2024/08/03/a6c4276242f58d95df06bb1a0c95183ec7a6536985dc1c72978ef299752759b30ce518cb-_congchuc-1676625370979852465504-1722640110518.jpg", sapo: "Tại hội thảo tập huấn cập nhật, khai thác Cơ sở dữ liệu quốc gia về pháp luật, lãnh đạo Cục Kiểm tra văn bản quy phạm pháp luật cho biết cơ sở dữ liệu được xây dựng từ năm 2014 nhằm khắc phục tình trạng xây dựng tràn lan cơ sở dữ liệu pháp luật.", points: ["Đến ngày 23/7/2024, các cơ quan đã cập nhật 140.462 văn bản quy phạm pháp luật, trong đó Trung ương cập nhật 43.847 văn bản.","Văn bản được đầu mối tại các bộ, ngành, địa phương cập nhật trực tiếp theo quy trình kiểm tra, đối chiếu chặt chẽ.","Sau hơn 10 năm khai thác, cơ sở dữ liệu góp phần minh bạch hệ thống pháp luật."] },
};


const NEWS_IMAGES = {};
SOFTWARE.forEach((s) => {
    (s.gallery || []).forEach((g) => { if (!NEWS_IMAGES[g.source]) NEWS_IMAGES[g.source] = g.src; });
    (s.awards || []).forEach((a) => (a.sources || []).forEach((k) => { if (!NEWS_IMAGES[k] && a.image) NEWS_IMAGES[k] = a.image; }));
});

// Tin chỉ gắn với hệ thống khi nguồn chỉ được một hệ thống dẫn chiếu
const NEWS_REFS = {};
SOFTWARE.forEach((s) => new Set(s.sources || []).forEach((k) => { (NEWS_REFS[k] = NEWS_REFS[k] || []).push(s.slug); }));

// Giờ đăng (giờ Việt Nam) lấy từ siêu dữ liệu bài gốc; bài trên Cổng TTĐT Bộ Tư pháp không công bố giờ đăng
const NEWS_TIMES = {
    ndHopTac: '15:35', dcplHeSinhThai: '07:28', bplAsean: '10:40',
    vcciDeAnDnnvv: '10:23', vcciDongHanhDn: '13:23', dnhnBinhTrungAi: '15:13', dbndHtplSo: '18:45',
    dcplCsdlLon: '08:10', dcplBaoCaoKas: '23:06', dcplTheCheKhcn: '06:14',
    dbndDienTapAnm: '18:55', dcplThamDinhAnm: '10:51', vnnDienTapBtp: '09:07', bplDoiUngCuu: '16:03',
    dcpl0625: '16:47', lsvnDeAn: '10:40', ndBdhvs: '22:39', dbndBdhvs: '10:18', ndPhaLong: '13:13',
    dbnd1130: '23:11',
    lsvn1130: '11:24',
    nd1027: '11:31',
    dcpl1017: '08:43',
    dcpl1009tthc: '11:17',
    dcpl1009ai: '17:08',
    dcpl0918: '16:23',
    bpl0709: '19:57',
    dcpl0619: '08:07',
    dcplVbpl0423: '17:45',
    vnp0403: '18:53',
    bpl0327: '21:34',
    dcpl0318: '07:46',
    dcpl1230: '18:53',
    bpl1223: '14:23',
    dcpl1025: '16:02',
    bpl0531: '19:52',
    sggp0310: '18:22',
    vt0131: '19:47',
    dcplVda: '01:16',
    bplVda: '15:47',
    dbnd0803: '08:50',
};

const toTime = (d, t = '00:00') => { const [dd, mm, yy] = d.split('/').map(Number); const [h, mi] = t.split(':').map(Number); return new Date(yy, mm - 1, dd, h, mi).getTime(); };

// Chuyên mục tin
export const NEWS_TOPICS = [
    {
        key: 'kinh-nghiem-chuyen-doi-so', title: 'Kinh nghiệm chuyển đổi số',
        desc: 'Kinh nghiệm chuyển đổi số, ứng dụng trí tuệ nhân tạo trong xây dựng và thi hành pháp luật của các quốc gia, tổ chức quốc tế.',
        keys: ['ndHopTac', 'dcplHeSinhThai', 'bplAsean'],
    },
    {
        key: 'hoc-tap-so', title: 'Pháp luật trong phong trào Học tập số',
        desc: 'Lồng ghép phổ biến, giáo dục pháp luật vào phong trào “Bình dân học vụ số”, “học tập số”.',
        keys: ['dbndBdhvs', 'ndPhaLong', 'ndBdhvs'],
    },
    {
        key: 'nghien-cuu-chuyen-doi-so', title: 'Nghiên cứu chuyển đổi số',
        desc: 'Nghiên cứu, trao đổi về thể chế, dữ liệu và giải pháp chuyển đổi số trong xây dựng và thi hành pháp luật.',
        keys: ['dcplCsdlLon', 'dcplBaoCaoKas', 'dcplTheCheKhcn'],
    },
    {
        key: 'an-toan-an-ninh-thong-tin', title: 'An toàn, an ninh thông tin',
        desc: 'Bảo đảm an toàn, an ninh thông tin mạng, bảo vệ dữ liệu trong quá trình chuyển đổi số.',
        keys: ['dbndDienTapAnm', 'dcplThamDinhAnm', 'vnnDienTapBtp', 'bplDoiUngCuu'],
    },
    {
        key: 'chinh-sach-ho-tro-doanh-nghiep-so', title: 'Chính sách hỗ trợ doanh nghiệp số',
        desc: 'Chính sách hỗ trợ doanh nghiệp chuyển đổi số, ứng dụng công nghệ số và tiếp cận pháp luật trên môi trường số.',
        keys: ['vcciDongHanhDn', 'dnhnBinhTrungAi', 'vcciDeAnDnnvv', 'dbndHtplSo'],
    },
];
export const getTopic = (key) => NEWS_TOPICS.find((t) => t.key === key);

export const NEWS = (() => {
    const seen = new Set();
    return Object.entries(SOURCES)
        .filter(([k, s]) => s.date && s.url && !s.internal && !NEWS_EXCLUDE.has(k))
        .sort((a, b) => toTime(b[1].date, NEWS_TIMES[b[0]]) - toTime(a[1].date, NEWS_TIMES[a[0]]))
        .filter(([, s]) => { const t = s.title.trim().toLowerCase(); if (seen.has(t)) return false; seen.add(t); return true; })
        .map(([key, s]) => ({ key, title: s.title, url: s.url, date: s.date, time: NEWS_TIMES[key] || '', site: SITE_NAMES[s.site] || s.site, image: NEWS_IMAGES[key] || NEWS_CONTENT[key]?.image || null, sapo: NEWS_CONTENT[key]?.sapo || '', points: NEWS_CONTENT[key]?.points || [], related: NEWS_REFS[key]?.length === 1 ? NEWS_REFS[key][0] : null }));
})();

/* ===================== Văn bản pháp luật về chuyển đổi số ===================== */

// Thuộc tính theo Công báo điện tử Chính phủ (congbao.chinhphu.vn); toàn văn: bản PDF Công báo hoặc bản chữ
const CONG_BAO = 'Công báo điện tử Chính phủ';
export const DOCUMENTS = [
    {
        key: 'luat-chuyen-doi-so-2025', group: 'qppl', type: 'Luật', number: '148/2025/QH15', agency: 'Quốc hội', signer: 'Trần Thanh Mẫn',
        issued: '11/12/2025', effective: '01/07/2026', gazette: 'Công báo số 43 ngày 22/01/2026',
        title: 'Luật Chuyển đổi số',
        files: [{ label: 'Toàn văn', url: 'https://congbaocdn.chinhphu.vn/180507251028987904/2026/1/26/148signed-1769418728734489723587.pdf' }],
        source: CONG_BAO,
    },
    {
        key: 'luat-du-lieu-2024', group: 'qppl', type: 'Luật', number: '60/2024/QH15', agency: 'Quốc hội', signer: 'Trần Thanh Mẫn',
        issued: '30/11/2024', effective: '01/07/2025', gazette: 'Công báo số 1523 + 1524 ngày 29/12/2024',
        title: 'Luật Dữ liệu',
        files: [{ label: 'Toàn văn', url: 'https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2024/11/43563/53654-1-20241523-152460-2024-qh15.pdf' }],
        source: CONG_BAO,
    },
    {
        key: 'qd-35-2026-qd-ttg', group: 'qppl', type: 'Quyết định', number: '35/2026/QĐ-TTg', agency: 'Thủ tướng Chính phủ', signer: 'Lê Tiến Châu',
        issued: '13/07/2026', effective: '01/09/2026', gazette: 'Công báo số 436 ngày 25/07/2026',
        title: 'Ban hành Quy chế quản lý, vận hành, khai thác Cổng Pháp luật quốc gia', related: 'cong-phap-luat-quoc-gia',
        files: [{ label: 'Toàn văn', url: 'https://congbaocdn.chinhphu.vn/180507251028987904/2026/7/24/470094-1784882584_v1_1784887712_signed.pdf' }],
        source: CONG_BAO,
    },
    {
        key: 'qd-1264-qd-ttg', group: 'chi-dao', type: 'Quyết định', number: '1264/QĐ-TTg', agency: 'Thủ tướng Chính phủ', signer: 'Lê Tiến Châu',
        issued: '13/07/2026', effective: '13/07/2026',
        title: 'Phê duyệt Đề án “Phát triển Cổng Pháp luật quốc gia giai đoạn 2026 – 2030”', related: 'cong-phap-luat-quoc-gia',
        files: [{ label: 'Toàn văn', url: 'https://congbaocdn.chinhphu.vn/180507251028987904/2026/7/27/470095-1785126300_v1_1785131787_signed.pdf' }],
        source: CONG_BAO,
    },
    {
        key: 'qd-766-qd-ttg', group: 'chi-dao', type: 'Quyết định', number: '766/QĐ-TTg', agency: 'Thủ tướng Chính phủ', signer: 'Nguyễn Chí Dũng',
        issued: '15/04/2025', effective: '15/04/2025', gazette: 'Công báo số 673 + 674 ngày 28/04/2025',
        title: 'Phê duyệt Đề án “Chuyển đổi số trong công tác phổ biến, giáo dục pháp luật giai đoạn 2025 – 2030”',
        files: [{ label: 'Toàn văn', url: 'https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/4/44751/56092-1-2025673-674766-qd-ttg.pdf' }],
        source: CONG_BAO,
    },
    {
        key: 'nd-52-2015-nd-cp', group: 'qppl', type: 'Nghị định', number: '52/2015/NĐ-CP', agency: 'Chính phủ', signer: 'Nguyễn Tấn Dũng',
        issued: '28/05/2015', effective: '20/07/2015', gazette: 'Công báo số 591 + 592',
        title: 'Về Cơ sở dữ liệu quốc gia về pháp luật', related: 'co-so-du-lieu-quoc-gia-ve-phap-luat',
        text: '/data/van-ban/nd52.json',
        source: CONG_BAO,
    },
    // Văn bản chỉ đạo, điều hành: toàn văn lưu trên hệ thống của Bộ Tư pháp (không cho phép nhúng), mở tại trang mới
    {
        key: 'qd-1084-qd-btp', group: 'chi-dao', type: 'Quyết định', number: '1084/QĐ-BTP', agency: 'Bộ Tư pháp', signer: 'Hoàng Thanh Tùng',
        issued: '22/04/2026',
        title: 'Ban hành Kế hoạch về khoa học, công nghệ và đổi mới sáng tạo của Bộ Tư pháp giai đoạn 2026 – 2030',
        files: [{ label: 'Toàn văn', url: 'https://portalmedia.moj.gov.vn/api/v1/files/ke-hoach-khcndmst-cua-btp-2026-2030-1778036885772-019e154bef697355b58292624f821fa2.pdf', noEmbed: true, from: 'Bộ Tư pháp' }],
        source: 'Bộ Tư pháp',
    },
    {
        key: 'qd-749-qd-ttg', group: 'chi-dao', type: 'Quyết định', number: '749/QĐ-TTg', agency: 'Thủ tướng Chính phủ',
        issued: '03/06/2020',
        title: 'Phê duyệt “Chương trình Chuyển đổi số quốc gia đến năm 2025, định hướng đến năm 2030”',
        files: [{ label: 'Toàn văn', url: 'https://portalmedia.moj.gov.vn/api/v1/files/749-signed-019df0a0a17b7309b353ed30966a0174.pdf', noEmbed: true, from: 'Bộ Tư pháp' }],
        source: 'Bộ Tư pháp',
    },
];
export const DOC_GROUPS = [
    { key: 'qppl', label: 'Văn bản quy phạm pháp luật' },
    { key: 'chi-dao', label: 'Văn bản chỉ đạo, điều hành' },
];
export const getDocument = (key) => DOCUMENTS.find((d) => d.key === key);

/* ===================== Dịch vụ pháp lý số ===================== */

// Trạng thái ghi trung thực theo nguồn: chỉ gắn "Đang vận hành" khi có nguồn xác nhận
export const SERVICE_STATUS = {
    live: { label: 'Đang vận hành', desc: 'Dịch vụ đã được triển khai, người dân, doanh nghiệp có thể sử dụng.' },
    pilot: { label: 'Thí điểm', desc: 'Dịch vụ được triển khai thí điểm theo quyết định của cơ quan có thẩm quyền.' },
    legal: { label: 'Đã có khung pháp lý', desc: 'Pháp luật đã quy định; việc triển khai phụ thuộc lộ trình của cơ quan, đơn vị thực hiện.' },
};

export const SERVICE_GROUPS = [
    { key: 'tim-hieu', label: 'Tìm hiểu pháp luật' },
    { key: 'xay-dung', label: 'Tham gia xây dựng pháp luật' },
    { key: 'thu-tuc', label: 'Thực hiện thủ tục hành chính' },
];

export const DIGITAL_SERVICES = [
    {
        key: 'ai-phap-luat', group: 'tim-hieu', status: 'live', icon: 'Bot', featured: true,
        name: 'Hỏi đáp pháp luật với AI Pháp luật',
        benefit: 'Đặt câu hỏi bằng ngôn ngữ tự nhiên, nhận câu trả lời kèm căn cứ pháp lý, sử dụng miễn phí, mọi lúc, mọi nơi.',
        provider: 'Cổng Pháp luật quốc gia', url: '/ai-phap-luat', cta: 'Đặt câu hỏi',
        note: 'Gần 230 nghìn câu hỏi đã được gửi đến AI Pháp luật; tỷ lệ hài lòng gần 84%.', source: 'bpl1223',
    },
    {
        key: 'tra-cuu-vbqppl', group: 'tim-hieu', status: 'live', icon: 'FileSearch', featured: true,
        name: 'Tra cứu văn bản quy phạm pháp luật',
        benefit: 'Tra cứu toàn văn, tình trạng hiệu lực của văn bản quy phạm pháp luật từ Cơ sở dữ liệu quốc gia về pháp luật.',
        provider: 'Bộ Tư pháp', url: 'https://vbpl.vn', cta: 'Tra cứu văn bản',
        legal: 'Nghị định số 52/2015/NĐ-CP ngày 28/5/2015 của Chính phủ về Cơ sở dữ liệu quốc gia về pháp luật.',
    },
    {
        key: 'du-lieu-mo', group: 'tim-hieu', status: 'live', icon: 'Database',
        name: 'Khai thác dữ liệu mở ngành Tư pháp',
        benefit: 'Tiếp cận, khai thác các nhóm dữ liệu mở do Bộ Tư pháp công bố phục vụ nghiên cứu, phát triển sản phẩm, dịch vụ.',
        provider: 'Bộ Tư pháp', url: 'https://data.moj.gov.vn', cta: 'Truy cập Cổng dữ liệu',
    },
    {
        key: 'gop-y-du-thao', group: 'xay-dung', status: 'live', icon: 'FilePen', featured: true,
        name: 'Góp ý dự thảo văn bản quy phạm pháp luật',
        benefit: 'Tham gia ý kiến trực tuyến đối với dự thảo luật, nghị định, thông tư ngay trong thời gian lấy ý kiến.',
        provider: 'Cổng Pháp luật quốc gia', url: '/du-thao', cta: 'Góp ý dự thảo',
    },
    {
        key: 'phan-anh-kien-nghi', group: 'xay-dung', status: 'live', icon: 'MessageSquareWarning',
        name: 'Phản ánh, kiến nghị về văn bản quy phạm pháp luật',
        benefit: 'Gửi phản ánh, kiến nghị về quy định pháp luật chưa phù hợp, chồng chéo, vướng mắc trong thực tiễn thi hành.',
        provider: 'Cổng Pháp luật quốc gia', url: '/phan-anh-kien-nghi', cta: 'Gửi phản ánh',
    },
    {
        key: 'thu-tuc-hanh-chinh', group: 'thu-tuc', status: 'live', icon: 'ClipboardList', featured: true,
        name: 'Nộp hồ sơ thủ tục hành chính lĩnh vực tư pháp',
        benefit: 'Nộp hồ sơ, theo dõi tiến độ và nhận kết quả giải quyết thủ tục hành chính trực tuyến, không phải đến trụ sở cơ quan.',
        provider: 'Cổng Dịch vụ công quốc gia', url: 'https://dichvucong.gov.vn', cta: 'Nộp hồ sơ trực tuyến',
        note: 'Đến ngày 15/10/2026, Hệ thống thông tin giải quyết thủ tục hành chính có 10.911.087 hồ sơ, trong đó 97% nộp trực tuyến.', source: 'dcpl1017',
    },
    {
        key: 'ly-lich-tu-phap-vneid', group: 'thu-tuc', status: 'pilot', icon: 'Fingerprint', featured: true,
        name: 'Cấp Phiếu lý lịch tư pháp trên ứng dụng VNeID',
        benefit: 'Gửi tờ khai, thanh toán phí và nhận Phiếu lý lịch tư pháp điện tử ngay trên ứng dụng VNeID.',
        provider: 'Bộ Tư pháp, Bộ Công an', where: 'Thực hiện trên ứng dụng VNeID',
        legal: 'Thủ tướng Chính phủ đồng ý mở rộng thí điểm trên toàn quốc từ ngày 01/10/2024 đến hết ngày 30/6/2025 (Công văn số 656/TTg-KSTT).', source: 'svcLltp',
    },
    {
        key: 'dang-ky-bpbd', group: 'thu-tuc', status: 'live', icon: 'ShieldCheck', featured: true,
        name: 'Đăng ký, cung cấp thông tin về biện pháp bảo đảm trực tuyến',
        benefit: 'Đăng ký biện pháp bảo đảm bằng động sản và tra cứu thông tin về tài sản bảo đảm trực tuyến, trả kết quả nhanh chóng.',
        provider: 'Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước', url: 'https://dktructuyen.moj.gov.vn', cta: 'Đăng ký trực tuyến',
        note: 'Hệ thống được vinh danh “Cơ quan Nhà nước chuyển đổi số xuất sắc năm 2024”.', source: 'dcplVda',
    },
    {
        key: 'yeu-cau-thads', group: 'thu-tuc', status: 'legal', icon: 'Gavel',
        name: 'Yêu cầu thi hành án dân sự trực tuyến',
        benefit: 'Gửi yêu cầu thi hành án qua nền tảng điện tử; ngày yêu cầu được tính là ngày gửi thành công.',
        provider: 'Cơ quan thi hành án dân sự', url: 'https://dichvucong.gov.vn', cta: 'Tới Cổng Dịch vụ công',
        legal: 'Từ ngày 01/7/2026, nhiều thủ tục thi hành án dân sự được thực hiện trực tuyến theo quy định mới.', source: 'svcThads',
    },
    {
        key: 'cong-chung-dien-tu', group: 'thu-tuc', status: 'legal', icon: 'FileSignature',
        name: 'Công chứng điện tử',
        benefit: 'Công chứng giao dịch trên môi trường điện tử, giảm thời gian đi lại, bảo đảm an toàn pháp lý.',
        provider: 'Tổ chức hành nghề công chứng',
        legal: 'Luật Công chứng số 46/2024/QH15 quy định về công chứng điện tử, có hiệu lực từ ngày 01/7/2025.', source: 'svcCongChung',
    },
];
