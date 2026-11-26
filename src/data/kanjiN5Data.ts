export interface KanjiDecompositionPart {
  part: string;
  label: string;
}

export interface KanjiConfusableItem {
  kanji: string;
  hanviet: string;
  meaning: string;
  diffTip: string;
}

export interface KanjiVocabItem {
  id: string;
  word: string;
  reading: string;
  hanvietCompound: string;
  meaning: string;
  breakdown: string;
  sentenceJp: string;
  sentenceVi: string;
}

export interface KanjiTopic {
  id: number;
  title: string;
  subtitle: string;
  badgeKanji: string;
  description: string;
}

export interface ConfusableCluster {
  id: string;
  title: string;
  summaryTip: string;
  members: {
    kanji: string;
    hanviet: string;
    meaning: string;
    keyFeature: string;
    sampleWord: string;
  }[];
}

export interface KanjiItem {
  id: number;
  topicId: number;
  kanji: string;
  on: string;
  kun: string;
  meaning: string;
  hanviet: string;
  strokes: number;
  radical: string;
  radicalMeaning: string;
  examples: string[];
  mnemonic: string;
  visualCue: string;
  decomposition: KanjiDecompositionPart[];
  confusables: KanjiConfusableItem[];
  vocabItems: KanjiVocabItem[];
}

export const KANJI_N5_TOPICS: KanjiTopic[] = [
  {
    id: 1,
    title: "Chủ đề 01 · Con Số & Tiền Tệ",
    subtitle: "14 chữ Hán nền tảng đếm số, giá tiền & số lượng",
    badgeKanji: "数",
    description: "Nắm chắc các chữ số từ 1 đến Vạn và đồng Yên để đọc giá tiền, số tầng, số người trong giao tiếp hàng ngày."
  },
  {
    id: 2,
    title: "Chủ đề 02 · Thời Gian & Lịch",
    subtitle: "12 chữ Hán chỉ ngày tháng, giờ phút & mốc thời gian",
    badgeKanji: "時",
    description: "Ghép thành tuần trước, tuần này, tuần sau, mỗi ngày, buổi sáng/chiều và xem lịch trình."
  },
  {
    id: 3,
    title: "Chủ đề 03 · Phương Hướng & Vị Trí",
    subtitle: "10 chữ Hán chỉ trên dưới, trong ngoài, trái phải & Đông Tây Nam Bắc",
    badgeKanji: "方",
    description: "Đọc biển chỉ dẫn nhà ga (Cửa Đông, Cửa Bắc), phương hướng di chuyển và vị trí đồ vật."
  },
  {
    id: 4,
    title: "Chủ đề 04 · Thiên Nhiên & Cảnh Vật",
    subtitle: "11 chữ Hán tượng hình núi sông, cây rừng, đất nước lửa",
    badgeKanji: "山",
    description: "Nhóm chữ tượng hình dễ nhớ nhất N5, đồng thời là bộ thủ gốc tạo nên hàng trăm chữ Hán khác."
  },
  {
    id: 5,
    title: "Chủ đề 05 · Thời Tiết & Tự Nhiên",
    subtitle: "8 chữ Hán về bầu trời, khí hậu, điện, hoa cỏ & kim loại",
    badgeKanji: "天",
    description: "Ứng dụng ngay vào các từ vựng siêu phổ biến: Thời tiết (天気), Khỏe mạnh (元気), Tàu điện (電車)."
  },
  {
    id: 6,
    title: "Chủ đề 06 · Con Người & Cơ Thể",
    subtitle: "10 chữ Hán về nam nữ, trẻ em và các bộ phận cơ thể",
    badgeKanji: "人",
    description: "Từ hình dáng con người đến mắt, tai, miệng, tay, chân và sức lực."
  },
  {
    id: 7,
    title: "Chủ đề 07 · Gia Đình & Xã Hội",
    subtitle: "8 chữ Hán về cha mẹ, bạn bè, đất nước & công ty",
    badgeKanji: "家",
    description: "Nhận diện các từ vựng gia đình, tên tuổi, quốc gia, hội họp và công ty."
  },
  {
    id: 8,
    title: "Chủ đề 08 · Trường Học & Tri Thức",
    subtitle: "9 chữ Hán về trường lớp, sách vở, chữ viết & ngôn ngữ",
    badgeKanji: "学",
    description: "Tập trung các từ ghép xuất hiện liên tục trong đề thi N5: 学校, 先生, 学生, 日本語, 読書."
  },
  {
    id: 9,
    title: "Chủ đề 09 · Động Từ Hành Động & Giao Tiếp",
    subtitle: "12 chữ Hán cốt lõi: Nhìn, Nghe, Nói, Ăn, Uống, Mua, Đi, Ra, Vào, Nghỉ",
    badgeKanji: "動",
    description: "Xóa bỏ nỗi sợ động từ có đuôi Hiragana (Okurigana) và phân biệt rõ các chữ Hán hành động."
  },
  {
    id: 10,
    title: "Chủ đề 10 · Tính Từ, Đời Sống & Giao Thông",
    subtitle: "9 chữ Hán miêu tả tính chất (To, Nhỏ, Cao, Rẻ, Mới, Cũ, Dài, Trắng) & Xe cộ",
    badgeKanji: "新",
    description: "Làm chủ các cặp tính từ trái nghĩa và các phương tiện giao thông gắn với chữ Xa (車)."
  }
];

export const CONFUSABLE_KANJI_CLUSTERS: ConfusableCluster[] = [
  {
    id: "cluster-1",
    title: "Nhóm 1: 人 (Nhân) · 入 (Nhập) · 八 (Bát)",
    summaryTip: "Soi điểm giao nhau ở đỉnh: Người đứng tựa nhau (人), Cổng cúi đầu đi vào (入), Tám hướng tách rời (八).",
    members: [
      { kanji: "人", hanviet: "Nhân", meaning: "Người", keyFeature: "Nét phẩy trái dài làm trụ, nét mác phải tựa vào giữa thân", sampleWord: "日本人 (にほんじん) - Người Nhật" },
      { kanji: "入", hanviet: "Nhập", meaning: "Vào", keyFeature: "Nét mác bên phải vươn cao đè lên đỉnh nét trái như mái cổng", sampleWord: "入口 (いりぐち) - Lối vào" },
      { kanji: "八", hanviet: "Bát", meaning: "Số 8", keyFeature: "Hai nét tách rời hẳn nhau ở đỉnh, mở rộng ra hai bên", sampleWord: "八月 (はちがつ) - Tháng 8" }
    ]
  },
  {
    id: "cluster-2",
    title: "Nhóm 2: 十 (Thập) · 千 (Thiên) · 土 (Thổ)",
    summaryTip: "Đếm nét ngang & nét phẩy trên đỉnh: Chữ thập 2 nét (十), Đội mũ phẩy là Nghìn (千), Có mặt đất dưới chân là Đất (土).",
    members: [
      { kanji: "十", hanviet: "Thập", meaning: "Mười (10)", keyFeature: "Chỉ gồm 1 nét ngang và 1 nét sổ dọc cắt qua tâm", sampleWord: "十月 (じゅうがつ) - Tháng 10" },
      { kanji: "千", hanviet: "Thiên", meaning: "Nghìn (1000)", keyFeature: "Có thêm nét phẩy nghiêng trên đỉnh chữ Thập", sampleWord: "千円 (せんえん) - 1000 Yên" },
      { kanji: "土", hanviet: "Thổ", meaning: "Đất", keyFeature: "Chữ Thập mọc trên mặt đất (nét ngang dài ở đáy)", sampleWord: "土曜日 (どようび) - Thứ Bảy" }
    ]
  },
  {
    id: "cluster-3",
    title: "Nhóm 3: 日 (Nhật) · 目 (Mục) · 白 (Bạch) · 百 (Bách)",
    summaryTip: "Soi số vạch bên trong và đỉnh đầu: 1 vạch giữa là Mặt trời (日), 2 vạch là Con mắt (目), Thêm tia nắng trên đỉnh là Trắng (白), Thêm gạch ngang nữa là Trăm (百).",
    members: [
      { kanji: "日", hanviet: "Nhật", meaning: "Ngày / Mặt trời", keyFeature: "Hình chữ nhật có đúng 1 nét ngang ở giữa", sampleWord: "毎日 (まいにち) - Mỗi ngày" },
      { kanji: "目", hanviet: "Mục", meaning: "Mắt", keyFeature: "Khung dài hơn và có 2 nét ngang bên trong như con ngươi", sampleWord: "目 (め) - Đôi mắt" },
      { kanji: "白", hanviet: "Bạch", meaning: "Trắng", keyFeature: "Chữ Nhật (日) có 1 nét phẩy nhỏ chiếu sáng trên đỉnh", sampleWord: "白い (しろい) - Màu trắng" },
      { kanji: "百", hanviet: "Bách", meaning: "Trăm (100)", keyFeature: "Chữ Bạch (白) đội thêm 1 nét ngang chữ Nhất (一) trên cùng", sampleWord: "百円 (ひゃくえん) - 100 Yên" }
    ]
  },
  {
    id: "cluster-4",
    title: "Nhóm 4: 右 (Hữu - Phải) · 左 (Tả - Trái)",
    summaryTip: "Nhìn phần dưới cánh tay: Tay PHẢI cầm đồ ăn đưa vào MIỆNG (口), Tay TRÁI cầm thước Ê-ke làm CÔNG việc (工).",
    members: [
      { kanji: "右", hanviet: "Hữu", meaning: "Bên phải", keyFeature: "Bên dưới là bộ Khẩu (口 - cái miệng ăn cơm)", sampleWord: "右手 (みぎて) - Tay phải" },
      { kanji: "左", hanviet: "Tả", meaning: "Bên trái", keyFeature: "Bên dưới là bộ Công (工 - cây thước thợ)", sampleWord: "左手 (ひだりて) - Tay trái" }
    ]
  },
  {
    id: "cluster-5",
    title: "Nhóm 5: 木 (Mộc) · 本 (Bổn) · 林 (Lâm) · 森 (Sâm)",
    summaryTip: "Quy luật số lượng cây: 1 cây là Mộc (木), Đánh dấu dưới gốc là Sách/Gốc (本), 2 cây là Rừng thưa (林), 3 cây là Rừng rậm (森).",
    members: [
      { kanji: "木", hanviet: "Mộc", meaning: "Cây / Gỗ", keyFeature: "Thân cây, cành ngang và 2 nhánh rễ tỏa hai bên", sampleWord: "木曜日 (もくようび) - Thứ Năm" },
      { kanji: "本", hanviet: "Bổn", meaning: "Sách / Gốc", keyFeature: "Chữ Mộc (木) có thêm 1 nét gạch ngang đánh dấu ở gốc rễ", sampleWord: "日本 (にほん) - Nhật Bản" },
      { kanji: "林", hanviet: "Lâm", meaning: "Rừng thưa", keyFeature: "2 chữ Mộc (木+木) đứng cạnh nhau", sampleWord: "林 (はやし) - Rừng cây" },
      { kanji: "森", hanviet: "Sâm", meaning: "Rừng rậm", keyFeature: "3 chữ Mộc xếp thành tam giác rậm rạp", sampleWord: "森 (もり) - Rừng già" }
    ]
  },
  {
    id: "cluster-6",
    title: "Nhóm 6: 先 (Tiên - Trước) · 生 (Sinh - Sống)",
    summaryTip: "Cặp chữ tạo nên từ 先生 (Giáo viên): Tiên (先) có đôi chân bước đi phía dưới, Sinh (生) có mặt đất vững chãi ở đáy.",
    members: [
      { kanji: "先", hanviet: "Tiên", meaning: "Trước", keyFeature: "Phía dưới là bộ Nhân nhi (儿) như đôi chân bước lên trước", sampleWord: "先週 (せんしゅう) - Tuần trước" },
      { kanji: "生", hanviet: "Sinh", meaning: "Sống / Học sinh", keyFeature: "3 nét ngang song song, dưới đáy là mặt đất liền nét", sampleWord: "学生 (がくせい) - Học sinh" }
    ]
  },
  {
    id: "cluster-7",
    title: "Nhóm 7: 今 (Kim - Bây giờ) · 会 (Hội - Gặp gỡ)",
    summaryTip: "Cả hai đều có mái nhà Nhân (人) ở trên: Bây giờ (今) dưới mái là móc gấp, Gặp gỡ (会) dưới mái là đám mây (云).",
    members: [
      { kanji: "今", hanviet: "Kim", meaning: "Bây giờ / Nay", keyFeature: "Phần dưới là nét ngang gập xuống ngắn gọn (4 nét)", sampleWord: "今日 (きょう) - Hôm nay" },
      { kanji: "会", hanviet: "Hội", meaning: "Gặp gỡ / Công ty", keyFeature: "Phần dưới là chữ Vân (云 - đám mây tụ hội, 6 nét)", sampleWord: "会社 (かいしゃ) - Công ty" }
    ]
  },
  {
    id: "cluster-8",
    title: "Nhóm 8: 母 (Mẫu - Mẹ) · 毎 (Mỗi - Mỗi ngày)",
    summaryTip: "Mẹ (母) chỉ có khung chữ Mẫu và 2 dấu chấm sữa; Mỗi (毎) có thêm chiếc mũ (𠂉) đội trên đầu người mẹ.",
    members: [
      { kanji: "母", hanviet: "Mẫu", meaning: "Mẹ", keyFeature: "Không có nét đội mũ trên đỉnh, ở giữa có 2 dấu chấm", sampleWord: "母 (はは) - Mẹ tôi" },
      { kanji: "毎", hanviet: "Mỗi", meaning: "Mỗi (ngày/tháng)", keyFeature: "Có thêm bộ Nhân nằm (𠂉) đội trên đầu chữ Mẫu", sampleWord: "毎日 (まいにち) - Mỗi ngày" }
    ]
  },
  {
    id: "cluster-9",
    title: "Nhóm 9: 言 (Ngôn) · 話 (Thoại) · 語 (Ngữ) · 読 (Độc)",
    summaryTip: "Gia đình bộ Ngôn (言 - Lời nói): Đứng một mình là Nói (言), ghép với Lưỡi là Nói chuyện (話), ghép với Ngũ+Khẩu là Ngôn ngữ (語), ghép với Bán là Đọc (読).",
    members: [
      { kanji: "言", hanviet: "Ngôn", meaning: "Lời nói", keyFeature: "4 vạch sóng âm bay lên từ cái miệng (口) ở đáy", sampleWord: "言う (いう) - Nói" },
      { kanji: "話", hanviet: "Thoại", meaning: "Nói chuyện", keyFeature: "Bộ Ngôn (言) + Bộ Thiệt (舌 - cái lưỡi uốn nói chuyện)", sampleWord: "電話 (でんわ) - Điện thoại" },
      { kanji: "語", hanviet: "Ngữ", meaning: "Ngôn ngữ", keyFeature: "Bộ Ngôn (言) + Số 5 (五) + Miệng (口) = Tiếng nói 5 châu", sampleWord: "日本語 (にほんご) - Tiếng Nhật" },
      { kanji: "読", hanviet: "Độc", meaning: "Đọc", keyFeature: "Bộ Ngôn (言) + Chữ Mại (売) = Nhìn chữ đọc thành lời", sampleWord: "読む (よむ) - Đọc sách" }
    ]
  },
  {
    id: "cluster-10",
    title: "Nhóm 10: 見 (Kiến - Nhìn) · 買 (Mãi - Mua) · 聞 (Văn - Nghe)",
    summaryTip: "Soi bộ phận giác quan: Con mắt có 2 chân đi xem là Nhìn (見), Lưới tiền đặt trên vỏ sò là Mua (買), Cái tai đặt giữa cổng là Nghe (聞).",
    members: [
      { kanji: "見", hanviet: "Kiến", meaning: "Nhìn / Xem", keyFeature: "Bộ Mục (目 - Mắt) gắn trực tiếp với đôi chân (儿)", sampleWord: "見る (みる) - Xem, nhìn" },
      { kanji: "買", hanviet: "Mãi", meaning: "Mua", keyFeature: "Phía trên là cái lưới (罒), phía dưới là bối/tiền (貝)", sampleWord: "買い物 (かいもの) - Mua sắm" },
      { kanji: "聞", hanviet: "Văn", meaning: "Nghe / Hỏi", keyFeature: "Khung cổng Môn (門) bao bọc cái tai Nhĩ (耳) ở chính giữa", sampleWord: "新聞 (しんぶん) - Tờ báo" }
    ]
  }
];

interface RawKanjiSeed {
  id: number;
  topicId: number;
  kanji: string;
  on: string;
  kun: string;
  meaning: string;
  hanviet: string;
  strokes: number;
  radical: string;
  radicalMeaning: string;
  mnemonic: string;
  visualCue: string;
  decomposition: KanjiDecompositionPart[];
  confusables: KanjiConfusableItem[];
  vocabItems: Omit<KanjiVocabItem, "id">[];
}

