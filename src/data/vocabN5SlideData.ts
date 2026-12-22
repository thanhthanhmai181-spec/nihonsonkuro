import { RAW_N5_VOCAB } from "./vocabN5";
import { N5_VOCAB_PHRASES } from "./vocabN5Phrases";

export interface N5VocabSlideWord {
  jp: string;
  kanji: string;
  pos: string;
  vi: string;
  icon: string;
  img: string;
  ex_jp: string;
  ex_vi: string;
}

export interface N5VocabSlideGroup {
  name: string;
  icon: string;
  desc: string;
  words: N5VocabSlideWord[];
}

export interface N5VocabSlideExpression {
  jp: string;
  vi: string;
  note: string;
}

export interface N5VocabSlideQuizItem {
  q: string;
  opts: string[];
  ans: number;
}

export interface N5VocabSlideLesson {
  num: number;
  title_jp: string;
  title_vi: string;
  theme: {
    accent: string;
    accent2: string;
    bg: string;
    soft: string;
  };
  groups: N5VocabSlideGroup[];
  expressions: N5VocabSlideExpression[];
  quiz: N5VocabSlideQuizItem[];
}

interface GroupSpec {
  name: string;
  icon: string;
  desc: string;
  count: number;
}

interface LessonConfig {
  num: number;
  title_vi: string;
  theme: {
    accent: string;
    accent2: string;
    bg: string;
    soft: string;
  };
  groups: GroupSpec[];
  expressions: N5VocabSlideExpression[];
  extraWords?: Array<{
    jp: string;
    kanji: string;
    vi: string;
    pos: "v" | "n" | "adj" | "adv";
    ex_jp: string;
    ex_vi: string;
  }>;
}

