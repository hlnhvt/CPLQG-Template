/* =====================================================================
   Cẩm nang sử dụng dịch vụ pháp lý số và Tài liệu, hướng dẫn
   - Các bước của dịch vụ trên Cổng Pháp luật quốc gia: theo giao diện bản mẫu Cổng.
   - Các bước của dịch vụ bên ngoài: chỉ ghi nội dung đã đối chiếu trên trang chính thức
     của dịch vụ (ghi rõ nguồn, ngày đối chiếu); bước chưa xác minh không đưa vào.
   - Tài liệu: tóm lược bằng lời văn riêng, dẫn liên kết tới trang của cơ quan đăng tải.
   ===================================================================== */

export const GUIDE_AUDIENCES = [
    { key: 'nguoi-dan', label: 'Người dân', desc: 'Tìm hiểu pháp luật, tham gia xây dựng pháp luật và thực hiện thủ tục trên môi trường số.' },
    { key: 'doanh-nghiep', label: 'Doanh nghiệp', desc: 'Tra cứu quy định, góp ý chính sách, đăng ký giao dịch và tiếp cận hỗ trợ pháp lý trực tuyến.' },
    { key: 'co-quan', label: 'Cơ quan, tổ chức', desc: 'Khai thác dữ liệu, văn bản và tài liệu phục vụ công tác chuyển đổi số trong lĩnh vực pháp luật.' },
];

const CHECKED = '12/12/2026';

