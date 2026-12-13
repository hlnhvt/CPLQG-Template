/* =====================================================================
   Cẩm nang chuyển đổi số
   - Hệ thống nhóm, mục và câu hỏi: theo Cẩm nang Chuyển đổi số (Bộ Thông tin và Truyền thông).
   - Phần giới thiệu mục và nội dung trả lời: do chuyên trang tự biên soạn, không sao chép nguyên văn.
   ===================================================================== */

export const HANDBOOK_GROUPS = [
    { key: 'co-ban', label: 'Cẩm nang cơ bản', short: 'Cơ bản', icon: 'BookOpen', tone: ['#c2410c', '#fbbf24'], desc: 'Khái niệm, sự cần thiết, chủ thể, thời điểm, nội dung, cách thức và chi phí của chuyển đổi số.' },
    { key: 'nguoi-dan', label: 'Cẩm nang cho người dân', short: 'Người dân', icon: 'Users', tone: ['#1d4ed8', '#0ea5e9'], desc: 'Xã hội số, lợi ích của chuyển đổi số và những điều mỗi người dân cần chuẩn bị.' },
    { key: 'doanh-nghiep', label: 'Cẩm nang cho doanh nghiệp', short: 'Doanh nghiệp', icon: 'Briefcase', tone: ['#0f766e', '#2dd4bf'], desc: 'Thay đổi về tư duy kinh doanh, kênh phân phối, khách hàng và quản trị nội bộ.' },
    { key: 'co-quan', label: 'Cẩm nang cho cơ quan nhà nước', short: 'Cơ quan nhà nước', icon: 'Building2', tone: ['#4338ca', '#a78bfa'], desc: 'Chính phủ số, chuyển đổi số trong hoạt động của cơ quan nhà nước và từng ngành, lĩnh vực.' },
    { key: 'tong-ket', label: 'Tổng kết', short: 'Tổng kết', icon: 'Flag', tone: ['#0b2a7a', '#3b82f6'], desc: 'Những điểm cốt lõi của chuyển đổi số.', minor: true },
];