const LESSON_CONFIGS: LessonConfig[] = [
  {
    num: 1,
    title_vi: "Bài 1: Chào hỏi & Giới thiệu bản thân",
    theme: { accent: "#E11D48", accent2: "#FB7185", bg: "#FFF1F2", soft: "#FFE4E6" },
    groups: [
      { name: "Đại từ & Cách xưng hô", icon: "👋", desc: "Tôi, bạn, người kia, cách gọi tên thân mật & lịch sự", count: 6 },
      { name: "Nghề nghiệp & Vai trò", icon: "💼", desc: "Giáo viên, học sinh, nhân viên công ty, bác sĩ", count: 6 },
      { name: "Cơ quan & Học thuật", icon: "🏫", desc: "Ngân hàng, nhà nghiên cứu, trường đại học, bệnh viện", count: 5 },
      { name: "Hỏi tên, tuổi & Xác nhận", icon: "🎂", desc: "Ai, mấy tuổi, vâng, không và các từ hỏi lịch sự", count: 6 },
      { name: "Quốc gia & Quê hương", icon: "🌏", desc: "Trung Quốc, Nhật Bản, Mỹ và giới thiệu xuất xứ", count: 3 },
    ],
    expressions: [
      { jp: "はじめまして。", vi: "Rất vui được gặp bạn (lần đầu).", note: "Câu mở đầu chuẩn khi tự giới thiệu bản thân bằng tiếng Nhật." },
      { jp: "どうぞ よろしく おねがいします。", vi: "Rất mong được bạn giúp đỡ.", note: "Dùng ở cuối phần tự giới thiệu, thường kèm cúi đầu nhẹ." },
      { jp: "しつれいですが、おなまえは？", vi: "Xin lỗi cho hỏi, tên anh/chị là gì ạ?", note: "Cách hỏi tên lịch sự khi lần đầu gặp người lớn tuổi hoặc đối tác." },
      { jp: "～から きました。", vi: "Tôi đến từ ~.", note: "VD: ベトナムから きました (Tôi đến từ Việt Nam)." },
    ],
  },
  {
    num: 2,
    title_vi: "Bài 2: Đồ vật xung quanh & Chỉ định",
    theme: { accent: "#EA580C", accent2: "#FB923C", bg: "#FFF7ED", soft: "#FFEDD5" },
    groups: [
      { name: "Đại từ chỉ định (これ・それ・あれ)", icon: "👉", desc: "Cái này, cái đó, cái kia theo khoảng cách người nói & nghe", count: 6 },
      { name: "Sách vở & Ấn phẩm", icon: "📚", desc: "Sách, từ điển, tạp chí, báo, vở, sổ tay", count: 6 },
      { name: "Dụng cụ học tập & Văn phòng", icon: "✏️", desc: "Danh thiếp, bút chì, bút bi, bút chì kim, chìa khóa", count: 5 },
      { name: "Đồ dùng cá nhân & Điện tử", icon: "⌚", desc: "Đồng hồ, ô, cặp sách, tivi, đài radio, máy ảnh", count: 6 },
      { name: "Thiết bị, Xe cộ & Nội thất", icon: "🚗", desc: "Máy tính, ô tô, bàn, ghế, sô cô la, cà phê", count: 6 },
      { name: "Ngôn ngữ & Phản hồi nhanh", icon: "💬", desc: "Tiếng Anh, tiếng Nhật, cái gì, đúng vậy, không phải", count: 6 },
    ],
    expressions: [
      { jp: "ほんの きもちです。", vi: "Đây chỉ là chút tấm lòng nhỏ của tôi.", note: "Câu nói khiêm tốn rất phổ biến của người Nhật khi tặng quà." },
      { jp: "どうぞ。", vi: "Xin mời.", note: "Dùng khi mời ai đó nhận đồ, ngồi ghế hoặc uống nước." },
      { jp: "どうも ありがとうございます。", vi: "Xin cảm ơn rất nhiều.", note: "Lời cảm ơn trang trọng khi nhận quà hoặc sự giúp đỡ." },
      { jp: "これから おせわに なります。", vi: "Từ nay rất mong được anh/chị giúp đỡ.", note: "Thường nói khi mới chuyển nhà hoặc mới vào công ty." },
    ],
  },
  {
    num: 3,
    title_vi: "Bài 3: Địa điểm, Tầng lầu & Giá cả",
    theme: { accent: "#D97706", accent2: "#FBBF24", bg: "#FFFBEB", soft: "#FEF3C7" },
    groups: [
      { name: "Từ chỉ vị trí (ここ・そこ・あそこ)", icon: "📍", desc: "Đây, đó, kia, đâu và dạng lịch sự こちら・そちら", count: 6 },
      { name: "Phòng ốc trong trường & công ty", icon: "🏢", desc: "Lớp học, nhà ăn, văn phòng, phòng họp, quầy lễ tân", count: 6 },
      { name: "Tiện ích tòa nhà", icon: "🛗", desc: "Sảnh, phòng, nhà vệ sinh, cầu thang, thang máy, thang cuốn", count: 6 },
      { name: "Đời sống & Mua sắm", icon: "🛍️", desc: "Máy bán hàng tự động, đất nước, công ty, nhà, điện thoại, giày", count: 6 },
      { name: "Quầy hàng, Tầng lầu & Tiền tệ", icon: "💴", desc: "Cà vạt, rượu vang, quầy bán, tầng hầm, bao nhiêu tiền", count: 5 },
    ],
    expressions: [
      { jp: "すみません。トイレは どこですか。", vi: "Xin lỗi, nhà vệ sinh ở đâu ạ?", note: "Mẫu hỏi đường và địa điểm thông dụng nhất hàng ngày." },
      { jp: "これを ください。", vi: "Cho tôi lấy cái này.", note: "Dùng trực tiếp khi mua hàng tại cửa hàng hoặc nhà hàng." },
      { jp: "いくらですか。", vi: "Bao nhiêu tiền ạ?", note: "Hỏi giá tiền của món đồ khi đi mua sắm." },
      { jp: "お国は どちらですか。", vi: "Quê hương/Đất nước của anh/chị ở đâu ạ?", note: "Cách hỏi lịch sự thay cho どこ." },
    ],
  },
  {
    num: 4,
    title_vi: "Bài 4: Thời gian, Thứ ngày & Lịch trình",
    theme: { accent: "#059669", accent2: "#34D399", bg: "#ECFDF5", soft: "#D1FAE5" },
    groups: [
      { name: "Động từ sinh hoạt hàng ngày", icon: "⏰", desc: "Thức dậy, đi ngủ, làm việc, nghỉ ngơi, học tập, kết thúc", count: 6 },
      { name: "Địa điểm công cộng", icon: "🏛️", desc: "Bách hóa, ngân hàng, bưu điện, thư viện, bảo tàng", count: 5 },
      { name: "Giờ giấc & Buổi trong ngày", icon: "🌤️", desc: "Bây giờ, giờ, phút, rưỡi, sáng, chiều", count: 6 },
      { name: "Thời điểm trong ngày", icon: "🌙", desc: "Buổi sáng, trưa, tối, hôm kia, hôm qua, hôm nay", count: 6 },
      { name: "Ngày tháng & Tần suất", icon: "📅", desc: "Ngày mai, ngày kia, sáng nay, tối nay, nghỉ, mỗi sáng", count: 6 },
      { name: "Thói quen & Thứ trong tuần", icon: "🗓️", desc: "Mỗi tối, mỗi ngày, từ thứ Hai đến thứ Năm", count: 6 },
      { name: "Cuối tuần & Khoảng thời gian", icon: "📞", desc: "Thứ Sáu, thứ Bảy, Chủ Nhật, số điện thoại, từ ~ đến ~", count: 6 },
      { name: "Thành phố & Cuộc sống quốc tế", icon: "🌍", desc: "New York, Bắc Kinh, London, Bangkok, Los Angeles", count: 6 },
    ],
    expressions: [
      { jp: "いま なんじですか。", vi: "Bây giờ là mấy giờ rồi?", note: "Câu hỏi giờ cơ bản trong giao tiếp hằng ngày." },
      { jp: "たいへんですね。", vi: "Vất vả quá nhỉ!", note: "Dùng để bày tỏ sự cảm thông khi nghe ai đó bận rộn hoặc khó khăn." },
      { jp: "～から ～まで", vi: "Từ ~ đến ~", note: "Chỉ khoảng thời gian hoặc khoảng cách (VD: 9時から 5時まで)." },
      { jp: "ばんごうあんない", vi: "Tổng đài tra cứu số điện thoại", note: "Dịch vụ hỏi số điện thoại 104 tại Nhật." },
    ],
  },
  {
    num: 5,
    title_vi: "Bài 5: Đi lại, Phương tiện & Ngày tháng",
    theme: { accent: "#0284C7", accent2: "#38BDF8", bg: "#F0F9FF", soft: "#E0F2FE" },
    groups: [
      { name: "Động từ di chuyển & Điểm đến", icon: "🚶", desc: "Đi, đến, về, trường học, siêu thị, nhà ga", count: 6 },
      { name: "Phương tiện giao thông", icon: "🚅", desc: "Máy bay, tàu thủy, tàu điện, tàu điện ngầm, Shinkansen, xe buýt", count: 6 },
      { name: "Di chuyển & Người đồng hành", icon: "🚲", desc: "Taxi, xe đạp, đi bộ, người, bạn bè, người yêu", count: 6 },
      { name: "Gia đình & Tuần lễ", icon: "👨‍👩‍👧‍👦", desc: "Gia đình, một mình, tuần trước, tuần này, tuần sau, tháng trước", count: 6 },
      { name: "Tháng, Năm & Sinh nhật", icon: "🎂", desc: "Tháng này, tháng sau, năm ngoái, năm nay, năm sau, sinh nhật", count: 6 },
      { name: "Ngày trong tháng (1–10)", icon: "📆", desc: "Các ngày đặc biệt từ mùng 1 đến mùng 10 trong tháng", count: 6 },
      { name: "Tàu điện & Sân ga", icon: "🚉", desc: "Tàu thường, tàu nhanh, tàu tốc hành, sân ga số ~", count: 5 },
    ],
    expressions: [
      { jp: "そうですか。", vi: "Vậy à / Ra thế.", note: "Cách đáp lại tự nhiên khi tiếp nhận thông tin mới." },
      { jp: "どういたしまして。", vi: "Không có gì đâu.", note: "Đáp lại lời cảm ơn một cách lịch sự." },
      { jp: "つぎの ～", vi: "~ tiếp theo", note: "VD: つぎの 電車 (chuyến tàu tiếp theo)." },
      { jp: "あるいて いきます。", vi: "Đi bộ.", note: "Không dùng trợ từ で với あるいて." },
    ],
  },
  {
    num: 6,
    title_vi: "Bài 6: Hoạt động thường nhật & Ăn uống",
    theme: { accent: "#7C3AED", accent2: "#A78BFA", bg: "#F5F3FF", soft: "#EDE9FE" },
    groups: [
      { name: "Động từ ăn uống & Thưởng thức", icon: "🍱", desc: "Ăn, uống, hút thuốc, xem, nghe, đọc", count: 6 },
      { name: "Động từ học tập & Mua sắm", icon: "📸", desc: "Viết, mua, chụp ảnh, làm, gặp bạn", count: 5 },
      { name: "Bữa ăn & Đồ ăn cơ bản", icon: "🍚", desc: "Cơm, bữa sáng, bữa trưa, bữa tối, bánh mì, trứng", count: 6 },
      { name: "Thịt cá & Rau quả", icon: "🍎", desc: "Thịt, cá, rau, hoa quả, nước, trà xanh", count: 6 },
      { name: "Đồ uống phổ biến", icon: "☕", desc: "Trà đen, sữa bò, nước ép, bia, rượu, thuốc lá", count: 6 },
      { name: "Giải trí & Hoạt động rảnh rỗi", icon: "🎬", desc: "Thư, báo cáo, ảnh, video, cửa hàng, nhà hàng", count: 6 },
      { name: "Thể thao, Thời gian & Mời mọc", icon: "🎾", desc: "Vườn, bài tập, tennis, bóng đá, ngắm hoa anh đào, cùng nhau", count: 6 },
    ],
    expressions: [
      { jp: "いっしょに ～ませんか。", vi: "Bạn cùng ~ với tôi không?", note: "Mẫu câu rủ rê lịch sự và nhẹ nhàng." },
      { jp: "ええ、いいですね。", vi: "Ừ, hay đấy!", note: "Cách đồng ý vui vẻ với lời rủ rê của bạn bè." },
      { jp: "わかりました。", vi: "Tôi hiểu rồi.", note: "Xác nhận đã nắm rõ thông tin hoặc lời hẹn." },
      { jp: "じゃ、また あした。", vi: "Vậy hẹn gặp lại ngày mai nhé.", note: "Lời chào tạm biệt thân mật." },
    ],
  },
  {
    num: 7,
    title_vi: "Bài 7: Cho nhận, Công cụ & Gia đình",
    theme: { accent: "#DB2777", accent2: "#F472B6", bg: "#FDF2F8", soft: "#FCE7F3" },
    groups: [
      { name: "Động từ thao tác & Cho nhận", icon: "🎁", desc: "Cắt, gửi, tặng, nhận, cho mượn, mượn", count: 6 },
      { name: "Động từ giao tiếp & Học hỏi", icon: "☎️", desc: "Dạy, học, gọi điện thoại, tay, đũa, thìa", count: 6 },
      { name: "Đồ dùng ăn uống & Văn phòng", icon: "✂️", desc: "Dao, dĩa, kéo, máy fax, máy đánh chữ, máy tính cá nhân", count: 6 },
      { name: "Quà tặng & Tài chính", icon: "💐", desc: "Đục lỗ, dập ghim, băng dính, tẩy, giấy, hoa", count: 6 },
      { name: "Quần áo, Vé & Quà lưu niệm", icon: "👕", desc: "Áo sơ mi, quà tặng, hành lý, tiền, vé, Giáng sinh", count: 6 },
      { name: "Các thành viên trong gia đình", icon: "🏠", desc: "Bố, mẹ, anh trai, chị gái, em trai, em gái", count: 6 },
    ],
    expressions: [
      { jp: "いらっしゃい。", vi: "Hoan nghênh bạn đến chơi!", note: "Lời chào thân mật khi đón khách đến nhà." },
      { jp: "どうぞ おあがりください。", vi: "Mời bạn vào nhà.", note: "Mời khách bước lên sàn nhà kiểu Nhật sau khi cởi giày." },
      { jp: "しつれいします。", vi: "Xin phép (khi bước vào phòng/nhà).", note: "Phép lịch sự tối thiểu trước khi vào nhà hoặc phòng người khác." },
      { jp: "いただきます。", vi: "Xin phép dùng bữa.", note: "Nói trước khi bắt đầu ăn uống để bày tỏ lòng biết ơn." },
    ],
  },
  {
    num: 8,
    title_vi: "Bài 8: Tính từ mô tả & Cảm nhận",
    theme: { accent: "#0D9488", accent2: "#2DD4BF", bg: "#F0FDFA", soft: "#CCFBF1" },
    groups: [
      { name: "Tính từ đuôi な (1)", icon: "✨", desc: "Đẹp trai, xinh đẹp/sạch sẽ, yên tĩnh, náo nhiệt, nổi tiếng, tốt bụng", count: 6 },
      { name: "Tính từ đuôi な (2)", icon: "😊", desc: "Khỏe mạnh, rảnh rỗi, tiện lợi, tuyệt vời, lớn, nhỏ", count: 6 },
      { name: "Tính từ đuôi い (Cảm giác)", icon: "🌡️", desc: "Mới, cũ, tốt, xấu, nóng (thời tiết), lạnh", count: 6 },
      { name: "Tính từ đuôi い (Đánh giá)", icon: "⭐", desc: "Lạnh buốt, khó, dễ, đắt/cao, rẻ, thấp", count: 6 },
      { name: "Tính từ đuôi い (Cảm xúc)", icon: "🎉", desc: "Thú vị, ngon, bận rộn, vui vẻ, trắng, đen", count: 6 },
      { name: "Màu sắc & Cảnh vật", icon: "🌸", desc: "Đỏ, xanh dương, hoa anh đào, núi, thành phố, thức ăn", count: 6 },
      { name: "Địa điểm, Cuộc sống & Mức độ", icon: "🏙️", desc: "Xe hơi, nơi chốn, ký túc xá, học tập, cuộc sống, công việc", count: 5 },
    ],
    expressions: [
      { jp: "そろそろ しつれいします。", vi: "Đã đến lúc tôi phải xin phép về ạ.", note: "Cách cáo từ lịch sự khi kết thúc buổi thăm nhà." },
      { jp: "もう いっぱい いかがですか。", vi: "Anh/chị dùng thêm một chén nữa nhé?", note: "Lời mời trà hoặc đồ uống lịch sự của chủ nhà." },
      { jp: "いいえ、けっこうです。", vi: "Không, tôi đủ rồi ạ.", note: "Cách từ chối nhẹ nhàng, lịch sự khi được mời thêm đồ ăn uống." },
      { jp: "また いらっしゃってください。", vi: "Lần sau lại ghé chơi nhé!", note: "Lời tiễn khách thân thiện của chủ nhà." },
    ],
  },
  {
    num: 9,
    title_vi: "Bài 9: Sở thích, Khả năng & Lý do",
    theme: { accent: "#2563EB", accent2: "#60A5FA", bg: "#EFF6FF", soft: "#DBEAFE" },
    groups: [
      { name: "Hiểu biết & Sở thích", icon: "❤️", desc: "Hiểu, có, thích, ghét, giỏi, kém", count: 6 },
      { name: "Ẩm thực & Thể thao", icon: "⚽", desc: "Món ăn, đồ uống, thể thao, bóng chày, khiêu vũ, âm nhạc", count: 6 },
      { name: "Nghệ thuật & Giải trí", icon: "🎵", desc: "Bài hát, nhạc cổ điển, nhạc jazz, hòa nhạc, karaoke, kabuki", count: 6 },
      { name: "Chữ viết & Tiền bạc", icon: "✍️", desc: "Tranh vẽ, chữ, chữ Hán, Hiragana, Katakana, Romaji", count: 6 },
      { name: "Thời gian & Cuộc hẹn", icon: "⏰", desc: "Tiền lẻ, vé, thời gian, việc bận, cuộc hẹn, chồng/vợ", count: 6 },
      { name: "Phó từ chỉ mức độ", icon: "📊", desc: "Hiểu rõ, đại khái, nhiều, một chút, hoàn toàn không, nhanh", count: 4 },
    ],
    expressions: [
      { jp: "ざんねんですね。", vi: "Tiếc quá nhỉ!", note: "Bày tỏ sự tiếc nuối khi ai đó không thể tham gia." },
      { jp: "すみません。", vi: "Xin lỗi nhé.", note: "Dùng khi từ chối lời mời hoặc xin lỗi nhẹ." },
      { jp: "ちょっと ようじが ありますから。", vi: "Vì tôi có chút việc bận...", note: "Cách từ chối lời mời khéo léo theo văn hóa Nhật." },
      { jp: "また こんど おねがいします。", vi: "Hẹn dịp khác nhé!", note: "Câu hẹn lịch sự sau khi từ chối lời mời." },
    ],
  },
  {
    num: 10,
    title_vi: "Bài 10: Vị trí & Sự tồn tại (います・あります)",
    theme: { accent: "#16A34A", accent2: "#4ADE80", bg: "#F0FDF4", soft: "#DCFCE7" },
    groups: [
      { name: "Động từ tồn tại & Con người", icon: "🧍", desc: "Có (người/động vật), có (đồ vật), nhiều kiểu, nam giới, nữ giới, bé trai", count: 6 },
      { name: "Động vật & Đồ vật quen thuộc", icon: "🐕", desc: "Bé gái, chó, mèo, cây cối, đồ vật, phim ảnh", count: 6 },
      { name: "Thiết bị & Vật dụng trong nhà", icon: "🛋️", desc: "Pin, hộp, công tắc, tủ lạnh, bàn ăn, giường ngủ", count: 6 },
      { name: "Không gian & Địa điểm quanh ta", icon: "🏞️", desc: "Giá sách, cửa, cửa sổ, hòm thư, tòa nhà, công viên", count: 6 },
      { name: "Cửa hàng & Công trình công cộng", icon: "🏪", desc: "Quán cà phê, hiệu sách, cửa hàng ~, điểm đón taxi, nhà ga, sở cảnh sát", count: 6 },
      { name: "Từ chỉ vị trí (1)", icon: "🧭", desc: "Trên, dưới, trước, sau, phải, trái", count: 6 },
      { name: "Từ chỉ vị trí (2) & Mở rộng", icon: "📍", desc: "Bên trong, bên ngoài, bên cạnh, gần, giữa, ~ và ~", count: 6 },
    ],
    expressions: [
      { jp: "いちばん うえ", vi: "Ở trên cùng", note: "Xác định vị trí cao nhất trên giá kệ hoặc tòa nhà." },
      { jp: "～の となりに あります。", vi: "Ở ngay bên cạnh ~.", note: "Dùng cho hai vật cùng loại hoặc sát cạnh nhau." },
      { jp: "どうも すみません。", vi: "Xin cảm ơn rất nhiều / Xin lỗi làm phiền.", note: "Dùng khi nhờ nhân viên cửa hàng chỉ vị trí món đồ." },
      { jp: "～や ～など", vi: "~ và ~, v.v.", note: "Liệt kê tiêu biểu một vài đồ vật." },
    ],
  },
  {
    num: 11,
    title_vi: "Bài 11: Số lượng, Lượng từ & Gia đình",
    theme: { accent: "#9333EA", accent2: "#C084FC", bg: "#FAF5FF", soft: "#F3E8FF" },
    groups: [
      { name: "Động từ & Số đếm tổng quát (1–5)", icon: "🔢", desc: "Có (con cái), ở (tại Nhật), tốn (thời gian), nghỉ, 1 cái, 2 cái", count: 6 },
      { name: "Số đếm tổng quát (3–8)", icon: "🍎", desc: "3 cái, 4 cái, 5 cái, 6 cái, 7 cái, 8 cái", count: 6 },
      { name: "Số đếm, Hỏi số & Đếm người", icon: "👥", desc: "9 cái, 10 cái, mấy cái, 1 người, 2 người, ~ người", count: 6 },
      { name: "Lượng từ phổ biến", icon: "🚗", desc: "Đếm máy móc/xe cộ, vật mỏng, lần, hoa quả táo/quýt", count: 6 },
      { name: "Đồ ăn & Bưu chính", icon: "✉️", desc: "Bánh mì kẹp, cà ri, kem, tem thư, bưu thiếp, phong bì", count: 6 },
      { name: "Gia đình & Người thân", icon: "👨‍👩‍👧", desc: "Bố mẹ, anh chị em, anh trai, chị gái, em trai, em gái", count: 6 },
      { name: "Nước ngoài & Khoảng thời gian", icon: "✈️", desc: "Nước ngoài, ~ tiếng, ~ tuần, ~ tháng, ~ năm, bao lâu", count: 6 },
      { name: "Số lượng & Gửi bưu phẩm", icon: "📦", desc: "Tổng cộng, tất cả, chỉ ~, chào mừng quý khách", count: 4 },
    ],
    expressions: [
      { jp: "いい おてんきですね。", vi: "Thời tiết đẹp quá nhỉ!", note: "Câu mở đầu trò chuyện quen thuộc của người Nhật." },
      { jp: "おでかけですか。", vi: "Anh/chị định đi ra ngoài à?", note: "Lời chào hỏi xã giao khi gặp hàng xóm." },
      { jp: "ちょっと ～まで。", vi: "Tôi ra ~ một chút.", note: "Cách đáp lại ngắn gọn, tự nhiên khi hàng xóm hỏi thăm." },
      { jp: "いってらっしゃい / いってきます。", vi: "Đi cẩn thận nhé / Tôi đi đây.", note: "Cặp câu chào quen thuộc khi rời khỏi nhà." },
    ],
  },
  {
    num: 12,
    title_vi: "Bài 12: So sánh, Thời tiết & Mùa trong năm",
    theme: { accent: "#0891B2", accent2: "#22D3EE", bg: "#ECFEFF", soft: "#CFFAFE" },
    groups: [
      { name: "Tính từ mô tả cảm giác", icon: "🌿", desc: "Đơn giản, gần, xa, nhanh/sớm, chậm/muộn, nhiều người", count: 6 },
      { name: "Tính từ thời tiết & Hương vị", icon: "☀️", desc: "Ít người, ấm áp, mát mẻ, ngọt, cay, nặng", count: 6 },
      { name: "Mùa trong năm & Khí hậu", icon: "🍂", desc: "Nhẹ, thích hơn, mùa, mùa xuân, mùa hạ, mùa thu", count: 6 },
      { name: "Thời tiết & Bữa tiệc", icon: "🌧️", desc: "Mùa đông, thời tiết, mưa, tuyết, mây, khách sạn", count: 6 },
      { name: "Du lịch & Ẩm thực Nhật", icon: "🍣", desc: "Sân bay, biển, thế giới, tiệc, lễ hội, sukiyaki", count: 6 },
      { name: "Món ngon & So sánh", icon: "🌸", desc: "Sashimi, sushi, tempura, hoa tươi, lá đỏ, cái nào hơn", count: 5 },
    ],
    expressions: [
      { jp: "ただいま / おかえりなさい。", vi: "Tôi đã về / Mừng bạn đã về.", note: "Cặp câu chào ấm áp khi trở về nhà." },
      { jp: "すごいですね。", vi: "Tuyệt vời quá nhỉ!", note: "Khen ngợi hoặc bày tỏ sự ngạc nhiên tích cực." },
      { jp: "でも、つかれました。", vi: "Nhưng mà hơi mệt một chút.", note: "Dùng でも ở đầu câu để chuyển ý nhẹ nhàng." },
      { jp: "どちらが すきですか。", vi: "Bạn thích cái nào hơn (trong 2 cái)?", note: "Câu hỏi so sánh hơn giữa hai đối tượng." },
    ],
  },
  {
    num: 13,
    title_vi: "Bài 13: Mong muốn & Mục đích hành động",
    theme: { accent: "#E11D48", accent2: "#F43F5E", bg: "#FFF1F2", soft: "#FFE4E6" },
    groups: [
      { name: "Động từ giải trí & Sinh hoạt", icon: "🏊", desc: "Chơi, bơi, đón, mệt, kết hôn, mua sắm", count: 6 },
      { name: "Động từ di chuyển & Dạo chơi", icon: "🚶‍♂️", desc: "Ăn cơm, đi dạo, khó khăn, muốn có, buồn/cô đơn", count: 5 },
      { name: "Tính từ & Không gian", icon: "🏞️", desc: "Rộng, hẹp, bể bơi, sông, mỹ thuật", count: 5 },
      { name: "Sở thích & Nhu cầu cơ bản", icon: "🎣", desc: "Câu cá, trượt tuyết, cuối tuần, Tết, khoảng ~, cái gì đó", count: 6 },
      { name: "Điểm đến & Ẩm thực", icon: "🍜", desc: "Đâu đó, đói bụng / khát nước", count: 2 },
    ],
    expressions: [
      { jp: "おなかが すきました。", vi: "Tôi đói bụng rồi.", note: "Diễn tả trạng thái đang đói (luôn dùng thì quá khứ すきました)." },
      { jp: "のどが かわきました。", vi: "Tôi khát nước rồi.", note: "Diễn tả trạng thái đang khát nước." },
      { jp: "そうしましょう。", vi: "Chúng ta làm vậy đi!", note: "Đồng ý nhiệt tình với đề xuất của đối phương." },
      { jp: "ごちゅうもんは？", vi: "Quý khách muốn gọi món gì ạ?", note: "Câu nhân viên nhà hàng thường hỏi khi gọi món." },
    ],
  },
  {
    num: 14,
    title_vi: "Bài 14: Thể て, Yêu cầu & Chỉ dẫn",
    theme: { accent: "#EA580C", accent2: "#F97316", bg: "#FFF7ED", soft: "#FFEDD5" },
    groups: [
      { name: "Động từ thiết bị & Đóng mở", icon: "💡", desc: "Bật, tắt, mở, đóng, vội vàng, chờ đợi", count: 6 },
      { name: "Động từ thao tác hàng ngày", icon: "✋", desc: "Cầm/mang, lấy, giúp đỡ, gọi, nói chuyện, cho xem", count: 6 },
      { name: "Động từ sinh hoạt & Di chuyển", icon: "☔", desc: "Chỉ dạy, bắt đầu, rơi (mưa/tuyết), photo, điều hòa, hộ chiếu", count: 6 },
      { name: "Giấy tờ & Chỉ đường", icon: "🗺️", desc: "Tên, địa chỉ, bản đồ, muối, đường, cách đọc", count: 6 },
      { name: "Cách làm & Trạng từ tiến độ", icon: "⏱️", desc: "Cách ~, chậm rãi, ngay lập tức, lại nữa, một chút nữa, thêm nữa", count: 6 },
    ],
    expressions: [
      { jp: "ちょっと まってください。", vi: "Xin vui lòng đợi một chút.", note: "Mẫu câu nhờ vả lịch sự cực kỳ thông dụng." },
      { jp: "まっすぐ いってください。", vi: "Xin hãy đi thẳng.", note: "Dùng khi chỉ đường cho tài xế taxi hoặc người đi bộ." },
      { jp: "おつり", vi: "Tiền thừa", note: "Tiền thối lại khi thanh toán." },
      { jp: "いいですよ。", vi: "Được chứ / Không sao đâu.", note: "Đồng ý nhẹ nhàng khi ai đó nhờ giúp đỡ." },
    ],
  },
  {
    num: 15,
    title_vi: "Bài 15: Xin phép, Nghề nghiệp & Đời sống",
    theme: { accent: "#059669", accent2: "#10B981", bg: "#ECFDF5", soft: "#D1FAE5" },
    groups: [
      { name: "Động từ tư thế & Sản xuất", icon: "🪑", desc: "Đứng, ngồi, sử dụng, đặt để, làm/chế tạo, bán", count: 6 },
      { name: "Trạng thái & Nghiên cứu", icon: "🔬", desc: "Biết, sống, nghiên cứu, nhớ lại", count: 4 },
      { name: "Tài liệu & Sản phẩm", icon: "📄", desc: "Tài liệu, catalog, bảng giờ tàu, quần áo, sản phẩm, phần mềm/chuyên môn", count: 6 },
      { name: "Dịch vụ & Đời sống cá nhân", icon: "🦷", desc: "Nha sĩ, tiệm cắt tóc, độc thân, đặc biệt, gia đình bạn, trường cấp 3", count: 6 },
      { name: "Kính ngữ cơ bản", icon: "🙏", desc: "Ở/đến/đi (kính ngữ trang trọng)", count: 1 },
    ],
    expressions: [
      { jp: "～ても いいですか。", vi: "Tôi làm ~ có được không ạ?", note: "Mẫu câu xin phép lịch sự trong lớp học và nơi công cộng." },
      { jp: "～ては いけません。", vi: "Không được phép làm ~.", note: "Dùng để nêu quy định cấm đoán." },
      { jp: "いいですよ。", vi: "Được chứ, mời bạn.", note: "Cách cho phép thân thiện." },
      { jp: "すみませんが、ちょっと…", vi: "Xin lỗi nhưng có hơi bất tiện một chút...", note: "Cách từ chối khéo léo khi không thể đồng ý." },
    ],
    extraWords: [
      {
        jp: "いらっしゃいます",
        kanji: "",
        vi: "Có mặt / Đến / Đi (kính ngữ)",
        pos: "v",
        ex_jp: "<ruby>先生<rt>せんせい</rt></ruby>は<ruby>教室<rt>きょうしつ</rt></ruby>にいらっしゃいます。",
        ex_vi: "Thầy giáo đang ở trong lớp học.",
      },
    ],
  },
  {
    num: 16,
    title_vi: "Bài 16: Nối câu, Di chuyển & Cơ thể",
    theme: { accent: "#0284C7", accent2: "#0EA5E9", bg: "#F0F9FF", soft: "#E0F2FE" },
    groups: [
      { name: "Động từ đi lại & Chuyển tàu", icon: "🚆", desc: "Lên tàu, xuống tàu, đổi tàu, tắm vòi sen, cho vào, lấy ra", count: 6 },
      { name: "Động từ học tập & Thao tác", icon: "🎓", desc: "Nhập học, tốt nghiệp, nghỉ việc/bỏ, ấn nút, trẻ, dài", count: 6 },
      { name: "Tính từ mô tả ngoại hình", icon: "👤", desc: "Ngắn, sáng, tối, cao (dáng người), thông minh, cơ thể", count: 6 },
      { name: "Bộ phận cơ thể (1)", icon: "👀", desc: "Đầu, tóc, mặt, mắt, tai, mũi", count: 6 },
      { name: "Bộ phận cơ thể (2)", icon: "🦷", desc: "Miệng, răng, bụng, chân, dịch vụ, chạy bộ", count: 6 },
      { name: "Đời sống & Màu sắc", icon: "🚿", desc: "Vòi sen, màu xanh lá, chùa, đền Thần đạo, số ~, như thế nào", count: 6 },
      { name: "Chọn lựa & Giao dịch ATM", icon: "🏧", desc: "Cái nào, đầu tiên, tiếp theo, rút tiền", count: 4 },
      { name: "Ngân hàng & Xác nhận", icon: "💳", desc: "Thẻ ngân hàng, mã PIN, số tiền", count: 3 },
    ],
    expressions: [
      { jp: "どうやって いきますか。", vi: "Đi bằng cách nào ạ?", note: "Hỏi cách thức di chuyển hoặc cách sử dụng máy móc." },
      { jp: "まず ～て、つぎに ～ます。", vi: "Đầu tiên ~, tiếp theo ~.", note: "Trình bày trình tự các bước rõ ràng." },
      { jp: "おひきだし", vi: "Rút tiền (tại máy ATM)", note: "Nút chức năng quen thuộc trên màn hình ATM Nhật Bản." },
      { jp: "あんしょうばんごう", vi: "Mã số PIN", note: "Mật khẩu 4 chữ số của thẻ ngân hàng." },
    ],
  },
  {
    num: 17,
    title_vi: "Bài 17: Thể ない, Nghĩa vụ & Sức khỏe",
    theme: { accent: "#DC2626", accent2: "#F87171", bg: "#FEF2F2", soft: "#FEE2E2" },
    groups: [
      { name: "Động từ trí nhớ & Cẩn thận", icon: "🧠", desc: "Ghi nhớ, quên, làm mất, nộp/gửi, trả tiền, trả lại", count: 6 },
      { name: "Động từ sinh hoạt & Sức khỏe", icon: "🩺", desc: "Đi ra ngoài, cởi bỏ, mang đi, mang đến, lo lắng, làm thêm giờ", count: 6 },
      { name: "Công tác & Uống thuốc", icon: "💊", desc: "Đi công tác, uống thuốc, vào bồn tắm, quan trọng, ổn/không sao, nguy hiểm", count: 6 },
      { name: "Giấy tờ & Bệnh tật", icon: "🏥", desc: "Cấm, thẻ bảo hiểm, sốt, bệnh, thuốc, bồn tắm", count: 6 },
      { name: "Trang phục & Thời hạn", icon: "🧥", desc: "Áo khoác, đồ lót, 2–3 ngày, trước ~, vì vậy", count: 5 },
    ],
    expressions: [
      { jp: "どうしましたか。", vi: "Bạn bị làm sao thế?", note: "Câu hỏi thăm khi thấy ai đó có vẻ mệt hoặc bác sĩ hỏi bệnh nhân." },
      { jp: "おだいじに。", vi: "Chúc bạn mau khỏe nhé!", note: "Lời chúc dành riêng cho người đang ốm hoặc vừa khám bệnh xong." },
      { jp: "～なければ なりません。", vi: "Phải làm ~.", note: "Diễn tả nghĩa vụ bắt buộc phải thực hiện." },
      { jp: "～なくても いいです。", vi: "Không cần làm ~ cũng được.", note: "Diễn tả sự không bắt buộc." },
    ],
  },
  {
    num: 18,
    title_vi: "Bài 18: Khả năng, Sở thích & Thói quen",
    theme: { accent: "#7C3AED", accent2: "#8B5CF6", bg: "#F5F3FF", soft: "#EDE9FE" },
    groups: [
      { name: "Động từ kỹ năng & Đời sống", icon: "🎹", desc: "Có thể, rửa, chơi (nhạc cụ), hát, sưu tầm, vứt", count: 6 },
      { name: "Động từ lái xe & Đặt chỗ", icon: "🚘", desc: "Đổi (tiền), lái xe, đặt trước, tham quan, đàn piano, mét", count: 6 },
      { name: "Tài chính & Sở thích", icon: "🎨", desc: "Tiền mặt, sở thích, nhật ký, cầu nguyện, giám đốc, trưởng phòng", count: 6 },
      { name: "Chức vụ & Sinh hoạt", icon: "🐾", desc: "Tổ trưởng, động vật, ngựa, thật sao / nhất định", count: 4 },
    ],
    expressions: [
      { jp: "しゅみは なんですか。", vi: "Sở thích của bạn là gì?", note: "Câu hỏi làm quen rất tự nhiên trong giao tiếp." },
      { jp: "ぜひ おねがいします。", vi: "Nhất định rồi, nhờ bạn nhé!", note: "Thể hiện sự hào hứng, mong muốn mạnh mẽ." },
      { jp: "なかなか ～ません。", vi: "Mãi mà không ~.", note: "Đi với thể phủ định để diễn tả điều gì đó khó thực hiện." },
      { jp: "ほんとうですか。", vi: "Thật sao?", note: "Bày tỏ sự ngạc nhiên trước thông tin thú vị." },
    ],
  },
  {
    num: 19,
    title_vi: "Bài 19: Kinh nghiệm (～たことがある) & Biến đổi",
    theme: { accent: "#DB2777", accent2: "#EC4899", bg: "#FDF2F8", soft: "#FCE7F3" },
    groups: [
      { name: "Động từ trải nghiệm & Du lịch", icon: "⛰️", desc: "Leo núi, trọ lại, dọn dẹp, giặt giũ, luyện tập, trở nên", count: 6 },
      { name: "Trạng thái & Thể thao Nhật", icon: "🥋", desc: "Buồn ngủ, mạnh, yếu, tình trạng, bên trong, golf", count: 6 },
      { name: "Văn hóa & Truyền thống Nhật", icon: "🍵", desc: "Sumo, pachinko, trà đạo, ngày, một lần, không một lần nào", count: 6 },
      { name: "Thói quen & Sức khỏe", icon: "🥗", desc: "Dần dần, sắp sửa, ơn trời / cạn ly / ăn kiêng", count: 3 },
    ],
    expressions: [
      { jp: "おかげさまで。", vi: "Ơn trời / Nhờ có anh chị quan tâm.", note: "Cách trả lời khiêm nhường khi ai đó hỏi thăm sức khỏe hoặc công việc." },
      { jp: "かんぱい！", vi: "Cạn ly / Dzô!", note: "Hô vang khi nâng cốc trong bữa tiệc." },
      { jp: "じつは ～", vi: "Thực ra thì ~", note: "Mở đầu khi muốn tiết lộ một sự thật bất ngờ." },
      { jp: "からだに いいです。", vi: "Tốt cho sức khỏe.", note: "Nhận xét về món ăn hoặc thói quen vận động." },
    ],
  },
  {
    num: 20,
    title_vi: "Bài 20: Thể thông thường & Giao tiếp thân mật",
    theme: { accent: "#0D9488", accent2: "#14B8A6", bg: "#F0FDFA", soft: "#CCFBF1" },
    groups: [
      { name: "Động từ sửa chữa & Tra cứu", icon: "🔧", desc: "Cần (visa), tra cứu, sửa chữa, bảo dưỡng, gọi điện", count: 5 },
      { name: "Xưng hô thân mật & Đồng ý", icon: "🤝", desc: "Tớ (nam), cậu, ~kun, ừ, không, nhân viên văn phòng", count: 6 },
      { name: "Đời sống & Văn hóa", icon: "👘", desc: "Từ ngữ, vật giá, kimono, visa, bắt đầu, kết thúc", count: 6 },
      { name: "Chỉ phương hướng thân mật", icon: "👈", desc: "Bên này, bên đó, bên kia / bên nào", count: 3 },
    ],
    expressions: [
      { jp: "うん / ううん。", vi: "Ừ / Không.", note: "Cách nói thân mật của はい và いいえ giữa bạn bè." },
      { jp: "よかったら ～", vi: "Nếu cậu không phiền / Nếu được thì ~", note: "Mở lời mời thân thiện với bạn bè." },
      { jp: "どうするの？", vi: "Cậu định làm gì thế?", note: "Hỏi dự định theo phong cách thân mật." },
      { jp: "みんなで いこう！", vi: "Mọi người cùng đi thôi!", note: "Cách rủ rê tự nhiên trong nhóm bạn thân." },
    ],
  },
  {
    num: 21,
    title_vi: "Bài 21: Ý kiến, Suy nghĩ & Tin tức",
    theme: { accent: "#2563EB", accent2: "#3B82F6", bg: "#EFF6FF", soft: "#DBEAFE" },
    groups: [
      { name: "Động từ suy nghĩ & Thi đấu", icon: "💭", desc: "Nghĩ, nói, đủ, thắng, thua, diễn ra (lễ hội)", count: 6 },
      { name: "Tính từ đánh giá", icon: "💡", desc: "Hữu ích, lãng phí, bất tiện, giống nhau, tuyệt vời", count: 5 },
      { name: "Xã hội & Truyền thông", icon: "📰", desc: "Thủ tướng, tổng thống, chính trị, tin tức, phát biểu, trận đấu", count: 6 },
      { name: "Công việc & Trao đổi ý kiến", icon: "🗣️", desc: "Làm thêm, ý kiến, câu chuyện, hài hước, thiết kế, giao thông", count: 6 },
      { name: "Phó từ phán đoán", icon: "🎯", desc: "Giờ cao điểm, gần đây, có lẽ, chắc chắn, thật sự, đến thế", count: 6 },
      { name: "Chủ đề & Phản hồi", icon: "☕", desc: "Về ~, đành chịu vậy thôi / lâu rồi không gặp", count: 2 },
    ],
    expressions: [
      { jp: "わたしも そう おもいます。", vi: "Tôi cũng nghĩ như vậy.", note: "Bày tỏ sự đồng tình với ý kiến của người khác." },
      { jp: "しかたが ありません。", vi: "Đành chịu thôi / Không còn cách nào khác.", note: "Câu nói quen thuộc của người Nhật khi chấp nhận hoàn cảnh." },
      { jp: "しばらくですね。", vi: "Lâu rồi không gặp nhỉ!", note: "Lời chào khi gặp lại người quen sau một thời gian dài." },
      { jp: "～でも のみませんか。", vi: "Cùng uống chút gì đó như ~ nhé?", note: "Dùng でも để đưa ra gợi ý nhẹ nhàng, thoải mái." },
    ],
  },
  {
    num: 22,
    title_vi: "Bài 22: Mệnh đề bổ nghĩa, Trang phục & Nhà ở",
    theme: { accent: "#D97706", accent2: "#F59E0B", bg: "#FFFBEB", soft: "#FEF3C7" },
    groups: [
      { name: "Động từ mặc, đi, đội, đeo", icon: "👔", desc: "Mặc áo, đi giày/mặc quần, đội mũ, đeo kính, được sinh ra, áo khoác", count: 6 },
      { name: "Trang phục thường ngày", icon: "🧥", desc: "Bộ vest, áo len, mũ, kính mắt, thường hay", count: 5 },
      { name: "Thuê nhà & Không gian sống", icon: "🏡", desc: "Chúc mừng, phía này, tiền thuê nhà, bếp ăn, phòng kiểu Nhật, tủ tường", count: 6 },
      { name: "Nội thất & Phụ kiện", icon: "🛏️", desc: "Chăn đệm futon, căn hộ, tất/vớ, cà vạt, áo sơ mi, phòng ở", count: 6 },
    ],
    expressions: [
      { jp: "おめでとうございます。", vi: "Xin chúc mừng!", note: "Dùng trong các dịp vui như kết hôn, tốt nghiệp, sinh nhật, năm mới." },
      { jp: "こちらへ どうぞ。", vi: "Xin mời đi lối này.", note: "Nhân viên bất động sản hoặc tiếp tân hướng dẫn khách xem nhà." },
      { jp: "うーん、ちょっと…", vi: "Ừm, có hơi...", note: "Cách ngập ngừng suy nghĩ trước khi đưa ra nhận xét." },
      { jp: "よく きます。", vi: "Tôi hay mặc lắm.", note: "Diễn tả tần suất thường xuyên." },
    ],
    extraWords: [
      {
        jp: "くつした",
        kanji: "靴下",
        vi: "Tất, vớ",
        pos: "n",
        ex_jp: "<ruby>白<rt>しろ</rt></ruby>い<ruby>靴下<rt>くつした</rt></ruby>を<ruby>履<rt>は</rt></ruby>きます。",
        ex_vi: "Tôi đi đôi tất màu trắng.",
      },
      {
        jp: "ネクタイ",
        kanji: "",
        vi: "Cà vạt",
        pos: "n",
        ex_jp: "<ruby>赤<rt>あか</rt></ruby>いネクタイを<ruby>締<rt>し</rt></ruby>めます。",
        ex_vi: "Thắt chiếc cà vạt màu đỏ.",
      },
      {
        jp: "ワイシャツ",
        kanji: "",
        vi: "Áo sơ mi công sở",
        pos: "n",
        ex_jp: "きれいなワイシャツを<ruby>着<rt>き</rt></ruby>ています。",
        ex_vi: "Đang mặc một chiếc áo sơ mi gọn gàng.",
      },
    ],
  },
  {
    num: 23,
    title_vi: "Bài 23: Khi nào (とき), Thao tác máy & Chỉ đường",
    theme: { accent: "#16A34A", accent2: "#22C55E", bg: "#F0FDF4", soft: "#DCFCE7" },
    groups: [
      { name: "Động từ thao tác thiết bị", icon: "🎛️", desc: "Hỏi (thầy cô), xoay vặn, kéo, đổi tiền, chạm vào, ra (tiền thừa)", count: 6 },
      { name: "Di chuyển & Chú ý an toàn", icon: "🚦", desc: "Chạy/hoạt động, đi bộ, qua cầu, chú ý xe cộ, chuyển nhà, tiệm điện", count: 6 },
      { name: "Máy móc & Sự cố", icon: "⚙️", desc: "Tiệm ~, kích cỡ, âm thanh, máy móc, nút vặn, hỏng hóc", count: 6 },
      { name: "Đường phố & Giao thông", icon: "🛣️", desc: "Con đường, ngã tư, đèn tín hiệu, góc phố, cây cầu, bãi đỗ xe", count: 6 },
      { name: "Số thứ tự & Đời sống", icon: "🏢", desc: "Thứ ~ (～め), Tết Nguyên Đán / tòa nhà", count: 2 },
    ],
    expressions: [
      { jp: "ごちそうさまでした。", vi: "Cảm ơn vì bữa ăn rất ngon!", note: "Nói sau khi ăn xong để cảm ơn người nấu hoặc chủ quán." },
      { jp: "みぎへ まがると、あります。", vi: "Rẽ sang phải là sẽ thấy ngay.", note: "Mẫu câu ～と chỉ kết quả tất yếu khi chỉ đường." },
      { jp: "くるまに きを つけてください。", vi: "Hãy cẩn thận xe cộ nhé!", note: "Lời nhắc nhở an toàn khi đi bộ sang đường." },
      { jp: "こしょうしています。", vi: "Đang bị hỏng rồi.", note: "Thông báo máy móc, thiết bị đang gặp trục trặc." },
    ],
  },
  {
    num: 24,
    title_vi: "Bài 24: Cho nhận hành động & Giúp đỡ nhau",
    theme: { accent: "#E11D48", accent2: "#EC4899", bg: "#FFF1F2", soft: "#FCE7F3" },
    groups: [
      { name: "Động từ cho nhận & Dẫn đi", icon: "🤝", desc: "Cho (tôi), dẫn đi, dẫn đến, tiễn người, giới thiệu", count: 5 },
      { name: "Động từ hướng dẫn & Tiếp đón", icon: "🗺️", desc: "Hướng dẫn tham quan, giải thích, pha cà phê/trà, tặng/nhận", count: 4 },
      { name: "Người thân & Chuẩn bị", icon: "👵", desc: "Ông, bà, chuẩn bị, ý nghĩa, bánh kẹo, cơm hộp", count: 6 },
      { name: "Trạng từ & Tự lập", icon: "💪", desc: "Tất cả, tự mình, ngoài ra, chuyển nhà, giúp đỡ", count: 5 },
    ],
    expressions: [
      { jp: "～て あげます / くれます / もらいます", vi: "Làm giúp / Ai làm cho mình / Được ai làm cho", note: "Bộ 3 cấu trúc trọng tâm của Bài 24 diễn đạt sự giúp đỡ." },
      { jp: "じぶんで しました。", vi: "Tôi tự mình làm đấy.", note: "Nhấn mạnh tự thực hiện không cần nhờ ai." },
      { jp: "おちゃを いれましょうか。", vi: "Để tôi pha trà cho bạn nhé?", note: "Lời đề nghị tiếp đón ân cần." },
      { jp: "あんないして くれました。", vi: "Đã dẫn tôi đi tham quan.", note: "Thể hiện lòng biết ơn khi được người khác giúp đỡ." },
    ],
    extraWords: [
      {
        jp: "あげます",
        kanji: "",
        vi: "Tặng, cho (ai đó)",
        pos: "v",
        ex_jp: "<ruby>友達<rt>ともだち</rt></ruby>にプレゼントをあげました。",
        ex_vi: "Tôi đã tặng quà cho bạn.",
      },
      {
        jp: "もらいます",
        kanji: "",
        vi: "Nhận được (từ ai đó)",
        pos: "v",
        ex_jp: "<ruby>先生<rt>せんせい</rt></ruby>に<ruby>本<rt>ほん</rt></ruby>をもらいました。",
        ex_vi: "Tôi đã nhận được sách từ thầy giáo.",
      },
      {
        jp: "ひっこし",
        kanji: "引っ越し",
        vi: "Việc chuyển nhà",
        pos: "n",
        ex_jp: "<ruby>友達<rt>ともだち</rt></ruby>が<ruby>引っ越し<rt>ひっこし</rt></ruby>を<ruby>手伝<rt>てつだ</rt></ruby>ってくれました。",
        ex_vi: "Bạn tôi đã giúp tôi chuyển nhà.",
      },
    ],
  },
  {
    num: 25,
    title_vi: "Bài 25: Điều kiện (たら・ても) & Mục tiêu tương lai",
    theme: { accent: "#7C3AED", accent2: "#EC4899", bg: "#F5F3FF", soft: "#EDE9FE" },
    groups: [
      { name: "Động từ mục tiêu & Hành trình", icon: "🎯", desc: "Suy nghĩ, đến nơi, du học, thêm tuổi, chuyển công tác, cố gắng", count: 6 },
      { name: "Địa điểm, Công việc & Cơ hội", icon: "🌟", desc: "Nông thôn, đại sứ quán, nhóm, cơ hội, phía sau/trăm triệu, việc ~", count: 6 },
    ],
    expressions: [
      { jp: "もし ～たら", vi: "Nếu như ~ thì...", note: "Đặt もし ở đầu câu để nhấn mạnh giả định điều kiện." },
      { jp: "いくら ～ても", vi: "Cho dù ~ bao nhiêu đi nữa cũng...", note: "Diễn tả điều kiện nghịch chuyển mạnh mẽ." },
      { jp: "いろいろ おせわに なりました。", vi: "Tôi đã nhận được rất nhiều sự giúp đỡ từ anh/chị.", note: "Lời cảm ơn sâu sắc khi chia tay, tốt nghiệp hoặc chuyển công tác." },
      { jp: "どうぞ おげんきで。", vi: "Chúc anh/chị luôn mạnh khỏe nhé!", note: "Lời chúc tạm biệt ấm áp dành cho người sắp đi xa." },
    ],
  },
];

