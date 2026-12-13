/* =====================================================================
   Cẩm nang chuyển đổi số
   - Cấu trúc (nhóm, tên mục, các câu hỏi, câu chuyện minh họa) theo Cẩm nang Chuyển đổi số
     của Bộ Thông tin và Truyền thông, đăng tải tại Trang Thông tin Chuyển đổi số – Bộ Tư pháp.
   - Phần tóm lược do chuyên trang biên soạn lại, không sao chép nguyên văn; toàn văn đọc tại nguồn.
   - Đối chiếu ngày 13/12/2026.
   ===================================================================== */

const CN = 'https://dx.moj.gov.vn/portal/cam-nang-cds/';
export const HANDBOOK_SOURCE = 'Cẩm nang Chuyển đổi số của Bộ Thông tin và Truyền thông, đăng tải tại Trang Thông tin Chuyển đổi số – Bộ Tư pháp';
export const HANDBOOK_CHECKED = '13/12/2026';

export const HANDBOOK_GROUPS = [
    { key: 'co-ban', label: 'Cẩm nang cơ bản', icon: 'BookOpen', tone: ['#c2410c', '#fbbf24'], desc: 'Khái niệm, sự cần thiết, chủ thể, thời điểm, nội dung, cách thức và chi phí của chuyển đổi số.' },
    { key: 'nguoi-dan', label: 'Cẩm nang cho người dân', icon: 'Users', tone: ['#1d4ed8', '#0ea5e9'], desc: 'Xã hội số, lợi ích của chuyển đổi số và những điều mỗi người dân cần chuẩn bị.' },
    { key: 'doanh-nghiep', label: 'Cẩm nang cho doanh nghiệp', icon: 'Briefcase', tone: ['#0f766e', '#2dd4bf'], desc: 'Thay đổi về tư duy kinh doanh, kênh phân phối, khách hàng và quản trị nội bộ.' },
    { key: 'co-quan', label: 'Cẩm nang cho cơ quan nhà nước', icon: 'Building2', tone: ['#4338ca', '#a78bfa'], desc: 'Chính phủ số, chuyển đổi số trong hoạt động của cơ quan nhà nước và từng ngành, lĩnh vực.' },
    { key: 'tong-ket', label: 'Tổng kết', icon: 'Flag', tone: ['#0b2a7a', '#3b82f6'], desc: 'Lời tổng kết và lời cảm ơn của cẩm nang.', minor: true },
];

