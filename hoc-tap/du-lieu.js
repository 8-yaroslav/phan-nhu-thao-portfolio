// Nội dung dự phòng để mở trực tiếp và bổ sung các trường còn thiếu theo mã bài.
const hoSoGoc = {
  "about": "Tôi là sinh viên ngành Khoa học dữ liệu, quan tâm đến công nghệ,\ntoán học và khả năng ứng dụng dữ liệu trong mọi lĩnh vực.\n\nNgoài học tập, tôi yêu thích âm nhạc, yêu thích thể thao điện tử, chơi cờ vua,\nhọc ngôn ngữ và khám phá những kiến thức mới.",
  "reflection": "Quá trình thực hiện học phần là cơ hội để tôi tiếp cận và thực hành các kỹ năng cần thiết trong môi trường số. Từ việc quản lý tệp tin, tìm kiếm và đánh giá thông tin đến sử dụng các công cụ công nghệ và trí tuệ nhân tạo, mỗi nội dung đều giúp tôi hiểu rõ hơn về cách công nghệ có thể hỗ trợ quá trình học tập và làm việc.\nĐiều tôi nhận thấy rõ nhất là tầm quan trọng của khả năng tự học, tư duy phản biện và lựa chọn thông tin. Việc tiếp cận một công cụ mới không chỉ đòi hỏi khả năng sử dụng mà còn cần hiểu được mục đích, giới hạn và cách ứng dụng công cụ đó một cách phù hợp.\nTôi tự hào nhất khi có thể vận dụng những kiến thức đã học để xây dựng hồ sơ học tập cá nhân, từ việc thiết kế giao diện, tổ chức nội dung đến triển khai và quản lý trang web. Đây không chỉ là sản phẩm tổng hợp kết quả học tập mà còn là cơ hội để tôi thử nghiệm và phát triển những kỹ năng mới.\nBên cạnh những kết quả đạt được, tôi cũng gặp khó khăn trong quá trình tìm hiểu công cụ, xử lý các vấn đề kỹ thuật và tổ chức thông tin. Tuy nhiên, việc chủ động tìm kiếm giải pháp, thử nghiệm và điều chỉnh đã giúp tôi từng bước khắc phục những hạn chế đó.\nNhìn chung, học phần đã giúp tôi có cái nhìn thực tế hơn về năng lực số và vai trò của công nghệ trong học tập. Tôi xem đây là nền tảng để tiếp tục hoàn thiện kỹ năng, mở rộng kiến thức và chủ động hơn trong quá trình phát triển bản thân."
};
const baiGoc = [
  {
    "id": "bai-1",
    "module_ref": "Mục 1.4 · Bài tập 1",
    "subject": "Quản lý tệp",
    "title": "Thao tác cơ bản với tệp tin và thư mục",
    "summary": "Theo dấu hai tệp văn bản qua 12 thao tác trên Windows, từ lúc tạo thư mục đến khi khôi phục một bản sao.",
    "originalSummary": "Thiết lập cấu trúc thư mục tối ưu và quy tắc đặt tên tệp tin, kèm minh chứng trực quan. cms test",
    "oldTitle": "Thao tác cơ bản với tệp tin và thư mục",
    "pattern": "Module 01 · Digital Organization",
    "blankCode": 714982802
  },
  {
    "id": "bai-2",
    "module_ref": "Mục 2.4 · Bài tập 2",
    "subject": "Tìm kiếm học thuật",
    "title": "Tìm kiếm và đánh giá thông tin học thuật",
    "summary": "Vì sao dự đoán đúng 73,5% vẫn có thể bỏ sót toàn bộ khách hàng rời đi? Tôi đối chiếu 15 nguồn để tìm câu trả lời.",
    "originalSummary": "Thực hành tìm kiếm bằng toán tử nâng cao và đánh giá độ tin cậy của các nguồn học thuật.",
    "oldTitle": "Tìm kiếm và đánh giá thông tin học thuật",
    "pattern": "Module 02 · Academic Research",
    "blankCode": 3130227114
  },
  {
    "id": "bai-3",
    "module_ref": "Mục 3.4 · Bài tập 2",
    "subject": "Viết câu lệnh",
    "title": "Viết câu lệnh hiệu quả cho các tác vụ học tập",
    "summary": "Cùng một yêu cầu học tập, ba cách hỏi. Tôi so sánh chín lượt thử với Gemini qua bản tóm tắt, lời giải thích và đề ôn tập.",
    "originalSummary": "So sánh Prompt ban đầu và Prompt cải tiến, phân tích sự khác biệt trong kết quả đầu ra của AI.",
    "oldTitle": "Viết Prompt hiệu quả cho các tác vụ học tập",
    "pattern": "Module 03 · Prompt Engineering",
    "blankCode": 3214586216
  },
  {
    "id": "bai-4",
    "module_ref": "Mục 4.4 · Bài tập 3",
    "subject": "Hợp tác trực tuyến",
    "title": "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
    "summary": "Bảy ngày biên soạn mục an toàn thông tin cho cẩm nang tân sinh viên với Trello, Google Tài liệu và Google Drive.",
    "originalSummary": "Trình bày công cụ quản lý dự án, phân công nhiệm vụ và minh chứng phối hợp trực tuyến.",
    "oldTitle": "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
    "pattern": "Module 04 · Online Collaboration",
    "blankCode": 2695100211
  },
  {
    "id": "bai-5",
    "module_ref": "Mục 5.4 · Bài tập 2",
    "subject": "Sáng tạo nội dung",
    "title": "Sáng tạo nội dung số với sự hỗ trợ của trí tuệ nhân tạo",
    "summary": "Từ bản nháp đến đồ họa dọc trên điện thoại. Năm việc sinh viên có thể làm trước khi chia sẻ một tin lạ.",
    "originalSummary": "Trưng bày sản phẩm nội dung số hoàn thiện được hỗ trợ bởi công cụ AI tạo sinh.",
    "oldTitle": "Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung",
    "pattern": "Module 05 · Generative AI",
    "blankCode": 3377706831
  },
  {
    "id": "bai-6",
    "module_ref": "Mục 6.4 · Bài tập 4",
    "subject": "Trách nhiệm số",
    "title": "Sử dụng trí tuệ nhân tạo có trách nhiệm trong học tập và nghiên cứu",
    "summary": "Sáu nguyên tắc cá nhân rút ra khi dùng trí tuệ nhân tạo để xây dựng dàn ý và tìm từ khóa cho một bài thu hoạch.",
    "originalSummary": "Xây dựng bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm dựa trên các nghiên cứu đã thực hiện.",
    "oldTitle": "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    "pattern": "Module 06 · Responsible AI",
    "blankCode": 1240362994
  }
];
const bieuTuongGoc = [
  "/phan-nhu-thao-portfolio/uploads/—pngtree—folder-vector-icon_3725290.png",
  "/phan-nhu-thao-portfolio/uploads/noun_searchbar_6727629_-700.png",
  "/phan-nhu-thao-portfolio/uploads/noun_prompt_8486884_-700.png",
  "/phan-nhu-thao-portfolio/uploads/noun_teamwork_8116426_-700.png",
  "/phan-nhu-thao-portfolio/uploads/—pngtree—friendly-ai-assistant-robot-icon_21334634.png",
  "/phan-nhu-thao-portfolio/uploads/noun_aiethics_8368408_-700.png"
];