// Classify part-of-speech cleanly for slide badges
function detectPos(jp: string, vi: string): "v" | "n" | "adj" | "adv" {
  const clean = jp.replace(/[「」\[\]（）()～〜。？?]/g, "").trim();
  if (
    clean.endsWith("ます") ||
    clean.endsWith("います") ||
    clean.endsWith("きます") ||
    clean.endsWith("します") ||
    clean.endsWith("あります")
  ) {
    return "v";
  }
  if (jp.includes("「な」") || jp.includes("[な]") || clean.endsWith("な")) {
    return "adj";
  }
  if (
    clean.endsWith("い") &&
    !["はい", "さい", "かい", "まい", "だい", "たい", "がい", "けい", "せい", "てい", "めい", "れい", "あい", "おい", "うい", "えい"].some((s) =>
      clean.endsWith(s)
    ) &&
    !/^(とけい|やさい|けいたい|おてあらい|せんせい|がくせい|ちいさい|おおきい)?$/.test(clean)
  ) {
    if (
      /cao|thấp|đắt|rẻ|nóng|lạnh|ấm|mát|ngọt|cay|nặng|nhẹ|mới|cũ|tốt|xấu|vui|buồn|rộng|hẹp|dài|ngắn|sáng|tối|nhanh|chậm|gần|xa|nhiều|ít|ngon|bận|trẻ|mạnh|yếu|muốn|tuyệt|thú vị|nguy hiểm|khó|dễ/i.test(
        vi
      )
    ) {
      return "adj";
    }
  }
  if (
    clean.endsWith("おおきい") ||
    clean.endsWith("ちいさい") ||
    clean.endsWith("ほしい") ||
    clean.endsWith("いい")
  ) {
    return "adj";
  }
  if (
    /^(もう|まだ|とても|あまり|ぜんぜん|よく|だいたい|たくさん|すこし|はやく|ゆっくり|すぐ|また|あとで|もっと|ぜひ|なかなか|だんだん|もうすぐ|じつは|たぶん|きっと|ほんとうに|そんなに|ぜんぶ|じぶんで|ほかに|もし|いくら|とくに|いっしょに|いつも|ときどき|それから|そして|しかし|でも)/.test(
      clean
    )
  ) {
    return "adv";
  }
  return "n";
}