const RAW_KANJI_SEEDS: RawKanjiSeed[] = [
  // ===================== CHỦ ĐỀ 1: CON SỐ & TIỀN TỆ (IDs 1-14) =====================
  {
    id: 1,
    topicId: 1,
    kanji: "一",
    on: "イチ / イツ",
    kun: "ひと.つ",
    meaning: "Một",
    hanviet: "Nhất",
    strokes: 1,
    radical: "一",
    radicalMeaning: "Nhất (Số một)",
    mnemonic: "Một ngón tay đặt ngang hoặc một nét gạch duy nhất mở đầu vạn vật.",
    visualCue: "1 nét gạch ngang thẳng tắp từ trái sang phải.",
    decomposition: [{ part: "一", label: "Nhất (1 nét ngang)" }],
    confusables: [
      { kanji: "二", hanviet: "Nhị", meaning: "Hai", diffTip: "Chữ Nhị có 2 nét ngang song song" },
      { kanji: "十", hanviet: "Thập", meaning: "Mười", diffTip: "Chữ Thập có thêm nét sổ dọc cắt ngang" }
    ],
    vocabItems: [
      { word: "一人", reading: "ひとり", hanvietCompound: "NHẤT NHÂN", meaning: "Một người / Một mình", breakdown: "一 (Một) + 人 (Người)", sentenceJp: "一人で東京へ行きます。", sentenceVi: "Tôi đi Tokyo một mình." },
      { word: "一月", reading: "いちがつ", hanvietCompound: "NHẤT NGUYỆT", meaning: "Tháng Một", breakdown: "一 (Một) + 月 (Tháng)", sentenceJp: "一月はとても寒いです。", sentenceVi: "Tháng Một rất lạnh." },
      { word: "一つ", reading: "ひとつ", hanvietCompound: "NHẤT", meaning: "Một cái", breakdown: "一 (Một) + つ (Đuôi đếm đồ vật)", sentenceJp: "りんごを一つください。", sentenceVi: "Cho tôi một quả táo." },
      { word: "一日", reading: "ついたち / いちにち", hanvietCompound: "NHẤT NHẬT", meaning: "Mồng 1 / Một ngày", breakdown: "一 (Một) + 日 (Ngày)", sentenceJp: "一日中勉強しました。", sentenceVi: "Tôi đã học suốt cả một ngày." }
    ]
  },
  {
    id: 2,
    topicId: 1,
    kanji: "二",
    on: "ニ",
    kun: "ふた.つ",
    meaning: "Hai",
    hanviet: "Nhị",
    strokes: 2,
    radical: "二",
    radicalMeaning: "Nhị (Số hai)",
    mnemonic: "Hai nét ngang song song: nét ngắn ở trên là Trời, nét dài ở dưới là Đất.",
    visualCue: "2 nét gạch ngang, nét dưới dài hơn nét trên.",
    decomposition: [{ part: "一", label: "Trời (Nét trên)" }, { part: "一", label: "Đất (Nét dưới)" }],
    confusables: [
      { kanji: "三", hanviet: "Tam", meaning: "Ba", diffTip: "Chữ Tam có 3 nét ngang" },
      { kanji: "土", hanviet: "Thổ", meaning: "Đất", diffTip: "Chữ Thổ có nét sổ dọc nối xuyên 2 nét ngang" }
    ],
    vocabItems: [
      { word: "二人", reading: "ふたり", hanvietCompound: "NHỊ NHÂN", meaning: "Hai người", breakdown: "二 (Hai) + 人 (Người)", sentenceJp: "二人で映画を見ます。", sentenceVi: "Hai người cùng xem phim." },
      { word: "二月", reading: "にがつ", hanvietCompound: "NHỊ NGUYỆT", meaning: "Tháng Hai", breakdown: "二 (Hai) + 月 (Tháng)", sentenceJp: "二月に雪が降ります。", sentenceVi: "Tuyết rơi vào tháng Hai." },
      { word: "二つ", reading: "ふたつ", hanvietCompound: "NHỊ", meaning: "Hai cái", breakdown: "二 (Hai) + つ (Đếm đồ vật)", sentenceJp: "パンを二つ買いました。", sentenceVi: "Tôi đã mua hai cái bánh mì." },
      { word: "二十歳", reading: "はたち", hanvietCompound: "NHỊ THẬP TUẾ", meaning: "20 tuổi", breakdown: "二 (Hai) + 十 (Mười) + 歳 (Tuổi)", sentenceJp: "妹は今年二十歳です。", sentenceVi: "Em gái tôi năm nay 20 tuổi." }
    ]
  },
  {
    id: 3,
    topicId: 1,
    kanji: "三",
    on: "サン",
    kun: "み.つ / みっ.つ",
    meaning: "Ba",
    hanviet: "Tam",
    strokes: 3,
    radical: "一",
    radicalMeaning: "Nhất (Một)",
    mnemonic: "Ba nét ngang xếp tầng tượng trưng cho Thiên (Trời) - Nhân (Người ở giữa) - Địa (Đất).",
    visualCue: "3 nét ngang song song, nét giữa ngắn nhất.",
    decomposition: [{ part: "一", label: "Thiên (Trên)" }, { part: "一", label: "Nhân (Giữa)" }, { part: "一", label: "Địa (Dưới)" }],
    confusables: [
      { kanji: "王", hanviet: "Vương", meaning: "Vua", diffTip: "Chữ Vương có thêm 1 nét sổ dọc nối cả 3 tầng" },
      { kanji: "川", hanviet: "Xuyên", meaning: "Sông", diffTip: "Chữ Xuyên là 3 nét dọc chảy xuống, còn Tam là 3 nét ngang" }
    ],
    vocabItems: [
      { word: "三人", reading: "さんにん", hanvietCompound: "TAM NHÂN", meaning: "Ba người", breakdown: "三 (Ba) + 人 (Người)", sentenceJp: "学生が三人います。", sentenceVi: "Có ba học sinh." },
      { word: "三月", reading: "さんがつ", hanvietCompound: "TAM NGUYỆT", meaning: "Tháng Ba", breakdown: "三 (Ba) + 月 (Tháng)", sentenceJp: "三月に卒業します。", sentenceVi: "Tháng Ba tôi tốt nghiệp." },
      { word: "三つ", reading: "みっつ", hanvietCompound: "TAM", meaning: "Ba cái", breakdown: "三 (Ba) + つ (Đếm đồ vật)", sentenceJp: "みかんを三つ食べました。", sentenceVi: "Tôi đã ăn ba quả quýt." },
      { word: "三日", reading: "みっか", hanvietCompound: "TAM NHẬT", meaning: "Mồng 3 / Ba ngày", breakdown: "三 (Ba) + 日 (Ngày)", sentenceJp: "三日にテストがあります。", sentenceVi: "Ngày mồng 3 có bài kiểm tra." }
    ]
  },
  {
    id: 4,
    topicId: 1,
    kanji: "四",
    on: "シ",
    kun: "よ.つ / よっ.つ / よん",
    meaning: "Bốn",
    hanviet: "Tứ",
    strokes: 5,
    radical: "囗",
    radicalMeaning: "Vi (Vây quanh)",
    mnemonic: "Khung hình vuông 4 cạnh (囗) bên trong có đôi chân trẻ nhỏ (儿) bò khắp 4 góc phòng.",
    visualCue: "Khung vuông bao ngoài + 2 nét chân cong bên trong.",
    decomposition: [{ part: "囗", label: "Vi (Khung 4 cạnh)" }, { part: "儿", label: "Nhân nhi (Hai nhánh trong)" }],
    confusables: [
      { kanji: "西", hanviet: "Tây", meaning: "Phía Tây", diffTip: "Chữ Tây có thêm nét ngang trên cùng ngoài khung vuông" },
      { kanji: "口", hanviet: "Khẩu", meaning: "Miệng", diffTip: "Chữ Khẩu bên trong trống rỗng, còn Tứ có 2 nét bên trong" }
    ],
    vocabItems: [
      { word: "四月", reading: "しがつ", hanvietCompound: "TỨ NGUYỆT", meaning: "Tháng Tư", breakdown: "四 (Bốn) + 月 (Tháng)", sentenceJp: "四月に桜が咲きます。", sentenceVi: "Hoa anh đào nở vào tháng Tư." },
      { word: "四つ", reading: "よっつ", hanvietCompound: "TỨ", meaning: "Bốn cái", breakdown: "四 (Bốn) + つ (Đếm đồ vật)", sentenceJp: "椅子が四つあります。", sentenceVi: "Có bốn chiếc ghế." },
      { word: "四人", reading: "よにん", hanvietCompound: "TỨ NHÂN", meaning: "Bốn người (Đọc đặc biệt よにん)", breakdown: "四 (Bốn) + 人 (Người)", sentenceJp: "家族は四人です。", sentenceVi: "Gia đình tôi có bốn người." },
      { word: "四日", reading: "よっか", hanvietCompound: "TỨ NHẬT", meaning: "Mồng 4 / Bốn ngày", breakdown: "四 (Bốn) + 日 (Ngày)", sentenceJp: "四月四日に会いましょう。", sentenceVi: "Hãy gặp nhau vào ngày 4 tháng 4 nhé." }
    ]
  },
  {
    id: 5,
    topicId: 1,
    kanji: "五",
    on: "ゴ",
    kun: "いつ.つ",
    meaning: "Năm (5)",
    hanviet: "Ngũ",
    strokes: 4,
    radical: "二",
    radicalMeaning: "Nhị (Hai)",
    mnemonic: "Ngũ hành giao thoa giữa Trời (nét ngang trên) và Đất (nét ngang dưới).",
    visualCue: "4 nét đan nhau như chiếc ghế đẩu vững chãi.",
    decomposition: [{ part: "二", label: "Nhị (Trời & Đất)" }, { part: "𠃍", label: "Khung đan giữa" }],
    confusables: [
      { kanji: "語", hanviet: "Ngữ", meaning: "Ngôn ngữ", diffTip: "Chữ Ngữ có chữ Ngũ (五) nằm ở góc trên bên phải" },
      { kanji: "立", hanviet: "Lập", meaning: "Đứng", diffTip: "Chữ Lập có nét chấm trên đỉnh và 2 nét chấm giữa" }
    ],
    vocabItems: [
      { word: "五月", reading: "ごがつ", hanvietCompound: "NGŨ NGUYỆT", meaning: "Tháng Năm", breakdown: "五 (Năm) + 月 (Tháng)", sentenceJp: "五月はいい天気です。", sentenceVi: "Tháng Năm thời tiết rất đẹp." },
      { word: "五つ", reading: "いつつ", hanvietCompound: "NGŨ", meaning: "Năm cái", breakdown: "五 (Năm) + つ (Đếm đồ vật)", sentenceJp: "卵を五つ買いました。", sentenceVi: "Tôi đã mua năm quả trứng." },
      { word: "五日", reading: "いつか", hanvietCompound: "NGŨ NHẬT", meaning: "Mồng 5 / Năm ngày", breakdown: "五 (Năm) + 日 (Ngày)", sentenceJp: "五日は休みです。", sentenceVi: "Ngày mồng 5 là ngày nghỉ." },
      { word: "五百円", reading: "ごひゃくえん", hanvietCompound: "NGŨ BÁCH VIÊN", meaning: "500 Yên", breakdown: "五 (5) + 百 (Trăm) + 円 (Yên)", sentenceJp: "これは五百円です。", sentenceVi: "Cái này giá 500 Yên." }
    ]
  },
  {
    id: 6,
    topicId: 1,
    kanji: "六",
    on: "ロク",
    kun: "む.つ / むっ.つ",
    meaning: "Sáu",
    hanviet: "Lục",
    strokes: 4,
    radical: "八",
    radicalMeaning: "Bát (Tám)",
    mnemonic: "Đội mũ đầu (亠) và dang hai chân (八) đứng nhảy múa.",
    visualCue: "Chấm ngang trên (亠) + hai chân xoạc (八) bên dưới.",
    decomposition: [{ part: "亠", label: "Đầu (Chấm ngang)" }, { part: "八", label: "Bát (Hai chân dưới)" }],
    confusables: [
      { kanji: "八", hanviet: "Bát", meaning: "Tám", diffTip: "Chữ Bát chỉ có 2 nét dưới, không có phần mũ 亠 ở trên" },
      { kanji: "立", hanviet: "Lập", meaning: "Đứng", diffTip: "Chữ Lập có thêm nét ngang đóng đáy dưới cùng" }
    ],
    vocabItems: [
      { word: "六月", reading: "ろくがつ", hanvietCompound: "LỤC NGUYỆT", meaning: "Tháng Sáu", breakdown: "六 (Sáu) + 月 (Tháng)", sentenceJp: "六月は雨が多いです。", sentenceVi: "Tháng Sáu có nhiều mưa." },
      { word: "六つ", reading: "むっつ", hanvietCompound: "LỤC", meaning: "Sáu cái", breakdown: "六 (Sáu) + つ (Đếm đồ vật)", sentenceJp: "机が六つあります。", sentenceVi: "Có sáu cái bàn." },
      { word: "六百", reading: "ろっぴゃく", hanvietCompound: "LỤC BÁCH", meaning: "Sáu trăm (Biến âm ろっぴゃく)", breakdown: "六 (Sáu) + 百 (Trăm)", sentenceJp: "六百円の切符を買います。", sentenceVi: "Tôi mua vé 600 Yên." },
      { word: "六日", reading: "むいか", hanvietCompound: "LỤC NHẬT", meaning: "Mồng 6 / Sáu ngày", breakdown: "六 (Sáu) + 日 (Ngày)", sentenceJp: "六日に会いましょう。", sentenceVi: "Gặp nhau vào ngày mồng 6 nhé." }
    ]
  },
  {
    id: 7,
    topicId: 1,
    kanji: "七",
    on: "シチ",
    kun: "なな.つ / なな",
    meaning: "Bảy",
    hanviet: "Thất",
    strokes: 2,
    radical: "一",
    radicalMeaning: "Nhất (Một)",
    mnemonic: "Lật ngược số 7 lại sẽ thấy một nét ngang cắt qua một nét móc cong lên.",
    visualCue: "Nét ngang hơi chếch lên + nét sổ cong móc sang phải.",
    decomposition: [{ part: "一", label: "Nét ngang chéo" }, { part: "乚", label: "Nét sổ móc" }],
    confusables: [
      { kanji: "九", hanviet: "Cửu", meaning: "Chín", diffTip: "Chữ Cửu có nét phẩy đi xuống bên trái, chữ Thất sổ móc bên phải" },
      { kanji: "十", hanviet: "Thập", meaning: "Mười", diffTip: "Chữ Thập sổ thẳng đứng, không móc ngang ở đáy" }
    ],
    vocabItems: [
      { word: "七月", reading: "しちがつ", hanvietCompound: "THẤT NGUYỆT", meaning: "Tháng Bảy", breakdown: "七 (Bảy) + 月 (Tháng)", sentenceJp: "七月に海へ行きます。", sentenceVi: "Tháng Bảy tôi đi biển." },
      { word: "七つ", reading: "ななつ", hanvietCompound: "THẤT", meaning: "Bảy cái", breakdown: "七 (Bảy) + つ (Đếm đồ vật)", sentenceJp: "箱が七つあります。", sentenceVi: "Có bảy cái hộp." },
      { word: "七時", reading: "しちじ", hanvietCompound: "THẤT THỜI", meaning: "Bảy giờ", breakdown: "七 (Bảy) + 時 (Giờ)", sentenceJp: "毎朝七時に起きます。", sentenceVi: "Mỗi sáng tôi dậy lúc 7 giờ." },
      { word: "七日", reading: "なのか", hanvietCompound: "THẤT NHẬT", meaning: "Mồng 7 / Bảy ngày", breakdown: "七 (Bảy) + 日 (Ngày)", sentenceJp: "誕生日は七月七日です。", sentenceVi: "Sinh nhật tôi là ngày 7 tháng 7." }
    ]
  },
  {
    id: 8,
    topicId: 1,
    kanji: "八",
    on: "ハチ",
    kun: "や.つ / やっ.つ",
    meaning: "Tám",
    hanviet: "Bát",
    strokes: 2,
    radical: "八",
    radicalMeaning: "Bát (Tám)",
    mnemonic: "Hai nét rẽ sang hai bên như con đường mở rộng phát tài ra tám hướng (như núi Phú Sĩ).",
    visualCue: "2 nét phẩy và mác tách rời nhau ở đỉnh.",
    decomposition: [{ part: "ノ", label: "Nét phẩy trái" }, { part: "乀", label: "Nét mác phải" }],
    confusables: [
      { kanji: "人", hanviet: "Nhân", meaning: "Người", diffTip: "Chữ Nhân chạm dính nhau ở giữa, chữ Bát tách rời hẳn ở đỉnh" },
      { kanji: "入", hanviet: "Nhập", meaning: "Vào", diffTip: "Chữ Nhập có nét phải đè lên đỉnh nét trái" }
    ],
    vocabItems: [
      { word: "八月", reading: "はちがつ", hanvietCompound: "BÁT NGUYỆT", meaning: "Tháng Tám", breakdown: "八 (Tám) + 月 (Tháng)", sentenceJp: "八月は夏休みです。", sentenceVi: "Tháng Tám là kỳ nghỉ hè." },
      { word: "八つ", reading: "やっつ", hanvietCompound: "BÁT", meaning: "Tám cái", breakdown: "八 (Tám) + つ (Đếm đồ vật)", sentenceJp: "りんごが八つあります。", sentenceVi: "Có tám quả táo." },
      { word: "八百", reading: "はっぴゃく", hanvietCompound: "BÁT BÁCH", meaning: "Tám trăm (Biến âm はっぴゃく)", breakdown: "八 (Tám) + 百 (Trăm)", sentenceJp: "この本は八百円です。", sentenceVi: "Quyển sách này giá 800 Yên." },
      { word: "八日", reading: "ようか", hanvietCompound: "BÁT NHẬT", meaning: "Mồng 8 / Tám ngày", breakdown: "八 (Tám) + 日 (Ngày)", sentenceJp: "八日に出張します。", sentenceVi: "Ngày mồng 8 tôi đi công tác." }
    ]
  },
  {
    id: 9,
    topicId: 1,
    kanji: "九",
    on: "キュウ / ク",
    kun: "ここの.つ",
    meaning: "Chín",
    hanviet: "Cửu",
    strokes: 2,
    radical: "乙",
    radicalMeaning: "Ất",
    mnemonic: "Cái đuôi cong móc của hồ ly chín đuôi (Cửu vĩ hồ).",
    visualCue: "Nét phẩy xuống bên trái + nét ngang gập móc bên phải.",
    decomposition: [{ part: "ノ", label: "Nét phẩy trụ" }, { part: "乙", label: "Nét gập móc đuôi" }],
    confusables: [
      { kanji: "力", hanviet: "Lực", meaning: "Sức lực", diffTip: "Chữ Lực quặp móc xuống dưới sang trái, chữ Cửu móc ngửa lên sang phải" },
      { kanji: "七", hanviet: "Thất", meaning: "Bảy", diffTip: "Chữ Thất chỉ có nét ngang và sổ móc, không có chân phẩy trái" }
    ],
    vocabItems: [
      { word: "九月", reading: "くがつ", hanvietCompound: "CỬU NGUYỆT", meaning: "Tháng Chín (Đọc là くがつ)", breakdown: "九 (Chín) + 月 (Tháng)", sentenceJp: "九月に学校が始まります。", sentenceVi: "Trường học bắt đầu vào tháng Chín." },
      { word: "九つ", reading: "ここのつ", hanvietCompound: "CỬU", meaning: "Chín cái", breakdown: "九 (Chín) + つ (Đếm đồ vật)", sentenceJp: "飴を九つ買いました。", sentenceVi: "Tôi đã mua chín viên kẹo." },
      { word: "九時", reading: "くじ", hanvietCompound: "CỬU THỜI", meaning: "Chín giờ (Đọc là くじ)", breakdown: "九 (Chín) + 時 (Giờ)", sentenceJp: "九時に仕事が始まります。", sentenceVi: "Công việc bắt đầu lúc 9 giờ." },
      { word: "九日", reading: "ここのか", hanvietCompound: "CỬU NHẬT", meaning: "Mồng 9 / Chín ngày", breakdown: "九 (Chín) + 日 (Ngày)", sentenceJp: "九日に帰ります。", sentenceVi: "Ngày mồng 9 tôi sẽ về." }
    ]
  },
  {
    id: 10,
    topicId: 1,
    kanji: "十",
    on: "ジュウ",
    kun: "とお",
    meaning: "Mười",
    hanviet: "Thập",
    strokes: 2,
    radical: "十",
    radicalMeaning: "Thập (Mười)",
    mnemonic: "Hai bàn tay đan chữ thập tạo thành số 10 tròn trịa.",
    visualCue: "Dấu cộng (+) cân đối: 1 nét ngang, 1 nét sổ dọc.",
    decomposition: [{ part: "一", label: "Nét ngang" }, { part: "丨", label: "Nét sổ dọc" }],
    confusables: [
      { kanji: "千", hanviet: "Thiên", meaning: "Nghìn", diffTip: "Chữ Thiên có thêm nét phẩy trên đỉnh chữ Thập" },
      { kanji: "土", hanviet: "Thổ", meaning: "Đất", diffTip: "Chữ Thổ có thêm nét ngang mặt đất ở dưới chân" }
    ],
    vocabItems: [
      { word: "十月", reading: "じゅうがつ", hanvietCompound: "THẬP NGUYỆT", meaning: "Tháng Mười", breakdown: "十 (Mười) + 月 (Tháng)", sentenceJp: "十月は涼しいです。", sentenceVi: "Tháng Mười thời tiết mát mẻ." },
      { word: "十分", reading: "じゅっぷん", hanvietCompound: "THẬP PHÂN", meaning: "10 phút / Đầy đủ", breakdown: "十 (Mười) + 分 (Phút)", sentenceJp: "バスで十分かかります。", sentenceVi: "Đi xe buýt mất 10 phút." },
      { word: "十日", reading: "とおか", hanvietCompound: "THẬP NHẬT", meaning: "Mồng 10 / Mười ngày", breakdown: "十 (Mười) + 日 (Ngày)", sentenceJp: "十日に試験があります。", sentenceVi: "Ngày mồng 10 có kỳ thi." },
      { word: "十人", reading: "じゅうにん", hanvietCompound: "THẬP NHÂN", meaning: "Mười người", breakdown: "十 (Mười) + 人 (Người)", sentenceJp: "教室に十人います。", sentenceVi: "Trong lớp có mười người." }
    ]
  },
  {
    id: 11,
    topicId: 1,
    kanji: "百",
    on: "ヒャク",
    kun: "もも",
    meaning: "Trăm (100)",
    hanviet: "Bách",
    strokes: 6,
    radical: "白",
    radicalMeaning: "Bạch (Trắng)",
    mnemonic: "Một (一) tờ giấy Trắng (白) ghi con số Một Trăm (百).",
    visualCue: "Chữ Nhất (一) đội trên đầu chữ Bạch (白).",
    decomposition: [{ part: "一", label: "Nhất (Một)" }, { part: "白", label: "Bạch (Trắng)" }],
    confusables: [
      { kanji: "白", hanviet: "Bạch", meaning: "Trắng", diffTip: "Chữ Bạch không có nét ngang dài (一) ở trên cùng" },
      { kanji: "日", hanviet: "Nhật", meaning: "Ngày", diffTip: "Chữ Nhật chỉ có khung chữ nhật, không có phần đỉnh" }
    ],
    vocabItems: [
      { word: "百円", reading: "ひゃくえん", hanvietCompound: "BÁCH VIÊN", meaning: "100 Yên", breakdown: "百 (Trăm) + 円 (Yên)", sentenceJp: "百円ショップで買いました。", sentenceVi: "Tôi đã mua ở cửa hàng đồng giá 100 Yên." },
      { word: "三百", reading: "さんびゃく", hanvietCompound: "TAM BÁCH", meaning: "300 (Biến âm さんびゃく)", breakdown: "三 (Ba) + 百 (Trăm)", sentenceJp: "三百円のコーヒーを飲みます。", sentenceVi: "Tôi uống ly cà phê 300 Yên." },
      { word: "六百", reading: "ろっぴゃく", hanvietCompound: "LỤC BÁCH", meaning: "600 (Biến âm ろっぴゃく)", breakdown: "六 (Sáu) + 百 (Trăm)", sentenceJp: "全部で六百円です。", sentenceVi: "Tổng cộng là 600 Yên." },
      { word: "八百屋", reading: "やおや", hanvietCompound: "BÁT BÁCH ỐC", meaning: "Cửa hàng rau củ quả", breakdown: "八百 (Trăm thứ) + 屋 (Cửa tiệm)", sentenceJp: "八百屋で野菜を買います。", sentenceVi: "Tôi mua rau ở tiệm rau củ." }
    ]
  },
  {
    id: 12,
    topicId: 1,
    kanji: "千",
    on: "セン",
    kun: "ち",
    meaning: "Nghìn (1000)",
    hanviet: "Thiên",
    strokes: 3,
    radical: "十",
    radicalMeaning: "Thập (Mười)",
    mnemonic: "Chữ Thập (十 - 10) đội thêm chiếc mũ phẩy (ノ) trên đỉnh là tăng gấp trăm lần thành Một Nghìn (千).",
    visualCue: "Nét phẩy nghiêng trên đầu chữ Thập (十).",
    decomposition: [{ part: "ノ", label: "Nét phẩy trên" }, { part: "十", label: "Thập (Mười)" }],
    confusables: [
      { kanji: "十", hanviet: "Thập", meaning: "Mười", diffTip: "Chữ Thập không có nét phẩy nghiêng trên đầu" },
      { kanji: "土", hanviet: "Thổ", meaning: "Đất", diffTip: "Chữ Thổ có nét ngang dưới đáy, không phải nét phẩy trên đỉnh" }
    ],
    vocabItems: [
      { word: "千円", reading: "せんえん", hanvietCompound: "THIÊN VIÊN", meaning: "1.000 Yên", breakdown: "千 (Nghìn) + 円 (Yên)", sentenceJp: "ランチは千円でした。", sentenceVi: "Bữa trưa có giá 1.000 Yên." },
      { word: "三千", reading: "さんぜん", hanvietCompound: "TAM THIÊN", meaning: "3.000 (Biến âm さんぜん)", breakdown: "三 (Ba) + 千 (Nghìn)", sentenceJp: "この靴は三千円です。", sentenceVi: "Đôi giày này giá 3.000 Yên." },
      { word: "八千", reading: "はっせん", hanvietCompound: "BÁT THIÊN", meaning: "8.000 (Biến âm はっせん)", breakdown: "八 (Tám) + 千 (Nghìn)", sentenceJp: "八千円払いました。", sentenceVi: "Tôi đã trả 8.000 Yên." },
      { word: "千葉", reading: "ちば", hanvietCompound: "THIÊN DIỆP", meaning: "Tỉnh Chiba", breakdown: "千 (Nghìn) + 葉 (Lá cây)", sentenceJp: "千葉に住んでいます。", sentenceVi: "Tôi đang sống ở Chiba." }
    ]
  },
  {
    id: 13,
    topicId: 1,
    kanji: "万",
    on: "マン / バン",
    kun: "よろず",
    meaning: "Vạn (10.000)",
    hanviet: "Vạn",
    strokes: 3,
    radical: "一",
    radicalMeaning: "Nhất (Một)",
    mnemonic: "Một (一) nhát kiếm xoay vòng quét sạch Vạn (10.000) quân.",
    visualCue: "Nét ngang trên cùng + chân móc và nét phẩy xuống.",
    decomposition: [{ part: "一", label: "Nhất (Một)" }, { part: "勹", label: "Thân móc cong" }],
    confusables: [
      { kanji: "方", hanviet: "Phương", meaning: "Phương hướng", diffTip: "Chữ Phương có thêm 1 dấu chấm trên đỉnh nét ngang" },
      { kanji: "力", hanviet: "Lực", meaning: "Sức lực", diffTip: "Chữ Lực có nét sổ phẩy đâm xuyên lên trên nét ngang" }
    ],
    vocabItems: [
      { word: "一万円", reading: "いちまんえん", hanvietCompound: "NHẤT VẠN VIÊN", meaning: "10.000 Yên (1 Man)", breakdown: "一 (Một) + 万 (Vạn) + 円 (Yên)", sentenceJp: "銀行で一万円おろしました。", sentenceVi: "Tôi đã rút 10.000 Yên ở ngân hàng." },
      { word: "百万", reading: "ひゃくまん", hanvietCompound: "BÁCH VẠN", meaning: "Một triệu (100 Vạn)", breakdown: "百 (Trăm) + 万 (Vạn)", sentenceJp: "人口は百万人です。", sentenceVi: "Dân số là 1 triệu người." },
      { word: "万年筆", reading: "まんねんひつ", hanvietCompound: "VẠN NIÊN BÚT", meaning: "Bút máy", breakdown: "万年 (Vạn năm) + 筆 (Bút)", sentenceJp: "父に万年筆をもらいました。", sentenceVi: "Tôi được bố tặng cây bút máy." }
    ]
  },
  {
    id: 14,
    topicId: 1,
    kanji: "円",
    on: "エン",
    kun: "まる.い",
    meaning: "Yên (Tiền Nhật), Tròn",
    hanviet: "Viên",
    strokes: 4,
    radical: "冂",
    radicalMeaning: "Quynh (Khung bao ngoài)",
    mnemonic: "Khung quầy ngân hàng (冂) có song sắt chữ T ở giữa bảo vệ những đồng xu Yên tròn trịa.",
    visualCue: "Khung cổng vuông có nét sổ giữa ở nửa trên và nét ngang chắn ngang.",
    decomposition: [{ part: "冂", label: "Quynh (Khung bao)" }, { part: "丄", label: "Vách ngăn đồng xu" }],
    confusables: [
      { kanji: "月", hanviet: "Nguyệt", meaning: "Tháng", diffTip: "Chữ Nguyệt có 2 nét ngang bên trong và không có nét sổ giữa" },
      { kanji: "内", hanviet: "Nội", meaning: "Bên trong", diffTip: "Chữ Nội có chữ Nhân (人) ở giữa thay vì nét sổ và ngang" }
    ],
    vocabItems: [
      { word: "百円", reading: "ひゃくえん", hanvietCompound: "BÁCH VIÊN", meaning: "100 Yên", breakdown: "百 (Trăm) + 円 (Yên)", sentenceJp: "百円玉がありますか。", sentenceVi: "Bạn có đồng xu 100 Yên không?" },
      { word: "千円", reading: "せんえん", hanvietCompound: "THIÊN VIÊN", meaning: "1.000 Yên", breakdown: "千 (Nghìn) + 円 (Yên)", sentenceJp: "千円札をください。", sentenceVi: "Cho tôi tờ tiền 1.000 Yên." },
      { word: "円い", reading: "まるい", hanvietCompound: "VIÊN", meaning: "Hình tròn", breakdown: "円 (Viên - Tròn) + い", sentenceJp: "月が円くてきれいです。", sentenceVi: "Mặt trăng tròn và đẹp." }
    ]
  },

  // ===================== CHỦ ĐỀ 2: THỜI GIAN & LỊCH (IDs 15-26) =====================
  {
    id: 15,
    topicId: 2,
    kanji: "年",
    on: "ネン",
    kun: "とし",
    meaning: "Năm (Niên)",
    hanviet: "Niên",
    strokes: 6,
    radical: "干",
    radicalMeaning: "Can",
    mnemonic: "Người nông dân (𠂉) gánh cây lúa chín sau một Năm (年) thu hoạch mùa màng.",
    visualCue: "Mũ nhân nằm (𠂉) ở trên + 3 tầng ngang và trục dọc xuyên xuống.",
    decomposition: [{ part: "𠂉", label: "Nhân nằm (Người)" }, { part: "干", label: "Khung bông lúa" }],
    confusables: [
      { kanji: "午", hanviet: "Ngọ", meaning: "Buổi trưa", diffTip: "Chữ Ngọ chỉ có 4 nét gọn, không có nét sổ nhỏ ở tầng giữa như chữ Niên" },
      { kanji: "牛", hanviet: "Ngưu", meaning: "Con bò", diffTip: "Chữ Ngưu có nét sổ đâmทะลุ lên đỉnh đầu như sừng bò" }
    ],
    vocabItems: [
      { word: "今年", reading: "ことし", hanvietCompound: "KIM NIÊN", meaning: "Năm nay (Đọc đặc biệt ことし)", breakdown: "今 (Nay) + 年 (Năm)", sentenceJp: "今年は日本へ行きます。", sentenceVi: "Năm nay tôi sẽ đi Nhật." },
      { word: "来年", reading: "らいねん", hanvietCompound: "LAI NIÊN", meaning: "Năm sau", breakdown: "来 (Đến) + 年 (Năm)", sentenceJp: "来年大学に入ります。", sentenceVi: "Năm sau tôi vào đại học." },
      { word: "去年", reading: "きょねん", hanvietCompound: "KHỨ NIÊN", meaning: "Năm ngoái", breakdown: "去 (Qua) + 年 (Năm)", sentenceJp: "去年京都へ行きました。", sentenceVi: "Năm ngoái tôi đã đi Kyoto." },
      { word: "毎年", reading: "まいとし / まいねん", hanvietCompound: "MỖI NIÊN", meaning: "Mỗi năm / Hàng năm", breakdown: "毎 (Mỗi) + 年 (Năm)", sentenceJp: "毎年旅行します。", sentenceVi: "Mỗi năm tôi đều đi du lịch." }
    ]
  },
  {
    id: 16,
    topicId: 2,
    kanji: "月",
    on: "ゲツ / ガツ",
    kun: "つき",
    meaning: "Tháng, Mặt trăng",
    hanviet: "Nguyệt",
    strokes: 4,
    radical: "月",
    radicalMeaning: "Nguyệt (Mặt trăng)",
    mnemonic: "Hình dáng vầng trăng khuyết có hai đám mây vắt ngang và hai chân buông xuống.",
    visualCue: "Khung cao hẹp, 2 nét ngang giữa, dưới đáy mở và có 2 chân.",
    decomposition: [{ part: "月", label: "Nguyệt (Vầng trăng khuyết)" }],
    confusables: [
      { kanji: "日", hanviet: "Nhật", meaning: "Ngày / Mặt trời", diffTip: "Chữ Nhật đóng kín đáy và chỉ có 1 vạch ngang giữa" },
      { kanji: "目", hanviet: "Mục", meaning: "Mắt", diffTip: "Chữ Mục đóng kín đáy hình chữ nhật, còn Nguyệt hở chân dưới" }
    ],
    vocabItems: [
      { word: "今月", reading: "こんげつ", hanvietCompound: "KIM NGUYỆT", meaning: "Tháng này", breakdown: "今 (Nay) + 月 (Tháng)", sentenceJp: "今月はとても忙しいです。", sentenceVi: "Tháng này rất bận." },
      { word: "来月", reading: "らいげつ", hanvietCompound: "LAI NGUYỆT", meaning: "Tháng sau", breakdown: "来 (Tới) + 月 (Tháng)", sentenceJp: "来月日本へ帰ります。", sentenceVi: "Tháng sau tôi về Nhật." },
      { word: "先月", reading: "せんげつ", hanvietCompound: "TIÊN NGUYỆT", meaning: "Tháng trước", breakdown: "先 (Trước) + 月 (Tháng)", sentenceJp: "先月パソコンを買いました。", sentenceVi: "Tháng trước tôi đã mua máy tính." },
      { word: "月曜日", reading: "げつようび", hanvietCompound: "NGUYỆT DIỆU NHẬT", meaning: "Thứ Hai", breakdown: "月 (Trăng) + 曜日 (Ngày trong tuần)", sentenceJp: "月曜日に会議があります。", sentenceVi: "Thứ Hai có cuộc họp." }
    ]
  },
  {
    id: 17,
    topicId: 2,
    kanji: "日",
    on: "ニチ / ジツ",
    kun: "ひ / -び / -か",
    meaning: "Ngày, Mặt trời",
    hanviet: "Nhật",
    strokes: 4,
    radical: "日",
    radicalMeaning: "Nhật (Mặt trời)",
    mnemonic: "Hình mặt trời tỏa sáng với một vạch mây ngang ở chính giữa.",
    visualCue: "Khung chữ nhật kín 4 cạnh, bên trong có đúng 1 nét ngang.",
    decomposition: [{ part: "囗", label: "Vòng mặt trời" }, { part: "一", label: "Vạch tâm mặt trời" }],
    confusables: [
      { kanji: "目", hanviet: "Mục", meaning: "Mắt", diffTip: "Chữ Mục có 2 nét ngang bên trong, chữ Nhật chỉ có 1 nét" },
      { kanji: "白", hanviet: "Bạch", meaning: "Trắng", diffTip: "Chữ Bạch có thêm nét phẩy nhỏ trên đỉnh chữ Nhật" }
    ],
    vocabItems: [
      { word: "毎日", reading: "まいにち", hanvietCompound: "MỖI NHẬT", meaning: "Mỗi ngày", breakdown: "毎 (Mỗi) + 日 (Ngày)", sentenceJp: "毎日日本語を勉強します。", sentenceVi: "Mỗi ngày tôi đều học tiếng Nhật." },
      { word: "今日", reading: "きょう", hanvietCompound: "KIM NHẬT", meaning: "Hôm nay (Đọc đặc biệt きょう)", breakdown: "今 (Nay) + 日 (Ngày)", sentenceJp: "今日はいい天気ですね。", sentenceVi: "Hôm nay thời tiết đẹp nhỉ." },
      { word: "休日", reading: "きゅうじつ", hanvietCompound: "HƯU NHẬT", meaning: "Ngày nghỉ", breakdown: "休 (Nghỉ) + 日 (Ngày)", sentenceJp: "休日は家で本を読みます。", sentenceVi: "Ngày nghỉ tôi đọc sách ở nhà." },
      { word: "日曜日", reading: "にちようび", hanvietCompound: "NHẬT DIỆU NHẬT", meaning: "Chủ nhật", breakdown: "日 (Mặt trời) + 曜日 (Thứ)", sentenceJp: "日曜日はどこも行きません。", sentenceVi: "Chủ nhật tôi không đi đâu cả." }
    ]
  },
  {
    id: 18,
    topicId: 2,
    kanji: "時",
    on: "ジ",
    kun: "とき",
    meaning: "Giờ, Thời gian",
    hanviet: "Thời",
    strokes: 10,
    radical: "日",
    radicalMeaning: "Nhật (Mặt trời)",
    mnemonic: "Nhìn bóng Mặt trời (日) chiếu lên ngôi Chùa (寺) để biết mấy Giờ (時).",
    visualCue: "Bên trái là Mặt trời (日), bên phải là ngôi Chùa (寺 = 土 + 寸).",
    decomposition: [{ part: "日", label: "Nhật (Mặt trời)" }, { part: "土", label: "Thổ (Đất)" }, { part: "寸", label: "Thốn (Tấc/Chùa)" }],
    confusables: [
      { kanji: "待", hanviet: "Đãi", meaning: "Chờ đợi", diffTip: "Chữ Đãi (Chờ) có bộ Xích (彳- bước chân) bên trái thay vì bộ Nhật (日)" },
      { kanji: "持", hanviet: "Trì", meaning: "Cầm / Mang", diffTip: "Chữ Trì (Cầm) có bộ Thủ (扌- cái tay) bên trái" }
    ],
    vocabItems: [
      { word: "時間", reading: "じかん", hanvietCompound: "THỜI GIAN", meaning: "Thời gian / Tiếng đồng hồ", breakdown: "時 (Thời) + 間 (Gian)", sentenceJp: "時間がありません。", sentenceVi: "Không có thời gian." },
      { word: "時計", reading: "とけい", hanvietCompound: "THỜI KẾ", meaning: "Đồng hồ", breakdown: "時 (Giờ) + 計 (Đo đếm)", sentenceJp: "新しい時計を買いました。", sentenceVi: "Tôi đã mua chiếc đồng hồ mới." },
      { word: "一時", reading: "いちじ", hanvietCompound: "NHẤT THỜI", meaning: "1 giờ", breakdown: "一 (Một) + 時 (Giờ)", sentenceJp: "一時に昼ごはんを食べます。", sentenceVi: "Tôi ăn trưa lúc 1 giờ." },
      { word: "時々", reading: "ときどき", hanvietCompound: "THỜI THỜI", meaning: "Thỉnh thoảng", breakdown: "時 (Thời) + 々 (Dấu lặp)", sentenceJp: "時々図書館へ行きます。", sentenceVi: "Thỉnh thoảng tôi đến thư viện." }
    ]
  },
  {
    id: 19,
    topicId: 2,
    kanji: "分",
    on: "ブン / フン / プン",
    kun: "わ.かる / わ.ける",
    meaning: "Phút, Chia ra, Hiểu",
    hanviet: "Phân",
    strokes: 4,
    radical: "刀",
    radicalMeaning: "Đao (Con dao)",
    mnemonic: "Dùng con Dao (刀) cắt một vật tách làm hai bên (八) để Phân chia và Hiểu rõ.",
    visualCue: "Phía trên là bộ Bát (八 - tách đôi), phía dưới là bộ Đao (刀 - con dao).",
    decomposition: [{ part: "八", label: "Bát (Tách làm hai)" }, { part: "刀", label: "Đao (Con dao)" }],
    confusables: [
      { kanji: "切", hanviet: "Thiết", meaning: "Cắt", diffTip: "Chữ Thiết ghép chữ Thất (七) với bộ Đao (刀) ở trái-phải" },
      { kanji: "公", hanviet: "Công", meaning: "Công cộng", diffTip: "Chữ Công phía dưới là bộ Khư (厶) chứ không phải con dao (刀)" }
    ],
    vocabItems: [
      { word: "五分", reading: "ごふん", hanvietCompound: "NGŨ PHÂN", meaning: "5 phút", breakdown: "五 (Năm) + 分 (Phút)", sentenceJp: "あと五分で着きます。", sentenceVi: "Còn 5 phút nữa là tới nơi." },
      { word: "半分", reading: "はんぶん", hanvietCompound: "BÁN PHÂN", meaning: "Một nửa", breakdown: "半 (Nửa) + 分 (Phần)", sentenceJp: "ケーキを半分食べました。", sentenceVi: "Tôi đã ăn một nửa chiếc bánh." },
      { word: "自分", reading: "じぶん", hanvietCompound: "TỰ PHÂN", meaning: "Bản thân mình", breakdown: "自 (Tự) + 分 (Phân)", sentenceJp: "自分の部屋を掃除します。", sentenceVi: "Tôi dọn dẹp phòng của bản thân." },
      { word: "分かる", reading: "わかる", hanvietCompound: "PHÂN", meaning: "Hiểu / Nắm được", breakdown: "分 (Phân tích) + かる", sentenceJp: "日本語が少し分かります。", sentenceVi: "Tôi hiểu một chút tiếng Nhật." }
    ]
  },
  {
    id: 20,
    topicId: 2,
    kanji: "半",
    on: "ハン",
    kun: "なか.ば",
    meaning: "Một nửa (Rưỡi)",
    hanviet: "Bán",
    strokes: 5,
    radical: "十",
    radicalMeaning: "Thập (Mười)",
    mnemonic: "Một nét sổ dọc bổ chính giữa chia hai chấm và hai vạch ngang thành hai Nửa (半) bằng nhau.",
    visualCue: "2 chấm đối xứng trên đầu + 2 nét ngang + 1 nét sổ dọc bổ đôi chính giữa.",
    decomposition: [{ part: "丷", label: "Hai chấm tách đôi" }, { part: "二", label: "Hai vạch ngang" }, { part: "丨", label: "Trục bổ đôi" }],
    confusables: [
      { kanji: "羊", hanviet: "Dương", meaning: "Con cừu", diffTip: "Chữ Dương có 3 nét ngang và nét sổ không đâm xuyên xuống sâu" },
      { kanji: "平", hanviet: "Bình", meaning: "Bằng phẳng", diffTip: "Chữ Bình có thêm nét ngang trên cùng trên đầu 2 dấu chấm" }
    ],
    vocabItems: [
      { word: "半分", reading: "はんぶん", hanvietCompound: "BÁN PHÂN", meaning: "Một nửa", breakdown: "半 (Nửa) + 分 (Phần)", sentenceJp: "りんごを半分に切ります。", sentenceVi: "Cắt quả táo làm hai nửa." },
      { word: "八時半", reading: "はちじはん", hanvietCompound: "BÁT THỜI BÁN", meaning: "8 giờ rưỡi", breakdown: "八時 (8 giờ) + 半 (Rưỡi)", sentenceJp: "八時半に家を出ます。", sentenceVi: "Tôi ra khỏi nhà lúc 8 giờ rưỡi." },
      { word: "半年", reading: "はんとし", hanvietCompound: "BÁN NIÊN", meaning: "Nửa năm", breakdown: "半 (Nửa) + 年 (Năm)", sentenceJp: "日本に来て半年になります。", sentenceVi: "Tôi đến Nhật đã được nửa năm." },
      { word: "半日", reading: "はんにち", hanvietCompound: "BÁN NHẬT", meaning: "Nửa ngày", breakdown: "半 (Nửa) + 日 (Ngày)", sentenceJp: "半日仕事をして休みました。", sentenceVi: "Tôi làm việc nửa ngày rồi nghỉ." }
    ]
  },
  {
    id: 21,
    topicId: 2,
    kanji: "毎",
    on: "マイ",
    kun: "ごと",
    meaning: "Mỗi, Hàng (ngày/tháng)",
    hanviet: "Mỗi",
    strokes: 6,
    radical: "毋",
    radicalMeaning: "Vô / Mẫu (Mẹ)",
    mnemonic: "Người Mẹ (母) đội nón (𠂉) tần tảo thức dậy làm việc Mỗi (毎) ngày.",
    visualCue: "Mũ nhân nằm (𠂉) trên đầu chữ Mẫu (母 có nét sổ giữa).",
    decomposition: [{ part: "𠂉", label: "Nhân nằm (Chiếc nón)" }, { part: "母", label: "Mẫu (Người mẹ)" }],
    confusables: [
      { kanji: "母", hanviet: "Mẫu", meaning: "Mẹ", diffTip: "Chữ Mẫu không có phần mũ (𠂉) đội ở trên đỉnh" },
      { kanji: "海", hanviet: "Hải", meaning: "Biển", diffTip: "Chữ Hải có thêm bộ Thủy (氵- 3 giọt nước) ở bên trái chữ Mỗi" }
    ],
    vocabItems: [
      { word: "毎日", reading: "まいにち", hanvietCompound: "MỖI NHẬT", meaning: "Mỗi ngày", breakdown: "毎 (Mỗi) + 日 (Ngày)", sentenceJp: "毎日新聞を読みます。", sentenceVi: "Mỗi ngày tôi đều đọc báo." },
      { word: "毎週", reading: "まいしゅう", hanvietCompound: "MỖI TUẦN", meaning: "Mỗi tuần / Hàng tuần", breakdown: "毎 (Mỗi) + 週 (Tuần)", sentenceJp: "毎週日曜日にテニスをします。", sentenceVi: "Mỗi tuần vào Chủ nhật tôi chơi tennis." },
      { word: "毎月", reading: "まいつき", hanvietCompound: "MỖI NGUYỆT", meaning: "Mỗi tháng / Hàng tháng", breakdown: "毎 (Mỗi) + 月 (Tháng)", sentenceJp: "毎月本を二冊買います。", sentenceVi: "Mỗi tháng tôi mua 2 cuốn sách." },
      { word: "毎朝", reading: "まいあさ", hanvietCompound: "MỖI TRIỀU", meaning: "Mỗi sáng", breakdown: "毎 (Mỗi) + 朝 (Buổi sáng)", sentenceJp: "毎朝六時に起きます。", sentenceVi: "Mỗi sáng tôi thức dậy lúc 6 giờ." }
    ]
  },
  {
    id: 22,
    topicId: 2,
    kanji: "今",
    on: "コン / キン",
    kun: "いま",
    meaning: "Bây giờ, Hiện tại",
    hanviet: "Kim",
    strokes: 4,
    radical: "人",
    radicalMeaning: "Nhân (Người)",
    mnemonic: "Dưới mái nhà (人), chiếc kim đồng hồ gập lại chỉ đúng khoảnh khắc Bây giờ (今).",
    visualCue: "Mái chữ Nhân (人) ở trên + 1 nét ngang nhỏ và nét ngang gập dưới đáy.",
    decomposition: [{ part: "人", label: "Nhân (Mái che)" }, { part: "一", label: "Nhất (Vạch hiện tại)" }, { part: "𠃍", label: "Nét gập kim đồng hồ" }],
    confusables: [
      { kanji: "会", hanviet: "Hội", meaning: "Gặp gỡ", diffTip: "Chữ Hội có phần dưới là đám mây (云) khép kín hơn chữ Kim" },
      { kanji: "金", hanviet: "Kim", meaning: "Vàng / Tiền", diffTip: "Chữ Kim (Vàng) có bộ Vương và 2 hạt vàng bên dưới mái" }
    ],
    vocabItems: [
      { word: "今", reading: "いま", hanvietCompound: "KIM", meaning: "Bây giờ", breakdown: "今 (Kim - Hiện tại)", sentenceJp: "今、何時ですか。", sentenceVi: "Bây giờ là mấy giờ?" },
      { word: "今日", reading: "きょう", hanvietCompound: "KIM NHẬT", meaning: "Hôm nay", breakdown: "今 (Nay) + 日 (Ngày)", sentenceJp: "今日はとても暑いです。", sentenceVi: "Hôm nay trời rất nóng." },
      { word: "今週", reading: "こんしゅう", hanvietCompound: "KIM TUẦN", meaning: "Tuần này", breakdown: "今 (Nay) + 週 (Tuần)", sentenceJp: "今週はテストがあります。", sentenceVi: "Tuần này có bài kiểm tra." },
      { word: "今朝", reading: "けさ", hanvietCompound: "KIM TRIỀU", meaning: "Sáng nay (Đọc đặc biệt けさ)", breakdown: "今 (Nay) + 朝 (Sáng)", sentenceJp: "今朝パンを食べました。", sentenceVi: "Sáng nay tôi đã ăn bánh mì." }
    ]
  },
  {
    id: 23,
    topicId: 2,
    kanji: "先",
    on: "セン",
    kun: "さき",
    meaning: "Trước, Tiên phong",
    hanviet: "Tiên",
    strokes: 6,
    radical: "儿",
    radicalMeaning: "Nhân nhi (Đôi chân)",
    mnemonic: "Người có đôi chân (儿) bước trên mặt đất (土) đi lên phía Trước (先) dẫn đường.",
    visualCue: "Phía trên là chữ Thổ có nét phẩy (𠂉+土), phía dưới là đôi chân (儿).",
    decomposition: [{ part: "𠂉", label: "Nét phẩy dẫn đầu" }, { part: "土", label: "Thổ (Mặt đất)" }, { part: "儿", label: "Nhân nhi (Đôi chân bước)" }],
    confusables: [
      { kanji: "生", hanviet: "Sinh", meaning: "Sống / Sinh", diffTip: "Chữ Sinh dưới đáy là nét ngang liền mặt đất, còn chữ Tiên dưới đáy là 2 chân (儿)" },
      { kanji: "洗", hanviet: "Tẩy", meaning: "Rửa / Giặt", diffTip: "Chữ Tẩy có thêm 3 giọt nước (氵) ở bên trái chữ Tiên" }
    ],
    vocabItems: [
      { word: "先生", reading: "せんせい", hanvietCompound: "TIÊN SINH", meaning: "Thầy / Cô giáo", breakdown: "先 (Sinh ra trước) + 生 (Người sống)", sentenceJp: "山先生は日本語の先生です。", sentenceVi: "Thầy Sơn là giáo viên tiếng Nhật." },
      { word: "先週", reading: "せんしゅう", hanvietCompound: "TIÊN TUẦN", meaning: "Tuần trước", breakdown: "先 (Trước) + 週 (Tuần)", sentenceJp: "先週大阪へ行きました。", sentenceVi: "Tuần trước tôi đã đi Osaka." },
      { word: "先月", reading: "せんげつ", hanvietCompound: "TIÊN NGUYỆT", meaning: "Tháng trước", breakdown: "先 (Trước) + 月 (Tháng)", sentenceJp: "先月日本へ来ました。", sentenceVi: "Tháng trước tôi đã đến Nhật." },
      { word: "お先に", reading: "おさきに", hanvietCompound: "TIÊN", meaning: "Xin phép về trước", breakdown: "お + 先 (Trước) + に", sentenceJp: "お先に失礼します。", sentenceVi: "Tôi xin phép về trước ạ." }
    ]
  },
  {
    id: 24,
    topicId: 2,
    kanji: "来",
    on: "ライ",
    kun: "く.る / き.ます / こ.ない",
    meaning: "Đến, Tương lai (Tuần/Tháng sau)",
    hanviet: "Lai",
    strokes: 7,
    radical: "木",
    radicalMeaning: "Mộc (Cây)",
    mnemonic: "Cây lúa mì (木) trổ hai bông hạt (丷) báo hiệu mùa màng sắp Đến (来).",
    visualCue: "Chữ Mộc (木) có thêm nét ngang trên và 2 dấu chấm hai bên.",
    decomposition: [{ part: "一", label: "Nét ngang trên" }, { part: "丷", label: "Hai bông lúa" }, { part: "木", label: "Mộc (Cây)" }],
    confusables: [
      { kanji: "米", hanviet: "Mễ", meaning: "Gạo", diffTip: "Chữ Mễ không có nét ngang trên cùng trên đầu 2 dấu chấm" },
      { kanji: "本", hanviet: "Bổn", meaning: "Sách", diffTip: "Chữ Bổn chỉ là chữ Mộc có 1 vạch dưới gốc, không có 2 chấm trên" }
    ],
    vocabItems: [
      { word: "来る", reading: "くる", hanvietCompound: "LAI", meaning: "Đến (Động từ nhóm 3)", breakdown: "来 (Đến) + る", sentenceJp: "友だちが家へ来ます。", sentenceVi: "Bạn tôi sẽ đến nhà." },
      { word: "来週", reading: "らいしゅう", hanvietCompound: "LAI TUẦN", meaning: "Tuần sau", breakdown: "来 (Tới) + 週 (Tuần)", sentenceJp: "来週テストがあります。", sentenceVi: "Tuần sau có bài kiểm tra." },
      { word: "来月", reading: "らいげつ", hanvietCompound: "LAI NGUYỆT", meaning: "Tháng sau", breakdown: "来 (Tới) + 月 (Tháng)", sentenceJp: "来月北海道へ行きます。", sentenceVi: "Tháng sau tôi đi Hokkaido." },
      { word: "来年", reading: "らいねん", hanvietCompound: "LAI NIÊN", meaning: "Năm sau", breakdown: "来 (Tới) + 年 (Năm)", sentenceJp: "来年日本へ留学します。", sentenceVi: "Năm sau tôi đi du học Nhật Bản." }
    ]
  },
  {
    id: 25,
    topicId: 2,
    kanji: "前",
    on: "ゼン",
    kun: "まえ",
    meaning: "Phía trước, Trước đây",
    hanviet: "Tiền",
    strokes: 9,
    radical: "刂",
    radicalMeaning: "Đao (Con dao)",
    mnemonic: "Đứng dưới mái hiên, tay phải cầm dao (刂) cắt thịt đặt lên thớt (月) ở ngay Trước mặt (前).",
    visualCue: "Phía trên là 2 sừng + nét ngang, dưới trái là bộ Nguyệt (月), dưới phải là bộ Đao (刂).",
    decomposition: [{ part: "䒑", label: "Đầu mái trước" }, { part: "月", label: "Nhục/Nguyệt (Miếng thịt)" }, { part: "刂", label: "Đao đứng (Con dao)" }],
    confusables: [
      { kanji: "後", hanviet: "Hậu", meaning: "Phía sau", diffTip: "Chữ Hậu có bộ Xích (彳- bước chân) bên trái, trái nghĩa với Tiền" }
    ],
    vocabItems: [
      { word: "名前", reading: "なまえ", hanvietCompound: "DANH TIỀN", meaning: "Tên", breakdown: "名 (Danh) + 前 (Tiền)", sentenceJp: "お名前は何ですか。", sentenceVi: "Tên của bạn là gì?" },
      { word: "午前", reading: "ごぜん", hanvietCompound: "NGỌ TIỀN", meaning: "Buổi sáng (Trước 12h trưa)", breakdown: "午 (Trưa) + 前 (Trước)", sentenceJp: "午前九時に始まります。", sentenceVi: "Bắt đầu lúc 9 giờ sáng." },
      { word: "前", reading: "まえ", hanvietCompound: "TIỀN", meaning: "Phía trước", breakdown: "前 (Tiền - Trước)", sentenceJp: "駅の前で会いましょう。", sentenceVi: "Hãy gặp nhau ở phía trước nhà ga nhé." },
      { word: "三日前", reading: "みっかまえ", hanvietCompound: "TAM NHẬT TIỀN", meaning: "3 ngày trước", breakdown: "三日 (3 ngày) + 前 (Trước)", sentenceJp: "三日前に日本へ来ました。", sentenceVi: "Tôi đã đến Nhật 3 ngày trước." }
    ]
  },
  {
    id: 26,
    topicId: 2,
    kanji: "後",
    on: "ゴ / コウ",
    kun: "あと / うし.ろ",
    meaning: "Phía sau, Sau đó",
    hanviet: "Hậu",
    strokes: 9,
    radical: "彳",
    radicalMeaning: "Xích (Bước chân)",
    mnemonic: "Bước chân (彳) bị vướng sợi tơ nhỏ (幺) nên lê bước(夂) tụt lại Phía sau (後).",
    visualCue: "Bên trái là bước chân (彳), bên phải trên là sợi tơ (幺), dưới là bước chân chậm (夂).",
    decomposition: [{ part: "彳", label: "Xích (Bước chân)" }, { part: "幺", label: "Yêu (Sợi tơ nhỏ)" }, { part: "夂", label: "Truy (Bước chậm theo sau)" }],
    confusables: [
      { kanji: "行", hanviet: "Hành", meaning: "Đi", diffTip: "Chữ Hành bên phải chỉ có 3 nét đơn giản, còn chữ Hậu bên phải có bộ Tơ + Truy" },
      { kanji: "待", hanviet: "Đãi", meaning: "Chờ", diffTip: "Chữ Đãi bên phải là ngôi chùa (寺), còn Hậu bên phải là sợi tơ và bước chân" }
    ],
    vocabItems: [
      { word: "午後", reading: "ごご", hanvietCompound: "NGỌ HẬU", meaning: "Buổi chiều (Sau 12h trưa)", breakdown: "午 (Trưa) + 後 (Sau)", sentenceJp: "午後から雨が降ります。", sentenceVi: "Từ buổi chiều trời sẽ mưa." },
      { word: "後ろ", reading: "うしろ", hanvietCompound: "HẬU", meaning: "Phía sau (Vị trí)", breakdown: "後 (Sau) + ろ", sentenceJp: "銀行の後ろに公園があります。", sentenceVi: "Phía sau ngân hàng có công viên." },
      { word: "後で", reading: "あとで", hanvietCompound: "HẬU", meaning: "Sau đó / Lát nữa", breakdown: "後 (Sau) + で", sentenceJp: "後で電話します。", sentenceVi: "Lát nữa tôi sẽ gọi điện." },
      { word: "最後", reading: "さいご", hanvietCompound: "TỐI HẬU", meaning: "Cuối cùng", breakdown: "最 (Nhất) + 後 (Sau)", sentenceJp: "最後まで頑張ります。", sentenceVi: "Tôi sẽ cố gắng đến giây phút cuối cùng." }
    ]
  },

  // ===================== CHỦ ĐỀ 3: PHƯƠNG HƯỚNG & VỊ TRÍ (IDs 27-36) =====================
  {
    id: 27,
    topicId: 3,
    kanji: "上",
    on: "ジョウ",
    kun: "うえ / あ.がる / のぼ.る",
    meaning: "Trên, Lên",
    hanviet: "Thượng",
    strokes: 3,
    radical: "一",
    radicalMeaning: "Nhất (Mặt đất)",
    mnemonic: "Cây cột mọc vươn thẳng lên phía Trên (上) mặt đất (一).",
    visualCue: "Nét ngang dài nằm ở đáy, trụ dọc và vạch chỉ hướng nằm ở phía trên.",
    decomposition: [{ part: "卜", label: "Bốc (Trụ vươn lên)" }, { part: "一", label: "Nhất (Mặt nền dưới)" }],
    confusables: [
      { kanji: "下", hanviet: "Hạ", meaning: "Dưới", diffTip: "Chữ Hạ có nét ngang dài nằm trên đỉnh, trụ rủ xuống dưới" },
      { kanji: "土", hanviet: "Thổ", meaning: "Đất", diffTip: "Chữ Thổ có nét ngang giữa cắt xuyên qua cả hai bên trụ dọc" }
    ],
    vocabItems: [
      { word: "上", reading: "うえ", hanvietCompound: "THƯỢNG", meaning: "Phía trên", breakdown: "上 (Thượng - Trên)", sentenceJp: "机の上に本があります。", sentenceVi: "Trên bàn có quyển sách." },
      { word: "上手", reading: "じょうず", hanvietCompound: "THƯỢNG THỦ", meaning: "Giỏi / Khéo léo", breakdown: "上 (Cao) + 手 (Tay nghề)", sentenceJp: "日本語が上手ですね。", sentenceVi: "Tiếng Nhật của bạn giỏi quá nhỉ." },
      { word: "上がる", reading: "あがる", hanvietCompound: "THƯỢNG", meaning: "Tăng lên / Đi lên", breakdown: "上 (Lên) + がる", sentenceJp: "家の中へ上がってください。", sentenceVi: "Xin mời bước lên vào trong nhà." },
      { word: "上着", reading: "うわぎ", hanvietCompound: "THƯỢNG TRƯỚC", meaning: "Áo khoác ngoài", breakdown: "上 (Bên trên) + 着 (Mặc)", sentenceJp: "寒いから上着を着ます。", sentenceVi: "Vì lạnh nên tôi mặc áo khoác." }
    ]
  },
  {
    id: 28,
    topicId: 3,
    kanji: "下",
    on: "カ / ゲ",
    kun: "した / さ.がる / くだ.さい",
    meaning: "Dưới, Xuống",
    hanviet: "Hạ",
    strokes: 3,
    radical: "一",
    radicalMeaning: "Nhất (Mặt đất)",
    mnemonic: "Rễ cây đâm thẳng xuống phía Dưới (下) mặt đất (一).",
    visualCue: "Nét ngang dài nằm ở trên cùng, nét sổ và nét chấm rủ xuống dưới.",
    decomposition: [{ part: "一", label: "Nhất (Mặt đất trên)" }, { part: "卜", label: "Rễ đâm xuống dưới" }],
    confusables: [
      { kanji: "上", hanviet: "Thượng", meaning: "Trên", diffTip: "Chữ Thượng có nét ngang dài ở đáy, còn Hạ có nét ngang dài ở đỉnh" }
    ],
    vocabItems: [
      { word: "下", reading: "した", hanvietCompound: "HẠ", meaning: "Phía dưới", breakdown: "下 (Hạ - Dưới)", sentenceJp: "椅子の下に猫がいます。", sentenceVi: "Dưới ghế có con mèo." },
      { word: "下手", reading: "へた", hanvietCompound: "HẠ THỦ", meaning: "Kém / Vụng về (Đọc đặc biệt へた)", breakdown: "下 (Thấp) + 手 (Tay nghề)", sentenceJp: "私は歌が下手です。", sentenceVi: "Tôi hát kém lắm." },
      { word: "地下鉄", reading: "ちかてつ", hanvietCompound: "ĐỊA HẠ THIẾT", meaning: "Tàu điện ngầm", breakdown: "地 (Đất) + 下 (Dưới) + 鉄 (Sắt)", sentenceJp: "地下鉄で会社へ行きます。", sentenceVi: "Tôi đi làm bằng tàu điện ngầm." },
      { word: "下さい", reading: "ください", hanvietCompound: "HẠ", meaning: "Xin hãy đưa cho tôi", breakdown: "下 (Hạ) + さい", sentenceJp: "水を下さい。", sentenceVi: "Xin cho tôi nước." }
    ]
  },
  {
    id: 29,
    topicId: 3,
    kanji: "中",
    on: "チュウ / ジュウ",
    kun: "なか",
    meaning: "Trong, Ở giữa",
    hanviet: "Trung",
    strokes: 4,
    radical: "丨",
    radicalMeaning: "Cổn (Nét sổ thẳng)",
    mnemonic: "Mũi tên (丨) bắn xuyên trúng hồng tâm chính Giữa (中) tấm bia (口).",
    visualCue: "Khung chữ Khẩu (口) dẹt bị 1 nét sổ thẳng đâm xuyên chính giữa.",
    decomposition: [{ part: "口", label: "Khẩu (Khung bia)" }, { part: "丨", label: "Cổn (Mũi tên xuyên tâm)" }],
    confusables: [
      { kanji: "口", hanviet: "Khẩu", meaning: "Miệng", diffTip: "Chữ Khẩu không có nét sổ dọc đâm xuyên qua" },
      { kanji: "車", hanviet: "Xa", meaning: "Xe cộ", diffTip: "Chữ Xa có thêm nét ngang trên, ngang dưới và bánh xeの日 ở giữa" }
    ],
    vocabItems: [
      { word: "中", reading: "なか", hanvietCompound: "TRUNG", meaning: "Bên trong", breakdown: "中 (Trung - Trong)", sentenceJp: "かばんの中に財布があります。", sentenceVi: "Trong cặp có cái ví." },
      { word: "中国", reading: "ちゅうごく", hanvietCompound: "TRUNG QUỐC", meaning: "Trung Quốc", breakdown: "中 (Trung) + 国 (Quốc)", sentenceJp: "中国へ旅行したいです。", sentenceVi: "Tôi muốn đi du lịch Trung Quốc." },
      { word: "一日中", reading: "いちにちじゅう", hanvietCompound: "NHẤT NHẬT TRUNG", meaning: "Suốt cả ngày (Đọc là じゅう)", breakdown: "一日 (1 ngày) + 中 (Suốt)", sentenceJp: "昨日は一日中雨でした。", sentenceVi: "Hôm qua mưa suốt cả ngày." },
      { word: "中学校", reading: "ちゅうがっこう", hanvietCompound: "TRUNG HỌC HIỆU", meaning: "Trường cấp 2 (THCS)", breakdown: "中 (Trung) + 学校 (Trường học)", sentenceJp: "弟は中学校の生徒です。", sentenceVi: "Em trai tôi là học sinh cấp 2." }
    ]
  },
  {
    id: 30,
    topicId: 3,
    kanji: "外",
    on: "ガイ / ゲ",
    kun: "そと / ほか",
    meaning: "Bên ngoài",
    hanviet: "Ngoại",
    strokes: 5,
    radical: "夕",
    radicalMeaning: "Tịch (Đêm tối)",
    mnemonic: "Trời tối (夕 - Tịch) phải cầm đuốc (卜) đi ra Bên ngoài (外).",
    visualCue: "Bên trái là vầng trăng tối (夕), bên phải là cây đuốc (卜).",
    decomposition: [{ part: "夕", label: "Tịch (Buổi tối)" }, { part: "卜", label: "Bốc (Que bói/Ngọn đuốc)" }],
    confusables: [
      { kanji: "名", hanviet: "Danh", meaning: "Tên", diffTip: "Chữ Danh ghép bộ Tịch (夕) ở trên với cái Miệng (口) ở dưới" },
      { kanji: "多", hanviet: "Đa", meaning: "Nhiều", diffTip: "Chữ Đa là 2 chữ Tịch (夕+夕) xếp chồng lên nhau" }
    ],
    vocabItems: [
      { word: "外", reading: "そと", hanvietCompound: "NGOẠI", meaning: "Bên ngoài", breakdown: "外 (Ngoại - Ngoài)", sentenceJp: "外は風が強いです。", sentenceVi: "Bên ngoài gió rất mạnh." },
      { word: "外国", reading: "がいこく", hanvietCompound: "NGOẠI QUỐC", meaning: "Nước ngoài", breakdown: "外 (Ngoài) + 国 (Nước)", sentenceJp: "外国の料理が好きです。", sentenceVi: "Tôi thích món ăn nước ngoài." },
      { word: "外国人", reading: "がいこくじん", hanvietCompound: "NGOẠI QUỐC NHÂN", meaning: "Người nước ngoài", breakdown: "外国 (Nước ngoài) + 人 (Người)", sentenceJp: "この町には外国人が多いです。", sentenceVi: "Thị trấn này có nhiều người nước ngoài." }
    ]
  },
  {
    id: 31,
    topicId: 3,
    kanji: "右",
    on: "ウ / ユウ",
    kun: "みぎ",
    meaning: "Bên phải",
    hanviet: "Hữu",
    strokes: 5,
    radical: "口",
    radicalMeaning: "Khẩu (Miệng)",
    mnemonic: "Tay Phải (ノ+一) cầm thìa đưa thức ăn vào Miệng (口).",
    visualCue: "Cánh tay ở trên + cái Miệng (口) ở dưới.",
    decomposition: [{ part: "𠂇", label: "Hữu (Bàn tay)" }, { part: "口", label: "Khẩu (Miệng ăn)" }],
    confusables: [
      { kanji: "左", hanviet: "Tả", meaning: "Bên trái", diffTip: "Bên trái (左) ở dưới là chữ Công (工), còn Bên phải (右) ở dưới là cái Miệng (口)" },
      { kanji: "石", hanviet: "Thạch", meaning: "Đá", diffTip: "Chữ Thạch có nét phẩy không đâm xuyên lên trên nét ngang đầu" }
    ],
    vocabItems: [
      { word: "右", reading: "みぎ", hanvietCompound: "HỮU", meaning: "Bên phải", breakdown: "右 (Hữu - Phải)", sentenceJp: "次の角を右へ曲がってください。", sentenceVi: "Xin hãy rẽ phải ở góc tiếp theo." },
      { word: "右手", reading: "みぎて", hanvietCompound: "HỮU THỦ", meaning: "Tay phải", breakdown: "右 (Phải) + 手 (Tay)", sentenceJp: "右手で箸を持ちます。", sentenceVi: "Tôi cầm đũa bằng tay phải." },
      { word: "右側", reading: "みぎがわ", hanvietCompound: "HỮU TRẮC", meaning: "Phía bên phải", breakdown: "右 (Phải) + 側 (Phía)", sentenceJp: "銀行は道の右側にあります。", sentenceVi: "Ngân hàng nằm ở phía bên phải con đường." }
    ]
  },
  {
    id: 32,
    topicId: 3,
    kanji: "左",
    on: "サ",
    kun: "ひだり",
    meaning: "Bên trái",
    hanviet: "Tả",
    strokes: 5,
    radical: "工",
    radicalMeaning: "Công (Thước thợ)",
    mnemonic: "Tay Trái (𠂇) giữ cây thước chữ Công (工) để đo vẽ.",
    visualCue: "Cánh tay ở trên + chữ Công (工) ở dưới.",
    decomposition: [{ part: "𠂇", label: "Bàn tay giữ" }, { part: "工", label: "Công (Cây thước)" }],
    confusables: [
      { kanji: "右", hanviet: "Hữu", meaning: "Bên phải", diffTip: "Chữ Hữu ở dưới là cái miệng (口), chữ Tả ở dưới là cây thước (工)" },
      { kanji: "友", hanviet: "Hữu", meaning: "Bạn bè", diffTip: "Chữ Hữu (Bạn) ở dưới là bộ Hựu (又 - bàn tay bắt tay)" }
    ],
    vocabItems: [
      { word: "左", reading: "ひだり", hanvietCompound: "TẢ", meaning: "Bên trái", breakdown: "左 (Tả - Trái)", sentenceJp: "左を見てください。", sentenceVi: "Xin hãy nhìn sang bên trái." },
      { word: "左手", reading: "ひだりて", hanvietCompound: "TẢ THỦ", meaning: "Tay trái", breakdown: "左 (Trái) + 手 (Tay)", sentenceJp: "左手に時計をしています。", sentenceVi: "Tôi đeo đồng hồ ở tay trái." },
      { word: "左側", reading: "ひだりがわ", hanvietCompound: "TẢ TRẮC", meaning: "Phía bên trái", breakdown: "左 (Trái) + 側 (Phía)", sentenceJp: "日本は左側を走ります。", sentenceVi: "Ở Nhật xe chạy bên trái." }
    ]
  },
  {
    id: 33,
    topicId: 3,
    kanji: "北",
    on: "ホク",
    kun: "きた",
    meaning: "Phía Bắc",
    hanviet: "Bắc",
    strokes: 5,
    radical: "匕",
    radicalMeaning: "Chủy (Cái thìa / Người ngồi)",
    mnemonic: "Gió lạnh phương Bắc thổi tới khiến hai người ngồi quay lưng vào nhau.",
    visualCue: "Hai nửa trái và phải quay lưng đối xứng nhau qua khoảng trống ở giữa.",
    decomposition: [{ part: "爿", label: "Người quay sang trái" }, { part: "匕", label: "Chủy (Người quay sang phải)" }],
    confusables: [
      { kanji: "比", hanviet: "Tỷ", meaning: "So sánh", diffTip: "Chữ Tỷ là 2 người cùng quay mặt về 1 hướng, còn chữ Bắc quay lưng vào nhau" }
    ],
    vocabItems: [
      { word: "北", reading: "きた", hanvietCompound: "BẮC", meaning: "Phía Bắc", breakdown: "北 (Bắc)", sentenceJp: "北のほうは寒いです。", sentenceVi: "Phía Bắc thời tiết lạnh." },
      { word: "北口", reading: "きたぐち", hanvietCompound: "BẮC KHẨU", meaning: "Cửa Bắc (nhà ga)", breakdown: "北 (Bắc) + 口 (Cửa)", sentenceJp: "駅の北口で待っています。", sentenceVi: "Tôi đang đợi ở cửa Bắc nhà ga." },
      { word: "北海道", reading: "ほっかいどう", hanvietCompound: "BẮC HẢI ĐẠO", meaning: "Đảo Hokkaido", breakdown: "北 (Bắc) + 海 (Biển) + 道 (Đạo)", sentenceJp: "冬に北海道へスキーに行きます。", sentenceVi: "Mùa đông tôi đi trượt tuyết ở Hokkaido." }
    ]
  },
  {
    id: 34,
    topicId: 3,
    kanji: "南",
    on: "ナン",
    kun: "みなみ",
    meaning: "Phía Nam",
    hanviet: "Nam",
    strokes: 9,
    radical: "十",
    radicalMeaning: "Thập (Mười)",
    mnemonic: "Mười (十) cây cối xanh tươi mọc trong nhà kính (冂) ấm áp ở phương Nam (南) đầy nắng.",
    visualCue: "Chữ Thập (十) trên mái vòm (冂), bên trong có chữ Dương nhỏ (¥).",
    decomposition: [{ part: "十", label: "Thập (Trên mái)" }, { part: "冂", label: "Quynh (Vòm nhà)" }, { part: "羊", label: "Nhánh cây ấm áp bên trong" }],
    confusables: [
      { kanji: "高", hanviet: "Cao", meaning: "Cao", diffTip: "Chữ Cao có 2 ô cửa sổ 口 ở trên và dưới, không có chữ Thập trên đỉnh" }
    ],
    vocabItems: [
      { word: "南", reading: "みなみ", hanvietCompound: "NAM", meaning: "Phía Nam", breakdown: "南 (Nam)", sentenceJp: "南の島へ行きたいです。", sentenceVi: "Tôi muốn đi tới hòn đảo phía Nam." },
      { word: "南口", reading: "みなみぐち", hanvietCompound: "NAM KHẨU", meaning: "Cửa Nam (nhà ga)", breakdown: "南 (Nam) + 口 (Cửa)", sentenceJp: "南口からバスに乗ります。", sentenceVi: "Tôi lên xe buýt từ cửa Nam." },
      { word: "東南アジア", reading: "とうなんアジア", hanvietCompound: "ĐÔNG NAM Á", meaning: "Đông Nam Á", breakdown: "東 (Đông) + 南 (Nam) + アジア", sentenceJp: "ベトナムは東南アジアにあります。", sentenceVi: "Việt Nam nằm ở Đông Nam Á." }
    ]
  },
  {
    id: 35,
    topicId: 3,
    kanji: "東",
    on: "トウ",
    kun: "ひがし",
    meaning: "Phía Đông",
    hanviet: "Đông",
    strokes: 8,
    radical: "木",
    radicalMeaning: "Mộc (Cây)",
    mnemonic: "Mặt trời (日) mọc lên chiếu xuyên qua thân Cây (木) ở hướng Đông (東).",
    visualCue: "Chữ Nhật (日) lồng chính giữa thân chữ Mộc (木).",
    decomposition: [{ part: "木", label: "Mộc (Cây cổ thụ)" }, { part: "日", label: "Nhật (Mặt trời mọc)" }],
    confusables: [
      { kanji: "車", hanviet: "Xa", meaning: "Xe cộ", diffTip: "Chữ Xa dưới đáy là trục ngang thẳng, còn chữ Đông dưới đáy có 2 nhánh rễ cây tỏa ra" }
    ],
    vocabItems: [
      { word: "東", reading: "ひがし", hanvietCompound: "ĐÔNG", meaning: "Phía Đông", breakdown: "東 (Đông)", sentenceJp: "太陽は東から昇ります。", sentenceVi: "Mặt trời mọc từ hướng Đông." },
      { word: "東京", reading: "とうきょう", hanvietCompound: "ĐÔNG KINH", meaning: "Thủ đô Tokyo", breakdown: "東 (Đông) + 京 (Kinh đô)", sentenceJp: "東京は日本の首都です。", sentenceVi: "Tokyo là thủ đô của Nhật Bản." },
      { word: "東口", reading: "ひがしぐち", hanvietCompound: "ĐÔNG KHẨU", meaning: "Cửa Đông (nhà ga)", breakdown: "東 (Đông) + 口 (Cửa)", sentenceJp: "新宿駅の東口で会いましょう。", sentenceVi: "Hẹn gặp ở cửa Đông ga Shinjuku nhé." }
    ]
  },
  {
    id: 36,
    topicId: 3,
    kanji: "西",
    on: "セイ / サイ",
    kun: "にし",
    meaning: "Phía Tây",
    hanviet: "Tây",
    strokes: 6,
    radical: "襾",
    radicalMeaning: "Á (Che đậy)",
    mnemonic: "Mặt trời lặn về hướng Tây (西), chim chóc đậu xuống chiếc tổ hình vuông có mái ngang trên đỉnh.",
    visualCue: "Nét ngang trên cùng + hai chân cắm xuống chiếc tổ chữ Tứ (四).",
    decomposition: [{ part: "一", label: "Đường chân trời" }, { part: "四", label: "Tổ chim 4 góc" }],
    confusables: [
      { kanji: "四", hanviet: "Tứ", meaning: "Số 4", diffTip: "Chữ Tứ chỉ có 5 nét (không có thanh ngang trên đầu), chữ Tây có thanh ngang trên đỉnh (6 nét)" }
    ],
    vocabItems: [
      { word: "西", reading: "にし", hanvietCompound: "TÂY", meaning: "Phía Tây", breakdown: "西 (Tây)", sentenceJp: "太陽は西に沈みます。", sentenceVi: "Mặt trời lặn ở hướng Tây." },
      { word: "西口", reading: "にしぐち", hanvietCompound: "TÂY KHẨU", meaning: "Cửa Tây (nhà ga)", breakdown: "西 (Tây) + 口 (Cửa)", sentenceJp: "西口にデパートがあります。", sentenceVi: "Ở cửa Tây có trung tâm thương mại." },
      { word: "関西", reading: "かんさい", hanvietCompound: "QUAN TÂY", meaning: "Vùng Kansai", breakdown: "関 (Cửa ải) + 西 (Tây)", sentenceJp: "大阪は関西にあります。", sentenceVi: "Osaka nằm ở vùng Kansai." }
    ]
  },

  // ===================== CHỦ ĐỀ 10 (GIỮ IDs 37-43 ĐỂ BẢO TOÀN TIẾN ĐỘ CŨ): TÍNH TỪ =====================
  {
    id: 37,
    topicId: 10,
    kanji: "大",
    on: "ダイ / タイ",
    kun: "おお.きい / おお-",
    meaning: "To, Lớn, Đại",
    hanviet: "Đại",
    strokes: 3,
    radical: "大",
    radicalMeaning: "Đại (To lớn)",
    mnemonic: "Một người (人) dang rộng cả hai cánh tay (一) hết cỡ để chỉ độ To lớn (大).",
    visualCue: "Chữ Nhân (人) có thêm 1 nét ngang dang rộng hai tay.",
    decomposition: [{ part: "一", label: "Hai cánh tay dang rộng" }, { part: "人", label: "Nhân (Con người)" }],
    confusables: [
      { kanji: "天", hanviet: "Thiên", meaning: "Bầu trời", diffTip: "Chữ Thiên có thêm 1 nét ngang bầu trời trên đỉnh chữ Đại" },
      { kanji: "木", hanviet: "Mộc", meaning: "Cây", diffTip: "Chữ Mộc có nét sổ thẳng đứng ở giữa, còn Đại là nét phẩy cong" }
    ],
    vocabItems: [
      { word: "大きい", reading: "おおきい", hanvietCompound: "ĐẠI", meaning: "To / Lớn", breakdown: "大 (To) + きい", sentenceJp: "このかばんは大きいです。", sentenceVi: "Chiếc cặp này to." },
      { word: "大学", reading: "だいがく", hanvietCompound: "ĐẠI HỌC", meaning: "Trường đại học", breakdown: "大 (Lớn) + 学 (Học)", sentenceJp: "兄は大学で経済を勉強しています。", sentenceVi: "Anh trai tôi học kinh tế ở trường đại học." },
      { word: "大人", reading: "おとな", hanvietCompound: "ĐẠI NHÂN", meaning: "Người lớn (Đọc đặc biệt おとな)", breakdown: "大 (Lớn) + 人 (Người)", sentenceJp: "大人の切符を二枚ください。", sentenceVi: "Cho tôi 2 vé người lớn." },
      { word: "大好き", reading: "だいすき", hanvietCompound: "ĐẠI HẢO", meaning: "Rất thích", breakdown: "大 (Rất) + 好き (Thích)", sentenceJp: "日本料理が大好きです。", sentenceVi: "Tôi rất thích món ăn Nhật Bản." }
    ]
  },
  {
    id: 38,
    topicId: 10,
    kanji: "小",
    on: "ショウ",
    kun: "ちい.さい / こ- / お-",
    meaning: "Nhỏ, Bé",
    hanviet: "Tiểu",
    strokes: 3,
    radical: "小",
    radicalMeaning: "Tiểu (Nhỏ bé)",
    mnemonic: "Một người thu gọn hai tay ép sát bên thân mình cho thật Nhỏ bé (小).",
    visualCue: "1 trục sổ móc ở giữa + 2 nét chấm nhỏ khép gọn hai bên.",
    decomposition: [{ part: "亅", label: "Trục đứng nhỏ" }, { part: "八", label: "Hai chấm khép hai bên" }],
    confusables: [
      { kanji: "少", hanviet: "Thiểu", meaning: "Ít", diffTip: "Chữ Thiểu có thêm 1 nét phẩy dài cắt chéo ở phía dưới chữ Tiểu" },
      { kanji: "水", hanviet: "Thủy", meaning: "Nước", diffTip: "Chữ Thủy có nét gập bên trái và 2 nét bên phải dính vào trục giữa" }
    ],
    vocabItems: [
      { word: "小さい", reading: "ちいさい", hanvietCompound: "TIỂU", meaning: "Nhỏ / Bé", breakdown: "小 (Nhỏ) + さい", sentenceJp: "小さい犬が走っています。", sentenceVi: "Chú chó nhỏ đang chạy." },
      { word: "小学校", reading: "しょうがっこう", hanvietCompound: "TIỂU HỌC HIỆU", meaning: "Trường tiểu học", breakdown: "小 (Tiểu) + 学校 (Trường học)", sentenceJp: "家の近くに小学校があります。", sentenceVi: "Gần nhà tôi có trường tiểu học." },
      { word: "小川", reading: "おがわ", hanvietCompound: "TIỂU XUYÊN", meaning: "Con suối nhỏ", breakdown: "小 (Nhỏ) + 川 (Sông)", sentenceJp: "きれいな小川が流れています。", sentenceVi: "Con suối nhỏ trong vắt đang chảy." }
    ]
  },
  {
    id: 39,
    topicId: 10,
    kanji: "高",
    on: "コウ",
    kun: "たか.い",
    meaning: "Cao, Đắt đỏ",
    hanviet: "Cao",
    strokes: 10,
    radical: "高",
    radicalMeaning: "Cao",
    mnemonic: "Ngôi tháp cổ 2 tầng mái (亠) và 2 tầng cửa sổ (口) vươn Cao (高) vút lên bầu trời.",
    visualCue: "Đỉnh tháp (亠) + cửa sổ tầng trên (口) + vòm lầu dưới (冂) chứa cửa sổ tầng dưới (口).",
    decomposition: [{ part: "亠", label: "Mái tháp" }, { part: "口", label: "Cửa sổ tầng trên" }, { part: "冂", label: "Thân lầu dưới" }, { part: "口", label: "Cửa sổ tầng dưới" }],
    confusables: [
      { kanji: "南", hanviet: "Nam", meaning: "Phía Nam", diffTip: "Chữ Nam trên đỉnh là chữ Thập (十), còn chữ Cao có 2 ô cửa sổ (口)" }
    ],
    vocabItems: [
      { word: "高い", reading: "たかい", hanvietCompound: "CAO", meaning: "Cao / Đắt", breakdown: "高 (Cao/Đắt) + い", sentenceJp: "富士山は日本で一番高い山です。", sentenceVi: "Núi Phú Sĩ là ngọn núi cao nhất Nhật Bản." },
      { word: "高校", reading: "こうこう", hanvietCompound: "CAO HIỆU", meaning: "Trường cấp 3 (THPT)", breakdown: "高 (Cao) + 校 (Trường)", sentenceJp: "高校の友だちと会いました。", sentenceVi: "Tôi đã gặp bạn thời cấp 3." },
      { word: "高校生", reading: "こうこうせい", hanvietCompound: "CAO HIỆU SINH", meaning: "Học sinh cấp 3", breakdown: "高校 (Cấp 3) + 生 (Học sinh)", sentenceJp: "妹は高校生です。", sentenceVi: "Em gái tôi là học sinh cấp 3." }
    ]
  },
  {
    id: 40,
    topicId: 10,
    kanji: "安",
    on: "アン",
    kun: "やす.い",
    meaning: "Rẻ, An toàn, Yên tâm",
    hanviet: "An",
    strokes: 6,
    radical: "宀",
    radicalMeaning: "Miên (Mái nhà)",
    mnemonic: "Người phụ nữ (女 - Nữ) ngồi dưới Mái nhà (宀 - Miên) thì bình An (安) và mua đồ giá Rẻ.",
    visualCue: "Mái nhà (宀) che chở cho chữ Nữ (女) ở bên dưới.",
    decomposition: [{ part: "宀", label: "Miên (Mái nhà)" }, { part: "女", label: "Nữ (Người phụ nữ)" }],
    confusables: [
      { kanji: "字", hanviet: "Tự", meaning: "Chữ viết", diffTip: "Chữ Tự dưới mái nhà là đứa trẻ (子 - Tử), còn chữ An dưới mái nhà là phụ nữ (女 - Nữ)" }
    ],
    vocabItems: [
      { word: "安い", reading: "やすい", hanvietCompound: "AN", meaning: "Rẻ", breakdown: "安 (Rẻ) + い", sentenceJp: "このスーパーの野菜は安いです。", sentenceVi: "Rau ở siêu thị này rẻ." },
      { word: "安心", reading: "あんしん", hanvietCompound: "AN TÂM", meaning: "Yên tâm", breakdown: "安 (An) + 心 (Tâm)", sentenceJp: "ニュースを聞いて安心しました。", sentenceVi: "Nghe tin xong tôi đã yên tâm." },
      { word: "安全", reading: "あんぜん", hanvietCompound: "AN TOÀN", meaning: "An toàn", breakdown: "安 (An) + 全 (Toàn)", sentenceJp: "この町はとても安全です。", sentenceVi: "Thị trấn này rất an toàn." }
    ]
  },
  {
    id: 41,
    topicId: 10,
    kanji: "新",
    on: "シン",
    kun: "あたら.しい",
    meaning: "Mới",
    hanviet: "Tân",
    strokes: 13,
    radical: "斤",
    radicalMeaning: "Cân (Cái rìu)",
    mnemonic: "Đứng (立) cạnh gốc Cây (木), dùng cái Rìu (斤) đẽo gỗ tươi đóng đồ Mới (新).",
    visualCue: "Bên trái là chữ Thân (立 trên 木), bên phải là cái rìu (斤).",
    decomposition: [{ part: "立", label: "Lập (Đứng)" }, { part: "木", label: "Mộc (Cây gỗ)" }, { part: "斤", label: "Cân (Cái rìu)" }],
    confusables: [
      { kanji: "親", hanviet: "Thân", meaning: "Cha mẹ", diffTip: "Chữ Thân (Cha mẹ) bên phải là chữ Kiến (見 - Nhìn), còn chữ Tân (Mới) bên phải là cái Rìu (斤)" }
    ],
    vocabItems: [
      { word: "新しい", reading: "あたらしい", hanvietCompound: "TÂN", meaning: "Mới", breakdown: "新 (Mới) + しい", sentenceJp: "新しい車を買いました。", sentenceVi: "Tôi đã mua chiếc xe hơi mới." },
      { word: "新聞", reading: "しんぶん", hanvietCompound: "TÂN VĂN", meaning: "Báo chí / Tờ báo", breakdown: "新 (Tin mới) + 聞 (Nghe)", sentenceJp: "毎朝新聞を読みます。", sentenceVi: "Mỗi sáng tôi đều đọc báo." },
      { word: "新年", reading: "しんねん", hanvietCompound: "TÂN NIÊN", meaning: "Năm mới", breakdown: "新 (Mới) + 年 (Năm)", sentenceJp: "新年あけましておめでとうございます。", sentenceVi: "Chúc mừng năm mới!" }
    ]
  },
  {
    id: 42,
    topicId: 10,
    kanji: "古",
    on: "コ",
    kun: "ふる.い",
    meaning: "Cũ, Cổ xưa",
    hanviet: "Cổ",
    strokes: 5,
    radical: "口",
    radicalMeaning: "Khẩu (Miệng)",
    mnemonic: "Câu chuyện truyền qua Mười (十) cái Miệng (口) từ đời này sang đời khác đã trở nên Cũ kỹ (古).",
    visualCue: "Chữ Thập (十) đặt ngay trên đỉnh chữ Khẩu (口).",
    decomposition: [{ part: "十", label: "Thập (Mười đời)" }, { part: "口", label: "Khẩu (Truyền miệng)" }],
    confusables: [
      { kanji: "右", hanviet: "Hữu", meaning: "Bên phải", diffTip: "Chữ Hữu nét trên là nét phẩy nghiêng, còn chữ Cổ là chữ Thập thẳng đứng" }
    ],
    vocabItems: [
      { word: "古い", reading: "ふるい", hanvietCompound: "CỔ", meaning: "Cũ / Cổ", breakdown: "古 (Cũ) + い", sentenceJp: "京都には古いお寺が多いです。", sentenceVi: "Ở Kyoto có nhiều ngôi chùa cổ." },
      { word: "古本", reading: "ふるほん", hanvietCompound: "CỔ BỔN", meaning: "Sách cũ", breakdown: "古 (Cũ) + 本 (Sách)", sentenceJp: "古本屋で漫画を買いました。", sentenceVi: "Tôi mua truyện tranh ở tiệm sách cũ." },
      { word: "中古車", reading: "ちゅうこしゃ", hanvietCompound: "TRUNG CỔ XA", meaning: "Xe cũ / Xe đã qua sử dụng", breakdown: "中古 (Đồ cũ) + 車 (Xe)", sentenceJp: "安い中古車を探しています。", sentenceVi: "Tôi đang tìm một chiếc xe cũ giá rẻ." }
    ]
  },
  {
    id: 43,
    topicId: 10,
    kanji: "長",
    on: "チョウ",
    kun: "なが.い",
    meaning: "Dài, Trưởng (Đứng đầu)",
    hanviet: "Trường / Trưởng",
    strokes: 8,
    radical: "長",
    radicalMeaning: "Trường (Dài)",
    mnemonic: "Bậc trưởng lão có mái tóc Dài (長) với ba lọn tóc bay phấp phới và chống gậy bước đi.",
    visualCue: "Phần trên có 3 nét ngang song song như mái tóc dài, phần dưới có chân móc và nét mác.",
    decomposition: [{ part: "長", label: "Trường (Mái tóc dài của vị trưởng lão)" }],
    confusables: [
      { kanji: "見", hanviet: "Kiến", meaning: "Nhìn", diffTip: "Chữ Kiến phía trên là con mắt đóng khung (目), chữ Trường phía trên hở bên phải" }
    ],
    vocabItems: [
      { word: "長い", reading: "ながい", hanvietCompound: "TRƯỜNG", meaning: "Dài", breakdown: "長 (Dài) + い", sentenceJp: "あの女の人は髪が長いです。", sentenceVi: "Người phụ nữ kia có mái tóc dài." },
      { word: "社長", reading: "しゃちょう", hanvietCompound: "XÃ TRƯỞNG", meaning: "Giám đốc công ty", breakdown: "社 (Công ty) + 長 (Trưởng)", sentenceJp: "社長は今会議中です。", sentenceVi: "Giám đốc hiện đang họp." },
      { word: "校長", reading: "こうちょう", hanvietCompound: "HIỆU TRƯỞNG", meaning: "Hiệu trưởng", breakdown: "校 (Trường) + 長 (Trưởng)", sentenceJp: "校長先生が話しています。", sentenceVi: "Thầy hiệu trưởng đang phát biểu." }
    ]
  },

  // ===================== CHỦ ĐỀ 6 & 8 (GIỮ IDs 44-50 ĐỂ BẢO TOÀN TIẾN ĐỘ CŨ) =====================
  {
    id: 44,
    topicId: 6,
    kanji: "人",
    on: "ジン / ニン",
    kun: "ひと",
    meaning: "Người",
    hanviet: "Nhân",
    strokes: 2,
    radical: "人",
    radicalMeaning: "Nhân (Người)",
    mnemonic: "Hình dáng một con Người (人) đứng thẳng trên hai chân vững chãi.",
    visualCue: "Nét phẩy dài bên trái làm trụ, nét mác phải tựa vào giữa thân nét trái.",
    decomposition: [{ part: "人", label: "Nhân (Dáng người bước đi)" }],
    confusables: [
      { kanji: "入", hanviet: "Nhập", meaning: "Vào", diffTip: "Chữ Nhập có nét phải vươn cao đè lên đỉnh nét trái" },
      { kanji: "八", hanviet: "Bát", meaning: "Tám", diffTip: "Chữ Bát có 2 nét tách rời hẳn nhau, không chạm nhau" }
    ],
    vocabItems: [
      { word: "人", reading: "ひと", hanvietCompound: "NHÂN", meaning: "Người", breakdown: "人 (Nhân - Người)", sentenceJp: "あの人は誰ですか。", sentenceVi: "Người kia là ai vậy?" },
      { word: "日本人", reading: "にほんじん", hanvietCompound: "NHẬT BỔN NHÂN", meaning: "Người Nhật Bản", breakdown: "日本 (Nhật Bản) + 人 (Người)", sentenceJp: "田中さんは日本人です。", sentenceVi: "Anh Tanaka là người Nhật." },
      { word: "一人", reading: "ひとり", hanvietCompound: "NHẤT NHÂN", meaning: "Một người / Một mình", breakdown: "一 (Một) + 人 (Người)", sentenceJp: "一人で買い物に行きます。", sentenceVi: "Tôi đi mua sắm một mình." },
      { word: "三人", reading: "さんにん", hanvietCompound: "TAM NHÂN", meaning: "Ba người", breakdown: "三 (Ba) + 人 (Người)", sentenceJp: "部屋に三人の学生がいます。", sentenceVi: "Trong phòng có ba học sinh." }
    ]
  },
  {
    id: 45,
    topicId: 6,
    kanji: "子",
    on: "シ / ス",
    kun: "こ",
    meaning: "Đứa trẻ, Con",
    hanviet: "Tử",
    strokes: 3,
    radical: "子",
    radicalMeaning: "Tử (Con cái)",
    mnemonic: "Em bé sơ sinh (子) đầu tròn đang dang rộng hai cánh tay (一) đòi bế.",
    visualCue: "Mũ đầu ở trên, thân cong móc ở dưới và 1 nét ngang dang hai tay.",
    decomposition: [{ part: "了", label: "Đầu và thân em bé" }, { part: "一", label: "Hai tay dang ngang" }],
    confusables: [
      { kanji: "字", hanviet: "Tự", meaning: "Chữ viết", diffTip: "Chữ Tự (Chữ viết) có thêm mái nhà (宀) trên đầu chữ Tử (子)" },
      { kanji: "学", hanviet: "Học", meaning: "Học tập", diffTip: "Chữ Học có mái trường với 3 chấm nhỏ trên đầu chữ Tử (子)" }
    ],
    vocabItems: [
      { word: "子ども", reading: "こども", hanvietCompound: "TỬ", meaning: "Trẻ em / Con cái", breakdown: "子 (Con) + ども", sentenceJp: "公園で子どもが遊んでいます。", sentenceVi: "Trẻ em đang chơi ở công viên." },
      { word: "女の子", reading: "おんなのこ", hanvietCompound: "NỮ TỬ", meaning: "Bé gái", breakdown: "女 (Nữ) + の + 子 (Bé)", sentenceJp: "かわいい女の子ですね。", sentenceVi: "Cô bé dễ thương quá nhỉ." },
      { word: "男の子", reading: "おとこのこ", hanvietCompound: "NAM TỬ", meaning: "Bé trai", breakdown: "男 (Nam) + の + 子 (Bé)", sentenceJp: "あそこに男の子がいます。", sentenceVi: "Ở đằng kia có một bé trai." }
    ]
  },
  {
    id: 46,
    topicId: 6,
    kanji: "女",
    on: "ジョ / ニョ",
    kun: "おんな / め",
    meaning: "Phụ nữ, Con gái",
    hanviet: "Nữ",
    strokes: 3,
    radical: "女",
    radicalMeaning: "Nữ (Phụ nữ)",
    mnemonic: "Dáng người Phụ nữ (女) mặc kimono khép hai chân duyên dáng khi múa.",
    visualCue: "3 nét đan chéo mềm mại: nét gập, nét phẩy cong và nét ngang.",
    decomposition: [{ part: "女", label: "Nữ (Dáng người phụ nữ duyên dáng)" }],
    confusables: [
      { kanji: "安", hanviet: "An", meaning: "Rẻ / An tâm", diffTip: "Chữ An có thêm mái nhà (宀) che trên đầu chữ Nữ" },
      { kanji: "母", hanviet: "Mẫu", meaning: "Mẹ", diffTip: "Chữ Mẫu là khung vuông kín có 2 dấu chấm ở giữa" }
    ],
    vocabItems: [
      { word: "女の人", reading: "おんなのひと", hanvietCompound: "NỮ NHÂN", meaning: "Người phụ nữ", breakdown: "女 (Nữ) + の + 人 (Người)", sentenceJp: "あの女の人は先生です。", sentenceVi: "Người phụ nữ kia là cô giáo." },
      { word: "女の子", reading: "おんなのこ", hanvietCompound: "NỮ TỬ", meaning: "Bé gái", breakdown: "女 (Nữ) + の + 子 (Đứa trẻ)", sentenceJp: "女の子が本を読んでいます。", sentenceVi: "Bé gái đang đọc sách." },
      { word: "彼女", reading: "かのじょ", hanvietCompound: "BỈ NỮ", meaning: "Cô ấy / Bạn gái", breakdown: "彼 (Kia) + 女 (Nữ)", sentenceJp: "彼女は大学生です。", sentenceVi: "Cô ấy là sinh viên đại học." }
    ]
  },
  {
    id: 47,
    topicId: 6,
    kanji: "男",
    on: "ダン / ナン",
    kun: "おとこ",
    meaning: "Đàn ông, Con trai",
    hanviet: "Nam",
    strokes: 7,
    radical: "田",
    radicalMeaning: "Điền (Ruộng)",
    mnemonic: "Người bỏ Sức lực (力) cày cấy trên thửa Ruộng (田) chính là người Đàn ông (男).",
    visualCue: "Phía trên là thửa ruộng 4 ô (田), phía dưới là chữ Lực (力).",
    decomposition: [{ part: "田", label: "Điền (Thửa ruộng)" }, { part: "力", label: "Lực (Sức mạnh cơ bắp)" }],
    confusables: [
      { kanji: "田", hanviet: "Điền", meaning: "Ruộng", diffTip: "Chữ Điền chỉ có ô vuông thửa ruộng, không có chữ Lực (力) ở dưới" }
    ],
    vocabItems: [
      { word: "男の人", reading: "おとこのひと", hanvietCompound: "NAM NHÂN", meaning: "Người đàn ông", breakdown: "男 (Nam) + の + 人 (Người)", sentenceJp: "あの男の人は兄です。", sentenceVi: "Người đàn ông kia là anh trai tôi." },
      { word: "男の子", reading: "おとこのこ", hanvietCompound: "NAM TỬ", meaning: "Bé trai", breakdown: "男 (Nam) + の + 子 (Bé)", sentenceJp: "男の子がサッカーをしています。", sentenceVi: "Bé trai đang chơi bóng đá." },
      { word: "長男", reading: "ちょうなん", hanvietCompound: "TRƯỞNG NAM", meaning: "Con trai cả", breakdown: "長 (Trưởng) + 男 (Nam)", sentenceJp: "私は家族の長男です。", sentenceVi: "Tôi là con trai cả trong gia đình." }
    ]
  },
  {
    id: 48,
    topicId: 8,
    kanji: "学",
    on: "ガク",
    kun: "まな.ぶ",
    meaning: "Học tập, Khoa học",
    hanviet: "Học",
    strokes: 8,
    radical: "子",
    radicalMeaning: "Tử (Đứa trẻ)",
    mnemonic: "Đứa trẻ (子) ngồi dưới mái trường (冖) có 3 ngọn đèn sáng (⺍) để Học tập (学).",
    visualCue: "3 chấm sáng trên mái trường (⺍+冖) + chữ Tử (子) ở dưới.",
    decomposition: [{ part: "⺍", label: "Ba chấm ánh sáng tri thức" }, { part: "冖", label: "Mịch (Mái trường)" }, { part: "子", label: "Tử (Đứa trẻ)" }],
    confusables: [
      { kanji: "字", hanviet: "Tự", meaning: "Chữ viết", diffTip: "Chữ Tự chỉ có 1 chấm trên mái nhà (宀), còn chữ Học có 3 chấm trên mái (⺍)" }
    ],
    vocabItems: [
      { word: "学校", reading: "がっこう", hanvietCompound: "HỌC HIỆU", meaning: "Trường học", breakdown: "学 (Học) + 校 (Trường)", sentenceJp: "毎日自転車で学校へ行きます。", sentenceVi: "Mỗi ngày tôi đi học bằng xe đạp." },
      { word: "学生", reading: "がくせい", hanvietCompound: "HỌC SINH", meaning: "Học sinh / Sinh viên", breakdown: "学 (Học) + 生 (Sinh)", sentenceJp: "私は日本語の学生です。", sentenceVi: "Tôi là học sinh tiếng Nhật." },
      { word: "大学", reading: "だいがく", hanvietCompound: "ĐẠI HỌC", meaning: "Trường đại học", breakdown: "大 (Đại) + 学 (Học)", sentenceJp: "大学で英語を学びます。", sentenceVi: "Tôi học tiếng Anh ở trường đại học." },
      { word: "留学", reading: "りゅうがく", hanvietCompound: "LƯU HỌC", meaning: "Du học", breakdown: "留 (Lưu lại) + 学 (Học)", sentenceJp: "日本へ留学したいです。", sentenceVi: "Tôi muốn đi du học Nhật Bản." }
    ]
  },
  {
    id: 49,
    topicId: 8,
    kanji: "校",
    on: "コウ",
    kun: "",
    meaning: "Trường học",
    hanviet: "Hiệu",
    strokes: 10,
    radical: "木",
    radicalMeaning: "Mộc (Cây gỗ)",
    mnemonic: "Ngôi Trường (校) xây bằng gỗ (木), nơi thầy trò đội mũ (亠) giao lưu (父) kiến thức.",
    visualCue: "Bên trái là cây gỗ (木), bên phải là chữ Giao (交 = 亠 + 八 + メ).",
    decomposition: [{ part: "木", label: "Mộc (Cây gỗ)" }, { part: "交", label: "Giao (Giao lưu học hỏi)" }],
    confusables: [
      { kanji: "休", hanviet: "Hưu", meaning: "Nghỉ ngơi", diffTip: "Chữ Hưu có bộ Nhân (亻) bên trái và chữ Mộc (木) bên phải; còn chữ Hiệu có chữ Mộc ở bên trái" }
    ],
    vocabItems: [
      { word: "学校", reading: "がっこう", hanvietCompound: "HỌC HIỆU", meaning: "Trường học", breakdown: "学 (Học) + 校 (Hiệu)", sentenceJp: "学校は八時に始まります。", sentenceVi: "Trường học bắt đầu lúc 8 giờ." },
      { word: "高校", reading: "こうこう", hanvietCompound: "CAO HIỆU", meaning: "Trường cấp 3", breakdown: "高 (Cao) + 校 (Trường)", sentenceJp: "駅から高校まで歩きます。", sentenceVi: "Tôi đi bộ từ ga đến trường cấp 3." },
      { word: "校長", reading: "こうちょう", hanvietCompound: "HIỆU TRƯỞNG", meaning: "Hiệu trưởng", breakdown: "校 (Trường) + 長 (Trưởng)", sentenceJp: "校長先生に会いました。", sentenceVi: "Tôi đã gặp thầy hiệu trưởng." }
    ]
  },
  {
    id: 50,
    topicId: 8,
    kanji: "生",
    on: "セイ / ショウ",
    kun: "い.きる / う.まれる / なま",
    meaning: "Sống, Sinh ra, Học sinh",
    hanviet: "Sinh",
    strokes: 5,
    radical: "生",
    radicalMeaning: "Sinh (Sống, Nảy mầm)",
    mnemonic: "Mầm cây non (ノ) vươn thẳng lên từ mặt Đất (土) biểu trưng cho sự Sống (生).",
    visualCue: "Nét phẩy mầm lá ở góc trên trái + 3 nét ngang và 1 trục dọc cắm xuống mặt đất.",
    decomposition: [{ part: "ノ", label: "Mầm cây nảy lộc" }, { part: "土", label: "Thổ (Đất nuôi dưỡng)" }],
    confusables: [
      { kanji: "先", hanviet: "Tiên", meaning: "Trước", diffTip: "Chữ Tiên dưới đáy là đôi chân (儿), còn chữ Sinh dưới đáy là nét ngang mặt đất" }
    ],
    vocabItems: [
      { word: "先生", reading: "せんせい", hanvietCompound: "TIÊN SINH", meaning: "Giáo viên / Thầy cô", breakdown: "先 (Trước) + 生 (Sinh)", sentenceJp: "先生に質問しました。", sentenceVi: "Tôi đã đặt câu hỏi cho thầy giáo." },
      { word: "学生", reading: "がくせい", hanvietCompound: "HỌC SINH", meaning: "Học sinh / Sinh viên", breakdown: "学 (Học) + 生 (Sinh)", sentenceJp: "あの人は日本の学生です。", sentenceVi: "Người kia là sinh viên Nhật Bản." },
      { word: "誕生日", reading: "たんじょうび", hanvietCompound: "ĐẢN SINH NHẬT", meaning: "Ngày sinh nhật", breakdown: "誕生 (Sinh ra) + 日 (Ngày)", sentenceJp: "今日は私の誕生日です。", sentenceVi: "Hôm nay là sinh nhật của tôi." },
      { word: "生まれる", reading: "うまれる", hanvietCompound: "SINH", meaning: "Được sinh ra", breakdown: "生 (Sinh) + まれる", sentenceJp: "東京で生まれました。", sentenceVi: "Tôi được sinh ra ở Tokyo." }
    ]
  },

  // ===================== CHỦ ĐỀ 4: THIÊN NHIÊN & CẢNH VẬT (IDs 51-61) =====================
  {
    id: 51,
    topicId: 4,
    kanji: "山",
    on: "サン / ザン",
    kun: "やま",
    meaning: "Núi",
    hanviet: "Sơn",
    strokes: 3,
    radical: "山",
    radicalMeaning: "Sơn (Ngọn núi)",
    mnemonic: "Hình ảnh dãy Núi (山) có 3 đỉnh nhô cao, đỉnh ở giữa cao nhất.",
    visualCue: "3 đỉnh dọc đứng trên 1 đường đáy ngang, đỉnh giữa cao nhất.",
    decomposition: [{ part: "山", label: "Sơn (3 đỉnh núi nhấp nhô)" }],
    confusables: [
      { kanji: "出", hanviet: "Xuất", meaning: "Đi ra", diffTip: "Chữ Xuất là 2 chữ Sơn (山) xếp chồng lên nhau" },
      { kanji: "川", hanviet: "Xuyên", meaning: "Dòng sông", diffTip: "Chữ Xuyên không có nét ngang nối đáy" }
    ],
    vocabItems: [
      { word: "山", reading: "やま", hanvietCompound: "SƠN", meaning: "Ngọn núi", breakdown: "山 (Sơn - Núi)", sentenceJp: "週末に山へ登ります。", sentenceVi: "Cuối tuần tôi đi leo núi." },
      { word: "富士山", reading: "ふじさん", hanvietCompound: "PHÚ SĨ SƠN", meaning: "Núi Phú Sĩ (Đọc là さん)", breakdown: "富士 (Phú Sĩ) + 山 (Núi)", sentenceJp: "富士山はとてもきれいです。", sentenceVi: "Núi Phú Sĩ rất đẹp." },
      { word: "火山", reading: "かざん", hanvietCompound: "HỎA SƠN", meaning: "Núi lửa", breakdown: "火 (Lửa) + 山 (Núi)", sentenceJp: "日本には火山が多いです。", sentenceVi: "Ở Nhật có nhiều núi lửa." }
    ]
  },
  {
    id: 52,
    topicId: 4,
    kanji: "川",
    on: "セン",
    kun: "かわ",
    meaning: "Sông, Suối",
    hanviet: "Xuyên",
    strokes: 3,
    radical: "川",
    radicalMeaning: "Xuyên (Dòng sông)",
    mnemonic: "Ba dòng nước uốn lượn chảy song song tạo thành con Sông (川).",
    visualCue: "3 nét sổ dọc song song, nét đầu hơi uốn phẩy sang trái.",
    decomposition: [{ part: "川", label: "Xuyên (3 dòng nước chảy)" }],
    confusables: [
      { kanji: "三", hanviet: "Tam", meaning: "Số 3", diffTip: "Chữ Tam là 3 nét nằm ngang, chữ Xuyên là 3 nét chảy dọc" },
      { kanji: "州", hanviet: "Châu", meaning: "Châu lục", diffTip: "Chữ Châu có thêm 3 cù lao (dấu chấm) xen giữa các dòng nước" }
    ],
    vocabItems: [
      { word: "川", reading: "かわ", hanvietCompound: "XUYÊN", meaning: "Con sông", breakdown: "川 (Xuyên - Sông)", sentenceJp: "川で魚を釣ります。", sentenceVi: "Tôi câu cá ở sông." },
      { word: "小川", reading: "おがわ", hanvietCompound: "TIỂU XUYÊN", meaning: "Con suối nhỏ", breakdown: "小 (Nhỏ) + 川 (Sông)", sentenceJp: "村にきれいな小川があります。", sentenceVi: "Trong làng có con suối nhỏ trong lành." }
    ]
  },
  {
    id: 53,
    topicId: 4,
    kanji: "田",
    on: "デン",
    kun: "た",
    meaning: "Ruộng lúa",
    hanviet: "Điền",
    strokes: 5,
    radical: "田",
    radicalMeaning: "Điền (Ruộng)",
    mnemonic: "Thửa Ruộng (田) vuông vức có bờ đê chữ thập chia thành 4 ô trồng lúa.",
    visualCue: "Hình vuông (口) có dấu cộng (十) chia làm 4 ô đều nhau.",
    decomposition: [{ part: "口", label: "Bờ bao quanh ruộng" }, { part: "十", label: "Bờ đê chia 4 ô" }],
    confusables: [
      { kanji: "日", hanviet: "Nhật", meaning: "Ngày", diffTip: "Chữ Nhật chỉ có 1 nét ngang, không có nét dọc chia 4 ô" },
      { kanji: "男", hanviet: "Nam", meaning: "Đàn ông", diffTip: "Chữ Nam có thêm chữ Lực (力) bên dưới chữ Điền (田)" }
    ],
    vocabItems: [
      { word: "田んぼ", reading: "たんぼ", hanvietCompound: "ĐIỀN", meaning: "Cánh đồng lúa", breakdown: "田 (Ruộng) + んぼ", sentenceJp: "田んぼでお米を作ります。", sentenceVi: "Trồng lúa trên cánh đồng." },
      { word: "田中さん", reading: "たなかさん", hanvietCompound: "ĐIỀN TRUNG", meaning: "Anh/Chị Tanaka (Họ phổ biến ở Nhật)", breakdown: "田 (Ruộng) + 中 (Giữa)", sentenceJp: "田中さんは会社員です。", sentenceVi: "Anh Tanaka là nhân viên công ty." },
      { word: "山田さん", reading: "やまださん", hanvietCompound: "SƠN ĐIỀN", meaning: "Anh/Chị Yamada", breakdown: "山 (Núi) + 田 (Ruộng)", sentenceJp: "山田先生は優しいです。", sentenceVi: "Thầy Yamada rất hiền." }
    ]
  },
  {
    id: 54,
    topicId: 4,
    kanji: "木",
    on: "モク / ボク",
    kun: "き",
    meaning: "Cây, Gỗ",
    hanviet: "Mộc",
    strokes: 4,
    radical: "木",
    radicalMeaning: "Mộc (Cây gỗ)",
    mnemonic: "Hình cái Cây (木) có tán lá ngang ở trên, thân thẳng ở giữa và bộ rễ bám xuống đất hai bên.",
    visualCue: "Chữ Thập (十) thân cây + 2 nét phẩy mác tỏa ra từ giao điểm làm rễ.",
    decomposition: [{ part: "十", label: "Thân và cành ngang" }, { part: "八", label: "Hai nhánh rễ cây" }],
    confusables: [
      { kanji: "本", hanviet: "Bổn", meaning: "Sách / Gốc", diffTip: "Chữ Bổn có thêm 1 vạch ngang nhỏ đánh dấu ở gốc cây" },
      { kanji: "休", hanviet: "Hưu", meaning: "Nghỉ", diffTip: "Chữ Hưu có thêm người (亻) đứng tựa vào bên trái cây (木)" }
    ],
    vocabItems: [
      { word: "木", reading: "き", hanvietCompound: "MỘC", meaning: "Cây / Gỗ", breakdown: "木 (Mộc - Cây)", sentenceJp: "庭に大きい木があります。", sentenceVi: "Trong sân có một cái cây to." },
      { word: "木曜日", reading: "もくようび", hanvietCompound: "MỘC DIỆU NHẬT", meaning: "Thứ Năm", breakdown: "木 (Mộc) + 曜日 (Thứ)", sentenceJp: "木曜日に日本語の授業があります。", sentenceVi: "Thứ Năm có tiết học tiếng Nhật." }
    ]
  },
  {
    id: 55,
    topicId: 4,
    kanji: "林",
    on: "リン",
    kun: "はやし",
    meaning: "Rừng thưa",
    hanviet: "Lâm",
    strokes: 8,
    radical: "木",
    radicalMeaning: "Mộc (Cây)",
    mnemonic: "Hai cái cây (木 + 木) mọc sát cạnh nhau tạo thành khu Rừng thưa (林).",
    visualCue: "2 chữ Mộc (木) đứng song song trái - phải.",
    decomposition: [{ part: "木", label: "Mộc (Cây 1)" }, { part: "木", label: "Mộc (Cây 2)" }],
    confusables: [
      { kanji: "森", hanviet: "Sâm", meaning: "Rừng rậm", diffTip: "Chữ Sâm có tới 3 chữ Mộc (木), còn chữ Lâm chỉ có 2 chữ Mộc" }
    ],
    vocabItems: [
      { word: "林", reading: "はやし", hanvietCompound: "LÂM", meaning: "Rừng thưa / Rừng cây", breakdown: "林 (Lâm - 2 cây)", sentenceJp: "家の後ろに林があります。", sentenceVi: "Phía sau nhà có một khu rừng cây." },
      { word: "小林さん", reading: "こばやしさん", hanvietCompound: "TIỂU LÂM", meaning: "Anh/Chị Kobayashi", breakdown: "小 (Nhỏ) + 林 (Rừng)", sentenceJp: "小林さんは私の友だちです。", sentenceVi: "Bạn Kobayashi là bạn của tôi." }
    ]
  },
  {
    id: 56,
    topicId: 4,
    kanji: "森",
    on: "シン",
    kun: "もり",
    meaning: "Rừng rậm",
    hanviet: "Sâm",
    strokes: 12,
    radical: "木",
    radicalMeaning: "Mộc (Cây)",
    mnemonic: "Ba cái cây (木 + 木 + 木) mọc chồng lên nhau tạo thành đại ngàn Rừng rậm (森).",
    visualCue: "1 chữ Mộc (木) trên đỉnh + 2 chữ Mộc (林) ở dưới.",
    decomposition: [{ part: "木", label: "Mộc (Cây trên đỉnh)" }, { part: "林", label: "Lâm (Hai cây phía dưới)" }],
    confusables: [
      { kanji: "林", hanviet: "Lâm", meaning: "Rừng thưa", diffTip: "Chữ Lâm chỉ có 2 cây ngang nhau, chữ Sâm có thêm cây thứ 3 ở trên đỉnh" }
    ],
    vocabItems: [
      { word: "森", reading: "もり", hanvietCompound: "SÂM", meaning: "Rừng rậm / Rừng già", breakdown: "森 (Sâm - 3 cây)", sentenceJp: "森の中で鳥が鳴いています。", sentenceVi: "Chim đang hót trong rừng sâu." },
      { word: "森林", reading: "しんりん", hanvietCompound: "SÂM LÂM", meaning: "Rừng núi / Lâm nghiệp", breakdown: "森 (Rừng rậm) + 林 (Rừng thưa)", sentenceJp: "森林を大切にしましょう。", sentenceVi: "Hãy cùng bảo vệ rừng." }
    ]
  },
  {
    id: 57,
    topicId: 4,
    kanji: "火",
    on: "カ",
    kun: "ひ / -び",
    meaning: "Lửa",
    hanviet: "Hỏa",
    strokes: 4,
    radical: "火",
    radicalMeaning: "Hỏa (Lửa)",
    mnemonic: "Ngọn Lửa (火) bùng cháy ở giữa (人) với hai tia lửa bắn tóe sang hai bên.",
    visualCue: "Chữ Nhân (人) ở giữa có 2 dấu chấm tia lửa ở hai bên sườn.",
    decomposition: [{ part: "人", label: "Ngọn lửa chính giữa" }, { part: "丷", label: "Hai tia lửa bắn hai bên" }],
    confusables: [
      { kanji: "水", hanviet: "Thủy", meaning: "Nước", diffTip: "Chữ Thủy có trục sổ móc thẳng đứng ở giữa, còn Hỏa là chữ Nhân (人) tỏa hai chân" }
    ],
    vocabItems: [
      { word: "火", reading: "ひ", hanvietCompound: "HỎA", meaning: "Ngọn lửa", breakdown: "火 (Hỏa - Lửa)", sentenceJp: "火に気をつけてください。", sentenceVi: "Xin hãy cẩn thận với lửa." },
      { word: "火曜日", reading: "かようび", hanvietCompound: "HỎA DIỆU NHẬT", meaning: "Thứ Ba", breakdown: "火 (Hỏa) + 曜日 (Thứ)", sentenceJp: "火曜日にテストがあります。", sentenceVi: "Thứ Ba có bài kiểm tra." },
      { word: "花火", reading: "はなび", hanvietCompound: "HOA HỎA", meaning: "Pháo hoa", breakdown: "花 (Hoa) + 火 (Lửa)", sentenceJp: "夏に花火を見ます。", sentenceVi: "Mùa hè tôi đi xem pháo hoa." }
    ]
  },
  {
    id: 58,
    topicId: 4,
    kanji: "水",
    on: "スイ",
    kun: "みず",
    meaning: "Nước",
    hanviet: "Thủy",
    strokes: 4,
    radical: "水",
    radicalMeaning: "Thủy (Nước)",
    mnemonic: "Dòng thác Nước (丨) chảy ở giữa làm bọt nước bắn tung tóe sang hai bờ.",
    visualCue: "Trục sổ móc ở giữa, bên trái là nét ngang gập (フ), bên phải là phẩy và mác.",
    decomposition: [{ part: "亅", label: "Dòng nước chính" }, { part: "フ", label: "Sóng nước bên trái" }, { part: "又", label: "Sóng nước bên phải" }],
    confusables: [
      { kanji: "小", hanviet: "Tiểu", meaning: "Nhỏ", diffTip: "Chữ Tiểu chỉ có 2 nét chấm rời hai bên, còn Thủy có 3 nét sóng bám quanh trục" }
    ],
    vocabItems: [
      { word: "水", reading: "みず", hanvietCompound: "THỦY", meaning: "Nước (lạnh)", breakdown: "水 (Thủy - Nước)", sentenceJp: "冷たい水を飲みます。", sentenceVi: "Tôi uống nước mát." },
      { word: "水曜日", reading: "すいようび", hanvietCompound: "THỦY DIỆU NHẬT", meaning: "Thứ Tư", breakdown: "水 (Thủy) + 曜日 (Thứ)", sentenceJp: "水曜日は休みです。", sentenceVi: "Thứ Tư là ngày nghỉ." },
      { word: "水泳", reading: "すいえい", hanvietCompound: "THỦY VỊNH", meaning: "Môn bơi lội", breakdown: "水 (Nước) + 泳 (Bơi)", sentenceJp: "趣味は水泳です。", sentenceVi: "Sở thích của tôi là bơi lội." }
    ]
  },
  {
    id: 59,
    topicId: 4,
    kanji: "土",
    on: "ド / ト",
    kun: "つち",
    meaning: "Đất",
    hanviet: "Thổ",
    strokes: 3,
    radical: "土",
    radicalMeaning: "Thổ (Đất)",
    mnemonic: "Mầm cây (十) mọc vươn lên từ mặt Đất (一) rộng dài ở dưới chân.",
    visualCue: "Nét ngang trên ngắn, nét ngang dưới đáy dài hơn làm mặt đất.",
    decomposition: [{ part: "十", label: "Mầm cây vươn lên" }, { part: "一", label: "Mặt đất dài bên dưới" }],
    confusables: [
      { kanji: "士", hanviet: "Sĩ", meaning: "Võ sĩ", diffTip: "Chữ Thổ (Đất) có nét dưới dài hơn nét trên; chữ Sĩ (Võ sĩ) có vai trên rộng hơn chân dưới" },
      { kanji: "十", hanviet: "Thập", meaning: "Mười", diffTip: "Chữ Thập không có nét ngang mặt đất ở đáy" }
    ],
    vocabItems: [
      { word: "土", reading: "つち", hanvietCompound: "THỔ", meaning: "Đất", breakdown: "土 (Thổ - Đất)", sentenceJp: "庭の土に花を植えます。", sentenceVi: "Tôi trồng hoa xuống đất trong vườn." },
      { word: "土曜日", reading: "どようび", hanvietCompound: "THỔ DIỆU NHẬT", meaning: "Thứ Bảy", breakdown: "土 (Thổ) + 曜日 (Thứ)", sentenceJp: "土曜日にパーティーがあります。", sentenceVi: "Thứ Bảy có bữa tiệc." },
      { word: "お土産", reading: "おみやげ", hanvietCompound: "THỔ SẢN", meaning: "Quà lưu niệm / Đặc sản (Đọc đặc biệt おみやげ)", breakdown: "お + 土 (Đất) + 産 (Sản vật)", sentenceJp: "京都でお土産を買いました。", sentenceVi: "Tôi đã mua quà lưu niệm ở Kyoto." }
    ]
  },
  {
    id: 60,
    topicId: 4,
    kanji: "空",
    on: "クウ",
    kun: "そら / あ.く / から",
    meaning: "Bầu trời, Trống rỗng",
    hanviet: "Không",
    strokes: 8,
    radical: "穴",
    radicalMeaning: "Huyệt (Hang vòm)",
    mnemonic: "Người thợ (工) đào mở rộng vòm hang (穴) nhìn thông ra Bầu trời (空) khoáng đạt.",
    visualCue: "Phía trên là bộ Huyệt (宀 + 八), phía dưới là bộ Công (工).",
    decomposition: [{ part: "穴", label: "Huyệt (Vòm không gian)" }, { part: "工", label: "Công (Mở rộng)" }],
    confusables: [
      { kanji: "安", hanviet: "An", meaning: "Rẻ / An", diffTip: "Chữ An dưới mái nhà là chữ Nữ (女), còn chữ Không dưới mái vòm là chữ Công (工)" }
    ],
    vocabItems: [
      { word: "空", reading: "そら", hanvietCompound: "KHÔNG", meaning: "Bầu trời", breakdown: "空 (Không - Bầu trời)", sentenceJp: "青い空がとてもきれいです。", sentenceVi: "Bầu trời xanh thật đẹp." },
      { word: "空港", reading: "くうこう", hanvietCompound: "KHÔNG CẢNG", meaning: "Sân bay", breakdown: "空 (Trời) + 港 (Cảng)", sentenceJp: "空港までバスで行きます。", sentenceVi: "Tôi đi xe buýt ra sân bay." },
      { word: "空気", reading: "くうき", hanvietCompound: "KHÔNG KHÍ", meaning: "Không khí", breakdown: "空 (Không) + 気 (Khí)", sentenceJp: "山は空気がきれいです。", sentenceVi: "Trên núi không khí trong lành." }
    ]
  },
  {
    id: 61,
    topicId: 4,
    kanji: "雨",
    on: "ウ",
    kun: "あめ",
    meaning: "Cơn mưa",
    hanviet: "Vũ",
    strokes: 8,
    radical: "雨",
    radicalMeaning: "Vũ (Mưa)",
    mnemonic: "Nhìn qua khung cửa sổ thấy 4 hạt Mưa (雨) đang rơi tí tách từ bầu trời xuống.",
    visualCue: "Nét ngang bầu trời + khung cửa vòm có trục dọc giữa và 4 hạt mưa hai bên.",
    decomposition: [{ part: "一", label: "Bầu trời mây" }, { part: "冂", label: "Khung cửa sổ" }, { part: "⻗", label: "4 hạt mưa rơi" }],
    confusables: [
      { kanji: "電", hanviet: "Điện", meaning: "Điện", diffTip: "Chữ Điện có bộ Vũ (雨) ở trên và cái đuôi tia chớp móc dài ở dưới" }
    ],
    vocabItems: [
      { word: "雨", reading: "あめ", hanvietCompound: "VŨ", meaning: "Mưa", breakdown: "雨 (Vũ - Mưa)", sentenceJp: "雨が降っています。", sentenceVi: "Trời đang mưa." },
      { word: "大雨", reading: "おおあめ", hanvietCompound: "ĐẠI VŨ", meaning: "Mưa to / Mưa lớn", breakdown: "大 (To) + 雨 (Mưa)", sentenceJp: "昨日は大雨でした。", sentenceVi: "Hôm qua trời mưa to." }
    ]
  },

  // ===================== CHỦ ĐỀ 5: THỜI TIẾT & TỰ NHIÊN (IDs 62-69) =====================
  {
    id: 62,
    topicId: 5,
    kanji: "天",
    on: "テン",
    kun: "あめ / あま",
    meaning: "Bầu trời, Thiên đường",
    hanviet: "Thiên",
    strokes: 4,
    radical: "大",
    radicalMeaning: "Đại (To lớn)",
    mnemonic: "Phía trên cả con người To lớn (大) chính là Bầu trời (天) cao vời vợi (一).",
    visualCue: "1 nét ngang bầu trời đặt trên đầu chữ Đại (大).",
    decomposition: [{ part: "一", label: "Nhất (Tầng trời cao)" }, { part: "大", label: "Đại (Người dang tay)" }],
    confusables: [
      { kanji: "大", hanviet: "Đại", meaning: "To lớn", diffTip: "Chữ Đại chỉ có 1 nét ngang, còn chữ Thiên có 2 nét ngang" },
      { kanji: "夫", hanviet: "Phu", meaning: "Người chồng", diffTip: "Chữ Phu có đỉnh đầu đâm xuyên vượt lên trên cả nét ngang trên cùng" }
    ],
    vocabItems: [
      { word: "天気", reading: "てんき", hanvietCompound: "THIÊN KHÍ", meaning: "Thời tiết", breakdown: "天 (Trời) + 気 (Khí)", sentenceJp: "明日の天気はどうですか。", sentenceVi: "Thời tiết ngày mai thế nào?" },
      { word: "天ぷら", reading: "てんぷら", hanvietCompound: "THIÊN", meaning: "Món Tempura", breakdown: "天 (Thiên) + ぷら", sentenceJp: "天ぷらを食べました。", sentenceVi: "Tôi đã ăn món Tempura." }
    ]
  },
  {
    id: 63,
    topicId: 5,
    kanji: "気",
    on: "キ / ケ",
    kun: "",
    meaning: "Khí, Tinh thần, Tâm trạng",
    hanviet: "Khí",
    strokes: 6,
    radical: "气",
    radicalMeaning: "Khí (Hơi nước bốc lên)",
    mnemonic: "Luồng hơi nước (气) bốc lên nghi ngút khi nấu cơm tạo thành năng lượng tinh thần (気).",
    visualCue: "3 làn hơi ngang uốn móc ở trên + dấu chéo (メ) ở bụng dưới.",
    decomposition: [{ part: "气", label: "Khí (3 làn hơi bay lên)" }, { part: "メ", label: "Tâm điểm năng lượng" }],
    confusables: [
      { kanji: "先", hanviet: "Tiên", meaning: "Trước", diffTip: "Chữ Tiên dưới đáy là đôi chân (儿), còn chữ Khí có nét móc dài bao bên phải và dấu メ" }
    ],
    vocabItems: [
      { word: "天気", reading: "てんき", hanvietCompound: "THIÊN KHÍ", meaning: "Thời tiết", breakdown: "天 (Trời) + 気 (Khí)", sentenceJp: "今日はいい天気です。", sentenceVi: "Hôm nay thời tiết đẹp." },
      { word: "元気", reading: "げんき", hanvietCompound: "NGUYÊN KHÍ", meaning: "Khỏe mạnh / Minh mẫn", breakdown: "元 (Nguyên) + 気 (Khí)", sentenceJp: "お元気ですか。", sentenceVi: "Bạn có khỏe không?" },
      { word: "電気", reading: "でんき", hanvietCompound: "ĐIỆN KHÍ", meaning: "Điện / Đèn điện", breakdown: "電 (Điện) + 気 (Khí)", sentenceJp: "部屋の電気をつけてください。", sentenceVi: "Xin hãy bật đèn phòng lên." },
      { word: "気をつける", reading: "きをつける", hanvietCompound: "KHÍ", meaning: "Chú ý / Cẩn thận", breakdown: "気 (Tâm trí) + をつける", sentenceJp: "車に気をつけてください。", sentenceVi: "Xin hãy cẩn thận xe cộ." }
    ]
  },
  {
    id: 64,
    topicId: 5,
    kanji: "電",
    on: "デン",
    kun: "",
    meaning: "Điện, Tia chớp",
    hanviet: "Điện",
    strokes: 13,
    radical: "雨",
    radicalMeaning: "Vũ (Cơn mưa)",
    mnemonic: "Trong cơn Mưa (雨), tia chớp giáng xuống cánh đồng (日) kéo theo luồng Điện (乚) ngoằn ngoèo.",
    visualCue: "Phía trên là cơn mưa (雨), phía dưới là chữ Nhật (日) có đuôi móc dài sang phải.",
    decomposition: [{ part: "雨", label: "Vũ (Cơn mưa giông)" }, { part: "日", label: "Máy phát / Đám mây" }, { part: "乚", label: "Tia chớp điện móc dài" }],
    confusables: [
      { kanji: "雨", hanviet: "Vũ", meaning: "Mưa", diffTip: "Chữ Vũ chỉ có cơn mưa, chữ Điện có thêm phần máy phát và đuôi tia chớp ở dưới" }
    ],
    vocabItems: [
      { word: "電車", reading: "でんしゃ", hanvietCompound: "ĐIỆN XA", meaning: "Tàu điện", breakdown: "電 (Điện) + 車 (Xe/Tàu)", sentenceJp: "電車で東京へ行きます。", sentenceVi: "Tôi đi Tokyo bằng tàu điện." },
      { word: "電話", reading: "でんわ", hanvietCompound: "ĐIỆN THOẠI", meaning: "Điện thoại", breakdown: "電 (Điện) + 話 (Nói chuyện)", sentenceJp: "母に電話をかけます。", sentenceVi: "Tôi gọi điện thoại cho mẹ." },
      { word: "電気", reading: "でんき", hanvietCompound: "ĐIỆN KHÍ", meaning: "Điện / Đèn điện", breakdown: "電 (Điện) + 気 (Khí)", sentenceJp: "電気を消してください。", sentenceVi: "Xin hãy tắt đèn điện đi." }
    ]
  },
  {
    id: 65,
    topicId: 5,
    kanji: "花",
    on: "カ",
    kun: "はな",
    meaning: "Bông hoa",
    hanviet: "Hoa",
    strokes: 7,
    radical: "艹",
    radicalMeaning: "Thảo (Cỏ cây)",
    mnemonic: "Loài thảo mộc (艹 - Thảo) biến Hóa (化) kỳ diệu nở ra Bông hoa (花) rực rỡ.",
    visualCue: "Bộ Thảo đầu (艹) ở trên + chữ Hóa (化 = 亻 + 匕) ở dưới.",
    decomposition: [{ part: "艹", label: "Thảo (Cây cỏ)" }, { part: "亻", label: "Nhân đứng" }, { part: "匕", label: "Chủy (Sự biến hóa)" }],
    confusables: [
      { kanji: "草", hanviet: "Thảo", meaning: "Cỏ", diffTip: "Chữ Thảo (Cỏ) bên dưới bộ 艹 là chữ Tảo (早 = 日 + 十), còn chữ Hoa bên dưới là chữ Hóa (化)" }
    ],
    vocabItems: [
      { word: "花", reading: "はな", hanvietCompound: "HOA", meaning: "Hoa", breakdown: "花 (Hoa)", sentenceJp: "テーブルに花を飾ります。", sentenceVi: "Tôi trang trí hoa trên bàn." },
      { word: "花見", reading: "はなみ", hanvietCompound: "HOA KIẾN", meaning: "Ngắm hoa anh đào", breakdown: "花 (Hoa) + 見 (Ngắm)", sentenceJp: "春に友だちと花見をします。", sentenceVi: "Mùa xuân tôi đi ngắm hoa cùng bạn bè." },
      { word: "花火", reading: "はなび", hanvietCompound: "HOA HỎA", meaning: "Pháo hoa", breakdown: "花 (Hoa) + 火 (Lửa)", sentenceJp: "夏祭りで花火を見ました。", sentenceVi: "Tôi đã xem pháo hoa ở lễ hội mùa hè." }
    ]
  },
  {
    id: 66,
    topicId: 5,
    kanji: "草",
    on: "ソウ",
    kun: "くさ",
    meaning: "Cỏ",
    hanviet: "Thảo",
    strokes: 9,
    radical: "艹",
    radicalMeaning: "Thảo (Cỏ cây)",
    mnemonic: "Loài thực vật (艹) đón ánh Mặt trời (日) mọc lên từ sáng sớm trên thảm đất (十) là Cỏ (草).",
    visualCue: "Bộ Thảo (艹) ở trên + Mặt trời (日) ở giữa + chữ Thập (十) ở dưới.",
    decomposition: [{ part: "艹", label: "Thảo (Thực vật)" }, { part: "日", label: "Nhật (Ánh nắng sớm)" }, { part: "十", label: "Thập (Mầm vươn lên)" }],
    confusables: [
      { kanji: "花", hanviet: "Hoa", meaning: "Hoa", diffTip: "Chữ Hoa phần dưới là 化 (亻+匕), chữ Thảo phần dưới là 早 (日+十)" }
    ],
    vocabItems: [
      { word: "草", reading: "くさ", hanvietCompound: "THẢO", meaning: "Cỏ", breakdown: "草 (Thảo - Cỏ)", sentenceJp: "牛が草を食べています。", sentenceVi: "Con bò đang ăn cỏ." },
      { word: "草原", reading: "そうげん", hanvietCompound: "THẢO NGUYÊN", meaning: "Thảo nguyên / Đồng cỏ", breakdown: "草 (Cỏ) + 原 (Cánh đồng)", sentenceJp: "広い草原を走ります。", sentenceVi: "Chạy trên thảo nguyên rộng lớn." }
    ]
  },
  {
    id: 67,
    topicId: 5,
    kanji: "石",
    on: "セキ / シャク",
    kun: "いし",
    meaning: "Hòn đá",
    hanviet: "Thạch",
    strokes: 5,
    radical: "石",
    radicalMeaning: "Thạch (Đá)",
    mnemonic: "Dưới vách núi (厂) có một Hòn đá (口) vuông vức nằm lăn lóc.",
    visualCue: "Vách núi (厂) ở trên (nét phẩy KHÔNG đâmทะลุ lên đỉnh) + hòn đá (口) ở dưới.",
    decomposition: [{ part: "厂", label: "Hán (Vách sườn núi)" }, { part: "口", label: "Hòn đá dưới chân vách" }],
    confusables: [
      { kanji: "右", hanviet: "Hữu", meaning: "Bên phải", diffTip: "Chữ Hữu có nét phẩy đâm xuyên vượt lên trên nét ngang đầu; còn chữ Thạch nét phẩy bắt đầu từ dưới nét ngang" }
    ],
    vocabItems: [
      { word: "石", reading: "いし", hanvietCompound: "THẠCH", meaning: "Hòn đá / Sỏi đá", breakdown: "石 (Thạch - Đá)", sentenceJp: "庭に大きい石があります。", sentenceVi: "Trong vườn có một tảng đá lớn." },
      { word: "石けん", reading: "せっけん", hanvietCompound: "THẠCH", meaning: "Xà phòng", breakdown: "石 (Thạch) + けん", sentenceJp: "石けんで手を洗います。", sentenceVi: "Tôi rửa tay bằng xà phòng." }
    ]
  },
  {
    id: 68,
    topicId: 5,
    kanji: "竹",
    on: "チク",
    kun: "たけ",
    meaning: "Cây tre, Trúc",
    hanviet: "Trúc",
    strokes: 6,
    radical: "竹",
    radicalMeaning: "Trúc (Cây tre)",
    mnemonic: "Hai khóm Tre trúc (竹) mọc thẳng tắp với cành lá rủ nhẹ sang hai bên.",
    visualCue: "2 thân tre đứng song song, mỗi thân có lá trúc ở đỉnh.",
    decomposition: [{ part: "亇", label: "Khóm trúc trái" }, { part: "亇", label: "Khóm trúc phải" }],
    confusables: [
      { kanji: "林", hanviet: "Lâm", meaning: "Rừng thưa", diffTip: "Chữ Lâm có 2 nhánh rễ tỏa ra ở dưới mỗi cây, còn chữ Trúc là 2 thân tre thẳng đứng" }
    ],
    vocabItems: [
      { word: "竹", reading: "たけ", hanvietCompound: "TRÚC", meaning: "Cây tre / Trúc", breakdown: "竹 (Trúc - Tre)", sentenceJp: "京都の竹の道は有名です。", sentenceVi: "Con đường rừng trúc ở Kyoto rất nổi tiếng." },
      { word: "竹の子", reading: "たけのこ", hanvietCompound: "TRÚC TỬ", meaning: "Măng tre", breakdown: "竹 (Tre) + の + 子 (Con)", sentenceJp: "春に竹の子を食べます。", sentenceVi: "Mùa xuân người ta ăn măng tre." }
    ]
  },
  {
    id: 69,
    topicId: 5,
    kanji: "金",
    on: "キン / コン",
    kun: "かね",
    meaning: "Tiền, Vàng, Thứ Sáu",
    hanviet: "Kim",
    strokes: 8,
    radical: "金",
    radicalMeaning: "Kim (Kim loại, Vàng)",
    mnemonic: "Dưới mái núi (人), vị Vua (王) cất giấu hai thỏi Vàng và Tiền bạc (丷).",
    visualCue: "Mái chữ Nhân (人) ở trên + chữ Vương (王) có 2 hạt vàng lấp lánh hai bên.",
    decomposition: [{ part: "人", label: "Mái mỏ khoáng sản" }, { part: "王", label: "Vương (Chủ kho báu)" }, { part: "丷", label: "Hai thỏi vàng" }],
    confusables: [
      { kanji: "今", hanviet: "Kim", meaning: "Bây giờ", diffTip: "Chữ Kim (Bây giờ) chỉ có 4 nét đơn giản, còn Kim (Tiền/Vàng) có 8 nét với kho vàng bên dưới" },
      { kanji: "会", hanviet: "Hội", meaning: "Gặp gỡ", diffTip: "Chữ Hội phía dưới mái là đám mây (云), không phải thỏi vàng" }
    ],
    vocabItems: [
      { word: "お金", reading: "おかね", hanvietCompound: "KIM", meaning: "Tiền bạc", breakdown: "お + 金 (Tiền)", sentenceJp: "お金がたくさんあります。", sentenceVi: "Tôi có nhiều tiền." },
      { word: "金曜日", reading: "きんようび", hanvietCompound: "KIM DIỆU NHẬT", meaning: "Thứ Sáu", breakdown: "金 (Kim) + 曜日 (Thứ)", sentenceJp: "金曜日の夜に映画を見ます。", sentenceVi: "Tối thứ Sáu tôi xem phim." },
      { word: "料金", reading: "りょうきん", hanvietCompound: "LIỆU KIM", meaning: "Phí / Cước phí", breakdown: "料 (Phí) + 金 (Tiền)", sentenceJp: "バスの料金は二百円です。", sentenceVi: "Tiền vé xe buýt là 200 Yên." }
    ]
  },

  // ===================== CHỦ ĐỀ 6: CON NGƯỜI & CƠ THỂ (IDs 70-75, kết hợp 44-47) =====================
  {
    id: 70,
    topicId: 6,
    kanji: "目",
    on: "モク / ボク",
    kun: "め",
    meaning: "Mắt, Thứ tự",
    hanviet: "Mục",
    strokes: 5,
    radical: "目",
    radicalMeaning: "Mục (Con mắt)",
    mnemonic: "Hình con Mắt (目) dựng dọc có hai vạch ngang ở giữa chính là tròng mắt và con ngươi.",
    visualCue: "Khung chữ nhật đứng có 2 vạch ngang chia làm 3 khoang.",
    decomposition: [{ part: "囗", label: "Hốc mắt" }, { part: "二", label: "Tròng mắt (2 vạch)" }],
    confusables: [
      { kanji: "日", hanviet: "Nhật", meaning: "Ngày / Mặt trời", diffTip: "Chữ Nhật chỉ có 1 vạch ngang ở giữa, còn chữ Mục (Mắt) có 2 vạch ngang" },
      { kanji: "耳", hanviet: "Nhĩ", meaning: "Tai", diffTip: "Chữ Nhĩ (Tai) có nét ngang trên và dưới thò dài ra ngoài khung" }
    ],
    vocabItems: [
      { word: "目", reading: "め", hanvietCompound: "MỤC", meaning: "Đôi mắt", breakdown: "目 (Mục - Mắt)", sentenceJp: "彼女は目が大きいです。", sentenceVi: "Cô ấy có đôi mắt to." },
      { word: "一日目", reading: "いちにちめ", hanvietCompound: "NHẤT NHẬT MỤC", meaning: "Ngày thứ nhất", breakdown: "一日 (1 ngày) + 目 (Thứ tự)", sentenceJp: "旅行の一日目は京都へ行きます。", sentenceVi: "Ngày đầu tiên của chuyến du lịch tôi đi Kyoto." },
      { word: "目薬", reading: "めぐすり", hanvietCompound: "MỤC DƯỢC", meaning: "Thuốc nhỏ mắt", breakdown: "目 (Mắt) + 薬 (Thuốc)", sentenceJp: "目薬をさします。", sentenceVi: "Tôi nhỏ thuốc nhỏ mắt." }
    ]
  },
  {
    id: 71,
    topicId: 6,
    kanji: "耳",
    on: "ジ",
    kun: "みみ",
    meaning: "Cái tai",
    hanviet: "Nhĩ",
    strokes: 6,
    radical: "耳",
    radicalMeaning: "Nhĩ (Cái tai)",
    mnemonic: "Hình vành Tai (耳) với vành trên, dái tai dưới thò dài ra và các nếp gấp ống tai ở giữa.",
    visualCue: "Khung giống chữ Mục nhưng nét ngang đỉnh và nét hất đáy vươn dài ra hai bên.",
    decomposition: [{ part: "耳", label: "Nhĩ (Vành tai và ống tai)" }],
    confusables: [
      { kanji: "目", hanviet: "Mục", meaning: "Mắt", diffTip: "Chữ Mục là hình chữ nhật khép gọn, còn chữ Nhĩ có vành tai thò ra ở đỉnh và đáy" },
      { kanji: "聞", hanviet: "Văn", meaning: "Nghe", diffTip: "Chữ Văn (Nghe) là cái tai (耳) đặt bên trong khung cổng (門)" }
    ],
    vocabItems: [
      { word: "耳", reading: "みみ", hanvietCompound: "NHĨ", meaning: "Cái tai", breakdown: "耳 (Nhĩ - Tai)", sentenceJp: "うさぎは耳が長いです。", sentenceVi: "Con thỏ có đôi tai dài." },
      { word: "耳鼻科", reading: "じびか", hanvietCompound: "NHĨ TỴ KHOA", meaning: "Khoa Tai Mũi Họng", breakdown: "耳 (Tai) + 鼻 (Mũi) + 科 (Khoa)", sentenceJp: "耳が痛いので耳鼻科へ行きます。", sentenceVi: "Vì đau tai nên tôi đi khám khoa Tai Mũi Họng." }
    ]
  },
  {
    id: 72,
    topicId: 6,
    kanji: "口",
    on: "コウ / ク",
    kun: "くち",
    meaning: "Miệng, Cửa ra vào",
    hanviet: "Khẩu",
    strokes: 3,
    radical: "口",
    radicalMeaning: "Khẩu (Cái miệng)",
    mnemonic: "Hình cái Miệng (口) đang há to hoặc khung Cửa ra vào nhà ga.",
    visualCue: "Khung hình vuông trống rỗng bên trong (3 nét).",
    decomposition: [{ part: "口", label: "Khẩu (Cái miệng / Khung cửa)" }],
    confusables: [
      { kanji: "日", hanviet: "Nhật", meaning: "Ngày", diffTip: "Chữ Nhật có 1 nét ngang ở giữa, còn chữ Khẩu trống rỗng" },
      { kanji: "四", hanviet: "Tứ", meaning: "Số 4", diffTip: "Chữ Tứ có 2 nét cong bên trong khung vuông" }
    ],
    vocabItems: [
      { word: "口", reading: "くち", hanvietCompound: "KHẨU", meaning: "Cái miệng", breakdown: "口 (Khẩu - Miệng)", sentenceJp: "口を大きく開けてください。", sentenceVi: "Xin hãy há to miệng ra." },
      { word: "入口", reading: "いりぐち", hanvietCompound: "NHẬP KHẨU", meaning: "Lối vào / Cửa vào", breakdown: "入 (Vào) + 口 (Cửa)", sentenceJp: "デパートの入口で待っています。", sentenceVi: "Tôi đợi ở cửa vào trung tâm thương mại." },
      { word: "出口", reading: "でぐち", hanvietCompound: "XUẤT KHẨU", meaning: "Lối ra / Cửa ra", breakdown: "出 (Ra) + 口 (Cửa)", sentenceJp: "駅の出口はどこですか。", sentenceVi: "Lối ra của nhà ga ở đâu vậy?" },
      { word: "人口", reading: "じんこう", hanvietCompound: "NHÂN KHẨU", meaning: "Dân số", breakdown: "人 (Người) + 口 (Nhân khẩu)", sentenceJp: "東京の人口はとても多いです。", sentenceVi: "Dân số Tokyo rất đông." }
    ]
  },
  {
    id: 73,
    topicId: 6,
    kanji: "手",
    on: "シュ",
    kun: "て",
    meaning: "Bàn tay",
    hanviet: "Thủ",
    strokes: 4,
    radical: "手",
    radicalMeaning: "Thủ (Bàn tay)",
    mnemonic: "Hình Bàn tay (手) xòe 3 ngón ngang và cổ tay cong móc ở giữa.",
    visualCue: "Nét phẩy trên đầu + 2 nét ngang + 1 trục sổ móc cong ở giữa.",
    decomposition: [{ part: "手", label: "Thủ (Các ngón tay và cổ tay)" }],
    confusables: [
      { kanji: "毛", hanviet: "Mao", meaning: "Lông / Tóc", diffTip: "Chữ Mao có đuôi móc cong dài sang phải ở đáy, còn chữ Thủ móc ngắn ở trục giữa" }
    ],
    vocabItems: [
      { word: "手", reading: "て", hanvietCompound: "THỦ", meaning: "Bàn tay", breakdown: "手 (Thủ - Tay)", sentenceJp: "食事の前に手を洗います。", sentenceVi: "Trước bữa ăn tôi rửa tay." },
      { word: "上手", reading: "じょうず", hanvietCompound: "THƯỢNG THỦ", meaning: "Giỏi / Khéo léo", breakdown: "上 (Cao) + 手 (Tay)", sentenceJp: "料理が上手ですね。", sentenceVi: "Bạn nấu ăn khéo quá nhỉ." },
      { word: "手紙", reading: "てがみ", hanvietCompound: "THỦ CHỈ", meaning: "Bức thư", breakdown: "手 (Tay) + 紙 (Giấy)", sentenceJp: "母に手紙を書きます。", sentenceVi: "Tôi viết thư cho mẹ." },
      { word: "切手", reading: "きって", hanvietCompound: "THIẾT THỦ", meaning: "Con tem", breakdown: "切 (Cắt) + 手 (Tay)", sentenceJp: "郵便局で切手を買います。", sentenceVi: "Tôi mua tem ở bưu điện." }
    ]
  },
  {
    id: 74,
    topicId: 6,
    kanji: "足",
    on: "ソク",
    kun: "あし / た.りる",
    meaning: "Bàn chân, Đôi chân, Đủ",
    hanviet: "Túc",
    strokes: 7,
    radical: "足",
    radicalMeaning: "Túc (Bàn chân)",
    mnemonic: "Phía trên là đầu gối (口), phía dưới là cẳng chân và Bàn chân (止) đang bước đi.",
    visualCue: "Ô vuông đầu gối (口) ở trên + cẳng chân và bàn chân bước ra ở dưới.",
    decomposition: [{ part: "口", label: "Đầu gối" }, { part: "止", label: "Chỉ (Bàn chân bước)" }],
    confusables: [
      { kanji: "走", hanviet: "Tẩu", meaning: "Chạy", diffTip: "Chữ Tẩu (Chạy) phía trên là chữ Thổ (土), còn chữ Túc (Chân) phía trên là chữ Khẩu (口)" }
    ],
    vocabItems: [
      { word: "足", reading: "あし", hanvietCompound: "TÚC", meaning: "Chân / Bàn chân", breakdown: "足 (Túc - Chân)", sentenceJp: "たくさん歩いて足が痛いです。", sentenceVi: "Đi bộ nhiều nên tôi bị đau chân." },
      { word: "二足", reading: "にそく", hanvietCompound: "NHỊ TÚC", meaning: "2 đôi (giày, tất)", breakdown: "二 (Hai) + 足 (Đôi giày/tất)", sentenceJp: "靴下を二足買いました。", sentenceVi: "Tôi đã mua hai đôi tất." },
      { word: "足りる", reading: "たりる", hanvietCompound: "TÚC", meaning: "Đủ", breakdown: "足 (Đủ) + りる", sentenceJp: "お金が足りません。", sentenceVi: "Không đủ tiền." }
    ]
  },
  {
    id: 75,
    topicId: 6,
    kanji: "力",
    on: "リョク / リキ",
    kun: "ちから",
    meaning: "Sức lực, Năng lực",
    hanviet: "Lực",
    strokes: 2,
    radical: "力",
    radicalMeaning: "Lực (Sức mạnh)",
    mnemonic: "Cánh tay gồng lên nổi bắp thịt cuồn cuộn thể hiện Sức lực (力).",
    visualCue: "Nét ngang gập móc xuống dưới + nét phẩy đâm xuyên từ trên đỉnh xuống trái.",
    decomposition: [{ part: "力", label: "Lực (Cánh tay gồng cơ bắp)" }],
    confusables: [
      { kanji: "刀", hanviet: "Đao", meaning: "Con dao", diffTip: "Chữ Đao có nét phẩy KHÔNG đâm xuyên lên trên nét ngang; chữ Lực đâm xuyên lên trên" },
      { kanji: "九", hanviet: "Cửu", meaning: "Số 9", diffTip: "Chữ Cửu có đuôi móc hất ngửa lên bên phải, còn chữ Lực quặp móc xuống dưới" }
    ],
    vocabItems: [
      { word: "力", reading: "ちから", hanvietCompound: "LỰC", meaning: "Sức mạnh / Sức lực", breakdown: "力 (Lực)", sentenceJp: "彼は力が強いです。", sentenceVi: "Anh ấy có sức khỏe rất mạnh." },
      { word: "能力", reading: "のうりょく", hanvietCompound: "NĂNG LỰC", meaning: "Năng lực", breakdown: "能 (Năng) + 力 (Lực)", sentenceJp: "日本語の能力を上げます。", sentenceVi: "Tôi nâng cao năng lực tiếng Nhật." }
    ]
  },

  // ===================== CHỦ ĐỀ 7: GIA ĐÌNH & XÃ HỘI (IDs 76-83) =====================
  {
    id: 76,
    topicId: 7,
    kanji: "父",
    on: "フ",
    kun: "ちち / とう",
    meaning: "Cha, Bố",
    hanviet: "Phụ",
    strokes: 4,
    radical: "父",
    radicalMeaning: "Phụ (Người cha)",
    mnemonic: "Người Cha (父) có hàng ria mép uy nghiêm ở trên và hai cánh tay bắt chéo vững vàng ở dưới.",
    visualCue: "2 nét phẩy chấm như hàng ria trên + 2 nét chéo chữ X ở dưới.",
    decomposition: [{ part: "丷", label: "Đôi mày / Ria mép" }, { part: "乂", label: "Hai tay bắt chéo trụ cột" }],
    confusables: [
      { kanji: "文", hanviet: "Văn", meaning: "Văn chương", diffTip: "Chữ Văn trên đỉnh có dấu chấm và nét ngang liền (亠), còn chữ Phụ trên đỉnh là 2 nét tách hai bên" }
    ],
    vocabItems: [
      { word: "父", reading: "ちち", hanvietCompound: "PHỤ", meaning: "Bố tôi (khi kể với người khác)", breakdown: "父 (Phụ - Cha)", sentenceJp: "父は銀行で働いています。", sentenceVi: "Bố tôi làm việc ở ngân hàng." },
      { word: "お父さん", reading: "おとうさん", hanvietCompound: "PHỤ", meaning: "Bố (gọi trực tiếp / bố người khác)", breakdown: "お + 父 (Bố) + さん", sentenceJp: "お父さんはお元気ですか。", sentenceVi: "Bố của bạn có khỏe không?" },
      { word: "父母", reading: "ふぼ", hanvietCompound: "PHỤ MẪU", meaning: "Cha mẹ", breakdown: "父 (Cha) + 母 (Mẹ)", sentenceJp: "週末に父母に会います。", sentenceVi: "Cuối tuần tôi gặp bố mẹ." }
    ]
  },
  {
    id: 77,
    topicId: 7,
    kanji: "母",
    on: "ボ",
    kun: "はは / かあ",
    meaning: "Mẹ",
    hanviet: "Mẫu",
    strokes: 5,
    radical: "毋",
    radicalMeaning: "Mẫu (Người mẹ)",
    mnemonic: "Hình tượng bầu sữa ấm áp (hai dấu chấm ở giữa) của người Mẹ (母) nuôi con khôn lớn.",
    visualCue: "Khung nghiêng có nét ngang xuyên giữa và 2 dấu chấm đối xứng trên-dưới.",
    decomposition: [{ part: "毋", label: "Khung vòng tay mẹ" }, { part: "丶", label: "Hai giọt sữa mẹ" }],
    confusables: [
      { kanji: "毎", hanviet: "Mỗi", meaning: "Mỗi (ngày)", diffTip: "Chữ Mỗi có thêm chiếc mũ (𠂉) trên đầu, còn chữ Mẫu không có mũ" }
    ],
    vocabItems: [
      { word: "母", reading: "はは", hanvietCompound: "MẪU", meaning: "Mẹ tôi", breakdown: "母 (Mẫu - Mẹ)", sentenceJp: "母の料理はとてもおいしいです。", sentenceVi: "Món ăn mẹ tôi nấu rất ngon." },
      { word: "お母さん", reading: "おかあさん", hanvietCompound: "MẪU", meaning: "Mẹ (gọi trực tiếp / mẹ người khác)", breakdown: "お + 母 (Mẹ) + さん", sentenceJp: "お母さんに花をあげました。", sentenceVi: "Tôi đã tặng hoa cho mẹ." },
      { word: "母の日", reading: "ははのひ", hanvietCompound: "MẪU NHẬT", meaning: "Ngày của Mẹ", breakdown: "母 (Mẹ) + の + 日 (Ngày)", sentenceJp: "日曜日は母の日です。", sentenceVi: "Chủ nhật là Ngày của Mẹ." }
    ]
  },
  {
    id: 78,
    topicId: 7,
    kanji: "友",
    on: "ユウ",
    kun: "とも",
    meaning: "Bạn bè",
    hanviet: "Hữu",
    strokes: 4,
    radical: "又",
    radicalMeaning: "Hựu (Bàn tay)",
    mnemonic: "Hai bàn tay (𠂇 và 又) nắm chặt lấy nhau kết tình Bạn bè (友).",
    visualCue: "Cánh tay (𠂇) ở trên + bàn tay bắt chéo (又) ở dưới.",
    decomposition: [{ part: "𠂇", label: "Bàn tay thứ nhất" }, { part: "又", label: "Hựu (Bàn tay thứ hai bắt tay)" }],
    confusables: [
      { kanji: "左", hanviet: "Tả", meaning: "Bên trái", diffTip: "Chữ Tả ở dưới là chữ Công (工), còn chữ Hữu (Bạn) ở dưới là bàn tay (又)" },
      { kanji: "右", hanviet: "Hữu", meaning: "Bên phải", diffTip: "Chữ Hữu (Phải) ở dưới là cái miệng (口)" }
    ],
    vocabItems: [
      { word: "友だち", reading: "ともだち", hanvietCompound: "HỮU", meaning: "Bạn bè", breakdown: "友 (Bạn) + だち", sentenceJp: "友だちとカフェへ行きます。", sentenceVi: "Tôi đi cà phê với bạn." },
      { word: "友人", reading: "ゆうじん", hanvietCompound: "HỮU NHÂN", meaning: "Người bạn", breakdown: "友 (Bạn) + 人 (Người)", sentenceJp: "日本の友人に手紙を書きます。", sentenceVi: "Tôi viết thư cho người bạn Nhật." }
    ]
  },
  {
    id: 79,
    topicId: 7,
    kanji: "名",
    on: "メイ / ミョウ",
    kun: "な",
    meaning: "Tên, Danh tiếng",
    hanviet: "Danh",
    strokes: 6,
    radical: "口",
    radicalMeaning: "Khẩu (Cái miệng)",
    mnemonic: "Trời tối (夕 - Tịch) không nhìn rõ mặt nhau nên phải dùng Miệng (口) xưng Tên (名).",
    visualCue: "Phía trên là vầng trăng tối (夕), phía dưới là cái Miệng (口).",
    decomposition: [{ part: "夕", label: "Tịch (Buổi tối)" }, { part: "口", label: "Khẩu (Miệng gọi tên)" }],
    confusables: [
      { kanji: "外", hanviet: "Ngoại", meaning: "Bên ngoài", diffTip: "Chữ Ngoại bên phải là bộ Bốc (卜), còn chữ Danh bên dưới là cái Miệng (口)" }
    ],
    vocabItems: [
      { word: "名前", reading: "なまえ", hanvietCompound: "DANH TIỀN", meaning: "Tên", breakdown: "名 (Tên) + 前 (Trước)", sentenceJp: "ここに名前を書いてください。", sentenceVi: "Xin hãy viết tên vào đây." },
      { word: "有名", reading: "ゆうめい", hanvietCompound: "HỮU DANH", meaning: "Nổi tiếng", breakdown: "有 (Có) + 名 (Danh tiếng)", sentenceJp: "京都は有名なお寺が多いです。", sentenceVi: "Kyoto có nhiều ngôi chùa nổi tiếng." },
      { word: "名刺", reading: "めいし", hanvietCompound: "DANH THÍCH", meaning: "Danh thiếp", breakdown: "名 (Tên) + 刺 (Thẻ)", sentenceJp: "名刺をどうぞよろしくお願いします。", sentenceVi: "Xin gửi danh thiếp, rất mong được giúp đỡ." }
    ]
  },
  {
    id: 80,
    topicId: 7,
    kanji: "国",
    on: "コク",
    kun: "くに",
    meaning: "Đất nước, Quốc gia",
    hanviet: "Quốc",
    strokes: 8,
    radical: "囗",
    radicalMeaning: "Vi (Biên giới bao quanh)",
    mnemonic: "Đường biên giới (囗) bảo vệ viên Ngọc báu (玉) của nhà vua tạo nên một Quốc gia (国).",
    visualCue: "Khung vuông biên giới (囗) bao trọn chữ Ngọc (玉 = 王 + chấm) bên trong.",
    decomposition: [{ part: "囗", label: "Vi (Biên giới quốc gia)" }, { part: "玉", label: "Ngọc (Ấn ngọc của vua)" }],
    confusables: [
      { kanji: "王", hanviet: "Vương", meaning: "Vua", diffTip: "Chữ Vương không có khung biên giới bao ngoài và không có dấu chấm ngọc" }
    ],
    vocabItems: [
      { word: "国", reading: "くに", hanvietCompound: "QUỐC", meaning: "Đất nước / Quê hương", breakdown: "国 (Quốc)", sentenceJp: "お国はどちらですか。", sentenceVi: "Đất nước của bạn ở đâu vậy?" },
      { word: "外国", reading: "がいこく", hanvietCompound: "NGOẠI QUỐC", meaning: "Nước ngoài", breakdown: "外 (Ngoài) + 国 (Nước)", sentenceJp: "外国の文化を勉強します。", sentenceVi: "Tôi tìm hiểu văn hóa nước ngoài." },
      { word: "中国", reading: "ちゅうごく", hanvietCompound: "TRUNG QUỐC", meaning: "Trung Quốc", breakdown: "中 (Trung) + 国 (Quốc)", sentenceJp: "中国語を少し話せます。", sentenceVi: "Tôi có thể nói một chút tiếng Trung." }
    ]
  },
  {
    id: 81,
    topicId: 7,
    kanji: "王",
    on: "オウ",
    kun: "",
    meaning: "Vua",
    hanviet: "Vương",
    strokes: 4,
    radical: "玉",
    radicalMeaning: "Ngọc / Vương",
    mnemonic: "Người nối kết cả 3 cõi Thiên - Nhân - Địa (三) bằng một trục quyền lực (丨) chính là Vua (王).",
    visualCue: "Chữ Tam (三) có 1 nét sổ dọc nối chính giữa 3 nét ngang.",
    decomposition: [{ part: "三", label: "Tam (Thiên - Nhân - Địa)" }, { part: "丨", label: "Trục quyền lực nhà vua" }],
    confusables: [
      { kanji: "三", hanviet: "Tam", meaning: "Số 3", diffTip: "Chữ Tam không có nét sổ dọc ở giữa" },
      { kanji: "土", hanviet: "Thổ", meaning: "Đất", diffTip: "Chữ Thổ chỉ có 2 nét ngang, còn chữ Vương có 3 nét ngang" }
    ],
    vocabItems: [
      { word: "王様", reading: "おうさま", hanvietCompound: "VƯƠNG DẠNG", meaning: "Đức vua / Quốc vương", breakdown: "王 (Vua) + 様 (Ngài)", sentenceJp: "昔、この国に王様がいました。", sentenceVi: "Ngày xưa ở đất nước này có một vị vua." },
      { word: "王国", reading: "おうこく", hanvietCompound: "VƯƠNG QUỐC", meaning: "Vương quốc", breakdown: "王 (Vua) + 国 (Nước)", sentenceJp: "美しい王国の物語です。", sentenceVi: "Đó là câu chuyện về một vương quốc xinh đẹp." }
    ]
  },
  {
    id: 82,
    topicId: 7,
    kanji: "社",
    on: "シャ",
    kun: "やしろ",
    meaning: "Công ty, Đền thần",
    hanviet: "Xã",
    strokes: 7,
    radical: "示",
    radicalMeaning: "Thị (Thần linh, Lễ tế)",
    mnemonic: "Bàn thờ Thần (礻) dựng trên vùng Đất (土) nơi mọi người tụ họp lập nên Đền thần và Công ty (社).",
    visualCue: "Bên trái là bộ Thị (礻), bên phải là chữ Thổ (土).",
    decomposition: [{ part: "礻", label: "Thị (Bàn thờ thần)" }, { part: "土", label: "Thổ (Vùng đất)" }],
    confusables: [
      { kanji: "休", hanviet: "Hưu", meaning: "Nghỉ", diffTip: "Chữ Hưu bên trái là bộ Nhân (亻- 2 nét), chữ Xã bên trái là bộ Thị (礻- 4 nét)" }
    ],
    vocabItems: [
      { word: "会社", reading: "かいしゃ", hanvietCompound: "HỘI XÃ", meaning: "Công ty", breakdown: "会 (Hội họp) + 社 (Xã)", sentenceJp: "父は日本の会社で働いています。", sentenceVi: "Bố tôi làm việc ở một công ty Nhật Bản." },
      { word: "社長", reading: "しゃちょう", hanvietCompound: "XÃ TRƯỞNG", meaning: "Giám đốc", breakdown: "社 (Công ty) + 長 (Trưởng)", sentenceJp: "社長にレポートを出しました。", sentenceVi: "Tôi đã nộp báo cáo cho giám đốc." },
      { word: "神社", reading: "じんじゃ", hanvietCompound: "THẦN XÃ", meaning: "Đền thần Shinto (Biến âm じゃ)", breakdown: "神 (Thần) + 社 (Đền)", sentenceJp: "お正月に神社へ行きます。", sentenceVi: "Dịp năm mới tôi đi lễ đền thần." }
    ]
  },
  {
    id: 83,
    topicId: 7,
    kanji: "会",
    on: "カイ / エ",
    kun: "あ.う",
    meaning: "Gặp gỡ, Hội họp",
    hanviet: "Hội",
    strokes: 6,
    radical: "人",
    radicalMeaning: "Nhân (Người)",
    mnemonic: "Mọi người tụ tập dưới một mái nhà (人) đông như mây (云) để Gặp gỡ và Hội họp (会).",
    visualCue: "Mái chữ Nhân (人) ở trên + chữ Vân (云 - đám mây) ở dưới.",
    decomposition: [{ part: "人", label: "Nhân (Mái nhà chung)" }, { part: "云", label: "Vân (Đám mây tụ hội)" }],
    confusables: [
      { kanji: "今", hanviet: "Kim", meaning: "Bây giờ", diffTip: "Chữ Kim phía dưới là nét gập đơn giản (4 nét), còn chữ Hội phía dưới có chữ Vân (云 - 6 nét)" }
    ],
    vocabItems: [
      { word: "会う", reading: "あう", hanvietCompound: "HỘI", meaning: "Gặp gỡ", breakdown: "会 (Gặp) + う", sentenceJp: "駅で友だちに会います。", sentenceVi: "Tôi gặp bạn ở nhà ga." },
      { word: "会社", reading: "かいしゃ", hanvietCompound: "HỘI XÃ", meaning: "Công ty", breakdown: "会 (Hội) + 社 (Xã)", sentenceJp: "毎日バスで会社へ行きます。", sentenceVi: "Mỗi ngày tôi đi làm bằng xe buýt." },
      { word: "会社員", reading: "かいしゃいん", hanvietCompound: "HỘI XÃ VIÊN", meaning: "Nhân viên công ty", breakdown: "会社 (Công ty) + 員 (Nhân viên)", sentenceJp: "姉は会社員です。", sentenceVi: "Chị gái tôi là nhân viên công ty." },
      { word: "会話", reading: "かいわ", hanvietCompound: "HỘI THOẠI", meaning: "Hội thoại / Trò chuyện", breakdown: "会 (Gặp) + 話 (Nói chuyện)", sentenceJp: "日本語の会話を練習します。", sentenceVi: "Tôi luyện tập hội thoại tiếng Nhật." }
    ]
  },

  // ===================== CHỦ ĐỀ 8: TRƯỜNG HỌC & TRI THỨC (IDs 84-89, kết hợp 48-50) =====================
  {
    id: 84,
    topicId: 8,
    kanji: "本",
    on: "ホン",
    kun: "もと",
    meaning: "Sách, Gốc rễ, Nhật Bản",
    hanviet: "Bổn / Bản",
    strokes: 5,
    radical: "木",
    radicalMeaning: "Mộc (Cây gỗ)",
    mnemonic: "Đánh dấu một nét ngang vào đúng phần Gốc của cái Cây (木) nơi làm ra giấy in Sách (本).",
    visualCue: "Chữ Mộc (木) có thêm 1 vạch ngang ngắn ở phần gốc dưới.",
    decomposition: [{ part: "木", label: "Mộc (Cây gỗ)" }, { part: "一", label: "Vạch đánh dấu phần gốc" }],
    confusables: [
      { kanji: "木", hanviet: "Mộc", meaning: "Cây", diffTip: "Chữ Mộc không có vạch ngang nhỏ ở phần gốc dưới" },
      { kanji: "休", hanviet: "Hưu", meaning: "Nghỉ", diffTip: "Chữ Hưu có thêm bộ Nhân (亻) ở bên trái chữ Mộc" }
    ],
    vocabItems: [
      { word: "本", reading: "ほん", hanvietCompound: "BỔN", meaning: "Quyển sách", breakdown: "本 (Bổn - Sách)", sentenceJp: "図書館で本を借ります。", sentenceVi: "Tôi mượn sách ở thư viện." },
      { word: "日本", reading: "にほん / にっぽん", hanvietCompound: "NHẬT BẢN", meaning: "Nước Nhật Bản", breakdown: "日 (Mặt trời) + 本 (Gốc)", sentenceJp: "日本が大好きです。", sentenceVi: "Tôi rất yêu nước Nhật." },
      { word: "本屋", reading: "ほんや", hanvietCompound: "BỔN ỐC", meaning: "Hiệu sách", breakdown: "本 (Sách) + 屋 (Cửa tiệm)", sentenceJp: "本屋で辞書を買いました。", sentenceVi: "Tôi đã mua từ điển ở hiệu sách." }
    ]
  },
  {
    id: 85,
    topicId: 8,
    kanji: "文",
    on: "ブン / モン",
    kun: "ふみ",
    meaning: "Câu văn, Văn hóa",
    hanviet: "Văn",
    strokes: 4,
    radical: "文",
    radicalMeaning: "Văn (Văn chương)",
    mnemonic: "Hình nét bút bắt chéo uyển chuyển dưới ngọn đèn (亠) tạo nên áng Văn chương (文).",
    visualCue: "Chấm ngang trên đầu (亠) + 2 nét phẩy mác bắt chéo chữ X ở dưới.",
    decomposition: [{ part: "亠", label: "Đầu (Chấm ngang)" }, { part: "乂", label: "Nét bút đan chéo" }],
    confusables: [
      { kanji: "父", hanviet: "Phụ", meaning: "Cha", diffTip: "Chữ Phụ trên đầu là 2 chấm tách rời (丷), còn chữ Văn trên đầu là chấm và nét ngang liền (亠)" }
    ],
    vocabItems: [
      { word: "作文", reading: "さくぶん", hanvietCompound: "TÁC VĂN", meaning: "Bài văn / Viết văn", breakdown: "作 (Làm) + 文 (Văn)", sentenceJp: "日本語で作文を書きます。", sentenceVi: "Tôi viết bài văn bằng tiếng Nhật." },
      { word: "文化", reading: "ぶんか", hanvietCompound: "VĂN HÓA", meaning: "Văn hóa", breakdown: "文 (Văn) + 化 (Hóa)", sentenceJp: "日本の文化に興味があります。", sentenceVi: "Tôi có hứng thú với văn hóa Nhật Bản." },
      { word: "文学", reading: "ぶんがく", hanvietCompound: "VĂN HỌC", meaning: "Văn học", breakdown: "文 (Văn) + 学 (Học)", sentenceJp: "大学で文学を勉強しています。", sentenceVi: "Tôi đang học văn học ở trường đại học." }
    ]
  },
  {
    id: 86,
    topicId: 8,
    kanji: "字",
    on: "ジ",
    kun: "あざ",
    meaning: "Chữ viết, Ký tự",
    hanviet: "Tự",
    strokes: 6,
    radical: "子",
    radicalMeaning: "Tử (Đứa trẻ)",
    mnemonic: "Đứa trẻ (子) ngồi dưới Mái nhà (宀) tập viết từng Chữ (字).",
    visualCue: "Mái nhà (宀) ở trên + đứa trẻ (子) ở dưới.",
    decomposition: [{ part: "宀", label: "Miên (Mái nhà)" }, { part: "子", label: "Tử (Đứa trẻ tập viết)" }],
    confusables: [
      { kanji: "学", hanviet: "Học", meaning: "Học tập", diffTip: "Chữ Học có 3 chấm trên mái trường (⺍), còn chữ Tự chỉ có 1 chấm trên mái nhà (宀)" },
      { kanji: "安", hanviet: "An", meaning: "Rẻ / An", diffTip: "Chữ An dưới mái nhà là chữ Nữ (女), còn chữ Tự dưới mái nhà là chữ Tử (子)" }
    ],
    vocabItems: [
      { word: "漢字", reading: "かんじ", hanvietCompound: "HÁN TỰ", meaning: "Chữ Hán (Kanji)", breakdown: "漢 (Hán) + 字 (Chữ)", sentenceJp: "毎日漢字を十個覚えます。", sentenceVi: "Mỗi ngày tôi nhớ 10 chữ Hán." },
      { word: "文字", reading: "もじ", hanvietCompound: "VĂN TỰ", meaning: "Chữ viết / Ký tự", breakdown: "文 (Văn) + 字 (Tự)", sentenceJp: "大きい文字で書いてください。", sentenceVi: "Xin hãy viết bằng chữ to." },
      { word: "苗字", reading: "みょうじ", hanvietCompound: "MIÊU TỰ", meaning: "Họ (trong họ tên)", breakdown: "苗 (Dòng dõi) + 字 (Chữ)", sentenceJp: "日本人の苗字を覚えます。", sentenceVi: "Tôi ghi nhớ các họ của người Nhật." }
    ]
  },
  {
    id: 87,
    topicId: 8,
    kanji: "語",
    on: "ゴ",
    kun: "かた.る",
    meaning: "Ngôn ngữ, Tiếng",
    hanviet: "Ngữ",
    strokes: 14,
    radical: "言",
    radicalMeaning: "Ngôn (Lời nói)",
    mnemonic: "Lời nói (言) giao tiếp qua Năm (五) châu bốn bể bằng cái Miệng (口) tạo nên Ngôn ngữ (語).",
    visualCue: "Bên trái là bộ Ngôn (言), bên phải trên là số 5 (五), dưới là cái Miệng (口).",
    decomposition: [{ part: "言", label: "Ngôn (Lời nói)" }, { part: "五", label: "Ngũ (Năm châu)" }, { part: "口", label: "Khẩu (Cái miệng)" }],
    confusables: [
      { kanji: "話", hanviet: "Thoại", meaning: "Nói chuyện", diffTip: "Chữ Thoại bên phải là cái lưỡi (舌 = 千+口), còn chữ Ngữ bên phải trên là số 5 (五)" },
      { kanji: "読", hanviet: "Độc", meaning: "Đọc", diffTip: "Chữ Độc bên phải dưới là đôi chân (儿), không phải cái miệng (口)" }
    ],
    vocabItems: [
      { word: "日本語", reading: "にほんご", hanvietCompound: "NHẬT BẢN NGỮ", meaning: "Tiếng Nhật", breakdown: "日本 (Nhật Bản) + 語 (Tiếng)", sentenceJp: "日本語の勉強は楽しいです。", sentenceVi: "Việc học tiếng Nhật rất thú vị." },
      { word: "英語", reading: "えいご", hanvietCompound: "ANH NGỮ", meaning: "Tiếng Anh", breakdown: "英 (Nước Anh) + 語 (Tiếng)", sentenceJp: "英語で話しましょう。", sentenceVi: "Hãy nói chuyện bằng tiếng Anh nhé." },
      { word: "外国語", reading: "がいこくご", hanvietCompound: "NGOẠI QUỐC NGỮ", meaning: "Ngoại ngữ", breakdown: "外国 (Nước ngoài) + 語 (Tiếng)", sentenceJp: "外国語を学ぶのが好きです。", sentenceVi: "Tôi thích học ngoại ngữ." }
    ]
  },
  {
    id: 88,
    topicId: 8,
    kanji: "書",
    on: "ショ",
    kun: "か.く",
    meaning: "Viết, Sách vở",
    hanviet: "Thư",
    strokes: 10,
    radical: "曰",
    radicalMeaning: "Viết (Nói / Ghi chép)",
    mnemonic: "Tay cầm cây Bút lông (聿) chấm mực ghi chép những điều Mặt trời (日) chứng kiến thành Sách (書).",
    visualCue: "Phía trên là bàn tay cầm bút (聿 có nhiều nét ngang), phía dưới là chữ Nhật (日).",
    decomposition: [{ part: "聿", label: "Duật (Tay cầm cây bút)" }, { part: "日", label: "Trang sách ghi chép" }],
    confusables: [
      { kanji: "言", hanviet: "Ngôn", meaning: "Nói", diffTip: "Chữ Ngôn không có trục sổ dọc xuyên qua các nét ngang phía trên như chữ Thư" }
    ],
    vocabItems: [
      { word: "書く", reading: "かく", hanvietCompound: "THƯ", meaning: "Viết / Vẽ", breakdown: "書 (Viết) + く", sentenceJp: "ノートに漢字を書きます。", sentenceVi: "Tôi viết chữ Hán vào vở." },
      { word: "辞書", reading: "じしょ", hanvietCompound: "TỪ THƯ", meaning: "Từ điển", breakdown: "辞 (Từ ngữ) + 書 (Sách)", sentenceJp: "わからない言葉を辞書で調べます。", sentenceVi: "Tôi tra từ không biết trong từ điển." },
      { word: "図書館", reading: "としょかん", hanvietCompound: "ĐỒ THƯ QUÁN", meaning: "Thư viện", breakdown: "図書 (Sách) + 館 (Tòa nhà)", sentenceJp: "図書館で静かに勉強します。", sentenceVi: "Tôi học bài yên tĩnh trong thư viện." }
    ]
  },
  {
    id: 89,
    topicId: 8,
    kanji: "読",
    on: "ドク",
    kun: "よ.む",
    meaning: "Đọc",
    hanviet: "Độc",
    strokes: 14,
    radical: "言",
    radicalMeaning: "Ngôn (Lời nói)",
    mnemonic: "Nhìn chữ và phát ra Lời nói (言) vang khắp phố buôn bán (売) chính là Đọc (読).",
    visualCue: "Bên trái là bộ Ngôn (言), bên phải là chữ Mại (売 = 士 + 冖 + 儿).",
    decomposition: [{ part: "言", label: "Ngôn (Đọc thành tiếng)" }, { part: "売", label: "Mại (Phổ biến)" }],
    confusables: [
      { kanji: "語", hanviet: "Ngữ", meaning: "Ngôn ngữ", diffTip: "Chữ Ngữ bên phải là 五+口, còn chữ Độc bên phải là 士+冖+儿" },
      { kanji: "話", hanviet: "Thoại", meaning: "Nói chuyện", diffTip: "Chữ Thoại bên phải là cái lưỡi (舌)" }
    ],
    vocabItems: [
      { word: "読む", reading: "よむ", hanvietCompound: "ĐỘC", meaning: "Đọc", breakdown: "読 (Đọc) + む", sentenceJp: "寝る前に本を読みます。", sentenceVi: "Trước khi ngủ tôi đọc sách." },
      { word: "読書", reading: "どくしょ", hanvietCompound: "ĐỘC THƯ", meaning: "Việc đọc sách", breakdown: "読 (Đọc) + 書 (Sách)", sentenceJp: "趣味は読書です。", sentenceVi: "Sở thích của tôi là đọc sách." }
    ]
  },

  // ===================== CHỦ ĐỀ 9: ĐỘNG TỪ HÀNH ĐỘNG & GIAO TIẾP (IDs 90-101) =====================
  {
    id: 90,
    topicId: 9,
    kanji: "見",
    on: "ケン",
    kun: "み.る / み.える / み.せる",
    meaning: "Nhìn, Xem, Thấy",
    hanviet: "Kiến",
    strokes: 7,
    radical: "見",
    radicalMeaning: "Kiến (Nhìn thấy)",
    mnemonic: "Con Mắt (目) gắn thêm đôi chân (儿) chạy đi khắp nơi để Nhìn ngắm (見).",
    visualCue: "Phía trên là con mắt (目), phía dưới là đôi chân cong (儿).",
    decomposition: [{ part: "目", label: "Mục (Con mắt)" }, { part: "儿", label: "Nhân nhi (Đôi chân)" }],
    confusables: [
      { kanji: "買", hanviet: "Mãi", meaning: "Mua", diffTip: "Chữ Mãi (Mua) có thêm cái lưới (罒) ở trên cùng và 2 chân ngắn kiểu vỏ sò (貝)" },
      { kanji: "目", hanviet: "Mục", meaning: "Mắt", diffTip: "Chữ Mục chỉ có con mắt, không có đôi chân (儿) ở dưới" }
    ],
    vocabItems: [
      { word: "見る", reading: "みる", hanvietCompound: "KIẾN", meaning: "Xem / Nhìn", breakdown: "見 (Xem) + る", sentenceJp: "毎日ニュースを見ます。", sentenceVi: "Mỗi ngày tôi đều xem thời sự." },
      { word: "見せる", reading: "みせる", hanvietCompound: "KIẾN", meaning: "Cho xem / Đưa cho xem", breakdown: "見 (Xem) + せる", sentenceJp: "パスポートを見せてください。", sentenceVi: "Xin vui lòng cho xem hộ chiếu." },
      { word: "花見", reading: "はなみ", hanvietCompound: "HOA KIẾN", meaning: "Ngắm hoa anh đào", breakdown: "花 (Hoa) + 見 (Ngắm)", sentenceJp: "公園で花見をします。", sentenceVi: "Tôi ngắm hoa anh đào ở công viên." }
    ]
  },
  {
    id: 91,
    topicId: 9,
    kanji: "聞",
    on: "ブン / モン",
    kun: "き.く / き.こえる",
    meaning: "Nghe, Hỏi",
    hanviet: "Văn",
    strokes: 14,
    radical: "耳",
    radicalMeaning: "Nhĩ (Cái tai)",
    mnemonic: "Áp cái Tai (耳) vào khe Cổng (門) để lắng Nghe (聞) tin tức bên trong.",
    visualCue: "Khung cổng Môn (門) bao ngoài, chính giữa là cái Tai (耳).",
    decomposition: [{ part: "門", label: "Môn (Cánh cổng)" }, { part: "耳", label: "Nhĩ (Cái tai lắng nghe)" }],
    confusables: [
      { kanji: "間", hanviet: "Gian", meaning: "Khoảng / Giữa", diffTip: "Trong cổng của chữ Gian (間) là Mặt trời (日), còn trong cổng của chữ Văn (聞) là cái Tai (耳)" }
    ],
    vocabItems: [
      { word: "聞く", reading: "きく", hanvietCompound: "VĂN", meaning: "Nghe / Hỏi", breakdown: "聞 (Nghe/Hỏi) + く", sentenceJp: "毎日日本の音楽を聞きます。", sentenceVi: "Mỗi ngày tôi đều nghe nhạc Nhật." },
      { word: "新聞", reading: "しんぶん", hanvietCompound: "TÂN VĂN", meaning: "Báo chí", breakdown: "新 (Mới) + 聞 (Tin nghe được)", sentenceJp: "父は新聞を読んでいます。", sentenceVi: "Bố tôi đang đọc báo." }
    ]
  },
  {
    id: 92,
    topicId: 9,
    kanji: "言",
    on: "ゲン / ゴン",
    kun: "い.う / こと",
    meaning: "Nói, Lời nói",
    hanviet: "Ngôn",
    strokes: 7,
    radical: "言",
    radicalMeaning: "Ngôn (Lời nói)",
    mnemonic: "Bốn làn sóng âm thanh phát ra từ cái Miệng (口) khi Nói (言).",
    visualCue: "4 vạch ngang ở trên (vạch thứ 2 dài nhất) + cái Miệng (口) ở đáy.",
    decomposition: [{ part: "亠", label: "Làn sóng âm thanh" }, { part: "二", label: "Nhịp điệu lời nói" }, { part: "口", label: "Khẩu (Cái miệng)" }],
    confusables: [
      { kanji: "話", hanviet: "Thoại", meaning: "Nói chuyện", diffTip: "Chữ Ngôn đứng 1 mình, còn chữ Thoại có thêm bộ Thiệt (cái lưỡi 舌) ở bên phải" }
    ],
    vocabItems: [
      { word: "言う", reading: "いう", hanvietCompound: "NGÔN", meaning: "Nói", breakdown: "言 (Nói) + う", sentenceJp: "日本語で何と言いますか。", sentenceVi: "Nói bằng tiếng Nhật là gì vậy?" },
      { word: "言葉", reading: "ことば", hanvietCompound: "NGÔN DIỆP", meaning: "Từ vựng / Lời nói", breakdown: "言 (Lời) + 葉 (Chiếc lá)", sentenceJp: "新しい言葉を覚えます。", sentenceVi: "Tôi ghi nhớ từ vựng mới." }
    ]
  },
  {
    id: 93,
    topicId: 9,
    kanji: "話",
    on: "ワ",
    kun: "はな.す / はなし",
    meaning: "Nói chuyện, Câu chuyện",
    hanviet: "Thoại",
    strokes: 13,
    radical: "言",
    radicalMeaning: "Ngôn (Lời nói)",
    mnemonic: "Dùng cái Lưỡi (舌) uốn nghìn lần (千) trong miệng (口) để phát ra Lời (言) Nói chuyện (話).",
    visualCue: "Bên trái là bộ Ngôn (言), bên phải là bộ Thiệt (舌 = 千 + 口).",
    decomposition: [{ part: "言", label: "Ngôn (Lời nói)" }, { part: "舌", label: "Thiệt (Cái lưỡi)" }],
    confusables: [
      { kanji: "語", hanviet: "Ngữ", meaning: "Ngôn ngữ", diffTip: "Chữ Thoại bên phải trên là chữ Thiên (千), còn chữ Ngữ bên phải trên là chữ Ngũ (五)" },
      { kanji: "読", hanviet: "Độc", meaning: "Đọc", diffTip: "Chữ Độc bên phải là chữ Mại (売) có 2 chân cong ở dưới" }
    ],
    vocabItems: [
      { word: "話す", reading: "はなす", hanvietCompound: "THOẠI", meaning: "Nói chuyện", breakdown: "話 (Nói) + す", sentenceJp: "友だちと日本語で話します。", sentenceVi: "Tôi nói chuyện bằng tiếng Nhật với bạn." },
      { word: "電話", reading: "でんわ", hanvietCompound: "ĐIỆN THOẠI", meaning: "Điện thoại", breakdown: "電 (Điện) + 話 (Thoại)", sentenceJp: "電話番号を教えてください。", sentenceVi: "Xin hãy cho tôi biết số điện thoại." },
      { word: "会話", reading: "かいわ", hanvietCompound: "HỘI THOẠI", meaning: "Cuộc hội thoại", breakdown: "会 (Gặp) + 話 (Nói chuyện)", sentenceJp: "毎日会話を練習します。", sentenceVi: "Mỗi ngày tôi đều luyện hội thoại." }
    ]
  },
  {
    id: 94,
    topicId: 9,
    kanji: "食",
    on: "ショク",
    kun: "た.べる",
    meaning: "Ăn, Thức ăn",
    hanviet: "Thực",
    strokes: 9,
    radical: "食",
    radicalMeaning: "Thực (Thức ăn)",
    mnemonic: "Dưới mái nhà (人) có nồi cơm Tốt lành (良) thơm ngon để mọi người cùng Ăn (食).",
    visualCue: "Mái chữ Nhân (人) có chấm nhỏ + chữ Lương (良 - tốt đẹp) ở dưới.",
    decomposition: [{ part: "人", label: "Mái nhà / Nắp vung" }, { part: "良", label: "Lương (Thức ăn ngon lành)" }],
    confusables: [
      { kanji: "飲", hanviet: "Ẩm", meaning: "Uống", diffTip: "Chữ Ẩm (Uống) có chữ Thực thu gọn ở bên trái và thêm bộ Khiếm (欠 - há miệng uống) ở bên phải" }
    ],
    vocabItems: [
      { word: "食べる", reading: "たべる", hanvietCompound: "THỰC", meaning: "Ăn", breakdown: "食 (Ăn) + べる", sentenceJp: "朝ごはんを食べましたか。", sentenceVi: "Bạn đã ăn sáng chưa?" },
      { word: "食べ物", reading: "たべもの", hanvietCompound: "THỰC VẬT", meaning: "Đồ ăn / Thức ăn", breakdown: "食べ (Ăn) + 物 (Đồ vật)", sentenceJp: "日本の食べ物はおいしいです。", sentenceVi: "Đồ ăn Nhật Bản rất ngon." },
      { word: "食堂", reading: "しょくどう", hanvietCompound: "THỰC ĐƯỜNG", meaning: "Nhà ăn / Quán ăn", breakdown: "食 (Ăn) + 堂 (Nhà lớn)", sentenceJp: "会社の食堂で昼ごはんを食べます。", sentenceVi: "Tôi ăn trưa ở nhà ăn công ty." },
      { word: "食事", reading: "しょくじ", hanvietCompound: "THỰC SỰ", meaning: "Bữa ăn / Dùng bữa", breakdown: "食 (Ăn) + 事 (Việc)", sentenceJp: "一緒に食事をしませんか。", sentenceVi: "Cùng đi dùng bữa với tôi nhé?" }
    ]
  },
  {
    id: 95,
    topicId: 9,
    kanji: "飲",
    on: "イン",
    kun: "の.む",
    meaning: "Uống",
    hanviet: "Ẩm",
    strokes: 12,
    radical: "食",
    radicalMeaning: "Thực (Ăn uống)",
    mnemonic: "Bên cạnh đồ ăn (飠), người ta ngửa cổ há miệng (欠 - Khiếm) để Uống (飲) nước.",
    visualCue: "Bên trái là bộ Thực (飠), bên phải là bộ Khiếm (欠 - người há miệng).",
    decomposition: [{ part: "飠", label: "Thực (Bàn ăn uống)" }, { part: "欠", label: "Khiếm (Ngửa cổ há miệng uống)" }],
    confusables: [
      { kanji: "食", hanviet: "Thực", meaning: "Ăn", diffTip: "Chữ Thực đứng 1 khối duy nhất, còn chữ Ẩm tách thành 2 nửa: Thực (飠) + Khiếm (欠)" }
    ],
    vocabItems: [
      { word: "飲む", reading: "のむ", hanvietCompound: "ẨM", meaning: "Uống", breakdown: "飲 (Uống) + む", sentenceJp: "毎朝コーヒーを飲みます。", sentenceVi: "Mỗi sáng tôi đều uống cà phê." },
      { word: "飲み物", reading: "のみもの", hanvietCompound: "ẨM VẬT", meaning: "Đồ uống / Thức uống", breakdown: "飲み (Uống) + 物 (Đồ)", sentenceJp: "冷たい飲み物がほしいです。", sentenceVi: "Tôi muốn đồ uống lạnh." }
    ]
  },
  {
    id: 96,
    topicId: 9,
    kanji: "買",
    on: "バイ",
    kun: "か.う",
    meaning: "Mua",
    hanviet: "Mãi",
    strokes: 12,
    radical: "貝",
    radicalMeaning: "Bối (Vỏ sò / Tiền bạc)",
    mnemonic: "Cầm giỏ lưới (罒) và mang Tiền vỏ sò (貝) ra chợ để Mua sắm (買).",
    visualCue: "Phía trên là mắt lưới nằm ngang (罒), phía dưới là chữ Bối (貝 = 目 + 八).",
    decomposition: [{ part: "罒", label: "Võng (Chiếc giỏ lưới)" }, { part: "貝", label: "Bối (Tiền tệ cổ)" }],
    confusables: [
      { kanji: "見", hanviet: "Kiến", meaning: "Nhìn", diffTip: "Chữ Kiến không có cái lưới (罒) ở trên cùng và chân dưới cong dài (儿)" }
    ],
    vocabItems: [
      { word: "買う", reading: "かう", hanvietCompound: "MÃI", meaning: "Mua", breakdown: "買 (Mua) + う", sentenceJp: "デパートで服を買います。", sentenceVi: "Tôi mua quần áo ở trung tâm thương mại." },
      { word: "買い物", reading: "かいもの", hanvietCompound: "MÃI VẬT", meaning: "Việc mua sắm", breakdown: "買い (Mua) + 物 (Đồ vật)", sentenceJp: "週末に買い物に行きます。", sentenceVi: "Cuối tuần tôi đi mua sắm." }
    ]
  },
  {
    id: 97,
    topicId: 9,
    kanji: "行",
    on: "コウ / ギョウ",
    kun: "い.く / ゆ.く / おこな.う",
    meaning: "Đi, Tiến hành, Ngân hàng",
    hanviet: "Hành / Hàng",
    strokes: 6,
    radical: "行",
    radicalMeaning: "Hành (Bước đi ở ngã tư)",
    mnemonic: "Hình ảnh ngã tư đường với bước chân trái (彳) và bước chân phải (亍) đang Đi (行) qua.",
    visualCue: "Bên trái là 2 nét phẩy và 1 trụ dọc (彳), bên phải là 2 nét ngang và 1 trụ móc (亍).",
    decomposition: [{ part: "彳", label: "Xích (Bước chân trái)" }, { part: "亍", label: "Súc (Bước chân phải)" }],
    confusables: [
      { kanji: "後", hanviet: "Hậu", meaning: "Phía sau", diffTip: "Chữ Hậu có cùng bộ 彳 bên trái nhưng bên phải là 幺+夂 phức tạp hơn" }
    ],
    vocabItems: [
      { word: "行く", reading: "いく", hanvietCompound: "HÀNH", meaning: "Đi", breakdown: "行 (Đi) + く", sentenceJp: "明日京都へ行きます。", sentenceVi: "Ngày mai tôi đi Kyoto." },
      { word: "銀行", reading: "ぎんこう", hanvietCompound: "NGÂN HÀNG", meaning: "Ngân hàng", breakdown: "銀 (Bạc/Tiền) + 行 (Hàng)", sentenceJp: "銀行でお金をおろします。", sentenceVi: "Tôi rút tiền ở ngân hàng." },
      { word: "旅行", reading: "りょこう", hanvietCompound: "LỮ HÀNH", meaning: "Du lịch", breakdown: "旅 (Chuyến đi) + 行 (Hành)", sentenceJp: "家族と日本へ旅行します。", sentenceVi: "Tôi đi du lịch Nhật Bản cùng gia đình." }
    ]
  },
  {
    id: 98,
    topicId: 9,
    kanji: "出",
    on: "シュツ",
    kun: "で.る / だ.す",
    meaning: "Đi ra, Đưa ra",
    hanviet: "Xuất",
    strokes: 5,
    radical: "凵",
    radicalMeaning: "Khảm (Há miệng)",
    mnemonic: "Vượt qua hai ngọn núi (山 + 山) chồng lên nhau để Đi ra (出) thế giới bên ngoài.",
    visualCue: "2 chữ Sơn (山) xếp chồng lên nhau trên 1 trục dọc xuyên suốt.",
    decomposition: [{ part: "山", label: "Sơn (Ngọn núi trên)" }, { part: "山", label: "Sơn (Ngọn núi dưới)" }],
    confusables: [
      { kanji: "山", hanviet: "Sơn", meaning: "Núi", diffTip: "Chữ Sơn chỉ có 1 tầng 3 đỉnh, còn chữ Xuất có 2 tầng xếp chồng" }
    ],
    vocabItems: [
      { word: "出る", reading: "でる", hanvietCompound: "XUẤT", meaning: "Ra / Đi ra", breakdown: "出 (Ra) + る", sentenceJp: "毎朝七時に家を出ます。", sentenceVi: "Mỗi sáng tôi ra khỏi nhà lúc 7 giờ." },
      { word: "出す", reading: "だす", hanvietCompound: "XUẤT", meaning: "Đưa ra / Nộp / Gửi", breakdown: "出 (Đưa ra) + す", sentenceJp: "宿題を先生に出します。", sentenceVi: "Tôi nộp bài tập cho thầy giáo." },
      { word: "出口", reading: "でぐち", hanvietCompound: "XUẤT KHẨU", meaning: "Cửa ra / Lối ra", breakdown: "出 (Ra) + 口 (Cửa)", sentenceJp: "次の出口を出て右へ曲がります。", sentenceVi: "Đi ra ở lối ra tiếp theo rồi rẽ phải." }
    ]
  },
  {
    id: 99,
    topicId: 9,
    kanji: "入",
    on: "ニュウ",
    kun: "はい.る / い.れる",
    meaning: "Đi vào, Cho vào",
    hanviet: "Nhập",
    strokes: 2,
    radical: "入",
    radicalMeaning: "Nhập (Đi vào)",
    mnemonic: "Hình mái cổng nghiêng nơi người ta cúi đầu bước Đi vào (入).",
    visualCue: "Nét mác bên phải vươn cao lên đỉnh, đè lên trên nét phẩy bên trái.",
    decomposition: [{ part: "入", label: "Nhập (Mái cổng bước vào)" }],
    confusables: [
      { kanji: "人", hanviet: "Nhân", meaning: "Người", diffTip: "Chữ Nhân có nét trái cao hơn làm trụ, còn chữ Nhập có nét phải vươn cao đè lên đỉnh" },
      { kanji: "八", hanviet: "Bát", meaning: "Số 8", diffTip: "Chữ Bát tách rời 2 nét ở đỉnh" }
    ],
    vocabItems: [
      { word: "入る", reading: "はいる", hanvietCompound: "NHẬP", meaning: "Bước vào / Đi vào", breakdown: "入 (Vào) + る", sentenceJp: "喫茶店に入ります。", sentenceVi: "Tôi bước vào quán cà phê." },
      { word: "入れる", reading: "いれる", hanvietCompound: "NHẬP", meaning: "Cho vào / Bỏ vào", breakdown: "入 (Cho vào) + れる", sentenceJp: "コーヒーに砂糖を入れます。", sentenceVi: "Tôi cho đường vào cà phê." },
      { word: "入口", reading: "いりぐち", hanvietCompound: "NHẬP KHẨU", meaning: "Cửa vào / Lối vào", breakdown: "入 (Vào) + 口 (Cửa)", sentenceJp: "入口で靴を脱いでください。", sentenceVi: "Xin hãy cởi giày ở lối vào." }
    ]
  },
  {
    id: 100,
    topicId: 9,
    kanji: "休",
    on: "キュウ",
    kun: "やす.む / やす.み",
    meaning: "Nghỉ ngơi",
    hanviet: "Hưu",
    strokes: 6,
    radical: "亻",
    radicalMeaning: "Nhân đứng (Người)",
    mnemonic: "Một Người (亻) đứng tựa lưng vào gốc Cây (木) bóng mát để Nghỉ ngơi (休).",
    visualCue: "Bên trái là bộ Nhân đứng (亻), bên phải là chữ Mộc (木).",
    decomposition: [{ part: "亻", label: "Nhân đứng (Con người)" }, { part: "木", label: "Mộc (Gốc cây bóng mát)" }],
    confusables: [
      { kanji: "体", hanviet: "Thể", meaning: "Cơ thể", diffTip: "Chữ Thể bên phải là chữ Bổn (本 có thêm vạch ngang ở gốc), còn chữ Hưu bên phải là chữ Mộc (木)" }
    ],
    vocabItems: [
      { word: "休む", reading: "やすむ", hanvietCompound: "HƯU", meaning: "Nghỉ ngơi / Nghỉ học", breakdown: "休 (Nghỉ) + む", sentenceJp: "今日は会社を休みます。", sentenceVi: "Hôm nay tôi nghỉ làm." },
      { word: "休み", reading: "やすみ", hanvietCompound: "HƯU", meaning: "Kỳ nghỉ / Giờ giải lao", breakdown: "休 (Nghỉ) + み", sentenceJp: "夏休みに国へ帰ります。", sentenceVi: "Kỳ nghỉ hè tôi sẽ về nước." },
      { word: "休日", reading: "きゅうじつ", hanvietCompound: "HƯU NHẬT", meaning: "Ngày nghỉ", breakdown: "休 (Nghỉ) + 日 (Ngày)", sentenceJp: "休日は家族と過ごします。", sentenceVi: "Ngày nghỉ tôi dành thời gian bên gia đình." }
    ]
  },
  {
    id: 101,
    topicId: 9,
    kanji: "立",
    on: "リツ",
    kun: "た.つ",
    meaning: "Đứng",
    hanviet: "Lập",
    strokes: 5,
    radical: "立",
    radicalMeaning: "Lập (Đứng thẳng)",
    mnemonic: "Một người đội mũ (亠) dang hai chân (丷) Đứng (立) vững trên mặt đất (一).",
    visualCue: "Chấm ngang ở đỉnh (亠) + 2 chân đứng giữa + 1 nét ngang mặt đất ở đáy.",
    decomposition: [{ part: "亠", label: "Đầu và vai" }, { part: "丷", label: "Hai chân đứng" }, { part: "一", label: "Mặt đất" }],
    confusables: [
      { kanji: "六", hanviet: "Lục", meaning: "Số 6", diffTip: "Chữ Lục không có nét ngang mặt đất đóng kín dưới đáy" }
    ],
    vocabItems: [
      { word: "立つ", reading: "たつ", hanvietCompound: "LẬP", meaning: "Đứng lên", breakdown: "立 (Đứng) + つ", sentenceJp: "席から立ってください。", sentenceVi: "Xin hãy đứng dậy khỏi chỗ ngồi." },
      { word: "国立", reading: "こくりつ", hanvietCompound: "QUỐC LẬP", meaning: "Quốc lập / Công lập", breakdown: "国 (Nhà nước) + 立 (Thành lập)", sentenceJp: "国立大学で勉強しています。", sentenceVi: "Tôi đang học ở trường đại học quốc lập." }
    ]
  },

  // ===================== CHỦ ĐỀ 10 BỔ SUNG: TÍNH TỪ & GIAO THÔNG (IDs 102-103) =====================
  {
    id: 102,
    topicId: 10,
    kanji: "白",
    on: "ハク / ビャク",
    kun: "しろ / しろ.い",
    meaning: "Màu trắng",
    hanviet: "Bạch",
    strokes: 5,
    radical: "白",
    radicalMeaning: "Bạch (Màu trắng)",
    mnemonic: "Tia nắng đầu tiên (ノ) của Mặt trời (日) chiếu sáng tạo nên sắc Trắng (白) tinh khôi.",
    visualCue: "1 nét phẩy nhỏ cắm trên đỉnh chữ Nhật (日).",
    decomposition: [{ part: "ノ", label: "Tia nắng sáng" }, { part: "日", label: "Nhật (Mặt trời)" }],
    confusables: [
      { kanji: "百", hanviet: "Bách", meaning: "Một trăm", diffTip: "Chữ Bách có thêm 1 nét ngang dài (一) đè trên đỉnh chữ Bạch" },
      { kanji: "日", hanviet: "Nhật", meaning: "Ngày", diffTip: "Chữ Nhật không có nét phẩy nhỏ trên đỉnh" }
    ],
    vocabItems: [
      { word: "白い", reading: "しろい", hanvietCompound: "BẠCH", meaning: "Màu trắng", breakdown: "白 (Trắng) + い", sentenceJp: "白いシャツを着ています。", sentenceVi: "Tôi đang mặc chiếc áo sơ mi trắng." },
      { word: "白黒", reading: "しろくろ", hanvietCompound: "BẠCH HẮC", meaning: "Trắng đen", breakdown: "白 (Trắng) + 黒 (Đen)", sentenceJp: "古い白黒の写真を見ました。", sentenceVi: "Tôi đã xem bức ảnh trắng đen cũ." }
    ]
  },
  {
    id: 103,
    topicId: 10,
    kanji: "車",
    on: "シャ",
    kun: "くるま",
    meaning: "Xe hơi, Xe cộ",
    hanviet: "Xa",
    strokes: 7,
    radical: "車",
    radicalMeaning: "Xa (Chiếc xe)",
    mnemonic: "Nhìn từ trên xuống chiếc Xe (車): thùng xe ở giữa (日), hai trục bánh xe (二) và trục chính (丨) xuyên suốt.",
    visualCue: "Thùng xe (日) nằm giữa 2 trục bánh ngang và 1 trục dọc xuyên từ đỉnh xuống đáy.",
    decomposition: [{ part: "日", label: "Thùng xe ở giữa" }, { part: "二", label: "Hai trục bánh trước-sau" }, { part: "丨", label: "Trục xe xuyên tâm" }],
    confusables: [
      { kanji: "東", hanviet: "Đông", meaning: "Phía Đông", diffTip: "Chữ Đông dưới đáy có 2 nhánh rễ cây tỏa ra, còn chữ Xa dưới đáy là trục bánh xe ngang thẳng" }
    ],
    vocabItems: [
      { word: "車", reading: "くるま", hanvietCompound: "XA", meaning: "Xe hơi / Ô tô", breakdown: "車 (Xa - Xe)", sentenceJp: "週末に車で海へ行きます。", sentenceVi: "Cuối tuần tôi đi biển bằng ô tô." },
      { word: "電車", reading: "でんしゃ", hanvietCompound: "ĐIỆN XA", meaning: "Tàu điện", breakdown: "電 (Điện) + 車 (Tàu/Xe)", sentenceJp: "毎朝電車に乗ります。", sentenceVi: "Mỗi sáng tôi đều đi tàu điện." },
      { word: "自転車", reading: "じてんしゃ", hanvietCompound: "TỰ CHUYỂN XA", meaning: "Xe đạp", breakdown: "自転 (Tự quay) + 車 (Xe)", sentenceJp: "自転車で学校へ行きます。", sentenceVi: "Tôi đi học bằng xe đạp." }
    ]
  }
];

export const KANJI_N5_DATA: KanjiItem[] = RAW_KANJI_SEEDS.map((seed) => {
  const vocabItems: KanjiVocabItem[] = seed.vocabItems.map((v, idx) => ({
    ...v,
    id: `k5_${seed.id}_v_${idx + 1}`
  }));

  const examples: string[] = vocabItems.map(
    (v) => `${v.word} (${v.reading}) - ${v.meaning}`
  );

  return {
    ...seed,
    vocabItems,
    examples
  };
});

export const ALL_KANJI_N5_VOCAB: (KanjiVocabItem & { parentKanjiId: number; parentKanji: string; parentHanviet: string; topicId: number })[] =
  KANJI_N5_DATA.flatMap((k) =>
    k.vocabItems.map((v) => ({
      ...v,
      parentKanjiId: k.id,
      parentKanji: k.kanji,
      parentHanviet: k.hanviet,
      topicId: k.topicId
    }))
  );
