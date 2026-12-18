/**
 * ============================================================================
 * SỬ QUEST - TỆP DỮ LIỆU KIẾN THỨC & NGÂN HÀNG CÂU HỎI (v3.0.3)
 * ============================================================================
 * File này tách riêng phần KIẾN THỨC BÀI HỌC và NGÂN HÀNG CÂU HỎI khỏi file
 * giao diện su-quest-v3.0.3.html để bạn dễ dàng quản lý và thêm nhiều câu hỏi mới.
 *
 * HƯỚNG DẪN NHANH KHI CHỈNH SỬA / THÊM CÂU HỎI:
 * 1. Luôn giữ file "su-quest-data.js" CÙNG THƯ MỤC với "su-quest-v3.0.3.html"
 *    (cả khi mở offline trên máy tính bằng trình duyệt lẫn khi up lên GitHub).
 * 2. Để thêm câu hỏi mới: kéo xuống mục 3 ("questionBank"), tìm đúng mã bài
 *    (ví dụ: "l91", "l101", "l111"...) rồi THÊM VÀO CUỐI danh sách của bài đó
 *    (hoặc ghi thêm "uid": "ma-duy-nhat") để không làm lệch lịch sử Ôn lỗi sai.
 * 3. Các dạng câu hỏi ("type") được hỗ trợ:
 *    - "mcq"   : Trắc nghiệm 1 đáp án đúng (options: [...], answer: 0)
 *    - "tf"    : Đúng / Sai 1 nhận định (answer: true hoặc false)
 *    - "tfset" : Đúng / Sai 4 nhận định (source?: "...", statements: [{ text, answer }])
 *    - "multi" : Chọn nhiều đáp án (options: [...], answer: [0, 2])
 *    - "fill"  : Điền đáp án (answers: ["đáp án 1", "đáp án 2"])
 *    - "order" : Sắp xếp thứ tự (items: [...], answer: [0, 1, 2, 3])
 *    - "match" : Ghép cặp (pairs: [["vế trái", "vế phải"], ...])
 * ============================================================================
 */