function posIcon(pos: "v" | "n" | "adj" | "adv"): string {
  switch (pos) {
    case "v":
      return "⚡";
    case "adj":
      return "✨";
    case "adv":
      return "🧭";
    default:
      return "📌";
  }
}

// Check if an entry in RAW_N5_VOCAB is a conversational sentence/greeting rather than a core vocab card
function isExpressionEntry(jp: string): boolean {
  const trimmed = jp.trim();
  if (trimmed.endsWith("。") || trimmed.endsWith("？") || trimmed.endsWith("?")) return true;
  return /^(はい|いいえ|しつれいですが|はじめまして|どうぞよろしく|こちらは|～からきました|ああ、そうですか|あのう|えっ|どうぞ|どうも|これからおせわ|こちらこそ|いらっしゃい|ただいま|おかえり|おやすみ|ごちそうさま|おだいじに|おかげさまで|かんぱい|おめでとう|しかたがありません|しばらくですね|どうぞおげんきで|「いろいろ」おせわ)/.test(
    trimmed
  );
}

// Wrap matched kanji word in example sentence with <ruby> furigana
function attachRuby(sentence: string, kanji: string, reading: string): string {
  if (!sentence) return "";
  const cleanKanji = kanji.replace(/[「」\[\]（）()～〜・／\/。？?]/g, "").trim();
  const cleanReading = reading.replace(/[「」\[\]（）()～〜・／\/。？?]/g, "").trim();
  const hasKanji = /[\u4e00-\u9faf]/.test(cleanKanji);
  if (hasKanji && cleanKanji !== cleanReading && sentence.includes(cleanKanji)) {
    return sentence.replace(cleanKanji, `<ruby>${cleanKanji}<rt>${cleanReading}</rt></ruby>`);
  }
  return sentence;
}