export const HANDBOOK = [
    // ---------- Cẩm nang cơ bản
    {
        key: 'chuyen-doi-so-la-gi', group: 'co-ban', title: 'Chuyển đổi số là gì?', url: `${CN}chuyen-oi-so-la-gi-tdo44259d9.html`,
        summary: [
            'Chuyển đổi số là quá trình thay đổi tổng thể, toàn diện cách sống, cách làm việc và phương thức sản xuất của cá nhân, tổ chức dựa trên công nghệ số.',
            'Mục này phân biệt chuyển đổi số với tin học hóa, vốn chủ yếu số hóa các quy trình sẵn có; giới thiệu Cách mạng công nghiệp lần thứ tư và các công nghệ số chủ yếu như trí tuệ nhân tạo, Internet vạn vật, dữ liệu lớn, điện toán đám mây, chuỗi khối; đồng thời nêu những khó khăn, thách thức của chuyển đổi số.',
        ],
        questions: [
            'Tin học hóa là gì?', 'Quá trình thay đổi tổng thể và toàn diện là gì?', 'Sự khác nhau căn bản giữa chuyển đổi số và tin học hóa là gì?',
            'Sự khác nhau căn bản giữa chuyển đổi số với khoa học công nghệ và đổi mới sáng tạo là gì?', 'Công nghệ số là gì?', 'Cách mạng công nghiệp lần thứ tư là gì?',
            'Sự khác biệt căn bản của cuộc Cách mạng công nghiệp lần thứ tư là gì?', 'Trí tuệ nhân tạo là gì?', 'Internet vạn vật là gì?', 'Dữ liệu lớn là gì?',
            'Điện toán đám mây là gì?', 'Chuỗi khối là gì?', 'Khó khăn và thách thức lớn nhất của chuyển đổi số là gì?', 'Chuyển đổi số có gì không tốt?',
            'Tại sao nói chuyển đổi số là thay đổi kích thước bàn ăn?',
        ],
        stories: [],
    },
    {
        key: 'vi-sao-can', group: 'co-ban', title: 'Chuyển đổi số vì sao lại cần?', url: `${CN}chuyen-oi-so-vi-sao-lai-can-tdo4au5886.html`,
        summary: [
            'Mục này lý giải sự cần thiết của chuyển đổi số đối với quốc gia, doanh nghiệp và mỗi cá nhân; phân tích cơ hội của Việt Nam trong chuyển đổi số và nguy cơ tụt hậu nếu chậm chuyển đổi.',
        ],
        questions: [
            'Chuyển đổi số quốc gia là gì?', 'Vì sao Việt Nam cần chuyển đổi số?', 'Việt Nam có cơ hội chuyển đổi số không?', 'Vì sao chuyển đổi số là cơ hội lớn?',
            'Vì sao doanh nghiệp cần chuyển đổi số?', 'Vì sao cá nhân cần chuyển đổi số?', 'Tại sao nói chuyển đổi số hay là chết?',
        ],
        stories: ['Ví di động gắn với SIM điện thoại', 'Câu chuyện của Kodak', 'Tự tôi, ngày nào cũng học'],
    },
    {
        key: 'viec-cua-ai', group: 'co-ban', title: 'Chuyển đổi số là việc của ai?', url: `${CN}chuyen-oi-so-la-viec-cua-ai-tdo4bdb73d.html`,
        summary: [
            'Mục này làm rõ vai trò của người lãnh đạo, chuyên gia công nghệ số và người tham gia chuyển đổi số; khẳng định chuyển đổi số không phải việc riêng của doanh nghiệp công nghệ số mà là cuộc cách mạng toàn dân; giới thiệu các loại hình doanh nghiệp công nghệ số.',
        ],
        questions: [
            'Nhà lãnh đạo chuyển đổi số là ai?', 'Chuyên gia công nghệ số là ai?', 'Người tham gia chuyển đổi số là ai?',
            'Chuyển đổi số có phải là chuyện riêng của các doanh nghiệp công nghệ số?', 'Có những loại hình doanh nghiệp công nghệ số nào?', 'Tại sao nói chuyển đổi số là cuộc cách mạng toàn dân?',
        ],
        stories: [],
    },
    {
        key: 'khi-nao', group: 'co-ban', title: 'Chuyển đổi số khi nào?', url: `${CN}chuyen-oi-so-khi-nao-tdo4cw2bca.html`,
        summary: [
            'Mục này phân tích thời điểm thực hiện chuyển đổi số, khẳng định chuyển đổi số là xu thế tất yếu và khoảng cách giữa tổ chức chủ động chuyển đổi với tổ chức chậm chuyển đổi ngày càng lớn; minh họa bằng kinh nghiệm chuyển đổi của một số cơ quan báo chí quốc tế.',
        ],
        questions: ['Chuyển đổi số trước khi khủng khoảng?', 'Hay khủng hoảng rồi mới chuyển đổi?', 'Cách tốt nhất để dự đoán tương lai là gì?'],
        stories: [],
    },
    {
        key: 'nhung-gi', group: 'co-ban', title: 'Chuyển đổi số những gì?', url: `${CN}chuyen-oi-so-nhung-gi-tdo4d7d0fe.html`,
        summary: [
            'Mục này định hướng thứ tự ưu tiên nội dung chuyển đổi số: trước hết là các nội dung bắt buộc, ít rủi ro; tiếp đến là nội dung mang lại giá trị cao; sau đó là phát triển dịch vụ mới. Thử nghiệm quy mô nhỏ cần gắn với chiến lược rõ ràng; ứng dụng công nghệ số không chỉ nhằm cắt giảm chi phí.',
        ],
        questions: ['Trước tiên, tiến hành các thử nghiệm quy mô nhỏ có được không?', 'Trước tiên, ứng dụng công nghệ số để giảm chi phí có được không?', 'Làm nhanh, làm nhiều là tốt?'],
        stories: [],
    },
    {
        key: 'nhu-the-nao', group: 'co-ban', title: 'Chuyển đổi số như thế nào?', url: `${CN}chuyen-oi-so-nhu-the-nao-tdo4dh5e5b.html`,
        summary: [
            'Mục này đề xuất lộ trình chung gồm ba bước: nâng cao nhận thức; xây dựng chiến lược, kế hoạch hành động; phát triển công nghệ và năng lực. Chiến lược chuyển đổi số nên có thời hạn từ 3 đến 5 năm, do người đứng đầu trực tiếp chỉ đạo; ưu tiên sử dụng nền tảng số dùng chung thay cho xây dựng các hệ thống riêng lẻ.',
        ],
        questions: [
            'Có một lộ trình chung để tham khảo hay không?', 'Xây dựng chiến lược chuyển đổi số như thế nào?', 'Thuê tư vấn chuyển đổi số như thế nào?', 'Nền tảng số là gì?',
            'Sử dụng nền tảng để chuyển đổi số như thế nào?', 'Hiểu về Make in Viet Nam như thế nào?', 'Hình thành văn hóa trong kỷ nguyên số như thế nào?',
            'Làm thế nào để địa phương khởi động chuyển đổi số một cách dễ dàng?',
        ],
        stories: [],
    },
    {
        key: 'ton-bao-nhieu-tien', group: 'co-ban', title: 'Chuyển đổi số tốn bao nhiêu tiền?', url: `${CN}chuyen-oi-so-ton-bao-nhieu-tien-tdo4dv33df.html`,
        summary: [
            'Mục này xác định chi cho chuyển đổi số là khoản đầu tư, cần được đánh giá theo giá trị tạo ra.',
            'Đối với cơ quan nhà nước cấp bộ, cấp tỉnh, cẩm nang gợi ý mức chi cho chuyển đổi số khoảng 1% tổng chi ngân sách hằng năm, trong đó ít nhất 10% dành cho bảo đảm an toàn, an ninh mạng.',
        ],
        questions: ['Chuyển đổi số giúp tạo ra thêm bao nhiêu doanh thu?', 'Chi cho chuyển đổi số thế nào cho phù hợp?', 'Có cách nào để biết chi cho chuyển đổi số có hiệu quả hay không?'],
        stories: ['Bảo trì tiên đoán trong ngành Điện lực', 'Chăm sóc khách hàng', 'Du lịch và lưu trú'],
    },
    // ---------- Cẩm nang cho người dân
    {
        key: 'xa-hoi-so', group: 'nguoi-dan', title: 'Chuyển đổi số trong xã hội là gì?', url: `${CN}chuyen-oi-so-trong-xa-hoi-la-gi-tdo4ev4313.html`,
        summary: [
            'Mục này giải thích xã hội số theo nghĩa rộng và nghĩa hẹp, gắn với công dân số và văn hóa số; nêu các giai đoạn phát triển hướng tới chuyển đổi số lấy người dân làm trung tâm; làm rõ các khái niệm danh tính số, hạ tầng số.',
        ],
        questions: ['Thế nào là chuyển đổi số lấy người dân là trung tâm?', 'Công dân số là ai?', 'Văn hóa số là gì?', 'Danh tính số là gì?', 'Hạ tầng số là gì?'],
        stories: ['Tham quan bảo tàng bằng công nghệ số'],
    },
    {
        key: 'loi-ich-nguoi-dan', group: 'nguoi-dan', title: 'Chuyển đổi số đem lại lợi ích gì cho người dân?', url: `${CN}chuyen-oi-so-em-lai-loi-ich-gi-cho-nguoi-dan-tdo4f4b46f.html`,
        summary: [
            'Mục này nêu lợi ích của chính phủ số, kinh tế số và xã hội số đối với người dân: tiếp cận dịch vụ, đào tạo và tri thức bình đẳng hơn, góp phần thu hẹp khoảng cách số; minh họa bằng các ví dụ về dịch vụ hành chính, thương mại điện tử, y tế, giáo dục trực tuyến và bảo đảm an ninh, trật tự.',
        ],
        questions: ['Chính phủ số đem lại lợi ích gì cho người dân?', 'Kinh tế số đem lại lợi ích gì cho người dân?', 'Xã hội số đem lại lợi ích gì cho người dân?'],
        stories: ['An ninh và trật tự an toàn xã hội', 'Người dân lên sàn giao dịch', 'Y tế và giáo dục'],
    },
    {
        key: 'thay-doi-moi-thu', group: 'nguoi-dan', title: 'Chuyển đổi số đã thay đổi mọi thứ như thế nào?', url: `${CN}chuyen-oi-so-a-thay-oi-moi-thu-nhu-the-nao-tdo4fk9ae9.html`,
        summary: [
            'Mục này mô tả việc con người đồng thời sống trong thế giới thực và thế giới số, qua đó làm thay đổi lối sống, giao tiếp xã hội, y tế, giáo dục và việc làm; phân tích tác động của chuyển đổi số đối với việc làm và vai trò của đào tạo lại.',
        ],
        questions: [
            'Lối sống đã thay đổi như thế nào?', 'Giao tiếp xã hội đã thay đổi như thế nào?', 'Y tế đã thay đổi như thế nào?', 'Giáo dục đã thay đổi như thế nào?',
            'Việc làm đã thay đổi như thế nào?', 'Chuyển đổi số có gây ra thất nghiệp không?',
        ],
        stories: ['Cắt tóc công nghệ', 'Phần mềm quản lý dữ liệu lấy mẫu xét nghiệm'],
    },
    {
        key: 'an-toan-moi-truong-so', group: 'nguoi-dan', title: 'Làm sao để an toàn trong môi trường số?', url: `${CN}lam-sao-e-an-toan-trong-moi-truong-so-tdo4fueadb.html`,
        summary: [], questions: [], stories: [],
        pending: 'Tại thời điểm đối chiếu, trang nguồn của mục này hiển thị trùng nội dung mục “Chuyển đổi số đã thay đổi mọi thứ như thế nào?”. Nội dung tóm lược sẽ được bổ sung khi nguồn cập nhật.',
    },
    {
        key: 'nguoi-dan-chuan-bi', group: 'nguoi-dan', title: 'Mỗi người dân cần chuẩn bị cho mình những gì?', url: `${CN}moi-nguoi-dan-can-chuan-bi-cho-minh-nhung-gi-tdo4g39535.html`,
        summary: [
            'Mục này khuyến khích mỗi người dân chủ động tự học thường xuyên, đối chiếu thông tin với nguồn tin cậy và chia sẻ kiến thức, kỹ năng số cho người xung quanh, trong đó người trẻ hỗ trợ người cao tuổi; qua đó góp phần xây dựng môi trường số an toàn.',
        ],
        questions: [], stories: [],
    },
    // ---------- Cẩm nang cho doanh nghiệp
    {
        key: 'doanh-nghiep-la-gi', group: 'doanh-nghiep', title: 'Chuyển đổi số doanh nghiệp là gì?', url: `${CN}chuyen-oi-so-doanh-nghiep-la-gi-tdo4gpf234.html`,
        summary: [
            'Mục này phân tích tác động của chuyển đổi số đối với doanh nghiệp, coi chuyển đổi số là việc suy nghĩ lại về định hướng kinh doanh, chuỗi giá trị, cách kết nối khách hàng và cơ cấu tổ chức; phân biệt việc triển khai hệ thống quản trị nguồn lực doanh nghiệp (ERP) với chuyển đổi số; định hướng chuyển đổi số cho doanh nghiệp nhỏ và vừa và giới thiệu khái niệm kinh tế số.',
        ],
        questions: ['Sáng tạo phá hủy là gì?', 'Triển khai ERP đã phải là chuyển đổi số chưa?', 'Doanh nghiệp nhỏ và vừa chuyển đổi số theo hướng nào?', 'Kinh tế số là gì?'],
        stories: ['Chuyển đổi số doanh nghiệp nhỏ và vừa', 'Nền tảng quản trị doanh nghiệp tổng thể', 'Ứng dụng gọi xe thuần Việt'],
    },
    {
        key: 'tu-duy-kinh-doanh', group: 'doanh-nghiep', title: 'Tư duy kinh doanh đã thay đổi như thế nào?', url: `${CN}tu-duy-kinh-doanh-a-thay-oi-nhu-the-nao-tdo4gy1e71.html`,
        summary: [
            'Mục này chỉ ra ranh giới giữa các ngành kinh doanh đang bị xóa mờ nhờ công nghệ số và dữ liệu; khẳng định hoạt động kinh doanh cần lấy khách hàng làm trung tâm, giá rẻ không còn là lợi thế cạnh tranh và mô hình kinh doanh phải thay đổi theo hành vi của khách hàng.',
        ],
        questions: [
            'Ranh giới kinh doanh đã bị xóa mờ như thế nào?', 'Kinh doanh xoay quanh khách hàng nghĩa là như thế nào?', 'Tại sao giá rẻ không còn là lợi thế cạnh tranh?',
            'Mô hình kinh doanh là gì và tại sao phải thay đổi?',
        ],
        stories: ['Kinh doanh xoay quanh khách hàng', 'Sô-cô-la Marou và trải nghiệm về một thứ quà tặng mới', 'Tối ưu hóa công tác kho vận', 'Bán trải nghiệm thay vì bán sản phẩm', 'Chuyển đổi số doanh nghiệp truyền thống'],
    },
    {
        key: 'kenh-phan-phoi', group: 'doanh-nghiep', title: 'Kênh phân phối đã thay đổi như thế nào?', url: `${CN}kenh-phan-phoi-a-thay-oi-nhu-the-nao-tdo4h4df97.html`,
        summary: [
            'Mục này hướng dẫn doanh nghiệp sử dụng kênh trực tuyến để bổ sung sản phẩm khác biệt, khách hàng mới và cách mua hàng mới; vận hành kênh trực tuyến và kênh truyền thống theo hướng bổ trợ, hài hòa.',
        ],
        questions: [
            'Sử dụng kênh trực tuyến bổ sung sản phẩm khác biệt như thế nào?', 'Sử dụng kênh trực tuyến bổ sung khách hàng mới như thế nào?',
            'Sử dụng kênh trực tuyến bổ sung cách mua hàng mới như thế nào?', 'Hài hòa các kênh phân phối như thế nào?',
        ],
        stories: ['Chính sách đa kênh'],
    },
    {
        key: 'khach-hang', group: 'doanh-nghiep', title: 'Khách hàng đã thay đổi như thế nào?', url: `${CN}kenh-phan-phoi-a-thay-oi-nhu-the-nao-tdo4hq27e1.html`,
        summary: [
            'Mục này phân tích các thời điểm quan trọng trong hành trình của khách hàng – tìm kiếm, mua hàng, sử dụng, giới thiệu và đánh giá – cùng tác động của công nghệ số tới từng thời điểm; khuyến nghị doanh nghiệp tiếp thị theo nhu cầu riêng của từng khách hàng dựa trên dữ liệu số.',
        ],
        questions: ['Làm thế nào để giành được khách hàng?', 'Làm sao để tiếp thị mang lại giá trị?'],
        stories: [],
    },
    {
        key: 'quan-tri-noi-bo', group: 'doanh-nghiep', title: 'Quản trị nội bộ đã thay đổi như thế nào?', url: `${CN}quan-tri-noi-bo-a-thay-oi-nhu-the-nao-tdo4ijb62c.html`,
        summary: [
            'Mục này đề cập vai trò của người lãnh đạo trong việc vạch ra tầm nhìn mới và vượt qua giai đoạn chuyển đổi; xác định thời gian chuyển đổi phù hợp với khách hàng, đối thủ và năng lực nội bộ; khuyến nghị chuyển đổi số trên phạm vi toàn tổ chức và coi dữ liệu là tài sản quan trọng nhất.',
        ],
        questions: [
            'Vạch ra tầm nhìn mới và lựa chọn hướng đi cho tương lai như thế nào?', 'Vượt qua các chấn động của sự chuyển đổi như thế nào?', 'Giai đoạn chuyển đổi sẽ kéo dài bao lâu?',
            'Tổ chức bộ máy như thế nào?', 'Tư duy lại về dữ liệu như thế nào?',
        ],
        stories: ['Tầm nhìn thay đổi tương lai', 'Cách thứ hai là “đốt cháy con thuyền” để không còn đường lui', 'Dùng xuồng cao tốc để chuyển hướng con tàu lớn'],
    },
    // ---------- Cẩm nang cho cơ quan nhà nước
    {
        key: 'co-quan-nha-nuoc-la-gi', group: 'co-quan', title: 'Chuyển đổi số cơ quan nhà nước là gì?', url: `${CN}chuyen-oi-so-co-quan-nha-nuoc-la-gi-tdo4j5c6c1.html`,
        summary: [
            'Mục này làm rõ các khái niệm chính phủ điện tử, chính phủ số, chính quyền số và mối quan hệ với đô thị thông minh; phân tích lý do phát triển chính phủ số; nêu các thách thức lớn (cam kết của người đứng đầu, kỹ năng số của người dân, môi trường pháp lý) và các rủi ro về chủ quyền dữ liệu, an toàn, an ninh mạng, bảo vệ dữ liệu cá nhân.',
        ],
        questions: [
            'Chính phủ điện tử là gì?', 'Chính phủ số là gì?', 'Điểm khác nhau giữa chính phủ điện tử và chính phủ số là gì?', 'Chính quyền số là gì?',
            'Mối quan hệ giữa đô thị thông minh và chính quyền số?', 'Tại sao phải phát triển chính phủ số?', 'Tại sao cần phân biệt khái niệm chính phủ điện tử và chính phủ số?',
            'Quốc gia nào thành công trong phát triển chính phủ số?', 'Thách thức lớn nhất trong phát triển chính phủ số là gì?', 'Rủi ro gặp phải khi phát triển chính phủ số là gì?',
            'Chính phủ số phục vụ những ai?',
        ],
        stories: ['Chính phủ số và chính quyền số', 'Tỉnh Bến Tre'],
    },
    {
        key: 'hoat-dong-co-quan', group: 'co-quan', title: 'Chuyển đổi số trong hoạt động của cơ quan nhà nước như thế nào?', url: `${CN}chuyen-oi-so-trong-hoat-ong-cua-co-quan-nha-nuoc-nhu-the-nao-tdo4jf793d.html`,
        summary: [
            'Mục này hướng dẫn cơ quan nhà nước xây dựng kiến trúc, triển khai hạ tầng điện toán đám mây dùng chung, sử dụng nền tảng thay cho các hệ thống thông tin riêng lẻ, chia sẻ dữ liệu qua nền tảng tích hợp, cung cấp dịch vụ công trực tuyến; thiết lập tổ chức bộ máy và quản lý rủi ro khi phát triển chính phủ số.',
        ],
        questions: [
            'Kiến trúc là gì, khung kiến trúc là gì?', 'Triển khai hạ tầng như thế nào?', 'Sử dụng các nền tảng như thế nào?', 'Chia sẻ dữ liệu như thế nào?',
            'Cung cấp dịch vụ như thế nào?', 'Thiết lập tổ chức, bộ máy phát triển chính phủ số như thế nào?', 'Làm thế nào để quản lý rủi ro khi phát triển chính phủ số?',
            'Tại sao phải làm nhanh?', 'Giải pháp đột phá là gì?',
        ],
        stories: [],
    },
    {
        key: 'nganh-linh-vuc', group: 'co-quan', title: 'Chuyển đổi số trong từng ngành, lĩnh vực như thế nào?', url: `${CN}chuyen-oi-so-trong-tung-nganh-linh-vuc-nhu-the-nao-tdo4jq30ab.html`,
        summary: [
            'Mục này định hướng chuyển đổi số trong các ngành, lĩnh vực ưu tiên: y tế, giáo dục, tài chính – ngân hàng, nông nghiệp, giao thông vận tải và kho vận, năng lượng, tài nguyên và môi trường, sản xuất công nghiệp; khuyến khích kết nối liên ngành để tạo trải nghiệm dịch vụ mới.',
        ],
        questions: [
            'Chuyển đổi số trong lĩnh vực y tế như thế nào?', 'Chuyển đổi số trong lĩnh vực giáo dục như thế nào?', 'Chuyển đổi số trong lĩnh vực tài chính - ngân hàng như thế nào?',
            'Chuyển đổi số trong lĩnh vực nông nghiệp như thế nào?', 'Chuyển đổi số trong lĩnh vực giao thông vận tải và kho vận như thế nào?', 'Chuyển đổi số trong lĩnh vực năng lượng như thế nào?',
            'Chuyển đổi số trong lĩnh vực tài nguyên và môi trường như thế nào?', 'Chuyển đổi số trong lĩnh vực sản xuất công nghiệp như thế nào?',
        ],
        stories: [],
    },
    {
        key: 'ky-nang-so', group: 'co-quan', title: 'Đào tạo kỹ năng số như thế nào?', url: `${CN}ao-tao-ky-nang-so-nhu-the-nao-tdo4jw4c6d.html`,
        summary: [
            'Mục này nêu yêu cầu đào tạo kỹ năng số cho lãnh đạo, công chức và người dân phù hợp với vai trò của từng đối tượng; các nguồn nhân lực phát triển chính phủ số; giới thiệu trợ lý ảo phục vụ công chức và nền tảng làm việc, cộng tác trên môi trường số thế hệ mới.',
        ],
        questions: [
            'Tại sao cần đào tạo kỹ năng số?', 'Tìm kiếm nhân lực phát triển chính phủ số ở đâu?', 'Trợ lý ảo phục vụ công chức là gì?',
            'Nền tảng làm việc, cộng tác trên môi trường số thế hệ mới là gì?',
        ],
        stories: ['Nhu cầu trợ lý ảo'],
    },
    {
        key: 'sau-chinh-phu-so', group: 'co-quan', title: 'Sau chính phủ số là gì?', url: `${CN}sau-chinh-phu-so-la-gi-tdo4kdfd6d.html`,
        summary: [
            'Mục này mô tả ba cấp độ phát triển của chính phủ: chính phủ điện tử, chính phủ số và chính phủ thông minh; các cấp độ này không nhất thiết diễn ra tuần tự.',
        ],
        questions: [], stories: [],
    },
    // ---------- Tổng kết
    {
        key: 'loi-tong-ket', group: 'tong-ket', title: 'Lời tổng kết', url: `${CN}loi-tong-ket-tdo4kqb3ab.html`,
        summary: [
            'Phần tổng kết nhấn mạnh chuyển đổi số trước hết là sự thay đổi về tư duy; nêu căn cứ chính sách là Nghị quyết số 52-NQ/TW ngày 27/9/2019 của Bộ Chính trị và Quyết định số 749/QĐ-TTg ngày 03/6/2020 của Thủ tướng Chính phủ; xác định cẩm nang là tài liệu mở, được tiếp tục cập nhật.',
        ],
        questions: [], stories: [],
    },
    {
        key: 'loi-cam-on', group: 'tong-ket', title: 'Lời cảm ơn', url: `${CN}loi-cam-on-tdo4kxb907.html`,
        summary: [
            'Lời cảm ơn của Bộ Thông tin và Truyền thông gửi tới các cơ quan, tổ chức, hiệp hội, doanh nghiệp và chuyên gia đã đóng góp ý kiến xây dựng cẩm nang.',
        ],
        questions: [], stories: [],
    },
];

/* ===================== Tài liệu, hướng dẫn ===================== */

const CHECKED = '12/12/2026';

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