export const GUIDES = [
    {
        key: 'tra-cuu-van-ban',
        audiences: ['nguoi-dan', 'doanh-nghiep', 'co-quan'],
        icon: 'FileSearch',
        title: 'Tra cứu văn bản quy phạm pháp luật',
        where: 'Cổng Pháp luật quốc gia',
        intro: 'Người dùng tra cứu toàn văn và tình trạng hiệu lực của văn bản quy phạm pháp luật mà không cần đăng nhập.',
        prepare: ['Từ khóa, số hiệu hoặc tên văn bản cần tìm.'],
        steps: [
            { t: 'Truy cập mục Văn bản pháp luật', d: 'Trên thanh menu của Cổng, chọn “Văn bản pháp luật”, sau đó mở trang tìm kiếm văn bản.' },
            { t: 'Nhập từ khóa và lọc kết quả', d: 'Nhập từ khóa; sử dụng “Bộ lọc” theo hình thức văn bản, cơ quan ban hành, lĩnh vực, tình trạng hiệu lực, ngày ban hành, ngày hiệu lực hoặc chọn “Tìm kiếm nâng cao”.' },
            { t: 'Xem văn bản', d: 'Chọn văn bản trong danh sách kết quả để xem toàn văn, tình trạng hiệu lực và các thông tin liên quan.' },
        ],
        link: { label: 'Tra cứu văn bản', href: '/van-ban/tim-kiem' },
        source: 'Giao diện Cổng Pháp luật quốc gia',
    },
    {
        key: 'hoi-dap-ai',
        audiences: ['nguoi-dan', 'doanh-nghiep'],
        icon: 'Bot',
        title: 'Hỏi đáp pháp luật với AI Pháp luật',
        where: 'Cổng Pháp luật quốc gia',
        intro: 'Người dùng đặt câu hỏi bằng ngôn ngữ tự nhiên và nhận câu trả lời kèm căn cứ pháp lý.',
        prepare: ['Mô tả ngắn gọn tình huống, vấn đề pháp lý cần hỏi.'],
        steps: [
            { t: 'Truy cập AI Pháp luật', d: 'Trên thanh menu của Cổng, chọn “AI pháp luật”.' },
            { t: 'Đặt câu hỏi', d: 'Nhập câu hỏi bằng ngôn ngữ tự nhiên; nêu rõ tình huống, đối tượng, thời điểm để nhận câu trả lời sát thực tế.' },
            { t: 'Đối chiếu căn cứ pháp lý', d: 'Đọc câu trả lời và căn cứ pháp lý được dẫn; mở toàn văn văn bản để đối chiếu trước khi áp dụng.' },
        ],
        note: 'Câu trả lời của AI có giá trị tham khảo; khi cần ý kiến pháp lý chính thức, người dân liên hệ cơ quan có thẩm quyền hoặc tổ chức hành nghề luật.',
        link: { label: 'Đặt câu hỏi', href: '/ai-phap-luat' },
        source: 'Giao diện Cổng Pháp luật quốc gia',
    },
    {
        key: 'gop-y-du-thao',
        audiences: ['nguoi-dan', 'doanh-nghiep', 'co-quan'],
        icon: 'FilePen',
        title: 'Góp ý dự thảo văn bản quy phạm pháp luật',
        where: 'Cổng Pháp luật quốc gia',
        intro: 'Cơ quan, tổ chức, cá nhân tham gia góp ý dự thảo văn bản quy phạm pháp luật đang lấy ý kiến trên Cổng.',
        prepare: ['Tài khoản đăng nhập Cổng Pháp luật quốc gia.', 'Dự thảo còn trong thời hạn góp ý (xem mục “Hạn góp ý”).'],
        steps: [
            { t: 'Tìm dự thảo', d: 'Chọn mục “Dự thảo VBQPPL”; sử dụng “Bộ lọc dự thảo” theo loại văn bản, cơ quan soạn thảo, thời hạn góp ý.' },
            { t: 'Nghiên cứu dự thảo', d: 'Mở dự thảo để đọc nội dung hoặc chọn “Tải về dự thảo”.' },
            { t: 'Đăng nhập', d: 'Chọn “Đăng nhập để góp ý” nếu chưa đăng nhập.' },
            { t: 'Gửi góp ý', d: 'Nhập “Nội dung góp ý”, có thể đính kèm tệp (PDF, Word, Excel, hình ảnh; tối đa 10 MB/tệp, tối đa 5 tệp), sau đó chọn “Gửi góp ý”.' },
            { t: 'Theo dõi góp ý', d: 'Xem lại các góp ý tại mục “Góp ý đã gửi” của dự thảo.' },
        ],
        link: { label: 'Góp ý dự thảo', href: '/du-thao' },
        source: 'Giao diện Cổng Pháp luật quốc gia',
    },
    {
        key: 'phan-anh-kien-nghi',
        audiences: ['nguoi-dan', 'doanh-nghiep', 'co-quan'],
        icon: 'MessageSquareWarning',
        title: 'Phản ánh, kiến nghị về văn bản quy phạm pháp luật',
        where: 'Cổng Pháp luật quốc gia',
        intro: 'Người dân, doanh nghiệp phản ánh quy định chồng chéo, mâu thuẫn, bất cập hoặc không khả thi để cơ quan có thẩm quyền xem xét, xử lý.',
        prepare: ['Tài khoản VNeID hoặc tài khoản Cổng Dịch vụ công quốc gia.', 'Tài liệu chứng minh (nếu có).'],
        steps: [
            { t: 'Đăng nhập hệ thống', d: 'Xác thực bằng tài khoản VNeID hoặc tài khoản Cổng Dịch vụ công quốc gia.' },
            { t: 'Điền thông tin', d: 'Nhập nội dung phản ánh, chọn cơ quan tiếp nhận và đính kèm tài liệu.' },
            { t: 'Gửi và nhận mã', d: 'Gửi phản ánh và nhận mã theo dõi; người gửi lưu lại mã này.' },
            { t: 'Theo dõi kết quả', d: 'Dùng mã theo dõi để tra cứu hoặc theo dõi tại mục hồ sơ cá nhân.' },
        ],
        link: { label: 'Gửi phản ánh', href: '/phan-anh-kien-nghi' },
        guide: { label: 'Hướng dẫn chi tiết', href: '/phan-anh-kien-nghi/huong-dan' },
        source: 'Trang “Hướng dẫn phản ánh, kiến nghị về văn bản quy phạm pháp luật” trên Cổng',
    },
    {
        key: 'dang-ky-bpbd',
        audiences: ['doanh-nghiep', 'co-quan'],
        icon: 'ShieldCheck',
        title: 'Đăng ký biện pháp bảo đảm bằng động sản trực tuyến',
        where: 'Hệ thống đăng ký trực tuyến biện pháp bảo đảm (dktructuyen.moj.gov.vn)',
        intro: 'Tổ chức, cá nhân đăng ký biện pháp bảo đảm bằng động sản và tra cứu thông tin về biện pháp bảo đảm đã đăng ký trên môi trường điện tử.',
        prepare: [
            'Tài khoản đăng ký trực tuyến. Người chưa có tài khoản đề nghị cấp qua chức năng “Đăng ký” hoặc gửi văn bản đề nghị theo Mẫu số 01e.',
        ],
        steps: [
            { t: 'Đề nghị cấp tài khoản (nếu chưa có)', d: 'Tại trang chủ hệ thống, chọn “Đăng ký” để đề nghị cấp tài khoản qua Cổng Dịch vụ công quốc gia, hoặc gửi văn bản đề nghị theo Mẫu số 01e.' },
            { t: 'Đăng nhập', d: 'Chọn “Đăng nhập”, nhập tên đăng nhập và mật khẩu; chọn “Quên mật khẩu?” khi cần lấy lại mật khẩu.' },
            { t: 'Thực hiện đăng ký', d: 'Kê khai, nộp yêu cầu đăng ký theo hướng dẫn trên hệ thống; thanh toán phí qua chức năng “Thanh toán trực tuyến”.' },
            { t: 'Tra cứu', d: 'Sử dụng chức năng “Tra cứu thông tin” để tra cứu biện pháp bảo đảm đã đăng ký hoặc “Tra cứu mã hồ sơ” để theo dõi hồ sơ.' },
        ],
        note: 'Trường hợp không sử dụng tài khoản trực tuyến, tổ chức, cá nhân có thể nộp phiếu yêu cầu đăng ký trực tiếp tại Trung tâm Đăng ký giao dịch, tài sản. Số hỗ trợ kỹ thuật của hệ thống: 0968.777.019.',
        link: { label: 'Đăng ký trực tuyến', href: 'https://dktructuyen.moj.gov.vn', external: true },
        source: `Trang chủ dktructuyen.moj.gov.vn, đối chiếu ngày ${CHECKED}`,
    },
    {
        key: 'du-lieu-mo',
        audiences: ['co-quan', 'doanh-nghiep', 'nguoi-dan'],
        icon: 'Database',
        title: 'Khai thác dữ liệu mở ngành Tư pháp',
        where: 'Cổng dữ liệu mở ngành Tư pháp (data.moj.gov.vn)',
        intro: 'Cơ quan, tổ chức, cá nhân tiếp cận các nhóm dữ liệu mở, danh mục dùng chung do Bộ Tư pháp công bố phục vụ nghiên cứu và phát triển sản phẩm, dịch vụ.',
        prepare: ['Xác định nhóm dữ liệu cần khai thác (hộ tịch, quốc tịch, thi hành án dân sự, trợ giúp pháp lý, phổ biến, giáo dục pháp luật…).'],
        steps: [
            { t: 'Truy cập mục Dữ liệu mở', d: 'Chọn “Dữ liệu mở” để xem các bộ dữ liệu đã công bố.' },
            { t: 'Tra cứu danh mục', d: 'Chọn “Danh mục” để xem “Dữ liệu giao dịch” và “Danh mục dùng chung” (ví dụ: danh mục loại việc hộ tịch, loại đăng ký khai sinh).' },
            { t: 'Đề nghị cung cấp dữ liệu', d: 'Trường hợp cần dữ liệu chưa công bố, sử dụng chức năng “Yêu cầu cung cấp dữ liệu”.' },
        ],
        guide: { label: 'Hướng dẫn sử dụng của Cổng dữ liệu', href: 'https://data.moj.gov.vn/huong-dan-su-dung', external: true },
        link: { label: 'Truy cập Cổng dữ liệu', href: 'https://data.moj.gov.vn', external: true },
        source: `Trang chủ và trang hướng dẫn sử dụng data.moj.gov.vn, đối chiếu ngày ${CHECKED}`,
    },
    {
        key: 'tro-giup-phap-ly',
        audiences: ['nguoi-dan'],
        icon: 'HeartHandshake',
        title: 'Tìm tổ chức, người thực hiện trợ giúp pháp lý',
        where: 'Chuyên trang Trợ giúp pháp lý',
        intro: 'Người thuộc diện được trợ giúp pháp lý tra cứu tổ chức, người thực hiện trợ giúp pháp lý qua danh bạ điện tử để được hỗ trợ kịp thời.',
        prepare: [],
        steps: [
            { t: 'Truy cập chuyên trang Trợ giúp pháp lý', d: 'Mở chuyên trang Trợ giúp pháp lý trên Cổng Pháp luật quốc gia.' },
            { t: 'Tra cứu danh bạ', d: 'Sử dụng danh bạ điện tử để tìm tổ chức, người thực hiện trợ giúp pháp lý tại địa phương.' },
        ],
        link: { label: 'Mở chuyên trang', href: '/tro-giup-phap-ly' },
        source: 'Chuyên trang Trợ giúp pháp lý trên Cổng',
    },
    {
        key: 'ho-tro-phap-ly-dn',
        audiences: ['doanh-nghiep'],
        icon: 'Briefcase',
        title: 'Tiếp cận hỗ trợ pháp lý cho doanh nghiệp',
        where: 'Chuyên trang Hỗ trợ pháp lý cho doanh nghiệp',
        intro: 'Doanh nghiệp tiếp cận thông tin pháp luật, tài liệu, biểu mẫu và chính sách hỗ trợ pháp lý trên môi trường số.',
        prepare: [],
        steps: [
            { t: 'Theo dõi chính sách', d: 'Xem chuyên mục “Chính sách hỗ trợ doanh nghiệp số” trên chuyên trang này để cập nhật chính sách mới.' },
            { t: 'Khai thác chuyên trang', d: 'Mở chuyên trang Hỗ trợ pháp lý cho doanh nghiệp để tra cứu thông tin pháp luật, tài liệu, biểu mẫu.' },
        ],
        link: { label: 'Mở chuyên trang', href: '/ho-tro-phap-ly-doanh-nghiep' },
        source: 'Chuyên trang Hỗ trợ pháp lý cho doanh nghiệp trên Cổng',
    },
    {
        key: 'dong-gop-sang-kien',
        audiences: ['nguoi-dan', 'doanh-nghiep', 'co-quan'],
        icon: 'Lightbulb',
        title: 'Đóng góp sáng kiến về chuyển đổi số',
        where: 'Chuyên trang Chuyển đổi số',
        intro: 'Người dân, doanh nghiệp, cơ quan, tổ chức gửi sáng kiến, giải pháp góp phần thúc đẩy chuyển đổi số trong xây dựng và thi hành pháp luật.',
        prepare: ['Tài khoản VNeID để xác thực người gửi.'],
        steps: [
            { t: 'Mở khối Đóng góp sáng kiến', d: 'Trên trang chính của chuyên trang, chọn khối “Đóng góp sáng kiến trong công tác chuyển đổi số”.' },
            { t: 'Đăng nhập VNeID', d: 'Thông tin người gửi được lấy theo tài khoản định danh điện tử.' },
            { t: 'Hoàn thiện phiếu', d: 'Chọn lĩnh vực; nhập tên sáng kiến, nội dung sáng kiến, giải pháp đề xuất, thực trạng, vấn đề đặt ra, hiệu quả dự kiến; đính kèm tài liệu (nếu có), sau đó gửi.' },
        ],
        link: { label: 'Gửi sáng kiến', href: '#dong-gop-sang-kien', section: true },
        source: 'Giao diện chuyên trang Chuyển đổi số',
    },
];