// Build deterministic 6-question quiz per lesson from its words
function buildLessonQuiz(words: N5VocabSlideWord[], lessonNum: number): N5VocabSlideQuizItem[] {
  const usable = words.filter((w) => w.jp && w.vi && w.vi.length < 48);
  if (usable.length < 4) return [];

  const quizCount = Math.min(6, usable.length);
  const step = Math.max(1, Math.floor(usable.length / quizCount));
  const picked: N5VocabSlideWord[] = [];
  for (let i = 0; i < usable.length && picked.length < quizCount; i += step) {
    picked.push(usable[i]);
  }

  return picked.map((target, qIdx) => {
    const askJapanese = qIdx % 2 === 1;
    const pool = usable.filter((w) => w.jp !== target.jp && w.vi !== target.vi);
    const distractors: N5VocabSlideWord[] = [];
    for (let k = 0; k < pool.length && distractors.length < 3; k++) {
      const idx = (qIdx * 5 + lessonNum * 3 + k * 7) % pool.length;
      const cand = pool[idx];
      if (!distractors.some((d) => d.jp === cand.jp || d.vi === cand.vi)) {
        distractors.push(cand);
      }
    }
    while (distractors.length < 3 && pool.length >= 3) {
      const next = pool.find((c) => !distractors.includes(c));
      if (!next) break;
      distractors.push(next);
    }

    const ansSlot = (lessonNum + qIdx) % 4;
    const rawItems = distractors.slice(0, 3);
    rawItems.splice(ansSlot, 0, target);

    if (askJapanese) {
      return {
        q: `Từ tiếng Nhật nào có nghĩa là 「${target.vi}」?`,
        opts: rawItems.map((w) => (w.kanji && w.kanji !== w.jp ? `${w.jp} (${w.kanji})` : w.jp)),
        ans: ansSlot,
      };
    }

    const label = target.kanji && target.kanji !== target.jp ? `${target.jp} (${target.kanji})` : target.jp;
    return {
      q: `「${label}」 có nghĩa là gì?`,
      opts: rawItems.map((w) => w.vi),
      ans: ansSlot,
    };
  });
}

