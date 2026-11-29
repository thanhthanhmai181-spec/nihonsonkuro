export type JLPTLevel = "N5" | "N4" | "N3" | "N2" | "N1";
export type AffixType = "prefix" | "suffix";

export interface AffixWordExample {
  kanji: string;
  reading: string;
  meaning: string;
}

export interface AffixItem {
  id: string;
  affix: string;
  reading: string;
  hanViet: string;
  level: JLPTLevel;
  type: AffixType;
  meaning: string;
  formationRule: string;
  explanation: string;
  tip?: string;
  examples: AffixWordExample[];
  sentenceJa: string;
  sentenceReading: string;
  sentenceVi: string;
}

export interface AffixComparisonGroup {
  id: string;
  title: string;
  level: string;
  summary: string;
  items: {
    affix: string;
    nuance: string;
    rule: string;
    example: string;
  }[];
}

export interface AffixQuizQuestion {
  id: number;
  level: JLPTLevel;
  question: string;
  sentenceVi: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const AFFIXES_DATA: AffixItem[] = [
  // ==================== N5 ====================
  {
    id: "n5-prefix-o",
    affix: "お〜",
    reading: "お〜",
    hanViet: "NGỰ",
    level: "N5",
    type: "prefix",
    meaning: "Tiền tố lịch sự / kính ngữ (dùng cho từ thuần Nhật - Wago)",
    formationRule: "お + Danh từ / Tính từ (thuần Nhật)",
    explanation: "Thêm vào trước danh từ hoặc tính từ thuần Nhật để thể hiện sự lịch sự, trang nhã hoặc tôn kính đối với người nghe.",
    tip: "Từ thuần Nhật (訓読み) thường đi với お〜. Ngoại lệ quen thuộc: お電話、お食事、お勉強、お仕事.",
    examples: [
      { kanji: "お茶", reading: "おちゃ", meaning: "Trà" },
      { kanji: "お金", reading: "おかね", meaning: "Tiền bạc" },
      { kanji: "お水", reading: "おみず", meaning: "Nước" },
      { kanji: "お祭り", reading: "おまつり", meaning: "Lễ hội" }
    ],
    sentenceJa: "温かいお茶はいかがですか。",
    sentenceReading: "あたたかいおちゃはいかがですか。",
    sentenceVi: "Mời bạn dùng một tách trà ấm nhé?"
  },
  {
    id: "n5-prefix-go",
    affix: "ご〜",
    reading: "ご〜",
    hanViet: "NGỰ",
    level: "N5",
    type: "prefix",
    meaning: "Tiền tố lịch sự / kính ngữ (dùng cho từ Hán Nhật - Kango)",
    formationRule: "ご + Danh từ âm On (Hán Nhật 2 chữ Hán)",
    explanation: "Thêm vào trước các danh từ có nguồn gốc chữ Hán (đọc theo âm On) để bày tỏ sự tôn trọng hoặc lịch sự.",
    tip: "Từ ghép 2 chữ Hán đọc âm On (家族、主人、注文、案内、説明...) hầu hết đi với ご〜.",
    examples: [
      { kanji: "ご家族", reading: "ごかぞく", meaning: "Gia đình (của bạn)" },
      { kanji: "ご主人", reading: "ごしゅじん", meaning: "Chồng (của người khác)" },
      { kanji: "ご注文", reading: "ごちゅうもん", meaning: "Việc gọi món / đơn đặt hàng" },
      { kanji: "ご住所", reading: "ごじゅうしょ", meaning: "Địa chỉ (của quý khách)" }
    ],
    sentenceJa: "ご家族は皆様お元気ですか。",
    sentenceReading: "ごかぞくはみなさまおげんきですか。",
    sentenceVi: "Gia đình bạn mọi người đều khỏe chứ?"
  },
  {
    id: "n5-prefix-mai",
    affix: "毎〜",
    reading: "まい〜",
    hanViet: "MỖI",
    level: "N5",
    type: "prefix",
    meaning: "Mỗi / Hàng (chỉ tần suất lặp lại đều đặn)",
    formationRule: "毎 + Danh từ chỉ thời gian",
    explanation: "Đứng trước các danh từ chỉ thời gian để diễn tả hành động diễn ra đều đặn mỗi ngày, mỗi sáng, mỗi tuần, mỗi năm.",
    examples: [
      { kanji: "毎日", reading: "まいにち", meaning: "Mỗi ngày" },
      { kanji: "毎朝", reading: "まいあさ", meaning: "Mỗi sáng" },
      { kanji: "毎晩", reading: "まいばん", meaning: "Mỗi tối" },
      { kanji: "毎週", reading: "まいしゅう", meaning: "Mỗi tuần" }
    ],
    sentenceJa: "毎朝六時に起きてジョギングします。",
    sentenceReading: "まいあさろくじにおきてジョギングします。",
    sentenceVi: "Mỗi sáng tôi thức dậy lúc 6 giờ và chạy bộ."
  },
  {
    id: "n5-prefix-rai",
    affix: "来〜",
    reading: "らい〜",
    hanViet: "LAI",
    level: "N5",
    type: "prefix",
    meaning: "Tới / Sau (tuần sau, tháng sau, năm sau)",
    formationRule: "来 + 週 / 月 / 年 / 学期",
    explanation: "Ghép trước danh từ thời gian để chỉ mốc thời gian kế tiếp ngay sau hiện tại.",
    tip: "Lưu ý không dùng 来日 để nói 'ngày mai' (ngày mai là 明日 - あした; còn 来日 - らいにち nghĩa là 'đến Nhật Bản').",
    examples: [
      { kanji: "来週", reading: "らいしゅう", meaning: "Tuần sau" },
      { kanji: "来月", reading: "らいげつ", meaning: "Tháng sau" },
      { kanji: "来年", reading: "らいねん", meaning: "Năm sau" },
      { kanji: "来学期", reading: "らいがっき", meaning: "Học kỳ tới" }
    ],
    sentenceJa: "来月、日本へ留学します。",
    sentenceReading: "らいげつ、にほんへりゅうがくします。",
    sentenceVi: "Tháng sau tôi sẽ đi du học Nhật Bản."
  },
  {
    id: "n5-prefix-sen",
    affix: "先〜",
    reading: "せん〜",
    hanViet: "TIÊN",
    level: "N5",
    type: "prefix",
    meaning: "Trước (tuần trước, tháng trước)",
    formationRule: "先 + 週 / 月 / 日",
    explanation: "Ghép trước đơn vị thời gian chỉ mốc vừa mới qua.",
    tip: "Chú ý: 'Năm ngoái' dùng 去年 (きょねん) chứ không nói 先年 trong hội thoại thông thường.",
    examples: [
      { kanji: "先週", reading: "せんしゅう", meaning: "Tuần trước" },
      { kanji: "先月", reading: "せんげつ", meaning: "Tháng trước" },
      { kanji: "先日", reading: "せんじつ", meaning: "Hôm trước / Mấy hôm trước" }
    ],
    sentenceJa: "先週の日曜日に京都へ行きました。",
    sentenceReading: "せんしゅうのにちようびにきょうとへいきました。",
    sentenceVi: "Chủ nhật tuần trước tôi đã đi Kyoto."
  },
  {
    id: "n5-suffix-san",
    affix: "〜さん",
    reading: "〜さん",
    hanViet: "",
    level: "N5",
    type: "suffix",
    meaning: "Anh / Chị / Ông / Bà (cách gọi lịch sự phổ biến nhất)",
    formationRule: "Tên người / Nghề nghiệp / Cửa hàng + さん",
    explanation: "Gắn sau họ hoặc tên người khác để thể hiện sự lịch sự. Ngoài ra còn gắn sau tên cửa hàng để chỉ chủ tiệm hoặc bản thân cửa tiệm đó.",
    tip: "Tuyệt đối KHÔNG gắn 〜さん vào sau tên của chính mình!",
    examples: [
      { kanji: "田中さん", reading: "たなかさん", meaning: "Anh/chị Tanaka" },
      { kanji: "本屋さん", reading: "ほんやさん", meaning: "Hiệu sách / Chủ hiệu sách" },
      { kanji: "花屋さん", reading: "はなやさん", meaning: "Tiệm hoa / Người bán hoa" },
      { kanji: "お医者さん", reading: "おいしゃさん", meaning: "Bác sĩ (cách gọi thân thiện)" }
    ],
    sentenceJa: "こちらはミラーさんです。",
    sentenceReading: "こちらはミラーさんです。",
    sentenceVi: "Đây là anh Miller."
  },
  {
    id: "n5-suffix-jin",
    affix: "〜人",
    reading: "〜じん",
    hanViet: "NHÂN",
    level: "N5",
    type: "suffix",
    meaning: "Người (thuộc quốc gia, vùng miền hoặc kiểu người)",
    formationRule: "Tên quốc gia / Danh từ + 人 (じん)",
    explanation: "Gắn sau tên đất nước để chỉ quốc tịch, hoặc gắn sau danh từ chỉ đặc điểm cá nhân.",
    tip: "Phân biệt: 〜じん chỉ quốc tịch/loại người (日本人), còn 〜にん dùng để đếm số người (三人 - 3 người).",
    examples: [
      { kanji: "日本人", reading: "にほんじん", meaning: "Người Nhật Bản" },
      { kanji: "ベトナム人", reading: "べとなむじん", meaning: "Người Việt Nam" },
      { kanji: "外国人", reading: "がいこくじん", meaning: "Người nước ngoài" },
      { kanji: "有名人", reading: "ゆうめいじん", meaning: "Người nổi tiếng" }
    ],
    sentenceJa: "あの人はベトナム人の留学生です。",
    sentenceReading: "あのひとはべとなむじんのりゅうがくせいです。",
    sentenceVi: "Người đó là du học sinh người Việt Nam."
  },
  {
    id: "n5-suffix-go",
    affix: "〜語",
    reading: "〜ご",
    hanViet: "NGỮ",
    level: "N5",
    type: "suffix",
    meaning: "Tiếng / Ngôn ngữ / Từ ngữ",
    formationRule: "Tên quốc gia / Lĩnh vực + 語",
    explanation: "Gắn sau tên quốc gia để chỉ ngôn ngữ của nước đó, hoặc chỉ một nhóm từ vựng đặc thù.",
    examples: [
      { kanji: "日本語", reading: "にほんご", meaning: "Tiếng Nhật" },
      { kanji: "英語", reading: "えいご", meaning: "Tiếng Anh" },
      { kanji: "外国語", reading: "がいこくご", meaning: "Ngoại ngữ" },
      { kanji: "敬語", reading: "けいご", meaning: "Kính ngữ" }
    ],
    sentenceJa: "毎日日本語を勉強しています。",
    sentenceReading: "まいにちにほんごをべんきょうしています。",
    sentenceVi: "Mỗi ngày tôi đều đang học tiếng Nhật."
  },
  {
    id: "n5-suffix-ya",
    affix: "〜屋",
    reading: "〜や",
    hanViet: "ỐC",
    level: "N5",
    type: "suffix",
    meaning: "Cửa hàng / Tiệm buôn bán",
    formationRule: "Tên mặt hàng + 屋",
    explanation: "Gắn sau danh từ chỉ mặt hàng để tạo thành tên cửa tiệm chuyên bán mặt hàng đó.",
    examples: [
      { kanji: "本屋", reading: "ほんや", meaning: "Hiệu sách" },
      { kanji: "パン屋", reading: "ぱんや", meaning: "Tiệm bánh mì" },
      { kanji: "電気屋", reading: "でんきや", meaning: "Cửa hàng đồ điện" },
      { kanji: "寿司屋", reading: "すしや", meaning: "Quán sushi" }
    ],
    sentenceJa: "駅前の本屋で辞書を買いました。",
    sentenceReading: "えきまえのほんやでじしょをかいました。",
    sentenceVi: "Tôi đã mua cuốn từ điển ở hiệu sách trước ga."
  },
  {
    id: "n5-suffix-kata",
    affix: "〜方",
    reading: "〜かた",
    hanViet: "PHƯƠNG",
    level: "N5",
    type: "suffix",
    meaning: "Cách làm / Phương pháp thực hiện",
    formationRule: "Động từ thể ます (bỏ ます) + 方",
    explanation: "Biến động từ thành danh từ mang nghĩa 'cách thực hiện hành động đó'. Cực kỳ thông dụng trong giao tiếp hàng ngày.",
    examples: [
      { kanji: "読み方", reading: "よみかた", meaning: "Cách đọc" },
      { kanji: "使い方", reading: "つかいかた", meaning: "Cách sử dụng" },
      { kanji: "作り方", reading: "つくりかた", meaning: "Cách làm / Cách chế biến" },
      { kanji: "書き方", reading: "かきかた", meaning: "Cách viết" }
    ],
    sentenceJa: "この漢字の読み方を教えてください。",
    sentenceReading: "このかんじのよみかたをおしえてください。",
    sentenceVi: "Xin hãy chỉ cho tôi cách đọc chữ Hán này."
  },
  {
    id: "n5-suffix-me",
    affix: "〜目",
    reading: "〜め",
    hanViet: "MỤC",
    level: "N5",
    type: "suffix",
    meaning: "Thứ... (biến số đếm lượng thành số thứ tự)",
    formationRule: "Số đếm + Lượng từ + 目",
    explanation: "Gắn sau cụm từ chỉ số lượng để chuyển sang chỉ vị trí thứ tự (thứ nhất, thứ hai, ngày thứ ba...).",
    examples: [
      { kanji: "二つ目", reading: "ふたつめ", meaning: "Cái thứ hai" },
      { kanji: "三日目", reading: "みっかめ", meaning: "Ngày thứ ba" },
      { kanji: "二段目", reading: "にだんめ", meaning: "Ngăn kệ thứ hai" },
      { kanji: "一人目", reading: "ひとりめ", meaning: "Người đầu tiên" }
    ],
    sentenceJa: "二つ目の角を右へ曲がってください。",
    sentenceReading: "ふたつめのかどをみぎへまがってください。",
    sentenceVi: "Xin hãy rẽ phải ở góc phố thứ hai."
  },
  {
    id: "n5-suffix-goro",
    affix: "〜頃",
    reading: "〜ごろ",
    hanViet: "KHOẢNH",
    level: "N5",
    type: "suffix",
    meaning: "Khoảng (dùng cho mốc thời gian)",
    formationRule: "Mốc thời gian + 頃",
    explanation: "Chỉ một thời điểm ước chừng (vào khoảng mấy giờ, tháng mấy, thời kỳ nào).",
    tip: "Phân biệt: 〜頃 (ごろ) đi với MỐC thời gian (7時頃 - khoảng 7 giờ), còn 〜ぐらい đi với KHOẢNG/LƯỢNG thời gian (3時間ぐらい - khoảng 3 tiếng).",
    examples: [
      { kanji: "七時頃", reading: "しちじごろ", meaning: "Khoảng 7 giờ" },
      { kanji: "来週頃", reading: "らいしゅうごろ", meaning: "Khoảng tuần sau" },
      { kanji: "子供の頃", reading: "こどものころ", meaning: "Hồi còn nhỏ" }
    ],
    sentenceJa: "毎日十一時頃に寝ます。",
    sentenceReading: "まいにちじゅういちじごろにねます。",
    sentenceVi: "Mỗi ngày tôi đi ngủ vào khoảng 11 giờ."
  },

  // ==================== N4 ====================
  {
    id: "n4-prefix-fu",
    affix: "不〜",
    reading: "ふ〜 / ぶ〜",
    hanViet: "BẤT",
    level: "N4",
    type: "prefix",
    meaning: "Không / Bất / Thiếu / Chưa tốt",
    formationRule: "不 + Danh từ / Tính từ な (Hán Nhật)",
    explanation: "Phủ định từ đứng sau, mang sắc thái 'không đạt trạng thái tốt', 'thiếu hụt' hoặc 'trái ngược với trạng thái tích cực'.",
    examples: [
      { kanji: "不便", reading: "ふべん", meaning: "Bất tiện" },
      { kanji: "不安", reading: "ふあん", meaning: "Bất an, lo lắng" },
      { kanji: "不十分", reading: "ふじゅうぶん", meaning: "Chưa đầy đủ" },
      { kanji: "不真面目", reading: "ふまじめ", meaning: "Không nghiêm túc" }
    ],
    sentenceJa: "ここは駅から遠くて不便です。",
    sentenceReading: "ここはえきからとおくてふべんです。",
    sentenceVi: "Chỗ này xa nhà ga nên rất bất tiện."
  },
  {
    id: "n4-prefix-mu",
    affix: "無〜",
    reading: "む〜 / ぶ〜",
    hanViet: "VÔ",
    level: "N4",
    type: "prefix",
    meaning: "Không có / Vô (trống không, hoàn toàn không tốn/không có)",
    formationRule: "無 + Danh từ Hán Nhật",
    explanation: "Diễn tả sự 'không tồn tại' của sự vật/tính chất đứng sau (giống như 〜がない).",
    examples: [
      { kanji: "無料", reading: "むりょう", meaning: "Miễn phí (không mất phí)" },
      { kanji: "無理", reading: "むり", meaning: "Quá sức, vô lý" },
      { kanji: "無駄", reading: "むだ", meaning: "Lãng phí, vô ích" },
      { kanji: "無休", reading: "むきゅう", meaning: "Không có ngày nghỉ" }
    ],
    sentenceJa: "このアプリの辞書は無料で使えます。",
    sentenceReading: "このアプリのじしょはむりょうでつかえます。",
    sentenceVi: "Từ điển của ứng dụng này có thể dùng miễn phí."
  },
  {
    id: "n4-prefix-dai",
    affix: "第〜",
    reading: "だい〜",
    hanViet: "ĐỆ",
    level: "N4",
    type: "prefix",
    meaning: "Thứ... (số thứ tự bài học, chương, lần, ưu tiên)",
    formationRule: "第 + Số đếm (+ Lượng từ)",
    explanation: "Đặt trước con số để biểu thị số thứ tự trang trọng trong bài học, kỳ thi, đại hội, hoặc mức độ ưu tiên.",
    examples: [
      { kanji: "第一", reading: "だいいち", meaning: "Thứ nhất, hàng đầu" },
      { kanji: "第五課", reading: "だいごか", meaning: "Bài thứ 5" },
      { kanji: "第三回", reading: "だいさんかい", meaning: "Lần thứ 3" },
      { kanji: "第一印象", reading: "だいいちいんしょう", meaning: "Ấn tượng đầu tiên" }
    ],
    sentenceJa: "健康を第一に考えています。",
    sentenceReading: "けんこうをだいいちにかんがえています。",
    sentenceVi: "Tôi luôn đặt sức khỏe lên hàng đầu."
  },
  {
    id: "n4-prefix-shin",
    affix: "新〜",
    reading: "しん〜",
    hanViet: "TÂN",
    level: "N4",
    type: "prefix",
    meaning: "Mới / Tân",
    formationRule: "新 + Danh từ Hán Nhật",
    explanation: "Đứng trước danh từ để chỉ sự vật, con người hoặc phiên bản mới ra đời.",
    examples: [
      { kanji: "新幹線", reading: "しんかんせん", meaning: "Tàu siêu tốc Shinkansen" },
      { kanji: "新入生", reading: "しんにゅうせい", meaning: "Tân sinh viên / Học sinh mới" },
      { kanji: "新製品", reading: "しんせいひん", meaning: "Sản phẩm mới" },
      { kanji: "新年", reading: "しんねん", meaning: "Năm mới" }
    ],
    sentenceJa: "来週、会社の新しい新製品が出ます。",
    sentenceReading: "らいしゅう、かいしゃのあたらしいしんせいひんがでます。",
    sentenceVi: "Tuần sau sản phẩm mới của công ty sẽ ra mắt."
  },
  {
    id: "n4-suffix-chuu",
    affix: "〜中",
    reading: "〜ちゅう / 〜じゅう",
    hanViet: "TRUNG",
    level: "N4",
    type: "suffix",
    meaning: "1. Đang trong lúc (〜ちゅう) | 2. Suốt cả / Khắp cả (〜じゅう)",
    formationRule: "Danh từ hành động + 中 (ちゅう) | Thời gian/Địa điểm + 中 (じゅう)",
    explanation: "Cách đọc cực kỳ quan trọng: Đọc là 「ちゅう」 khi chỉ hành động ĐANG diễn ra hoặc trong phạm vi đó; đọc là 「じゅう」 khi chỉ TOÀN BỘ thời gian hoặc không gian.",
    tip: "Mẹo nhớ vàng cho đề JLPT: 会議中・仕事中・授業中・午前中 đọc là ちゅう; 一日中・一年中・世界中・日本中 đọc là じゅう!",
    examples: [
      { kanji: "会議中", reading: "かいぎちゅう", meaning: "Đang họp" },
      { kanji: "仕事中", reading: "しごとちゅう", meaning: "Đang làm việc" },
      { kanji: "一日中", reading: "いちにちじゅう", meaning: "Suốt cả ngày" },
      { kanji: "世界中", reading: "せかいじゅう", meaning: "Khắp thế giới" }
    ],
    sentenceJa: "ただいま会議中ですので、後ほどお電話いたします。",
    sentenceReading: "ただいまかいぎちゅうですので、のちほどおでんわいたします。",
    sentenceVi: "Hiện tại đang trong cuộc họp nên lát nữa tôi sẽ gọi lại."
  },
  {
    id: "n4-suffix-sa",
    affix: "〜さ",
    reading: "〜さ",
    hanViet: "",
    level: "N4",
    type: "suffix",
    meaning: "Độ / Sự... (danh từ hóa tính từ chỉ mức độ đo lường khách quan)",
    formationRule: "Tính từ い (bỏ い) / Tính từ な (bỏ な) + さ",
    explanation: "Biến tính từ thành danh từ chỉ mức độ, kích thước, trọng lượng hoặc tính chất có thể đo đếm/so sánh được. Riêng いい -> よさ.",
    examples: [
      { kanji: "高さ", reading: "たかさ", meaning: "Độ cao" },
      { kanji: "大きさ", reading: "おおきさ", meaning: "Kích cỡ, độ lớn" },
      { kanji: "大切さ", reading: "たいせつさ", meaning: "Tầm quan trọng" },
      { kanji: "便利さ", reading: "べんりさ", meaning: "Sự tiện lợi" }
    ],
    sentenceJa: "富士山の高さは3776メートルです。",
    sentenceReading: "ふじさんのたかさはさんぜんななひゃくななじゅうろくメートルです。",
    sentenceVi: "Độ cao của núi Phú Sĩ là 3776 mét."
  },
  {
    id: "n4-suffix-yasui",
    affix: "〜やすい",
    reading: "〜やすい",
    hanViet: "DỊ",
    level: "N4",
    type: "suffix",
    meaning: "Dễ làm gì đó",
    formationRule: "Động từ thể ます (bỏ ます) + やすい",
    explanation: "Gắn sau gốc động từ thể ます để tạo thành một tính từ đuôi い mang nghĩa 'dễ thực hiện' hoặc 'dễ xảy ra'.",
    examples: [
      { kanji: "分かりやすい", reading: "わかりやすい", meaning: "Dễ hiểu" },
      { kanji: "使いやすい", reading: "つかいやすい", meaning: "Dễ sử dụng" },
      { kanji: "読みやすい", reading: "よみやすい", meaning: "Dễ đọc" },
      { kanji: "歩きやすい", reading: "あるきやすい", meaning: "Dễ đi bộ" }
    ],
    sentenceJa: "先生のせつめいはとても分かりやすいです。",
    sentenceReading: "せんせいのせつめいはとてもわかりやすいです。",
    sentenceVi: "Lời giải thích của thầy giáo rất dễ hiểu."
  },
  {
    id: "n4-suffix-nikui",
    affix: "〜にくい",
    reading: "〜にくい",
    hanViet: "NAN",
    level: "N4",
    type: "suffix",
    meaning: "Khó làm gì đó",
    formationRule: "Động từ thể ます (bỏ ます) + にくい",
    explanation: "Trái nghĩa với 〜やすい. Biểu thị một việc khó thực hiện do tính chất của vật hoặc tâm lý ngại ngùng.",
    examples: [
      { kanji: "分かりにくい", reading: "わかりにくい", meaning: "Khó hiểu" },
      { kanji: "歩きにくい", reading: "あるきにくい", meaning: "Khó đi" },
      { kanji: "言いにくい", reading: "いいにくい", meaning: "Khó nói ra" },
      { kanji: "割れにくい", reading: "われにくい", meaning: "Khó vỡ (bền)" }
    ],
    sentenceJa: "この靴は少し歩きにくいです。",
    sentenceReading: "このくつはすこしあるきにくいです。",
    sentenceVi: "Đôi giày này hơi khó đi một chút."
  },
  {
    id: "n4-suffix-sugiru",
    affix: "〜すぎる",
    reading: "〜すぎる",
    hanViet: "QUÁ",
    level: "N4",
    type: "suffix",
    meaning: "Quá mức (ăn quá nhiều, đắt quá...)",
    formationRule: "V-ます (bỏ ます) / A-い (bỏ い) / A-な (bỏ な) + すぎる",
    explanation: "Diễn tả hành động hoặc trạng thái vượt quá giới hạn bình thường, thường mang hàm ý không tốt.",
    examples: [
      { kanji: "食べすぎる", reading: "たべすぎる", meaning: "Ăn quá nhiều" },
      { kanji: "飲みすぎる", reading: "のみすぎる", meaning: "Uống quá nhiều" },
      { kanji: "高すぎる", reading: "たかすぎる", meaning: "Quá đắt" },
      { kanji: "複雑すぎる", reading: "ふくざつすぎる", meaning: "Quá phức tạp" }
    ],
    sentenceJa: "昨日お酒を飲みすぎて、頭が痛いです。",
    sentenceReading: "きのうおさけをのみすぎて、あたまがいたいです。",
    sentenceVi: "Hôm qua uống rượu quá chén nên tôi bị đau đầu."
  },
  {
    id: "n4-suffix-dai-ryou-hi",
    affix: "〜代 / 〜料 / 〜費",
    reading: "〜だい / 〜りょう / 〜ひ",
    hanViet: "ĐẠI / LIỆU / PHÍ",
    level: "N4",
    type: "suffix",
    meaning: "Tiền trả cho hàng hóa/tiện ích (代), phí dịch vụ (料), kinh phí sinh hoạt (費)",
    formationRule: "Danh từ + 代 / 料 / 費",
    explanation: "Ba hậu tố chỉ tiền bạc cực hay gặp: 〜代 là tiền trả trực tiếp cho vật chất/tiện ích dùng bao nhiêu trả bấy nhiêu; 〜料 là lệ phí sử dụng dịch vụ/quyền lợi; 〜費 là khoản chi phí lớn trong kế hoạch/đời sống.",
    examples: [
      { kanji: "電気代", reading: "でんきだい", meaning: "Tiền điện" },
      { kanji: "バス代", reading: "ばすだい", meaning: "Tiền xe buýt" },
      { kanji: "授業料", reading: "じゅぎょうりょう", meaning: "Học phí (phí bài giảng)" },
      { kanji: "交通費", reading: "こうつうひ", meaning: "Chi phí đi lại" }
    ],
    sentenceJa: "夏はエアコンを使うので電気代が高いです。",
    sentenceReading: "なつはエアコンをつかうのででんきだいがたかいです。",
    sentenceVi: "Mùa hè dùng điều hòa nên tiền điện cao."
  },
  {
    id: "n4-suffix-oki",
    affix: "〜おき",
    reading: "〜おき",
    hanViet: "",
    level: "N4",
    type: "suffix",
    meaning: "Cách quãng (cứ cách bao lâu / bao xa một lần)",
    formationRule: "Số lượng (thời gian / khoảng cách) + おき",
    explanation: "Diễn tả khoảng cách lặp lại đều đặn về thời gian hoặc không gian.",
    tip: "Chú ý bẫy JLPT: 一日おき nghĩa là 'cách 1 ngày' (hôm nay có -> mai nghỉ -> ngày kia có = 2 ngày 1 lần).",
    examples: [
      { kanji: "一日おき", reading: "いちにちおき", meaning: "Cách 1 ngày (2 ngày 1 lần)" },
      { kanji: "十分おき", reading: "じゅっぷんおき", meaning: "Cứ 10 phút một chuyến" },
      { kanji: "五メートルおき", reading: "ごめーとるおき", meaning: "Cách mỗi 5 mét" }
    ],
    sentenceJa: "このバスは十分おきに出ています。",
    sentenceReading: "このバスはじゅっぷんおきにでています。",
    sentenceVi: "Tuyến xe buýt này cứ cách 10 phút lại có một chuyến."
  },

  // ==================== N3 ====================
  {
    id: "n3-prefix-hi",
    affix: "非〜",
    reading: "ひ〜",
    hanViet: "PHI",
    level: "N3",
    type: "prefix",
    meaning: "Phi / Không thuộc phạm trù đó",
    formationRule: "非 + Danh từ Hán Nhật",
    explanation: "Biểu thị sự vật không nằm trong phạm vi, quy chuẩn bình thường (phi thường, phi công khai, phi lợi nhuận).",
    examples: [
      { kanji: "非常", reading: "ひじょう", meaning: "Khẩn cấp, phi thường" },
      { kanji: "非公開", reading: "ひこうかい", meaning: "Không công khai" },
      { kanji: "非科学的", reading: "ひかがくてき", meaning: "Phản khoa học / Phi khoa học" },
      { kanji: "非現実的", reading: "ひげんじつてき", meaning: "Phi thực tế" }
    ],
    sentenceJa: "非常口はあちらにあります。",
    sentenceReading: "ひじょうぐちはあちらにあります。",
    sentenceVi: "Lối thoát hiểm khẩn cấp ở phía đằng kia."
  },
  {
    id: "n3-prefix-mi",
    affix: "未〜",
    reading: "み〜",
    hanViet: "VỊ",
    level: "N3",
    type: "prefix",
    meaning: "Chưa (vẫn chưa đạt đến trạng thái đó)",
    formationRule: "未 + Danh từ Hán Nhật",
    explanation: "Mang nghĩa tương đương với 「まだ〜していない」 (vẫn chưa hoàn thành, chưa trải qua, chưa đến tuổi).",
    examples: [
      { kanji: "未成年", reading: "みせいねん", meaning: "Vị thành niên (chưa đủ tuổi trưởng thành)" },
      { kanji: "未定", reading: "みてい", meaning: "Chưa quyết định" },
      { kanji: "未経験", reading: "みけいけん", meaning: "Chưa có kinh nghiệm" },
      { kanji: "未完成", reading: "みかんせい", meaning: "Chưa hoàn thành" }
    ],
    sentenceJa: "未経験の方でも安心して応募できます。",
    sentenceReading: "みけいけんのかたでもあんしんしておうぼできます。",
    sentenceVi: "Ngay cả người chưa có kinh nghiệm cũng có thể yên tâm ứng tuyển."
  },
  {
    id: "n3-prefix-sai-again",
    affix: "再〜",
    reading: "さい〜 / さ〜",
    hanViet: "TÁI",
    level: "N3",
    type: "prefix",
    meaning: "Tái / Lại lần nữa / Sau nữa",
    formationRule: "再 + Danh từ Hán Nhật",
    explanation: "Đọc là 「さい」 khi mang nghĩa 'làm lại lần nữa' (Tái khai, tái xác nhận); đọc là 「さ」 trong 再来週 (さらいしゅう - tuần sau nữa), 再来月, 再来年.",
    examples: [
      { kanji: "再確認", reading: "さいかくにん", meaning: "Xác nhận lại" },
      { kanji: "再開", reading: "さいかい", meaning: "Mở lại / Bắt đầu lại" },
      { kanji: "再放送", reading: "さいほうそう", meaning: "Phát sóng lại" },
      { kanji: "再来週", reading: "さらいしゅう", meaning: "Tuần sau nữa" }
    ],
    sentenceJa: "日程を再確認してから連絡します。",
    sentenceReading: "にっていをさいかくにんしてかられんらくします。",
    sentenceVi: "Tôi sẽ xác nhận lại lịch trình rồi liên lạc."
  },
  {
    id: "n3-prefix-sai-most",
    affix: "最〜",
    reading: "さい〜",
    hanViet: "TỐI",
    level: "N3",
    type: "prefix",
    meaning: "Tối / Nhất (ở mức độ cao nhất hoặc thấp nhất)",
    formationRule: "最 + Chữ Hán chỉ tính chất/vị trí",
    explanation: "Biểu thị mức độ cực đại (cao nhất, thấp nhất, mới nhất, cuối cùng, tốt nhất).",
    examples: [
      { kanji: "最高", reading: "さいこう", meaning: "Cao nhất / Tuyệt nhất" },
      { kanji: "最低", reading: "さいてい", meaning: "Thấp nhất / Tệ nhất" },
      { kanji: "最新", reading: "さいしん", meaning: "Mới nhất" },
      { kanji: "最終", reading: "さいしゅう", meaning: "Cuối cùng (chuyến tàu cuối)" }
    ],
    sentenceJa: "最新のパソコンを買いました。",
    sentenceReading: "さいしんのパソコンをかいました。",
    sentenceVi: "Tôi đã mua chiếc máy tính đời mới nhất."
  },
  {
    id: "n3-prefix-chou",
    affix: "超〜",
    reading: "ちょう〜",
    hanViet: "SIÊU",
    level: "N3",
    type: "prefix",
    meaning: "Siêu / Vượt quá mức bình thường",
    formationRule: "超 + Danh từ / Tính từ",
    explanation: "Chỉ mức độ vượt trội hoàn toàn so với chuẩn mực thông thường. Trong hội thoại giới trẻ còn dùng như phó từ nghĩa là 'cực kỳ'.",
    examples: [
      { kanji: "超満員", reading: "ちょうまんいん", meaning: "Đông nghẹt người" },
      { kanji: "超特急", reading: "ちょうとっきゅう", meaning: "Siêu tốc hành" },
      { kanji: "超高層ビル", reading: "ちょうこうそうびる", meaning: "Tòa nhà siêu cao tầng" }
    ],
    sentenceJa: "朝の電車はいつも超満員です。",
    sentenceReading: "あさのでんしゃはいつもちょうまんいんです。",
    sentenceVi: "Tàu điện buổi sáng lúc nào cũng đông nghẹt người."
  },
  {
    id: "n3-suffix-teki",
    affix: "〜的",
    reading: "〜てき",
    hanViet: "ĐÍCH",
    level: "N3",
    type: "suffix",
    meaning: "Mang tính chất / Thuộc về phương diện...",
    formationRule: "Danh từ Hán Nhật + 的 (trở thành Tính từ な)",
    explanation: "Hậu tố cực kỳ quan trọng biến danh từ thành tính từ đuôi な, diễn tả 'mang đặc trưng của...' hoặc 'xét trên phương diện...'.",
    examples: [
      { kanji: "具体的", reading: "ぐたいてき", meaning: "Mang tính cụ thể" },
      { kanji: "国際的", reading: "こくさいてき", meaning: "Mang tính quốc tế" },
      { kanji: "一般的", reading: "いっぱんてき", meaning: "Phổ biến, thông thường" },
      { kanji: "個人的", reading: "こじんてき", meaning: "Mang tính cá nhân" }
    ],
    sentenceJa: "もう少し具体的に説明してください。",
    sentenceReading: "もうすこしぐたいてきにせつめいしてください。",
    sentenceVi: "Xin hãy giải thích cụ thể hơn một chút nữa."
  },
  {
    id: "n3-suffix-ka-change",
    affix: "〜化",
    reading: "〜か",
    hanViet: "HÓA",
    level: "N3",
    type: "suffix",
    meaning: "Hóa (biến đổi thành trạng thái hoặc xu hướng mới)",
    formationRule: "Danh từ / Tính từ な + 化 (trở thành Danh từ / Động từ する)",
    explanation: "Diễn tả quá trình biến đổi sang một trạng thái mới trên quy mô xã hội, kỹ thuật hoặc tự nhiên.",
    examples: [
      { kanji: "国際化", reading: "こくさいか", meaning: "Quốc tế hóa" },
      { kanji: "高齢化", reading: "こうれいか", meaning: "Già hóa dân số" },
      { kanji: "自動化", reading: "じどうか", meaning: "Tự động hóa" },
      { kanji: "映画化", reading: "えいがか", meaning: "Chuyển thể thành phim" }
    ],
    sentenceJa: "日本では社会の高齢化が進んでいます。",
    sentenceReading: "にほんではしゃかいのこうれいかがすすんでいます。",
    sentenceVi: "Ở Nhật Bản, tình trạng già hóa xã hội đang diễn ra nhanh."
  },
  {
    id: "n3-suffix-sei",
    affix: "〜性",
    reading: "〜せい",
    hanViet: "TÍNH",
    level: "N3",
    type: "suffix",
    meaning: "Tính chất / Khả năng / Bản chất",
    formationRule: "Danh từ / Tính từ な + 性",
    explanation: "Tạo danh từ trừu tượng chỉ bản chất, thuộc tính hoặc mức độ khả thi của sự việc.",
    examples: [
      { kanji: "可能性", reading: "かのうせい", meaning: "Khả năng, tính khả thi" },
      { kanji: "危険性", reading: "きけんせい", meaning: "Tính nguy hiểm" },
      { kanji: "安全性", reading: "あんぜんせい", meaning: "Tính an toàn" },
      { kanji: "必要性", reading: "ひつようせい", meaning: "Sự cần thiết" }
    ],
    sentenceJa: "午後から雨が降る可能性があります。",
    sentenceReading: "ごごからあめがふるかのうせいがあります。",
    sentenceVi: "Từ chiều có khả năng trời sẽ mưa."
  },
  {
    id: "n3-suffix-kan",
    affix: "〜感",
    reading: "〜かん",
    hanViet: "CẢM",
    level: "N3",
    type: "suffix",
    meaning: "Cảm giác / Ý thức / Ấn tượng",
    formationRule: "Danh từ + 感",
    explanation: "Biểu thị cảm nhận tâm lý hoặc bầu không khí mà sự vật mang lại.",
    examples: [
      { kanji: "安心感", reading: "あんしんかん", meaning: "Cảm giác an tâm" },
      { kanji: "責任感", reading: "せきにんかん", meaning: "Tinh thần trách nhiệm" },
      { kanji: "満足感", reading: "まんぞくかん", meaning: "Cảm giác thỏa mãn" },
      { kanji: "季節感", reading: "きせつかん", meaning: "Cảm nhận về mùa" }
    ],
    sentenceJa: "彼は責任感が強い人です。",
    sentenceReading: "かれはせきにんかんがつよいひとです。",
    sentenceVi: "Anh ấy là người có tinh thần trách nhiệm cao."
  },
  {
    id: "n3-suffix-gachi",
    affix: "〜がち",
    reading: "〜がち",
    hanViet: "",
    level: "N3",
    type: "suffix",
    meaning: "Hay bị / Dễ rơi vào trạng thái (thường là tiêu cực)",
    formationRule: "V-ます (bỏ ます) / Danh từ + がち",
    explanation: "Diễn tả một xu hướng hay xảy ra lặp đi lặp lại theo chiều hướng không mong muốn (hay quên, hay ốm, hay đi muộn).",
    examples: [
      { kanji: "忘れがち", reading: "わすれがち", meaning: "Hay quên" },
      { kanji: "病気がち", reading: "びょうきがち", meaning: "Hay đau ốm" },
      { kanji: "遅れがち", reading: "おくれがち", meaning: "Hay bị trễ" },
      { kanji: "曇りがち", reading: "くもりがち", meaning: "Trời hay âm u" }
    ],
    sentenceJa: "冬は風邪をひいて病気がちになります。",
    sentenceReading: "ふゆはかぜをひいてびょうきがちになります。",
    sentenceVi: "Mùa đông dễ bị cảm nên hay đau ốm."
  },
  {
    id: "n3-suffix-ppoi",
    affix: "〜っぽい",
    reading: "〜っぽい",
    hanViet: "",
    level: "N3",
    type: "suffix",
    meaning: "Có vẻ giống như / Hay... / Mang đậm tính chất",
    formationRule: "Danh từ / V-ます (bỏ ます) / A-い (bỏ い) + っぽい",
    explanation: "Tạo tính từ đuôi い chỉ sự vật/con người mang vẻ giống một thứ gì đó (dù thực tế không phải), hoặc tính khí dễ bộc phát.",
    examples: [
      { kanji: "子供っぽい", reading: "こどもっぽい", meaning: "Trẻ con, tính tình như con nít" },
      { kanji: "怒りっぽい", reading: "おこりっぽい", meaning: "Hay nổi nóng, dễ cáu" },
      { kanji: "忘れっぽい", reading: "わすれっぽい", meaning: "Hay quên (tính đãng trí)" },
      { kanji: "水っぽい", reading: "みずっぽい", meaning: "Loãng toẹt (nhiều nước)" }
    ],
    sentenceJa: "最近、少し忘れっぽくなりました。",
    sentenceReading: "さいきん、すこしわすれっぽくなりました。",
    sentenceVi: "Gần đây tôi trở nên hơi đãng trí hay quên."
  },
  {
    id: "n3-suffix-ppanashi",
    affix: "〜っぱなし",
    reading: "〜っぱなし",
    hanViet: "",
    level: "N3",
    type: "suffix",
    meaning: "Cứ để nguyên trạng thái đó (bỏ mặc không tắt/dọn)",
    formationRule: "Động từ thể ます (bỏ ます) + っぱなし",
    explanation: "Phê phán hoặc miêu tả việc làm một hành động rồi cứ để nguyên hiện trạng mà không thu dọn, đóng lại hay tắt đi.",
    examples: [
      { kanji: "つけっぱなし", reading: "つけっぱなし", meaning: "Cứ bật điện/tivi để đó" },
      { kanji: "開けっぱなし", reading: "あけっぱなし", meaning: "Cứ mở toang cửa để đó" },
      { kanji: "出しっぱなし", reading: "だしっぱなし", meaning: "Lấy đồ ra rồi cứ vứt đó" },
      { kanji: "立ちっぱなし", reading: "たちっぱなし", meaning: "Đứng suốt không được ngồi" }
    ],
    sentenceJa: "テレビをつけっぱなしで寝てしまいました。",
    sentenceReading: "テレビをつけっぱなしでねてしまいました。",
    sentenceVi: "Tôi đã ngủ quên mà cứ để tivi bật nguyên như thế."
  },

  // ==================== N2 ====================
  {
    id: "n2-prefix-sou",
    affix: "総〜",
    reading: "そう〜",
    hanViet: "TỔNG",
    level: "N2",
    type: "prefix",
    meaning: "Tổng / Toàn bộ cộng lại",
    formationRule: "総 + Danh từ Hán Nhật",
    explanation: "Đứng trước danh từ để chỉ tổng số lượng, toàn thể hoặc vị trí đứng đầu cao nhất.",
    examples: [
      { kanji: "総額", reading: "そうがく", meaning: "Tổng số tiền" },
      { kanji: "総人口", reading: "そうじんこう", meaning: "Tổng dân số" },
      { kanji: "総理大臣", reading: "そうりだいじん", meaning: "Thủ tướng (Tổng lý đại thần)" },
      { kanji: "総復習", reading: "そうふくしゅう", meaning: "Tổng ôn tập" }
    ],
    sentenceJa: "被害の総額は一億円を超えた。",
    sentenceReading: "ひがいのそうがくはいちおくえんをこえた。",
    sentenceVi: "Tổng số tiền thiệt hại đã vượt quá 100 triệu yên."
  },
  {
    id: "n2-prefix-fuku",
    affix: "副〜",
    reading: "ふく〜",
    hanViet: "PHÓ",
    level: "N2",
    type: "prefix",
    meaning: "Phó (chức vụ cấp phó) / Phụ (đi kèm bên cạnh chính)",
    formationRule: "副 + Danh từ chức vụ / Danh từ",
    explanation: "Chỉ chức danh đứng ngay sau người đứng đầu, hoặc thứ phát sinh thêm ngoài mục đích chính.",
    examples: [
      { kanji: "副社長", reading: "ふくしゃちょう", meaning: "Phó giám đốc" },
      { kanji: "副作用", reading: "ふくさよう", meaning: "Tác dụng phụ (của thuốc)" },
      { kanji: "副収入", reading: "ふくしゅうにゅう", meaning: "Thu nhập phụ" },
      { kanji: "副産物", reading: "ふくさんぶつ", meaning: "Sản phẩm phụ" }
    ],
    sentenceJa: "この薬は眠くなる副作用があります。",
    sentenceReading: "このくすりはねむくなるふくさようがあります。",
    sentenceVi: "Loại thuốc này có tác dụng phụ là gây buồn ngủ."
  },
  {
    id: "n2-prefix-jun",
    affix: "準〜",
    reading: "じゅん〜",
    hanViet: "CHUẨN",
    level: "N2",
    type: "prefix",
    meaning: "Bán / Á / Gần tương đương với cấp chính thức",
    formationRule: "準 + Danh từ",
    explanation: "Xếp ngay sát dưới cấp cao nhất (Á quân, Bán kết, Tàu bán tốc hành).",
    examples: [
      { kanji: "準決勝", reading: "じゅんけっしょう", meaning: "Trận bán kết" },
      { kanji: "準優勝", reading: "じゅんゆうしょう", meaning: "Giải nhì / Á quân" },
      { kanji: "準急", reading: "じゅんきゅう", meaning: "Tàu bán tốc hành" },
      { kanji: "準会員", reading: "じゅんかいいん", meaning: "Hội viên dự bị / liên kết" }
    ],
    sentenceJa: "私たちのチームは大会で準優勝した。",
    sentenceReading: "わたしたちのチームはたいかいでじゅんゆうしょうした。",
    sentenceVi: "Đội của chúng tôi đã giành ngôi Á quân tại giải đấu."
  },
  {
    id: "n2-prefix-kou-aku",
    affix: "好〜 / 悪〜",
    reading: "こう〜 / あく〜",
    hanViet: "HẢO / ÁC",
    level: "N2",
    type: "prefix",
    meaning: "Tốt, thuận lợi (好〜) / Xấu, bất lợi (悪〜)",
    formationRule: "好 / 悪 + Danh từ Hán Nhật",
    explanation: "Cặp tiền tố đối lập cực kỳ phổ biến trong văn viết và bản tin thời sự N2.",
    examples: [
      { kanji: "好調", reading: "こうちょう", meaning: "Tiến triển thuận lợi, phong độ tốt" },
      { kanji: "好印象", reading: "こういんしょう", meaning: "Ấn tượng tốt" },
      { kanji: "悪影響", reading: "あくえいきょう", meaning: "Ảnh hưởng xấu" },
      { kanji: "悪循環", reading: "あくじゅんかん", meaning: "Vòng luẩn quẩn (ác tuần hoàn)" }
    ],
    sentenceJa: "睡眠不足は健康に悪影響を与える。",
    sentenceReading: "すいみんぶそくはけんこうにあくえいきょうをあたえる。",
    sentenceVi: "Thiếu ngủ gây ra ảnh hưởng xấu cho sức khỏe."
  },
  {
    id: "n2-suffix-ritsu",
    affix: "〜率",
    reading: "〜りつ",
    hanViet: "SUẤT",
    level: "N2",
    type: "suffix",
    meaning: "Tỷ lệ / Xác suất (%)",
    formationRule: "Danh từ + 率",
    explanation: "Biểu thị tỷ lệ phần trăm trong thống kê, kinh tế, thi cử.",
    examples: [
      { kanji: "合格率", reading: "ごうかくりつ", meaning: "Tỷ lệ đỗ" },
      { kanji: "失業率", reading: "しつぎょうりつ", meaning: "Tỷ lệ thất nghiệp" },
      { kanji: "確率", reading: "かくりつ", meaning: "Xác suất" },
      { kanji: "視聴率", reading: "しちょうりつ", meaning: "Tỷ lệ người xem (rating)" }
    ],
    sentenceJa: "午後は雨の降る確率が高いでしょう。",
    sentenceReading: "ごごはあめのふるかくりつがたかいでしょう。",
    sentenceVi: "Buổi chiều xác suất trời mưa có lẽ sẽ cao."
  },
  {
    id: "n2-suffix-ryoku",
    affix: "〜力",
    reading: "〜りょく",
    hanViet: "LỰC",
    level: "N2",
    type: "suffix",
    meaning: "Năng lực / Sức mạnh / Khả năng",
    formationRule: "Danh từ + 力 (りょく)",
    explanation: "Chỉ năng lực chuyên môn, sức mạnh tinh thần hoặc thể chất.",
    examples: [
      { kanji: "語学力", reading: "ごがくりょく", meaning: "Năng lực ngoại ngữ" },
      { kanji: "集中力", reading: "しゅうちゅうりょく", meaning: "Khả năng tập trung" },
      { kanji: "経済力", reading: "けいざいりょく", meaning: "Tiềm lực kinh tế" },
      { kanji: "表現力", reading: "ひょうげんりょく", meaning: "Năng lực biểu đạt" }
    ],
    sentenceJa: "留学して語学力を高めたい。",
    sentenceReading: "りゅうがくしてごがくりょくをたかめたい。",
    sentenceVi: "Tôi muốn đi du học để nâng cao năng lực ngoại ngữ."
  },
  {
    id: "n2-suffix-muke-muki",
    affix: "〜向け / 〜向き",
    reading: "〜むけ / 〜むき",
    hanViet: "HƯỚNG",
    level: "N2",
    type: "suffix",
    meaning: "Thiết kế dành riêng cho (〜向け) / Phù hợp với (〜向き)",
    formationRule: "Danh từ chỉ đối tượng + 向け / 向き",
    explanation: "〜向け là do người tạo ra CHỦ ĐÍCH nhắm tới đối tượng đó; còn 〜向き là bản thân sự vật có đặc điểm TỰ NHIÊN PHÙ HỢP với đối tượng đó.",
    examples: [
      { kanji: "初心者向け", reading: "しょしんしゃむけ", meaning: "Dành cho người mới bắt đầu" },
      { kanji: "子供向け", reading: "こどもむけ", meaning: "Dành cho trẻ em" },
      { kanji: "夏向き", reading: "なつむき", meaning: "Thích hợp cho mùa hè" },
      { kanji: "家族向き", reading: "かぞくむき", meaning: "Phù hợp cho hộ gia đình" }
    ],
    sentenceJa: "この本は日本語の初心者向けに書かれている。",
    sentenceReading: "このほんはにほんごのしょしんしゃむけにかかれている。",
    sentenceVi: "Cuốn sách này được viết dành cho người mới bắt đầu học tiếng Nhật."
  },
  {
    id: "n2-suffix-darake-mamire-zukume",
    affix: "〜だらけ / 〜まみれ / 〜づくめ",
    reading: "〜だらけ / 〜まみれ / 〜づくめ",
    hanViet: "",
    level: "N2",
    type: "suffix",
    meaning: "Đầy rẫy thứ xấu (だらけ) / Bết dính chất lỏng, bụi bẩn (まみれ) / Toàn bộ một màu hoặc điều tốt (づくめ)",
    formationRule: "Danh từ + だらけ / まみれ / づくめ",
    explanation: "Bộ ba hậu tố kinh điển trong đề thi JLPT N2: だらけ đi với lỗi sai, rác, vết thương, nợ nần; まみれ đi với mồ hôi, bùn, máu, bụi bám dính lên bề mặt; づくめ đi với màu đen (黒づくめ) hoặc toàn chuyện may mắn, đồ ăn ngon.",
    examples: [
      { kanji: "間違いだらけ", reading: "まちがいだらけ", meaning: "Đầy rẫy lỗi sai" },
      { kanji: "汗まみれ", reading: "あせまみれ", meaning: "Đẫm mồ hôi" },
      { kanji: "泥まみれ", reading: "どろまみれ", meaning: "Lấm lem bùn đất" },
      { kanji: "いいことづくめ", reading: "いいことづくめ", meaning: "Toàn là chuyện tốt lành" }
    ],
    sentenceJa: "子供たちは公園で泥まみれになって遊んでいる。",
    sentenceReading: "こどもたちはこうえんでどろまみれになってあそんでいる。",
    sentenceVi: "Lũ trẻ đang chơi đùa lấm lem bùn đất ở công viên."
  },
  {
    id: "n2-suffix-gimi",
    affix: "〜気味",
    reading: "〜ぎみ",
    hanViet: "KHÍ VỊ",
    level: "N2",
    type: "suffix",
    meaning: "Hơi có triệu chứng / Có cảm giác nhẹ",
    formationRule: "Danh từ / V-ます (bỏ ます) + 気味",
    explanation: "Diễn tả trạng thái cơ thể hoặc tình huống hơi nghiêng về chiều hướng không tốt (hơi cảm, hơi mệt, hơi tăng cân, hơi trễ).",
    examples: [
      { kanji: "風邪気味", reading: "かぜぎみ", meaning: "Hơi có dấu hiệu cảm lạnh" },
      { kanji: "疲れ気味", reading: "つかれぎみ", meaning: "Hơi mệt mỏi" },
      { kanji: "太り気味", reading: "ふとりぎみ", meaning: "Hơi thừa cân" },
      { kanji: "遅れ気味", reading: "おくれぎみ", meaning: "Hơi bị chậm tiến độ" }
    ],
    sentenceJa: "今日は少し風邪気味なので、早く帰ります。",
    sentenceReading: "きょうはすこしかぜぎみなので、はやくかえります。",
    sentenceVi: "Hôm nay tôi hơi có triệu chứng cảm nên sẽ về sớm."
  },
  {
    id: "n2-suffix-shidai",
    affix: "〜次第",
    reading: "〜しだい",
    hanViet: "THỨ ĐỆ",
    level: "N2",
    type: "suffix",
    meaning: "1. Tùy thuộc vào (N + 次第) | 2. Ngay sau khi (V-ます + 次第)",
    formationRule: "Danh từ / Động từ thể ます (bỏ ます) + 次第",
    explanation: "Khi đi sau Danh từ mang nghĩa 'kết quả hoàn toàn phụ thuộc vào...'; khi đi sau V-ます mang nghĩa 'ngay sau khi xong việc A sẽ lập tức làm việc B'.",
    examples: [
      { kanji: "天気次第", reading: "てんきしだい", meaning: "Tùy thuộc vào thời tiết" },
      { kanji: "努力次第", reading: "どりょくしだい", meaning: "Tùy thuộc vào sự nỗ lực" },
      { kanji: "決まり次第", reading: "きまりしだい", meaning: "Ngay sau khi được quyết định" },
      { kanji: "着き次第", reading: "つきしだい", meaning: "Ngay khi vừa đến nơi" }
    ],
    sentenceJa: "予定が決まり次第、ご連絡いたします。",
    sentenceReading: "よていがきまりしだい、ごれんらくいたします。",
    sentenceVi: "Ngay khi lịch trình được quyết định, tôi sẽ liên lạc."
  },

  // ==================== N1 ====================
  {
    id: "n1-prefix-sho",
    affix: "諸〜",
    reading: "しょ〜",
    hanViet: "CHƯ",
    level: "N1",
    type: "prefix",
    meaning: "Các / Nhiều (dùng trong văn viết trang trọng)",
    formationRule: "諸 + Danh từ Hán Nhật",
    explanation: "Tiền tố trang trọng dùng trong văn bản hành chính, học thuật, báo chí để chỉ số nhiều ('các quốc gia', 'các vấn đề', 'các khoản chi phí').",
    examples: [
      { kanji: "諸問題", reading: "しょもんだい", meaning: "Các vấn đề" },
      { kanji: "諸外国", reading: "しょがいこく", meaning: "Các nước ngoài" },
      { kanji: "諸事情", reading: "しょじじょう", meaning: "Các lý do / hoàn cảnh" },
      { kanji: "諸経費", reading: "しょけいひ", meaning: "Các khoản chi phí phát sinh" }
    ],
    sentenceJa: "諸事情により、本日のイベントは中止となりました。",
    sentenceReading: "しょじじょうにより、ほんじつのいべんとはちゅうしとなりました。",
    sentenceVi: "Do nhiều lý do khách quan, sự kiện hôm nay đã bị hủy bỏ."
  },
  {
    id: "n1-prefix-mou",
    affix: "猛〜",
    reading: "もう〜",
    hanViet: "MÃNH",
    level: "N1",
    type: "prefix",
    meaning: "Mãnh liệt / Dữ dội / Khốc liệt",
    formationRule: "猛 + Danh từ hành động / hiện tượng",
    explanation: "Nhấn mạnh cường độ cực kỳ dữ dội, quyết liệt vượt xa bình thường.",
    examples: [
      { kanji: "猛暑", reading: "もうしょ", meaning: "Nắng nóng gay gắt" },
      { kanji: "猛反対", reading: "もうはんたい", meaning: "Phản đối kịch liệt" },
      { kanji: "猛勉強", reading: "もうべんきょう", meaning: "Học hành điên cuồng / cật lực" },
      { kanji: "猛スピード", reading: "もうすぴーど", meaning: "Tốc độ kinh hoàng" }
    ],
    sentenceJa: "彼は半年間猛勉強して、難関大学に合格した。",
    sentenceReading: "かれははんとしかんもうべんきょうして、なんかんたいがくにごうかくした。",
    sentenceVi: "Anh ấy đã học cật lực suốt nửa năm và đỗ vào trường đại học top đầu."
  },
  {
    id: "n1-prefix-zen-gen-kyuu",
    affix: "前〜 / 現〜 / 旧〜",
    reading: "ぜん〜 / げん〜 / きゅう〜",
    hanViet: "TIỀN / HIỆN / CỰU",
    level: "N1",
    type: "prefix",
    meaning: "Nhiệm kỳ ngay trước (前〜) / Đương nhiệm hiện tại (現〜) / Cũ, thời xưa (旧〜)",
    formationRule: "前 / 現 / 旧 + Danh từ chức vụ / Chế độ",
    explanation: "Phân biệt rõ trong tin tức chính trị và hành chính: 前〜 là người giữ chức vụ ở nhiệm kỳ ngay trước đó; 元〜 (もと) là cựu (từng làm trong quá khứ); 現〜 là hiện tại; 旧〜 là hệ thống/tên gọi cũ.",
    examples: [
      { kanji: "前社長", reading: "ぜんしゃちょう", meaning: "Giám đốc tiền nhiệm" },
      { kanji: "現政権", reading: "げんせいけん", meaning: "Chính quyền đương nhiệm" },
      { kanji: "旧正月", reading: "きゅうしょうがつ", meaning: "Tết Âm lịch (Tết cổ truyền)" },
      { kanji: "旧姓", reading: "きゅうせい", meaning: "Họ thời con gái (trước khi kết hôn)" }
    ],
    sentenceJa: "ベトナムでは旧正月を家族と祝う習慣がある。",
    sentenceReading: "べとなむではきゅうしょうがつをかぞくといわうしゅうかんがある。",
    sentenceVi: "Ở Việt Nam có phong tục đón Tết Nguyên đán cùng gia đình."
  },
  {
    id: "n1-suffix-gurumi",
    affix: "〜ぐるみ",
    reading: "〜ぐるみ",
    hanViet: "",
    level: "N1",
    type: "suffix",
    meaning: "Bao gồm toàn bộ / Cả tập thể cùng tham gia",
    formationRule: "Danh từ chỉ tập thể / tổ chức + ぐるみ",
    explanation: "Diễn tả việc kéo cả gia đình, công ty, thị trấn hoặc quốc gia cùng tham gia vào một việc (có thể tốt hoặc xấu).",
    examples: [
      { kanji: "家族ぐるみ", reading: "かぞくぐるみ", meaning: "Cả gia đình (giao hảo cả hai bên gia đình)" },
      { kanji: "会社ぐるみ", reading: "かいしゃぐるみ", meaning: "Cả công ty cùng tham gia/bao che" },
      { kanji: "町ぐるみ", reading: "まちぐるみ", meaning: "Cả khu phố cùng chung tay" }
    ],
    sentenceJa: "隣の人とは家族ぐるみで付き合っている。",
    sentenceReading: "となりのひととはかぞくぐるみでつきあっている。",
    sentenceVi: "Gia đình tôi giao hảo thân thiết cả nhà với hàng xóm bên cạnh."
  },
  {
    id: "n1-suffix-gakari",
    affix: "〜がかり",
    reading: "〜がかり",
    hanViet: "",
    level: "N1",
    type: "suffix",
    meaning: "Huy động tới bao nhiêu nhân lực / Mất tới bao nhiêu thời gian",
    formationRule: "Số người / Thời gian / 大 + がかり",
    explanation: "Nhấn mạnh quy mô công việc lớn đòi hỏi nhiều người hoặc nhiều ngày mới hoàn thành.",
    examples: [
      { kanji: "大がかり", reading: "おおがかり", meaning: "Quy mô lớn" },
      { kanji: "三人がかり", reading: "さんにんがかり", meaning: "Phải mất tới 3 người hợp sức" },
      { kanji: "五日がかり", reading: "いつかがかかり", meaning: "Mất ròng rã 5 ngày" }
    ],
    sentenceJa: "三人がかりでやっと重いピアノを運んだ。",
    sentenceReading: "さんにんがかりでやっとおもいピアノをはこんだ。",
    sentenceVi: "Phải mất tới 3 người hợp sức cuối cùng mới khiêng được cây đàn piano nặng."
  },
  {
    id: "n1-suffix-buru-meku-jimiru",
    affix: "〜ぶる / 〜めく / 〜じみる",
    reading: "〜ぶる / 〜めく / 〜じみる",
    hanViet: "",
    level: "N1",
    type: "suffix",
    meaning: "Tỏ vẻ ta đây (ぶる) / Mang hơi thở của mùa, sắc thái (めく) / Nhiễm vẻ tiêu cực (じみる)",
    formationRule: "Danh từ / Tính từ + ぶる / めく / じみる",
    explanation: "Bộ ba động từ hậu tố trình độ N1: 〜ぶる là cố tình làm bộ/tỏ ra (thường bị chê); 〜めく là dấu hiệu tự nhiên bắt đầu xuất hiện (như mùa xuân đến); 〜じみる là trông nhuốm vẻ cũ kỹ, trẻ con hoặc quê mùa.",
    examples: [
      { kanji: "偉ぶる", reading: "えらぶる", meaning: "Lên mặt, ra vẻ ta đây quan trọng" },
      { kanji: "春めく", reading: "はるめく", meaning: "Mang hơi thở mùa xuân" },
      { kanji: "子供じみる", reading: "こどもじみる", meaning: "Hành xử ấu trĩ như trẻ con" },
      { kanji: "世帯じみる", reading: "しょたいじみる", meaning: "Trông tất bật mùi cơm áo gạo tiền" }
    ],
    sentenceJa: "三月の声を聞くと、さすがに春めいてくる。",
    sentenceReading: "さんがつのこえをきくと、さすがにはるめいてくる。",
    sentenceVi: "Khi bước sang tháng Ba, quả nhiên đất trời bắt đầu mang hơi thở mùa xuân."
  },
  {
    id: "n1-suffix-shirazu",
    affix: "〜知らず",
    reading: "〜しらず",
    hanViet: "TRI",
    level: "N1",
    type: "suffix",
    meaning: "Không hề biết đến / Miễn nhiễm hoàn toàn với...",
    formationRule: "Danh từ + 知らず",
    explanation: "Vừa có thể khen ngợi ('không biết mệt là gì', 'không bao giờ ốm đau') vừa có thể phê phán ('không biết xấu hổ', 'không hiểu sự đời').",
    examples: [
      { kanji: "疲れ知らず", reading: "つかれしらず", meaning: "Không biết mệt mỏi là gì" },
      { kanji: "病気知らず", reading: "びょうきしらず", meaning: "Khỏe mạnh không bao giờ đau ốm" },
      { kanji: "世間知らず", reading: "せけんしらず", meaning: "Ngây thơ không hiểu sự đời" },
      { kanji: "恥知らず", reading: "はじしらず", meaning: "Không biết xấu hổ" }
    ],
    sentenceJa: "祖父は八十歳になっても病気知らずで元気だ。",
    sentenceReading: "そふははちじゅっさいになってもびょうきしらずでげんきだ。",
    sentenceVi: "Ông tôi dù đã bước sang tuổi 80 vẫn khỏe mạnh chẳng biết bệnh tật là gì."
  },
  {
    id: "n1-suffix-nami",
    affix: "〜並み",
    reading: "〜なみ",
    hanViet: "TỊNH",
    level: "N1",
    type: "suffix",
    meaning: "Ngang tầm / Bằng với mức chuẩn của...",
    formationRule: "Danh từ + 並み",
    explanation: "Diễn tả mức độ tương đương với tiêu chuẩn thông thường của danh từ đứng trước.",
    examples: [
      { kanji: "人並み", reading: "ひとなみ", meaning: "Bằng bạn bằng bè / Như người bình thường" },
      { kanji: "例年並み", reading: "れいねんなみ", meaning: "Ngang mức mọi năm" },
      { kanji: "大人並み", reading: "おとななみ", meaning: "Ngang ngửa người lớn" }
    ],
    sentenceJa: "今年の夏の暑さは例年並みになる見込みだ。",
    sentenceReading: "ことしのなつのあつさはれいねんなみになるみこみだ。",
    sentenceVi: "Dự kiến độ nóng mùa hè năm nay sẽ ở mức tương đương mọi năm."
  }
];

export const AFFIX_COMPARISONS: AffixComparisonGroup[] = [
  {
    id: "comp-o-go",
    title: "1. Phân biệt tiền tố lịch sự: お〜 và ご〜",
    level: "N5 · N4",
    summary: "Cùng mang ý nghĩa lịch sự/kính ngữ nhưng khác nhau hoàn toàn ở nguồn gốc từ đi sau.",
    items: [
      {
        affix: "お〜 (Wago)",
        nuance: "Đi với từ thuần Nhật (âm Kun) hoặc một số từ sinh hoạt cực kỳ quen thuộc.",
        rule: "お + Từ thuần Nhật (1 chữ Hán hoặc tính từ)",
        example: "お茶、お水、お金、お花、お祭り (Ngoại lệ: お電話、お仕事、お食事、お勉強)"
      },
      {
        affix: "ご〜 (Kango)",
        nuance: "Đi với từ Hán Nhật (âm On, thường gồm 2 chữ Hán ghép lại).",
        rule: "ご + Từ Hán Nhật (2 chữ Hán đọc âm On)",
        example: "ご家族、ご主人、ご注文、ご住所、ご案内、ご説明、ご連絡"
      }
    ]
  },
  {
    id: "comp-fu-mu-hi-mi",
    title: "2. Bộ tứ tiền tố phủ định: 不〜 · 無〜 · 非〜 · 未〜",
    level: "N4 · N3",
    summary: "Bốn tiền tố phủ định xuất hiện dày đặc trong bài thi Từ vựng & Đọc hiểu JLPT.",
    items: [
      {
        affix: "不〜 (BẤT)",
        nuance: "Không đạt trạng thái tốt, thiếu hụt, bất lợi (〜ではない / 良くない).",
        rule: "不 + Tính chất / Trạng thái",
        example: "不便 (bất tiện), 不安 (bất an), 不足 (thiếu hụt), 不合格 (trượt)"
      },
      {
        affix: "無〜 (VÔ)",
        nuance: "Hoàn toàn không tồn tại, bằng 0 (〜がない).",
        rule: "無 + Danh từ sự vật",
        example: "無料 (miễn phí), 無休 (không nghỉ), 無理 (vô lý/quá sức), 無関心 (thờ ơ)"
      },
      {
        affix: "非〜 (PHI)",
        nuance: "Nằm ngoài phạm trù, trái với quy chuẩn (〜に当てはまらない).",
        rule: "非 + Phạm trù / Quy chuẩn",
        example: "非常 (khẩn cấp/phi thường), 非公開 (không công khai), 非科学的 (phi khoa học)"
      },
      {
        affix: "未〜 (VỊ)",
        nuance: "Vẫn chưa xảy ra tính đến thời điểm hiện tại (まだ〜していない).",
        rule: "未 + Hành động / Trạng thái",
        example: "未成年 (vị thành niên), 未定 (chưa định), 未経験 (chưa có kinh nghiệm)"
      }
    ]
  },
  {
    id: "comp-dai-ryou-hi",
    title: "3. Phân biệt tiền nong: 〜代 · 〜料 · 〜費",
    level: "N4 · N3",
    summary: "Khi nào dùng 代, khi nào dùng 料, khi nào dùng 費?",
    items: [
      {
        affix: "〜代 (ĐẠI)",
        nuance: "Tiền trả trực tiếp tương ứng với lượng vật chất/tiện ích tiêu thụ.",
        rule: "Hàng hóa / Tiện ích sinh hoạt + 代",
        example: "電気代 (tiền điện), バス代 (tiền xe buýt), 食事代 (tiền bữa ăn), 修理代"
      },
      {
        affix: "〜料 (LIỆU)",
        nuance: "Lệ phí cố định cho một dịch vụ, quyền sử dụng hoặc công sức chuyên môn.",
        rule: "Dịch vụ / Quyền sử dụng + 料",
        example: "入場料 (vé vào cửa), 授業料 (học phí), 手数料 (phí giao dịch), 送料 (phí ship)"
      },
      {
        affix: "〜費 (PHÍ)",
        nuance: "Khoản kinh phí, ngân sách tổng hợp cho một mục đích lớn.",
        rule: "Lĩnh vực chi tiêu + 費",
        example: "生活費 (sinh hoạt phí), 交通費 (chi phí đi lại), 学費 (học phí tổng), 医療費"
      }
    ]
  },
  {
    id: "comp-muke-muki",
    title: "4. Phân biệt đối tượng: 〜向け và 〜向き",
    level: "N3 · N2",
    summary: "Cặp hậu tố cực hay bẫy trong đề thi Ngữ pháp & Từ vựng N2.",
    items: [
      {
        affix: "〜向け (Chủ đích)",
        nuance: "Người sản xuất/sáng tạo chủ đích thiết kế riêng cho đối tượng đó.",
        rule: "Đối tượng mục tiêu + 向け",
        example: "子供向けのアニメ (anime làm cho trẻ em), 初心者向けの本 (sách viết cho người mới)"
      },
      {
        affix: "〜向き (Phù hợp)",
        nuance: "Bản chất sự vật tự nhiên vừa vặn, thích hợp với đối tượng hoặc hoàn cảnh đó.",
        rule: "Đối tượng / Mùa / Hoàn cảnh + 向き",
        example: "夏向きの服 (quần áo hợp mặc mùa hè), この家は大家族向きだ (nhà này hợp gia đình đông người)"
      }
    ]
  },
  {
    id: "comp-darake-mamire-zukume",
    title: "5. Phân biệt mức độ bao phủ: 〜だらけ · 〜まみれ · 〜づくめ",
    level: "N2 · N1",
    summary: "Cùng dịch là 'đầy / toàn là' nhưng đi với các nhóm danh từ hoàn toàn khác nhau.",
    items: [
      {
        affix: "〜だらけ",
        nuance: "Đầy rẫy những thứ chướng mắt, lỗi lầm, vết thương hoặc nợ nần.",
        rule: "Danh từ tiêu cực (đếm được/trừu tượng) + だらけ",
        example: "間違いだらけ (đầy lỗi sai), ゴミだらけ (đầy rác), 借金だらけ (nợ ngập đầu)"
      },
      {
        affix: "〜まみれ",
        nuance: "Bết dính chất lỏng, bùn đất, mồ hôi, bụi bặm lên bề mặt cơ thể/đồ vật.",
        rule: "Chất lỏng / Bụi / Bùn + まみれ",
        example: "汗まみれ (đẫm mồ hôi), 泥まみれ (lấm lem bùn), 血まみれ (đầy máu)"
      },
      {
        affix: "〜づくめ",
        nuance: "Bao phủ đồng nhất một màu sắc hoặc toàn những chuyện vui vẻ, thịnh soạn.",
        rule: "Màu sắc / Điều tốt đẹp + づくめ",
        example: "黒づくめの服 (cây đen từ đầu đến chân), いいことづくめ (toàn chuyện may mắn)"
      }
    ]
  }
];

export const AFFIX_QUIZ_DATA: AffixQuizQuestion[] = [
  {
    id: 1,
    level: "N5",
    question: "この漢字の読み（　　）を教えてください。",
    sentenceVi: "Xin hãy chỉ cho tôi cách đọc chữ Hán này.",
    options: ["方（かた）", "屋（や）", "目（め）", "人（じん）"],
    correctAnswer: "方（かた）",
    explanation: "Động từ thể ます (bỏ ます) + 方 (かた) mang nghĩa là 'cách làm gì đó' (読み方 = cách đọc)."
  },
  {
    id: 2,
    level: "N5",
    question: "（　　）家族は皆様お元気ですか。",
    sentenceVi: "Gia đình bạn mọi người đều khỏe chứ?",
    options: ["ご", "お", "毎", "来"],
    correctAnswer: "ご",
    explanation: "家族 (かぞく) là từ Hán Nhật đọc theo âm On nên đi với tiền tố kính ngữ 「ご〜」 (ご家族)."
  },
  {
    id: 3,
    level: "N5",
    question: "二つ（　　）の信号を左へ曲がってください。",
    sentenceVi: "Xin hãy rẽ trái ở đèn tín hiệu thứ hai.",
    options: ["目（め）", "頃（ごろ）", "語（ご）", "方（かた）"],
    correctAnswer: "目（め）",
    explanation: "Số đếm + 目 (め) dùng để chỉ số thứ tự (二つ目 = cái thứ hai)."
  },
  {
    id: 4,
    level: "N4",
    question: "先生のせつめいはとても分かり（　　）です。",
    sentenceVi: "Lời giải thích của thầy giáo rất dễ hiểu.",
    options: ["やすい", "すぎる", "おき", "ちゅう"],
    correctAnswer: "やすい",
    explanation: "V-ます (bỏ ます) + やすい diễn tả việc 'dễ dàng thực hiện' (分かりやすい = dễ hiểu)."
  },
  {
    id: 5,
    level: "N4",
    question: "ただいま会議（　　）ですので、後で電話します。",
    sentenceVi: "Hiện tại đang trong cuộc họp nên tôi sẽ gọi lại sau.",
    options: ["中（ちゅう）", "中（じゅう）", "代（だい）", "さ"],
    correctAnswer: "中（ちゅう）",
    explanation: "Danh từ hành động + 中 đọc là 「ちゅう」 mang nghĩa 'đang trong quá trình diễn ra' (会議中 = đang họp)."
  },
  {
    id: 6,
    level: "N4",
    question: "このバスは十五分（　　）に出ています。",
    sentenceVi: "Xe buýt này cứ cách 15 phút lại có một chuyến.",
    options: ["おき", "ごろ", "すぎ", "さ"],
    correctAnswer: "おき",
    explanation: "Khoảng thời gian + おき diễn tả sự lặp lại cách quãng đều đặn (15分おき = cứ 15 phút một chuyến)."
  },
  {
    id: 7,
    level: "N3",
    question: "日程は今のところまだ（　　）定です。",
    sentenceVi: "Lịch trình tính đến hiện tại vẫn chưa được quyết định.",
    options: ["未（み）", "非（ひ）", "不（ふ）", "無（む）"],
    correctAnswer: "未（み）",
    explanation: "Tiền tố 未 (み) mang nghĩa 'vẫn chưa xảy ra' (未定 = chưa quyết định)."
  },
  {
    id: 8,
    level: "N3",
    question: "もう少し具体（　　）にアイデアを話してください。",
    sentenceVi: "Xin hãy nói ý tưởng một cách cụ thể hơn một chút.",
    options: ["的（てき）", "化（か）", "性（せい）", "感（かん）"],
    correctAnswer: "的（てき）",
    explanation: "具体的 (ぐたいてき) là tính từ đuôi な mang nghĩa 'mang tính cụ thể'."
  },
  {
    id: 9,
    level: "N3",
    question: "窓を開け（　　）にして出かけないでください。",
    sentenceVi: "Xin đừng cứ để cửa sổ mở toang như thế rồi đi ra ngoài.",
    options: ["っぱなし", "がち", "っぽい", "かけ"],
    correctAnswer: "っぱなし",
    explanation: "V-ます (bỏ ます) + っぱなし diễn tả việc 'cứ để nguyên trạng thái đó không đóng/tắt' (開けっぱなし)."
  },
  {
    id: 10,
    level: "N2",
    question: "このアニメは小さい子供（　　）に作られている。",
    sentenceVi: "Bộ anime này được sản xuất dành riêng cho trẻ nhỏ.",
    options: ["向け", "向き", "次第", "気味"],
    correctAnswer: "向け",
    explanation: "〜向け dùng khi người tạo ra có chủ đích nhắm tới đối tượng mục tiêu đó (子供向け = dành cho trẻ em)."
  },
  {
    id: 11,
    level: "N2",
    question: "サッカーをして、シャツが汗（　　）になった。",
    sentenceVi: "Chơi bóng đá xong chiếc áo sơ mi ướt đẫm mồ hôi.",
    options: ["まみれ", "だらけ", "づくめ", "がち"],
    correctAnswer: "まみれ",
    explanation: "〜まみれ dùng cho chất lỏng, mồ hôi, bùn đất, bụi bặm bám dính khắp bề mặt (汗まみれ = đẫm mồ hôi)."
  },
  {
    id: 12,
    level: "N2",
    question: "スケジュールが決まり（　　）、メールでお知らせします。",
    sentenceVi: "Ngay khi lịch trình được quyết định, tôi sẽ thông báo qua email.",
    options: ["次第", "気味", "抜き", "率"],
    correctAnswer: "次第",
    explanation: "Động từ thể ます (bỏ ます) + 次第 (しだい) mang nghĩa 'ngay sau khi việc đó hoàn tất'."
  },
  {
    id: 13,
    level: "N1",
    question: "（　　）事情により、会議の日程を変更いたします。",
    sentenceVi: "Do nhiều lý do/hoàn cảnh khác nhau, chúng tôi xin thay đổi lịch họp.",
    options: ["諸（しょ）", "猛（もう）", "素（す）", "旧（きゅう）"],
    correctAnswer: "諸（しょ）",
    explanation: "諸事情 (しょじじょう) là cụm từ trang trọng trình độ N1 mang nghĩa 'do nhiều lý do/hoàn cảnh khách quan'."
  },
  {
    id: 14,
    level: "N1",
    question: "祖父は八十歳を過ぎても病気（　　）で毎日畑に出ている。",
    sentenceVi: "Ông tôi dù đã ngoài 80 tuổi vẫn chẳng biết bệnh tật là gì, ngày nào cũng ra đồng.",
    options: ["知らず", "ぐるみ", "がかり", "ぶる"],
    correctAnswer: "知らず",
    explanation: "Danh từ + 知らず (しらず) mang nghĩa 'không hề biết đến / miễn nhiễm hoàn toàn với' (病気知らず = không bao giờ ốm đau)."
  }
];