// Lưu ý an toàn khi sử dụng dịch vụ số (khuyến nghị chung)
export const SAFETY_TIPS = [
    'Chỉ truy cập dịch vụ qua địa chỉ chính thức của cơ quan nhà nước (tên miền .gov.vn) hoặc từ liên kết trên Cổng Pháp luật quốc gia.',
    'Không cung cấp mật khẩu, mã xác thực (OTP) cho bất kỳ ai, kể cả người tự xưng là cán bộ cơ quan nhà nước.',
    'Kiểm tra kỹ thông tin trước khi gửi; lưu lại mã hồ sơ, mã theo dõi để tra cứu kết quả.',
    'Đăng xuất sau khi sử dụng trên máy tính, thiết bị dùng chung.',
];

/* ===================== Tài liệu, hướng dẫn ===================== */

export const RESOURCE_KINDS = [
    { key: 'boi-duong', label: 'Tài liệu bồi dưỡng', icon: 'GraduationCap', tone: ['#0f766e', '#2dd4bf'] },
    { key: 'huong-dan', label: 'Hướng dẫn kỹ thuật', icon: 'Wrench', tone: ['#1d4ed8', '#0ea5e9'] },
    { key: 'cam-nang', label: 'Cẩm nang, sổ tay', icon: 'BookOpen', tone: ['#c2410c', '#fbbf24'] },
    { key: 'hoc-truc-tuyen', label: 'Học trực tuyến', icon: 'MonitorPlay', tone: ['#4338ca', '#a78bfa'] },
];
export const RESOURCE_AUDIENCES = [
    { key: 'can-bo', label: 'Cán bộ, công chức' },
    { key: 'co-quan', label: 'Cơ quan, đơn vị' },
    { key: 'nguoi-dan', label: 'Người dân' },
    { key: 'doanh-nghiep', label: 'Doanh nghiệp' },
];

