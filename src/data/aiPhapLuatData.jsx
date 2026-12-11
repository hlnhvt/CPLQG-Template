// Dữ liệu chuyên mục "AI pháp luật" – mô phỏng theo https://uat.phapluat.gov.vn/ai-phap-luat
const CDN = 'https://s3-han02.fptcloud.com/cplqg-vn';

const linkCls = 'text-blue-600 font-semibold no-underline hover:underline';

export const AI_PRODUCTS = [
    {
        slug: 'ai-luat-luat-vietnam-vn',
        // Card ở trang tổng quan
        cardName: 'AI luật - LuatVietnam.vn',
        cardLogo: `${CDN}/4b116d4b-6964-4ea4-963f-59618b8abdef.jpg`,
        cardLogoAlt: 'Logo AI luật - LuatVietnam.vn',
        cardTheme: 'red',
        // Trang chi tiết
        pageTitle: 'AI Luật - LuatVietnam.vn',
        breadcrumb: 'AI Luật - LuatVietnam.vn',
        title: 'AI pháp luật – LuatVietnam.vn',
        logo: `${CDN}/4b116d4b-6964-4ea4-963f-59618b8abdef.jpg`,
        logoAlt: 'Logo LuatVietnam',
        logoClassName: '',
        accessUrl: 'https://aiphapluat.luatvietnam.vn/',
        blocks: [
            { type: 'heading', text: '1. TỔNG QUAN SẢN PHẨM', first: true },
            { type: 'p', content: <>Tên sản phẩm: <strong>AI pháp luật – LuatVietnam.vn</strong></> },
            {
                type: 'p',
                content: 'AI pháp luật LuatVietnam.vn là nền tảng trí tuệ nhân tạo do Công ty Cổ phần Truyền thông Luật Việt Nam (“LuatVietnam”) nghiên cứu, phát triển và vận hành, nhằm hỗ trợ cán bộ, công chức, người dân và doanh nghiệp tra cứu, khai thác, phân tích và áp dụng pháp luật một cách nhanh chóng, chính xác và thuận tiện.',
            },
            { type: 'p', tight: true, content: <strong>Các tính năng chính:</strong> },
            {
                type: 'numbered',
                items: [
                    {
                        label: 'AI hỏi đáp pháp luật:',
                        text: 'Hỗ trợ người dùng đặt câu hỏi bằng ngôn ngữ tự nhiên và nhận được câu trả lời dựa trên các quy định pháp luật hiện hành, kèm theo căn cứ pháp lý và dẫn chiếu đến điều, khoản, điểm của văn bản liên quan.',
                        extra: 'AI pháp luật hiện đang hỗ trợ giải đáp trên 38 lĩnh vực pháp luật, bao quát hầu hết các lĩnh vực của đời sống kinh tế - xã hội. Một số lĩnh vực tiêu biểu: Thuế; Lao động; Bảo hiểm xã hội - Bảo hiểm y tế; Đầu tư; Thương mại; Doanh nghiệp; Kế toán - Kiểm toán; Sở hữu trí tuệ; Đất đai - Nhà ở; Dân sự; Hình sự; Hôn nhân và Gia đình;…',
                    },
                    {
                        label: 'AI rà soát văn bản:',
                        text: 'Hỗ trợ kiểm tra, đối chiếu và phân tích văn bản với hệ thống pháp luật hiện hành nhằm phát hiện các nội dung có dấu hiệu mâu thuẫn, chồng chéo, chưa thống nhất hoặc không còn phù hợp; đồng thời cung cấp các cảnh báo và khuyến nghị phục vụ công tác rà soát, hoàn thiện văn bản.',
                    },
                ],
            },
            {
                type: 'stat',
                content: (
                    <>
                        AI pháp luật đã thu hút hơn <strong style={{ color: '#ea492a' }}>100.000</strong> người sử dụng, với hơn{' '}
                        <strong style={{ color: '#ea492a' }}>85%</strong> phản hồi tích cực.
                    </>
                ),
            },
            { type: 'heading', text: '2. ĐẶC ĐIỂM NỔI BẬT CỦA AI PHÁP LUẬT' },
            {
                type: 'bullets',
                items: [
                    { label: 'Nguồn dữ liệu chính thống:', text: 'Được huấn luyện từ hệ thống văn bản quy phạm pháp luật trên LuatVietnam.vn, không sử dụng tài liệu mật, không sử dụng tri thức từ internet.' },
                    { label: 'Dữ liệu ĐÚNG - ĐỦ - SẠCH - SỐNG:', text: 'Dữ liệu pháp luật được chuẩn hoá, cập nhật liên tục, bảo đảm tính chính xác và kịp thời.' },
                    { label: 'Kết quả có căn cứ pháp lý rõ ràng:', text: 'Nội dung trả lời có dẫn chiếu đến điều, khoản cụ thể của văn bản gốc, thuận tiện xác thực và đối chiếu.' },
                    { label: 'Cảnh báo hiệu lực văn bản:', text: 'Nhận diện và cảnh báo khi văn bản được trích dẫn đã hết hiệu lực, đã được sửa đổi, bổ sung, đính chính.' },
                    { label: 'Trả lời như chuyên gia pháp lý:', text: 'Nội dung được trình bày logic, có cấu trúc tương tự như cách phân tích của chuyên gia pháp lý.' },
                    { label: 'Tương tác và phân tích thông minh:', text: 'Hiểu ngôn ngữ phổ biến, hỗ trợ phân tích tình huống pháp lý và các nội dung có tính toán.' },
                    { label: 'Hỗ trợ đa ngôn ngữ:', text: 'Giúp tiếp cận và tìm hiểu các quy định pháp luật Việt Nam bằng nhiều ngôn ngữ khác nhau.' },
                ],
            },
            { type: 'heading', text: '3. ĐƯỜNG DẪN TRUY CẬP VÀ QR HƯỚNG DẪN' },
            {
                type: 'access',
                linkLabel: 'aiphapluat.luatvietnam.vn',
                linkUrl: 'https://aiphapluat.luatvietnam.vn/',
                registerLabel: 'Đăng ký sử dụng',
                contactName: 'Bà Nguyễn Thị Hiến - Trưởng phòng Dịch vụ khách hàng',
                phone: '0938 36 1919',
                email: 'cskh@luatvietnam.vn',
                qr: `${CDN}/f9427495-f3d4-46d1-97b1-a1b2c1a934db.png`,
                qrAlt: 'QR Hướng dẫn sử dụng AI pháp luật LuatVietnam',
            },
        ],
    },
    {
        slug: 'gioi-thieu-ai-lexcentra',
        cardName: 'AI LEXcentra',
        cardLogo: `${CDN}/4c691a58-ba8d-4e87-a949-252a37a8ab13.svg`,
        cardLogoAlt: 'Logo LEXcentra',
        cardTheme: 'blue',
        pageTitle: 'AI LEXcentra',
        breadcrumb: 'AI LEXcentra',
        title: 'Trợ lý pháp chế AI LEXcentra',
        logo: `${CDN}/e0968b44-39df-4f46-a4cd-0d9d170ea672.png`,
        logoAlt: '',
        // UAT đang áp dụng brightness-0 cho logo này (hiển thị thành khối đen). Xoá class để hiện logo gốc.
        logoClassName: 'brightness-0',
        accessUrl: 'https://phapluat.lexcentra.ai/',
        blocks: [
            { type: 'heading', text: '1. TỔNG QUAN SẢN PHẨM', first: true },
            { type: 'p', content: <>Tên sản phẩm: <strong>Trợ lý pháp chế AI LEXcentra</strong></> },
            { type: 'p', content: <>Đơn vị phát triển: <strong>Công ty cổ phần LEXengine</strong> – Tiên phong ứng dụng AI vào công việc pháp chế, tuân thủ tại Việt Nam</> },
            {
                type: 'p',
                content: (
                    <>
                        LEXengine là công ty công nghệ pháp lý (LegalTech) tiên phong tại Việt Nam, chuyên phát triển các giải pháp trí tuệ nhân tạo (AI) dành riêng cho lĩnh vực chuyển đổi số, giải pháp AI cho luật sư, pháp chế và tuân thủ cho doanh nghiệp. Với sứ mệnh nâng cao hiệu quả nghiên cứu, tư vấn, quản trị tuân thủ và áp dụng pháp luật, LEXengine xây dựng nền tảng AI pháp lý LEXcentra tại{' '}
                        <a href="https://lexcentra.ai/" target="_blank" rel="noopener noreferrer" className={linkCls}>lexcentra.ai</a>{' '}
                        để hỗ trợ cơ quan nhà nước, doanh nghiệp và giới hành nghề luật làm việc nhanh hơn, chính xác hơn và hiệu quả hơn.
                    </>
                ),
            },
            {
                type: 'p',
                content: 'LEXcentra được phát triển trên cơ sở dữ liệu pháp lý chuyên sâu của Việt Nam, tích hợp hàng triệu văn bản quy phạm pháp luật, bản án, án lệ và nhiều nguồn dữ liệu chuyên ngành. Nền tảng hỗ trợ tra cứu pháp luật, phân tích và rà soát tuân thủ, soạn thảo hợp đồng, văn bản pháp lý, đánh giá rủi ro và hỗ trợ xử lý các tình huống pháp lý phức tạp.',
            },
            {
                type: 'p',
                content: (
                    <>
                        LEXengine đã được Bộ Tư pháp lựa chọn tích hợp trên Cổng Pháp luật quốc gia tại{' '}
                        <a href="https://phapluat.gov.vn/" target="_blank" rel="noopener noreferrer" className={linkCls}>phapluat.gov.vn</a>
                        , đồng thời tham gia chương trình tổng rà soát hệ thống văn bản quy phạm pháp luật trên phạm vi toàn quốc.
                    </>
                ),
            },
            { type: 'p', content: 'Hiện nay, LEXcentra đang được nhiều cơ quan nhà nước, tổ chức, tập đoàn lớn, hãng luật và các cơ sở đào tạo luật tin tưởng lựa chọn.' },
            { type: 'p', content: 'Được sáng lập bởi đội ngũ kết hợp giữa các luật sư giàu kinh nghiệm và chuyên gia công nghệ AI, LEXengine đang từng bước xây dựng hệ sinh thái tri thức pháp lý số, góp phần hiện đại hóa ngành luật và nâng cao khả năng tiếp cận pháp luật cho cộng đồng.' },
            { type: 'p', tight: true, content: 'Các tính năng chính:' },
            {
                type: 'simpleBullets',
                items: [
                    'Soạn thảo văn bản pháp luật & văn bản hành chính',
                    'Rà soát tính hợp hiến, hợp pháp & tính thống nhất của dự thảo văn bản',
                    'Hỗ trợ đánh giá tác động chính sách',
                    'Theo dõi & rà soát văn bản pháp luật hiện hành',
                    'Hỗ trợ xử lý sự vụ, khiếu nại, tố cáo & tranh chấp hành chính theo tình huống',
                    'Dịch thuật văn bản pháp lý phục vụ hợp tác quốc tế',
                ],
            },
            { type: 'heading', text: '2. ĐƯỜNG DẪN TRUY CẬP VÀ QR HƯỚNG DẪN' },
            {
                type: 'access',
                linkLabel: 'https://lexcentra.ai/',
                linkUrl: 'https://lexcentra.ai/',
                registerLabel: 'Đăng ký sử dụng cho đợt tổng rà soát VBQPPL',
                contactName: 'Ông/Bà: Phương Uyên',
                phone: '028 7105 4934',
                email: 'support@lexengine.vn',
                qr: `${CDN}/eb15c3a6-a2fd-4af5-9219-6b3bc271a950.jpg`,
                qrAlt: 'QR Hướng dẫn sử dụng Lexcentra',
            },
        ],
    },
];

export const getAIProduct = (slug) => AI_PRODUCTS.find((p) => p.slug === slug);