(function (global) {
  "use strict";

  /* ==========================================================================
     1. DANH SÁCH CHỦ ĐỀ / PHẦN HỌC (UNITS)
     ========================================================================== */
  const units = [
    {
      "id": "u91",
      "book": 9,
      "title": "Bảo vệ biên giới Tây Nam",
      "subtitle": "Bối cảnh, cuộc đấu tranh và kết quả",
      "icon": "🛡️",
      "color": "#e9a83a"
    },
    {
      "id": "u92",
      "book": 9,
      "title": "Biên giới phía Bắc & Biển Đông",
      "subtitle": "Bảo vệ chủ quyền và toàn vẹn lãnh thổ",
      "icon": "🧭",
      "color": "#4f8bdc"
    },
    {
      "id": "u93",
      "book": 9,
      "title": "Ý nghĩa và bài học lịch sử",
      "subtitle": "Từ sự kiện đến nhận thức lịch sử",
      "icon": "🌟",
      "color": "#8b79d7"
    },
    {
      "id": "u101",
      "book": 10,
      "title": "Giai đoạn 1986–1995",
      "subtitle": "Khởi đầu công cuộc Đổi mới",
      "icon": "🌱",
      "color": "#37b58b"
    },
    {
      "id": "u102",
      "book": 10,
      "title": "Giai đoạn 1996–2006",
      "subtitle": "Công nghiệp hóa, hiện đại hóa và hội nhập",
      "icon": "🏭",
      "color": "#e58c52"
    },
    {
      "id": "u103",
      "book": 10,
      "title": "Giai đoạn 2006 đến nay",
      "subtitle": "Hội nhập quốc tế sâu rộng",
      "icon": "🌐",
      "color": "#4e91b6"
    },
    {
      "id": "u111",
      "book": 11,
      "title": "Thành tựu của công cuộc Đổi mới",
      "subtitle": "Kinh tế, chính trị, văn hóa, xã hội và đối ngoại",
      "icon": "🏅",
      "color": "#d99b39"
    },
    {
      "id": "u112",
      "book": 11,
      "title": "Bài học kinh nghiệm",
      "subtitle": "Những nguyên tắc và cách làm có giá trị lâu dài",
      "icon": "🧠",
      "color": "#8b79d7"
    }
  ];

  /* ==========================================================================
     2. KIẾN THỨC BÀI HỌC (MỤC TIÊU, GHI NHỚ, FLASHCARD, DÒNG THỜI GIAN)
        * Lưu ý: Câu hỏi luyện tập của từng bài nằm ở mục 3 (questionBank).
     ========================================================================== */
  const lessons = [
    {
      "id": "l91",
      "book": 9,
      "unit": "u91",
      "title": "Bối cảnh sau tháng 4-1975",
      "subtitle": "Vì sao nhiệm vụ bảo vệ Tổ quốc vẫn đặt ra?",
      "icon": "🗺️",
      "notes": [
        "Bối cảnh thế giới: xu thế hoà hoãn Đông – Tây tiếp tục diễn ra, nhưng bất ổn và xung đột vẫn xuất hiện ở nhiều nơi; quan hệ giữa các nước lớn chứa đựng những yếu tố phức tạp.",
        "Bối cảnh trong nước: sau tháng 4-1975, đất nước thống nhất và đi lên chủ nghĩa xã hội, nhưng kinh tế – xã hội gặp nhiều khó khăn; Việt Nam còn bị Mỹ bao vây, cấm vận.",
        "Quan hệ giữa Việt Nam với Trung Quốc và Cam-pu-chia xuất hiện nhiều dấu hiệu bất ổn. Ở biên giới Tây Nam, chính quyền Pôn Pốt có những hành động khiêu khích, xâm phạm lãnh thổ Việt Nam.",
        "Vì vậy, nhiệm vụ bảo vệ Tổ quốc tiếp tục đặt ra trong khi Việt Nam đồng thời phải khắc phục hậu quả chiến tranh, ổn định đời sống và xây dựng đất nước."
      ],
      "keys": [
        "Thế giới: hoà hoãn Đông – Tây nhưng xung đột, bất ổn vẫn còn.",
        "Trong nước: thống nhất nhưng kinh tế – xã hội khó khăn, bị bao vây, cấm vận.",
        "Quan hệ với Trung Quốc và Cam-pu-chia có dấu hiệu bất ổn."
      ],
      "cards": [
        [
          "Thế giới",
          "Hoà hoãn Đông – Tây; bất ổn và xung đột vẫn diễn ra; quan hệ nước lớn phức tạp."
        ],
        [
          "Trong nước",
          "Đất nước thống nhất, đi lên CNXH nhưng kinh tế – xã hội khó khăn; bị Mỹ bao vây, cấm vận."
        ],
        [
          "Quan hệ khu vực",
          "Quan hệ Việt Nam – Trung Quốc và Việt Nam – Cam-pu-chia có nhiều dấu hiệu bất ổn."
        ]
      ],
      "timeline": [
        [
          "4/1975",
          "Đất nước thống nhất sau Đại thắng mùa Xuân 1975."
        ],
        [
          "Sau 1975",
          "Việt Nam vừa xây dựng đất nước, vừa phải bảo vệ chủ quyền và toàn vẹn lãnh thổ."
        ]
      ]
    },
    {
      "id": "l92",
      "book": 9,
      "unit": "u91",
      "title": "Hai giai đoạn đấu tranh bảo vệ biên giới Tây Nam",
      "subtitle": "Từ cuộc tiến công ở An Giang đến ngày 7-1-1979",
      "icon": "🛡️",
      "notes": [
        "Sau khi lên nắm quyền tháng 4-1975, chính quyền Pôn Pốt phát động chiến tranh xâm lược biên giới Tây Nam Việt Nam. Từ tháng 5-1975, quân Pôn Pốt liên tiếp khiêu khích, xâm phạm lãnh thổ, trong đó có việc đánh chiếm Phú Quốc, Thổ Chu và xâm nhập nhiều khu vực biên giới đất liền.",
        "Ngày 30-4-1977, quân Pôn Pốt mở cuộc tiến công dọc tuyến biên giới tỉnh An Giang. Đây là mốc mở đầu giai đoạn 1 trong cuộc đấu tranh bảo vệ biên giới Tây Nam.",
        "Giai đoạn 1 (30-4-1977 đến 5-1-1978): quân Pôn Pốt tiến công dọc tuyến biên giới, tàn sát dân thường. Quân dân Việt Nam tổ chức lực lượng vũ trang đánh lui quân địch; Đảng và Nhà nước đồng thời nỗ lực hoạt động ngoại giao, tìm giải pháp hoà bình.",
        "Giai đoạn 2 (6-1-1978 đến 7-1-1979): quân Pôn Pốt xâm lược trên toàn tuyến biên giới Tây Nam. Ngày 22-12-1978, Pôn Pốt huy động 19 sư đoàn bộ binh cùng nhiều đơn vị pháo binh, xe tăng tiến công quy mô lớn vào Tây Ninh. Quân dân Việt Nam thực hiện quyền tự vệ chính đáng, mở cuộc tổng phản công, làm tan rã đại bộ phận quân chủ lực đối phương.",
        "Theo yêu cầu của Mặt trận Đoàn kết dân tộc cứu nước Cam-pu-chia, quân tình nguyện Việt Nam cùng quân dân Cam-pu-chia đánh đổ chính quyền Pôn Pốt. Ngày 7-1-1979, Thủ đô Phnôm Pênh được giải phóng.",
        "Phân biệt ba mốc: 30-4-1977 – Pôn Pốt tiến công An Giang; 22-12-1978 – tiến công lớn vào Tây Ninh; 7-1-1979 – Phnôm Pênh được giải phóng."
      ],
      "keys": [
        "Giai đoạn 1: 30-4-1977 → 5-1-1978; chiến đấu bảo vệ biên giới kết hợp ngoại giao.",
        "Giai đoạn 2: 6-1-1978 → 7-1-1979; chiến tranh mở rộng, tổng phản công và phối hợp giúp nhân dân Cam-pu-chia.",
        "22-12-1978: tiến công lớn vào Tây Ninh; 7-1-1979: giải phóng Phnôm Pênh."
      ],
      "cards": [
        [
          "Tháng 5-1975",
          "Pôn Pốt khiêu khích, xâm phạm lãnh thổ; đánh chiếm Phú Quốc, Thổ Chu và xâm nhập biên giới đất liền."
        ],
        [
          "30-4-1977",
          "Tiến công dọc tuyến biên giới tỉnh An Giang; mở đầu giai đoạn 1."
        ],
        [
          "Giai đoạn 1",
          "30-4-1977 – 5-1-1978: đánh lui quân địch và kiên trì ngoại giao tìm giải pháp hoà bình."
        ],
        [
          "Giai đoạn 2",
          "6-1-1978 – 7-1-1979: Pôn Pốt xâm lược toàn tuyến; Việt Nam tổng phản công."
        ],
        [
          "22-12-1978",
          "Pôn Pốt tiến công quy mô lớn vào Tây Ninh."
        ],
        [
          "7-1-1979",
          "Phnôm Pênh được giải phóng."
        ]
      ],
      "timeline": [
        [
          "4/1975",
          "Chính quyền Pôn Pốt lên nắm quyền tại Campuchia; quan hệ biên giới Tây Nam xuất hiện căng thẳng."
        ],
        [
          "1977–1978",
          "Các hành động gây hấn, xâm phạm và tiến công của chính quyền Pôn Pốt mở rộng."
        ],
        [
          "30/4/1977",
          "Quân Pôn Pốt tiến công dọc phần lớn tuyến biên giới tỉnh An Giang ngày nay."
        ],
        [
          "30/4/1977–5/1/1978",
          "Giai đoạn 1: chiến đấu bảo vệ biên giới, kết hợp hoạt động ngoại giao."
        ],
        [
          "6/1/1978–7/1/1979",
          "Giai đoạn 2: chiến tranh xâm lược mở rộng; Việt Nam phản công tự vệ và phối hợp với lực lượng cách mạng Campuchia."
        ],
        [
          "22/12/1978",
          "Pôn Pốt tiến công quy mô lớn vào Tây Ninh; quân dân Việt Nam thực hiện quyền tự vệ chính đáng và phản công."
        ],
        [
          "7/1/1979",
          "Phôm Pênh được giải phóng."
        ]
      ]
    },
    {
      "id": "l93",
      "book": 9,
      "unit": "u91",
      "title": "Kết quả và tác động ở Campuchia",
      "subtitle": "Bảo vệ biên giới và quan hệ láng giềng",
      "icon": "🤝",
      "notes": [
        "**Việt Nam:** bảo vệ chủ quyền và an ninh biên giới Tây Nam.",
        "**Campuchia:** phối hợp với lực lượng cách mạng, đánh đổ chính quyền Pôn Pốt.",
        "**7-1-1979:** Phnôm Pênh được giải phóng; tạo điều kiện để nhân dân Campuchia thoát khỏi chế độ diệt chủng, khôi phục đất nước."
      ],
      "keys": [
        "Phân biệt **mục tiêu trực tiếp** của Việt Nam với **tác động đối với Campuchia**.",
        "**7-1-1979:** mốc giải phóng Phnôm Pênh."
      ],
      "cards": [
        [
          "Với Việt Nam",
          "Bảo vệ chủ quyền và an ninh biên giới Tây Nam."
        ],
        [
          "Với Campuchia",
          "Góp phần chấm dứt chế độ Khmer Đỏ và tạo điều kiện phục hồi đất nước."
        ],
        [
          "Góc nhìn lịch sử",
          "Không đồng nhất các mục tiêu quân sự, nhân đạo và ngoại giao."
        ]
      ],
      "timeline": [
        [
          "7/1/1979",
          "Thủ đô Phôm Pênh được giải phóng."
        ]
      ]
    },
    {
      "id": "l94",
      "book": 9,
      "unit": "u92",
      "title": "Chiến đấu bảo vệ biên giới phía Bắc",
      "subtitle": "Mốc 17-2-1979 và bối cảnh kéo dài",
      "icon": "⛰️",
      "notes": [
        "Từ giữa năm 1975, quan hệ Việt Nam – Trung Quốc dần trở nên căng thẳng. Trung Quốc đơn phương chấm dứt viện trợ kinh tế, kĩ thuật, đồng thời có hành động khiêu khích và xâm phạm khu vực biên giới phía Bắc Việt Nam.",
        "Sáng 17-2-1979, hàng chục vạn quân Trung Quốc tiến công dọc tuyến biên giới phía Bắc dài hơn 1 000 km, từ Móng Cái (Quảng Ninh) đến Phong Thổ (Lai Châu). Quân dân Việt Nam, trực tiếp là quân dân sáu tỉnh biên giới phía Bắc, đứng lên chiến đấu.",
        "Nhiều trận chiến diễn ra quyết liệt ở Lạng Sơn, Cao Bằng, Lào Cai…, làm thất bại mục tiêu “đánh nhanh, thắng nhanh” của quân đội Trung Quốc.",
        "Trước cuộc chiến đấu ngoan cường của quân dân Việt Nam và sự phản đối mạnh mẽ của dư luận, Trung Quốc tuyên bố rút quân từ ngày 5-3-1979. Tuy nhiên, tình hình biên giới tiếp tục căng thẳng đến cuối năm 1989, đặc biệt tại Vị Xuyên (Hà Giang).",
        "Cần phân biệt: 17-2-1979 là ngày mở đầu cuộc tiến công; 5-3-1979 là ngày Trung Quốc tuyên bố rút quân; cuối năm 1989 mới là mốc tình hình căng thẳng trên tuyến biên giới kéo dài đến."
      ],
      "keys": [
        "17-2-1979: hàng chục vạn quân Trung Quốc tiến công trên tuyến biên giới dài hơn 1 000 km.",
        "Quân dân sáu tỉnh biên giới chiến đấu, làm thất bại mục tiêu “đánh nhanh, thắng nhanh”.",
        "5-3-1979: tuyên bố rút quân; căng thẳng kéo dài đến cuối năm 1989, nổi bật ở Vị Xuyên."
      ],
      "cards": [
        [
          "17-2-1979",
          "Mở đầu cuộc tiến công trên tuyến biên giới phía Bắc."
        ],
        [
          "Phạm vi",
          "Tuyến biên giới dài hơn 1 000 km, từ Móng Cái đến Phong Thổ; quân dân sáu tỉnh trực tiếp chiến đấu."
        ],
        [
          "5-3-1979",
          "Trung Quốc tuyên bố rút quân."
        ],
        [
          "Cuối năm 1989",
          "Căng thẳng trên tuyến biên giới kéo dài đến thời điểm này; Vị Xuyên là địa bàn đặc biệt quyết liệt."
        ]
      ],
      "timeline": [
        [
          "Giữa năm 1975",
          "Quan hệ Việt Nam – Trung Quốc dần căng thẳng; xuất hiện hành động khiêu khích và xâm phạm biên giới."
        ],
        [
          "17/2/1979",
          "Trung Quốc tấn công dọc tuyến biên giới phía Bắc."
        ],
        [
          "5/3/1979",
          "Trung Quốc tuyên bố rút quân."
        ],
        [
          "1984–1989",
          "Mặt trận Vị Xuyên diễn ra ác liệt."
        ],
        [
          "Cuối 1989",
          "Tình hình căng thẳng trên tuyến biên giới phía Bắc kéo dài đến cuối năm 1989."
        ]
      ]
    },
    {
      "id": "l95",
      "book": 9,
      "unit": "u92",
      "title": "Bảo vệ chủ quyền Biển Đông",
      "subtitle": "Chủ quyền, chứng cứ và giải pháp hòa bình",
      "icon": "🌊",
      "notes": [
        "Sau Đại thắng mùa Xuân 1975, Nhà nước Cộng hoà xã hội chủ nghĩa Việt Nam quản lí toàn bộ lãnh thổ đất nước, trong đó có hai quần đảo Hoàng Sa và Trường Sa.",
        "Ngày 12-5-1977, Chính phủ ra Tuyên bố về lãnh hải, vùng tiếp giáp, vùng đặc quyền kinh tế và thềm lục địa Việt Nam. Năm 1994, Việt Nam là quốc gia thứ 63 phê chuẩn Công ước Liên hợp quốc về Luật Biển năm 1982 (UNCLOS), trước khi Công ước có hiệu lực vào tháng 12-1994.",
        "Năm 1982, Chính phủ thành lập huyện Hoàng Sa (khi đó thuộc tỉnh Quảng Nam – Đà Nẵng) và huyện Trường Sa (khi đó trực thuộc tỉnh Đồng Nai, nay thuộc tỉnh Khánh Hoà). Năm 2007, thành lập thị trấn Trường Sa cùng hai xã đảo Song Tử Tây và Sinh Tồn trực thuộc huyện Trường Sa.",
        "Tháng 3-1988, lực lượng Trung Quốc tấn công các đảo Gạc Ma, Cô Lin và Len Đao thuộc quần đảo Trường Sa. Trong cuộc chiến đấu bảo vệ biển đảo, nhiều chiến sĩ Hải quân Việt Nam đã anh dũng hi sinh. Chính phủ Việt Nam thông báo sự việc với Liên hợp quốc, gửi công hàm phản đối và đề nghị thương lượng, giải quyết tranh chấp bằng biện pháp hoà bình. Việt Nam cũng triển khai các hoạt động thực thi chủ quyền phù hợp như nghiên cứu, khảo sát, xây dựng công trình và đưa dân ra sinh sống trên các đảo. Trong giải quyết tranh chấp, Việt Nam kiên quyết, kiên trì sử dụng biện pháp phù hợp với luật pháp quốc tế, bảo vệ chủ quyền và lợi ích quốc gia, đồng thời giữ gìn hoà bình, ổn định.",
        "Năm 2012, Quốc hội thông qua Luật Biển Việt Nam, tạo cơ sở pháp lí quan trọng cho việc quản lí, bảo vệ biển đảo và phát triển kinh tế biển. Việt Nam cũng thúc đẩy thực hiện Tuyên bố về ứng xử của các bên ở Biển Đông (DOC)."
      ],
      "keys": [
        "12-5-1977: Tuyên bố về các vùng biển Việt Nam.",
        "1982: thành lập huyện Hoàng Sa và huyện Trường Sa; 1994: phê chuẩn UNCLOS 1982.",
        "2007: thành lập thị trấn Trường Sa, xã Song Tử Tây và xã Sinh Tồn.",
        "Tháng 3-1988: Trung Quốc tấn công Gạc Ma, Cô Lin, Len Đao; Việt Nam phản đối và đề nghị giải quyết hoà bình.",
        "2012: Quốc hội thông qua Luật Biển Việt Nam; kiên trì biện pháp hoà bình, phù hợp luật pháp quốc tế."
      ],
      "cards": [
        [
          "12-5-1977",
          "Tuyên bố về lãnh hải, vùng tiếp giáp, vùng đặc quyền kinh tế và thềm lục địa."
        ],
        [
          "1982",
          "Thành lập huyện Hoàng Sa và huyện Trường Sa."
        ],
        [
          "1994",
          "Việt Nam phê chuẩn UNCLOS 1982, là quốc gia thứ 63."
        ],
        [
          "2007",
          "Thành lập thị trấn Trường Sa, xã Song Tử Tây và xã Sinh Tồn."
        ],
        [
          "Tháng 3-1988",
          "Trung Quốc tấn công Gạc Ma, Cô Lin, Len Đao; Việt Nam thông báo Liên hợp quốc, phản đối và đề nghị thương lượng hoà bình."
        ],
        [
          "2012",
          "Thông qua Luật Biển Việt Nam."
        ],
        [
          "Nguyên tắc",
          "Kiên quyết, kiên trì; giải quyết tranh chấp bằng biện pháp phù hợp luật pháp quốc tế, giữ hoà bình và ổn định."
        ]
      ],
      "timeline": [
        [
          "Sau 1975",
          "Nhà nước Việt Nam quản lí toàn bộ lãnh thổ đất nước, trong đó có quần đảo Hoàng Sa và quần đảo Trường Sa."
        ],
        [
          "12/5/1977",
          "Tuyên bố về lãnh hải, vùng tiếp giáp, vùng đặc quyền kinh tế và thềm lục địa."
        ],
        [
          "1982",
          "Thành lập huyện đảo Hoàng Sa và huyện đảo Trường Sa."
        ],
        [
          "3/1988",
          "Cuộc chiến đấu bảo vệ Gạc Ma, Cô Lin, Len Đao."
        ],
        [
          "1994",
          "Việt Nam phê chuẩn UNCLOS 1982."
        ],
        [
          "2007",
          "Thành lập thị trấn Trường Sa, xã Song Tử Tây và xã Sinh Tồn."
        ],
        [
          "2012",
          "Quốc hội thông qua Luật Biển Việt Nam."
        ]
      ]
    },
    {
      "id": "l96",
      "book": 9,
      "unit": "u92",
      "title": "So sánh các mặt trận bảo vệ Tổ quốc",
      "subtitle": "Phân biệt bối cảnh, mốc thời gian và phương thức",
      "icon": "🧩",
      "notes": [
        "Ba nội dung trong Bài 9 gồm cuộc đấu tranh bảo vệ biên giới Tây Nam, cuộc chiến đấu bảo vệ biên giới phía Bắc và cuộc đấu tranh bảo vệ chủ quyền quốc gia trên Biển Đông. Cả ba đều thuộc nhiệm vụ bảo vệ Tổ quốc sau tháng 4-1975 nhưng có bối cảnh và phương thức đấu tranh khác nhau.",
        "Biên giới Tây Nam: Pôn Pốt xâm phạm lãnh thổ; cuộc đấu tranh trải qua hai giai đoạn 30-4-1977 – 5-1-1978 và 6-1-1978 – 7-1-1979; ngày 7-1-1979, Phnôm Pênh được giải phóng.",
        "Biên giới phía Bắc: cuộc tiến công bắt đầu ngày 17-2-1979; Trung Quốc tuyên bố rút quân ngày 5-3-1979, nhưng căng thẳng kéo dài đến cuối năm 1989, đặc biệt ở Vị Xuyên.",
        "Biển Đông: các mốc đáng nhớ gồm Tuyên bố về các vùng biển (1977), thành lập huyện đảo (1982), sự kiện Gạc Ma – Cô Lin – Len Đao (3-1988), phê chuẩn UNCLOS (1994), tổ chức hành chính Trường Sa (2007) và Luật Biển Việt Nam (2012). Việt Nam bảo vệ chủ quyền, quyền và lợi ích hợp pháp bằng hoạt động thực tiễn, cơ sở pháp lí, ngoại giao và biện pháp hoà bình phù hợp luật pháp quốc tế.",
        "Khi so sánh, không được đồng nhất các sự kiện: chiến đấu ở biên giới trên bộ có những diễn biến quân sự cụ thể; đấu tranh trên Biển Đông nhấn mạnh quá trình thực thi chủ quyền, pháp lí, ngoại giao và giữ gìn hoà bình."
      ],
      "keys": [
        "Tây Nam: hai giai đoạn; kết thúc mốc chính 7-1-1979.",
        "Phía Bắc: 17-2-1979; căng thẳng kéo dài đến cuối 1989, nhất là Vị Xuyên.",
        "Biển Đông: thực thi chủ quyền, pháp lí, ngoại giao và biện pháp hoà bình."
      ],
      "cards": [
        [
          "Tây Nam",
          "30-4-1977 – 7-1-1979; hai giai đoạn."
        ],
        [
          "Phía Bắc",
          "17-2-1979; căng thẳng kéo dài đến cuối năm 1989."
        ],
        [
          "Biển Đông",
          "Tuyên bố biển 1977; huyện đảo 1982; sự kiện tháng 3-1988; UNCLOS 1994; tổ chức hành chính 2007; Luật Biển 2012."
        ]
      ],
      "timeline": [
        [
          "30/4/1977",
          "Cuộc đấu tranh bảo vệ biên giới Tây Nam bắt đầu; quân Pôn Pốt tiến công dọc tuyến biên giới An Giang."
        ],
        [
          "12/5/1977",
          "Việt Nam ra Tuyên bố về các vùng biển."
        ],
        [
          "30/4/1977–7/1/1979",
          "Thời gian diễn ra cuộc đấu tranh bảo vệ biên giới Tây Nam qua hai giai đoạn."
        ],
        [
          "7/1/1979",
          "Phôm Pênh được giải phóng."
        ],
        [
          "17/2/1979",
          "Cuộc tiến công ở biên giới phía Bắc bắt đầu."
        ],
        [
          "5/3/1979",
          "Trung Quốc tuyên bố rút quân."
        ],
        [
          "1982",
          "Thành lập huyện đảo Hoàng Sa và huyện đảo Trường Sa."
        ],
        [
          "1984–1989",
          "Mặt trận Vị Xuyên là địa bàn chiến đấu ác liệt trên tuyến biên giới phía Bắc."
        ],
        [
          "3/1988",
          "Cuộc chiến đấu bảo vệ Gạc Ma, Cô Lin, Len Đao."
        ],
        [
          "Cuối 1989",
          "Tình hình căng thẳng trên tuyến biên giới phía Bắc kéo dài đến cuối năm 1989."
        ],
        [
          "1994",
          "Việt Nam phê chuẩn UNCLOS 1982."
        ],
        [
          "2007",
          "Thành lập thị trấn Trường Sa và hai xã đảo Song Tử Tây, Sinh Tồn."
        ],
        [
          "2012",
          "Quốc hội thông qua Luật Biển Việt Nam."
        ]
      ]
    },
    {
      "id": "l97",
      "book": 9,
      "unit": "u93",
      "title": "Ý nghĩa lịch sử của cuộc đấu tranh",
      "subtitle": "Bảo vệ chủ quyền và giữ gìn hòa bình",
      "icon": "🏅",
      "notes": [
        "Cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4-1975 góp phần bảo vệ vững chắc Tổ quốc xã hội chủ nghĩa và cuộc sống của nhân dân.",
        "Các cuộc đấu tranh khẳng định ý chí độc lập, tự chủ, tinh thần đại đoàn kết dân tộc và tinh thần đoàn kết quốc tế trong sáng của nhân dân Việt Nam.",
        "Những thắng lợi và hoạt động bảo vệ chủ quyền tạo điều kiện thuận lợi cho công cuộc xây dựng đất nước, để lại nhiều bài học kinh nghiệm cho sự nghiệp xây dựng và bảo vệ Tổ quốc trong tương lai.",
        "Các cuộc đấu tranh còn góp phần bảo vệ hoà bình, ổn định ở khu vực châu Á và trên thế giới."
      ],
      "keys": [
        "Bảo vệ Tổ quốc và cuộc sống nhân dân.",
        "Khẳng định ý chí độc lập, tự chủ; đại đoàn kết dân tộc và đoàn kết quốc tế.",
        "Tạo điều kiện xây dựng đất nước; để lại bài học; góp phần bảo vệ hoà bình, ổn định khu vực và thế giới."
      ],
      "cards": [
        [
          "Bảo vệ",
          "Tổ quốc xã hội chủ nghĩa và cuộc sống nhân dân."
        ],
        [
          "Khẳng định",
          "Ý chí độc lập, tự chủ; đại đoàn kết dân tộc và đoàn kết quốc tế."
        ],
        [
          "Tạo điều kiện",
          "Thuận lợi cho xây dựng đất nước."
        ],
        [
          "Giá trị lâu dài",
          "Bài học cho tương lai; góp phần bảo vệ hoà bình, ổn định khu vực và thế giới."
        ]
      ],
      "timeline": [
        [
          "4/1975",
          "Đất nước thống nhất, bước vào giai đoạn vừa xây dựng vừa bảo vệ Tổ quốc."
        ],
        [
          "1977–1979",
          "Thắng lợi của cuộc đấu tranh bảo vệ biên giới Tây Nam và phối hợp giúp nhân dân Cam-pu-chia."
        ],
        [
          "1979–1989",
          "Cuộc chiến đấu kiên cường giữ vững chủ quyền biên giới phía Bắc."
        ],
        [
          "1977–2012",
          "Khẳng định và thực thi chủ quyền trên Biển Đông bằng cơ sở lịch sử, pháp lí và hoạt động thực tiễn."
        ]
      ]
    },
    {
      "id": "l98",
      "book": 9,
      "unit": "u93",
      "title": "Bài học từ các cuộc kháng chiến",
      "subtitle": "Đoàn kết, chủ động và kết hợp sức mạnh",
      "icon": "🧭",
      "notes": [
        "Bài học 1 – Không ngừng phát huy tinh thần yêu nước của các tầng lớp nhân dân: tinh thần yêu nước tạo nên sức mạnh tổng hợp trong đấu tranh giành độc lập và bảo vệ Tổ quốc; ngày nay cần giáo dục thế hệ trẻ nhận thức và phát huy tinh thần ấy.",
        "Bài học 2 – Củng cố, tăng cường khối đại đoàn kết toàn dân: đoàn kết là nguồn sức mạnh lớn; các tổ chức mặt trận có vai trò quan trọng trong tập hợp, củng cố khối đại đoàn kết.",
        "Bài học 3 – Kết hợp sức mạnh dân tộc với sức mạnh thời đại, kết hợp chặt chẽ hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc. Sức mạnh dân tộc giữ vai trò quyết định; xây dựng đất nước vững mạnh tạo tiềm lực cho quốc phòng, an ninh và ngược lại.",
        "Bài học 4 – Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân. Cần tiếp tục phát triển nghệ thuật quân sự phù hợp với tiến bộ khoa học – công nghệ, xây dựng thế trận quốc phòng toàn dân và chiến lược bảo vệ Tổ quốc từ sớm, từ xa."
      ],
      "keys": [
        "Phát huy tinh thần yêu nước của mọi tầng lớp nhân dân.",
        "Củng cố, tăng cường khối đại đoàn kết toàn dân.",
        "Kết hợp sức mạnh dân tộc với sức mạnh thời đại; gắn xây dựng với bảo vệ Tổ quốc.",
        "Phát triển sáng tạo nghệ thuật chiến tranh nhân dân; xây dựng nền quốc phòng toàn dân."
      ],
      "cards": [
        [
          "Bài học 1",
          "Phát huy tinh thần yêu nước."
        ],
        [
          "Bài học 2",
          "Củng cố, tăng cường đại đoàn kết toàn dân."
        ],
        [
          "Bài học 3",
          "Kết hợp sức mạnh dân tộc – thời đại; xây dựng đi đôi với bảo vệ Tổ quốc."
        ],
        [
          "Bài học 4",
          "Phát triển nghệ thuật chiến tranh nhân dân; xây dựng nền quốc phòng toàn dân."
        ]
      ],
      "timeline": [
        [
          "1975–1979",
          "Phát huy tinh thần yêu nước và sức mạnh đại đoàn kết toàn dân trong bảo vệ Tổ quốc."
        ],
        [
          "1979–1989",
          "Kết hợp chặt chẽ hai nhiệm vụ chiến lược xây dựng và bảo vệ Tổ quốc."
        ],
        [
          "Từ 1986 đến nay",
          "Xây dựng nền quốc phòng toàn dân, chủ động bảo vệ Tổ quốc từ sớm, từ xa."
        ]
      ]
    },
    {
      "id": "l99",
      "book": 9,
      "unit": "u93",
      "title": "Luyện tư duy lịch sử Bài 9",
      "subtitle": "Đọc nhận định, liên hệ và khái quát",
      "icon": "🧠",
      "notes": [
        "**Mạch kiến thức:** bối cảnh → diễn biến các mặt trận → ý nghĩa → bài học.",
        "**Mốc thời gian:** luôn gắn ngày tháng với sự kiện và kết quả.",
        "**Tư liệu lịch sử:** xác định xuất xứ, bối cảnh; đối chiếu với sự kiện đã học."
      ],
      "keys": [
        "Không học mốc rời rạc: nhớ theo cặp **thời gian – sự kiện – kết quả**.",
        "Đọc tư liệu: chú ý **nguồn – bối cảnh – nội dung**."
      ],
      "cards": [
        [
          "Khung 5 bước",
          "Bối cảnh – nguyên nhân – diễn biến – kết quả – ý nghĩa."
        ],
        [
          "Đọc tư liệu",
          "Ai tạo lập? Khi nào? Trong hoàn cảnh nào? Nhằm mục đích gì?"
        ],
        [
          "Kết luận lịch sử",
          "Dựa trên chứng cứ, đối chiếu nguồn và phân biệt sự kiện với nhận định."
        ]
      ],
      "timeline": [
        [
          "4/1975",
          "Đất nước thống nhất; nhiệm vụ xây dựng đất nước gắn với bảo vệ chủ quyền và toàn vẹn lãnh thổ."
        ],
        [
          "30/4/1977",
          "Quân Pôn Pốt tấn công dọc phần lớn tuyến biên giới An Giang."
        ],
        [
          "30/4/1977–5/1/1978",
          "Giai đoạn 1 của cuộc đấu tranh bảo vệ biên giới Tây Nam: chiến đấu bảo vệ biên giới, kết hợp hoạt động ngoại giao."
        ],
        [
          "12/5/1977",
          "Chính phủ ra Tuyên bố về lãnh hải, vùng tiếp giáp, vùng đặc quyền kinh tế và thềm lục địa."
        ],
        [
          "6/1/1978–7/1/1979",
          "Giai đoạn 2: chiến tranh xâm lược mở rộng; Việt Nam phản công tự vệ và phối hợp với lực lượng cách mạng Campuchia."
        ],
        [
          "22/12/1978",
          "Pôn Pốt tiến công quy mô lớn vào Tây Ninh."
        ],
        [
          "7/1/1979",
          "Phôm Pênh được giải phóng."
        ],
        [
          "17/2/1979",
          "Trung Quốc tấn công dọc tuyến biên giới phía Bắc."
        ],
        [
          "5/3/1979",
          "Trung Quốc tuyên bố rút quân."
        ],
        [
          "1982",
          "Thành lập huyện đảo Hoàng Sa và huyện đảo Trường Sa."
        ],
        [
          "1984–1989",
          "Mặt trận Vị Xuyên diễn ra ác liệt."
        ],
        [
          "3/1988",
          "Cuộc chiến đấu bảo vệ Gạc Ma, Cô Lin, Len Đao."
        ],
        [
          "Cuối 1989",
          "Tình hình căng thẳng trên tuyến biên giới phía Bắc kéo dài đến cuối năm 1989."
        ],
        [
          "1994",
          "Việt Nam phê chuẩn UNCLOS 1982."
        ],
        [
          "2007",
          "Thành lập thị trấn Trường Sa, xã Song Tử Tây và xã Sinh Tồn."
        ],
        [
          "2012",
          "Quốc hội thông qua Luật Biển Việt Nam."
        ]
      ]
    },
    {
      "id": "l101",
      "book": 10,
      "unit": "u101",
      "title": "Bối cảnh khởi đầu Đổi mới",
      "subtitle": "Vì sao Việt Nam cần đổi mới từ năm 1986?",
      "icon": "🌱",
      "notes": [
        "**Thế giới:** xu thế cải cách; Liên Xô khủng hoảng; Trung Quốc và các nước tư bản tiến hành thay đổi.",
        "**Trong nước:** khủng hoảng kinh tế – xã hội trầm trọng, đặt ra yêu cầu Đổi mới.",
        "**Đại hội VI (12-1986):** đề ra đường lối Đổi mới toàn diện, đồng bộ; lấy kinh tế làm trọng tâm.",
        "**Bản chất:** đổi mới cách thức, bước đi và biện pháp; không thay đổi mục tiêu xã hội chủ nghĩa."
      ],
      "keys": [
        "**Đại hội VI (12-1986):** mốc đề ra đường lối Đổi mới.",
        "Đổi mới **cách làm**, không thay đổi mục tiêu xã hội chủ nghĩa."
      ],
      "cards": [
        [
          "Đại hội VI",
          "Diễn ra tháng 12-1986, đề ra đường lối Đổi mới."
        ],
        [
          "Yêu cầu đổi mới",
          "Khắc phục khủng hoảng, giải phóng sức sản xuất, cải thiện đời sống."
        ],
        [
          "Đổi mới toàn diện",
          "Trước hết tập trung đổi mới kinh tế, đồng thời từng bước đổi mới các lĩnh vực khác."
        ]
      ],
      "timeline": [
        [
          "12/1986",
          "Đại hội VI đề ra đường lối Đổi mới toàn diện, đồng bộ."
        ],
        [
          "1991",
          "Đại hội VII bổ sung, phát triển đường lối Đổi mới."
        ]
      ]
    },
    {
      "id": "l102",
      "book": 10,
      "unit": "u101",
      "title": "Nội dung Đổi mới giai đoạn 1986–1995",
      "subtitle": "Đổi mới tư duy, kinh tế và cơ chế quản lí",
      "icon": "🔧",
      "notes": [
        "Giai đoạn 1986–1995 là giai đoạn khởi đầu công cuộc Đổi mới. Đường lối Đổi mới được đề ra tại Đại hội VI (1986) và tiếp tục được bổ sung tại Đại hội VII (1991). Đổi mới không phải thay đổi mục tiêu xã hội chủ nghĩa mà là tìm quan niệm, hình thức, bước đi và biện pháp phù hợp để thực hiện mục tiêu hiệu quả hơn.",
        "Trọng tâm là đổi mới kinh tế: kiên quyết xoá bỏ cơ chế quản lí tập trung quan liêu, bao cấp; hình thành cơ chế thị trường có sự quản lí của Nhà nước; phát triển kinh tế hàng hoá theo định hướng xã hội chủ nghĩa.",
        "Xây dựng và thực hiện Ba chương trình kinh tế lớn: Lương thực – Thực phẩm, Hàng tiêu dùng, Hàng xuất khẩu. Mục tiêu là giải quyết nhu cầu thiết yếu, tăng hàng hoá và tạo nguồn thu từ xuất khẩu.",
        "Đẩy lùi, kiểm soát lạm phát; ổn định và nâng cao hiệu quả kinh tế – xã hội; bắt đầu có tích luỹ nội bộ và từng bước đưa đất nước ra khỏi khủng hoảng.",
        "Đổi mới toàn diện, đồng bộ: đổi mới kinh tế gắn với chính trị, văn hoá – xã hội; chú trọng con người, giáo dục – đào tạo và khoa học – công nghệ; đổi mới hoạt động hệ thống chính trị; đa phương hoá, đa dạng hoá đối ngoại."
      ],
      "keys": [
        "Đại hội VI (1986) đề ra Đổi mới; Đại hội VII (1991) tiếp tục bổ sung.",
        "Trọng tâm kinh tế: xoá cơ chế tập trung quan liêu, bao cấp; cơ chế thị trường có quản lí Nhà nước.",
        "Ba chương trình: Lương thực – Thực phẩm; Hàng tiêu dùng; Hàng xuất khẩu.",
        "Đổi mới toàn diện, đồng bộ; đối ngoại đa phương hoá, đa dạng hoá."
      ],
      "cards": [
        [
          "Đại hội VI – 1986",
          "Đề ra đường lối Đổi mới."
        ],
        [
          "Đại hội VII – 1991",
          "Tiếp tục bổ sung đường lối Đổi mới."
        ],
        [
          "Trọng tâm",
          "Đổi mới kinh tế, xoá cơ chế tập trung quan liêu, bao cấp."
        ],
        [
          "Ba chương trình",
          "Lương thực – Thực phẩm; Hàng tiêu dùng; Hàng xuất khẩu."
        ],
        [
          "Đối ngoại",
          "Đa phương hoá, đa dạng hoá; Việt Nam muốn là bạn với tất cả các nước."
        ]
      ],
      "timeline": [
        [
          "1986–1995",
          "Giai đoạn khởi đầu công cuộc Đổi mới."
        ],
        [
          "12/1986",
          "Đại hội VI đề ra đường lối Đổi mới."
        ],
        [
          "1991",
          "Đại hội VII bổ sung, phát triển đường lối Đổi mới."
        ]
      ]
    },
    {
      "id": "l103",
      "book": 10,
      "unit": "u101",
      "title": "Kết quả và mở rộng quan hệ 1986–1995",
      "subtitle": "Ổn định tình hình, tạo nền tảng phát triển",
      "icon": "🌤️",
      "notes": [
        "Trong giai đoạn khởi đầu, Việt Nam từng bước tháo gỡ khó khăn, kiểm soát lạm phát, khôi phục và phát triển sản xuất, cải thiện đời sống; nền kinh tế từng bước chuyển biến tích cực.",
        "Đường lối đối ngoại được điều chỉnh theo hướng đa phương hoá, đa dạng hoá, mở rộng quan hệ với các nước và tổ chức quốc tế.",
        "Năm 1991, Việt Nam bình thường hoá quan hệ với Trung Quốc. Năm 1995, Việt Nam bình thường hoá quan hệ ngoại giao với Hoa Kỳ và gia nhập ASEAN.",
        "Những chuyển biến kinh tế – xã hội và việc mở rộng quan hệ đối ngoại tạo tiền đề để Việt Nam bước sang giai đoạn đẩy mạnh công nghiệp hoá, hiện đại hoá và hội nhập kinh tế quốc tế."
      ],
      "keys": [
        "1991: bình thường hoá quan hệ Việt Nam – Trung Quốc.",
        "1995: bình thường hoá quan hệ Việt Nam – Hoa Kỳ; gia nhập ASEAN.",
        "Thành quả ban đầu tạo nền tảng cho giai đoạn 1996–2006."
      ],
      "cards": [
        [
          "1991",
          "Bình thường hoá quan hệ Việt Nam – Trung Quốc."
        ],
        [
          "1995",
          "Bình thường hoá quan hệ Việt Nam – Hoa Kỳ; gia nhập ASEAN."
        ],
        [
          "Ý nghĩa",
          "Mở rộng quan hệ quốc tế, tạo tiền đề cho giai đoạn tiếp theo."
        ]
      ],
      "timeline": [
        [
          "1986–1995",
          "Giai đoạn khởi đầu Đổi mới; từng bước mở rộng quan hệ đối ngoại."
        ],
        [
          "11/7/1995",
          "Việt Nam và Hoa Kỳ tuyên bố bình thường hóa quan hệ ngoại giao."
        ],
        [
          "28/7/1995",
          "Việt Nam gia nhập Hiệp hội các quốc gia Đông Nam Á (ASEAN)."
        ]
      ]
    },
    {
      "id": "l104",
      "book": 10,
      "unit": "u102",
      "title": "Định hướng giai đoạn 1996–2006",
      "subtitle": "Đẩy mạnh công nghiệp hóa, hiện đại hóa",
      "icon": "🏭",
      "notes": [
        "Giai đoạn 1996–2006 được xác định là thời kì đẩy mạnh công nghiệp hoá, hiện đại hoá và hội nhập kinh tế quốc tế. Đại hội VIII (1996) xác định chuyển sang thời kì mới, hướng tới xây dựng cơ sở vật chất – kĩ thuật hiện đại và cơ cấu kinh tế hợp lí.",
        "Về kinh tế: đẩy mạnh công nghiệp hoá, hiện đại hoá; tiếp tục phát triển kinh tế thị trường định hướng xã hội chủ nghĩa; đầu tư các công trình kết cấu hạ tầng, tăng tiềm lực cơ sở vật chất và công nghệ; xây dựng nền kinh tế mở, hội nhập khu vực và thế giới.",
        "Về chính trị, văn hoá – xã hội, an ninh – quốc phòng: cải cách tổ chức và hoạt động của Nhà nước pháp quyền xã hội chủ nghĩa, phát huy dân chủ, tăng cường pháp chế; coi giáo dục – đào tạo và khoa học – công nghệ là quốc sách hàng đầu; xây dựng nền văn hoá tiên tiến, đậm đà bản sắc dân tộc; giải quyết việc làm, xoá đói giảm nghèo; tăng cường quốc phòng – an ninh.",
        "Về đối ngoại: đặt trọng tâm vào chủ trương hội nhập kinh tế quốc tế và khu vực để phục vụ sự nghiệp phát triển đất nước."
      ],
      "keys": [
        "Đại hội VIII (1996): đẩy mạnh công nghiệp hoá, hiện đại hoá.",
        "Kinh tế: kinh tế thị trường định hướng XHCN, hạ tầng, công nghệ, kinh tế mở.",
        "Chính trị – xã hội: Nhà nước pháp quyền, giáo dục và khoa học là quốc sách hàng đầu, giảm nghèo, quốc phòng – an ninh.",
        "Đối ngoại: hội nhập kinh tế quốc tế và khu vực."
      ],
      "cards": [
        [
          "Mốc mở đầu",
          "Đại hội VIII năm 1996."
        ],
        [
          "Kinh tế",
          "Công nghiệp hoá – hiện đại hoá; kinh tế thị trường định hướng XHCN; hạ tầng; kinh tế mở."
        ],
        [
          "Chính trị – xã hội",
          "Nhà nước pháp quyền; giáo dục và khoa học – công nghệ; văn hoá; việc làm, giảm nghèo; quốc phòng – an ninh."
        ],
        [
          "Đối ngoại",
          "Hội nhập kinh tế quốc tế và khu vực."
        ]
      ],
      "timeline": [
        [
          "1996–2006",
          "Đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế."
        ],
        [
          "1996",
          "Đại hội VIII xác định đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước."
        ]
      ]
    },
    {
      "id": "l105",
      "book": 10,
      "unit": "u102",
      "title": "Hội nhập kinh tế quốc tế 1996–2006",
      "subtitle": "Mở rộng hợp tác và nâng cao năng lực cạnh tranh",
      "icon": "🌏",
      "notes": [
        "Giai đoạn 1996–2006, Việt Nam mở rộng quan hệ kinh tế đối ngoại và tham gia tích cực hơn vào các cơ chế hợp tác khu vực, quốc tế; trọng tâm đường lối đối ngoại là hội nhập kinh tế quốc tế và khu vực.",
        "Năm 1998, Việt Nam gia nhập Diễn đàn Hợp tác Kinh tế châu Á – Thái Bình Dương (APEC). Đây là dấu mốc mở rộng hợp tác kinh tế khu vực.",
        "Hiệp định Thương mại Việt Nam – Hoa Kỳ được kí năm 2000 và có hiệu lực năm 2001. Cần phân biệt thời điểm kí với thời điểm có hiệu lực.",
        "Hội nhập mở ra cơ hội tiếp cận thị trường, vốn và công nghệ, đồng thời tạo sức ép cạnh tranh, đòi hỏi doanh nghiệp và nền kinh tế nâng cao chất lượng, hiệu quả và năng lực thích ứng."
      ],
      "keys": [
        "1998: Việt Nam gia nhập APEC.",
        "2000: kí Hiệp định Thương mại Việt Nam – Hoa Kỳ; 2001: hiệp định có hiệu lực.",
        "Hội nhập vừa mở ra cơ hội, vừa tạo sức ép cạnh tranh và cải cách."
      ],
      "cards": [
        [
          "1998 – APEC",
          "Việt Nam gia nhập Diễn đàn Hợp tác Kinh tế châu Á – Thái Bình Dương."
        ],
        [
          "2000",
          "Kí Hiệp định Thương mại Việt Nam – Hoa Kỳ."
        ],
        [
          "2001",
          "Hiệp định Thương mại Việt Nam – Hoa Kỳ có hiệu lực."
        ],
        [
          "Hai mặt hội nhập",
          "Cơ hội thị trường, vốn, công nghệ; thách thức cạnh tranh, tiêu chuẩn và năng lực thích ứng."
        ]
      ],
      "timeline": [
        [
          "1996–2006",
          "Đẩy mạnh CNH–HĐH, mở rộng hội nhập kinh tế khu vực và quốc tế."
        ],
        [
          "11/1998",
          "Việt Nam trở thành thành viên Diễn đàn Hợp tác kinh tế châu Á – Thái Bình Dương (APEC)."
        ],
        [
          "13/7/2000",
          "Ký Hiệp định Thương mại song phương Việt Nam – Hoa Kỳ (BTA)."
        ],
        [
          "10/12/2001",
          "Hiệp định Thương mại Việt Nam – Hoa Kỳ chính thức có hiệu lực."
        ]
      ]
    },
    {
      "id": "l106",
      "book": 10,
      "unit": "u102",
      "title": "Tác động và giới hạn giai đoạn 1996–2006",
      "subtitle": "Đánh giá quá trình công nghiệp hóa và hội nhập",
      "icon": "⚖️",
      "notes": [
        "**Kinh tế:** chuyển dịch cơ cấu; phát triển kinh tế mở; nâng cao năng lực sản xuất.",
        "**Cơ hội hội nhập:** tiếp cận thị trường, vốn và công nghệ.",
        "**Thách thức:** sức ép cạnh tranh; yêu cầu nâng cao chất lượng nguồn nhân lực."
      ],
      "keys": [
        "Từ khóa **1996–2006:** CNH–HĐH và hội nhập kinh tế quốc tế.",
        "Hội nhập vừa tạo **cơ hội**, vừa đặt ra **thách thức**."
      ],
      "cards": [
        [
          "Thành tựu",
          "Mở rộng hợp tác, thay đổi cơ cấu và tăng năng lực sản xuất."
        ],
        [
          "Thách thức",
          "Năng suất, chất lượng lao động và sức cạnh tranh cần tiếp tục nâng cao."
        ],
        [
          "Tính kế thừa",
          "Giai đoạn này nối tiếp giai đoạn 1986–1995 và chuẩn bị cho hội nhập sâu rộng."
        ]
      ],
      "timeline": [
        [
          "1996–2006",
          "Đẩy mạnh CNH–HĐH và hội nhập kinh tế; đồng thời xuất hiện cơ hội và sức ép cạnh tranh."
        ],
        [
          "11/1998",
          "Việt Nam gia nhập APEC, mở rộng hợp tác kinh tế khu vực."
        ],
        [
          "13/7/2000",
          "Ký Hiệp định Thương mại song phương Việt Nam – Hoa Kỳ."
        ],
        [
          "10/12/2001",
          "Hiệp định Thương mại Việt Nam – Hoa Kỳ có hiệu lực."
        ]
      ]
    },
    {
      "id": "l107",
      "book": 10,
      "unit": "u103",
      "title": "Bước ngoặt hội nhập từ năm 2006",
      "subtitle": "WTO và hội nhập quốc tế sâu rộng",
      "icon": "🌐",
      "notes": [
        "Giai đoạn từ năm 2006 đến nay là thời kì tiếp tục đẩy mạnh công nghiệp hoá, hiện đại hoá và hội nhập quốc tế sâu rộng. Đại hội X (2006) chủ trương đẩy mạnh toàn diện công cuộc Đổi mới, sớm đưa nước ta ra khỏi tình trạng kém phát triển.",
        "Về kinh tế: tiếp tục hoàn thiện thể chế kinh tế thị trường định hướng xã hội chủ nghĩa; đẩy mạnh công nghiệp hoá, hiện đại hoá gắn với phát triển kinh tế tri thức; phấn đấu trở thành nước đang phát triển có nền công nghiệp theo hướng hiện đại.",
        "Về chính trị, văn hoá – xã hội, an ninh – quốc phòng: xây dựng hệ thống chính trị trong sạch, vững mạnh; thực hiện tiến bộ và công bằng xã hội; phát triển con người toàn diện, xây dựng nền văn hoá tiên tiến, đậm đà bản sắc dân tộc; xây dựng và bảo vệ vững chắc Tổ quốc, giữ môi trường hoà bình, ổn định.",
        "Về đối ngoại: chuyển từ trọng tâm hội nhập kinh tế quốc tế sang chủ động, tích cực hội nhập quốc tế toàn diện và sâu rộng trên các lĩnh vực kinh tế, chính trị, an ninh – quốc phòng, văn hoá – xã hội; trong đó hội nhập kinh tế vẫn là trọng tâm.",
        "Năm 2007, Việt Nam trở thành thành viên thứ 150 của WTO, là dấu mốc quan trọng trong tiến trình hội nhập kinh tế quốc tế."
      ],
      "keys": [
        "Đại hội X (2006): đẩy mạnh toàn diện Đổi mới.",
        "Kinh tế tri thức, hoàn thiện thể chế kinh tế thị trường định hướng XHCN.",
        "Đối ngoại: chủ động, tích cực hội nhập quốc tế toàn diện và sâu rộng; kinh tế là trọng tâm.",
        "2007: gia nhập WTO, thành viên thứ 150."
      ],
      "cards": [
        [
          "Đại hội X – 2006",
          "Đẩy mạnh toàn diện công cuộc Đổi mới."
        ],
        [
          "Kinh tế",
          "Hoàn thiện thể chế; công nghiệp hoá, hiện đại hoá gắn với kinh tế tri thức."
        ],
        [
          "Đối ngoại",
          "Hội nhập quốc tế toàn diện và sâu rộng trên nhiều lĩnh vực; kinh tế là trọng tâm."
        ],
        [
          "2007 – WTO",
          "Việt Nam trở thành thành viên thứ 150 của WTO."
        ]
      ],
      "timeline": [
        [
          "2006",
          "Đại hội X chủ trương đẩy mạnh toàn diện công cuộc Đổi mới."
        ],
        [
          "7/11/2006",
          "Việt Nam ký Nghị định thư gia nhập Tổ chức Thương mại thế giới (WTO)."
        ],
        [
          "11/1/2007",
          "Việt Nam chính thức trở thành thành viên thứ 150 của WTO."
        ]
      ]
    },
    {
      "id": "l108",
      "book": 10,
      "unit": "u103",
      "title": "Nội dung Đổi mới từ 2006 đến nay",
      "subtitle": "Hoàn thiện thể chế, phát triển và hội nhập",
      "icon": "🚀",
      "notes": [
        "Giai đoạn 2006 đến nay tiếp tục hoàn thiện thể chế kinh tế thị trường định hướng xã hội chủ nghĩa; phát triển kinh tế tri thức và đẩy mạnh công nghiệp hoá, hiện đại hoá.",
        "Đổi mới trên các lĩnh vực chính trị, văn hoá – xã hội, an ninh – quốc phòng hướng tới xây dựng hệ thống chính trị trong sạch, vững mạnh; tiến bộ và công bằng xã hội; phát triển con người toàn diện; xây dựng và bảo vệ vững chắc Tổ quốc.",
        "Đối ngoại chuyển sang chủ động, tích cực hội nhập quốc tế toàn diện và sâu rộng, mở rộng lĩnh vực hợp tác từ kinh tế đến chính trị, quốc phòng – an ninh, văn hoá – xã hội; hội nhập kinh tế là trọng tâm.",
        "Cần ghi nhớ sự khác nhau trong trọng tâm đối ngoại: giai đoạn 1996–2006 nhấn mạnh hội nhập kinh tế quốc tế và khu vực; từ 2006 nhấn mạnh hội nhập quốc tế toàn diện, sâu rộng."
      ],
      "keys": [
        "Kinh tế tri thức và hoàn thiện thể chế kinh tế thị trường định hướng XHCN.",
        "Phát triển con người, công bằng xã hội, bảo vệ Tổ quốc và giữ môi trường hoà bình.",
        "Hội nhập toàn diện, sâu rộng; kinh tế vẫn là trọng tâm."
      ],
      "cards": [
        [
          "Kinh tế",
          "Kinh tế tri thức; công nghiệp hoá – hiện đại hoá; hoàn thiện thể chế."
        ],
        [
          "Trong nước",
          "Hệ thống chính trị vững mạnh; tiến bộ, công bằng xã hội; bảo vệ Tổ quốc."
        ],
        [
          "Đối ngoại",
          "Hội nhập toàn diện và sâu rộng; kinh tế là trọng tâm."
        ]
      ],
      "timeline": [
        [
          "Từ 2006 đến nay",
          "Đẩy mạnh toàn diện công cuộc Đổi mới; phát triển kinh tế tri thức và hội nhập quốc tế sâu rộng."
        ],
        [
          "2006",
          "Đại hội X xác định chủ trương đẩy mạnh toàn diện công cuộc Đổi mới."
        ],
        [
          "7/11/2006",
          "Ký Nghị định thư gia nhập WTO."
        ],
        [
          "11/1/2007",
          "Việt Nam chính thức trở thành thành viên WTO."
        ]
      ]
    },
    {
      "id": "l109",
      "book": 10,
      "unit": "u103",
      "title": "Nhìn lại ba giai đoạn Đổi mới",
      "subtitle": "Liên tục, kế thừa và phát triển",
      "icon": "🕰️",
      "notes": [
        "**1986–1995:** khởi đầu Đổi mới; kinh tế là trọng tâm; thực hiện 3 chương trình kinh tế.",
        "**1996–2006:** đẩy mạnh CNH–HĐH và hội nhập kinh tế quốc tế, khu vực.",
        "**Từ 2006 đến nay:** đẩy mạnh toàn diện Đổi mới; phát triển kinh tế tri thức; hội nhập quốc tế sâu rộng.",
        "**Khái quát:** các giai đoạn kế thừa, phát triển liên tục; mục tiêu nhất quán, trọng tâm điều chỉnh theo thực tiễn."
      ],
      "keys": [
        "3 giai đoạn: **khởi đầu Đổi mới → CNH–HĐH, hội nhập kinh tế → hội nhập quốc tế sâu rộng**.",
        "Mốc phân kì: **1986 / 1996 / 2006**."
      ],
      "cards": [
        [
          "1986–1995",
          "Khởi đầu công cuộc Đổi mới."
        ],
        [
          "1996–2006",
          "Đẩy mạnh công nghiệp hóa, hiện đại hóa, hội nhập kinh tế quốc tế."
        ],
        [
          "2006–nay",
          "Tiếp tục đẩy mạnh công nghiệp hóa, hiện đại hóa, hội nhập quốc tế sâu rộng."
        ]
      ],
      "timeline": [
        [
          "12/1986",
          "Đại hội VI đề ra đường lối Đổi mới."
        ],
        [
          "1991",
          "Đại hội VII bổ sung đường lối Đổi mới."
        ],
        [
          "11/7/1995",
          "Việt Nam và Hoa Kỳ bình thường hóa quan hệ ngoại giao."
        ],
        [
          "28/7/1995",
          "Việt Nam gia nhập ASEAN."
        ],
        [
          "1996",
          "Đại hội VIII xác định đẩy mạnh CNH–HĐH."
        ],
        [
          "11/1998",
          "Việt Nam gia nhập APEC."
        ],
        [
          "13/7/2000",
          "Ký Hiệp định Thương mại song phương Việt Nam – Hoa Kỳ."
        ],
        [
          "10/12/2001",
          "Hiệp định Thương mại Việt Nam – Hoa Kỳ có hiệu lực."
        ],
        [
          "2006",
          "Đại hội X xác định đẩy mạnh toàn diện công cuộc Đổi mới."
        ],
        [
          "7/11/2006",
          "Ký Nghị định thư gia nhập WTO."
        ],
        [
          "11/1/2007",
          "Việt Nam chính thức trở thành thành viên thứ 150 của WTO."
        ]
      ]
    },
    {
      "id": "l111",
      "book": 11,
      "unit": "u111",
      "title": "Thành tựu kinh tế",
      "subtitle": "Tăng trưởng, cơ cấu và đời sống",
      "icon": "📈",
      "notes": [
        "Kinh tế Việt Nam chuyển đổi từ mô hình quản lí tập trung, bao cấp sang kinh tế thị trường định hướng xã hội chủ nghĩa; quy mô nền kinh tế và năng lực sản xuất được mở rộng.",
        "Tốc độ tăng trưởng GDP trong thời kì Đổi mới nhìn chung khá cao, thường trên 6%/năm. Trong bối cảnh COVID-19, tăng trưởng năm 2020 và 2021 vẫn dương. Theo số liệu SGK, GDP năm 2022 đạt 409 tỉ USD, so với khoảng 8 tỉ USD năm 1986.",
        "Cơ cấu kinh tế chuyển dịch theo hướng công nghiệp hoá, hiện đại hoá. Theo số liệu SGK, tỉ trọng công nghiệp – xây dựng tăng từ 28,88% (1986) lên 38,26% (2022); dịch vụ từ 33,06% lên 41,33%; nông, lâm nghiệp và thuỷ sản giảm từ 38,06% xuống 11,88%. Cơ cấu thành phần kinh tế ngày càng đa dạng.",
        "Cơ sở hạ tầng được cải thiện, nhiều công trình giao thông, năng lượng và thông tin được xây dựng; kinh tế đối ngoại phát triển, thị trường xuất nhập khẩu mở rộng, vốn đầu tư nước ngoài tăng."
      ],
      "keys": [
        "Chuyển từ cơ chế tập trung, bao cấp sang kinh tế thị trường định hướng XHCN.",
        "GDP 2022: 409 tỉ USD; số liệu này là mốc thống kê trong SGK, không phải số liệu hiện hành.",
        "Cơ cấu ngành chuyển dịch: công nghiệp – xây dựng, dịch vụ tăng; nông – lâm – ngư nghiệp giảm tỉ trọng.",
        "Hạ tầng, xuất nhập khẩu và đầu tư nước ngoài mở rộng."
      ],
      "cards": [
        [
          "Mô hình kinh tế",
          "Kinh tế thị trường định hướng xã hội chủ nghĩa."
        ],
        [
          "Quy mô GDP",
          "Theo SGK: khoảng 8 tỉ USD (1986) → 409 tỉ USD (2022)."
        ],
        [
          "Cơ cấu ngành",
          "1986 → 2022: công nghiệp – xây dựng 28,88% → 38,26%; dịch vụ 33,06% → 41,33%; nông – lâm – ngư nghiệp 38,06% → 11,88%."
        ],
        [
          "Hạ tầng và đối ngoại",
          "Hạ tầng phát triển; xuất nhập khẩu, đầu tư nước ngoài và hội nhập kinh tế mở rộng."
        ]
      ],
      "timeline": [
        [
          "Từ 1986",
          "Bắt đầu chuyển đổi cơ chế quản lí và thực hiện Đổi mới."
        ],
        [
          "Từ Đổi mới đến nay",
          "Mở rộng thị trường xuất nhập khẩu và thu hút đầu tư nước ngoài."
        ],
        [
          "1992–1993",
          "Xây dựng đường dây 500 kV Bắc – Nam mạch 1."
        ]
      ]
    },
    {
      "id": "l112",
      "book": 11,
      "unit": "u111",
      "title": "Thành tựu chính trị, văn hóa và xã hội",
      "subtitle": "Ổn định, phát triển con người và chất lượng sống",
      "icon": "🏛️",
      "notes": [
        "Về chính trị, an ninh – quốc phòng: xây dựng Nhà nước pháp quyền xã hội chủ nghĩa; tổ chức bộ máy hệ thống chính trị tinh gọn, hoạt động hiệu quả; bảo vệ độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ; củng cố thế trận quốc phòng toàn dân gắn với thế trận an ninh nhân dân.",
        "Về xã hội: công cuộc xoá đói, giảm nghèo đạt nhiều kết quả; đời sống vật chất và tinh thần của nhân dân được cải thiện; y tế tiến bộ, tuổi thọ tăng, tử vong trẻ sơ sinh giảm; khả năng tiếp cận hạ tầng và thông tin – truyền thông được cải thiện, chỉ số phát triển con người (HDI) tăng.",
        "Về văn hoá, giáo dục, khoa học – công nghệ: quy mô giáo dục mở rộng, loại hình trường lớp đa dạng; khoa học – công nghệ có chuyển biến, đội ngũ cán bộ tiếp thu và ứng dụng công nghệ hiện đại; văn hoá truyền thống được bảo tồn và phát huy.",
        "Các thành tựu chính trị, quốc phòng – an ninh góp phần giữ ổn định và môi trường hoà bình; thành tựu văn hoá – xã hội hướng tới nâng cao chất lượng cuộc sống và phát triển con người."
      ],
      "keys": [
        "Chính trị – quốc phòng: Nhà nước pháp quyền, hệ thống chính trị tinh gọn, bảo vệ chủ quyền, củng cố thế trận quốc phòng – an ninh.",
        "Xã hội: giảm nghèo, đời sống, y tế, HDI và hạ tầng thông tin được cải thiện.",
        "Văn hoá – giáo dục – khoa học: mở rộng giáo dục, ứng dụng công nghệ, bảo tồn văn hoá."
      ],
      "cards": [
        [
          "Chính trị – quốc phòng",
          "Nhà nước pháp quyền; hệ thống chính trị tinh gọn; bảo vệ chủ quyền; quốc phòng toàn dân gắn an ninh nhân dân."
        ],
        [
          "Xã hội",
          "Giảm nghèo; đời sống, y tế, tuổi thọ, HDI và tiếp cận thông tin được cải thiện."
        ],
        [
          "Văn hoá – giáo dục",
          "Mở rộng quy mô giáo dục; đa dạng trường lớp; bảo tồn văn hoá truyền thống."
        ],
        [
          "Khoa học – công nghệ",
          "Tiếp thu, làm chủ và ứng dụng công nghệ tiên tiến."
        ]
      ],
      "timeline": [
        [
          "1986–1995",
          "Bước đầu ổn định chính trị – xã hội, từng bước cải thiện đời sống nhân dân."
        ],
        [
          "1996–2006",
          "Xây dựng Nhà nước pháp quyền XHCN; coi giáo dục – đào tạo và khoa học – công nghệ là quốc sách hàng đầu."
        ],
        [
          "Từ 2006 đến nay",
          "Tiếp tục tinh gọn bộ máy, nâng cao chỉ số phát triển con người (HDI) và bảo tồn bản sắc văn hóa dân tộc."
        ]
      ]
    },
    {
      "id": "l113",
      "book": 11,
      "unit": "u111",
      "title": "Thành tựu đối ngoại và hội nhập",
      "subtitle": "Vị thế quốc tế và quan hệ hợp tác",
      "icon": "🤝",
      "notes": [
        "Từ một quốc gia bị bao vây, cấm vận, Việt Nam mở rộng quan hệ và tham gia ngày càng tích cực vào các cơ chế hợp tác quốc tế.",
        "Hội nhập chính trị: theo số liệu được SGK sử dụng, Việt Nam thiết lập quan hệ ngoại giao với 189/193 quốc gia và vùng lãnh thổ; có quan hệ với 247 chính đảng ở 111 quốc gia và Quốc hội/Nghị viện của hơn 140 nước; đồng thời xây dựng quan hệ đối tác chiến lược, đối tác toàn diện với nhiều quốc gia. Đây là số liệu tại thời điểm biên soạn SGK, không phải số liệu cập nhật hiện nay.",
        "Hội nhập kinh tế: diễn ra sâu rộng, đa dạng hình thức và cấp độ; góp phần tăng trưởng, chuyển dịch cơ cấu, mở rộng đầu tư nước ngoài và xuất khẩu.",
        "Hội nhập an ninh – quốc phòng: mở rộng hợp tác song phương, tham gia diễn đàn đa phương, gìn giữ hoà bình và khắc phục hậu quả chiến tranh.",
        "Hội nhập văn hoá và các lĩnh vực khác: tăng cường giao lưu văn hoá, hợp tác giáo dục, khoa học – công nghệ, y tế và bảo vệ môi trường."
      ],
      "keys": [
        "Hội nhập chính trị: mở rộng quan hệ ngoại giao và đối tác.",
        "Hội nhập kinh tế: tăng trưởng, chuyển dịch cơ cấu, đầu tư và xuất khẩu.",
        "Hội nhập quốc phòng – an ninh: hợp tác song phương, đa phương, gìn giữ hoà bình.",
        "Hội nhập văn hoá, giáo dục, khoa học – công nghệ, y tế và môi trường."
      ],
      "cards": [
        [
          "Chính trị",
          "Mở rộng quan hệ ngoại giao, đối tác chiến lược và đối tác toàn diện."
        ],
        [
          "Kinh tế",
          "Hội nhập sâu rộng; mở rộng đầu tư nước ngoài và xuất khẩu."
        ],
        [
          "Quốc phòng – an ninh",
          "Hợp tác song phương, đa phương; tham gia gìn giữ hoà bình."
        ],
        [
          "Văn hoá và lĩnh vực khác",
          "Giao lưu văn hoá; hợp tác giáo dục, khoa học – công nghệ, y tế và môi trường."
        ]
      ],
      "timeline": [
        [
          "1995",
          "Việt Nam gia nhập ASEAN."
        ],
        [
          "1998",
          "Việt Nam gia nhập APEC."
        ],
        [
          "2007",
          "Việt Nam trở thành thành viên WTO."
        ]
      ]
    },
    {
      "id": "l114",
      "book": 11,
      "unit": "u112",
      "title": "Bài học về mục tiêu và tư duy Đổi mới",
      "subtitle": "Kiên định mục tiêu, linh hoạt trong cách làm",
      "icon": "🧭",
      "notes": [
        "Bài học 1: Kiên trì mục tiêu độc lập dân tộc và chủ nghĩa xã hội trên nền tảng chủ nghĩa Mác – Lê-nin và tư tưởng Hồ Chí Minh.",
        "Bài học 2: Đổi mới toàn diện, đồng bộ nhưng có bước đi, hình thức và cách làm phù hợp; tôn trọng quy luật khách quan, xuất phát từ thực tiễn và giải quyết kịp thời vấn đề đặt ra.",
        "Kiên định mục tiêu chiến lược không có nghĩa giữ nguyên mọi biện pháp. Cần linh hoạt, sáng tạo về phương thức, bước đi, đồng thời tránh chủ quan, nóng vội và bảo thủ, trì trệ."
      ],
      "keys": [
        "Kiên trì mục tiêu độc lập dân tộc và chủ nghĩa xã hội.",
        "Đổi mới toàn diện, đồng bộ, có bước đi và cách làm phù hợp; tôn trọng thực tiễn."
      ],
      "cards": [
        [
          "Bài học 1",
          "Kiên trì mục tiêu độc lập dân tộc và chủ nghĩa xã hội."
        ],
        [
          "Bài học 2",
          "Đổi mới toàn diện, đồng bộ; tôn trọng quy luật khách quan và thực tiễn."
        ]
      ],
      "timeline": [
        [
          "12/1986",
          "Đại hội VI khởi xướng Đổi mới, đổi mới tư duy xuất phát từ thực tiễn."
        ],
        [
          "1991",
          "Đại hội VII bổ sung đường lối, kiên định mục tiêu độc lập dân tộc và chủ nghĩa xã hội."
        ],
        [
          "1996",
          "Đại hội VIII chuyển sang đẩy mạnh công nghiệp hóa, hiện đại hóa phù hợp điều kiện mới."
        ],
        [
          "2006",
          "Đại hội X tiếp tục Đổi mới toàn diện, đồng bộ trên các lĩnh vực."
        ]
      ]
    },
    {
      "id": "l115",
      "book": 11,
      "unit": "u112",
      "title": "Bài học về nhân dân và đại đoàn kết",
      "subtitle": "Lấy con người làm trung tâm của phát triển",
      "icon": "❤️",
      "notes": [
        "Bài học 3: Đổi mới phải vì lợi ích của nhân dân, phát huy vai trò chủ động, sáng tạo của nhân dân; quán triệt quan điểm “dân là gốc”.",
        "Nhân dân vừa là chủ thể tham gia, vừa là đối tượng thụ hưởng thành quả Đổi mới. Cần phát huy quyền làm chủ và tinh thần đại đoàn kết toàn dân tộc.",
        "Nguyên tắc thực hiện được khái quát: “dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng”. Đánh giá Đổi mới không chỉ nhìn vào chỉ số kinh tế mà còn xem xét chất lượng cuộc sống và lợi ích của nhân dân."
      ],
      "keys": [
        "Bài học 3: Đổi mới vì lợi ích nhân dân, phát huy vai trò chủ động, sáng tạo của nhân dân.",
        "Quan điểm “dân là gốc”; nhân dân là chủ thể và người thụ hưởng thành quả."
      ],
      "cards": [
        [
          "Bài học 3",
          "Đổi mới vì lợi ích của nhân dân; phát huy vai trò chủ động, sáng tạo của nhân dân."
        ],
        [
          "Từ khóa",
          "Dân là gốc; dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng."
        ]
      ],
      "timeline": [
        [
          "Từ 1986",
          "Quán triệt quan điểm “dân là gốc”, phát huy quyền làm chủ của nhân dân."
        ],
        [
          "1996–2006",
          "Đẩy mạnh xóa đói, giảm nghèo, giải quyết việc làm và mở rộng cơ hội học tập."
        ],
        [
          "Từ 2006 đến nay",
          "Thực hiện tiến bộ, công bằng xã hội theo phương châm dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng."
        ]
      ]
    },
    {
      "id": "l116",
      "book": 11,
      "unit": "u112",
      "title": "Bài học về nội lực và hội nhập",
      "subtitle": "Tự chủ, hợp tác và phát triển bền vững",
      "icon": "🌍",
      "notes": [
        "Bài học 4: Kết hợp sức mạnh nội lực và sức mạnh ngoại lực, sức mạnh dân tộc với sức mạnh thời đại để tạo sức mạnh tổng hợp, phát triển nhanh và bền vững.",
        "Nội lực gồm con người, tri thức, nguồn lực, năng lực quản lí và sức sáng tạo trong nước; ngoại lực gồm vốn, công nghệ, thị trường, tri thức và hợp tác quốc tế. Ngoại lực quan trọng nhưng không thay thế vai trò nền tảng, quyết định của nội lực.",
        "Hội nhập cần đi đôi với giữ vững độc lập, tự chủ, bảo vệ lợi ích quốc gia – dân tộc và bản sắc văn hoá. Phát triển bền vững phải kết hợp kinh tế, xã hội, văn hoá, môi trường và quốc phòng – an ninh."
      ],
      "keys": [
        "Bài học 4: Kết hợp nội lực với ngoại lực, sức mạnh dân tộc với sức mạnh thời đại.",
        "Nội lực giữ vai trò nền tảng, quyết định; ngoại lực bổ sung nguồn lực và cơ hội.",
        "Hội nhập đi đôi với độc lập, tự chủ và phát triển bền vững."
      ],
      "cards": [
        [
          "Bài học 4",
          "Kết hợp sức mạnh nội lực – ngoại lực; dân tộc – thời đại."
        ],
        [
          "Nội lực",
          "Con người, tri thức, nguồn lực, năng lực quản lí và sáng tạo trong nước."
        ],
        [
          "Ngoại lực",
          "Vốn, công nghệ, thị trường, tri thức và hợp tác quốc tế."
        ],
        [
          "Nguyên tắc",
          "Hội nhập nhưng giữ độc lập, tự chủ và lợi ích quốc gia – dân tộc."
        ]
      ],
      "timeline": [
        [
          "1986–1995",
          "Phát huy nội lực vượt qua khủng hoảng; mở rộng đối ngoại đa phương hóa, đa dạng hóa."
        ],
        [
          "1995–2001",
          "Gia nhập ASEAN (1995), APEC (1998) và kí Hiệp định Thương mại Việt Nam – Hoa Kỳ (2000)."
        ],
        [
          "2007 đến nay",
          "Gia nhập WTO (2007), kết hợp sức mạnh dân tộc với sức mạnh thời đại trên cơ sở giữ vững độc lập, tự chủ."
        ]
      ]
    }
  ];

  /* ==========================================================================
     3. NGÂN HÀNG CÂU HỎI THEO MÃ BÀI (questionBank)
     ========================================================================== */
  const questionBank = {
    // [l91] Lớp 9 - Bối cảnh sau tháng 4-1975 (8 câu hỏi)
    "l91": [
      {
        "type": "mcq",
        "prompt": "Nhận định nào phản ánh đúng nhất tình hình Việt Nam sau tháng 4-1975?",
        "options": [
          "Đất nước thống nhất nhưng vẫn phải giải quyết khó khăn trong nước và bảo vệ chủ quyền.",
          "Mọi vấn đề an ninh và đối ngoại đã được giải quyết hoàn toàn.",
          "Việt Nam không còn phải quan tâm đến nhiệm vụ quốc phòng.",
          "Đất nước lập tức bước vào thời kì phát triển không gặp trở ngại."
        ],
        "answer": 0,
        "explain": "Thắng lợi năm 1975 tạo điều kiện thống nhất đất nước, nhưng hậu quả chiến tranh và các vấn đề an ninh biên giới vẫn đặt ra yêu cầu lớn.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Sau năm 1975, nhiệm vụ xây dựng đất nước và bảo vệ Tổ quốc tiếp tục gắn bó với nhau.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 0,
        "explain": "Hòa bình và thống nhất tạo tiền đề xây dựng, nhưng chủ quyền và an ninh vẫn cần được bảo vệ.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao không thể xem việc đất nước thống nhất năm 1975 là dấu mốc chấm dứt mọi nhiệm vụ bảo vệ Tổ quốc?",
        "options": [
          "Vì các thách thức về chủ quyền, an ninh biên giới và tình hình khu vực vẫn tồn tại.",
          "Vì Việt Nam chưa có nhà nước thống nhất.",
          "Vì đất nước vẫn bị chia cắt thành hai miền.",
          "Vì nhiệm vụ xây dựng kinh tế không được đặt ra."
        ],
        "answer": 0,
        "explain": "Một thắng lợi lịch sử không tự động loại bỏ mọi nguy cơ. Các vấn đề biên giới, chủ quyền và an ninh vẫn cần được xử lí.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Yếu tố nào trực tiếp làm tình hình biên giới Tây Nam trở nên căng thẳng sau năm 1975?",
        "options": [
          "Các hành động xâm phạm lãnh thổ Việt Nam của chính quyền Khmer Đỏ.",
          "Việt Nam gia nhập ASEAN.",
          "Công cuộc Đổi mới được khởi xướng.",
          "Việc bình thường hóa quan hệ Việt Nam – Hoa Kỳ."
        ],
        "answer": 0,
        "explain": "Các hành động khiêu khích, xâm phạm lãnh thổ từ phía chính quyền Khmer Đỏ là nguyên nhân trực tiếp làm căng thẳng biên giới Tây Nam.",
        "level": "Nhận biết"
      },
      {
        "type": "multi",
        "prompt": "Chọn những nhiệm vụ lớn đặt ra với Việt Nam sau khi đất nước thống nhất.",
        "options": [
          "Khắc phục hậu quả chiến tranh và khôi phục kinh tế.",
          "Bảo vệ độc lập, chủ quyền và toàn vẹn lãnh thổ.",
          "Xây dựng, củng cố nhà nước thống nhất.",
          "Từ bỏ hoàn toàn hoạt động đối ngoại."
        ],
        "answer": [
          0,
          1,
          2
        ],
        "explain": "Ba nhiệm vụ đầu đều gắn với yêu cầu ổn định và phát triển đất nước sau chiến tranh; từ bỏ đối ngoại không phải chủ trương phù hợp.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Từ bối cảnh sau năm 1975, có thể rút ra nhận xét nào?",
        "options": [
          "Thắng lợi quân sự cần được củng cố bằng xây dựng đất nước và bảo vệ thành quả cách mạng.",
          "Khi chiến tranh kết thúc, quốc phòng không còn cần thiết.",
          "Chỉ có yếu tố bên ngoài mới quyết định an ninh quốc gia.",
          "Phát triển kinh tế và bảo vệ chủ quyền là hai nhiệm vụ loại trừ nhau."
        ],
        "answer": 0,
        "explain": "Độc lập, thống nhất cần được giữ vững bằng cả năng lực xây dựng đất nước lẫn bảo vệ chủ quyền.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Trong những năm 1976–1986, nhân dân Việt Nam thực hiện một trong những nhiệm vụ nào sau đây?",
        "options": [
          "Kháng chiến chống Mỹ, cứu nước.",
          "Kháng chiến chống Pháp.",
          "Đấu tranh giành chính quyền.",
          "Đấu tranh bảo vệ Tổ quốc."
        ],
        "answer": 3,
        "explain": "Sau tháng 4-1975, đất nước thống nhất nhưng vẫn phải đối mặt với những thách thức về chủ quyền và an ninh; vì vậy, bảo vệ Tổ quốc tiếp tục là nhiệm vụ quan trọng.",
        "level": "Nhận biết",
        "newInBai9": true
      },
      {
        "type": "mcq",
        "prompt": "Một nguyên nhân chủ quan góp phần làm nên thắng lợi của cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4-1975 đến nay là gì?",
        "options": [
          "Mục đích đấu tranh của nhân dân Việt Nam là chính nghĩa.",
          "Kẻ thù gặp khó khăn trong quá trình xâm lược.",
          "Lực lượng quân sự của Việt Nam luôn lớn mạnh hơn đối phương.",
          "Việt Nam chỉ dựa vào sự giúp đỡ từ bên ngoài."
        ],
        "answer": 0,
        "explain": "Tính chính nghĩa của cuộc đấu tranh là nhân tố chủ quan quan trọng; các phương án còn lại không phản ánh đúng nguyên nhân chủ quan như yêu cầu câu hỏi.",
        "level": "Thông hiểu",
        "newInBai9": true
      }
    ],

    // [l92] Lớp 9 - Hai giai đoạn đấu tranh bảo vệ biên giới Tây Nam (10 câu hỏi)
    "l92": [
      {
        "type": "mcq",
        "prompt": "Ngày 30-4-1977 gắn với sự kiện nào?",
        "options": [
          "Quân Pôn Pốt tiến công dọc phần lớn tuyến biên giới tỉnh An Giang ngày nay.",
          "Quân Việt Nam tiến vào giải phóng Phnom Penh.",
          "Việt Nam mở đầu công cuộc Đổi mới.",
          "Cuộc tiến công ở biên giới phía Bắc bắt đầu."
        ],
        "answer": 0,
        "explain": "Ngày 30-4-1977, quân Pôn Pốt mở cuộc tiến công dọc phần lớn tuyến biên giới tỉnh An Giang ngày nay; đây là mốc mở đầu giai đoạn 1.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Giai đoạn 1 của cuộc đấu tranh bảo vệ biên giới Tây Nam kéo dài trong khoảng thời gian nào?",
        "options": [
          "30-4-1977 đến 5-1-1978.",
          "6-1-1978 đến 7-1-1979.",
          "17-2-1979 đến 5-3-1979.",
          "30-4-1975 đến 30-4-1977."
        ],
        "answer": 0,
        "explain": "Giai đoạn 1 bắt đầu ngày 30-4-1977 và kết thúc ngày 5-1-1978.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Đặc điểm nổi bật trong cách ứng xử của Việt Nam ở giai đoạn 1 là gì?",
        "options": [
          "Vừa tổ chức lực lượng vũ trang đánh lui các cuộc tiến công, vừa kiên trì hoạt động ngoại giao tìm giải pháp hòa bình.",
          "Chỉ sử dụng biện pháp ngoại giao và không tổ chức lực lượng bảo vệ biên giới.",
          "Mở rộng chiến tranh trên toàn tuyến biên giới Campuchia.",
          "Chấm dứt mọi hoạt động đối ngoại."
        ],
        "answer": 0,
        "explain": "Trong giai đoạn 1, Việt Nam kết hợp đấu tranh bảo vệ lãnh thổ với nỗ lực ngoại giao nhằm tìm kiếm giải pháp hòa bình.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Điểm chuyển biến nổi bật mở đầu giai đoạn 2 là gì?",
        "options": [
          "Quân Pôn Pốt mở rộng chiến tranh xâm lược trên toàn tuyến biên giới Tây Nam.",
          "Quân Pôn Pốt chấm dứt mọi hành động xâm phạm.",
          "Việt Nam gia nhập ASEAN.",
          "Hai nước hoàn tất giải quyết mọi vấn đề biên giới."
        ],
        "answer": 0,
        "explain": "Từ ngày 6-1-1978, quân Pôn Pốt mở rộng chiến tranh xâm lược trên toàn tuyến biên giới Tây Nam.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Ngày 22-12-1978 gắn với sự kiện nào?",
        "options": [
          "Quân Pôn Pốt tiến công quy mô lớn vào Tây Ninh.",
          "Quân Pôn Pốt tiến công An Giang lần đầu.",
          "Phnom Penh được giải phóng.",
          "Giai đoạn 1 bắt đầu."
        ],
        "answer": 0,
        "explain": "Ngày 22-12-1978, quân Pôn Pốt huy động lực lượng tiến công quy mô lớn vào Tây Ninh; quân dân Việt Nam tiến hành tổng phản công tự vệ.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Nhận định nào phân biệt chính xác hai giai đoạn?",
        "options": [
          "Giai đoạn 1 kết hợp chiến đấu bảo vệ biên giới với nỗ lực ngoại giao; giai đoạn 2 chứng kiến chiến tranh xâm lược mở rộng và cuộc tổng phản công của Việt Nam.",
          "Giai đoạn 1 chỉ diễn ra ở phía Bắc, giai đoạn 2 chỉ diễn ra ở Biển Đông.",
          "Hai giai đoạn hoàn toàn giống nhau về bối cảnh và diễn biến.",
          "Giai đoạn 2 kết thúc trước khi giai đoạn 1 bắt đầu."
        ],
        "answer": 0,
        "explain": "Khác biệt quan trọng nằm ở quy mô và tính chất diễn biến: giai đoạn 1 tập trung ngăn chặn các cuộc tiến công và tìm giải pháp hòa bình; giai đoạn 2 là khi chiến tranh xâm lược mở rộng, dẫn tới tổng phản công.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Mốc 30-4-1977 gắn với diễn biến nào ở biên giới Tây Nam?",
        "options": [
          "Quân tình nguyện Việt Nam tiến vào giải phóng Phôm Pênh.",
          "Quân Pôn Pốt mở cuộc tiến công trên tuyến biên giới tỉnh An Giang.",
          "Việt Nam kí Hiệp định Paris về Cam-pu-chia.",
          "Chính phủ Việt Nam ban hành Luật Biển Việt Nam."
        ],
        "answer": 1,
        "explain": "Ngày 30-4-1977, quân Pôn Pốt mở cuộc tiến công trên tuyến biên giới tỉnh An Giang, mở đầu giai đoạn đấu tranh bảo vệ biên giới Tây Nam.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Sự kiện ngày 7-1-1979 có ý nghĩa trực tiếp nào?",
        "options": [
          "Mở đầu cuộc tiến công ở An Giang.",
          "Trung Quốc tuyên bố rút quân khỏi biên giới phía Bắc.",
          "Thủ đô Phôm Pênh được giải phóng, chính quyền Pôn Pốt bị đánh đổ.",
          "Việt Nam phê chuẩn UNCLOS 1982."
        ],
        "answer": 2,
        "explain": "Ngày 7-1-1979, Phôm Pênh được giải phóng sau khi quân tình nguyện Việt Nam phối hợp với lực lượng cách mạng Cam-pu-chia đánh đổ chính quyền Pôn Pốt.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Âm mưu của lực lượng Khơ-me Đỏ khi xâm phạm các vùng lãnh thổ của Việt Nam là gì?",
        "options": [
          "Xâm lược, chống phá Việt Nam.",
          "Bắt các ngư dân Việt Nam.",
          "Gây tiếng vang với quốc tế.",
          "Tranh chấp khu vực Biển Đông."
        ],
        "answer": 0,
        "explain": "Những hành động xâm phạm lãnh thổ của chính quyền Pôn Pốt nhằm thực hiện âm mưu xâm lược, chống phá Việt Nam.",
        "level": "Thông hiểu",
        "newInBai9": true
      },
      {
        "type": "mcq",
        "prompt": "Trước hành động gây chiến tranh xâm lược của quân Pôn Pốt trên toàn tuyến biên giới Tây Nam, chủ trương của Đảng và Nhà nước Việt Nam là gì?",
        "options": [
          "Tăng cường hoạt động ngoại giao để đàm phán kết thúc chiến tranh.",
          "Mở cuộc tiến công, làm tan rã quân chủ lực của đối phương.",
          "Thực hiện vận động chính trị, kêu gọi đối phương ngừng bắn.",
          "Kết hợp với quân đội Liên Xô mở các cuộc truy kích."
        ],
        "answer": 1,
        "explain": "Khi chiến tranh xâm lược mở rộng trên toàn tuyến, quân dân Việt Nam tiến hành cuộc tổng phản công tự vệ, làm tan rã phần lớn lực lượng chủ lực của đối phương.",
        "level": "Vận dụng",
        "newInBai9": true
      }
    ],

    // [l93] Lớp 9 - Kết quả và tác động ở Campuchia (8 câu hỏi)
    "l93": [
      {
        "type": "mcq",
        "prompt": "Tác động quan trọng của việc lật đổ chính quyền Khmer Đỏ đối với Campuchia là gì?",
        "options": [
          "Tạo điều kiện để nhân dân Campuchia thoát khỏi thảm họa diệt chủng.",
          "Khiến Campuchia lập tức trở thành thành viên ASEAN.",
          "Chấm dứt mọi khó khăn kinh tế của Campuchia ngay lập tức.",
          "Làm cho mọi tranh chấp khu vực biến mất."
        ],
        "answer": 0,
        "explain": "Chính quyền Khmer Đỏ bị lật đổ đã mở ra điều kiện để nhân dân Campuchia thoát khỏi chế độ diệt chủng, nhưng việc phục hồi đất nước còn lâu dài.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Đánh giá đầy đủ cuộc chiến đấu ở biên giới Tây Nam cần xem xét những phương diện nào?",
        "options": [
          "Chủ quyền Việt Nam, tình hình nhân đạo Campuchia và tác động khu vực.",
          "Chỉ số lượng vũ khí của các bên.",
          "Chỉ một mốc thời gian duy nhất.",
          "Chỉ lợi ích kinh tế trước mắt."
        ],
        "answer": 0,
        "explain": "Đánh giá lịch sử cần đặt sự kiện trong quan hệ nhiều chiều, tránh chỉ nhìn một khía cạnh.",
        "level": "Vận dụng"
      },
      {
        "type": "tf",
        "prompt": "Việc chính quyền Khmer Đỏ bị lật đổ đồng nghĩa Campuchia lập tức giải quyết xong mọi khó khăn.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Sau khi thoát khỏi chế độ diệt chủng, Campuchia còn phải đối mặt với quá trình phục hồi lâu dài.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Nhận định nào đúng về mối quan hệ giữa bảo vệ biên giới Việt Nam và giúp đỡ nhân dân Campuchia?",
        "options": [
          "Hai nội dung có liên hệ trong cùng bối cảnh, nhưng cần phân biệt mục tiêu và kết quả cụ thể.",
          "Hai nội dung hoàn toàn không liên quan.",
          "Giúp đỡ Campuchia là nguyên nhân khiến Việt Nam từ bỏ chủ quyền.",
          "Bảo vệ biên giới chỉ có ý nghĩa với một địa phương."
        ],
        "answer": 0,
        "explain": "Một sự kiện có thể mang nhiều ý nghĩa; người học cần phân tích đúng từng phương diện thay vì đánh đồng.",
        "level": "Thông hiểu"
      },
      {
        "type": "multi",
        "prompt": "Chọn những kết quả có thể gắn với cuộc đấu tranh ở biên giới Tây Nam.",
        "options": [
          "Bảo vệ chủ quyền, an ninh biên giới Việt Nam.",
          "Góp phần giúp nhân dân Campuchia thoát khỏi chế độ Khmer Đỏ.",
          "Tạo tiền đề cho quá trình phục hồi Campuchia.",
          "Là sự kiện đánh dấu Việt Nam gia nhập WTO."
        ],
        "answer": [
          0,
          1,
          2
        ],
        "explain": "Ba phương án đầu gắn với kết quả và tác động của cuộc đấu tranh; WTO là sự kiện hội nhập kinh tế nhiều thập niên sau.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Bài học về cách đánh giá sự kiện lịch sử rút ra từ nội dung này là gì?",
        "options": [
          "Phải phân biệt nguyên nhân, mục tiêu, kết quả trực tiếp và tác động lâu dài.",
          "Chỉ cần nhớ kết quả cuối cùng.",
          "Có thể thay thế chứng cứ bằng cảm nhận cá nhân.",
          "Không cần đặt sự kiện trong bối cảnh khu vực."
        ],
        "answer": 0,
        "explain": "Tư duy lịch sử yêu cầu phân tích bối cảnh, nguyên nhân, diễn biến và tác động ở nhiều cấp độ.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Chiến thắng biên giới Tây Nam của quân dân Việt Nam có ý nghĩa nào đối với cách mạng Cam-pu-chia?",
        "options": [
          "Tạo điều kiện thuận lợi cho cách mạng Cam-pu-chia giành thắng lợi.",
          "Tiêu diệt hoàn toàn mọi tàn dư của chế độ Pôn Pốt ngay lập tức.",
          "Tăng cường tình đoàn kết giữa tất cả các nước Đông Nam Á.",
          "Làm cho Cam-pu-chia lập tức giải quyết xong mọi khó khăn."
        ],
        "answer": 0,
        "explain": "Thắng lợi của cuộc đấu tranh tạo thời cơ thuận lợi cho cách mạng Cam-pu-chia giành thắng lợi; không nên hiểu rằng mọi khó khăn của đất nước này được giải quyết ngay lập tức.",
        "level": "Thông hiểu"
      },
      {
        "type": "tfset",
        "prompt": "Đọc khái quát về cuộc đấu tranh ở biên giới Tây Nam và xác định tính đúng/sai của từng nhận định.",
        "source": "Tư liệu khái quát: Quân dân Việt Nam chiến đấu chống lại hành động xâm lược của chính quyền Pôn Pốt ở biên giới Tây Nam. Sau đó, quân tình nguyện Việt Nam phối hợp với lực lượng cách mạng Cam-pu-chia, góp phần lật đổ chính quyền Pôn Pốt, bảo vệ chủ quyền Việt Nam và hỗ trợ nhân dân Cam-pu-chia thoát khỏi chế độ diệt chủng. Cuộc đấu tranh để lại bài học về bảo vệ Tổ quốc, đoàn kết dân tộc và hợp tác quốc tế.",
        "statements": [
          "Cuộc đấu tranh ở biên giới Tây Nam góp phần làm thất bại âm mưu xâm lược của tập đoàn Pôn Pốt.",
          "Cuộc đấu tranh thể hiện tinh thần đoàn kết giữa nhân dân Việt Nam và nhân dân Cam-pu-chia.",
          "Cuộc chiến đấu ở biên giới Tây Nam trực tiếp chống lại hành động tiến công của quân đội Trung Quốc.",
          "Cuộc đấu tranh để lại bài học về xây dựng nền quốc phòng toàn dân và tăng cường hợp tác quốc tế."
        ],
        "answer": [
          true,
          true,
          false,
          true
        ],
        "explain": "Đúng: a, b, d. Sai: c. Đối tượng trực tiếp ở biên giới Tây Nam là lực lượng của chính quyền Pôn Pốt; không đồng nhất mặt trận này với cuộc chiến đấu bảo vệ biên giới phía Bắc.",
        "level": "Vận dụng"
      }
    ],

    // [l94] Lớp 9 - Chiến đấu bảo vệ biên giới phía Bắc (13 câu hỏi)
    "l94": [
      {
        "type": "mcq",
        "prompt": "Sự kiện ngày 17-2-1979 là gì?",
        "options": [
          "Trung Quốc mở cuộc tiến công quy mô lớn trên tuyến biên giới phía Bắc Việt Nam.",
          "Việt Nam mở công cuộc Đổi mới.",
          "Việt Nam gia nhập ASEAN.",
          "Việt Nam bình thường hóa quan hệ với Hoa Kỳ."
        ],
        "answer": 0,
        "explain": "Ngày 17-2-1979 là mốc mở đầu cuộc chiến đấu bảo vệ biên giới phía Bắc.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Mốc 5-3-1979 cần được hiểu chính xác là gì?",
        "options": [
          "Trung Quốc tuyên bố rút quân.",
          "Toàn bộ quan hệ Việt Nam – Trung Quốc được bình thường hóa.",
          "Mọi xung đột biên giới chấm dứt hoàn toàn.",
          "Việt Nam hoàn thành công cuộc Đổi mới."
        ],
        "answer": 0,
        "explain": "5-3-1979 là mốc Trung Quốc tuyên bố rút quân; quá trình rút quân diễn ra trong tháng 3.",
        "level": "Nhận biết"
      },
      {
        "type": "tf",
        "prompt": "Sau tháng 3-1979, mọi căng thẳng trên tuyến biên giới phía Bắc lập tức chấm dứt hoàn toàn.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Tình hình biên giới còn căng thẳng và xung đột ở một số khu vực trong thập niên 1980.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao cần phân biệt “tuyên bố rút quân” với “tình hình biên giới ổn định”?",
        "options": [
          "Vì tuyên bố rút quân là một mốc sự kiện, còn ổn định là quá trình rộng hơn và có thể kéo dài.",
          "Vì hai cụm từ chỉ cùng một việc, không có khác biệt.",
          "Vì ổn định biên giới chỉ phụ thuộc vào một văn bản.",
          "Vì mốc thời gian không có ý nghĩa trong nghiên cứu lịch sử."
        ],
        "answer": 0,
        "explain": "Một tuyên bố chính trị không đồng nghĩa mọi vấn đề thực tế được giải quyết ngay; cần xem xét diễn biến tiếp theo.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Điều gì được thể hiện qua cuộc chiến đấu bảo vệ biên giới phía Bắc?",
        "options": [
          "Quyết tâm bảo vệ độc lập, chủ quyền và toàn vẹn lãnh thổ của Việt Nam.",
          "Việt Nam từ bỏ nhiệm vụ bảo vệ biên giới.",
          "Mọi quan hệ quốc tế đều không cần đến ngoại giao.",
          "Các vấn đề biên giới không ảnh hưởng đến an ninh quốc gia."
        ],
        "answer": 0,
        "explain": "Cuộc chiến đấu thể hiện quyết tâm bảo vệ chủ quyền và toàn vẹn lãnh thổ.",
        "level": "Thông hiểu"
      },
      {
        "type": "order",
        "prompt": "Sắp xếp hai mốc theo đúng trình tự thời gian.",
        "items": [
          "Trung Quốc tuyên bố rút quân.",
          "Trung Quốc mở cuộc tiến công trên tuyến biên giới phía Bắc."
        ],
        "answer": [
          1,
          0
        ],
        "explain": "Ngày 17-2-1979 diễn ra cuộc tiến công; ngày 5-3-1979 Trung Quốc tuyên bố rút quân.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Trong diễn biến chiến đấu bảo vệ biên giới phía Bắc, ngày 5-3-1979 được ghi nhận là mốc nào?",
        "options": [
          "Ngày quân Trung Quốc bắt đầu tiến công.",
          "Ngày kết thúc hoàn toàn mọi căng thẳng biên giới.",
          "Ngày Việt Nam thông qua Luật Biển.",
          "Ngày Trung Quốc tuyên bố rút quân."
        ],
        "answer": 3,
        "explain": "Ngày 5-3-1979, Trung Quốc tuyên bố rút quân. Tuy nhiên, tình hình biên giới vẫn căng thẳng đến cuối năm 1989.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao không nên đồng nhất tuyên bố rút quân tháng 3-1979 với việc chấm dứt ngay cuộc đấu tranh bảo vệ biên giới phía Bắc?",
        "options": [
          "Vì căng thẳng và xung đột ở một số khu vực còn kéo dài đến cuối năm 1989.",
          "Vì sau đó Việt Nam chuyển toàn bộ hoạt động sang biên giới Tây Nam.",
          "Vì hai nước đã lập tức hoàn tất mọi vấn đề biên giới.",
          "Vì cuộc chiến đấu chỉ diễn ra trên biển."
        ],
        "answer": 0,
        "explain": "SGK nêu rõ tình hình tuyến biên giới phía Bắc tiếp tục căng thẳng đến cuối năm 1989, đặc biệt tại Vị Xuyên.",
        "level": "Thông hiểu"
      },
      {
        "type": "tfset",
        "prompt": "Dựa vào lược thuật thời gian, hãy xác định tính đúng/sai của từng nhận định.",
        "source": "Tư liệu khái quát: Ngày 17-2-1979, chiến sự bùng nổ dọc tuyến biên giới phía Bắc. Ngày 5-3-1979, Trung Quốc tuyên bố rút quân. Tình hình biên giới tiếp tục căng thẳng đến cuối năm 1989, trong đó Vị Xuyên là một địa bàn ác liệt.",
        "statements": [
          "Cuộc tiến công ở biên giới phía Bắc bắt đầu ngày 17-2-1979.",
          "Ngày 5-3-1979 là thời điểm Trung Quốc tuyên bố rút quân.",
          "Mọi căng thẳng trên tuyến biên giới phía Bắc chấm dứt ngay trong ngày 5-3-1979.",
          "Vị Xuyên gắn với cuộc đấu tranh bảo vệ biên giới phía Bắc, không phải biên giới Tây Nam."
        ],
        "answer": [
          true,
          true,
          false,
          true
        ],
        "explain": "Đúng: a, b, d. Sai: c. Tuyên bố rút quân không đồng nghĩa tình hình biên giới đã ổn định ngay; căng thẳng còn kéo dài đến cuối năm 1989.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Sau khi Trung Quốc tuyên bố rút quân ngày 5-3-1979, tình hình biên giới Việt – Trung diễn biến như thế nào?",
        "options": [
          "Trở lại bình thường ngay lập tức.",
          "Hoàn toàn yên bình, không còn căng thẳng.",
          "Tiếp tục căng thẳng trong những năm sau đó.",
          "Các nước lớn trực tiếp quản lí khu vực biên giới."
        ],
        "answer": 2,
        "explain": "Tuyên bố rút quân không đồng nghĩa tình hình biên giới lập tức ổn định; căng thẳng và xung đột ở một số khu vực còn kéo dài trong thập niên 1980.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Cuộc chiến đấu bảo vệ biên giới phía Bắc đã làm thất bại mục tiêu nào của quân đội Trung Quốc?",
        "options": [
          "Đánh chắc, tiến chắc.",
          "Kết thúc chiến tranh trong danh dự.",
          "Đánh nhanh, thắng nhanh.",
          "Bình định quân sự vùng tạm chiếm."
        ],
        "answer": 2,
        "explain": "Quân và dân Việt Nam chiến đấu kiên cường, làm thất bại mục tiêu “đánh nhanh, thắng nhanh” của quân đội Trung Quốc.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Tính chất của cuộc chiến tranh bảo vệ biên giới phía Bắc của quân dân Việt Nam (1979–1989) là gì?",
        "options": [
          "Chiến tranh giải phóng.",
          "Chiến tranh cải lương.",
          "Nội chiến.",
          "Chiến tranh tự vệ, bảo vệ Tổ quốc."
        ],
        "answer": 3,
        "explain": "Đây là cuộc chiến đấu tự vệ chính đáng nhằm bảo vệ độc lập, chủ quyền và toàn vẹn lãnh thổ của Việt Nam.",
        "level": "Thông hiểu"
      },
      {
        "type": "tfset",
        "prompt": "Đọc đoạn tư liệu về mặt trận Vị Xuyên và xác định tính đúng/sai của từng nhận định.",
        "source": "“Chiến sự xảy ra ác liệt tại xã Thanh Thủy, Minh Tân, Thanh Đức... Tại mặt trận Vị Xuyên đã có hơn một chục sư đoàn bộ binh luân phiên tham gia chiến đấu. Các đơn vị bộ đội chủ lực của Bộ và Quân khu cùng với bộ đội địa phương, dân quân tự vệ của tỉnh và nhân dân đã quyết tâm chiến đấu giành giật với địch từng chiến hào, từng điểm cao để giữ vững chủ quyền biên giới quốc gia, gần chục năm ròng, chưa khi nào Vị Xuyên ngớt tiếng pháo, đạn súng cối từ bên kia biên giới rót sang”. (Nguyễn Đức Huy, *Hồi ức chiến tranh Vị Xuyên*, NXB Thông tin và Truyền thông, Hà Nội, 2019, tr. 66–67).",
        "statements": [
          "Đoạn trích cho thấy ý chí quyết tâm bảo vệ và giữ vững chủ quyền biên giới quốc gia của quân và dân ta.",
          "Trên thực tế, ở một số vùng biên giới phía Bắc, cuộc chiến đấu bảo vệ biên giới kéo dài đến năm 1989.",
          "Đoạn trích cung cấp thông tin về cuộc chiến tranh bảo vệ biên giới Tây Nam cuối năm 1978 – đầu năm 1979.",
          "Vị Xuyên là một trong những mặt trận ác liệt trong cuộc chiến đấu bảo vệ biên giới phía Bắc."
        ],
        "answer": [
          true,
          true,
          false,
          true
        ],
        "explain": "Đúng: a, b, d. Sai: c. Tư liệu nói về mặt trận Vị Xuyên thuộc cuộc chiến đấu bảo vệ biên giới phía Bắc; không phải mặt trận Tây Nam.",
        "level": "Vận dụng"
      }
    ],

    // [l95] Lớp 9 - Bảo vệ chủ quyền Biển Đông (12 câu hỏi)
    "l95": [
      {
        "type": "mcq",
        "prompt": "Ngày 12-5-1977, Chính phủ Việt Nam ban hành văn kiện nào?",
        "options": [
          "Tuyên bố về lãnh hải, vùng tiếp giáp, vùng đặc quyền kinh tế và thềm lục địa.",
          "Luật Biển Việt Nam.",
          "Tuyên bố DOC.",
          "Công ước Liên hợp quốc về Luật Biển."
        ],
        "answer": 0,
        "explain": "Ngày 12-5-1977, Chính phủ ra tuyên bố xác định các vùng biển Việt Nam.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Việt Nam phê chuẩn UNCLOS 1982 vào năm nào?",
        "options": [
          "1982",
          "1988",
          "1994",
          "2012"
        ],
        "answer": 2,
        "explain": "Việt Nam phê chuẩn UNCLOS năm 1994; Công ước có hiệu lực vào tháng 12-1994.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Tháng 3-1988, sự kiện nào diễn ra tại quần đảo Trường Sa?",
        "options": [
          "Lực lượng Trung Quốc tấn công các đảo Gạc Ma, Cô Lin và Len Đao.",
          "Việt Nam gia nhập ASEAN.",
          "Quốc hội thông qua Luật Biển Việt Nam.",
          "Việt Nam phê chuẩn UNCLOS 1982."
        ],
        "answer": 0,
        "explain": "Tháng 3-1988, Trung Quốc tấn công Gạc Ma, Cô Lin và Len Đao; nhiều chiến sĩ Hải quân Việt Nam đã hi sinh khi bảo vệ biển đảo.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao việc phê chuẩn UNCLOS 1982 có ý nghĩa đối với Việt Nam?",
        "options": [
          "Tạo cơ sở pháp lí quốc tế quan trọng cho việc xác định quyền và nghĩa vụ trên biển.",
          "Thay thế mọi hoạt động thực thi chủ quyền trên thực địa.",
          "Làm chấm dứt ngay mọi tranh chấp trên Biển Đông.",
          "Cho phép bỏ qua các nguyên tắc luật pháp quốc tế."
        ],
        "answer": 0,
        "explain": "UNCLOS là khuôn khổ pháp lí quốc tế quan trọng; việc phê chuẩn không tự động chấm dứt tranh chấp.",
        "level": "Thông hiểu"
      },
      {
        "type": "multi",
        "prompt": "Chọn các hoạt động thể hiện việc Việt Nam thực thi và bảo vệ chủ quyền biển đảo theo nội dung bài học.",
        "options": [
          "Ban hành tuyên bố về các vùng biển.",
          "Thành lập đơn vị hành chính ở Hoàng Sa và Trường Sa.",
          "Tổ chức khảo sát, xây dựng công trình và đưa dân ra sinh sống trên đảo.",
          "Từ bỏ mọi hoạt động quản lí và ngoại giao."
        ],
        "answer": [
          0,
          1,
          2
        ],
        "explain": "Các hoạt động pháp lí, hành chính và thực tiễn đều góp phần thực thi chủ quyền; không có việc từ bỏ quản lí.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Cách tiếp cận nào phù hợp nhất khi giải quyết tranh chấp chủ quyền trên Biển Đông?",
        "options": [
          "Kiên trì biện pháp phù hợp luật pháp quốc tế, bảo vệ lợi ích quốc gia và giữ hoà bình, ổn định.",
          "Chỉ dựa vào các bài đăng mạng xã hội.",
          "Không cần chứng cứ lịch sử và pháp lí.",
          "Từ bỏ đối thoại và các cơ chế quốc tế."
        ],
        "answer": 0,
        "explain": "SGK nhấn mạnh đấu tranh kiên quyết, kiên trì bằng biện pháp phù hợp nguyên tắc cơ bản của luật pháp quốc tế.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Tuyên bố ngày 12-5-1977 của Chính phủ Việt Nam đề cập trực tiếp đến nội dung nào?",
        "options": [
          "Việc gia nhập ASEAN.",
          "Việc thành lập huyện đảo Trường Sa.",
          "Các vùng biển và thềm lục địa thuộc phạm vi quyền của Việt Nam.",
          "Việc kí kết Hiệp định Paris."
        ],
        "answer": 2,
        "explain": "Ngày 12-5-1977, Chính phủ ra tuyên bố về lãnh hải, vùng tiếp giáp, vùng đặc quyền kinh tế và thềm lục địa Việt Nam.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Điểm nổi bật trong cách Việt Nam giải quyết các tranh chấp chủ quyền trên Biển Đông là gì?",
        "options": [
          "Kiên quyết, kiên trì bằng biện pháp phù hợp với luật pháp quốc tế, hướng tới hòa bình và ổn định.",
          "Chỉ sử dụng một biện pháp quân sự.",
          "Từ bỏ hoạt động ngoại giao và pháp lí.",
          "Không cần dựa trên chứng cứ lịch sử và pháp lí."
        ],
        "answer": 0,
        "explain": "SGK nhấn mạnh phương châm kiên quyết, kiên trì, phù hợp với nguyên tắc cơ bản của luật pháp quốc tế, bảo vệ lợi ích quốc gia và giữ gìn hòa bình.",
        "level": "Thông hiểu"
      },
      {
        "type": "tfset",
        "prompt": "Đọc các mốc sự kiện và đánh dấu Đúng/Sai cho từng nhận định.",
        "source": "Lược đồ mốc pháp lí và quản lí biển đảo: 12-5-1977, Việt Nam công bố tuyên bố về các vùng biển; năm 1982, thành lập huyện đảo Hoàng Sa và Trường Sa; tháng 3-1988 xảy ra chiến sự tại Gạc Ma, Cô Lin, Len Đao; năm 1994, Việt Nam phê chuẩn UNCLOS 1982; năm 2012, Quốc hội thông qua Luật Biển Việt Nam.",
        "statements": [
          "Tuyên bố ngày 12-5-1977 đề cập cả vùng đặc quyền kinh tế và thềm lục địa.",
          "Năm 1982, Nhà nước thành lập huyện đảo Hoàng Sa và huyện đảo Trường Sa.",
          "Các đảo Gạc Ma, Cô Lin và Len Đao gắn với sự kiện tháng 3-1988.",
          "Luật Biển Việt Nam được thông qua năm 2012, trước khi Việt Nam phê chuẩn UNCLOS vào năm 1994."
        ],
        "answer": [
          true,
          true,
          true,
          false
        ],
        "explain": "Đúng: a, b, c. Sai: d vì năm 1994 diễn ra trước năm 2012. Cần phân biệt mốc phê chuẩn UNCLOS với mốc thông qua Luật Biển Việt Nam.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Nội dung nào sau đây không phải là nguyên tắc trong đấu tranh bảo vệ chủ quyền quốc gia trên Biển Đông?",
        "options": [
          "Bảo vệ vững chắc chủ quyền và lợi ích quốc gia.",
          "Kiên quyết đấu tranh trên cơ sở luật pháp quốc tế.",
          "Góp phần giữ vững hòa bình, ổn định.",
          "Ưu tiên sử dụng vũ lực để giải quyết tranh chấp."
        ],
        "answer": 3,
        "explain": "Bảo vệ chủ quyền cần kiên quyết, kiên trì bằng biện pháp phù hợp và trên cơ sở luật pháp quốc tế; ưu tiên sử dụng vũ lực để giải quyết tranh chấp không phải nguyên tắc.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Chủ trương nhất quán của Việt Nam trong việc giải quyết các tranh chấp trên Biển Đông là gì?",
        "options": [
          "Sử dụng biện pháp hòa bình, tuân thủ luật pháp quốc tế.",
          "Xây dựng căn cứ hải quân để khẳng định chủ quyền.",
          "Kiên quyết sử dụng biện pháp quân sự cứng rắn.",
          "Đàm phán bằng cách chia sẻ chủ quyền cho các bên."
        ],
        "answer": 0,
        "explain": "Việt Nam kiên trì giải quyết bất đồng bằng biện pháp hòa bình, phù hợp với luật pháp quốc tế, đồng thời bảo vệ chủ quyền và lợi ích hợp pháp của quốc gia.",
        "level": "Thông hiểu"
      },
      {
        "type": "tfset",
        "prompt": "Dựa vào thông tin khái quát về việc bảo vệ chủ quyền trên Biển Đông, hãy xác định tính đúng/sai của từng nhận định.",
        "source": "Thông tin khái quát: Việt Nam bảo vệ chủ quyền, quyền và lợi ích hợp pháp trên Biển Đông bằng cách kết hợp cơ sở lịch sử, chứng cứ pháp lí, hoạt động thực thi chủ quyền và đấu tranh ngoại giao. Việt Nam kiên trì giải quyết bất đồng bằng biện pháp hòa bình, tôn trọng luật pháp quốc tế, góp phần giữ vững độc lập, chủ quyền và hòa bình, ổn định khu vực.",
        "statements": [
          "Thông tin phản ánh cuộc đấu tranh bảo vệ chủ quyền quốc gia của Việt Nam trên Biển Đông.",
          "Trong đấu tranh bảo vệ chủ quyền biển đảo, Chính phủ Việt Nam chỉ sử dụng biện pháp ngoại giao.",
          "Việt Nam kiên định nguyên tắc giữ vững độc lập và chủ quyền quốc gia trong quá trình đấu tranh.",
          "Quá trình đấu tranh bảo vệ chủ quyền trên Biển Đông để lại bài học về việc kết hợp nhiều biện pháp và tuân thủ luật pháp quốc tế."
        ],
        "answer": [
          true,
          false,
          true,
          true
        ],
        "explain": "Đúng: a, c, d. Sai: b. Việt Nam không chỉ sử dụng ngoại giao mà kết hợp cơ sở lịch sử, chứng cứ pháp lí, hoạt động thực thi chủ quyền và các biện pháp phù hợp khác.",
        "level": "Vận dụng"
      }
    ],

    // [l96] Lớp 9 - So sánh các mặt trận bảo vệ Tổ quốc (7 câu hỏi)
    "l96": [
      {
        "type": "mcq",
        "prompt": "Mốc nào gắn với cuộc tiến công quy mô lớn của quân Pôn Pốt vào Tây Ninh?",
        "options": [
          "22-12-1978",
          "17-2-1979",
          "5-3-1979",
          "Đại hội VI năm 1986"
        ],
        "answer": 0,
        "explain": "Ngày 22-12-1978, quân Pôn Pốt tiến công quy mô lớn vào Tây Ninh; quân dân Việt Nam thực hiện quyền tự vệ chính đáng và mở cuộc tổng phản công.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Cặp sự kiện nào gắn với chiến đấu bảo vệ biên giới phía Bắc?",
        "options": [
          "17-2-1979 và 5-3-1979",
          "22-12-1978 và 7-1-1979",
          "1986 và 1995",
          "1996 và 2006"
        ],
        "answer": 0,
        "explain": "17-2-1979 là ngày cuộc tiến công bắt đầu; 5-3-1979 là ngày Trung Quốc tuyên bố rút quân.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Điểm khác biệt nổi bật trong phương thức đấu tranh bảo vệ chủ quyền Biển Đông so với chiến đấu ở biên giới trên bộ là gì?",
        "options": [
          "Nhấn mạnh cơ sở pháp lí, chứng cứ lịch sử, ngoại giao và giải pháp hòa bình.",
          "Không liên quan đến chủ quyền quốc gia.",
          "Chỉ diễn ra trong một ngày duy nhất.",
          "Không cần sự tham gia của Nhà nước."
        ],
        "answer": 0,
        "explain": "Bảo vệ chủ quyền biển đảo đòi hỏi vận dụng tổng hợp phương thức pháp lí, ngoại giao và thực thi phù hợp.",
        "level": "Thông hiểu"
      },
      {
        "type": "match",
        "prompt": "Ghép sự kiện với mốc phù hợp.",
        "pairs": [
          [
            "Pôn Pốt tiến công quy mô lớn vào Tây Ninh",
            "22-12-1978"
          ],
          [
            "Phnom Penh được giải phóng",
            "7-1-1979"
          ],
          [
            "Tiến công trên tuyến biên giới phía Bắc",
            "17-2-1979"
          ],
          [
            "Tuyên bố rút quân",
            "5-3-1979"
          ]
        ],
        "explain": "Ghép đúng giúp phân biệt hai mặt trận và tránh nhầm các mốc gần nhau.",
        "level": "Vận dụng"
      },
      {
        "type": "tf",
        "prompt": "Cuộc đấu tranh ở biên giới Tây Nam và biên giới phía Bắc đều diễn ra sau khi Việt Nam thống nhất năm 1975.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 0,
        "explain": "Cả hai đều thuộc nội dung đấu tranh bảo vệ Tổ quốc từ sau tháng 4-1975.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Nếu một câu hỏi yêu cầu giải thích vì sao không thể đánh đồng hai cuộc đấu tranh ở biên giới với vấn đề Biển Đông, lựa chọn tốt nhất là gì?",
        "options": [
          "Vì bối cảnh, đối tượng, diễn biến và phương thức bảo vệ chủ quyền có đặc điểm khác nhau.",
          "Vì chúng không thuộc lịch sử Việt Nam.",
          "Vì tất cả diễn ra ở cùng một địa điểm.",
          "Vì chỉ có một sự kiện có ý nghĩa lịch sử."
        ],
        "answer": 0,
        "explain": "So sánh lịch sử phải chỉ ra điểm giống và khác, không gom các sự kiện khác nhau thành một.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Một điểm giống nhau giữa cuộc chiến đấu bảo vệ biên giới Tây Nam và biên giới phía Bắc là gì?",
        "options": [
          "Đều nhằm bảo vệ chủ quyền quốc gia và toàn vẹn lãnh thổ.",
          "Đều chống lại cùng một đối tượng là quân Trung Quốc.",
          "Đều chống lại cùng một đối tượng là quân Pôn Pốt.",
          "Đều trực tiếp mở đầu công cuộc Đổi mới năm 1986."
        ],
        "answer": 0,
        "explain": "Dù đối tượng và diễn biến khác nhau, cả hai cuộc chiến đấu đều gắn với nhiệm vụ bảo vệ chủ quyền quốc gia và toàn vẹn lãnh thổ.",
        "level": "Thông hiểu"
      }
    ],

    // [l97] Lớp 9 - Ý nghĩa lịch sử của cuộc đấu tranh (7 câu hỏi)
    "l97": [
      {
        "type": "mcq",
        "prompt": "Ý nghĩa trực tiếp và bao trùm của các cuộc đấu tranh bảo vệ Tổ quốc sau năm 1975 là gì?",
        "options": [
          "Bảo vệ độc lập, chủ quyền và toàn vẹn lãnh thổ.",
          "Mở đầu công cuộc Đổi mới năm 1986.",
          "Thành lập ASEAN.",
          "Hoàn thành công nghiệp hóa đất nước."
        ],
        "answer": 0,
        "explain": "Các cuộc đấu tranh nhằm bảo vệ chủ quyền, thống nhất và toàn vẹn lãnh thổ của Tổ quốc.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Các cuộc đấu tranh bảo vệ Tổ quốc thể hiện rõ truyền thống nào của dân tộc Việt Nam?",
        "options": [
          "Lòng yêu nước và ý chí bảo vệ độc lập, chủ quyền.",
          "Tư tưởng biệt lập với thế giới.",
          "Sự từ bỏ trách nhiệm cộng đồng.",
          "Quan niệm chỉ phát triển kinh tế, không cần quốc phòng."
        ],
        "answer": 0,
        "explain": "Tinh thần yêu nước, đoàn kết và ý chí độc lập là những truyền thống được thể hiện rõ.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Ý nghĩa của đấu tranh bảo vệ Tổ quốc chỉ giới hạn ở kết quả quân sự trước mắt.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Cần đánh giá cả ý nghĩa chính trị, tinh thần, ngoại giao và tác động lâu dài đối với môi trường hòa bình.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao bảo vệ Tổ quốc có quan hệ chặt chẽ với xây dựng đất nước?",
        "options": [
          "Vì chủ quyền và môi trường hòa bình là điều kiện quan trọng để phát triển bền vững.",
          "Vì hai nhiệm vụ có cùng một nội dung.",
          "Vì phát triển kinh tế làm nhiệm vụ bảo vệ chủ quyền mất đi.",
          "Vì chỉ khi có chiến tranh mới cần xây dựng đất nước."
        ],
        "answer": 0,
        "explain": "An ninh, chủ quyền và hòa bình tạo điều kiện để tập trung nguồn lực cho phát triển; phát triển cũng củng cố tiềm lực quốc gia.",
        "level": "Vận dụng"
      },
      {
        "type": "multi",
        "prompt": "Chọn những phương diện thể hiện ý nghĩa lịch sử của các cuộc đấu tranh bảo vệ Tổ quốc.",
        "options": [
          "Bảo vệ lãnh thổ và an ninh quốc gia.",
          "Khẳng định tinh thần yêu nước, đoàn kết.",
          "Góp phần giữ môi trường hòa bình để xây dựng đất nước.",
          "Tự động giải quyết mọi bất đồng quốc tế."
        ],
        "answer": [
          0,
          1,
          2
        ],
        "explain": "Ba phương diện đầu có cơ sở lịch sử; không có cuộc đấu tranh nào tự động giải quyết mọi bất đồng quốc tế.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Một học sinh kết luận “sau năm 1975, lịch sử bảo vệ Tổ quốc đã kết thúc”. Cách phản biện nào thuyết phục nhất?",
        "options": [
          "Thống nhất đất nước không làm mất đi các thách thức chủ quyền, an ninh; nhiệm vụ bảo vệ Tổ quốc tiếp tục trong điều kiện mới.",
          "Lịch sử chỉ gồm các sự kiện trước năm 1945.",
          "Sau năm 1975 không còn sự kiện lịch sử nào.",
          "Bảo vệ Tổ quốc chỉ là nhiệm vụ trong thời chiến."
        ],
        "answer": 0,
        "explain": "Nhiệm vụ bảo vệ Tổ quốc tiếp diễn cả trong hòa bình, thông qua quốc phòng, an ninh, đối ngoại và bảo vệ chủ quyền.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Trong những năm 1976–1986, nhân dân Việt Nam thực hiện một trong những nhiệm vụ nào sau đây?",
        "options": [
          "Tiếp tục kháng chiến chống Mỹ, cứu nước.",
          "Tiến hành kháng chiến chống thực dân Pháp.",
          "Đấu tranh giành chính quyền trên phạm vi cả nước.",
          "Đấu tranh bảo vệ Tổ quốc."
        ],
        "answer": 3,
        "explain": "Sau khi đất nước thống nhất, nhiệm vụ bảo vệ Tổ quốc tiếp tục được đặt ra trong bối cảnh mới, bên cạnh nhiệm vụ xây dựng đất nước.",
        "level": "Nhận biết"
      }
    ],

    // [l98] Lớp 9 - Bài học từ các cuộc kháng chiến (9 câu hỏi)
    "l98": [
      {
        "type": "mcq",
        "prompt": "Bài học nào nhấn mạnh việc nuôi dưỡng động lực tinh thần trong sự nghiệp bảo vệ Tổ quốc?",
        "options": [
          "Không ngừng phát huy tinh thần yêu nước của các tầng lớp nhân dân.",
          "Chỉ chú trọng phát triển kinh tế.",
          "Tách rời nhân dân khỏi nhiệm vụ bảo vệ Tổ quốc.",
          "Chỉ dựa vào sự giúp đỡ bên ngoài."
        ],
        "answer": 0,
        "explain": "Tinh thần yêu nước tạo nên sức mạnh tổng hợp của dân tộc.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao củng cố khối đại đoàn kết toàn dân được xem là bài học quan trọng?",
        "options": [
          "Vì đoàn kết tập hợp và phát huy sức mạnh của các tầng lớp nhân dân.",
          "Vì đoàn kết làm mất đi vai trò của nhân dân.",
          "Vì đoàn kết thay thế mọi nhiệm vụ quốc phòng.",
          "Vì đoàn kết chỉ cần thiết trong thời chiến."
        ],
        "answer": 0,
        "explain": "Đại đoàn kết là nguồn sức mạnh xuyên suốt trong đấu tranh giành độc lập và bảo vệ Tổ quốc.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Theo bài học lịch sử, xây dựng đất nước vững mạnh cũng góp phần tạo tiềm lực cho nhiệm vụ bảo vệ Tổ quốc.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 0,
        "explain": "Xây dựng và bảo vệ là hai nhiệm vụ chiến lược có quan hệ chặt chẽ, tác động qua lại.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "“Kết hợp sức mạnh dân tộc với sức mạnh thời đại” được hiểu đúng nhất là gì?",
        "options": [
          "Phát huy nội lực dân tộc đồng thời tranh thủ điều kiện, sự ủng hộ và thành tựu tiến bộ của thế giới.",
          "Thay thế nội lực bằng nguồn lực bên ngoài.",
          "Đóng cửa, không hợp tác quốc tế.",
          "Chỉ quan tâm đến sức mạnh quân sự."
        ],
        "answer": 0,
        "explain": "Bài học yêu cầu kết hợp hai nguồn sức mạnh; sức mạnh dân tộc giữ vai trò quyết định.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Bài học thứ tư trong SGK nhấn mạnh nội dung nào?",
        "options": [
          "Phát triển sáng tạo nghệ thuật chiến tranh nhân dân, xây dựng nền quốc phòng toàn dân.",
          "Chỉ tập trung vào hoạt động ngoại giao.",
          "Tách quốc phòng khỏi sự tham gia của nhân dân.",
          "Giữ nguyên mọi phương thức quân sự trong mọi hoàn cảnh."
        ],
        "answer": 0,
        "explain": "Bài học thứ tư đề cập nghệ thuật chiến tranh nhân dân và xây dựng nền quốc phòng toàn dân.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Một địa phương giáo dục truyền thống yêu nước, củng cố đoàn kết cộng đồng, phát triển kinh tế đồng thời chăm lo quốc phòng – an ninh. Việc này vận dụng nhóm bài học nào?",
        "options": [
          "Phát huy yêu nước, đại đoàn kết và gắn xây dựng với bảo vệ Tổ quốc.",
          "Chỉ vận dụng bài học về đối ngoại.",
          "Chỉ vận dụng bài học về tăng trưởng GDP.",
          "Không liên quan đến bài học lịch sử."
        ],
        "answer": 0,
        "explain": "Tình huống kết hợp nhiều bài học cơ bản: yêu nước, đoàn kết và kết hợp xây dựng với bảo vệ.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Bài học nào thể hiện rõ nhất yêu cầu kết hợp hai nhiệm vụ chiến lược trong sự nghiệp bảo vệ Tổ quốc?",
        "options": [
          "Chỉ tập trung xây dựng kinh tế, không cần quan tâm quốc phòng.",
          "Kết hợp sức mạnh dân tộc với sức mạnh thời đại, đồng thời gắn xây dựng đất nước với bảo vệ Tổ quốc.",
          "Tách rời đoàn kết dân tộc khỏi hợp tác quốc tế.",
          "Xem hoạt động ngoại giao là không cần thiết."
        ],
        "answer": 1,
        "explain": "Bài học lịch sử nhấn mạnh kết hợp sức mạnh dân tộc và sức mạnh thời đại, kết hợp chặt chẽ xây dựng với bảo vệ Tổ quốc.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Nội dung nào sau đây là nguyên nhân chủ quan góp phần dẫn đến thắng lợi của cuộc đấu tranh bảo vệ Tổ quốc từ sau tháng 4-1975?",
        "options": [
          "Mục đích đấu tranh của nhân dân Việt Nam là chính nghĩa.",
          "Kẻ thù gặp khó khăn trong quá trình xâm lược.",
          "Tương quan lực lượng quân sự luôn nghiêng hẳn về phía Việt Nam.",
          "Việt Nam nhận được sự ủng hộ, giúp đỡ to lớn từ bên ngoài."
        ],
        "answer": 0,
        "explain": "Tính chính nghĩa của mục tiêu đấu tranh là yếu tố thuộc về phía Việt Nam. Khó khăn của đối phương và sự ủng hộ từ bên ngoài là những yếu tố khách quan.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Tổ chức nào có vai trò tập hợp, đoàn kết các tầng lớp nhân dân Việt Nam trong sự nghiệp bảo vệ chủ quyền đất nước sau năm 1975?",
        "options": [
          "Ban Chấp hành Trung ương Đảng.",
          "Mặt trận Tổ quốc Việt Nam.",
          "Ban Tuyên giáo Trung ương.",
          "Ban Dân vận Trung ương."
        ],
        "answer": 1,
        "explain": "Mặt trận Tổ quốc Việt Nam là tổ chức liên minh chính trị, liên hiệp tự nguyện, có vai trò tập hợp và phát huy sức mạnh đại đoàn kết toàn dân tộc.",
        "level": "Thông hiểu"
      }
    ],

    // [l99] Lớp 9 - Luyện tư duy lịch sử Bài 9 (6 câu hỏi)
    "l99": [
      {
        "type": "mcq",
        "prompt": "Khi phân tích một sự kiện lịch sử, trình tự nào giúp lập luận đầy đủ nhất?",
        "options": [
          "Bối cảnh – nguyên nhân – diễn biến – kết quả – ý nghĩa.",
          "Ý nghĩa – kết quả – bối cảnh – nguyên nhân.",
          "Chỉ nêu ngày tháng và nhân vật.",
          "Nêu cảm nhận trước rồi tìm dữ kiện sau."
        ],
        "answer": 0,
        "explain": "Khung năm bước giúp người học thấy được mối quan hệ từ điều kiện hình thành đến tác động của sự kiện.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Khi so sánh hai cuộc đấu tranh, việc đầu tiên nên làm là gì?",
        "options": [
          "Xác định tiêu chí so sánh chung.",
          "Chọn sự kiện mình thích hơn.",
          "Chỉ so sánh độ dài thời gian.",
          "Kết luận trước khi tìm điểm giống và khác."
        ],
        "answer": 0,
        "explain": "Tiêu chí rõ giúp so sánh có hệ thống và tránh nhận xét cảm tính.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Một tư liệu lịch sử đơn lẻ luôn phản ánh đầy đủ mọi khía cạnh của sự kiện.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Tư liệu có thể phản ánh một góc nhìn hoặc một phần sự kiện; cần đặt trong bối cảnh và đối chiếu nguồn khác.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Một bài viết không ghi tác giả, không dẫn nguồn nhưng khẳng định chắc chắn về một sự kiện. Nên làm gì?",
        "options": [
          "Kiểm tra xuất xứ và đối chiếu với nguồn đáng tin cậy trước khi sử dụng.",
          "Mặc nhiên xem là sự thật.",
          "Dùng số lượt chia sẻ làm chứng cứ.",
          "Bỏ qua bối cảnh lịch sử."
        ],
        "answer": 0,
        "explain": "Độ tin cậy của tư liệu cần được kiểm chứng, không thể chỉ dựa vào giọng điệu khẳng định.",
        "level": "Vận dụng"
      },
      {
        "type": "multi",
        "prompt": "Khi kiểm tra một tư liệu lịch sử, những câu hỏi nào hữu ích?",
        "options": [
          "Ai tạo lập tư liệu?",
          "Tư liệu ra đời khi nào và trong hoàn cảnh nào?",
          "Tư liệu nhằm mục đích gì?",
          "Tư liệu có phù hợp với những chứng cứ khác không?"
        ],
        "answer": [
          0,
          1,
          2,
          3
        ],
        "explain": "Cả bốn câu hỏi đều giúp đánh giá xuất xứ, bối cảnh, mục đích và mức độ đáng tin cậy của tư liệu.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Phát biểu nào là một nhận định có lập luận lịch sử tốt?",
        "options": [
          "Kết luận được hỗ trợ bằng dữ kiện và giải thích mối quan hệ giữa chúng.",
          "Kết luận chỉ dựa trên cảm xúc cá nhân.",
          "Nêu mốc thời gian nhưng không giải thích.",
          "Lặp lại đề bài bằng cách khác."
        ],
        "answer": 0,
        "explain": "Lập luận lịch sử tốt cần chứng cứ, giải thích và kết luận phù hợp với dữ kiện.",
        "level": "Vận dụng"
      }
    ],

    // [l101] Lớp 10 - Bối cảnh khởi đầu Đổi mới (11 câu hỏi)
    "l101": [
      {
        "type": "mcq",
        "prompt": "Đại hội nào đề ra đường lối Đổi mới ở Việt Nam?",
        "options": [
          "Đại hội VI của Đảng (12-1986).",
          "Đại hội IV của Đảng (1976).",
          "Đại hội VIII của Đảng (1996).",
          "Đại hội X của Đảng (2006)."
        ],
        "answer": 0,
        "explain": "Đại hội VI diễn ra tháng 12-1986 và đề ra đường lối Đổi mới.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Nguyên nhân sâu xa khiến Việt Nam phải tiến hành Đổi mới là gì?",
        "options": [
          "Những hạn chế của mô hình quản lí cũ cùng khủng hoảng kinh tế – xã hội và yêu cầu phát triển.",
          "Việt Nam đã đạt trình độ phát triển cao nhất.",
          "Nhu cầu thay đổi quốc kỳ và quốc ca.",
          "Việc Việt Nam gia nhập WTO."
        ],
        "answer": 0,
        "explain": "Đổi mới là yêu cầu khách quan từ thực tiễn trong nước, nhằm tháo gỡ khó khăn và tạo động lực phát triển.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Đường lối Đổi mới được đề ra lần đầu tại Đại hội VI vào tháng 12-1986.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 0,
        "explain": "Đây là mốc mở đầu công cuộc Đổi mới ở Việt Nam.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao cơ chế tập trung quan liêu, bao cấp bộc lộ hạn chế?",
        "options": [
          "Cách quản lí cứng nhắc làm giảm động lực sản xuất, phân phối kém hiệu quả và khó đáp ứng nhu cầu.",
          "Vì cơ chế này khuyến khích tối đa mọi nguồn lực.",
          "Vì nền kinh tế không có bất kì hoạt động sản xuất nào.",
          "Vì Việt Nam chưa có dân cư."
        ],
        "answer": 0,
        "explain": "Cơ chế bao cấp với cách quản lí tập trung đã bộc lộ hạn chế về hiệu quả, động lực và phân phối.",
        "level": "Thông hiểu"
      },
      {
        "type": "multi",
        "prompt": "Những yêu cầu nào góp phần thúc đẩy Việt Nam tiến hành Đổi mới?",
        "options": [
          "Khắc phục khủng hoảng kinh tế – xã hội.",
          "Nâng cao đời sống nhân dân.",
          "Phát huy năng lực sản xuất và các nguồn lực.",
          "Đóng cửa nền kinh tế lâu dài."
        ],
        "answer": [
          0,
          1,
          2
        ],
        "explain": "Đổi mới nhằm giải quyết khó khăn, phát huy nguồn lực và cải thiện đời sống; không phải đóng cửa nền kinh tế.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Nhận định nào phân biệt đúng “đổi mới” với “thay đổi mục tiêu phát triển”?",
        "options": [
          "Đổi mới là điều chỉnh tư duy và cách làm để phát triển hiệu quả hơn, không đồng nghĩa từ bỏ mục tiêu đã lựa chọn.",
          "Đổi mới đồng nghĩa phủ nhận toàn bộ quá khứ.",
          "Đổi mới chỉ là thay đổi tên các cơ quan.",
          "Đổi mới chỉ diễn ra trong một ngành."
        ],
        "answer": 0,
        "explain": "Đổi mới nhấn mạnh đổi mới tư duy, cơ chế và phương thức phát triển; cần phân biệt với việc từ bỏ mục tiêu chiến lược.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Đổi mới chính trị trong giai đoạn khởi đầu (1986–1995) được định hướng như thế nào?",
        "options": [
          "Được tiến hành tích cực, vững chắc.",
          "Chỉ tiến hành sau khi hoàn thành đổi mới kinh tế.",
          "Chỉ thay đổi tổ chức, không đổi mới phương thức quản lí.",
          "Tạm dừng đổi mới chính trị."
        ],
        "answer": 0,
        "explain": "Định hướng của giai đoạn đầu là đổi mới chính trị tích cực, vững chắc.",
        "level": "Nhận biết",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 50.",
        "newInBai10": true
      },
      {
        "type": "mcq",
        "prompt": "Đại hội VI xác định phạm vi của công cuộc Đổi mới như thế nào?",
        "options": [
          "Chỉ đổi mới kinh tế, chưa cần đổi mới các lĩnh vực khác.",
          "Đổi mới chính trị phải đi trước và tách rời kinh tế.",
          "Đổi mới toàn diện và đồng bộ.",
          "Thay đổi mục tiêu xây dựng chủ nghĩa xã hội."
        ],
        "answer": 2,
        "explain": "Đổi mới được tiến hành toàn diện, đồng bộ; kinh tế là trọng tâm, không phải lĩnh vực duy nhất.",
        "level": "Thông hiểu",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 51.",
        "newInBai10": true
      },
      {
        "type": "mcq",
        "prompt": "Yếu tố nào trong nước tác động trực tiếp đến việc đề ra đường lối Đổi mới tháng 12-1986?",
        "options": [
          "Kinh tế – xã hội Việt Nam lâm vào khủng hoảng.",
          "Việt Nam đã gia nhập ASEAN.",
          "Việt Nam trở thành thành viên WTO.",
          "Đất nước đã hoàn thành công nghiệp hóa."
        ],
        "answer": 0,
        "explain": "Khủng hoảng kinh tế – xã hội trong nước là yêu cầu trực tiếp đặt ra nhiệm vụ đổi mới.",
        "level": "Thông hiểu",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 51.",
        "newInBai10": true
      },
      {
        "type": "tfset",
        "prompt": "Đọc tư liệu khái quát về yêu cầu đổi mới và xác định Đúng/Sai cho từng nhận định.",
        "source": "Tư liệu của Trường Chinh (1988) phê bình việc phủ nhận cơ chế thị trường trong mô hình tập trung quan liêu, bao cấp; đây là sai lầm cần khắc phục để phù hợp với quy luật khách quan.",
        "statements": [
          "Đảng nhận thức được yêu cầu phải đổi mới đất nước.",
          "Từ giữa thập niên 1980, kinh tế – xã hội Việt Nam lâm vào khủng hoảng.",
          "Đổi mới là yêu cầu cấp bách, có ý nghĩa sống còn đối với sự nghiệp xây dựng chủ nghĩa xã hội và phù hợp xu thế thời đại.",
          "Sai lầm cần khắc phục là Việt Nam đã vận dụng cơ chế thị trường quá rộng trong thời kì tập trung quan liêu, bao cấp."
        ],
        "answer": [
          true,
          true,
          true,
          false
        ],
        "explain": "Đúng: a, b, c. Sai: d. Tư liệu phê bình việc phủ nhận cơ chế thị trường, chứ không phải việc đã vận dụng nó quá rộng.",
        "level": "Vận dụng",
        "newInBai10": true
      },
      {
        "type": "tfset",
        "prompt": "Đọc tư liệu về tư duy Đổi mới tại Đại hội VI và xác định Đúng/Sai.",
        "source": "Tư liệu về Đại hội VI nhấn mạnh đổi mới tư duy, nhận thức lý luận; đồng thời kế thừa và vận dụng sáng tạo nền tảng chủ nghĩa Mác – Lênin cùng di sản tư tưởng, lý luận của Chủ tịch Hồ Chí Minh.",
        "statements": [
          "Đại hội VI là dấu mốc quan trọng, quyết định tiến hành công cuộc Đổi mới toàn diện.",
          "Đổi mới tư duy và nhận thức lý luận là một yêu cầu quan trọng.",
          "Đổi mới cần kế thừa và vận dụng sáng tạo di sản tư tưởng, lý luận của Hồ Chí Minh.",
          "Đổi mới đồng nghĩa với việc phủ nhận toàn bộ nền tảng tư tưởng trước đó."
        ],
        "answer": [
          true,
          true,
          true,
          false
        ],
        "explain": "Đúng: a, b, c. Sai: d. Đổi mới tư duy không phải phủ nhận nền tảng tư tưởng mà là nắm vững bản chất khoa học và kế thừa, vận dụng sáng tạo.",
        "level": "Vận dụng",
        "newInBai10": true
      }
    ],

    // [l102] Lớp 10 - Nội dung Đổi mới giai đoạn 1986–1995 (12 câu hỏi)
    "l102": [
      {
        "type": "mcq",
        "prompt": "Đường lối Đổi mới được đề ra tại Đại hội nào và tiếp tục bổ sung tại Đại hội nào?",
        "options": [
          "Đại hội VI (1986), Đại hội VII (1991).",
          "Đại hội V (1982), Đại hội VI (1986).",
          "Đại hội VII (1991), Đại hội VIII (1996).",
          "Đại hội VIII (1996), Đại hội IX (2001)."
        ],
        "answer": 0,
        "explain": "Đổi mới được đề ra tại Đại hội VI năm 1986 và tiếp tục được bổ sung tại Đại hội VII năm 1991.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Trọng tâm đổi mới của giai đoạn 1986–1995 là lĩnh vực nào?",
        "options": [
          "Kinh tế.",
          "Quốc phòng.",
          "Đối ngoại.",
          "Văn hoá."
        ],
        "answer": 0,
        "explain": "SGK xác định trọng tâm giai đoạn khởi đầu là đổi mới kinh tế.",
        "level": "Nhận biết"
      },
      {
        "type": "multi",
        "prompt": "Ba chương trình kinh tế lớn được triển khai trong giai đoạn 1986–1995 gồm những chương trình nào?",
        "options": [
          "Lương thực – Thực phẩm.",
          "Hàng tiêu dùng.",
          "Hàng xuất khẩu.",
          "Công nghiệp quốc phòng."
        ],
        "answer": [
          0,
          1,
          2
        ],
        "explain": "Ba chương trình là Lương thực – Thực phẩm, Hàng tiêu dùng và Hàng xuất khẩu.",
        "level": "Vận dụng"
      },
      {
        "type": "tf",
        "prompt": "Đổi mới giai đoạn 1986–1995 chỉ tập trung kinh tế, không gắn với đổi mới chính trị, văn hoá – xã hội.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Trọng tâm là kinh tế nhưng Đổi mới được xác định là toàn diện và đồng bộ, gắn với các lĩnh vực khác.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao phải xoá bỏ cơ chế quản lí tập trung quan liêu, bao cấp?",
        "options": [
          "Để khắc phục hạn chế, phát huy sức sản xuất và hình thành cơ chế quản lí phù hợp hơn.",
          "Để Nhà nước không còn vai trò quản lí.",
          "Để xoá bỏ mọi hoạt động sản xuất trong nước.",
          "Để đóng cửa nền kinh tế."
        ],
        "answer": 0,
        "explain": "Cải cách cơ chế nhằm nâng cao hiệu quả, khơi thông sản xuất; cơ chế mới vẫn có sự quản lí của Nhà nước.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Nhận định nào diễn đạt đúng nhất bản chất của Đổi mới giai đoạn đầu?",
        "options": [
          "Đổi mới phương thức, cơ chế và cách làm để thực hiện mục tiêu phát triển hiệu quả hơn.",
          "Từ bỏ mục tiêu xã hội chủ nghĩa.",
          "Chỉ thay đổi tên gọi của nền kinh tế.",
          "Chỉ điều chỉnh chính sách đối ngoại."
        ],
        "answer": 0,
        "explain": "Tư liệu SGK nhấn mạnh Đổi mới không phải thay đổi mục tiêu mà là đổi mới quan niệm, hình thức, bước đi và biện pháp.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Trong giai đoạn 1986–1995, nội dung nào được xác định là trọng tâm của công cuộc Đổi mới?",
        "options": [
          "Đổi mới kinh tế, từng bước xóa bỏ cơ chế tập trung quan liêu, bao cấp.",
          "Chỉ mở rộng hợp tác quốc phòng.",
          "Chuyển sang hội nhập toàn diện trên mọi lĩnh vực ngay lập tức.",
          "Tập trung duy nhất vào cải cách hành chính."
        ],
        "answer": 0,
        "explain": "Giai đoạn 1986–1995 lấy đổi mới kinh tế làm trọng tâm, đồng thời tiến hành đổi mới toàn diện và đồng bộ.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Trong giai đoạn 1986–1995, lĩnh vực nào được xác định là trọng tâm của công cuộc Đổi mới?",
        "options": [
          "Chính trị.",
          "Văn hóa.",
          "Tư tưởng.",
          "Kinh tế."
        ],
        "answer": 3,
        "explain": "Đổi mới toàn diện và đồng bộ nhưng lấy đổi mới kinh tế làm trọng tâm.",
        "level": "Nhận biết",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 50.",
        "newInBai10": true
      },
      {
        "type": "mcq",
        "prompt": "Đặc điểm của nền kinh tế Việt Nam trong thời kì quá độ lên chủ nghĩa xã hội từ năm 1986 là gì?",
        "options": [
          "Kinh tế tự cung, tự cấp.",
          "Cơ chế tập trung, bao cấp.",
          "Nền kinh tế nông nghiệp nhỏ lẻ, phân tán.",
          "Kinh tế thị trường định hướng xã hội chủ nghĩa."
        ],
        "answer": 3,
        "explain": "Định hướng phát triển là nền kinh tế thị trường định hướng xã hội chủ nghĩa.",
        "level": "Nhận biết",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 50.",
        "newInBai10": true
      },
      {
        "type": "mcq",
        "prompt": "Việc xây dựng nền kinh tế hàng hóa nhiều thành phần có sự quản lí của Nhà nước nhằm mục tiêu nào?",
        "options": [
          "Xóa bỏ hoàn toàn thành phần kinh tế tư nhân.",
          "Phát huy quyền làm chủ kinh tế của nhân dân.",
          "Chuyển sang nền kinh tế kế hoạch hóa tập trung.",
          "Loại bỏ vai trò quản lí của Nhà nước."
        ],
        "answer": 1,
        "explain": "Nền kinh tế nhiều thành phần có sự quản lí của Nhà nước nhằm phát huy quyền làm chủ kinh tế của nhân dân.",
        "level": "Thông hiểu",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 51.",
        "newInBai10": true
      },
      {
        "type": "mcq",
        "prompt": "Ba chương trình kinh tế lớn trong giai đoạn đầu Đổi mới được triển khai nhằm mục đích trực tiếp nào?",
        "options": [
          "Đáp ứng nhu cầu tiêu dùng cấp thiết của người dân.",
          "Tạo ưu thế cạnh tranh trên toàn thế giới ngay lập tức.",
          "Thay thế toàn bộ hoạt động sản xuất trong nước.",
          "Chỉ phục vụ nhu cầu của bộ máy nhà nước."
        ],
        "answer": 0,
        "explain": "Ba chương trình lương thực – thực phẩm, hàng tiêu dùng và hàng xuất khẩu nhằm giải quyết các nhu cầu cấp thiết và tạo chuyển biến kinh tế.",
        "level": "Thông hiểu",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 52.",
        "newInBai10": true
      },
      {
        "type": "tfset",
        "prompt": "Đọc tư liệu về ba chương trình kinh tế và xác định Đúng/Sai.",
        "source": "Tư liệu nêu ba chương trình kinh tế lớn: lương thực – thực phẩm, hàng tiêu dùng và hàng xuất khẩu. Năm 1988 Việt Nam còn phải nhập khẩu gạo; đến năm 1990 đã đáp ứng nhu cầu trong nước, có dự trữ và xuất khẩu.",
        "statements": [
          "Đại hội VI thường được gọi là Đại hội Đổi mới.",
          "Ba chương trình kinh tế gồm lương thực – thực phẩm, hàng tiêu dùng và hàng xuất khẩu.",
          "Đến năm 1990, sản xuất lương thực đã đáp ứng nhu cầu trong nước, có dự trữ và xuất khẩu.",
          "Ngay từ năm 1988, Việt Nam đã không còn phải nhập khẩu lương thực từ bên ngoài."
        ],
        "answer": [
          true,
          true,
          true,
          false
        ],
        "explain": "Đúng: a, b, c. Sai: d. Tư liệu cho biết năm 1988 Việt Nam vẫn phải nhập khẩu gạo; đến năm 1990 tình hình mới chuyển biến rõ rệt.",
        "level": "Vận dụng",
        "newInBai10": true
      }
    ],

    // [l103] Lớp 10 - Kết quả và mở rộng quan hệ 1986–1995 (7 câu hỏi)
    "l103": [
      {
        "type": "mcq",
        "prompt": "Sự kiện nào đánh dấu bước tiến quan trọng trong hội nhập khu vực của Việt Nam năm 1995?",
        "options": [
          "Gia nhập ASEAN.",
          "Gia nhập WTO.",
          "Kí Hiệp định EVFTA.",
          "Thành lập Liên hợp quốc."
        ],
        "answer": 0,
        "explain": "Việt Nam gia nhập ASEAN năm 1995.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Việt Nam và Hoa Kỳ bình thường hóa quan hệ ngoại giao vào năm nào?",
        "options": [
          "1995",
          "1986",
          "2007",
          "2015"
        ],
        "answer": 0,
        "explain": "Năm 1995, Việt Nam và Hoa Kỳ bình thường hóa quan hệ ngoại giao.",
        "level": "Nhận biết"
      },
      {
        "type": "tf",
        "prompt": "Đổi mới trong nước và mở rộng đối ngoại có thể hỗ trợ lẫn nhau trong quá trình phát triển.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 0,
        "explain": "Mở rộng quan hệ tạo thêm điều kiện hợp tác, trong khi nội lực phát triển giúp Việt Nam hội nhập hiệu quả hơn.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao năm 1995 được xem là mốc quan trọng trong tiến trình Đổi mới?",
        "options": [
          "Việt Nam gia nhập ASEAN và bình thường hóa quan hệ với Hoa Kỳ, mở rộng không gian đối ngoại.",
          "Việt Nam gia nhập WTO.",
          "Việt Nam bắt đầu chiến tranh bảo vệ biên giới phía Bắc.",
          "Việt Nam thống nhất đất nước."
        ],
        "answer": 0,
        "explain": "Hai sự kiện đối ngoại năm 1995 đánh dấu bước tiến trong việc phá thế bị bao vây, mở rộng quan hệ quốc tế.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Đối ngoại đa phương hóa, đa dạng hóa có ý nghĩa gì?",
        "options": [
          "Mở rộng quan hệ với nhiều đối tác và tổ chức, tranh thủ điều kiện hợp tác phát triển.",
          "Chỉ quan hệ với một quốc gia duy nhất.",
          "Từ bỏ mọi quan hệ kinh tế.",
          "Không tham gia các vấn đề khu vực."
        ],
        "answer": 0,
        "explain": "Đa phương hóa, đa dạng hóa giúp Việt Nam mở rộng quan hệ và tạo môi trường thuận lợi cho phát triển.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Mối liên hệ nào hợp lí giữa giai đoạn 1986–1995 và giai đoạn 1996–2006?",
        "options": [
          "Những kết quả và quan hệ được mở rộng ở giai đoạn đầu tạo nền tảng cho giai đoạn đẩy mạnh công nghiệp hóa, hiện đại hóa.",
          "Hai giai đoạn hoàn toàn không liên quan.",
          "Giai đoạn sau phủ nhận toàn bộ kết quả trước đó.",
          "Đổi mới chỉ bắt đầu từ năm 1996."
        ],
        "answer": 0,
        "explain": "Các giai đoạn có sự kế thừa: kết quả ban đầu tạo điều kiện để đẩy mạnh công nghiệp hóa và hội nhập ở giai đoạn tiếp theo.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Từ tháng 12-1986, chủ trương đối ngoại của Việt Nam được xác định theo hướng nào?",
        "options": [
          "Hòa bình, hữu nghị, trung lập.",
          "Hòa bình, hữu nghị, hợp tác.",
          "Chỉ coi trọng hợp tác với Mỹ và phương Tây.",
          "Thu hẹp quan hệ văn hóa – xã hội."
        ],
        "answer": 1,
        "explain": "Chủ trương đối ngoại hướng tới hòa bình, hữu nghị, hợp tác; đồng thời mở rộng, đa phương hóa và đa dạng hóa quan hệ.",
        "level": "Nhận biết",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 51.",
        "newInBai10": true
      }
    ],

    // [l104] Lớp 10 - Định hướng giai đoạn 1996–2006 (9 câu hỏi)
    "l104": [
      {
        "type": "mcq",
        "prompt": "Đại hội VIII năm 1996 xác định Việt Nam chuyển sang thời kì nào?",
        "options": [
          "Đẩy mạnh công nghiệp hoá, hiện đại hoá đất nước.",
          "Khởi đầu công cuộc Đổi mới.",
          "Hội nhập quốc tế toàn diện và sâu rộng.",
          "Kết thúc công cuộc Đổi mới."
        ],
        "answer": 0,
        "explain": "Đại hội VIII xác định đẩy mạnh công nghiệp hoá, hiện đại hoá đất nước.",
        "level": "Nhận biết"
      },
      {
        "type": "multi",
        "prompt": "Chọn các nội dung kinh tế của Đổi mới giai đoạn 1996–2006.",
        "options": [
          "Đẩy mạnh công nghiệp hoá, hiện đại hoá.",
          "Tiếp tục phát triển kinh tế thị trường định hướng XHCN.",
          "Đầu tư kết cấu hạ tầng và công nghệ.",
          "Xây dựng nền kinh tế mở, hội nhập khu vực và thế giới."
        ],
        "answer": [
          0,
          1,
          2,
          3
        ],
        "explain": "Cả bốn nội dung đều thuộc định hướng kinh tế của giai đoạn 1996–2006.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Trong giai đoạn 1996–2006, đối ngoại đặt trọng tâm vào chủ trương nào?",
        "options": [
          "Hội nhập kinh tế quốc tế và khu vực.",
          "Chỉ hội nhập văn hoá.",
          "Đóng cửa, hạn chế quan hệ quốc tế.",
          "Chỉ tham gia hoạt động quân sự."
        ],
        "answer": 0,
        "explain": "Đây là điểm nhấn về đối ngoại của giai đoạn 1996–2006.",
        "level": "Nhận biết"
      },
      {
        "type": "tf",
        "prompt": "Giai đoạn 1996–2006, giáo dục – đào tạo và khoa học – công nghệ được nhấn mạnh là quốc sách hàng đầu.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 0,
        "explain": "Định hướng giai đoạn này nhấn mạnh phát triển giáo dục – đào tạo và khoa học – công nghệ.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao đầu tư kết cấu hạ tầng và công nghệ có vai trò quan trọng trong công nghiệp hoá, hiện đại hoá?",
        "options": [
          "Tạo cơ sở vật chất và năng lực kĩ thuật để nâng cao sản xuất, kết nối các vùng và phát triển kinh tế.",
          "Làm cho nền kinh tế không cần nguồn nhân lực.",
          "Thay thế hoàn toàn mọi ngành kinh tế.",
          "Chỉ có ý nghĩa đối với hoạt động đối ngoại."
        ],
        "answer": 0,
        "explain": "Hạ tầng và công nghệ là nền tảng vật chất – kĩ thuật cho công nghiệp hoá, hiện đại hoá.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Điểm khác biệt nổi bật về đối ngoại giữa giai đoạn 1996–2006 và giai đoạn từ 2006 là gì?",
        "options": [
          "Giai đoạn 1996–2006 nhấn mạnh hội nhập kinh tế quốc tế và khu vực; từ 2006 mở rộng thành hội nhập quốc tế toàn diện, sâu rộng.",
          "Hai giai đoạn đều chủ trương đóng cửa.",
          "Giai đoạn 1996–2006 hội nhập toàn diện, còn từ 2006 chỉ hội nhập kinh tế.",
          "Không có sự khác biệt nào."
        ],
        "answer": 0,
        "explain": "Từ sau 2006, phạm vi hội nhập được mở rộng sang nhiều lĩnh vực, trong đó kinh tế vẫn là trọng tâm.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Đại hội đại biểu toàn quốc lần thứ VIII (1996) đánh dấu định hướng nổi bật nào của công cuộc Đổi mới?",
        "options": [
          "Khôi phục cơ chế quản lí tập trung, bao cấp.",
          "Chấm dứt công cuộc Đổi mới.",
          "Đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước.",
          "Chỉ đổi mới trong lĩnh vực văn hóa."
        ],
        "answer": 2,
        "explain": "Từ năm 1996, Việt Nam chuyển sang giai đoạn đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Điểm nhấn nổi bật của công cuộc Đổi mới giai đoạn 1996–2006 là gì?",
        "options": [
          "Khôi phục cơ chế quản lí tập trung, bao cấp.",
          "Chỉ tập trung đổi mới văn hóa.",
          "Đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước.",
          "Chấm dứt hội nhập kinh tế quốc tế."
        ],
        "answer": 2,
        "explain": "Giai đoạn 1996–2006 được xác định là thời kì đẩy mạnh công nghiệp hóa, hiện đại hóa.",
        "level": "Nhận biết",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 52.",
        "newInBai10": true
      },
      {
        "type": "mcq",
        "prompt": "Trong giai đoạn 1996–2006, công nghiệp hóa, hiện đại hóa được gắn với định hướng nào?",
        "options": [
          "Phát triển kinh tế tri thức.",
          "Đóng cửa nền kinh tế.",
          "Khôi phục cơ chế bao cấp.",
          "Hạn chế ứng dụng khoa học – công nghệ."
        ],
        "answer": 0,
        "explain": "Phát triển kinh tế tri thức là một nội dung gắn với quá trình công nghiệp hóa, hiện đại hóa.",
        "level": "Thông hiểu",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 52.",
        "newInBai10": true
      }
    ],

    // [l105] Lớp 10 - Hội nhập kinh tế quốc tế 1996–2006 (7 câu hỏi)
    "l105": [
      {
        "type": "fill",
        "prompt": "Việt Nam gia nhập APEC vào năm nào?",
        "answers": [
          "1998"
        ],
        "explain": "Việt Nam trở thành thành viên APEC năm 1998.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Hiệp định Thương mại song phương Việt Nam – Hoa Kỳ được kí năm nào?",
        "options": [
          "2000",
          "1995",
          "2006",
          "2007"
        ],
        "answer": 0,
        "explain": "Hiệp định được kí năm 2000 và có hiệu lực năm 2001.",
        "level": "Nhận biết"
      },
      {
        "type": "tf",
        "prompt": "Hội nhập kinh tế quốc tế chỉ đem lại cơ hội, không tạo ra sức ép cạnh tranh.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Hội nhập vừa mở ra thị trường và nguồn lực, vừa đòi hỏi nâng cao năng lực cạnh tranh.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao hội nhập kinh tế quốc tế có thể thúc đẩy đổi mới trong nước?",
        "options": [
          "Tiếp xúc với thị trường và chuẩn mực quốc tế tạo động lực cải thiện chất lượng, công nghệ và quản lí.",
          "Vì hội nhập khiến doanh nghiệp không cần cạnh tranh.",
          "Vì hội nhập làm mất vai trò của người lao động.",
          "Vì hội nhập tự động xóa bỏ mọi hạn chế nội tại."
        ],
        "answer": 0,
        "explain": "Cạnh tranh và hợp tác quốc tế tạo áp lực, động lực để doanh nghiệp và nền kinh tế đổi mới.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Một doanh nghiệp được tiếp cận thị trường rộng hơn nhưng phải đáp ứng tiêu chuẩn chất lượng cao hơn. Điều này phản ánh đặc điểm nào của hội nhập?",
        "options": [
          "Cơ hội và thách thức tồn tại đồng thời.",
          "Hội nhập chỉ có lợi ích.",
          "Hội nhập chỉ tạo ra rủi ro.",
          "Thị trường quốc tế không ảnh hưởng doanh nghiệp."
        ],
        "answer": 0,
        "explain": "Mở rộng thị trường là cơ hội, còn tiêu chuẩn và cạnh tranh cao hơn là thách thức.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Thứ tự đúng của hai mốc liên quan đến Hiệp định Thương mại Việt Nam – Hoa Kỳ là gì?",
        "options": [
          "Kí năm 2000, có hiệu lực năm 2001.",
          "Có hiệu lực năm 2000, kí năm 2001.",
          "Cả kí và có hiệu lực năm 1995.",
          "Kí năm 2007, có hiệu lực năm 2010."
        ],
        "answer": 0,
        "explain": "Hiệp định được kí năm 2000 và có hiệu lực năm 2001.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Chủ trương đổi mới kinh tế giai đoạn 1996–2006 chú trọng nội dung nào sau đây?",
        "options": [
          "Chỉ phát triển khoa học – công nghệ, không mở rộng đối ngoại.",
          "Hội nhập kinh tế với khu vực và quốc tế.",
          "Chỉ thực hiện chính sách xã hội.",
          "Chỉ tăng cường an ninh – quốc phòng."
        ],
        "answer": 1,
        "explain": "Giai đoạn này đẩy mạnh công nghiệp hóa, hiện đại hóa gắn với mở rộng hội nhập kinh tế quốc tế.",
        "level": "Thông hiểu",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 52.",
        "newInBai10": true
      }
    ],

    // [l106] Lớp 10 - Tác động và giới hạn giai đoạn 1996–2006 (8 câu hỏi)
    "l106": [
      {
        "type": "mcq",
        "prompt": "Đánh giá công cuộc Đổi mới trong giai đoạn 1996–2006 cần dựa trên cách tiếp cận nào?",
        "options": [
          "Xem xét cả thành tựu, hạn chế và bối cảnh phát triển.",
          "Chỉ nêu thành tựu, không cần xem xét khó khăn.",
          "Chỉ nhìn vào một ngành kinh tế.",
          "Dựa vào cảm nhận cá nhân thay cho dữ kiện."
        ],
        "answer": 0,
        "explain": "Đánh giá lịch sử khách quan cần xem xét nhiều mặt và đặt trong hoàn cảnh cụ thể.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Hội nhập kinh tế tạo sức ép nào đối với doanh nghiệp trong nước?",
        "options": [
          "Phải cải thiện chất lượng, hiệu quả và năng lực cạnh tranh.",
          "Không cần quan tâm đến người tiêu dùng.",
          "Có thể bỏ qua tiêu chuẩn sản phẩm.",
          "Không cần đổi mới công nghệ."
        ],
        "answer": 0,
        "explain": "Cạnh tranh quốc tế buộc doanh nghiệp nâng cao năng suất, chất lượng và khả năng thích ứng.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Những thành quả của giai đoạn 1996–2006 tách rời hoàn toàn với giai đoạn 1986–1995.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Giai đoạn sau kế thừa nền tảng và thành quả ban đầu của giai đoạn trước.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao không nên đánh giá Đổi mới chỉ bằng tốc độ tăng trưởng kinh tế?",
        "options": [
          "Vì cần xem xét cả cơ cấu, chất lượng phát triển, đời sống, môi trường và hội nhập.",
          "Vì tăng trưởng không có ý nghĩa nào.",
          "Vì kinh tế không liên quan đến xã hội.",
          "Vì chỉ cần nhìn một con số duy nhất."
        ],
        "answer": 0,
        "explain": "Phát triển là quá trình đa chiều; tăng trưởng là quan trọng nhưng chưa phản ánh hết chất lượng và tính bền vững.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Điểm nối giữa giai đoạn 1996–2006 và giai đoạn từ 2006 đến nay là gì?",
        "options": [
          "Tích lũy điều kiện để đẩy mạnh hội nhập quốc tế sâu rộng hơn.",
          "Quay lại nền kinh tế bao cấp.",
          "Chấm dứt quan hệ đối ngoại.",
          "Từ bỏ công nghiệp hóa, hiện đại hóa."
        ],
        "answer": 0,
        "explain": "Quá trình hội nhập được mở rộng từng bước, tạo tiền đề cho giai đoạn sâu rộng hơn sau năm 2006.",
        "level": "Thông hiểu"
      },
      {
        "type": "multi",
        "prompt": "Chọn những yếu tố cần xem xét khi đánh giá kết quả công nghiệp hóa, hiện đại hóa.",
        "options": [
          "Chuyển dịch cơ cấu kinh tế.",
          "Năng suất và năng lực cạnh tranh.",
          "Chất lượng nguồn nhân lực và công nghệ.",
          "Khả năng mở rộng quan hệ kinh tế đối ngoại."
        ],
        "answer": [
          0,
          1,
          2,
          3
        ],
        "explain": "Cả bốn yếu tố đều phản ánh các mặt khác nhau của quá trình công nghiệp hóa, hiện đại hóa.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Thành tựu của Việt Nam sau hơn 40 năm Đổi mới khẳng định điều gì?",
        "options": [
          "Việt Nam đã hoàn thành toàn bộ mục tiêu phát triển.",
          "Đường lối Đổi mới phù hợp với xu thế của thời đại.",
          "Việt Nam đã trở thành cường quốc công nghiệp hiện đại.",
          "Vai trò của hội nhập quốc tế không còn cần thiết."
        ],
        "answer": 1,
        "explain": "Thành tựu đạt được khẳng định tính đúng đắn và sự phù hợp của đường lối Đổi mới với thực tiễn, xu thế thời đại.",
        "level": "Thông hiểu",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 53.",
        "newInBai10": true
      },
      {
        "type": "mcq",
        "prompt": "Trong bối cảnh quan hệ quốc tế diễn biến phức tạp, chủ trương nhất quán của Việt Nam là gì?",
        "options": [
          "Tham gia liên minh chính trị với một nước lớn.",
          "Chỉ tập trung mở rộng thị trường và thu hút vốn.",
          "Thu hẹp quan hệ quốc tế để tránh thách thức.",
          "Chủ động nắm bắt thời cơ, đi tắt đón đầu để vượt qua thách thức."
        ],
        "answer": 3,
        "explain": "Chủ động nắm bắt thời cơ giúp đất nước thích ứng với biến động và tận dụng điều kiện phát triển.",
        "level": "Vận dụng",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 53.",
        "newInBai10": true
      }
    ],

    // [l107] Lớp 10 - Bước ngoặt hội nhập từ năm 2006 (8 câu hỏi)
    "l107": [
      {
        "type": "mcq",
        "prompt": "Đại hội X năm 2006 đề ra chủ trương nào?",
        "options": [
          "Đẩy mạnh toàn diện công cuộc Đổi mới, sớm đưa nước ta ra khỏi tình trạng kém phát triển.",
          "Bắt đầu công cuộc Đổi mới.",
          "Chỉ đổi mới lĩnh vực nông nghiệp.",
          "Chấm dứt hội nhập quốc tế."
        ],
        "answer": 0,
        "explain": "Đây là định hướng lớn được Đại hội X xác định.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Việt Nam chính thức trở thành thành viên WTO vào năm nào?",
        "options": [
          "1995",
          "1998",
          "2001",
          "2007"
        ],
        "answer": 3,
        "explain": "Việt Nam gia nhập WTO năm 2007, trở thành thành viên thứ 150.",
        "level": "Nhận biết"
      },
      {
        "type": "tf",
        "prompt": "Từ năm 2006, Việt Nam chuyển từ trọng tâm hội nhập kinh tế quốc tế sang chủ động, tích cực hội nhập quốc tế toàn diện và sâu rộng.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 0,
        "explain": "Đây là điểm nhấn đối ngoại của giai đoạn từ năm 2006 đến nay.",
        "level": "Thông hiểu"
      },
      {
        "type": "multi",
        "prompt": "Chọn những nội dung thuộc định hướng Đổi mới giai đoạn từ năm 2006 đến nay.",
        "options": [
          "Hoàn thiện thể chế kinh tế thị trường định hướng XHCN.",
          "Đẩy mạnh công nghiệp hoá, hiện đại hoá gắn với kinh tế tri thức.",
          "Thực hiện tiến bộ và công bằng xã hội.",
          "Chủ động hội nhập quốc tế toàn diện và sâu rộng."
        ],
        "answer": [
          0,
          1,
          2,
          3
        ],
        "explain": "Cả bốn nội dung đều được nêu trong định hướng giai đoạn từ năm 2006 đến nay.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Trong hội nhập quốc tế toàn diện và sâu rộng, lĩnh vực nào vẫn giữ vai trò trọng tâm?",
        "options": [
          "Kinh tế.",
          "Thể thao.",
          "Du lịch.",
          "Văn học."
        ],
        "answer": 0,
        "explain": "Hội nhập mở rộng trên nhiều lĩnh vực, nhưng hội nhập kinh tế vẫn là trọng tâm.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao hội nhập toàn diện không đồng nghĩa với việc chỉ tham gia nhiều tổ chức quốc tế?",
        "options": [
          "Vì hội nhập còn đòi hỏi điều chỉnh thể chế, thực hiện cam kết và hợp tác trên nhiều lĩnh vực.",
          "Vì hội nhập không liên quan đến chính sách trong nước.",
          "Vì chỉ cần gia nhập WTO là hoàn tất hội nhập.",
          "Vì hội nhập làm mất vai trò của nội lực."
        ],
        "answer": 0,
        "explain": "Hội nhập sâu rộng là quá trình toàn diện, liên quan đến thể chế, cam kết và năng lực hợp tác.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Điểm phát triển quan trọng trong chủ trương hội nhập từ năm 2006 đến nay là gì?",
        "options": [
          "Thu hẹp hợp tác quốc tế vào một vài lĩnh vực.",
          "Chỉ chú trọng xuất khẩu hàng hóa.",
          "Dừng hội nhập kinh tế quốc tế.",
          "Chủ động, tích cực hội nhập quốc tế toàn diện và sâu rộng."
        ],
        "answer": 3,
        "explain": "Từ năm 2006 đến nay, chủ trương hội nhập được mở rộng từ hội nhập kinh tế sang hội nhập quốc tế toàn diện, sâu rộng; kinh tế vẫn là trọng tâm.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Điểm mới trong đường lối đối ngoại của Việt Nam từ năm 2006 đến nay là gì?",
        "options": [
          "Chỉ duy trì quan hệ với các nước láng giềng.",
          "Chủ động, tích cực hội nhập quốc tế toàn diện và sâu rộng.",
          "Thu hẹp hợp tác vào một vài lĩnh vực.",
          "Dừng hội nhập kinh tế quốc tế."
        ],
        "answer": 1,
        "explain": "Từ năm 2006 đến nay, chủ trương nhấn mạnh hội nhập quốc tế toàn diện, sâu rộng và chủ động, tích cực.",
        "level": "Thông hiểu",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 52.",
        "newInBai10": true
      }
    ],

    // [l108] Lớp 10 - Nội dung Đổi mới từ 2006 đến nay (7 câu hỏi)
    "l108": [
      {
        "type": "mcq",
        "prompt": "Một nội dung nổi bật của công cuộc Đổi mới từ năm 2006 đến nay là gì?",
        "options": [
          "Tiếp tục đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập quốc tế sâu rộng.",
          "Chấm dứt công cuộc Đổi mới.",
          "Quay lại cơ chế bao cấp.",
          "Thu hẹp mọi quan hệ quốc tế."
        ],
        "answer": 0,
        "explain": "Giai đoạn này tiếp tục công nghiệp hóa, hiện đại hóa và hội nhập sâu rộng.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Hoàn thiện thể chế kinh tế có ý nghĩa gì?",
        "options": [
          "Tạo khuôn khổ và môi trường thuận lợi, minh bạch hơn cho các chủ thể kinh tế hoạt động.",
          "Làm cho mọi quy tắc pháp luật không còn cần thiết.",
          "Thay thế toàn bộ hoạt động sản xuất.",
          "Bảo đảm không còn bất kì khó khăn nào."
        ],
        "answer": 0,
        "explain": "Thể chế phù hợp giúp nâng cao hiệu quả quản lí và tạo môi trường phát triển.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Phát triển bền vững chỉ quan tâm đến tăng trưởng kinh tế, không cần chú ý đến xã hội và môi trường.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Phát triển bền vững cần kết hợp kinh tế, tiến bộ xã hội và bảo vệ môi trường.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao thực hiện các cam kết thương mại quốc tế có thể thúc đẩy cải cách trong nước?",
        "options": [
          "Các cam kết tạo yêu cầu điều chỉnh chính sách, tiêu chuẩn và cách thức quản lí.",
          "Vì các cam kết làm mọi chính sách trong nước mất hiệu lực.",
          "Vì không cần có cơ quan quản lí.",
          "Vì thị trường quốc tế không đặt ra quy tắc."
        ],
        "answer": 0,
        "explain": "Hội nhập sâu rộng đòi hỏi hoàn thiện thể chế và năng lực thực thi cam kết.",
        "level": "Vận dụng"
      },
      {
        "type": "multi",
        "prompt": "Chọn những yếu tố phù hợp với định hướng phát triển bền vững.",
        "options": [
          "Tăng trưởng kinh tế.",
          "Tiến bộ và công bằng xã hội.",
          "Bảo vệ môi trường.",
          "Nâng cao chất lượng cuộc sống."
        ],
        "answer": [
          0,
          1,
          2,
          3
        ],
        "explain": "Phát triển bền vững là cách tiếp cận tổng hợp nhiều phương diện, không chỉ đo bằng tăng trưởng kinh tế.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Một chính sách thu hút đầu tư nhưng làm suy giảm nghiêm trọng môi trường sẽ bộc lộ hạn chế gì?",
        "options": [
          "Chưa bảo đảm yêu cầu phát triển bền vững.",
          "Đã đạt đủ mọi mục tiêu phát triển.",
          "Không liên quan đến chất lượng phát triển.",
          "Là biểu hiện của hội nhập hoàn hảo."
        ],
        "answer": 0,
        "explain": "Tăng trưởng cần đi cùng bảo vệ môi trường và chất lượng cuộc sống.",
        "level": "Vận dụng"
      },
      {
        "type": "tfset",
        "prompt": "Đọc tư liệu khái quát về đường lối văn hóa – xã hội và xác định Đúng/Sai.",
        "source": "Tư liệu của Đảng nhấn mạnh phát triển con người toàn diện, xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc và xem văn hóa là sức mạnh nội sinh, động lực phát triển đất nước.",
        "statements": [
          "Văn hóa được xem là sức mạnh nội sinh để xây dựng và bảo vệ Tổ quốc.",
          "Muốn phát huy văn hóa, cần bảo tồn truyền thống nhưng tránh bổ sung các yếu tố văn hóa mới.",
          "Con người là trung tâm, nguồn lực chủ yếu và mục tiêu của phát triển văn hóa, xã hội.",
          "Chính sách văn hóa đúng định hướng có thể góp phần thúc đẩy phát triển kinh tế."
        ],
        "answer": [
          true,
          false,
          true,
          true
        ],
        "explain": "Đúng: a, c, d. Sai: b. Xây dựng văn hóa vừa kế thừa bản sắc dân tộc vừa tiếp thu, phát triển phù hợp với yêu cầu mới.",
        "level": "Vận dụng",
        "newInBai10": true
      }
    ],

    // [l109] Lớp 10 - Nhìn lại ba giai đoạn Đổi mới (9 câu hỏi)
    "l109": [
      {
        "type": "order",
        "prompt": "Sắp xếp ba giai đoạn Đổi mới theo trình tự thời gian.",
        "items": [
          "1996–2006",
          "2006 đến nay",
          "1986–1995"
        ],
        "answer": [
          2,
          0,
          1
        ],
        "explain": "Trình tự đúng: 1986–1995, 1996–2006, 2006 đến nay.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Từ khóa phù hợp nhất với giai đoạn 1986–1995 là gì?",
        "options": [
          "Khởi đầu công cuộc Đổi mới.",
          "Hội nhập quốc tế sâu rộng.",
          "Gia nhập WTO.",
          "Cộng đồng ASEAN."
        ],
        "answer": 0,
        "explain": "Giai đoạn 1986–1995 được xác định là giai đoạn khởi đầu.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Điểm nhấn của giai đoạn 1996–2006 là gì?",
        "options": [
          "Đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế.",
          "Khởi đầu Đổi mới.",
          "Chỉ tập trung bảo vệ biên giới.",
          "Chấm dứt quan hệ kinh tế đối ngoại."
        ],
        "answer": 0,
        "explain": "Đây là trọng tâm được nêu trong SGK cho giai đoạn 1996–2006.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Điểm nhấn của giai đoạn từ năm 2006 đến nay là gì?",
        "options": [
          "Tiếp tục đẩy mạnh công nghiệp hóa, hiện đại hóa, hội nhập quốc tế sâu rộng.",
          "Bắt đầu thống nhất đất nước.",
          "Khởi xướng Đổi mới lần đầu.",
          "Rút khỏi các tổ chức quốc tế."
        ],
        "answer": 0,
        "explain": "Giai đoạn sau 2006 nhấn mạnh tiếp tục công nghiệp hóa, hiện đại hóa và hội nhập quốc tế sâu rộng.",
        "level": "Nhận biết"
      },
      {
        "type": "tf",
        "prompt": "Ba giai đoạn Đổi mới là ba quá trình hoàn toàn tách biệt, không có sự kế thừa.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Các giai đoạn có trọng tâm riêng nhưng kế thừa kết quả và giải quyết những yêu cầu mới.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Cách học nào giúp hạn chế nhầm lẫn ba giai đoạn Đổi mới?",
        "options": [
          "Gắn mỗi khoảng thời gian với một cụm từ khóa và sự kiện tiêu biểu.",
          "Chỉ học thuộc các con số năm, không cần hiểu nội dung.",
          "Học ngẫu nhiên từng sự kiện.",
          "Bỏ qua mối liên hệ giữa các giai đoạn."
        ],
        "answer": 0,
        "explain": "Kết hợp mốc thời gian với trọng tâm và sự kiện tiêu biểu giúp ghi nhớ có ý nghĩa.",
        "level": "Vận dụng"
      },
      {
        "type": "tfset",
        "prompt": "Dựa vào bảng khái quát ba giai đoạn Đổi mới, hãy đánh dấu Đúng/Sai cho từng nhận định.",
        "source": "Tóm tắt theo SGK: 1986–1995 là giai đoạn khởi đầu, trọng tâm đổi mới kinh tế và đổi mới toàn diện; 1996–2006 đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế; từ năm 2006, tiếp tục công nghiệp hóa, hiện đại hóa gắn với phát triển kinh tế tri thức và hội nhập quốc tế sâu rộng.",
        "statements": [
          "Đại hội VI năm 1986 mở đầu đường lối Đổi mới toàn diện và đồng bộ.",
          "Trong giai đoạn 1986–1995, đổi mới kinh tế là trọng tâm nhưng không tách rời các lĩnh vực khác.",
          "Giai đoạn 1996–2006 không đặt ra yêu cầu công nghiệp hóa, hiện đại hóa.",
          "Từ năm 2006, hội nhập quốc tế được mở rộng về phạm vi và lĩnh vực, trong đó hội nhập kinh tế giữ vai trò trọng tâm."
        ],
        "answer": [
          true,
          true,
          false,
          true
        ],
        "explain": "Đúng: a, b, d. Sai: c. Giai đoạn 1996–2006 được xác định là thời kì đẩy mạnh công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Một trong những nguyên tắc hàng đầu trong công cuộc Đổi mới ở Việt Nam từ năm 1986 đến nay là gì?",
        "options": [
          "Kiên định con đường xã hội chủ nghĩa.",
          "Không đầu tư phát triển quốc phòng – an ninh.",
          "Tránh mọi hoạt động hợp tác trên biển.",
          "Gia nhập mọi tổ chức liên kết kinh tế bằng mọi giá."
        ],
        "answer": 0,
        "explain": "Đổi mới phải kiên định mục tiêu độc lập dân tộc và chủ nghĩa xã hội.",
        "level": "Nhận biết",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 51.",
        "newInBai10": true
      },
      {
        "type": "mcq",
        "prompt": "Điểm tương đồng cơ bản giữa cải cách ở Trung Quốc và Đổi mới ở Việt Nam là gì?",
        "options": [
          "Duy trì tốc độ tăng trưởng kinh tế cao liên tục trong nhiều thập kỉ.",
          "Đổi mới toàn diện, đồng bộ, lấy chính trị làm trọng tâm và mở rộng hội nhập quốc tế.",
          "Đề ra và xây dựng hoàn chỉnh hệ thống lí luận về con đường xã hội chủ nghĩa.",
          "Đều tiến hành khi đất nước lâm vào tình trạng không ổn định, khủng hoảng kéo dài."
        ],
        "answer": 3,
        "explain": "Theo câu hỏi trong tài liệu, điểm tương đồng được nhấn mạnh là cả hai quá trình đều diễn ra khi đất nước gặp tình trạng không ổn định, khủng hoảng kéo dài.",
        "level": "Vận dụng",
        "source": "Trích lọc từ phần luyện tập Bài 10, PDF tr. 53.",
        "newInBai10": true
      }
    ],

    // [l111] Lớp 11 - Thành tựu kinh tế (7 câu hỏi)
    "l111": [
      {
        "type": "mcq",
        "prompt": "Một thành tựu kinh tế cơ bản của công cuộc Đổi mới là gì?",
        "options": [
          "Quy mô và năng lực sản xuất của nền kinh tế được mở rộng.",
          "Nền kinh tế ngừng sản xuất hàng hóa.",
          "Việt Nam không còn trao đổi với thế giới.",
          "Mọi ngành kinh tế đều giữ nguyên cơ cấu."
        ],
        "answer": 0,
        "explain": "Đổi mới góp phần mở rộng quy mô, năng lực sản xuất và cải thiện đời sống.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hóa, hiện đại hóa thể hiện ở điều gì?",
        "options": [
          "Tăng vai trò công nghiệp và dịch vụ, đổi mới sản xuất nông nghiệp.",
          "Chỉ duy trì nông nghiệp truyền thống.",
          "Xóa bỏ hoàn toàn dịch vụ.",
          "Không ứng dụng khoa học – công nghệ."
        ],
        "answer": 0,
        "explain": "Chuyển dịch cơ cấu là thay đổi tỉ trọng và phương thức hoạt động của các ngành theo hướng hiện đại.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Đánh giá thành tựu kinh tế cần xem xét cả tăng trưởng và chất lượng phát triển.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 0,
        "explain": "Tốc độ tăng trưởng là một chỉ tiêu; chất lượng, năng suất và tính bền vững cũng rất quan trọng.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao mở rộng thương mại và thu hút đầu tư có thể thúc đẩy kinh tế?",
        "options": [
          "Tạo thêm thị trường, nguồn vốn, công nghệ và cơ hội việc làm.",
          "Bảo đảm mọi doanh nghiệp đều thành công.",
          "Loại bỏ hoàn toàn cạnh tranh.",
          "Làm cho năng suất không còn quan trọng."
        ],
        "answer": 0,
        "explain": "Thương mại và đầu tư mở rộng nguồn lực nhưng cần năng lực hấp thụ và quản lí hiệu quả.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Một nền kinh tế tăng trưởng nhanh nhưng năng suất lao động thấp và chênh lệch phát triển lớn. Nhận xét nào hợp lí?",
        "options": [
          "Có thành tựu tăng trưởng nhưng vẫn cần nâng cao chất lượng và tính bao trùm của phát triển.",
          "Đã đạt phát triển hoàn hảo.",
          "Không cần tiếp tục đổi mới.",
          "Tăng trưởng không có bất cứ giá trị nào."
        ],
        "answer": 0,
        "explain": "Cần đánh giá đa chiều: tăng trưởng đi cùng năng suất, chất lượng, công bằng và bền vững.",
        "level": "Vận dụng"
      },
      {
        "type": "multi",
        "prompt": "Những tiêu chí nào cần xem xét khi đánh giá thành tựu kinh tế?",
        "options": [
          "Quy mô và tốc độ tăng trưởng.",
          "Chuyển dịch cơ cấu kinh tế.",
          "Năng suất và chất lượng phát triển.",
          "Đời sống và cơ hội việc làm."
        ],
        "answer": [
          0,
          1,
          2,
          3
        ],
        "explain": "Các tiêu chí bổ sung cho nhau để phản ánh toàn diện hơn kết quả phát triển kinh tế.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Nhận định nào khái quát đúng một thành tựu kinh tế của Việt Nam trong thời kì Đổi mới?",
        "options": [
          "Cơ cấu kinh tế không có sự thay đổi.",
          "Kinh tế chuyển đổi khỏi cơ chế tập trung, bao cấp; cơ cấu ngành và kết cấu hạ tầng có nhiều chuyển biến.",
          "Hoạt động xuất nhập khẩu bị thu hẹp hoàn toàn.",
          "Các thành phần kinh tế không còn đóng góp vào phát triển đất nước."
        ],
        "answer": 1,
        "explain": "SGK khái quát thành tựu kinh tế ở sự chuyển đổi mô hình quản lí, tăng trưởng, chuyển dịch cơ cấu và phát triển cơ sở hạ tầng, hội nhập kinh tế.",
        "level": "Thông hiểu"
      }
    ],

    // [l112] Lớp 11 - Thành tựu chính trị, văn hóa và xã hội (7 câu hỏi)
    "l112": [
      {
        "type": "mcq",
        "prompt": "Nội dung nào thuộc thành tựu chính trị, an ninh – quốc phòng của công cuộc Đổi mới?",
        "options": [
          "Xây dựng Nhà nước pháp quyền XHCN và củng cố thế trận quốc phòng toàn dân gắn với an ninh nhân dân.",
          "Chỉ tăng kim ngạch xuất khẩu.",
          "Chỉ mở rộng quy mô trường lớp.",
          "Chỉ tăng số lượng khách du lịch."
        ],
        "answer": 0,
        "explain": "Đây là những thành tựu chính trị, an ninh – quốc phòng được nêu trong bài.",
        "level": "Thông hiểu"
      },
      {
        "type": "multi",
        "prompt": "Chọn các thành tựu thuộc lĩnh vực văn hoá – xã hội.",
        "options": [
          "Xoá đói, giảm nghèo và cải thiện đời sống.",
          "Tiến bộ về y tế, tuổi thọ và chăm sóc sức khoẻ.",
          "Mở rộng giáo dục, đa dạng loại hình trường lớp.",
          "Bảo tồn và phát huy văn hoá truyền thống."
        ],
        "answer": [
          0,
          1,
          2,
          3
        ],
        "explain": "Cả bốn đều thuộc nhóm thành tựu văn hoá – xã hội.",
        "level": "Vận dụng"
      },
      {
        "type": "tf",
        "prompt": "Thế trận quốc phòng toàn dân gắn với thế trận an ninh nhân dân được củng cố, tăng cường.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 0,
        "explain": "Đây là một thành tựu thuộc lĩnh vực chính trị, an ninh – quốc phòng.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao thành tựu giáo dục, khoa học – công nghệ có ý nghĩa vượt ra ngoài lĩnh vực văn hoá – xã hội?",
        "options": [
          "Vì góp phần nâng cao dân trí, chất lượng nguồn nhân lực và năng lực đổi mới sáng tạo.",
          "Vì chỉ làm tăng số lượng trường học.",
          "Vì không liên quan đến phát triển kinh tế.",
          "Vì thay thế hoàn toàn vai trò của y tế."
        ],
        "answer": 0,
        "explain": "Giáo dục và khoa học – công nghệ góp phần phát triển con người và năng lực sản xuất.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Chỉ số phát triển con người (HDI) tăng phản ánh điều gì?",
        "options": [
          "Những cải thiện tổng hợp về sức khoẻ, giáo dục và mức sống.",
          "Chỉ phản ánh sản lượng công nghiệp.",
          "Chỉ phản ánh số lượng doanh nghiệp.",
          "Chỉ phản ánh quy mô xuất khẩu."
        ],
        "answer": 0,
        "explain": "HDI là chỉ số tổng hợp phản ánh các khía cạnh cơ bản của phát triển con người.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Một quốc gia tăng trưởng GDP nhưng y tế, giáo dục và giảm nghèo không cải thiện tương xứng. Điều đó cho thấy cần đánh giá phát triển như thế nào?",
        "options": [
          "Đánh giá đa chiều, kết hợp kinh tế với chính trị, văn hoá và xã hội.",
          "Chỉ dùng GDP để kết luận.",
          "Bỏ qua chất lượng cuộc sống.",
          "Không cần xem xét các lĩnh vực khác."
        ],
        "answer": 0,
        "explain": "SGK trình bày thành tựu Đổi mới trên nhiều lĩnh vực, không chỉ kinh tế.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Nhóm biểu hiện nào phù hợp với thành tựu văn hóa – xã hội trong công cuộc Đổi mới?",
        "options": [
          "Giảm nghèo, cải thiện đời sống, mở rộng giáo dục và nâng cao chất lượng chăm sóc sức khỏe.",
          "Thu hẹp cơ hội học tập và hạn chế tiếp cận dịch vụ y tế.",
          "Ngừng bảo tồn các giá trị văn hóa truyền thống.",
          "Không có chuyển biến về khoa học – công nghệ."
        ],
        "answer": 0,
        "explain": "Thành tựu văn hóa – xã hội thể hiện ở giảm nghèo, cải thiện đời sống, giáo dục, y tế, khoa học – công nghệ và bảo tồn văn hóa.",
        "level": "Thông hiểu"
      }
    ],

    // [l113] Lớp 11 - Thành tựu đối ngoại và hội nhập (7 câu hỏi)
    "l113": [
      {
        "type": "mcq",
        "prompt": "Thành tựu hội nhập quốc tế của Việt Nam được thể hiện qua những lĩnh vực nào?",
        "options": [
          "Chính trị, kinh tế, an ninh – quốc phòng, văn hoá và các lĩnh vực khác.",
          "Chỉ có kinh tế.",
          "Chỉ có văn hoá.",
          "Chỉ có quốc phòng."
        ],
        "answer": 0,
        "explain": "Bài học trình bày hội nhập quốc tế trên nhiều lĩnh vực.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Hội nhập kinh tế quốc tế đóng góp trực tiếp vào những phương diện nào?",
        "options": [
          "Tăng trưởng, chuyển dịch cơ cấu, mở rộng đầu tư nước ngoài và xuất khẩu.",
          "Chỉ thay đổi thể chế chính trị.",
          "Chỉ bảo tồn di sản.",
          "Chỉ tăng số lượng quan hệ ngoại giao."
        ],
        "answer": 0,
        "explain": "Hội nhập kinh tế tạo thêm thị trường, vốn và động lực cho sản xuất, xuất khẩu.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Hội nhập quốc phòng – an ninh chỉ diễn ra song phương, không có hợp tác đa phương.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Việt Nam vừa mở rộng hợp tác song phương, vừa tham gia và đóng góp sáng kiến tại các diễn đàn đa phương.",
        "level": "Thông hiểu"
      },
      {
        "type": "multi",
        "prompt": "Chọn những biểu hiện của hội nhập quốc tế ngoài lĩnh vực kinh tế.",
        "options": [
          "Hợp tác quốc phòng và tham gia gìn giữ hoà bình.",
          "Giao lưu, hợp tác văn hoá.",
          "Hợp tác giáo dục, khoa học – công nghệ, y tế và môi trường.",
          "Mở rộng quan hệ chính trị và ngoại giao."
        ],
        "answer": [
          0,
          1,
          2,
          3
        ],
        "explain": "Hội nhập toàn diện bao gồm chính trị, quốc phòng – an ninh, văn hoá và nhiều lĩnh vực khác.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao hội nhập quốc tế có thể nâng cao vị thế của Việt Nam?",
        "options": [
          "Vì Việt Nam mở rộng quan hệ, tham gia cơ chế hợp tác và đóng góp vào các vấn đề chung.",
          "Vì Việt Nam không còn cần hợp tác với quốc gia khác.",
          "Vì hội nhập tự động xoá bỏ mọi thách thức.",
          "Vì hội nhập chỉ tạo ra quyền lợi mà không có trách nhiệm."
        ],
        "answer": 0,
        "explain": "Vị thế được nâng lên thông qua quan hệ rộng mở, sự tham gia và đóng góp trong các cơ chế hợp tác.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Các số liệu về số lượng quan hệ ngoại giao, đối tác và tổ chức quốc tế trong SGK nên được sử dụng thế nào?",
        "options": [
          "Xem là số liệu tại thời điểm biên soạn sách, không mặc nhiên coi là số liệu hiện hành.",
          "Coi là số liệu bất biến cho mọi năm.",
          "Tự ý thay bằng số liệu không có nguồn.",
          "Không cần quan tâm thời điểm thống kê."
        ],
        "answer": 0,
        "explain": "Số liệu thống kê luôn gắn với thời điểm; cần chú ý mốc dữ liệu khi sử dụng.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Điểm nào thể hiện tính toàn diện của quá trình hội nhập quốc tế Việt Nam thời kì Đổi mới?",
        "options": [
          "Chỉ thiết lập quan hệ thương mại, không mở rộng các lĩnh vực khác.",
          "Chỉ giao lưu văn hóa, không có hợp tác kinh tế.",
          "Mở rộng hợp tác về chính trị, kinh tế, quốc phòng – an ninh, văn hóa, giáo dục và khoa học – công nghệ.",
          "Rút khỏi các tổ chức và diễn đàn quốc tế."
        ],
        "answer": 2,
        "explain": "SGK trình bày hội nhập trên nhiều lĩnh vực: chính trị, kinh tế, an ninh – quốc phòng, văn hóa, giáo dục, khoa học – công nghệ và các lĩnh vực khác.",
        "level": "Vận dụng"
      }
    ],

    // [l114] Lớp 11 - Bài học về mục tiêu và tư duy Đổi mới (6 câu hỏi)
    "l114": [
      {
        "type": "mcq",
        "prompt": "Bài học thứ nhất của công cuộc Đổi mới là gì?",
        "options": [
          "Kiên trì mục tiêu độc lập dân tộc và chủ nghĩa xã hội.",
          "Chỉ ưu tiên mục tiêu tăng trưởng ngắn hạn.",
          "Từ bỏ mọi mục tiêu chiến lược.",
          "Không cần nền tảng tư tưởng."
        ],
        "answer": 0,
        "explain": "Bài học thứ nhất nhấn mạnh kiên trì mục tiêu độc lập dân tộc và chủ nghĩa xã hội.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Bài học thứ hai nhấn mạnh yêu cầu nào?",
        "options": [
          "Đổi mới toàn diện, đồng bộ, có bước đi và cách làm phù hợp.",
          "Thay đổi tất cả cùng lúc, không cần lộ trình.",
          "Giữ nguyên mọi chính sách bất kể thực tiễn.",
          "Chỉ đổi mới một lĩnh vực duy nhất."
        ],
        "answer": 0,
        "explain": "Cần đổi mới toàn diện, đồng bộ nhưng tôn trọng quy luật khách quan và điều kiện thực tiễn.",
        "level": "Nhận biết"
      },
      {
        "type": "tf",
        "prompt": "Kiên trì mục tiêu chiến lược đồng nghĩa với việc không được điều chỉnh bất cứ phương thức hay giải pháp nào.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Mục tiêu chiến lược cần kiên định, còn phương thức, bước đi và giải pháp cần linh hoạt, sáng tạo theo thực tiễn.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao Đổi mới phải xuất phát từ thực tiễn và tôn trọng quy luật khách quan?",
        "options": [
          "Để giải pháp phù hợp điều kiện cụ thể, giải quyết đúng vấn đề và tránh chủ quan, nóng vội.",
          "Để không cần tổng kết kinh nghiệm.",
          "Để áp dụng một mô hình giống nhau trong mọi hoàn cảnh.",
          "Để trì hoãn mọi thay đổi."
        ],
        "answer": 0,
        "explain": "Đổi mới hiệu quả cần dựa trên thực tiễn, quy luật khách quan và bước đi phù hợp.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Một chính sách tốt ở đô thị được áp dụng nguyên xi cho vùng sâu dù điều kiện rất khác nhau. Hạn chế chính là gì?",
        "options": [
          "Thiếu xuất phát từ thực tiễn và chưa chọn cách làm phù hợp.",
          "Quá chú trọng sự linh hoạt.",
          "Đã tôn trọng đầy đủ quy luật khách quan.",
          "Đã phát huy đúng đặc điểm từng địa phương."
        ],
        "answer": 0,
        "explain": "Giải pháp cần phù hợp điều kiện thực tế, không máy móc, rập khuôn.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Cách diễn đạt nào thể hiện đúng mối quan hệ giữa kiên định và đổi mới?",
        "options": [
          "Kiên định mục tiêu chiến lược, linh hoạt và sáng tạo trong phương thức thực hiện.",
          "Giữ nguyên mọi cách làm để bảo đảm kiên định.",
          "Thay đổi mục tiêu mỗi khi gặp khó khăn.",
          "Chỉ đổi mới khi không còn lựa chọn nào khác."
        ],
        "answer": 0,
        "explain": "Đây là sự kết hợp giữa tính nguyên tắc và tính linh hoạt trong lãnh đạo, thực hiện Đổi mới.",
        "level": "Vận dụng"
      }
    ],

    // [l115] Lớp 11 - Bài học về nhân dân và đại đoàn kết (6 câu hỏi)
    "l115": [
      {
        "type": "mcq",
        "prompt": "Bài học thứ ba của công cuộc Đổi mới nhấn mạnh điều gì?",
        "options": [
          "Đổi mới vì lợi ích của nhân dân, phát huy vai trò chủ động, sáng tạo của nhân dân.",
          "Chỉ chú trọng lợi ích của một nhóm nhỏ.",
          "Tách nhân dân khỏi quá trình phát triển.",
          "Chỉ quan tâm đến chỉ số kinh tế."
        ],
        "answer": 0,
        "explain": "Bài học thứ ba lấy nhân dân làm trung tâm, vừa là chủ thể vừa là người thụ hưởng.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Quan điểm “dân là gốc” có ý nghĩa gì?",
        "options": [
          "Khẳng định vai trò chủ thể, sức sáng tạo và quyền làm chủ của nhân dân.",
          "Xem nhân dân chỉ là đối tượng tiếp nhận chính sách.",
          "Thay thế mọi thiết chế quản lí.",
          "Chỉ áp dụng trong thời chiến."
        ],
        "answer": 0,
        "explain": "Đổi mới phải dựa vào nhân dân và vì lợi ích của nhân dân.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Thành công của Đổi mới có thể được đánh giá chỉ bằng tăng trưởng GDP, không cần xem xét đời sống nhân dân.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Bài học đặt lợi ích và vai trò của nhân dân ở vị trí trung tâm; cần đánh giá cả chất lượng sống và cơ hội phát triển.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Cụm từ nào thể hiện đầy đủ nhất nguyên tắc phát huy quyền làm chủ của nhân dân trong bài học?",
        "options": [
          "Dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng.",
          "Dân chỉ biết kết quả sau khi thực hiện.",
          "Dân không tham gia giám sát.",
          "Chỉ cơ quan quản lí quyết định mọi việc."
        ],
        "answer": 0,
        "explain": "Đây là nguyên tắc được nêu trong bài học về phát huy vai trò nhân dân.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Một chương trình đào tạo nghề được thiết kế dựa trên nhu cầu của người dân và tạo cơ hội việc làm cho nhóm khó khăn thể hiện điều gì?",
        "options": [
          "Đổi mới hướng đến lợi ích nhân dân và phát huy cơ hội phát triển.",
          "Chỉ quan tâm đến chỉ tiêu hình thức.",
          "Không liên quan đến công bằng xã hội.",
          "Tách rời phát triển với đời sống."
        ],
        "answer": 0,
        "explain": "Chính sách hướng đến nhu cầu, lợi ích và cơ hội phát triển của người dân.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao phát huy vai trò chủ động, sáng tạo của nhân dân góp phần tăng hiệu quả Đổi mới?",
        "options": [
          "Vì huy động được tri thức, kinh nghiệm, nguồn lực và sự đồng thuận xã hội.",
          "Vì làm cho người dân không cần quyền lợi.",
          "Vì thay thế hoàn toàn vai trò quản lí nhà nước.",
          "Vì chỉ tăng số lượng hoạt động phong trào."
        ],
        "answer": 0,
        "explain": "Sự tham gia của nhân dân giúp chính sách sát thực tế và huy động sức mạnh xã hội.",
        "level": "Thông hiểu"
      }
    ],

    // [l116] Lớp 11 - Bài học về nội lực và hội nhập (7 câu hỏi)
    "l116": [
      {
        "type": "mcq",
        "prompt": "Bài học thứ tư của công cuộc Đổi mới là gì?",
        "options": [
          "Kết hợp sức mạnh nội lực và ngoại lực, sức mạnh dân tộc với sức mạnh thời đại.",
          "Chỉ dựa vào nguồn lực bên ngoài.",
          "Từ chối mọi hợp tác quốc tế.",
          "Chỉ chú trọng nguồn vốn mà không phát triển con người."
        ],
        "answer": 0,
        "explain": "Bài học thứ tư nhấn mạnh kết hợp nội lực – ngoại lực và sức mạnh dân tộc – thời đại.",
        "level": "Nhận biết"
      },
      {
        "type": "mcq",
        "prompt": "Trong quá trình phát triển đất nước, nội lực có vai trò như thế nào?",
        "options": [
          "Giữ vai trò nền tảng, quyết định; ngoại lực bổ sung và hỗ trợ.",
          "Không có vai trò nếu đã hội nhập.",
          "Chỉ có ý nghĩa trong lĩnh vực văn hoá.",
          "Có thể thay thế hoàn toàn bằng vốn đầu tư nước ngoài."
        ],
        "answer": 0,
        "explain": "Kết hợp nguồn lực bên ngoài nhưng phải phát huy nội lực, bởi nội lực giữ vai trò nền tảng, quyết định.",
        "level": "Thông hiểu"
      },
      {
        "type": "tf",
        "prompt": "Kết hợp ngoại lực với nội lực có nghĩa là phụ thuộc hoàn toàn vào nguồn lực bên ngoài.",
        "options": [
          "Đúng",
          "Sai"
        ],
        "answer": 1,
        "explain": "Ngoại lực cần được tranh thủ và sử dụng hiệu quả, nhưng không thay thế vai trò quyết định của nội lực.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Một địa phương tiếp nhận công nghệ tiên tiến đồng thời đào tạo nhân lực trong nước để làm chủ công nghệ. Đây là biểu hiện nào?",
        "options": [
          "Kết hợp tranh thủ ngoại lực với phát huy nội lực.",
          "Phụ thuộc hoàn toàn vào bên ngoài.",
          "Từ chối hội nhập.",
          "Chỉ chú trọng tăng trưởng trước mắt."
        ],
        "answer": 0,
        "explain": "Tiếp nhận công nghệ là tranh thủ ngoại lực; đào tạo nhân lực giúp tăng nội lực và tự chủ.",
        "level": "Vận dụng"
      },
      {
        "type": "mcq",
        "prompt": "Vì sao hội nhập quốc tế phải đi đôi với giữ vững độc lập, tự chủ?",
        "options": [
          "Để chủ động hợp tác nhưng vẫn bảo vệ lợi ích quốc gia – dân tộc và quyền tự quyết.",
          "Để tránh mọi quan hệ với bên ngoài.",
          "Để không cần tuân thủ cam kết quốc tế.",
          "Để từ bỏ bản sắc văn hoá."
        ],
        "answer": 0,
        "explain": "Hội nhập chủ động không đồng nghĩa lệ thuộc; cần bảo vệ lợi ích và năng lực tự quyết.",
        "level": "Thông hiểu"
      },
      {
        "type": "mcq",
        "prompt": "Nhận định nào khái quát đúng nhất bài học kết hợp sức mạnh dân tộc với sức mạnh thời đại?",
        "options": [
          "Phát huy nội lực, tranh thủ điều kiện quốc tế, giữ tự chủ và hướng tới phát triển bền vững.",
          "Chỉ dựa vào nội lực, không cần hợp tác.",
          "Chỉ dựa vào ngoại lực, không cần xây dựng năng lực trong nước.",
          "Hội nhập mà không cần quan tâm lợi ích quốc gia."
        ],
        "answer": 0,
        "explain": "Bài học yêu cầu phối hợp nhiều nguồn lực trên cơ sở tự chủ và mục tiêu phát triển bền vững.",
        "level": "Vận dụng"
      },
      {
        "type": "tfset",
        "prompt": "Từ các bài học kinh nghiệm của công cuộc Đổi mới, hãy xác định tính đúng/sai của từng nhận định.",
        "source": "Khái quát bốn bài học: kiên trì mục tiêu độc lập dân tộc và chủ nghĩa xã hội; đổi mới toàn diện, đồng bộ, phù hợp thực tiễn; đổi mới vì lợi ích nhân dân và phát huy vai trò nhân dân; kết hợp nội lực với ngoại lực, sức mạnh dân tộc với sức mạnh thời đại.",
        "statements": [
          "Kiên trì mục tiêu độc lập dân tộc và chủ nghĩa xã hội là một bài học xuyên suốt.",
          "Đổi mới cần tách rời thực tiễn và áp dụng một cách làm duy nhất trong mọi hoàn cảnh.",
          "Đổi mới phải hướng tới lợi ích của nhân dân và phát huy vai trò chủ động, sáng tạo của nhân dân.",
          "Kết hợp nội lực với ngoại lực góp phần tạo sức mạnh tổng hợp để phát triển đất nước."
        ],
        "answer": [
          true,
          false,
          true,
          true
        ],
        "explain": "Đúng: a, c, d. Sai: b. Đổi mới cần xuất phát từ thực tiễn, tôn trọng quy luật khách quan và có bước đi, hình thức phù hợp.",
        "level": "Vận dụng"
      }
    ]
  };

  global.SU_QUEST_DATA = {
    version: "3.0.3",
    units,
    lessons,
    questionBank
  };
})(typeof window !== "undefined" ? window : globalThis);
