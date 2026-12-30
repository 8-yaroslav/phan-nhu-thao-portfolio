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
    "summary": "Thiết lập cấu trúc thư mục tối ưu và quy tắc đặt tên tệp tin, kèm minh chứng trực quan.",
    "highlights": [
      "Tạo thư mục gốc và thư mục con theo cấu trúc phân cấp.",
      "Thực hành tạo, đổi tên, sao chép và di chuyển tệp.",
      "Phân biệt xóa vào Thùng rác, xóa vĩnh viễn và khôi phục."
    ],
    "objective": "Làm chủ thao tác quản lý tệp và thư mục có hệ thống, áp dụng quy tắc đặt tên rõ ràng.",
    "requirements": "Trình bày cấu trúc thư mục tối ưu và quy tắc đặt tên tệp đã thiết lập, kèm ảnh chụp minh họa.",
    "tools": [
      {
        "name": "Trình quản lý tệp của Windows",
        "purpose": "Quản lý ổ đĩa, thư mục và tệp tin.",
        "reason": "Công cụ mặc định để thực hành thao tác tệp."
      }
    ],
    "steps": [
      {
        "step_title": "Tạo thư mục gốc và thư mục con",
        "description": "Tạo thư mục thực hành và thư mục con bên trong.",
        "outcome": "Cây thư mục phân cấp rõ ràng."
      },
      {
        "step_title": "Tạo, đổi tên, sao chép và di chuyển",
        "description": "Thực hiện các thao tác với tệp văn bản.",
        "outcome": "Kiểm soát vị trí và tên tệp."
      },
      {
        "step_title": "Xóa và khôi phục",
        "description": "Thử xóa tệp, kiểm tra Thùng rác và khôi phục.",
        "outcome": "Phân biệt các cách xóa dữ liệu."
      }
    ],
    "result": "Bộ ảnh minh chứng các thao tác quản lý tệp và thư mục.",
    "evaluation": {
      "achievements": "Thực hiện được các thao tác quản lý tệp cơ bản.",
      "strengths": "Quy trình được minh họa bằng ảnh chụp từng bước.",
      "limitations": "Bài thực hành tập trung vào thao tác cơ bản.",
      "improvements": "Có thể mở rộng quy ước đặt tên cho dự án nhiều thư mục."
    }
  },
  {
    "id": "bai-2",
    "module_ref": "Mục 2.4 · Bài tập 2",
    "subject": "Tìm kiếm học thuật",
    "title": "Tìm kiếm và đánh giá thông tin học thuật",
    "summary": "Thực hành tìm kiếm bằng toán tử nâng cao và đánh giá độ tin cậy của các nguồn học thuật.",
    "highlights": [
      "Tìm 15 tài liệu về cách xử lý dữ liệu mất cân bằng khi dự báo khách hàng rời bỏ dịch vụ.",
      "Đánh giá độ tin cậy theo bộ tiêu chí TC1–TC5.",
      "Nhấn mạnh nguy cơ rò rỉ dữ liệu và vai trò của PR-AUC, F1."
    ],
    "objective": "Rèn kỹ năng tìm kiếm, chọn lọc, đánh giá và tổng hợp thông tin học thuật.",
    "requirements": "Tìm kiếm nguồn, đánh giá độ tin cậy, so sánh thông tin và trình bày kết luận có dẫn nguồn.",
    "tools": [
      {
        "name": "Cơ sở dữ liệu và công cụ tìm kiếm học thuật",
        "purpose": "Tìm các nghiên cứu về dữ liệu mất cân bằng và dự báo khách hàng rời bỏ.",
        "reason": "Tiếp cận tài liệu có nguồn gốc để đối chiếu."
      },
      {
        "name": "Bảng tiêu chí TC1–TC5",
        "purpose": "Đánh giá và phân loại độ tin cậy nguồn.",
        "reason": "Thống nhất cách đánh giá giữa các tài liệu."
      }
    ],
    "steps": [
      {
        "step_title": "Xác định câu hỏi nghiên cứu",
        "description": "Tập trung vào nhóm kỹ thuật xử lý mất cân bằng, yếu tố ảnh hưởng và sai sót phương pháp luận.",
        "outcome": "Phạm vi tìm kiếm rõ ràng."
      },
      {
        "step_title": "Tìm kiếm và đánh giá nguồn",
        "description": "Thu thập 15 tài liệu và chấm điểm theo TC1–TC5.",
        "outcome": "Có bảng so sánh, phân loại nguồn."
      },
      {
        "step_title": "Tổng hợp và rút ra kết luận",
        "description": "Đối chiếu các phương pháp và lưu ý nguy cơ rò rỉ dữ liệu.",
        "outcome": "Kết luận gắn với dữ liệu và thước đo."
      }
    ],
    "result": "Báo cáo tổng hợp 15 nguồn, bảng đánh giá và tài liệu tham khảo theo Harvard.",
    "evaluation": {
      "achievements": "Nhận diện được rủi ro rò rỉ dữ liệu khi lấy mẫu lại sai quy trình.",
      "strengths": "Có tiêu chí đánh giá và bảng tổng hợp nguồn.",
      "limitations": "Một số thông tin về lượt trích dẫn cần đối chiếu lại.",
      "improvements": "Có thể tái lập thử nghiệm trên bộ dữ liệu về khách hàng rời bỏ để kiểm tra kết luận."
    }
  },
  {
    "id": "bai-3",
    "module_ref": "Mục 3.4 · Bài tập 2",
    "subject": "Viết câu lệnh",
    "title": "Viết câu lệnh hiệu quả cho các tác vụ học tập",
    "summary": "So sánh câu lệnh ban đầu và câu lệnh cải tiến, phân tích sự khác biệt trong kết quả đầu ra của trí tuệ nhân tạo.",
    "highlights": [
      "So sánh ba cách viết câu lệnh khi tóm tắt bài đọc, giải thích chuỗi khối và soạn câu hỏi ôn tập về trí tuệ nhân tạo trong y tế.",
      "Áp dụng cách giao vai, kỹ thuật Feynman và thang nhận thức Bloom.",
      "Tổng kết bốn thành phần của một câu lệnh gồm bối cảnh, hành động, giới hạn và đánh giá."
    ],
    "objective": "Thực hành thiết kế và cải tiến câu lệnh để câu trả lời của trí tuệ nhân tạo phù hợp hơn với mục tiêu học tập.",
    "requirements": "So sánh câu lệnh ban đầu và câu lệnh cải tiến, ghi nhận kết quả đầu ra và rút kinh nghiệm.",
    "tools": [
      {
        "name": "Trợ lý hội thoại dùng trí tuệ nhân tạo",
        "purpose": "Thử nghiệm các phiên bản câu lệnh trên ba tác vụ.",
        "reason": "Quan sát sự thay đổi đầu ra khi thay đổi cách đặt yêu cầu."
      }
    ],
    "steps": [
      {
        "step_title": "Tóm tắt bài đọc học thuật",
        "description": "Thử nghiệm câu lệnh cho nội dung về biến đổi khí hậu.",
        "outcome": "Đối chiếu độ rõ ràng và mức độ bám sát yêu cầu."
      },
      {
        "step_title": "Giải thích khái niệm chuỗi khối",
        "description": "Sử dụng cách giải thích theo kỹ thuật Feynman và ví dụ trực quan.",
        "outcome": "Diễn giải khái niệm theo đối tượng người học."
      },
      {
        "step_title": "Tạo câu hỏi ôn tập",
        "description": "Tổ chức câu hỏi theo các mức của thang nhận thức Bloom và tổng kết cách viết câu lệnh.",
        "outcome": "Có bộ câu hỏi theo cấp độ nhận thức."
      }
    ],
    "result": "Báo cáo thực nghiệm ba tác vụ, các phiên bản câu lệnh và phần so sánh đầu ra.",
    "evaluation": {
      "achievements": "Nhận ra vai trò của ngữ cảnh, hành động, giới hạn và tiêu chí đánh giá.",
      "strengths": "Có đối chiếu nhiều phiên bản câu lệnh.",
      "limitations": "Câu trả lời của trí tuệ nhân tạo vẫn cần được kiểm chứng, nhất là số liệu và trích dẫn.",
      "improvements": "Xây dựng thư viện câu lệnh mẫu theo từng môn học."
    }
  },
  {
    "id": "bai-4",
    "module_ref": "Mục 4.4 · Bài tập 3",
    "subject": "Hợp tác trực tuyến",
    "title": "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
    "summary": "Trình bày công cụ quản lý dự án, phân công nhiệm vụ và minh chứng phối hợp trực tuyến.",
    "highlights": [
      "Phụ trách mục “An toàn thông tin cơ bản” trong cẩm nang “Tân sinh viên thích nghi số và an toàn thông tin cơ bản”.",
      "Sử dụng Trello, Google Tài liệu và Google Drive.",
      "Theo dõi nhiệm vụ, chỉnh sửa cộng tác và tổ chức kho lưu trữ."
    ],
    "objective": "Quản lý nhiệm vụ cá nhân, biên soạn nội dung và phối hợp trực tuyến trong dự án nhóm.",
    "requirements": "Trình bày vai trò, công cụ sử dụng, tiến độ và trải nghiệm khi tham gia dự án nhóm.",
    "tools": [
      {
        "name": "Trello",
        "purpose": "Theo dõi nhiệm vụ và thời hạn.",
        "reason": "Trực quan hóa tiến độ công việc."
      },
      {
        "name": "Google Tài liệu",
        "purpose": "Soạn thảo và hiệu đính nội dung cộng tác.",
        "reason": "Hỗ trợ nhận xét và theo dõi chỉnh sửa."
      },
      {
        "name": "Google Drive",
        "purpose": "Lưu trữ và chia sẻ tệp.",
        "reason": "Tổ chức tài liệu theo cấu trúc thư mục."
      }
    ],
    "steps": [
      {
        "step_title": "Ngày 1–2: Khởi tạo",
        "description": "Thiết lập bảng nhiệm vụ và cây thư mục cá nhân.",
        "outcome": "Có không gian quản lý công việc."
      },
      {
        "step_title": "Ngày 3–4: Biên soạn",
        "description": "Viết nội dung về mật khẩu mạnh, xác thực hai yếu tố và nhận diện đường dẫn giả mạo.",
        "outcome": "Hoàn thành phần nội dung được phân công."
      },
      {
        "step_title": "Ngày 5–7: Rà soát và hoàn thiện",
        "description": "Hiệu đính, chuẩn hóa phiên bản và cập nhật trạng thái nhiệm vụ.",
        "outcome": "Tài liệu được sắp xếp và bàn giao rõ ràng."
      }
    ],
    "result": "Hoàn thành phần An toàn thông tin cơ bản và báo cáo quá trình sử dụng ba công cụ.",
    "evaluation": {
      "achievements": "Chia nhỏ công việc và theo dõi tiến độ trong một tuần.",
      "strengths": "Kết hợp công cụ quản lý, biên soạn và lưu trữ.",
      "limitations": "Cần kiểm tra thường xuyên khi công cụ có giới hạn tính năng.",
      "improvements": "Thống nhất mẫu tài liệu và quy tắc phiên bản ngay từ đầu."
    }
  },
  {
    "id": "bai-5",
    "module_ref": "Mục 5.4 · Bài tập 2",
    "subject": "Sáng tạo nội dung",
    "title": "Sáng tạo nội dung số với sự hỗ trợ của trí tuệ nhân tạo",
    "summary": "Trình bày sản phẩm nội dung số và cách sử dụng công cụ trí tuệ nhân tạo trong quá trình sáng tạo.",
    "highlights": [
      "Thiết kế đồ họa hướng dẫn sinh viên nhận diện và phòng tránh tin giả trên mạng xã hội qua năm bước.",
      "Phối hợp Google Gemini, Microsoft Designer và Canva.",
      "Phân tích giới hạn của trí tuệ nhân tạo, tính minh bạch và trách nhiệm kiểm chứng."
    ],
    "objective": "Thực hành tạo nội dung số có sự hỗ trợ của trí tuệ nhân tạo và đánh giá vai trò biên tập của con người.",
    "requirements": "Trình bày quá trình tạo sản phẩm, công cụ trí tuệ nhân tạo đã dùng, sản phẩm hoàn thiện và đánh giá đạo đức.",
    "tools": [
      {
        "name": "Google Gemini",
        "purpose": "Gợi ý dàn ý và cô đọng nội dung.",
        "reason": "Hỗ trợ giai đoạn khởi tạo."
      },
      {
        "name": "Microsoft Designer",
        "purpose": "Tạo nhân vật và hình ảnh minh họa.",
        "reason": "Phác thảo tài nguyên thị giác."
      },
      {
        "name": "Canva",
        "purpose": "Hỗ trợ tách nền, mở rộng khung và dàn trang.",
        "reason": "Hoàn thiện bố cục đồ họa thông tin."
      }
    ],
    "steps": [
      {
        "step_title": "Xây dựng nội dung",
        "description": "Phát triển thông điệp thành năm bước nhận diện và phòng tránh tin giả.",
        "outcome": "Có cấu trúc nội dung để thiết kế."
      },
      {
        "step_title": "Tạo tài nguyên minh họa",
        "description": "Sử dụng công cụ tạo ảnh để xây dựng nhân vật và biểu tượng.",
        "outcome": "Có bộ hình ảnh để trình bày thông tin."
      },
      {
        "step_title": "Dàn trang và kiểm chứng",
        "description": "Biên tập bố cục, rà soát nội dung và xem xét các vấn đề đạo đức khi sử dụng trí tuệ nhân tạo.",
        "outcome": "Hoàn thiện sản phẩm truyền thông."
      }
    ],
    "result": "Đồ họa thông tin về năm bước nhận diện và phòng tránh tin giả, kèm báo cáo quá trình thực hiện.",
    "evaluation": {
      "achievements": "Kết hợp được công cụ tạo văn bản, hình ảnh và thiết kế.",
      "strengths": "Có đánh giá hạn chế của từng công cụ và vai trò chỉnh sửa cá nhân.",
      "limitations": "Trí tuệ nhân tạo có thể tạo thông tin hoặc hình ảnh thiếu chính xác, thiếu nhất quán.",
      "improvements": "Tiếp tục kiểm chứng nguồn và tinh chỉnh bố cục trước khi công bố."
    }
  },
  {
    "id": "bai-6",
    "module_ref": "Mục 6.4 · Bài tập 4",
    "subject": "Trách nhiệm số",
    "title": "Sử dụng trí tuệ nhân tạo có trách nhiệm trong học tập và nghiên cứu",
    "summary": "Xây dựng bộ nguyên tắc cá nhân về sử dụng trí tuệ nhân tạo có trách nhiệm dựa trên các nghiên cứu đã thực hiện.",
    "highlights": [
      "Trí tuệ nhân tạo hỗ trợ học tập nhưng không thay thế tư duy độc lập và bài làm của sinh viên.",
      "Phân tích ranh giới giữa hỗ trợ hợp lý và gian lận học thuật.",
      "Sáu nguyên tắc bao gồm hỏi để hiểu, kiểm chứng, minh bạch, bảo vệ dữ liệu, giữ tiếng nói cá nhân và rèn kỹ năng cốt lõi."
    ],
    "objective": "Thực hành liêm chính học thuật, bảo mật dữ liệu và minh bạch khi sử dụng trí tuệ nhân tạo.",
    "requirements": "Phân tích định hướng sử dụng trí tuệ nhân tạo, thực hiện một nhiệm vụ có hỗ trợ trí tuệ nhân tạo và trình bày bộ nguyên tắc cá nhân.",
    "tools": [
      {
        "name": "Công cụ trí tuệ nhân tạo",
        "purpose": "Gợi ý khung nội dung và từ khóa cho đề tài về chuyển đổi số và kỹ năng tự học.",
        "reason": "Công cụ hỗ trợ bước phác thảo ban đầu. Người viết chọn lọc, chỉnh sửa và kiểm chứng nội dung."
      }
    ],
    "steps": [
      {
        "step_title": "Tìm hiểu định hướng và chính sách",
        "description": "Tổng hợp định hướng sử dụng trí tuệ nhân tạo gắn với liêm chính học thuật tại VNU-HUS/ĐHQGHN.",
        "outcome": "Xác định yêu cầu minh bạch và bảo mật."
      },
      {
        "step_title": "Thực hiện nhiệm vụ có hỗ trợ trí tuệ nhân tạo",
        "description": "Dùng trí tuệ nhân tạo gợi ý khung nội dung và từ khóa, sau đó tự tìm tài liệu, chỉnh sửa và kiểm chứng.",
        "outcome": "Ghi nhận rõ phần có hỗ trợ trí tuệ nhân tạo."
      },
      {
        "step_title": "Phân tích đạo đức và xây dựng nguyên tắc",
        "description": "Phân biệt hỗ trợ hợp lý với làm thay và xây dựng sáu nguyên tắc cá nhân.",
        "outcome": "Có bộ nguyên tắc áp dụng trong học tập."
      }
    ],
    "result": "Báo cáo về sử dụng trí tuệ nhân tạo có trách nhiệm, kèm bộ sáu nguyên tắc cá nhân và đồ họa thông tin tổng kết.",
    "evaluation": {
      "achievements": "Phân định rõ vai trò hỗ trợ của trí tuệ nhân tạo và trách nhiệm của người học.",
      "strengths": "Có quy tắc cụ thể về kiểm chứng, minh bạch và bảo vệ dữ liệu.",
      "limitations": "Cần tiếp tục đối chiếu quy định cụ thể của từng học phần.",
      "improvements": "Ghi rõ cách mình sử dụng trí tuệ nhân tạo và kiểm chứng thông tin trong những bài sau."
    },
    "infographic": {
      "type": "ethics-grid",
      "items": [
        {
          "title": "Hỏi để hiểu",
          "text": "Dùng trí tuệ nhân tạo giải thích và gợi ý, không nhờ làm thay."
        },
        {
          "title": "Kiểm chứng",
          "text": "Đối chiếu thông tin với nguồn đáng tin cậy."
        },
        {
          "title": "Minh bạch",
          "text": "Khai báo phần có hỗ trợ trí tuệ nhân tạo theo quy định."
        },
        {
          "title": "Bảo vệ dữ liệu",
          "text": "Không nhập dữ liệu cá nhân hoặc tài liệu nội bộ."
        },
        {
          "title": "Giữ tiếng nói cá nhân",
          "text": "Tự diễn đạt và chịu trách nhiệm về bài làm."
        },
        {
          "title": "Rèn kỹ năng cốt lõi",
          "text": "Tự đọc, tự lập luận và tự giải quyết vấn đề."
        }
      ]
    }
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