const DX = 'https://dx.moj.gov.vn/portal/tin-tuc/chi-tiet/';
export const RESOURCES = [
    {
        key: 'kien-truc-chinh-phu-so', kind: 'boi-duong', audiences: ['can-bo'], date: '03/04/2026', issuer: 'Bộ Tư pháp',
        title: 'Tài liệu lớp tập huấn Kiến trúc Chính phủ số Bộ Tư pháp',
        desc: 'Tài liệu tập huấn về Chính phủ số và Kiến trúc Chính phủ số của Bộ Tư pháp, phục vụ công chức, viên chức, người lao động làm công tác công nghệ thông tin.',
        url: `${DX}tai-lieu-lop-tap-huan-kien-truc-chinh-phu-so-bo-tu-phap-cho-cong-chuc-vien-chuc-nguoi-lao-ong-thuoc-cuc-cong-nghe-thong-tin-te8ewg9ef9.html`,
    },
    {
        key: 'ky-nang-so-ai', kind: 'boi-duong', audiences: ['can-bo'], date: '22/08/2025', issuer: 'Bộ Tư pháp',
        title: 'Tài liệu lớp bồi dưỡng kỹ năng số cho cán bộ, công chức, viên chức Bộ, ngành Tư pháp',
        desc: 'Chuyên đề kỹ năng ứng dụng trí tuệ nhân tạo trong công việc: nhận thức về AI, cách viết câu lệnh (prompt), tạo trợ lý AI và thực hành công cụ AI.',
        url: `${DX}tai-lieu-lop-boi-duong-ky-nang-so-cho-can-bo-cong-chuc-vien-chuc-cua-bo-nganh-tu-phap-te8ewf15a3.html`,
    },
    {
        key: 'an-toan-thong-tin-cds', kind: 'boi-duong', audiences: ['can-bo'], date: '14/08/2025', issuer: 'Bộ Tư pháp',
        title: 'Tài liệu lớp bồi dưỡng kiến thức về an toàn thông tin trong chuyển đổi số',
        desc: 'Nội dung bồi dưỡng về bảo vệ dữ liệu, quyền riêng tư trong kỷ nguyên trí tuệ nhân tạo, bảo vệ hệ thống thông tin và nhận diện rủi ro an toàn dữ liệu.',
        url: `${DX}tai-lieu-lop-boi-duong-kien-thuc-ve-an-toan-thong-tin-trong-chuyen-oi-so-te8ewe7205.html`,
    },
    {
        key: 'ket-noi-ho-tich', kind: 'huong-dan', audiences: ['co-quan'], date: '03/08/2025', issuer: 'Bộ Tư pháp',
        title: 'Hướng dẫn kỹ thuật kết nối hệ thống giải quyết thủ tục hành chính cấp tỉnh với hệ thống đăng ký, quản lý hộ tịch',
        desc: 'Hướng dẫn kỹ thuật kết nối hệ thống thông tin giải quyết thủ tục hành chính cấp tỉnh với Hệ thống thông tin đăng ký và quản lý hộ tịch thông qua nền tảng tích hợp, chia sẻ dữ liệu quốc gia.',
        url: `${DX}tai-lieu-huong-dan-ky-thuat-ket-noi-he-thong-thong-tin-giai-quyet-thu-tuc-hanh-chinh-cap-tinh-voi-he-thong-thong-tin-ang-ky-va-quan-ly-ho-tich-thong-qua-nen-tang-tich-hop-chia-se-du-lieu-quoc-gia-te8ewba60d.html`,
    },
    {
        key: 'moocs-chuyen-doi-so', kind: 'hoc-truc-tuyen', audiences: ['can-bo', 'nguoi-dan'], date: '06/02/2025', issuer: 'Bộ Tư pháp',
        title: 'Bồi dưỡng kiến thức về chuyển đổi số trực tuyến trên nền tảng MOOCs',
        desc: 'Giới thiệu nền tảng học trực tuyến mở đại trà nhằm phổ cập kỹ năng số cho cán bộ, công chức, viên chức và người dân.',
        url: `${DX}boi-duong-kien-thuc-ve-chuyen-oi-so-truc-tuyen-tren-nen-tang-moocs-te8ewd8260.html`,
    },
    {
        key: 'atttm-cap-bo-tinh', kind: 'huong-dan', audiences: ['co-quan'], date: '17/07/2024', issuer: 'Bộ Thông tin và Truyền thông',
        title: 'Hướng dẫn bảo đảm an toàn thông tin mạng cho các hệ thống thông tin thuộc phạm vi quản lý cấp bộ, tỉnh',
        desc: 'Hướng dẫn xác định hệ thống thông tin, áp dụng biện pháp bảo vệ theo mô hình bốn lớp và sử dụng các nền tảng hỗ trợ bảo đảm an toàn thông tin cấp quốc gia.',
        url: `${DX}ban-hanh-huong-dan-bao-am-an-toan-thong-tin-mang-cho-cac-he-thong-thong-tin-thuoc-pham-vi-quan-ly-cap-bo-tinh-te8ewc5ae7.html`,
    },
    {
        key: 'ransomware', kind: 'cam-nang', audiences: ['co-quan', 'doanh-nghiep'], date: '08/04/2024', issuer: 'Cục An toàn thông tin',
        title: 'Cẩm nang phòng, chống, giảm thiểu rủi ro từ tấn công ransomware',
        desc: 'Cẩm nang các biện pháp phòng ngừa, phát hiện và giảm thiểu thiệt hại do mã độc tống tiền (ransomware) gây ra đối với cơ quan, tổ chức, doanh nghiệp.',
        url: `${DX}cam-nang-phong-chong-giam-thieu-rui-ro-tu-tan-cong-ransomware-te8ewa1542.html`,
    },
    {
        key: 'so-tay-cap-do', kind: 'cam-nang', audiences: ['co-quan'], date: '05/04/2024', issuer: 'Cục An toàn thông tin',
        title: 'Sổ tay hướng dẫn tuân thủ quy định pháp luật và tăng cường bảo đảm an toàn hệ thống thông tin theo cấp độ',
        desc: 'Sổ tay hướng dẫn xác định chủ thể, xác định cấp độ, lập hồ sơ đề xuất cấp độ, thẩm định, phê duyệt và thực hiện chế độ báo cáo về an toàn hệ thống thông tin.',
        url: `${DX}huong-dan-tuan-thu-quy-inh-phap-luat-va-tang-cuong-bao-am-an-toan-he-thong-thong-tin-theo-cap-o-te8ew94a13.html`,
    },
];
export const RESOURCE_SOURCE_NOTE = `Tài liệu được lưu trữ tại trang thông tin của cơ quan đăng tải; chuyên trang giới thiệu tóm tắt và dẫn liên kết. Thông tin đối chiếu ngày ${CHECKED}.`;