// Mỗi mục: intro (giới thiệu), qa ([câu hỏi, trả lời]) hoặc body (nội dung dạng đoạn văn khi mục không có câu hỏi)
export const HANDBOOK = [
    // ======================= CẨM NANG CƠ BẢN =======================
    {
        key: 'chuyen-doi-so-la-gi', group: 'co-ban', title: 'Chuyển đổi số là gì?',
        intro: 'Mục này làm rõ khái niệm chuyển đổi số, phân biệt chuyển đổi số với tin học hóa và giới thiệu các công nghệ số chủ yếu tạo nên cuộc Cách mạng công nghiệp lần thứ tư.',
        qa: [
            ['Tin học hóa là gì?', 'Tin học hóa là việc ứng dụng máy tính, phần mềm và mạng để hỗ trợ thực hiện các công việc, quy trình đang có. Tin học hóa giúp công việc nhanh hơn, chính xác hơn nhưng về cơ bản không làm thay đổi cách thức tổ chức, phương thức hoạt động của cơ quan, tổ chức.'],
            ['Quá trình thay đổi tổng thể và toàn diện là gì?', 'Thay đổi tổng thể là thay đổi đồng thời trên nhiều mặt: con người, quy trình, mô hình tổ chức, mô hình hoạt động và văn hóa làm việc. Thay đổi toàn diện là thay đổi ở mọi lĩnh vực, mọi cấp, từ cách cơ quan nhà nước phục vụ người dân đến cách doanh nghiệp sản xuất, kinh doanh và cách mỗi người học tập, làm việc, sinh hoạt.'],
            ['Sự khác nhau căn bản giữa chuyển đổi số và tin học hóa là gì?', 'Tin học hóa đưa công nghệ vào để làm tốt hơn những việc đang làm theo cách cũ. Chuyển đổi số sử dụng công nghệ số và dữ liệu để thiết kế lại cách làm, tạo ra phương thức hoạt động, sản phẩm, dịch vụ và giá trị mới. Tin học hóa lấy quy trình làm trung tâm; chuyển đổi số lấy người sử dụng và dữ liệu làm trung tâm.'],
            ['Sự khác nhau căn bản giữa chuyển đổi số với khoa học công nghệ và đổi mới sáng tạo là gì?', 'Khoa học công nghệ tạo ra tri thức và công nghệ mới; đổi mới sáng tạo đưa tri thức, công nghệ mới vào thực tiễn để tạo ra giá trị. Chuyển đổi số là quá trình ứng dụng rộng rãi công nghệ số vào mọi mặt đời sống, kinh tế – xã hội. Ba nội dung này gắn bó chặt chẽ, hỗ trợ lẫn nhau và cùng được xác định là đột phá phát triển của đất nước.'],
            ['Công nghệ số là gì?', 'Công nghệ số là tập hợp các công nghệ xử lý thông tin dưới dạng dữ liệu số, bao gồm các nhóm chủ yếu như trí tuệ nhân tạo, dữ liệu lớn, điện toán đám mây, Internet vạn vật, chuỗi khối, di động và mạng thế hệ mới. Công nghệ số là công cụ để thực hiện chuyển đổi số.'],
            ['Cách mạng công nghiệp lần thứ tư là gì?', 'Cách mạng công nghiệp lần thứ tư là cuộc cách mạng dựa trên sự kết hợp giữa thế giới thực và thế giới số, trong đó dữ liệu và công nghệ số được ứng dụng sâu rộng vào sản xuất, quản lý và đời sống. Cuộc cách mạng này làm thay đổi căn bản cách con người sản xuất, giao tiếp, học tập và quản trị xã hội.'],
            ['Sự khác biệt căn bản của cuộc Cách mạng công nghiệp lần thứ tư là gì?', 'Điểm khác biệt căn bản là tốc độ, phạm vi và mức độ tác động. Các thay đổi diễn ra rất nhanh, lan tỏa tới mọi ngành, mọi lĩnh vực cùng lúc và tác động tới toàn bộ hệ thống sản xuất, quản lý, quản trị. Dữ liệu trở thành nguồn tài nguyên mới, còn các nền tảng số trở thành hạ tầng thiết yếu của nền kinh tế.'],
            ['Trí tuệ nhân tạo là gì?', 'Trí tuệ nhân tạo là công nghệ giúp máy tính thực hiện các công việc vốn đòi hỏi trí thông minh của con người như nhận dạng, hiểu ngôn ngữ, phân tích, dự báo và hỗ trợ ra quyết định. Trí tuệ nhân tạo học từ dữ liệu nên chất lượng dữ liệu quyết định chất lượng kết quả; người sử dụng cần kiểm tra, đối chiếu kết quả trước khi áp dụng.'],
            ['Internet vạn vật là gì?', 'Internet vạn vật là mạng lưới các thiết bị, cảm biến, máy móc được kết nối Internet để thu thập, trao đổi dữ liệu và có thể được điều khiển từ xa. Internet vạn vật được ứng dụng trong giám sát giao thông, quan trắc môi trường, nông nghiệp thông minh, nhà máy thông minh và nhiều lĩnh vực khác.'],
            ['Dữ liệu lớn là gì?', 'Dữ liệu lớn là tập hợp dữ liệu có khối lượng rất lớn, được tạo ra liên tục với tốc độ cao và có nhiều dạng khác nhau, vượt quá khả năng xử lý của các công cụ truyền thống. Phân tích dữ liệu lớn giúp phát hiện xu hướng, quy luật, hỗ trợ dự báo và ra quyết định chính xác hơn.'],
            ['Điện toán đám mây là gì?', 'Điện toán đám mây là mô hình cung cấp tài nguyên tính toán, lưu trữ và phần mềm qua mạng theo nhu cầu. Người sử dụng không phải tự đầu tư, vận hành hạ tầng riêng mà thuê theo mức sử dụng, qua đó tiết kiệm chi phí, triển khai nhanh và dễ mở rộng.'],
            ['Chuỗi khối là gì?', 'Chuỗi khối là công nghệ lưu trữ dữ liệu theo các khối liên kết với nhau và được phân tán trên nhiều máy tính, giúp dữ liệu khó bị sửa đổi trái phép và dễ truy vết. Chuỗi khối được ứng dụng trong truy xuất nguồn gốc, xác thực văn bằng, chứng từ và giao dịch điện tử.'],
            ['Khó khăn và thách thức lớn nhất của chuyển đổi số là gì?', 'Khó khăn lớn nhất của chuyển đổi số không nằm ở công nghệ mà ở nhận thức và thói quen của con người. Chuyển đổi số đòi hỏi thay đổi cách nghĩ, cách làm đã quen thuộc, đòi hỏi người đứng đầu quyết tâm chỉ đạo; đồng thời cần hoàn thiện thể chế, phát triển hạ tầng, dữ liệu, nhân lực và bảo đảm an toàn, an ninh mạng.'],
            ['Chuyển đổi số có gì không tốt?', 'Chuyển đổi số đặt ra những rủi ro cần được nhận diện và kiểm soát như lộ lọt dữ liệu cá nhân, lừa đảo trực tuyến, tấn công mạng, khoảng cách số giữa các nhóm dân cư và sự phụ thuộc quá mức vào công nghệ. Các rủi ro này được hạn chế khi pháp luật được hoàn thiện, người dân được trang bị kỹ năng số và cơ quan, tổ chức chú trọng bảo đảm an toàn thông tin.'],
            ['Tại sao nói chuyển đổi số là thay đổi kích thước bàn ăn?', 'Hình ảnh “thay đổi kích thước bàn ăn” nhấn mạnh rằng chuyển đổi số không chỉ chia lại phần của chiếc bánh hiện có mà làm cho chiếc bánh lớn hơn. Công nghệ số mở ra thị trường mới, sản phẩm mới và cơ hội mới, tạo ra giá trị gia tăng cho toàn xã hội thay vì chỉ cạnh tranh trong phạm vi cũ.'],
        ],
    },
    {
        key: 'vi-sao-can', group: 'co-ban', title: 'Chuyển đổi số vì sao lại cần?',
        intro: 'Mục này lý giải sự cần thiết của chuyển đổi số đối với quốc gia, doanh nghiệp và mỗi cá nhân, cũng như cơ hội và thách thức đặt ra đối với Việt Nam.',
        qa: [
            ['Chuyển đổi số quốc gia là gì?', 'Chuyển đổi số quốc gia là quá trình chuyển đổi đồng bộ trên ba trụ cột: chính phủ số, kinh tế số và xã hội số. Mục tiêu là đổi mới phương thức quản lý, điều hành của Nhà nước, phương thức sản xuất, kinh doanh của doanh nghiệp và phương thức sống, làm việc của người dân dựa trên công nghệ số và dữ liệu.'],
            ['Vì sao Việt Nam cần chuyển đổi số?', 'Chuyển đổi số giúp Việt Nam nâng cao năng suất lao động, sức cạnh tranh của nền kinh tế, hiệu lực, hiệu quả quản lý nhà nước và chất lượng phục vụ người dân, doanh nghiệp. Đây là con đường để đất nước phát triển nhanh, bền vững, tránh nguy cơ tụt hậu trong bối cảnh Cách mạng công nghiệp lần thứ tư.'],
            ['Việt Nam có cơ hội chuyển đổi số không?', 'Việt Nam có nhiều điều kiện thuận lợi để chuyển đổi số: chủ trương nhất quán của Đảng, Nhà nước; dân số trẻ, tiếp cận công nghệ nhanh; tỷ lệ sử dụng Internet và điện thoại thông minh cao; hạ tầng viễn thông phát triển và đội ngũ doanh nghiệp công nghệ số ngày càng lớn mạnh.'],
            ['Vì sao chuyển đổi số là cơ hội lớn?', 'Chuyển đổi số làm thay đổi điểm xuất phát giữa các quốc gia. Khi công nghệ mới xuất hiện, các nước đi sau có thể tiếp cận ngay công nghệ hiện đại mà không phải đi lại toàn bộ con đường của các nước đi trước. Quốc gia nào chủ động nắm bắt sẽ rút ngắn khoảng cách phát triển.'],
            ['Vì sao doanh nghiệp cần chuyển đổi số?', 'Chuyển đổi số giúp doanh nghiệp giảm chi phí, nâng cao năng suất, hiểu rõ khách hàng, mở rộng thị trường và tạo ra sản phẩm, dịch vụ mới. Doanh nghiệp chậm chuyển đổi có nguy cơ mất khách hàng và mất thị phần vào tay những doanh nghiệp đi trước.'],
            ['Vì sao cá nhân cần chuyển đổi số?', 'Mỗi người cần trang bị kỹ năng số để tiếp cận thông tin, sử dụng dịch vụ công trực tuyến, học tập, làm việc và giao dịch thuận tiện, an toàn trên môi trường số. Kỹ năng số cũng là điều kiện để mỗi người thích ứng với yêu cầu mới của thị trường lao động.'],
            ['Tại sao nói chuyển đổi số hay là chết?', 'Cách nói này nhấn mạnh tính tất yếu của chuyển đổi số. Khi thói quen của khách hàng và phương thức hoạt động của xã hội đã thay đổi, tổ chức, doanh nghiệp không thay đổi theo sẽ dần mất vai trò, mất khách hàng và có thể bị loại khỏi thị trường.'],
        ],
    },
    {
        key: 'viec-cua-ai', group: 'co-ban', title: 'Chuyển đổi số là việc của ai?',
        intro: 'Mục này làm rõ vai trò của các chủ thể trong chuyển đổi số và khẳng định chuyển đổi số là nhiệm vụ của toàn dân.',
        qa: [
            ['Nhà lãnh đạo chuyển đổi số là ai?', 'Người đứng đầu cơ quan, tổ chức, doanh nghiệp là người lãnh đạo chuyển đổi số. Người đứng đầu quyết định tầm nhìn, chiến lược, nguồn lực, trực tiếp chỉ đạo và chịu trách nhiệm về kết quả chuyển đổi số của đơn vị mình.'],
            ['Chuyên gia công nghệ số là ai?', 'Chuyên gia công nghệ số là những người có kiến thức, kỹ năng chuyên sâu về công nghệ số, tham mưu cho người đứng đầu lựa chọn giải pháp, thiết kế kiến trúc, triển khai hệ thống và bảo đảm an toàn thông tin. Chuyên gia có thể là cán bộ của đơn vị hoặc đến từ doanh nghiệp, tổ chức tư vấn.'],
            ['Người tham gia chuyển đổi số là ai?', 'Mọi cán bộ, công chức, người lao động và người dân đều là người tham gia chuyển đổi số. Mỗi người thực hiện chuyển đổi số bằng cách thay đổi cách làm việc, sử dụng các nền tảng, dịch vụ số và đóng góp ý kiến để hoàn thiện các nền tảng, dịch vụ đó.'],
            ['Chuyển đổi số có phải là chuyện riêng của các doanh nghiệp công nghệ số?', 'Không. Doanh nghiệp công nghệ số cung cấp công nghệ, nền tảng và giải pháp; còn chuyển đổi số diễn ra ở mọi ngành, mọi lĩnh vực. Chủ thể chuyển đổi số là chính các cơ quan, tổ chức, doanh nghiệp và người dân sử dụng công nghệ để thay đổi cách làm của mình.'],
            ['Có những loại hình doanh nghiệp công nghệ số nào?', 'Doanh nghiệp công nghệ số có thể chia thành các nhóm: doanh nghiệp nghiên cứu, làm chủ và phát triển công nghệ; doanh nghiệp sản xuất thiết bị, sản phẩm công nghệ số; doanh nghiệp cung cấp nền tảng, dịch vụ số; và doanh nghiệp ứng dụng công nghệ số để chuyển đổi các ngành, lĩnh vực truyền thống.'],
            ['Tại sao nói chuyển đổi số là cuộc cách mạng toàn dân?', 'Chuyển đổi số chỉ thành công khi người dân tham gia và sử dụng các dịch vụ số. Mỗi người dân vừa là người hưởng lợi, vừa là chủ thể của chuyển đổi số. Vì vậy, việc phổ cập kỹ năng số cho toàn dân, như phong trào “Bình dân học vụ số”, có ý nghĩa quyết định.'],
        ],
    },
    {
        key: 'khi-nao', group: 'co-ban', title: 'Chuyển đổi số khi nào?',
        intro: 'Mục này phân tích thời điểm thực hiện chuyển đổi số và khẳng định yêu cầu chủ động, sớm bắt đầu.',
        qa: [
            ['Chuyển đổi số trước khi khủng khoảng?', 'Chủ động chuyển đổi số khi tổ chức còn đang hoạt động ổn định là lựa chọn có lợi nhất. Khi đó, tổ chức có đủ thời gian, nguồn lực để thử nghiệm, điều chỉnh và chuẩn bị con người, tránh bị động trước biến động.'],
            ['Hay khủng hoảng rồi mới chuyển đổi?', 'Khủng hoảng có thể buộc tổ chức phải chuyển đổi nhanh, như thực tiễn làm việc, học tập trực tuyến trong thời gian dịch bệnh. Tuy nhiên, chuyển đổi trong khủng hoảng thường tốn kém hơn, rủi ro cao hơn và dễ bỏ lỡ cơ hội so với chủ động chuyển đổi từ sớm.'],
            ['Cách tốt nhất để dự đoán tương lai là gì?', 'Cách tốt nhất để dự đoán tương lai là chủ động tạo ra tương lai. Thay vì chờ xu hướng định hình rồi mới thích ứng, cơ quan, tổ chức, doanh nghiệp cần bắt đầu chuyển đổi số ngay, từng bước học hỏi và hoàn thiện.'],
        ],
    },
    {
        key: 'nhung-gi', group: 'co-ban', title: 'Chuyển đổi số những gì?',
        intro: 'Mục này định hướng lựa chọn nội dung và thứ tự ưu tiên khi bắt đầu chuyển đổi số.',
        qa: [
            ['Trước tiên, tiến hành các thử nghiệm quy mô nhỏ có được không?', 'Có thể bắt đầu bằng các thử nghiệm quy mô nhỏ để kiểm chứng hiệu quả, rút kinh nghiệm trước khi nhân rộng. Tuy nhiên, các thử nghiệm phải nằm trong chiến lược tổng thể, có mục tiêu rõ ràng và kế hoạch mở rộng, tránh làm manh mún, không kết nối được với nhau.'],
            ['Trước tiên, ứng dụng công nghệ số để giảm chi phí có được không?', 'Giảm chi phí là lợi ích dễ nhận thấy nên phù hợp để tạo động lực ban đầu. Tuy nhiên, mục tiêu cao hơn của chuyển đổi số là tạo ra giá trị mới, phục vụ tốt hơn người dân, khách hàng; nếu chỉ dừng ở giảm chi phí thì chưa phải là chuyển đổi số đầy đủ.'],
            ['Làm nhanh, làm nhiều là tốt?', 'Làm nhanh là cần thiết nhưng phải có trọng tâm, trọng điểm. Nên ưu tiên các nội dung có tác động lớn, mang lại lợi ích thiết thực, dễ đo lường; triển khai đồng thời quá nhiều nội dung khi chưa đủ nguồn lực dễ dẫn đến dàn trải, kém hiệu quả.'],
        ],
    },
    {
        key: 'nhu-the-nao', group: 'co-ban', title: 'Chuyển đổi số như thế nào?',
        intro: 'Mục này giới thiệu lộ trình, cách xây dựng chiến lược và vai trò của nền tảng số trong chuyển đổi số.',
        qa: [
            ['Có một lộ trình chung để tham khảo hay không?', 'Lộ trình chung gồm ba bước: thứ nhất, nâng cao nhận thức và thống nhất quyết tâm; thứ hai, xây dựng chiến lược, kế hoạch chuyển đổi số với mục tiêu, nhiệm vụ, nguồn lực cụ thể; thứ ba, triển khai các giải pháp công nghệ, phát triển dữ liệu, con người và hoàn thiện quy trình, quy chế. Mỗi tổ chức vận dụng lộ trình phù hợp với đặc thù của mình.'],
            ['Xây dựng chiến lược chuyển đổi số như thế nào?', 'Chiến lược chuyển đổi số cần xuất phát từ mục tiêu phát triển của tổ chức, xác định rõ hiện trạng, mục tiêu cần đạt, các nhiệm vụ ưu tiên, lộ trình, nguồn lực và chỉ tiêu đánh giá. Người đứng đầu trực tiếp chỉ đạo xây dựng chiến lược và chiến lược cần được rà soát, điều chỉnh định kỳ.'],
            ['Thuê tư vấn chuyển đổi số như thế nào?', 'Tổ chức có thể thuê đơn vị tư vấn để đánh giá hiện trạng, xây dựng chiến lược, thiết kế giải pháp. Đơn vị tư vấn cần có kinh nghiệm thực tiễn và độc lập với nhà cung cấp giải pháp; đồng thời tổ chức phải cử cán bộ cùng tham gia để làm chủ kết quả và tiếp tục triển khai sau khi kết thúc tư vấn.'],
            ['Nền tảng số là gì?', 'Nền tảng số là hệ thống công nghệ số dùng chung, cho phép nhiều tổ chức, người dùng cùng sử dụng để thực hiện một hoặc nhiều nghiệp vụ, như nền tảng hội nghị trực tuyến, nền tảng định danh, xác thực điện tử, nền tảng tích hợp, chia sẻ dữ liệu. Nền tảng số được phát triển một lần, sử dụng rộng rãi.'],
            ['Sử dụng nền tảng để chuyển đổi số như thế nào?', 'Thay vì mỗi đơn vị tự xây dựng hệ thống riêng, cơ quan, tổ chức, doanh nghiệp nên ưu tiên sử dụng các nền tảng số dùng chung đã được kiểm chứng. Cách làm này giúp triển khai nhanh, tiết kiệm chi phí, dễ kết nối, chia sẻ dữ liệu và bảo đảm tính đồng bộ.'],
            ['Hiểu về Make in Viet Nam như thế nào?', '“Make in Viet Nam” là định hướng phát triển doanh nghiệp công nghệ số Việt Nam sáng tạo, thiết kế và sản xuất sản phẩm, dịch vụ công nghệ tại Việt Nam, phục vụ nhu cầu trong nước và vươn ra thị trường quốc tế. Ưu tiên sử dụng nền tảng, giải pháp của doanh nghiệp Việt Nam góp phần làm chủ công nghệ và bảo đảm chủ quyền số.'],
            ['Hình thành văn hóa trong kỷ nguyên số như thế nào?', 'Văn hóa trong kỷ nguyên số đề cao tinh thần học tập suốt đời, dám đổi mới, chia sẻ dữ liệu và tri thức, làm việc dựa trên dữ liệu và lấy người phục vụ làm trung tâm. Văn hóa này được hình thành khi người đứng đầu làm gương, tổ chức khuyến khích sáng kiến và chấp nhận thử nghiệm có kiểm soát.'],
            ['Làm thế nào để địa phương khởi động chuyển đổi số một cách dễ dàng?', 'Địa phương nên bắt đầu từ những việc gần dân, mang lại lợi ích rõ ràng như dịch vụ công trực tuyến, thanh toán không dùng tiền mặt, phổ cập kỹ năng số; tận dụng các nền tảng dùng chung quốc gia; huy động tổ công nghệ số cộng đồng và doanh nghiệp công nghệ cùng tham gia.'],
        ],
    },
    {
        key: 'ton-bao-nhieu-tien', group: 'co-ban', title: 'Chuyển đổi số tốn bao nhiêu tiền?',
        intro: 'Mục này đề cập cách nhìn nhận chi phí, hiệu quả đầu tư và cách bố trí kinh phí cho chuyển đổi số.',
        qa: [
            ['Chuyển đổi số giúp tạo ra thêm bao nhiêu doanh thu?', 'Hiệu quả của chuyển đổi số không chỉ đo bằng doanh thu tăng thêm mà còn bằng chi phí giảm được, thời gian tiết kiệm được, chất lượng dịch vụ và mức độ hài lòng của người sử dụng. Giá trị cụ thể phụ thuộc vào từng ngành, từng tổ chức và cách thức triển khai.'],
            ['Chi cho chuyển đổi số thế nào cho phù hợp?', 'Chi cho chuyển đổi số cần được xem là khoản đầu tư cho phát triển, được bố trí ổn định hằng năm theo chiến lược, kế hoạch đã phê duyệt. Kinh phí cần bao gồm cả phần dành cho dữ liệu, đào tạo con người và bảo đảm an toàn, an ninh mạng, không chỉ tập trung vào mua sắm thiết bị.'],
            ['Có cách nào để biết chi cho chuyển đổi số có hiệu quả hay không?', 'Tổ chức cần xác định chỉ tiêu đo lường ngay từ khi lập kế hoạch, như tỷ lệ hồ sơ xử lý trực tuyến, thời gian xử lý, chi phí vận hành, số người sử dụng, mức độ hài lòng; định kỳ đo lường, so sánh với mục tiêu và điều chỉnh kịp thời.'],
        ],
    },
    // ======================= CẨM NANG CHO NGƯỜI DÂN =======================
    {
        key: 'xa-hoi-so', group: 'nguoi-dan', title: 'Chuyển đổi số trong xã hội là gì?',
        intro: 'Mục này giải thích các khái niệm cơ bản của xã hội số: chuyển đổi số lấy người dân làm trung tâm, công dân số, văn hóa số, danh tính số và hạ tầng số.',
        qa: [
            ['Thế nào là chuyển đổi số lấy người dân là trung tâm?', 'Chuyển đổi số lấy người dân làm trung tâm nghĩa là mọi nền tảng, dịch vụ số được thiết kế xuất phát từ nhu cầu của người dân, dễ tiếp cận, dễ sử dụng; người dân vừa là chủ thể, vừa là người hưởng lợi và là thước đo hiệu quả của chuyển đổi số.'],
            ['Công dân số là ai?', 'Công dân số là người có khả năng sử dụng công nghệ số một cách an toàn, có trách nhiệm để học tập, làm việc, giao dịch và tham gia các hoạt động xã hội; biết bảo vệ thông tin cá nhân, tôn trọng pháp luật và chuẩn mực ứng xử trên môi trường số.'],
            ['Văn hóa số là gì?', 'Văn hóa số là các giá trị, chuẩn mực, hành vi ứng xử của con người trên môi trường số, đồng thời bao gồm việc số hóa, lan tỏa các giá trị văn hóa truyền thống. Văn hóa số lành mạnh đòi hỏi mỗi người ứng xử văn minh, trung thực và tôn trọng người khác khi tham gia mạng xã hội, các nền tảng trực tuyến.'],
            ['Danh tính số là gì?', 'Danh tính số là tập hợp thông tin để nhận diện một cá nhân, tổ chức trên môi trường số. Tại Việt Nam, tài khoản định danh điện tử trên ứng dụng VNeID cho phép người dân xác thực danh tính khi thực hiện thủ tục hành chính và nhiều giao dịch trực tuyến; người dân cần bảo vệ tài khoản, không cung cấp mật khẩu, mã xác thực cho người khác.'],
            ['Hạ tầng số là gì?', 'Hạ tầng số bao gồm hạ tầng viễn thông, Internet băng rộng, trung tâm dữ liệu, điện toán đám mây và các nền tảng số dùng chung. Hạ tầng số là nền móng để cung cấp dịch vụ số đến mọi người dân, mọi địa bàn.'],
        ],
    },
    {
        key: 'loi-ich-nguoi-dan', group: 'nguoi-dan', title: 'Chuyển đổi số đem lại lợi ích gì cho người dân?',
        intro: 'Mục này nêu những lợi ích thiết thực mà chính phủ số, kinh tế số và xã hội số mang lại cho người dân.',
        qa: [
            ['Chính phủ số đem lại lợi ích gì cho người dân?', 'Người dân có thể thực hiện thủ tục hành chính, tra cứu thông tin, gửi phản ánh, kiến nghị và góp ý chính sách, pháp luật trực tuyến mọi lúc, mọi nơi; giảm thời gian đi lại, chi phí và giấy tờ phải nộp nhờ dữ liệu được kết nối, chia sẻ giữa các cơ quan nhà nước.'],
            ['Kinh tế số đem lại lợi ích gì cho người dân?', 'Người dân được tiếp cận thị trường rộng lớn hơn thông qua thương mại điện tử, thanh toán điện tử thuận tiện, có thêm cơ hội việc làm, kinh doanh trên môi trường số; người tiêu dùng có nhiều lựa chọn hàng hóa, dịch vụ với chi phí hợp lý hơn.'],
            ['Xã hội số đem lại lợi ích gì cho người dân?', 'Xã hội số giúp người dân tiếp cận giáo dục, y tế, văn hóa và tri thức bình đẳng hơn, kể cả ở vùng sâu, vùng xa; học tập, khám chữa bệnh từ xa trở nên thuận tiện; đời sống an toàn hơn nhờ các ứng dụng hỗ trợ bảo đảm an ninh, trật tự.'],
        ],
    },
    {
        key: 'thay-doi-moi-thu', group: 'nguoi-dan', title: 'Chuyển đổi số đã thay đổi mọi thứ như thế nào?',
        intro: 'Mục này mô tả những thay đổi mà chuyển đổi số mang lại trong lối sống, giao tiếp, y tế, giáo dục và việc làm.',
        qa: [
            ['Lối sống đã thay đổi như thế nào?', 'Nhiều hoạt động hằng ngày như mua sắm, thanh toán, đặt lịch dịch vụ, di chuyển, giải trí đã được thực hiện trên điện thoại thông minh. Con người cùng lúc sống trong thế giới thực và thế giới số, tiết kiệm thời gian nhưng cũng cần biết cân bằng, sử dụng công nghệ hợp lý.'],
            ['Giao tiếp xã hội đã thay đổi như thế nào?', 'Mạng xã hội, ứng dụng nhắn tin, gọi video giúp mọi người kết nối nhanh chóng, không bị giới hạn bởi khoảng cách. Đồng thời, mỗi người cần tỉnh táo trước thông tin sai lệch, ứng xử văn minh và bảo vệ thông tin cá nhân khi giao tiếp trên mạng.'],
            ['Y tế đã thay đổi như thế nào?', 'Người dân có thể đặt lịch khám, khám chữa bệnh từ xa, sử dụng hồ sơ sức khỏe điện tử và thanh toán viện phí trực tuyến. Cơ sở y tế ứng dụng dữ liệu để quản lý bệnh nhân, theo dõi dịch bệnh và hỗ trợ chẩn đoán.'],
            ['Giáo dục đã thay đổi như thế nào?', 'Học trực tuyến, học liệu số và các nền tảng học tập mở giúp người học tiếp cận tri thức mọi lúc, mọi nơi. Vai trò của người thầy chuyển dần sang định hướng, hướng dẫn; người học chủ động hơn và có thể học tập suốt đời.'],
            ['Việc làm đã thay đổi như thế nào?', 'Nhiều công việc được thực hiện từ xa, trên nền tảng số; xuất hiện nhiều nghề nghiệp mới liên quan đến dữ liệu, công nghệ, thương mại điện tử. Người lao động cần thường xuyên cập nhật kỹ năng số để đáp ứng yêu cầu công việc.'],
            ['Chuyển đổi số có gây ra thất nghiệp không?', 'Chuyển đổi số có thể làm giảm nhu cầu đối với một số công việc giản đơn, lặp lại nhưng đồng thời tạo ra nhiều việc làm mới. Để hạn chế tác động tiêu cực, người lao động cần được đào tạo lại, nâng cao kỹ năng; Nhà nước và doanh nghiệp cần có chính sách hỗ trợ chuyển đổi nghề nghiệp.'],
        ],
    },
    {
        key: 'an-toan-moi-truong-so', group: 'nguoi-dan', title: 'Làm sao để an toàn trong môi trường số?',
        intro: 'Mục này hướng dẫn người dân nhận diện rủi ro và chủ động bảo vệ bản thân khi tham gia môi trường số.',
        body: [
            'Môi trường số mang lại nhiều tiện ích nhưng cũng tiềm ẩn rủi ro như lừa đảo trực tuyến, chiếm đoạt tài khoản, lộ lọt dữ liệu cá nhân và thông tin sai sự thật. Mỗi người dân cần chủ động trang bị kiến thức, kỹ năng để tự bảo vệ mình và gia đình.',
            'Người dân cần bảo vệ tài khoản bằng mật khẩu mạnh, bật xác thực hai lớp; tuyệt đối không cung cấp mật khẩu, mã xác thực (OTP) cho người khác, kể cả người tự xưng là cán bộ cơ quan nhà nước, ngân hàng hoặc nhà mạng.',
            'Chỉ cài đặt ứng dụng từ kho ứng dụng chính thức; không truy cập đường link lạ, không tải tệp đính kèm không rõ nguồn gốc; chỉ thực hiện dịch vụ công tại địa chỉ chính thức của cơ quan nhà nước.',
            'Hạn chế chia sẻ thông tin cá nhân, hình ảnh giấy tờ tùy thân trên mạng xã hội; kiểm chứng thông tin từ nguồn chính thống trước khi tin tưởng hoặc chia sẻ.',
            'Khi phát hiện dấu hiệu lừa đảo, vi phạm pháp luật trên môi trường số, người dân cần báo ngay cho cơ quan công an hoặc cơ quan chức năng có thẩm quyền.',
        ],
    },
    {
        key: 'nguoi-dan-chuan-bi', group: 'nguoi-dan', title: 'Mỗi người dân cần chuẩn bị cho mình những gì?',
        intro: 'Mục này nêu những việc mỗi người dân cần chủ động chuẩn bị để tham gia và hưởng lợi từ chuyển đổi số.',
        body: [
            'Mỗi người dân cần có thiết bị kết nối Internet phù hợp, trước hết là điện thoại thông minh, và tài khoản định danh điện tử để thực hiện các dịch vụ công trực tuyến, giao dịch điện tử.',
            'Chủ động học tập kỹ năng số cơ bản: tra cứu thông tin, sử dụng dịch vụ công trực tuyến, thanh toán điện tử, bảo vệ thông tin cá nhân và nhận diện lừa đảo trực tuyến. Việc học có thể thực hiện thường xuyên qua các nền tảng học tập mở và các lớp phổ cập kỹ năng số tại địa phương.',
            'Hình thành thói quen kiểm chứng thông tin từ nguồn chính thống, tìm hiểu pháp luật trên các cổng thông tin của Nhà nước và tôn trọng chuẩn mực ứng xử trên môi trường số.',
            'Chia sẻ kiến thức, kỹ năng số cho người thân, cộng đồng; người trẻ hỗ trợ người cao tuổi, góp phần để không ai bị bỏ lại phía sau trong quá trình chuyển đổi số.',
        ],
    },
    // ======================= CẨM NANG CHO DOANH NGHIỆP =======================
    {
        key: 'doanh-nghiep-la-gi', group: 'doanh-nghiep', title: 'Chuyển đổi số doanh nghiệp là gì?',
        intro: 'Mục này làm rõ chuyển đổi số doanh nghiệp, phân biệt với việc triển khai phần mềm quản trị và định hướng cho doanh nghiệp nhỏ và vừa.',
        qa: [
            ['Sáng tạo phá hủy là gì?', 'Sáng tạo phá hủy là quá trình sản phẩm, công nghệ, mô hình kinh doanh mới thay thế sản phẩm, mô hình cũ, làm thay đổi cấu trúc thị trường. Trong kỷ nguyên số, quá trình này diễn ra nhanh hơn; doanh nghiệp không đổi mới có thể bị thay thế bởi các đối thủ mới dựa trên công nghệ số.'],
            ['Triển khai ERP đã phải là chuyển đổi số chưa?', 'Triển khai hệ thống quản trị nguồn lực doanh nghiệp (ERP) là bước quan trọng để số hóa, tự động hóa quy trình nhưng chưa phải là chuyển đổi số đầy đủ. Chuyển đổi số đòi hỏi doanh nghiệp sử dụng dữ liệu để ra quyết định, thay đổi cách tạo ra giá trị và cách phục vụ khách hàng.'],
            ['Doanh nghiệp nhỏ và vừa chuyển đổi số theo hướng nào?', 'Doanh nghiệp nhỏ và vừa nên bắt đầu từ những giải pháp đơn giản, chi phí thấp, triển khai nhanh như hóa đơn điện tử, kế toán, quản lý bán hàng, thương mại điện tử; ưu tiên thuê dịch vụ trên các nền tảng số thay vì tự đầu tư hệ thống; tận dụng các chương trình hỗ trợ của Nhà nước.'],
            ['Kinh tế số là gì?', 'Kinh tế số là các hoạt động kinh tế sử dụng công nghệ số và dữ liệu số làm yếu tố đầu vào chính, sử dụng môi trường số làm không gian hoạt động chính. Kinh tế số bao gồm kinh tế số ngành công nghệ thông tin, viễn thông; kinh tế số nền tảng; và kinh tế số trong các ngành, lĩnh vực.'],
        ],
    },
    {
        key: 'tu-duy-kinh-doanh', group: 'doanh-nghiep', title: 'Tư duy kinh doanh đã thay đổi như thế nào?',
        intro: 'Mục này phân tích những thay đổi trong tư duy kinh doanh khi công nghệ số và dữ liệu làm thay đổi thị trường.',
        qa: [
            ['Ranh giới kinh doanh đã bị xóa mờ như thế nào?', 'Nhờ công nghệ số và dữ liệu, doanh nghiệp có thể mở rộng sang các lĩnh vực mới gắn với khách hàng hiện có; một nền tảng có thể cung cấp đồng thời nhiều dịch vụ khác nhau. Đối thủ cạnh tranh vì vậy có thể đến từ ngành khác, không chỉ trong cùng một ngành.'],
            ['Kinh doanh xoay quanh khách hàng nghĩa là như thế nào?', 'Kinh doanh xoay quanh khách hàng nghĩa là mọi quyết định về sản phẩm, dịch vụ, kênh bán hàng đều xuất phát từ việc thấu hiểu nhu cầu, hành vi của khách hàng thông qua dữ liệu; doanh nghiệp tạo trải nghiệm thuận tiện, cá nhân hóa trong suốt quá trình khách hàng sử dụng.'],
            ['Tại sao giá rẻ không còn là lợi thế cạnh tranh?', 'Trên môi trường số, khách hàng dễ dàng so sánh giá và chuyển sang nhà cung cấp khác. Lợi thế cạnh tranh bền vững vì vậy đến từ chất lượng trải nghiệm, sự tiện lợi, khả năng đáp ứng nhanh và giá trị khác biệt mà doanh nghiệp mang lại.'],
            ['Mô hình kinh doanh là gì và tại sao phải thay đổi?', 'Mô hình kinh doanh là cách doanh nghiệp tạo ra, cung cấp và thu về giá trị. Khi công nghệ và hành vi khách hàng thay đổi, mô hình cũ có thể không còn phù hợp; doanh nghiệp cần đổi mới mô hình, chẳng hạn chuyển từ bán sản phẩm sang cung cấp dịch vụ, trải nghiệm.'],
        ],
    },
    {
        key: 'kenh-phan-phoi', group: 'doanh-nghiep', title: 'Kênh phân phối đã thay đổi như thế nào?',
        intro: 'Mục này hướng dẫn doanh nghiệp kết hợp kênh trực tuyến với kênh truyền thống để mở rộng thị trường.',
        qa: [
            ['Sử dụng kênh trực tuyến bổ sung sản phẩm khác biệt như thế nào?', 'Kênh trực tuyến cho phép doanh nghiệp giới thiệu, bán những sản phẩm đặc thù, cá nhân hóa hoặc số lượng ít mà kênh truyền thống khó trưng bày, qua đó mở rộng danh mục sản phẩm mà không làm tăng chi phí cửa hàng.'],
            ['Sử dụng kênh trực tuyến bổ sung khách hàng mới như thế nào?', 'Kênh trực tuyến giúp doanh nghiệp tiếp cận nhóm khách hàng mới, đặc biệt là khách hàng trẻ, khách hàng ở xa hoặc ưa chuộng mua sắm qua mạng, mà kênh truyền thống khó tiếp cận.'],
            ['Sử dụng kênh trực tuyến bổ sung cách mua hàng mới như thế nào?', 'Doanh nghiệp có thể cho phép khách hàng đặt hàng trực tuyến và nhận hàng tại cửa hàng, thanh toán điện tử, theo dõi đơn hàng, chăm sóc sau bán hàng qua ứng dụng; qua đó tạo sự thuận tiện và gắn kết khách hàng lâu dài.'],
            ['Hài hòa các kênh phân phối như thế nào?', 'Các kênh trực tuyến và truyền thống cần được vận hành thống nhất về giá, thông tin sản phẩm, chính sách bán hàng và dữ liệu khách hàng, bổ trợ cho nhau thay vì cạnh tranh với nhau, để khách hàng có trải nghiệm liền mạch trên mọi kênh.'],
        ],
    },
    {
        key: 'khach-hang', group: 'doanh-nghiep', title: 'Khách hàng đã thay đổi như thế nào?',
        intro: 'Mục này phân tích sự thay đổi trong hành vi của khách hàng và cách doanh nghiệp tiếp cận khách hàng trên môi trường số.',
        qa: [
            ['Làm thế nào để giành được khách hàng?', 'Doanh nghiệp cần hiểu hành trình của khách hàng từ tìm kiếm thông tin, so sánh, mua hàng, sử dụng đến đánh giá, giới thiệu; xuất hiện đúng lúc, đúng kênh khách hàng cần và tạo trải nghiệm tốt ở mọi điểm tiếp xúc. Đánh giá, giới thiệu của khách hàng trên môi trường số có ảnh hưởng rất lớn đến quyết định của khách hàng khác.'],
            ['Làm sao để tiếp thị mang lại giá trị?', 'Tiếp thị mang lại giá trị khi dựa trên dữ liệu để cung cấp thông tin, ưu đãi phù hợp với nhu cầu của từng nhóm khách hàng, vào thời điểm thích hợp; đồng thời phải tuân thủ quy định về bảo vệ dữ liệu cá nhân và tôn trọng quyền lựa chọn của khách hàng.'],
        ],
    },
    {
        key: 'quan-tri-noi-bo', group: 'doanh-nghiep', title: 'Quản trị nội bộ đã thay đổi như thế nào?',
        intro: 'Mục này đề cập vai trò của người lãnh đạo, cách tổ chức bộ máy và cách khai thác dữ liệu trong quản trị doanh nghiệp.',
        qa: [
            ['Vạch ra tầm nhìn mới và lựa chọn hướng đi cho tương lai như thế nào?', 'Người lãnh đạo cần xác định rõ doanh nghiệp muốn trở thành gì trong tương lai, tạo ra giá trị gì cho khách hàng, từ đó lựa chọn hướng đi và ưu tiên đầu tư. Tầm nhìn cần rõ ràng, ổn định nhưng lộ trình thực hiện phải linh hoạt, điều chỉnh theo thực tiễn.'],
            ['Vượt qua các chấn động của sự chuyển đổi như thế nào?', 'Chuyển đổi thường gây xáo trộn về quy trình, nhân sự và có thể làm giảm kết quả kinh doanh trong ngắn hạn. Doanh nghiệp cần sự quyết tâm của lãnh đạo, truyền thông rõ ràng tới người lao động, đào tạo lại nhân lực và triển khai theo từng giai đoạn để kiểm soát rủi ro.'],
            ['Giai đoạn chuyển đổi sẽ kéo dài bao lâu?', 'Thời gian chuyển đổi phụ thuộc vào quy mô doanh nghiệp, tốc độ thay đổi của thị trường, áp lực cạnh tranh và năng lực nội bộ. Chuyển đổi số là quá trình liên tục; doanh nghiệp cần đặt mục tiêu cho từng giai đoạn và thường xuyên đánh giá, điều chỉnh.'],
            ['Tổ chức bộ máy như thế nào?', 'Bộ máy cần được tổ chức linh hoạt, giảm tầng nấc trung gian, tăng cường phối hợp giữa các bộ phận. Chuyển đổi số là nhiệm vụ của toàn doanh nghiệp, không chỉ của bộ phận công nghệ thông tin; có thể thành lập nhóm chuyên trách để dẫn dắt nhưng phải lan tỏa ra toàn tổ chức.'],
            ['Tư duy lại về dữ liệu như thế nào?', 'Dữ liệu là tài sản quan trọng của doanh nghiệp. Doanh nghiệp cần thu thập, quản lý, khai thác dữ liệu một cách có hệ thống để hiểu khách hàng, tối ưu vận hành và ra quyết định; đồng thời bảo đảm an toàn dữ liệu và tuân thủ quy định về bảo vệ dữ liệu cá nhân.'],
        ],
    },
    // ======================= CẨM NANG CHO CƠ QUAN NHÀ NƯỚC =======================
    {
        key: 'co-quan-nha-nuoc-la-gi', group: 'co-quan', title: 'Chuyển đổi số cơ quan nhà nước là gì?',
        intro: 'Mục này làm rõ các khái niệm chính phủ điện tử, chính phủ số, chính quyền số và yêu cầu phát triển chính phủ số.',
        qa: [
            ['Chính phủ điện tử là gì?', 'Chính phủ điện tử là chính phủ ứng dụng công nghệ thông tin để nâng cao hiệu quả hoạt động, chủ yếu thông qua tin học hóa quy trình làm việc và cung cấp dịch vụ công trên môi trường mạng.'],
            ['Chính phủ số là gì?', 'Chính phủ số là chính phủ hoạt động an toàn trên môi trường số, có mô hình hoạt động được thiết kế lại dựa trên công nghệ số và dữ liệu, ra quyết định dựa trên dữ liệu, cung cấp dịch vụ số chủ động, thuận tiện cho người dân, doanh nghiệp.'],
            ['Điểm khác nhau giữa chính phủ điện tử và chính phủ số là gì?', 'Chính phủ điện tử chủ yếu đưa các quy trình, dịch vụ hiện có lên môi trường mạng; chính phủ số thay đổi cách thức vận hành, lấy dữ liệu làm trung tâm, kết nối, chia sẻ dữ liệu giữa các cơ quan để người dân không phải cung cấp lại thông tin đã có và được phục vụ một cách chủ động.'],
            ['Chính quyền số là gì?', 'Chính quyền số là chính phủ số ở cấp địa phương, áp dụng công nghệ số và dữ liệu trong quản lý, điều hành và cung cấp dịch vụ cho người dân, doanh nghiệp trên địa bàn.'],
            ['Mối quan hệ giữa đô thị thông minh và chính quyền số?', 'Chính quyền số là hạt nhân của đô thị thông minh. Đô thị thông minh ứng dụng công nghệ số, dữ liệu trong quản lý đô thị như giao thông, môi trường, an ninh, y tế, giáo dục; chính quyền số cung cấp nền tảng dữ liệu, quản trị và dịch vụ để đô thị thông minh vận hành.'],
            ['Tại sao phải phát triển chính phủ số?', 'Phát triển chính phủ số giúp nâng cao hiệu lực, hiệu quả quản lý nhà nước, công khai, minh bạch hoạt động của cơ quan nhà nước, giảm chi phí tuân thủ cho người dân, doanh nghiệp và đáp ứng yêu cầu quản trị quốc gia trong bối cảnh mới.'],
            ['Tại sao cần phân biệt khái niệm chính phủ điện tử và chính phủ số?', 'Phân biệt hai khái niệm giúp xác định đúng mục tiêu: không dừng lại ở việc đưa thủ tục lên mạng mà phải thay đổi cách làm, lấy dữ liệu và người dân làm trung tâm. Nếu chỉ dừng ở chính phủ điện tử, việc đầu tư dễ manh mún, hiệu quả thấp.'],
            ['Quốc gia nào thành công trong phát triển chính phủ số?', 'Một số quốc gia như Estonia, Đan Mạch, Hàn Quốc, Singapore thường được nhắc đến như những điển hình về chính phủ số. Điểm chung của các quốc gia này là có định danh điện tử, dữ liệu được kết nối, chia sẻ và dịch vụ công số được thiết kế lấy người dân làm trung tâm.'],
            ['Thách thức lớn nhất trong phát triển chính phủ số là gì?', 'Thách thức lớn nhất là thay đổi nhận thức và cách làm của cán bộ, công chức; bên cạnh đó là yêu cầu hoàn thiện thể chế, kết nối và chia sẻ dữ liệu giữa các cơ quan, nâng cao kỹ năng số của người dân và bảo đảm nguồn lực đầu tư.'],
            ['Rủi ro gặp phải khi phát triển chính phủ số là gì?', 'Các rủi ro chủ yếu gồm mất an toàn, an ninh mạng, lộ lọt dữ liệu cá nhân, phụ thuộc vào công nghệ của nước ngoài và việc người dân ít kỹ năng số khó tiếp cận dịch vụ. Cần bảo đảm an toàn thông tin ngay từ khi thiết kế hệ thống và duy trì các kênh phục vụ trực tiếp cho người có nhu cầu.'],
            ['Chính phủ số phục vụ những ai?', 'Chính phủ số phục vụ người dân, doanh nghiệp, tổ chức và cả cán bộ, công chức trong cơ quan nhà nước. Đối với cán bộ, công chức, chính phủ số cung cấp công cụ làm việc, phối hợp, tra cứu dữ liệu, giúp xử lý công việc nhanh và chính xác hơn.'],
        ],
    },
    {
        key: 'hoat-dong-co-quan', group: 'co-quan', title: 'Chuyển đổi số trong hoạt động của cơ quan nhà nước như thế nào?',
        intro: 'Mục này hướng dẫn những nội dung chủ yếu khi triển khai chuyển đổi số trong hoạt động của cơ quan nhà nước.',
        qa: [
            ['Kiến trúc là gì, khung kiến trúc là gì?', 'Kiến trúc chính phủ số mô tả tổng thể các thành phần nghiệp vụ, dữ liệu, ứng dụng, công nghệ và mối liên kết giữa chúng. Khung kiến trúc là hướng dẫn chung để các bộ, ngành, địa phương xây dựng kiến trúc của mình bảo đảm thống nhất, kết nối và tránh đầu tư trùng lặp.'],
            ['Triển khai hạ tầng như thế nào?', 'Cơ quan nhà nước nên ưu tiên sử dụng hạ tầng điện toán đám mây, trung tâm dữ liệu dùng chung bảo đảm an toàn thay vì mỗi cơ quan tự đầu tư hạ tầng riêng; sử dụng mạng truyền số liệu chuyên dùng cho kết nối giữa các cơ quan.'],
            ['Sử dụng các nền tảng như thế nào?', 'Các hệ thống thông tin nên được xây dựng trên các nền tảng dùng chung như định danh và xác thực điện tử, tích hợp và chia sẻ dữ liệu, thanh toán, quản lý văn bản, hội nghị trực tuyến, giúp triển khai nhanh, đồng bộ và tiết kiệm chi phí.'],
            ['Chia sẻ dữ liệu như thế nào?', 'Dữ liệu cần được kết nối, chia sẻ qua nền tảng tích hợp, chia sẻ dữ liệu theo quy định, bảo đảm nguyên tắc người dân, doanh nghiệp chỉ cung cấp thông tin một lần cho cơ quan nhà nước. Việc chia sẻ phải tuân thủ quy định về bảo vệ dữ liệu cá nhân và an toàn thông tin.'],
            ['Cung cấp dịch vụ như thế nào?', 'Dịch vụ công trực tuyến cần được cung cấp toàn trình ở mức tối đa, thiết kế đơn giản, dễ sử dụng trên điện thoại, tái sử dụng dữ liệu đã có, cho phép theo dõi tiến độ và nhận kết quả điện tử; đồng thời lấy mức độ hài lòng của người dân làm thước đo.'],
            ['Thiết lập tổ chức, bộ máy phát triển chính phủ số như thế nào?', 'Cần có ban chỉ đạo do người đứng đầu làm trưởng ban, đơn vị chuyên trách công nghệ thông tin làm đầu mối tham mưu, đội ngũ cán bộ chuyên trách về chuyển đổi số, an toàn thông tin; đồng thời huy động chuyên gia, doanh nghiệp công nghệ tham gia.'],
            ['Làm thế nào để quản lý rủi ro khi phát triển chính phủ số?', 'Cơ quan nhà nước cần đánh giá rủi ro ngay từ khi thiết kế, xác định cấp độ an toàn hệ thống thông tin, áp dụng các biện pháp bảo vệ theo cấp độ, giám sát, ứng cứu sự cố thường xuyên; triển khai theo từng giai đoạn, thử nghiệm trước khi áp dụng rộng rãi.'],
            ['Tại sao phải làm nhanh?', 'Công nghệ và nhu cầu của người dân thay đổi rất nhanh; triển khai chậm khiến giải pháp lạc hậu ngay khi hoàn thành và làm mất cơ hội phát triển. Làm nhanh nhưng phải có kiến trúc, nền tảng chung và kiểm soát rủi ro để bảo đảm hiệu quả.'],
            ['Giải pháp đột phá là gì?', 'Giải pháp đột phá là phát triển và sử dụng các nền tảng số dùng chung, kết hợp với dữ liệu được kết nối, chia sẻ. Nền tảng giúp nhiều cơ quan cùng triển khai nhanh, đồng bộ với chi phí thấp, tạo hiệu ứng lan tỏa trên phạm vi rộng.'],
        ],
    },
    {
        key: 'nganh-linh-vuc', group: 'co-quan', title: 'Chuyển đổi số trong từng ngành, lĩnh vực như thế nào?',
        intro: 'Mục này định hướng chuyển đổi số trong các ngành, lĩnh vực ưu tiên của nền kinh tế – xã hội.',
        qa: [
            ['Chuyển đổi số trong lĩnh vực y tế như thế nào?', 'Phát triển hồ sơ sức khỏe điện tử, bệnh án điện tử, khám chữa bệnh từ xa, thanh toán viện phí không dùng tiền mặt, kết nối dữ liệu giữa các cơ sở y tế và ứng dụng dữ liệu, trí tuệ nhân tạo trong chẩn đoán, phòng, chống dịch bệnh.'],
            ['Chuyển đổi số trong lĩnh vực giáo dục như thế nào?', 'Phát triển học liệu số, nền tảng dạy và học trực tuyến, quản lý giáo dục dựa trên dữ liệu, đưa kỹ năng số vào chương trình giáo dục và tạo điều kiện để người dân học tập suốt đời.'],
            ['Chuyển đổi số trong lĩnh vực tài chính - ngân hàng như thế nào?', 'Phát triển ngân hàng số, thanh toán không dùng tiền mặt, mở tài khoản và giao dịch trực tuyến, ứng dụng dữ liệu trong đánh giá tín dụng, quản lý rủi ro; đồng thời tăng cường bảo vệ khách hàng trước gian lận, lừa đảo.'],
            ['Chuyển đổi số trong lĩnh vực nông nghiệp như thế nào?', 'Ứng dụng cảm biến, dữ liệu trong canh tác, chăn nuôi; phát triển nông nghiệp thông minh, truy xuất nguồn gốc nông sản, đưa nông sản lên sàn thương mại điện tử và cung cấp thông tin thị trường, thời tiết cho nông dân.'],
            ['Chuyển đổi số trong lĩnh vực giao thông vận tải và kho vận như thế nào?', 'Phát triển giao thông thông minh, thu phí điện tử, quản lý phương tiện, điều hành giao thông dựa trên dữ liệu, nền tảng kết nối vận tải và kho vận giúp giảm chi phí logistics.'],
            ['Chuyển đổi số trong lĩnh vực năng lượng như thế nào?', 'Ứng dụng công tơ điện tử, lưới điện thông minh, giám sát, vận hành hệ thống điện dựa trên dữ liệu, dự báo nhu cầu và hỗ trợ khách hàng sử dụng năng lượng tiết kiệm, hiệu quả.'],
            ['Chuyển đổi số trong lĩnh vực tài nguyên và môi trường như thế nào?', 'Xây dựng cơ sở dữ liệu về đất đai, tài nguyên, môi trường; quan trắc môi trường tự động; ứng dụng dữ liệu viễn thám, hệ thống thông tin địa lý trong quản lý và cung cấp dịch vụ công trực tuyến về đất đai, môi trường.'],
            ['Chuyển đổi số trong lĩnh vực sản xuất công nghiệp như thế nào?', 'Ứng dụng tự động hóa, Internet vạn vật, dữ liệu và trí tuệ nhân tạo trong sản xuất; phát triển nhà máy thông minh, quản lý chuỗi cung ứng số, nâng cao năng suất, chất lượng và khả năng tham gia chuỗi giá trị toàn cầu.'],
        ],
    },
    {
        key: 'ky-nang-so', group: 'co-quan', title: 'Đào tạo kỹ năng số như thế nào?',
        intro: 'Mục này nêu yêu cầu đào tạo kỹ năng số, nguồn nhân lực cho chính phủ số và các công cụ hỗ trợ cán bộ, công chức.',
        qa: [
            ['Tại sao cần đào tạo kỹ năng số?', 'Con người là yếu tố quyết định thành công của chuyển đổi số. Lãnh đạo cần kỹ năng lãnh đạo chuyển đổi số, cán bộ, công chức cần kỹ năng làm việc trên môi trường số, người dân cần kỹ năng sử dụng dịch vụ số an toàn; thiếu kỹ năng số, các hệ thống dù hiện đại cũng không phát huy hiệu quả.'],
            ['Tìm kiếm nhân lực phát triển chính phủ số ở đâu?', 'Nhân lực có thể được hình thành từ đội ngũ cán bộ hiện có thông qua đào tạo, bồi dưỡng; tuyển dụng chuyên gia công nghệ; huy động doanh nghiệp công nghệ số, viện nghiên cứu, trường đại học và mạng lưới chuyên gia cùng tham gia.'],
            ['Trợ lý ảo phục vụ công chức là gì?', 'Trợ lý ảo là ứng dụng trí tuệ nhân tạo hỗ trợ công chức tra cứu văn bản, quy định, quy trình nghiệp vụ, tổng hợp thông tin và soạn thảo văn bản. Trợ lý ảo giúp lưu giữ, phổ biến tri thức nghiệp vụ, nâng cao năng suất làm việc; kết quả của trợ lý ảo cần được công chức kiểm tra trước khi sử dụng.'],
            ['Nền tảng làm việc, cộng tác trên môi trường số thế hệ mới là gì?', 'Đó là nền tảng tích hợp các công cụ trao đổi, giao việc, xử lý văn bản, họp trực tuyến và chia sẻ tài liệu, ghi nhận quá trình xử lý công việc trên môi trường số, giúp cán bộ phối hợp thuận lợi và việc bàn giao, kế thừa công việc được liền mạch.'],
        ],
    },
    {
        key: 'sau-chinh-phu-so', group: 'co-quan', title: 'Sau chính phủ số là gì?',
        intro: 'Mục này giới thiệu các cấp độ phát triển của chính phủ và xu hướng tiếp theo sau chính phủ số.',
        body: [
            'Quá trình phát triển chính phủ có thể được mô tả qua các cấp độ: chính phủ điện tử, tập trung tin học hóa và cung cấp dịch vụ công trực tuyến; chính phủ số, vận hành dựa trên dữ liệu, cung cấp dịch vụ chủ động; và chính phủ thông minh, sử dụng dữ liệu và trí tuệ nhân tạo để dự báo, đưa ra chính sách và dịch vụ phù hợp với nhu cầu của từng người dân.',
            'Các cấp độ này không nhất thiết diễn ra tuần tự. Một cơ quan có thể đồng thời triển khai các nội dung của nhiều cấp độ khác nhau, tùy theo điều kiện về thể chế, dữ liệu, hạ tầng và nhân lực.',
            'Dù ở cấp độ nào, mục tiêu xuyên suốt là phục vụ người dân, doanh nghiệp ngày càng tốt hơn, nâng cao hiệu lực, hiệu quả quản lý nhà nước và xây dựng nền hành chính công khai, minh bạch.',
        ],
    },
    // ======================= TỔNG KẾT =======================
    {
        key: 'loi-tong-ket', group: 'tong-ket', title: 'Lời tổng kết',
        intro: 'Những điểm cốt lõi rút ra từ cẩm nang.',
        body: [
            'Chuyển đổi số trước hết là chuyển đổi về nhận thức, tư duy và cách làm; công nghệ là công cụ, con người là trung tâm và là chủ thể. Chuyển đổi số là xu thế tất yếu, cần được triển khai chủ động, quyết liệt, có trọng tâm, trọng điểm.',
            'Chuyển đổi số được triển khai đồng bộ trên ba trụ cột chính phủ số, kinh tế số và xã hội số, với sự tham gia của cơ quan nhà nước, doanh nghiệp và toàn dân. Người đứng đầu giữ vai trò quyết định; dữ liệu và nền tảng số dùng chung là nền móng; bảo đảm an toàn, an ninh mạng là yêu cầu xuyên suốt.',
            'Đối với công tác xây dựng và thi hành pháp luật, chuyển đổi số giúp quy trình xây dựng chính sách, pháp luật công khai, minh bạch hơn, tạo điều kiện để người dân, doanh nghiệp tham gia góp ý, tiếp cận pháp luật thuận tiện và giám sát việc thi hành pháp luật hiệu quả hơn.',
            'Cẩm nang sẽ được tiếp tục rà soát, cập nhật để phản ánh kịp thời chủ trương, chính sách mới và thực tiễn chuyển đổi số.',
        ],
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