// Build all 25 lessons combining RAW_N5_VOCAB, N5_VOCAB_PHRASES, and the 777 slide images
export const N5_VOCAB_SLIDE_LESSONS: N5VocabSlideLesson[] = LESSON_CONFIGS.map((cfg) => {
  const indexedEntries = RAW_N5_VOCAB.map((row, idx) => ({
    id: idx + 1,
    jp: row[0],
    kanji: row[1] === row[0] ? "" : row[1],
    vi: row[2],
    lesson: row[4],
  })).filter((entry) => entry.lesson === cfg.num);

  const totalNeeded = cfg.groups.reduce((sum, g) => sum + g.count, 0);

  // Prefer core vocabulary entries first, then append remaining entries if needed to match all image slots
  const coreEntries = indexedEntries.filter((e) => !isExpressionEntry(e.jp));
  const exprEntries = indexedEntries.filter((e) => isExpressionEntry(e.jp));
  const orderedEntries = [...coreEntries, ...exprEntries];

  type BuiltCard = Omit<N5VocabSlideWord, "img">;
  const cardPool: BuiltCard[] = orderedEntries.map((entry) => {
    const pos = detectPos(entry.jp, entry.vi);
    const phrases = N5_VOCAB_PHRASES[entry.id];
    const phrase = phrases?.[1] || phrases?.[0];
    const exJpRaw = phrase?.ja || `${entry.kanji || entry.jp}です。`;
    const exVi = phrase?.vi || entry.vi;
    return {
      jp: entry.jp,
      kanji: entry.kanji,
      pos,
      vi: entry.vi,
      icon: posIcon(pos),
      ex_jp: attachRuby(exJpRaw, entry.kanji || entry.jp, entry.jp),
      ex_vi: exVi,
    };
  });

  if (cfg.extraWords) {
    for (const extra of cfg.extraWords) {
      if (cardPool.length >= totalNeeded) break;
      cardPool.push({
        jp: extra.jp,
        kanji: extra.kanji,
        pos: extra.pos,
        vi: extra.vi,
        icon: posIcon(extra.pos),
        ex_jp: extra.ex_jp,
        ex_vi: extra.ex_vi,
      });
    }
  }

  const spriteCols = 8;
  const spriteRows = Math.max(1, Math.ceil(totalNeeded / spriteCols));
  let cursor = 0;
  const groups: N5VocabSlideGroup[] = cfg.groups.map((gSpec) => {
    const words: N5VocabSlideWord[] = [];
    for (let wIdx = 0; wIdx < gSpec.count; wIdx++) {
      const card = cardPool[cursor] || cardPool[cardPool.length - 1];
      const spriteIdx = cursor;
      cursor++;
      words.push({
        ...card,
        img: `${import.meta.env.BASE_URL}assets/n5-vocab-slides/lesson_${cfg.num}.webp#sprite=${spriteCols},${spriteRows},${spriteIdx}`,
      });
    }
    return {
      name: gSpec.name,
      icon: gSpec.icon,
      desc: gSpec.desc,
      words,
    };
  });

  const allWords = groups.flatMap((g) => g.words);

  return {
    num: cfg.num,
    title_jp: `第${cfg.num}課・ことば`,
    title_vi: cfg.title_vi,
    theme: cfg.theme,
    groups,
    expressions: cfg.expressions,
    quiz: buildLessonQuiz(allWords, cfg.num),
  };
});
