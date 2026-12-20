export interface KanjiN4SlideLesson {
  id: number;
  name: string;
  short: string;
}

export interface KanjiN4SlideExample {
  w: string;
  r: string;
  m: string;
}

export interface KanjiN4SlideItem {
  id: number;
  g: number;
  k: string;
  hv: string;
  mean: string;
  s: number;
  rad: string;
  kun: string;
  on: string;
  tip: string;
  mem: string;
  art: string;
  ex: KanjiN4SlideExample[];
}

export const KANJI_N4_SLIDE_LESSONS: KanjiN4SlideLesson[] = [
  {
    "id": 1,
    "name": "Bài 1: Thời gian (時間)",
    "short": "Bài 1"
  },
  {
    "id": 2,
    "name": "Bài 2: Con người (人)",
    "short": "Bài 2"
  },
  {
    "id": 3,
    "name": "Bài 3: Màu sắc & Hình dạng (色・形)",
    "short": "Bài 3"
  },
  {
    "id": 4,
    "name": "Bài 4: Thời tiết (天気)",
    "short": "Bài 4"
  },
  {
    "id": 5,
    "name": "Bài 5: Tự nhiên (自然)",
    "short": "Bài 5"
  },
  {
    "id": 6,
    "name": "Bài 6: Thôn quê (いなか)",
    "short": "Bài 6"
  },
  {
    "id": 7,
    "name": "Bài 7: Quần áo (ふく)",
    "short": "Bài 7"
  },
  {
    "id": 8,
    "name": "Bài 8: Đồ ăn (料理)",
    "short": "Bài 8"
  },
  {
    "id": 9,
    "name": "Bài 9: Địa điểm (場所)",
    "short": "Bài 9"
  },
  {
    "id": 10,
    "name": "Bài 10: Cửa hàng (店)",
    "short": "Bài 10"
  },
  {
    "id": 11,
    "name": "Bài 11: Giao thông (交通)",
    "short": "Bài 11"
  },
  {
    "id": 12,
    "name": "Bài 12: Địa điểm công cộng (場所)",
    "short": "Bài 12"
  },
  {
    "id": 13,
    "name": "Bài 13: Học tập (勉強)",
    "short": "Bài 13"
  },
  {
    "id": 14,
    "name": "Bài 14: Môn học (科目)",
    "short": "Bài 14"
  },
  {
    "id": 15,
    "name": "Bài 15: Đại học (大学)",
    "short": "Bài 15"
  },
  {
    "id": 16,
    "name": "Bài 16: Sở thích (趣味)",
    "short": "Bài 16"
  },
  {
    "id": 17,
    "name": "Bài 17: Động từ (動詞)",
    "short": "Bài 17"
  },
  {
    "id": 18,
    "name": "Bài 18: Tính từ (形容詞)",
    "short": "Bài 18"
  }
];

export const KANJI_N4_SLIDE_DATA: KanjiN4SlideItem[] = [
  {
    "g": 1,
    "k": "朝",
    "hv": "TRIỀU",
    "mean": "Sáng, buổi sáng, triều đại",
    "s": 12,
    "rad": "Nguyệt (月)",
    "kun": "あさ",
    "on": "ちょう",
    "tip": "Trái: 十 + 日 + 十 (mặt trời lên khỏi cỏ). Phải: 月 (trăng tàn).",
    "mem": "Mặt trời (日) mọc lên khỏi bãi cỏ (十・十) khi vầng trăng (月) vừa tàn — buổi sáng.",
    "art": "sun",
    "ex": [
      {
        "w": "朝",
        "r": "あさ",
        "m": "buổi sáng"
      },
      {
        "w": "今朝",
        "r": "けさ",
        "m": "sáng nay"
      },
      {
        "w": "朝ご飯",
        "r": "あさごはん",
        "m": "cơm sáng"
      },
      {
        "w": "早朝",
        "r": "そうちょう",
        "m": "sáng sớm"
      }
    ],
    "id": 1
  },
  {
    "g": 1,
    "k": "昼",
    "hv": "TRÚ",
    "mean": "Trưa, ban ngày",
    "s": 9,
    "rad": "Nhật (日)",
    "kun": "ひる",
    "on": "ちゅう",
    "tip": "Viết phần 尺 (thước đo) ở trên, rồi chữ 旦 (mặt trời trên đường chân trời) ở dưới.",
    "mem": "Mặt trời (日) lên đỉnh trên đường chân trời (一) giữa ngày — buổi trưa.",
    "art": "sun",
    "ex": [
      {
        "w": "昼",
        "r": "ひる",
        "m": "buổi trưa"
      },
      {
        "w": "昼間",
        "r": "ひるま",
        "m": "ban ngày"
      },
      {
        "w": "昼休み",
        "r": "ひるやすみ",
        "m": "nghỉ trưa"
      },
      {
        "w": "昼食",
        "r": "ちゅうしょく",
        "m": "cơm trưa"
      }
    ],
    "id": 2
  },
  {
    "g": 1,
    "k": "晩",
    "hv": "VÃN",
    "mean": "Buổi tối",
    "s": 12,
    "rad": "Nhật (日)",
    "kun": "—",
    "on": "ばん",
    "tip": "Bộ Nhật (日) bên trái trước, chữ Miễn (免) bên phải sau.",
    "mem": "Mặt trời (日) được miễn (免) chiếu sáng — trời chuyển sang buổi tối.",
    "art": "moon",
    "ex": [
      {
        "w": "今晩",
        "r": "こんばん",
        "m": "tối nay"
      },
      {
        "w": "一晩",
        "r": "ひとばん",
        "m": "cả đêm"
      },
      {
        "w": "毎晩",
        "r": "まいばん",
        "m": "mỗi tối"
      }
    ],
    "id": 3
  },
  {
    "g": 1,
    "k": "夜",
    "hv": "DẠ",
    "mean": "Ban đêm",
    "s": 8,
    "rad": "Tịch (夕)",
    "kun": "よる、よ",
    "on": "や",
    "tip": "Đầu 亠 → nhân đứng 亻 bên trái → bộ Tịch 夕 bên phải → nét mác dài.",
    "mem": "Người (亻) nghỉ ngơi dưới mái nhà (亠) vào buổi tối (夕) — ban đêm.",
    "art": "moon",
    "ex": [
      {
        "w": "夜",
        "r": "よる",
        "m": "buổi tối, ban đêm"
      },
      {
        "w": "夜中",
        "r": "よなか",
        "m": "nửa đêm"
      },
      {
        "w": "夜勤",
        "r": "やきん",
        "m": "ca làm đêm"
      },
      {
        "w": "前夜",
        "r": "ぜんや",
        "m": "đêm hôm trước"
      }
    ],
    "id": 4
  },
  {
    "g": 1,
    "k": "前",
    "hv": "TIỀN",
    "mean": "Trước, phía trước",
    "s": 9,
    "rad": "Đao (刂)",
    "kun": "まえ",
    "on": "ぜん",
    "tip": "Hai chấm trên → ngang → chữ 月 bên trái → bộ Đao 刂 bên phải.",
    "mem": "Con thuyền (月) rẽ sóng sắc như dao (刂) tiến về phía trước.",
    "art": "front",
    "ex": [
      {
        "w": "前",
        "r": "まえ",
        "m": "phía trước"
      },
      {
        "w": "名前",
        "r": "なまえ",
        "m": "tên"
      },
      {
        "w": "事前",
        "r": "じぜん",
        "m": "trước, từ trước"
      },
      {
        "w": "前世",
        "r": "ぜんせ",
        "m": "kiếp trước"
      }
    ],
    "id": 5
  },
  {
    "g": 1,
    "k": "後",
    "hv": "HẬU",
    "mean": "Sau, phía sau",
    "s": 9,
    "rad": "Xích (彳)",
    "kun": "うし・ろ、のち、あと",
    "on": "ご、こう",
    "tip": "Bộ Xích 彳 (trái) → bộ 幺 (sợi dây) ở trên phải → bộ 夂 ở dưới phải.",
    "mem": "Bước chân (彳) bị sợi dây (幺) kéo chậm lại ở phía sau.",
    "art": "back",
    "ex": [
      {
        "w": "後ろ",
        "r": "うしろ",
        "m": "phía sau"
      },
      {
        "w": "後で",
        "r": "あとで",
        "m": "sau đó"
      },
      {
        "w": "午後",
        "r": "ごご",
        "m": "buổi chiều"
      },
      {
        "w": "後方",
        "r": "こうほう",
        "m": "phía sau"
      }
    ],
    "id": 6
  },
  {
    "g": 1,
    "k": "正",
    "hv": "CHÍNH",
    "mean": "Đúng, chính xác",
    "s": 5,
    "rad": "Chỉ (止)",
    "kun": "ただ・しい、まさ・に",
    "on": "せい、しょう",
    "tip": "Nét ngang 一 trên đỉnh trước → viết chữ Chỉ (止 - dừng) bên dưới.",
    "mem": "Dừng lại (止) đúng ngay vạch chuẩn (一) — chính xác, ngay thẳng.",
    "art": "check",
    "ex": [
      {
        "w": "正しい",
        "r": "ただしい",
        "m": "chính xác"
      },
      {
        "w": "正す",
        "r": "ただす",
        "m": "sửa cho đúng"
      },
      {
        "w": "正解",
        "r": "せいかい",
        "m": "đáp án đúng"
      },
      {
        "w": "正月",
        "r": "しょうがつ",
        "m": "Tết Nguyên Đán"
      }
    ],
    "id": 7
  },
  {
    "g": 1,
    "k": "午",
    "hv": "NGỌ",
    "mean": "Giữa trưa, Ngọ",
    "s": 4,
    "rad": "Thập (十)",
    "kun": "うま",
    "on": "ご",
    "tip": "Phẩy trên trái → ngang trên → ngang dài giữa → sổ thẳng xuống.",
    "mem": "Chiếc chày giã gạo đặt thẳng đứng — mốc giữa ngày 12 giờ trưa (giờ Ngọ).",
    "art": "time",
    "ex": [
      {
        "w": "午前",
        "r": "ごぜん",
        "m": "buổi sáng (AM)"
      },
      {
        "w": "午後",
        "r": "ごご",
        "m": "buổi chiều (PM)"
      },
      {
        "w": "午年",
        "r": "うまどし",
        "m": "năm Ngọ"
      }
    ],
    "id": 8
  },
  {
    "g": 1,
    "k": "毎",
    "hv": "MỖI",
    "mean": "Mỗi, hằng, thường xuyên",
    "s": 6,
    "rad": "Vô (毋)",
    "kun": "ごと、ごとに",
    "on": "まい",
    "tip": "Phẩy + ngang ở trên trước → chữ Mẫu (母 - mẹ) ở dưới.",
    "mem": "Người mẹ (母) chăm lo gia đình đều đặn mỗi ngày.",
    "art": "every",
    "ex": [
      {
        "w": "毎日",
        "r": "まいにち",
        "m": "mỗi ngày"
      },
      {
        "w": "毎晩",
        "r": "まいばん",
        "m": "mỗi tối"
      },
      {
        "w": "人毎",
        "r": "ひとごと",
        "m": "mỗi người"
      }
    ],
    "id": 9
  },
  {
    "g": 1,
    "k": "週",
    "hv": "CHU",
    "mean": "Tuần, vòng lặp",
    "s": 11,
    "rad": "Sước (辶)",
    "kun": "—",
    "on": "しゅう",
    "tip": "Viết chữ Chu (周) bên trong trước, rồi bộ Sước (辶 - con đường) bọc ngoài sau.",
    "mem": "Con đường (辶) đi hết một vòng khép kín (周) — tròn 1 tuần 7 ngày.",
    "art": "year",
    "ex": [
      {
        "w": "毎週",
        "r": "まいしゅう",
        "m": "mỗi tuần"
      },
      {
        "w": "今週",
        "r": "こんしゅう",
        "m": "tuần này"
      },
      {
        "w": "来週",
        "r": "らいしゅう",
        "m": "tuần sau"
      }
    ],
    "id": 10
  },
  {
    "g": 1,
    "k": "去",
    "hv": "KHỨ",
    "mean": "Quá khứ, trôi qua, rời đi",
    "s": 5,
    "rad": "Tư (厶)",
    "kun": "さ・る",
    "on": "きょ、こ",
    "tip": "Viết chữ Thổ (土 - đất) ở trên trước → bộ Tư (厶) ở dưới.",
    "mem": "Rời khỏi mảnh đất (土) để lại quá khứ ở phía sau.",
    "art": "back",
    "ex": [
      {
        "w": "去年",
        "r": "きょねん",
        "m": "năm ngoái"
      },
      {
        "w": "過去",
        "r": "かこ",
        "m": "quá khứ"
      },
      {
        "w": "去る",
        "r": "さる",
        "m": "rời đi, trôi qua"
      }
    ],
    "id": 11
  },
  {
    "g": 2,
    "k": "家",
    "hv": "GIA",
    "mean": "Nhà, gia đình",
    "s": 10,
    "rad": "Miên (宀)",
    "kun": "いえ、うち、や",
    "on": "か、け",
    "tip": "Mái nhà Miên (宀) ở trên trước → chữ Thỉ (豕 - con lợn) ở dưới.",
    "mem": "Dưới mái nhà (宀) có nuôi heo (豕) — cảnh gia đình sung túc ấm no.",
    "art": "home",
    "ex": [
      {
        "w": "家",
        "r": "いえ",
        "m": "ngôi nhà"
      },
      {
        "w": "家族",
        "r": "かぞく",
        "m": "gia đình"
      },
      {
        "w": "家賃",
        "r": "やちん",
        "m": "tiền thuê nhà"
      },
      {
        "w": "作家",
        "r": "さっか",
        "m": "tác giả"
      }
    ],
    "id": 12
  },
  {
    "g": 2,
    "k": "族",
    "hv": "TỘC",
    "mean": "Dòng dõi, thân thuộc",
    "s": 11,
    "rad": "Phương (方)",
    "kun": "—",
    "on": "ぞく",
    "tip": "Bộ Phương (方 - lá cờ) bên trái → phẩy ngang + chữ Thỉ (矢 - mũi tên) bên phải.",
    "mem": "Những người chung một lá cờ (方) và mũi tên (矢) — cùng gia tộc, dân tộc.",
    "art": "friend",
    "ex": [
      {
        "w": "家族",
        "r": "かぞく",
        "m": "gia đình"
      },
      {
        "w": "民族",
        "r": "みんぞく",
        "m": "dân tộc"
      },
      {
        "w": "水族館",
        "r": "すいぞくかん",
        "m": "thủy cung"
      }
    ],
    "id": 13
  },
  {
    "g": 2,
    "k": "兄",
    "hv": "HUYNH",
    "mean": "Anh trai",
    "s": 5,
    "rad": "Nhi (儿)",
    "kun": "あに",
    "on": "けい、きょう",
    "tip": "Viết chữ Khẩu (口 - miệng) ở trên → bộ Nhi (儿 - đôi chân) ở dưới.",
    "mem": "Người có tiếng nói (口) và đôi chân (儿) chạy việc thay cha mẹ — anh trai.",
    "art": "person",
    "ex": [
      {
        "w": "兄",
        "r": "あに",
        "m": "anh trai mình"
      },
      {
        "w": "お兄さん",
        "r": "おにいさん",
        "m": "anh trai (lịch sự)"
      },
      {
        "w": "兄弟",
        "r": "きょうだい",
        "m": "anh em"
      },
      {
        "w": "父兄",
        "r": "ふけい",
        "m": "phụ huynh"
      }
    ],
    "id": 14
  },
  {
    "g": 2,
    "k": "弟",
    "hv": "ĐỆ",
    "mean": "Em trai",
    "s": 7,
    "rad": "Cung (弓)",
    "kun": "おとうと",
    "on": "てい、だい、で",
    "tip": "2 chấm đỉnh → bộ Cung (弓) → sổ thẳng xuyên giữa → phẩy trái.",
    "mem": "Sợi dây quấn vòng theo thứ tự từ anh đến em — em trai.",
    "art": "child",
    "ex": [
      {
        "w": "弟",
        "r": "おとうと",
        "m": "em trai mình"
      },
      {
        "w": "弟さん",
        "r": "おとうとさん",
        "m": "em trai người khác"
      },
      {
        "w": "師弟",
        "r": "してい",
        "m": "thầy trò"
      },
      {
        "w": "弟子",
        "r": "でし",
        "m": "đệ tử"
      }
    ],
    "id": 15
  },
  {
    "g": 2,
    "k": "姉",
    "hv": "TỈ",
    "mean": "Chị gái",
    "s": 8,
    "rad": "Nữ (女)",
    "kun": "あね",
    "on": "し",
    "tip": "Bộ Nữ (女) bên trái trước → chữ Thị (市 - chợ) bên phải.",
    "mem": "Người phụ nữ (女) lớn đi chợ (市) lo cho gia đình — chị gái.",
    "art": "woman",
    "ex": [
      {
        "w": "姉",
        "r": "あね",
        "m": "chị gái mình"
      },
      {
        "w": "お姉さん",
        "r": "おねえさん",
        "m": "chị gái (lịch sự)"
      },
      {
        "w": "姉妹",
        "r": "しまい",
        "m": "chị em gái"
      }
    ],
    "id": 16
  },
  {
    "g": 2,
    "k": "妹",
    "hv": "MUỘI",
    "mean": "Em gái",
    "s": 8,
    "rad": "Nữ (女)",
    "kun": "いもうと",
    "on": "まい",
    "tip": "Bộ Nữ (女) bên trái → chữ Vị (未 - chưa lớn hẳn) bên phải.",
    "mem": "Cô gái (女) còn nhỏ, chưa trưởng thành hẳn (未) — em gái.",
    "art": "woman",
    "ex": [
      {
        "w": "妹",
        "r": "いもうと",
        "m": "em gái mình"
      },
      {
        "w": "姉妹",
        "r": "しまい",
        "m": "chị em gái"
      },
      {
        "w": "弟妹",
        "r": "ていまい",
        "m": "em trai em gái"
      }
    ],
    "id": 17
  },
  {
    "g": 2,
    "k": "夫",
    "hv": "PHU",
    "mean": "Chồng, đàn ông",
    "s": 4,
    "rad": "Đại (大)",
    "kun": "おっと",
    "on": "ふ、ふう、ぶ",
    "tip": "2 nét ngang (nét dưới dài hơn) → nét phẩy xuyên từ trên đỉnh xuống → nét mác.",
    "mem": "Người đàn ông to lớn (大) có thêm chiếc trâm cài tóc (一) trên đầu — người chồng.",
    "art": "man",
    "ex": [
      {
        "w": "夫",
        "r": "おっと",
        "m": "chồng mình"
      },
      {
        "w": "夫婦",
        "r": "ふうふ",
        "m": "vợ chồng"
      },
      {
        "w": "夫人",
        "r": "ふじん",
        "m": "phu nhân"
      },
      {
        "w": "丈夫",
        "r": "じょうぶ",
        "m": "bền, chắc chắn"
      }
    ],
    "id": 18
  },
  {
    "g": 2,
    "k": "妻",
    "hv": "THÊ",
    "mean": "Vợ",
    "s": 8,
    "rad": "Nữ (女)",
    "kun": "つま",
    "on": "さい",
    "tip": "Ngang trên → bộ Kệ 彐 + sổ thẳng xuyên xuống → chữ Nữ (女) ở dưới.",
    "mem": "Người phụ nữ (女) khéo léo cầm nắm việc nhà — người vợ.",
    "art": "woman",
    "ex": [
      {
        "w": "妻",
        "r": "つま",
        "m": "vợ mình"
      },
      {
        "w": "夫妻",
        "r": "ふさい",
        "m": "vợ chồng"
      },
      {
        "w": "妻子",
        "r": "さいし",
        "m": "vợ con"
      }
    ],
    "id": 19
  },
  {
    "g": 2,
    "k": "主",
    "hv": "CHỦ",
    "mean": "Chủ, người chủ, chủ yếu",
    "s": 5,
    "rad": "Chủ (丶)",
    "kun": "ぬし、おも",
    "on": "しゅ",
    "tip": "Chấm lửa trên đỉnh trước → viết chữ Vương (王) bên dưới.",
    "mem": "Ngọn nến (丶) cháy sáng trên chân đèn (王) — người đứng đầu, chủ nhân.",
    "art": "crown",
    "ex": [
      {
        "w": "主人",
        "r": "しゅじん",
        "m": "chồng mình / chủ nhân"
      },
      {
        "w": "主に",
        "r": "おもに",
        "m": "chủ yếu"
      },
      {
        "w": "持ち主",
        "r": "もちぬし",
        "m": "chủ sở hữu"
      },
      {
        "w": "主人公",
        "r": "しゅじんこう",
        "m": "nhân vật chính"
      }
    ],
    "id": 20
  },
  {
    "g": 2,
    "k": "奥",
    "hv": "ÁO",
    "mean": "Bên trong, sâu bên trong",
    "s": 12,
    "rad": "Đại (大)",
    "kun": "おく",
    "on": "おう",
    "tip": "Phẩy trên → khung 冂 chứa chữ Mễ (米) → chữ Đại (大) đỡ bên dưới.",
    "mem": "Gian phòng sâu nhất bên trong nhà nơi cất giữ gạo (米) quý.",
    "art": "home",
    "ex": [
      {
        "w": "奥",
        "r": "おく",
        "m": "bên trong, sâu bên trong"
      },
      {
        "w": "奥さん",
        "r": "おくさん",
        "m": "vợ người khác"
      },
      {
        "w": "奥歯",
        "r": "おくば",
        "m": "răng hàm"
      },
      {
        "w": "奥義",
        "r": "おうぎ",
        "m": "bí quyết"
      }
    ],
    "id": 21
  },
  {
    "g": 2,
    "k": "私",
    "hv": "TƯ",
    "mean": "Tôi, cá nhân, riêng tư",
    "s": 7,
    "rad": "Hòa (禾)",
    "kun": "わたし、わたくし",
    "on": "し",
    "tip": "Bộ Hòa (禾 - cây lúa) bên trái → bộ Tư (厶 - riêng tư) bên phải.",
    "mem": "Bông lúa (禾) của riêng (厶) mình — cá nhân, tôi.",
    "art": "person",
    "ex": [
      {
        "w": "私",
        "r": "わたし",
        "m": "tôi"
      },
      {
        "w": "私達",
        "r": "わたしたち",
        "m": "chúng tôi"
      },
      {
        "w": "私立",
        "r": "しりつ",
        "m": "tư lập"
      },
      {
        "w": "私事",
        "r": "しじ",
        "m": "chuyện riêng"
      }
    ],
    "id": 22
  },
  {
    "g": 2,
    "k": "王",
    "hv": "VƯƠNG",
    "mean": "Vua",
    "s": 4,
    "rad": "Ngọc (玉)",
    "kun": "—",
    "on": "おう",
    "tip": "Ngang trên → ngang giữa → sổ thẳng giữa → ngang đáy dài nhất.",
    "mem": "Trục thẳng nối liền Thiên – Nhân – Địa (三) — bậc quân vương.",
    "art": "crown",
    "ex": [
      {
        "w": "王",
        "r": "おう",
        "m": "vua"
      },
      {
        "w": "女王",
        "r": "じょおう",
        "m": "nữ hoàng"
      },
      {
        "w": "王子",
        "r": "おうじ",
        "m": "hoàng tử"
      }
    ],
    "id": 23
  },
  {
    "g": 2,
    "k": "様",
    "hv": "DẠNG",
    "mean": "Ngài, kiểu dáng, cách thức",
    "s": 14,
    "rad": "Mộc (木)",
    "kun": "さま",
    "on": "よう",
    "tip": "Bộ Mộc (木) bên trái → bộ Dương (羊) trên → chữ Thủy (水) dưới bên phải.",
    "mem": "Dáng vẻ tôn quý, đa dạng muôn hình muôn vẻ.",
    "art": "crown",
    "ex": [
      {
        "w": "神様",
        "r": "かみさま",
        "m": "thần linh"
      },
      {
        "w": "様々",
        "r": "さまざま",
        "m": "nhiều loại khác nhau"
      },
      {
        "w": "多様",
        "r": "たよう",
        "m": "đa dạng"
      },
      {
        "w": "同様",
        "r": "どうよう",
        "m": "tương tự"
      }
    ],
    "id": 24
  },
  {
    "g": 2,
    "k": "才",
    "hv": "TÀI",
    "mean": "Tài năng, tuổi",
    "s": 3,
    "rad": "Thủ (手)",
    "kun": "—",
    "on": "さい",
    "tip": "Ngang → sổ móc thẳng → phẩy chéo xuống trái.",
    "mem": "Mầm cây mạnh mẽ nhú lên khỏi mặt đất — mầm mống tài năng.",
    "art": "star",
    "ex": [
      {
        "w": "六才",
        "r": "ろくさい",
        "m": "6 tuổi"
      },
      {
        "w": "天才",
        "r": "てんさい",
        "m": "thiên tài"
      },
      {
        "w": "才能",
        "r": "さいのう",
        "m": "tài năng"
      }
    ],
    "id": 25
  },
  {
    "g": 3,
    "k": "赤",
    "hv": "XÍCH",
    "mean": "Màu đỏ",
    "s": 7,
    "rad": "Xích (赤)",
    "kun": "あか",
    "on": "せき",
    "tip": "Chữ Thổ (土 - đất) ở trên → 4 nét lửa bên dưới.",
    "mem": "Đất (土) nung trên ngọn lửa rực cháy hóa thành màu đỏ.",
    "art": "color_red",
    "ex": [
      {
        "w": "赤",
        "r": "あか",
        "m": "màu đỏ"
      },
      {
        "w": "赤ちゃん",
        "r": "あかちゃん",
        "m": "em bé sơ sinh"
      },
      {
        "w": "真っ赤",
        "r": "まっか",
        "m": "đỏ rực"
      },
      {
        "w": "赤飯",
        "r": "せきはん",
        "m": "xôi đậu đỏ"
      }
    ],
    "id": 26
  },
  {
    "g": 3,
    "k": "青",
    "hv": "THANH",
    "mean": "Màu xanh (lam/lục)",
    "s": 8,
    "rad": "Thanh (青)",
    "kun": "あお",
    "on": "せい",
    "tip": "Phần trên giống chữ Sinh (生) rút gọn 4 nét → chữ Nguyệt (月) ở dưới.",
    "mem": "Cỏ non sinh trưởng (生) dưới ánh trăng trong (月) — màu xanh thanh xuân.",
    "art": "color_blue",
    "ex": [
      {
        "w": "青",
        "r": "あお",
        "m": "màu xanh"
      },
      {
        "w": "青空",
        "r": "あおぞら",
        "m": "bầu trời xanh"
      },
      {
        "w": "青春",
        "r": "せいしゅん",
        "m": "thanh xuân"
      },
      {
        "w": "青年",
        "r": "せいねん",
        "m": "thanh niên"
      }
    ],
    "id": 27
  },
  {
    "g": 3,
    "k": "白",
    "hv": "BẠCH",
    "mean": "Màu trắng",
    "s": 5,
    "rad": "Bạch (白)",
    "kun": "しろ、しら",
    "on": "はく、びゃく",
    "tip": "Phẩy ngắn trên đỉnh → chữ Nhật (日) ở dưới.",
    "mem": "Tia sáng trắng tinh đầu tiên ló ra từ mặt trời (日).",
    "art": "white",
    "ex": [
      {
        "w": "白",
        "r": "しろ",
        "m": "màu trắng"
      },
      {
        "w": "白米",
        "r": "はくまい",
        "m": "gạo trắng"
      },
      {
        "w": "告白",
        "r": "こくはく",
        "m": "bộc bạch, tỏ tình"
      },
      {
        "w": "白髪",
        "r": "しらが",
        "m": "tóc bạc"
      }
    ],
    "id": 28
  },
  {
    "g": 3,
    "k": "黒",
    "hv": "HẮC",
    "mean": "Màu đen",
    "s": 11,
    "rad": "Hắc (黒)",
    "kun": "くろ",
    "on": "こく",
    "tip": "Chữ Lý (里) ở trên → 4 chấm hỏa (灬 - lửa) ở dưới.",
    "mem": "Ống khói bị ngọn lửa (灬) hun lâu ngày bám muội đen tuyền.",
    "art": "color_black",
    "ex": [
      {
        "w": "黒",
        "r": "くろ",
        "m": "màu đen"
      },
      {
        "w": "真っ黒",
        "r": "まっくろ",
        "m": "đen tuyền"
      },
      {
        "w": "黒板",
        "r": "こくばん",
        "m": "bảng đen"
      },
      {
        "w": "黒人",
        "r": "こくじん",
        "m": "người da đen"
      }
    ],
    "id": 29
  },
  {
    "g": 3,
    "k": "色",
    "hv": "SẮC",
    "mean": "Màu sắc",
    "s": 6,
    "rad": "Sắc (色)",
    "kun": "いろ",
    "on": "しょく、しき",
    "tip": "Đầu ⺈ ở trên → chữ Ba (巴) uốn cong móc ở dưới.",
    "mem": "Bảng pha màu cong mềm mại chứa đủ mọi sắc thái rực rỡ.",
    "art": "palette",
    "ex": [
      {
        "w": "色",
        "r": "いろ",
        "m": "màu sắc"
      },
      {
        "w": "色々",
        "r": "いろいろ",
        "m": "đa dạng, nhiều loại"
      },
      {
        "w": "景色",
        "r": "けしき",
        "m": "phong cảnh"
      },
      {
        "w": "茶色",
        "r": "ちゃいろ",
        "m": "màu nâu"
      }
    ],
    "id": 30
  },
  {
    "g": 3,
    "k": "銀",
    "hv": "NGÂN",
    "mean": "Bạc, ngân hàng",
    "s": 14,
    "rad": "Kim (金)",
    "kun": "—",
    "on": "ぎん",
    "tip": "Bộ Kim (金 - kim loại) bên trái → chữ Cấn (艮) bên phải.",
    "mem": "Kim loại (金) quý sáng bóng đứng sau vàng — bạc (Ngân).",
    "art": "gold",
    "ex": [
      {
        "w": "銀",
        "r": "ぎん",
        "m": "bạc"
      },
      {
        "w": "銀行",
        "r": "ぎんこう",
        "m": "ngân hàng"
      },
      {
        "w": "銀色",
        "r": "ぎんいろ",
        "m": "màu bạc"
      }
    ],
    "id": 31
  },
  {
    "g": 3,
    "k": "黄",
    "hv": "HOÀNG",
    "mean": "Màu vàng",
    "s": 11,
    "rad": "Hoàng (黄)",
    "kun": "き",
    "on": "こう、おう",
    "tip": "Đầu 廿 → ngang → chữ Điền (田) ở giữa → 2 chấm chân 八 ở dưới.",
    "mem": "Cánh đồng lúa (田) chín rộ ánh lên màu vàng rực.",
    "art": "color_yellow",
    "ex": [
      {
        "w": "黄色",
        "r": "きいろ",
        "m": "màu vàng"
      },
      {
        "w": "黄金",
        "r": "おうごん",
        "m": "vàng ròng"
      },
      {
        "w": "黄砂",
        "r": "こうさ",
        "m": "cát vàng"
      }
    ],
    "id": 32
  },
  {
    "g": 3,
    "k": "緑",
    "hv": "LỤC",
    "mean": "Màu xanh lá cây",
    "s": 14,
    "rad": "Mịch (糸)",
    "kun": "みどり",
    "on": "りょく、ろく",
    "tip": "Bộ Mịch (糸 - sợi tơ) bên trái → phần 录 (nước trong) bên phải.",
    "mem": "Sợi tơ (糸) nhuộm nước lá tươi cho ra màu xanh lục dịu mắt.",
    "art": "color_green",
    "ex": [
      {
        "w": "緑",
        "r": "みどり",
        "m": "màu xanh lá"
      },
      {
        "w": "緑茶",
        "r": "りょくちゃ",
        "m": "trà xanh"
      },
      {
        "w": "深緑",
        "r": "ふかみどり",
        "m": "xanh lục đậm"
      }
    ],
    "id": 33
  },
  {
    "g": 3,
    "k": "丸",
    "hv": "HOÀN",
    "mean": "Tròn, vo tròn",
    "s": 3,
    "rad": "Chủ (丶)",
    "kun": "まる",
    "on": "がん",
    "tip": "Viết chữ Cửu (九) trước → thêm 1 dấu chấm nhỏ ở giữa.",
    "mem": "Chữ Cửu (九) ôm thêm viên bi nhỏ (丶) cuộn tròn lại.",
    "art": "circle",
    "ex": [
      {
        "w": "丸",
        "r": "まる",
        "m": "hình tròn"
      },
      {
        "w": "丸める",
        "r": "まるめる",
        "m": "cuộn, vo tròn"
      },
      {
        "w": "一丸",
        "r": "いちがん",
        "m": "một khối thống nhất"
      }
    ],
    "id": 34
  },
  {
    "g": 3,
    "k": "玉",
    "hv": "NGỌC",
    "mean": "Ngọc, đá quý, quả cầu",
    "s": 5,
    "rad": "Ngọc (玉)",
    "kun": "たま、だま",
    "on": "ぎょく",
    "tip": "Viết chữ Vương (王) trước → thêm 1 chấm viên ngọc góc phải dưới.",
    "mem": "Nhà vua (王) đeo thêm viên ngọc quý (丶) bên thắt lưng.",
    "art": "gem",
    "ex": [
      {
        "w": "玉",
        "r": "たま",
        "m": "viên ngọc, quả cầu"
      },
      {
        "w": "お年玉",
        "r": "おとしだま",
        "m": "tiền mừng tuổi"
      },
      {
        "w": "宝玉",
        "r": "ほうぎょく",
        "m": "đá quý"
      },
      {
        "w": "お玉",
        "r": "おたま",
        "m": "cái muôi"
      }
    ],
    "id": 35
  },
  {
    "g": 4,
    "k": "春",
    "hv": "XUÂN",
    "mean": "Mùa xuân",
    "s": 9,
    "rad": "Nhật (日)",
    "kun": "はる",
    "on": "しゅん",
    "tip": "3 nét ngang + phẩy mác (三 + 人) ở trên → chữ Nhật (日) ở dưới.",
    "mem": "Ba (三) người (人) cùng đón ánh nắng mặt trời (日) ấm áp mùa xuân.",
    "art": "flower",
    "ex": [
      {
        "w": "春",
        "r": "はる",
        "m": "mùa xuân"
      },
      {
        "w": "青春",
        "r": "せいしゅん",
        "m": "thanh xuân"
      },
      {
        "w": "春夏秋冬",
        "r": "しゅんかしゅうとう",
        "m": "xuân hạ thu đông"
      }
    ],
    "id": 36
  },
  {
    "g": 4,
    "k": "夏",
    "hv": "HẠ",
    "mean": "Mùa hè",
    "s": 10,
    "rad": "Trĩ (夂)",
    "kun": "なつ",
    "on": "か、げ",
    "tip": "Ngang + phẩy + chữ Mục (目) ở trên → bộ Trĩ (夂 - bước chân) ở dưới.",
    "mem": "Người đội mũ rộng vành che nắng bước đi chậm rãi giữa trưa hè.",
    "art": "sun",
    "ex": [
      {
        "w": "夏",
        "r": "なつ",
        "m": "mùa hè"
      },
      {
        "w": "夏休み",
        "r": "なつやすみ",
        "m": "kỳ nghỉ hè"
      },
      {
        "w": "夏至",
        "r": "げし",
        "m": "hạ chí"
      },
      {
        "w": "夏季",
        "r": "かき",
        "m": "mùa hè"
      }
    ],
    "id": 37
  },
  {
    "g": 4,
    "k": "秋",
    "hv": "THU",
    "mean": "Mùa thu",
    "s": 9,
    "rad": "Hòa (禾)",
    "kun": "あき",
    "on": "しゅう",
    "tip": "Bộ Hòa (禾 - lúa) bên trái → bộ Hỏa (火 - lửa) bên phải.",
    "mem": "Cánh đồng lúa (禾) chín vàng rực rỡ như lửa (火) vào mùa thu.",
    "art": "autumn",
    "ex": [
      {
        "w": "秋",
        "r": "あき",
        "m": "mùa thu"
      },
      {
        "w": "秋季",
        "r": "しゅうき",
        "m": "mùa thu"
      },
      {
        "w": "秋思",
        "r": "しゅうし",
        "m": "nỗi buồn mùa thu"
      }
    ],
    "id": 38
  },
  {
    "g": 4,
    "k": "冬",
    "hv": "ĐÔNG",
    "mean": "Mùa đông",
    "s": 5,
    "rad": "Băng (冫)",
    "kun": "ふゆ",
    "on": "とう",
    "tip": "Bộ Trĩ (夂) ở trên → 2 chấm băng (冫) rơi xuống ở dưới.",
    "mem": "Hai giọt băng lạnh (冫) rơi xuống khi năm cũ khép lại — mùa đông.",
    "art": "snow",
    "ex": [
      {
        "w": "冬",
        "r": "ふゆ",
        "m": "mùa đông"
      },
      {
        "w": "冬眠",
        "r": "とうみん",
        "m": "ngủ đông"
      },
      {
        "w": "春夏秋冬",
        "r": "しゅんかしゅうとう",
        "m": "bốn mùa"
      }
    ],
    "id": 39
  },
  {
    "g": 4,
    "k": "空",
    "hv": "KHÔNG",
    "mean": "Bầu trời, trống rỗng",
    "s": 8,
    "rad": "Huyệt (穴)",
    "kun": "そら、あ・く、から",
    "on": "くう",
    "tip": "Bộ Huyệt (穴 - vòm hang) ở trên → chữ Công (工) ở dưới.",
    "mem": "Vòm trời (穴) cao rộng bao trùm công trình (工) bên dưới.",
    "art": "sky",
    "ex": [
      {
        "w": "空",
        "r": "そら",
        "m": "bầu trời"
      },
      {
        "w": "空く",
        "r": "あく",
        "m": "trống, vắng"
      },
      {
        "w": "空港",
        "r": "くうこう",
        "m": "sân bay"
      },
      {
        "w": "空気",
        "r": "くうき",
        "m": "không khí"
      }
    ],
    "id": 40
  },
  {
    "g": 4,
    "k": "風",
    "hv": "PHONG",
    "mean": "Gió, phong cách",
    "s": 9,
    "rad": "Phong (風)",
    "kun": "かぜ",
    "on": "ふう、ふ",
    "tip": "Khung Kỷ (几 - cánh buồm) ngoài trước → phẩy + chữ Trùng (虫) bên trong.",
    "mem": "Cánh buồm (几) căng phồng khi cơn gió thổi qua.",
    "art": "wind",
    "ex": [
      {
        "w": "風",
        "r": "かぜ",
        "m": "gió"
      },
      {
        "w": "台風",
        "r": "たいふう",
        "m": "bão"
      },
      {
        "w": "風景",
        "r": "ふうけい",
        "m": "phong cảnh"
      },
      {
        "w": "風呂",
        "r": "ふろ",
        "m": "bồn tắm"
      }
    ],
    "id": 41
  },
  {
    "g": 4,
    "k": "台",
    "hv": "ĐÀI",
    "mean": "Bệ, đài, đơn vị đếm máy móc",
    "s": 5,
    "rad": "Khẩu (口)",
    "kun": "—",
    "on": "だい、たい",
    "tip": "Bộ Tư (ム) ở trên → chữ Khẩu (口) làm bệ đỡ ở dưới.",
    "mem": "Khối vuông (口) làm bệ đỡ vững chắc — cái đài, máy móc.",
    "art": "stage",
    "ex": [
      {
        "w": "一台",
        "r": "いちだい",
        "m": "1 chiếc (máy móc/xe)"
      },
      {
        "w": "台所",
        "r": "だいどころ",
        "m": "nhà bếp"
      },
      {
        "w": "舞台",
        "r": "ぶたい",
        "m": "sân khấu"
      },
      {
        "w": "台風",
        "r": "たいふう",
        "m": "bão"
      }
    ],
    "id": 42
  },
  {
    "g": 4,
    "k": "雲",
    "hv": "VÂN",
    "mean": "Đám mây",
    "s": 12,
    "rad": "Vũ (雨)",
    "kun": "くも",
    "on": "うん",
    "tip": "Bộ Vũ (雨 - mưa) ở trên → chữ Vân (云 - cuộn xoáy) ở dưới.",
    "mem": "Hơi nước cuộn xoáy (云) tạo thành cơn mưa (雨) — đám mây.",
    "art": "cloud",
    "ex": [
      {
        "w": "雲",
        "r": "くも",
        "m": "đám mây"
      },
      {
        "w": "雨雲",
        "r": "あまぐも",
        "m": "mây mưa"
      },
      {
        "w": "積乱雲",
        "r": "せきらんうん",
        "m": "mây vũ tích"
      }
    ],
    "id": 43
  },
  {
    "g": 4,
    "k": "曇",
    "hv": "ĐÀM",
    "mean": "Trời nhiều mây, âm u",
    "s": 16,
    "rad": "Nhật (日)",
    "kun": "くも・る",
    "on": "どん",
    "tip": "Chữ Nhật (日 - mặt trời) ở trên → chữ Vân (雲 - mây) ở dưới.",
    "mem": "Mặt trời (日) bị đám mây (雲) che khuất — trời âm u nhiều mây.",
    "art": "cloud",
    "ex": [
      {
        "w": "曇る",
        "r": "くもる",
        "m": "trở nên nhiều mây"
      },
      {
        "w": "曇天",
        "r": "どんてん",
        "m": "trời u ám"
      }
    ],
    "id": 44
  },
  {
    "g": 4,
    "k": "雪",
    "hv": "TUYẾT",
    "mean": "Tuyết",
    "s": 11,
    "rad": "Vũ (雨)",
    "kun": "ゆき",
    "on": "せつ",
    "tip": "Bộ Vũ (雨 - mưa) ở trên → bộ Kệ (ヨ - bàn tay quét) ở dưới.",
    "mem": "Cơn mưa (雨) trắng muốt có thể dùng tay (ヨ) quét gom lại — tuyết.",
    "art": "snow",
    "ex": [
      {
        "w": "雪",
        "r": "ゆき",
        "m": "tuyết"
      },
      {
        "w": "大雪",
        "r": "おおゆき",
        "m": "tuyết lớn"
      },
      {
        "w": "積雪",
        "r": "せきせつ",
        "m": "tuyết phủ dày"
      }
    ],
    "id": 45
  },
  {
    "g": 4,
    "k": "晴",
    "hv": "TÌNH",
    "mean": "Trời nắng, quang đãng",
    "s": 12,
    "rad": "Nhật (日)",
    "kun": "は・れる",
    "on": "せい",
    "tip": "Bộ Nhật (日 - mặt trời) bên trái → chữ Thanh (青 - xanh trong) bên phải.",
    "mem": "Mặt trời (日) tỏa sáng trên bầu trời xanh (青) — trời nắng đẹp.",
    "art": "sun",
    "ex": [
      {
        "w": "晴れ",
        "r": "はれ",
        "m": "trời nắng"
      },
      {
        "w": "晴れる",
        "r": "晴れる / はれる",
        "m": "trở nên quang đãng"
      },
      {
        "w": "晴天",
        "r": "せいてん",
        "m": "trời quang đãng"
      },
      {
        "w": "快晴",
        "r": "かいせい",
        "m": "trời trong vắt"
      }
    ],
    "id": 46
  },
  {
    "g": 4,
    "k": "星",
    "hv": "TINH",
    "mean": "Ngôi sao",
    "s": 9,
    "rad": "Nhật (日)",
    "kun": "ほし",
    "on": "せい",
    "tip": "Chữ Nhật (日) ở trên → chữ Sinh (生) ở dưới.",
    "mem": "Ánh sáng nhỏ sinh ra (生) như mặt trời (日) trên trời đêm — ngôi sao.",
    "art": "star",
    "ex": [
      {
        "w": "星",
        "r": "ほし",
        "m": "ngôi sao"
      },
      {
        "w": "火星",
        "r": "かせい",
        "m": "sao Hỏa"
      },
      {
        "w": "惑星",
        "r": "わくせい",
        "m": "hành tinh"
      },
      {
        "w": "星座",
        "r": "せいざ",
        "m": "chòm sao"
      }
    ],
    "id": 47
  },
  {
    "g": 4,
    "k": "光",
    "hv": "QUANG",
    "mean": "Ánh sáng, chiếu sáng",
    "s": 6,
    "rad": "Nhi (儿)",
    "kun": "ひかり、ひか・る",
    "on": "こう",
    "tip": "Sổ + 2 chấm lửa trên → ngang → bộ Nhi (儿) ở dưới.",
    "mem": "Ngọn đuốc tỏa tia sáng rực rỡ trên đầu người (儿).",
    "art": "sun",
    "ex": [
      {
        "w": "光",
        "r": "ひかり",
        "m": "ánh sáng"
      },
      {
        "w": "光る",
        "r": "ひかる",
        "m": "chiếu sáng, lấp lánh"
      },
      {
        "w": "観光",
        "r": "かんこう",
        "m": "tham quan du lịch"
      },
      {
        "w": "日光",
        "r": "にっこう",
        "m": "ánh sáng mặt trời"
      }
    ],
    "id": 48
  },
  {
    "g": 5,
    "k": "地",
    "hv": "ĐỊA",
    "mean": "Đất, mặt đất",
    "s": 6,
    "rad": "Thổ (土)",
    "kun": "—",
    "on": "ち、じ",
    "tip": "Bộ Thổ (土 - đất) bên trái → chữ Dã (也) bên phải.",
    "mem": "Mặt đất (土) trải dài mênh mông khắp nơi.",
    "art": "earth",
    "ex": [
      {
        "w": "地図",
        "r": "ちず",
        "m": "bản đồ"
      },
      {
        "w": "土地",
        "r": "とち",
        "m": "đất đai"
      },
      {
        "w": "地震",
        "r": "じしん",
        "m": "động đất"
      }
    ],
    "id": 49
  },
  {
    "g": 5,
    "k": "谷",
    "hv": "CỐC",
    "mean": "Thung lũng",
    "s": 7,
    "rad": "Cốc (谷)",
    "kun": "たに",
    "on": "こく",
    "tip": "Chữ Bát (八) trên → chữ Nhân (人) giữa → chữ Khẩu (口 - khe suối) dưới.",
    "mem": "Hai sườn núi (八・人) dốc xuống tạo thành khe hở (口) — thung lũng.",
    "art": "mountain",
    "ex": [
      {
        "w": "谷",
        "r": "たに",
        "m": "thung lũng"
      },
      {
        "w": "谷間",
        "r": "たにま",
        "m": "lòng thung lũng"
      },
      {
        "w": "渓谷",
        "r": "けいこく",
        "m": "thung lũng có suối"
      },
      {
        "w": "峡谷",
        "r": "きょうこく",
        "m": "hẻm núi sâu"
      }
    ],
    "id": 50
  },
  {
    "g": 5,
    "k": "自",
    "hv": "TỰ",
    "mean": "Tự mình, bản thân",
    "s": 6,
    "rad": "Tự (自)",
    "kun": "みずか・ら、おの・ずから",
    "on": "じ、し",
    "tip": "Phẩy đỉnh → khung chữ Mục (目 - 3 nét ngang bên trong).",
    "mem": "Hình chiếc mũi — người Nhật thường chỉ vào mũi khi nói về bản thân mình.",
    "art": "person",
    "ex": [
      {
        "w": "自分",
        "r": "じぶん",
        "m": "bản thân, tự mình"
      },
      {
        "w": "自動",
        "r": "じどう",
        "m": "tự động"
      },
      {
        "w": "自然",
        "r": "しぜん",
        "m": "tự nhiên"
      },
      {
        "w": "自ら",
        "r": "みずから",
        "m": "tự mình"
      }
    ],
    "id": 51
  },
  {
    "g": 5,
    "k": "然",
    "hv": "NHIÊN",
    "mean": "Tự nhiên, thế nhưng",
    "s": 12,
    "rad": "Hỏa (灬)",
    "kun": "しか・し",
    "on": "ぜん、ねん",
    "tip": "Trên trái: bộ Nhục 夕 biến thể. Trên phải: chữ Khuyển 犬. Dưới: 4 chấm lửa 灬.",
    "mem": "Ngọn lửa (灬) cháy tự nhiên — dùng ghép thành 自然 (tự nhiên), 全然 (hoàn toàn).",
    "art": "fire",
    "ex": [
      {
        "w": "自然",
        "r": "しぜん",
        "m": "tự nhiên"
      },
      {
        "w": "全然",
        "r": "ぜんぜん",
        "m": "hoàn toàn không"
      },
      {
        "w": "偶然",
        "r": "ぐうぜん",
        "m": "ngẫu nhiên"
      },
      {
        "w": "天然",
        "r": "てんねん",
        "m": "thiên nhiên"
      }
    ],
    "id": 52
  },
  {
    "g": 5,
    "k": "草",
    "hv": "THẢO",
    "mean": "Cỏ",
    "s": 9,
    "rad": "Thảo (艹)",
    "kun": "くさ",
    "on": "そう",
    "tip": "Bộ Thảo đầu (艹) ở trên → chữ Tảo (早 - sớm) ở dưới.",
    "mem": "Ngọn cỏ (艹) vươn xanh tươi dưới nắng sớm (早).",
    "art": "tree",
    "ex": [
      {
        "w": "草",
        "r": "くさ",
        "m": "cỏ"
      },
      {
        "w": "雑草",
        "r": "ざっそう",
        "m": "cỏ dại"
      },
      {
        "w": "薬草",
        "r": "やくそう",
        "m": "thảo dược"
      },
      {
        "w": "草木",
        "r": "くさき",
        "m": "cây cỏ"
      }
    ],
    "id": 53
  },
  {
    "g": 5,
    "k": "原",
    "hv": "NGUYÊN",
    "mean": "Cánh đồng, nguyên thủy",
    "s": 10,
    "rad": "Hán (厂)",
    "kun": "はら",
    "on": "げん",
    "tip": "Vách đá 厂 ngoài → chữ Bạch (白) + chữ Tiểu (小) bên trong.",
    "mem": "Dòng suối trong (白・小) chảy ra từ vách núi (厂) tới thảo nguyên rộng lớn.",
    "art": "earth",
    "ex": [
      {
        "w": "原",
        "r": "はら",
        "m": "thảo nguyên, bãi đất"
      },
      {
        "w": "原因",
        "r": "げんいん",
        "m": "nguyên nhân"
      },
      {
        "w": "原料",
        "r": "げんりょう",
        "m": "nguyên liệu"
      }
    ],
    "id": 54
  },
  {
    "g": 5,
    "k": "海",
    "hv": "HẢI",
    "mean": "Biển",
    "s": 9,
    "rad": "Thủy (氵)",
    "kun": "うみ",
    "on": "かい",
    "tip": "Bộ 3 chấm thủy (氵) bên trái → chữ Mỗi (毎) bên phải.",
    "mem": "Vùng nước (氵) rộng lớn như lòng mẹ (母/毎) ôm trọn đất liền — biển cả.",
    "art": "water",
    "ex": [
      {
        "w": "海",
        "r": "うみ",
        "m": "biển"
      },
      {
        "w": "海外",
        "r": "かいがい",
        "m": "nước ngoài, hải ngoại"
      },
      {
        "w": "海産",
        "r": "かいさん",
        "m": "hải sản"
      },
      {
        "w": "海洋",
        "r": "かいよう",
        "m": "đại dương"
      }
    ],
    "id": 55
  },
  {
    "g": 5,
    "k": "湖",
    "hv": "HỒ",
    "mean": "Cái hồ",
    "s": 12,
    "rad": "Thủy (氵)",
    "kun": "みずうみ",
    "on": "こ",
    "tip": "Bộ 3 chấm thủy (氵) → chữ Cổ (古) ở giữa → chữ Nguyệt (月) bên phải.",
    "mem": "Mặt nước (氵) cổ kính (古) soi bóng vầng trăng (月) — cái hồ yên ả.",
    "art": "water",
    "ex": [
      {
        "w": "湖",
        "r": "みずうみ",
        "m": "cái hồ"
      },
      {
        "w": "湖岸",
        "r": "こがん",
        "m": "bờ hồ"
      },
      {
        "w": "江湖",
        "r": "こうこ",
        "m": "giang hồ, sông hồ"
      }
    ],
    "id": 56
  },
  {
    "g": 5,
    "k": "池",
    "hv": "TRÌ",
    "mean": "Cái ao",
    "s": 6,
    "rad": "Thủy (氵)",
    "kun": "いけ",
    "on": "ち",
    "tip": "Bộ 3 chấm thủy (氵) bên trái → chữ Dã (也) bên phải.",
    "mem": "Vùng nước (氵) đọng lại trên mặt đất (như chữ 地 nhưng đổi 土 thành 氵) — cái ao.",
    "art": "water",
    "ex": [
      {
        "w": "池",
        "r": "いけ",
        "m": "cái ao"
      },
      {
        "w": "電池",
        "r": "でんち",
        "m": "pin"
      }
    ],
    "id": 57
  },
  {
    "g": 6,
    "k": "里",
    "hv": "LÝ",
    "mean": "Làng quê, dặm",
    "s": 7,
    "rad": "Lý (里)",
    "kun": "さと",
    "on": "り",
    "tip": "Chữ Điền (田 - ruộng) ở trên → chữ Thổ (土 - đất) ở dưới.",
    "mem": "Nơi có ruộng lúa (田) và đất ở (土) — làng quê yên bình.",
    "art": "home",
    "ex": [
      {
        "w": "お里",
        "r": "おさと",
        "m": "quê quán"
      },
      {
        "w": "一里",
        "r": "いちり",
        "m": "1 dặm"
      },
      {
        "w": "万里",
        "r": "ばんり",
        "m": "vạn lý"
      }
    ],
    "id": 58
  },
  {
    "g": 6,
    "k": "野",
    "hv": "DÃ",
    "mean": "Hoang dã, đồng bằng",
    "s": 11,
    "rad": "Lý (里)",
    "kun": "の",
    "on": "や",
    "tip": "Chữ Lý (里) bên trái → chữ Dư (予) bên phải.",
    "mem": "Cánh đồng bao la trải dài bên ngoài làng (里) nơi trồng rau củ.",
    "art": "tree",
    "ex": [
      {
        "w": "野菜",
        "r": "やさい",
        "m": "rau củ"
      },
      {
        "w": "上野",
        "r": "うえの",
        "m": "Ueno (Tokyo)"
      }
    ],
    "id": 59
  },
  {
    "g": 6,
    "k": "虫",
    "hv": "TRÙNG",
    "mean": "Côn trùng, sâu bọ",
    "s": 6,
    "rad": "Trùng (虫)",
    "kun": "むし",
    "on": "ちゅう",
    "tip": "Chữ Trung (中) ở trên → nét hất ngang và chấm chân ở dưới.",
    "mem": "Hình con sâu cuộn tròn đầu và thân đang bò.",
    "art": "bug",
    "ex": [
      {
        "w": "虫",
        "r": "むし",
        "m": "côn trùng, sâu"
      },
      {
        "w": "幼虫",
        "r": "ようちゅう",
        "m": "ấu trùng"
      },
      {
        "w": "害虫",
        "r": "がいちゅう",
        "m": "côn trùng có hại"
      }
    ],
    "id": 60
  },
  {
    "g": 6,
    "k": "羽",
    "hv": "VŨ",
    "mean": "Cánh, lông vũ",
    "s": 6,
    "rad": "Vũ (羽)",
    "kun": "は、わ、はね",
    "on": "う",
    "tip": "Viết đôi cánh trái (3 nét) trước, lặp lại đôi cánh phải (3 nét) y hệt.",
    "mem": "Hình đôi cánh chim dang rộng với các lớp lông vũ xếp đều.",
    "art": "wing",
    "ex": [
      {
        "w": "羽",
        "r": "はね",
        "m": "cánh, lông vũ"
      },
      {
        "w": "手羽",
        "r": "てば",
        "m": "cánh gà"
      },
      {
        "w": "羽化",
        "r": "うか",
        "m": "lột xác, hóa bướm"
      }
    ],
    "id": 61
  },
  {
    "g": 6,
    "k": "馬",
    "hv": "MÃ",
    "mean": "Con ngựa",
    "s": 10,
    "rad": "Mã (馬)",
    "kun": "うま、ま",
    "on": "ば",
    "tip": "Đầu và bờm ngựa (6 nét) ở trên → 4 chấm vó ngựa (灬) ở dưới.",
    "mem": "Hình chú ngựa phi nhanh với bờm dài và 4 vó (灬) tung bụi.",
    "art": "horse",
    "ex": [
      {
        "w": "馬",
        "r": "うま",
        "m": "con ngựa"
      },
      {
        "w": "子馬",
        "r": "こうま",
        "m": "ngựa con"
      },
      {
        "w": "河馬",
        "r": "かば",
        "m": "hà mã"
      },
      {
        "w": "馬具",
        "r": "ばぐ",
        "m": "yên ngựa"
      }
    ],
    "id": 62
  },
  {
    "g": 6,
    "k": "鳴",
    "hv": "MINH",
    "mean": "Hót, kêu, reo",
    "s": 14,
    "rad": "Điểu (鳥)",
    "kun": "な・く、な・る",
    "on": "めい",
    "tip": "Bộ Khẩu (口 - miệng) bên trái → chữ Điểu (鳥 - chim) bên phải.",
    "mem": "Chú chim (鳥) mở miệng (口) cất tiếng hót vang.",
    "art": "speak",
    "ex": [
      {
        "w": "鳴く",
        "r": "なく",
        "m": "hót, kêu (động vật)"
      },
      {
        "w": "鳴る",
        "r": "なる",
        "m": "reo, vang lên"
      },
      {
        "w": "悲鳴",
        "r": "ひめい",
        "m": "tiếng la hét"
      },
      {
        "w": "共鳴",
        "r": "きょうめい",
        "m": "cộng hưởng, đồng cảm"
      }
    ],
    "id": 63
  },
  {
    "g": 7,
    "k": "毛",
    "hv": "MAO",
    "mean": "Lông, tóc, len",
    "s": 4,
    "rad": "Mao (毛)",
    "kun": "け",
    "on": "もう",
    "tip": "Phẩy ngang đỉnh → 2 nét ngang → nét sổ cong móc lên phải.",
    "mem": "Hình sợi lông vũ mềm mại uốn cong nhẹ.",
    "art": "wing",
    "ex": [
      {
        "w": "毛",
        "r": "け",
        "m": "lông"
      },
      {
        "w": "髪の毛",
        "r": "かみのけ",
        "m": "tóc"
      },
      {
        "w": "毛糸",
        "r": "けいと",
        "m": "sợi len"
      },
      {
        "w": "毛布",
        "r": "もうふ",
        "m": "chăn len"
      }
    ],
    "id": 64
  },
  {
    "g": 7,
    "k": "糸",
    "hv": "MỊCH",
    "mean": "Sợi chỉ, tơ",
    "s": 6,
    "rad": "Mịch (糸)",
    "kun": "いと",
    "on": "し",
    "tip": "2 vòng xoắn tơ trên → sổ móc giữa → 2 chấm 2 bên ở dưới.",
    "mem": "Hình cuộn sợi tơ tằm xoắn chặt thành sợi chỉ.",
    "art": "thread",
    "ex": [
      {
        "w": "糸",
        "r": "いと",
        "m": "sợi chỉ"
      },
      {
        "w": "生糸",
        "r": "きいと",
        "m": "tơ tằm"
      },
      {
        "w": "抜糸",
        "r": "ばっし",
        "m": "tháo chỉ"
      }
    ],
    "id": 65
  },
  {
    "g": 7,
    "k": "衣",
    "hv": "Y",
    "mean": "Quần áo, y phục",
    "s": 6,
    "rad": "Y (衣)",
    "kun": "ころも、きぬ",
    "on": "い、え",
    "tip": "Đầu 亠 → phẩy trái → sổ hất → phẩy nhỏ phải → mác dài phải.",
    "mem": "Hình cổ áo và hai vạt áo choàng xòe rộng sang hai bên.",
    "art": "cloth",
    "ex": [
      {
        "w": "衣服",
        "r": "いふく",
        "m": "trang phục"
      },
      {
        "w": "衣料",
        "r": "いりょう",
        "m": "vải vóc, may mặc"
      },
      {
        "w": "衣",
        "r": "ころも",
        "m": "áo, lớp vỏ"
      }
    ],
    "id": 66
  },
  {
    "g": 7,
    "k": "服",
    "hv": "PHỤC",
    "mean": "Quần áo, trang phục",
    "s": 8,
    "rad": "Nguyệt (月)",
    "kun": "—",
    "on": "ふく",
    "tip": "Bộ Nguyệt (月 - cơ thể) bên trái → phần 卩 + 又 bên phải.",
    "mem": "Bộ đồ mặc vừa vặn ôm lấy cơ thể (月) — trang phục.",
    "art": "cloth",
    "ex": [
      {
        "w": "服",
        "r": "ふく",
        "m": "quần áo"
      },
      {
        "w": "洋服",
        "r": "ようふく",
        "m": "âu phục"
      },
      {
        "w": "服装",
        "r": "ふくそう",
        "m": "trang phục"
      }
    ],
    "id": 67
  },
  {
    "g": 7,
    "k": "洋",
    "hv": "DƯƠNG",
    "mean": "Đại dương, phương Tây",
    "s": 9,
    "rad": "Thủy (氵)",
    "kun": "—",
    "on": "よう",
    "tip": "Bộ 3 chấm thủy (氵) bên trái → chữ Dương (羊 - con cừu) bên phải.",
    "mem": "Cừu (羊) lội nước (氵) vượt đại dương sang phương Tây.",
    "art": "water",
    "ex": [
      {
        "w": "洋食",
        "r": "ようしょく",
        "m": "món ăn phương Tây"
      },
      {
        "w": "洋風",
        "r": "ようふう",
        "m": "kiểu phương Tây"
      },
      {
        "w": "西洋",
        "r": "せいよう",
        "m": "phương Tây"
      }
    ],
    "id": 68
  },
  {
    "g": 8,
    "k": "料",
    "hv": "LIỆU",
    "mean": "Vật liệu, nguyên liệu, phí",
    "s": 10,
    "rad": "Đẩu (斗)",
    "kun": "—",
    "on": "りょう",
    "tip": "Bộ Mễ (米 - gạo) bên trái → bộ Đẩu (斗 - cái gàu đong) bên phải.",
    "mem": "Dùng gàu (斗) đong gạo (米) để tính toán nguyên liệu, tiền lương.",
    "art": "eat",
    "ex": [
      {
        "w": "料理",
        "r": "りょうり",
        "m": "món ăn, nấu ăn"
      },
      {
        "w": "資料",
        "r": "しりょう",
        "m": "tài liệu"
      },
      {
        "w": "給料",
        "r": "きゅうりょう",
        "m": "tiền lương"
      },
      {
        "w": "材料",
        "r": "ざいりょう",
        "m": "nguyên liệu"
      }
    ],
    "id": 69
  },
  {
    "g": 8,
    "k": "理",
    "hv": "LÝ",
    "mean": "Lý luận, nguyên lý, sắp xếp",
    "s": 11,
    "rad": "Ngọc (玉)",
    "kun": "ことわり",
    "on": "り",
    "tip": "Bộ Vương (王 - ngọc) bên trái → chữ Lý (里) bên phải.",
    "mem": "Đường vân trên viên ngọc (王) sắp xếp theo đúng quy luật, nguyên lý.",
    "art": "gem",
    "ex": [
      {
        "w": "料理",
        "r": "りょうり",
        "m": "nấu ăn, đồ ăn"
      },
      {
        "w": "理由",
        "r": "りゆう",
        "m": "lý do"
      },
      {
        "w": "整理",
        "r": "せいり",
        "m": "sắp xếp gọn gàng"
      }
    ],
    "id": 70
  },
  {
    "g": 8,
    "k": "飯",
    "hv": "PHẠN",
    "mean": "Cơm, bữa ăn",
    "s": 12,
    "rad": "Thực (飠)",
    "kun": "めし",
    "on": "はん",
    "tip": "Bộ Thực (飠 - đồ ăn) bên trái → chữ Phản (反) bên phải.",
    "mem": "Món ăn (飠) được ăn đi ăn lại (反) mỗi ngày — chính là cơm!",
    "art": "eat",
    "ex": [
      {
        "w": "ご飯",
        "r": "ごはん",
        "m": "cơm, bữa ăn"
      },
      {
        "w": "夕飯",
        "r": "ゆうはん",
        "m": "cơm tối"
      },
      {
        "w": "炊飯器",
        "r": "すいはんき",
        "m": "nồi cơm điện"
      }
    ],
    "id": 71
  },
  {
    "g": 8,
    "k": "麦",
    "hv": "MẠCH",
    "mean": "Lúa mạch, lúa mì",
    "s": 7,
    "rad": "Mạch (麦)",
    "kun": "むぎ",
    "on": "ばく",
    "tip": "Phần trên giống chữ Thanh (3 ngang + 1 sổ) → bộ Trĩ (夂) ở dưới.",
    "mem": "Bông lúa mạch có râu dài vươn cao đón gió ngoài cánh đồng.",
    "art": "tree",
    "ex": [
      {
        "w": "麦",
        "r": "むぎ",
        "m": "lúa mạch"
      },
      {
        "w": "小麦",
        "r": "こむぎ",
        "m": "lúa mì"
      },
      {
        "w": "麦茶",
        "r": "むぎちゃ",
        "m": "trà lúa mạch"
      },
      {
        "w": "麦芽",
        "r": "ばくが",
        "m": "mạch nha"
      }
    ],
    "id": 72
  },
  {
    "g": 8,
    "k": "油",
    "hv": "DU",
    "mean": "Dầu, mỡ",
    "s": 8,
    "rad": "Thủy (氵)",
    "kun": "あぶら",
    "on": "ゆ、ゆう",
    "tip": "Bộ 3 chấm thủy (氵) bên trái → chữ Do (由) bên phải.",
    "mem": "Chất lỏng (氵) ép ra từ hạt quả (由) — dầu ăn, dầu mỏ.",
    "art": "drink",
    "ex": [
      {
        "w": "油",
        "r": "あぶら",
        "m": "dầu ăn"
      },
      {
        "w": "醤油",
        "r": "しょうゆ",
        "m": "xì dầu, nước tương"
      },
      {
        "w": "石油",
        "r": "せきゆ",
        "m": "dầu mỏ"
      },
      {
        "w": "ごま油",
        "r": "ごまあぶら",
        "m": "dầu mè"
      }
    ],
    "id": 73
  },
  {
    "g": 8,
    "k": "酒",
    "hv": "TỬU",
    "mean": "Rượu",
    "s": 10,
    "rad": "Dậu (酉)",
    "kun": "さけ",
    "on": "しゅ",
    "tip": "Bộ 3 chấm thủy (氵) bên trái → bộ Dậu (酉 - bình rượu) bên phải.",
    "mem": "Chất lỏng (氵) ủ lâu ngày trong vò gốm (酉) — rượu.",
    "art": "drink",
    "ex": [
      {
        "w": "酒",
        "r": "さけ",
        "m": "rượu"
      },
      {
        "w": "日本酒",
        "r": "にほんしゅ",
        "m": "rượu Nhật (sake)"
      },
      {
        "w": "洋酒",
        "r": "ようしゅ",
        "m": "rượu Tây"
      },
      {
        "w": "居酒屋",
        "r": "いざかや",
        "m": "quán nhậu Nhật"
      }
    ],
    "id": 74
  },
  {
    "g": 8,
    "k": "味",
    "hv": "VỊ",
    "mean": "Hương vị",
    "s": 8,
    "rad": "Khẩu (口)",
    "kun": "あじ",
    "on": "み",
    "tip": "Bộ Khẩu (口 - miệng) bên trái → chữ Vị (未) bên phải.",
    "mem": "Đưa món ăn vào miệng (口) để nếm thử hương vị ngon dở.",
    "art": "eat",
    "ex": [
      {
        "w": "味",
        "r": "あじ",
        "m": "hương vị"
      },
      {
        "w": "美味しい",
        "r": "おいしい",
        "m": "ngon"
      },
      {
        "w": "趣味",
        "r": "しゅみ",
        "m": "sở thích"
      },
      {
        "w": "意味",
        "r": "いみ",
        "m": "ý nghĩa"
      }
    ],
    "id": 75
  },
  {
    "g": 9,
    "k": "住",
    "hv": "TRÚ",
    "mean": "Sống, cư trú",
    "s": 7,
    "rad": "Nhân (亻)",
    "kun": "す・む",
    "on": "じゅう",
    "tip": "Bộ Nhân đứng (亻) bên trái → chữ Chủ (主) bên phải.",
    "mem": "Người (亻) làm chủ (主) một căn nhà để sinh sống, cư trú.",
    "art": "home",
    "ex": [
      {
        "w": "住む",
        "r": "すむ",
        "m": "sống, cư trú"
      },
      {
        "w": "住所",
        "r": "じゅうしょ",
        "m": "địa chỉ"
      },
      {
        "w": "住宅",
        "r": "じゅうたく",
        "m": "nhà ở"
      },
      {
        "w": "住人",
        "r": "じゅうにん",
        "m": "cư dân"
      }
    ],
    "id": 76
  },
  {
    "g": 9,
    "k": "所",
    "hv": "SỞ",
    "mean": "Nơi, chỗ, địa điểm",
    "s": 8,
    "rad": "Hộ (戸)",
    "kun": "ところ",
    "on": "しょ",
    "tip": "Bộ Hộ (戸 - cánh cửa) bên trái → bộ Cân (斤 - cái rìu) bên phải.",
    "mem": "Nơi dựng cánh cửa (戸) bằng gỗ đẽo từ rìu (斤) — chỗ ở, địa điểm.",
    "art": "pin",
    "ex": [
      {
        "w": "所",
        "r": "ところ",
        "m": "chỗ, nơi"
      },
      {
        "w": "場所",
        "r": "ばしょ",
        "m": "địa điểm"
      },
      {
        "w": "台所",
        "r": "だいどころ",
        "m": "nhà bếp"
      },
      {
        "w": "近所",
        "r": "きんじょ",
        "m": "hàng xóm"
      }
    ],
    "id": 77
  },
  {
    "g": 9,
    "k": "都",
    "hv": "ĐÔ",
    "mean": "Thủ đô, kinh đô",
    "s": 11,
    "rad": "Ấp (阝)",
    "kun": "みやこ",
    "on": "と、つ",
    "tip": "Chữ Giả (者) bên trái → bộ Ấp (阝 - thành quách) bên phải.",
    "mem": "Thành phố (阝) nơi đông đúc người tài (者) tụ hội — thủ đô.",
    "art": "city",
    "ex": [
      {
        "w": "都",
        "r": "みやこ",
        "m": "kinh đô"
      },
      {
        "w": "首都",
        "r": "しゅと",
        "m": "thủ đô"
      },
      {
        "w": "都市",
        "r": "とし",
        "m": "đô thị"
      },
      {
        "w": "都合",
        "r": "つごう",
        "m": "tình huống, thuận tiện"
      }
    ],
    "id": 78
  },
  {
    "g": 9,
    "k": "道",
    "hv": "ĐẠO",
    "mean": "Con đường, đạo lý",
    "s": 12,
    "rad": "Sước (辶)",
    "kun": "みち",
    "on": "どう",
    "tip": "Chữ Thủ (首 - cái đầu) trước → bộ Sước (辶 - bước đi) bọc ngoài sau.",
    "mem": "Ngẩng đầu (首) bước đi (辶) thẳng tắp trên con đường.",
    "art": "road",
    "ex": [
      {
        "w": "道",
        "r": "みち",
        "m": "con đường"
      },
      {
        "w": "水道",
        "r": "すいどう",
        "m": "nước máy"
      },
      {
        "w": "茶道",
        "r": "さどう",
        "m": "trà đạo"
      },
      {
        "w": "柔道",
        "r": "じゅうどう",
        "m": "nhu đạo"
      }
    ],
    "id": 79
  },
  {
    "g": 9,
    "k": "府",
    "hv": "PHỦ",
    "mean": "Phủ, chính phủ, tỉnh (Osaka/Kyoto)",
    "s": 8,
    "rad": "Nghiễm (广)",
    "kun": "—",
    "on": "ふ",
    "tip": "Mái nhà rộng 广 ngoài → chữ Phó (付) bên trong.",
    "mem": "Tòa nhà lớn (广) nơi lưu giữ văn thư và điều hành — Chính phủ, Phủ Osaka.",
    "art": "city",
    "ex": [
      {
        "w": "政府",
        "r": "せいふ",
        "m": "chính phủ"
      },
      {
        "w": "大阪府",
        "r": "おおさかふ",
        "m": "tỉnh Osaka"
      }
    ],
    "id": 80
  },
  {
    "g": 9,
    "k": "県",
    "hv": "HUYỆN",
    "mean": "Tỉnh (Nhật Bản)",
    "s": 9,
    "rad": "Mục (目)",
    "kun": "—",
    "on": "けん",
    "tip": "Chữ Mục (目) trên → nét sổ gập L đỡ dưới → chữ Tiểu (小) dưới cùng.",
    "mem": "Đơn vị hành chính địa phương tại Nhật Bản — Tỉnh (43 tỉnh).",
    "art": "pin",
    "ex": [
      {
        "w": "県",
        "r": "けん",
        "m": "tỉnh"
      },
      {
        "w": "県庁",
        "r": "けんちょう",
        "m": "ủy ban tỉnh"
      }
    ],
    "id": 81
  },
  {
    "g": 9,
    "k": "京",
    "hv": "KINH",
    "mean": "Kinh đô, thủ đô",
    "s": 8,
    "rad": "Đầu (亠)",
    "kun": "みやこ",
    "on": "きょう、けい",
    "tip": "Mái nhọn 亠 → cửa sổ 口 → chữ Tiểu (小) ở dưới.",
    "mem": "Tòa lầu cao uy nghi ngay trung tâm kinh đô (Tokyo, Kyoto).",
    "art": "city",
    "ex": [
      {
        "w": "東京",
        "r": "とうきょう",
        "m": "Tokyo"
      },
      {
        "w": "京都",
        "r": "きょうと",
        "m": "Kyoto"
      },
      {
        "w": "北京",
        "r": "ぺきん",
        "m": "Bắc Kinh"
      }
    ],
    "id": 82
  },
  {
    "g": 9,
    "k": "市",
    "hv": "THỊ",
    "mean": "Thành phố, chợ",
    "s": 5,
    "rad": "Cân (巾)",
    "kun": "いち",
    "on": "し",
    "tip": "Đầu 亠 ở trên → bộ Cân (巾 - tấm vải lều chợ) ở dưới.",
    "mem": "Những tấm bạt lều (巾) dựng lên họp chợ, phát triển thành thành phố.",
    "art": "city",
    "ex": [
      {
        "w": "市",
        "r": "し",
        "m": "thành phố"
      },
      {
        "w": "市場",
        "r": "いちば",
        "m": "chợ"
      },
      {
        "w": "都市",
        "r": "とし",
        "m": "đô thị"
      },
      {
        "w": "市民",
        "r": "しみん",
        "m": "thị dân"
      }
    ],
    "id": 83
  },
  {
    "g": 9,
    "k": "区",
    "hv": "KHU",
    "mean": "Quận, khu vực",
    "s": 4,
    "rad": "Phương (匚)",
    "kun": "—",
    "on": "く",
    "tip": "Ngang trên → dấu chéo メ bên trong → nét sổ gập đáy ∟ sau cùng.",
    "mem": "Khoanh vùng (匚) và đánh dấu (メ) chia ranh giới từng quận, khu vực.",
    "art": "pin",
    "ex": [
      {
        "w": "区",
        "r": "く",
        "m": "quận"
      },
      {
        "w": "地区",
        "r": "ちく",
        "m": "khu vực"
      },
      {
        "w": "区別",
        "r": "くべつ",
        "m": "phân biệt"
      }
    ],
    "id": 84
  },
  {
    "g": 9,
    "k": "村",
    "hv": "THÔN",
    "mean": "Thôn, làng",
    "s": 7,
    "rad": "Mộc (木)",
    "kun": "むら",
    "on": "そん",
    "tip": "Bộ Mộc (木 - cây) bên trái → bộ Thốn (寸 - thước đo) bên phải.",
    "mem": "Vùng đất xanh cây cối (木) quy hoạch gọn gàng — thôn làng.",
    "art": "home",
    "ex": [
      {
        "w": "村",
        "r": "むら",
        "m": "thôn, làng"
      },
      {
        "w": "村人",
        "r": "むらびと",
        "m": "người làng"
      },
      {
        "w": "山村",
        "r": "さんそん",
        "m": "sơn thôn"
      },
      {
        "w": "農村",
        "r": "のうそん",
        "m": "nông thôn"
      }
    ],
    "id": 85
  },
  {
    "g": 9,
    "k": "番",
    "hv": "PHIÊN",
    "mean": "Số thứ tự, lần lượt",
    "s": 12,
    "rad": "Điền (田)",
    "kun": "—",
    "on": "ばん",
    "tip": "Bộ Biện (釆 - dấu chân) ở trên → chữ Điền (田 - ruộng) ở dưới.",
    "mem": "Dấu chân (釆) bước đều từng ô trên cánh đồng (田) theo đúng số thứ tự.",
    "art": "number",
    "ex": [
      {
        "w": "一番",
        "r": "いちばん",
        "m": "số 1, nhất"
      },
      {
        "w": "順番",
        "r": "じゅんばん",
        "m": "thứ tự"
      },
      {
        "w": "番地",
        "r": "ばんち",
        "m": "số nhà, địa chỉ"
      }
    ],
    "id": 86
  },
  {
    "g": 9,
    "k": "号",
    "hv": "HIỆU",
    "mean": "Số, ký hiệu, hiệu lệnh",
    "s": 5,
    "rad": "Khẩu (口)",
    "kun": "—",
    "on": "ごう",
    "tip": "Chữ Khẩu (口 - miệng) ở trên → phần 丂 ở dưới.",
    "mem": "Cất tiếng (口) hô to ký hiệu, số thứ tự.",
    "art": "number",
    "ex": [
      {
        "w": "番号",
        "r": "ばんごう",
        "m": "số (điện thoại, thứ tự)"
      },
      {
        "w": "信号",
        "r": "しんごう",
        "m": "đèn tín hiệu"
      },
      {
        "w": "記号",
        "r": "きごう",
        "m": "ký hiệu"
      }
    ],
    "id": 87
  },
  {
    "g": 9,
    "k": "国",
    "hv": "QUỐC",
    "mean": "Đất nước, quốc gia",
    "s": 8,
    "rad": "Vi (囗)",
    "kun": "くに",
    "on": "こく",
    "tip": "Khung ngoài (chừa đáy) → chữ Ngọc (玉) bên trong → đóng nét đáy.",
    "mem": "Đường biên giới (囗) bao bọc viên ngọc quý (玉) — đất nước.",
    "art": "globe",
    "ex": [
      {
        "w": "国",
        "r": "くに",
        "m": "đất nước"
      },
      {
        "w": "帰国",
        "r": "きこく",
        "m": "về nước"
      },
      {
        "w": "国際",
        "r": "こくさい",
        "m": "quốc tế"
      },
      {
        "w": "外国",
        "r": "がいこく",
        "m": "nước ngoài"
      }
    ],
    "id": 88
  },
  {
    "g": 9,
    "k": "紙",
    "hv": "CHỈ",
    "mean": "Giấy",
    "s": 10,
    "rad": "Mịch (糸)",
    "kun": "かみ",
    "on": "し",
    "tip": "Bộ Mịch (糸 - sợi) bên trái → chữ Thị (氏) bên phải.",
    "mem": "Xơ sợi thực vật (糸) ép mỏng phơi khô thành tờ giấy trắng.",
    "art": "write",
    "ex": [
      {
        "w": "紙",
        "r": "かみ",
        "m": "giấy"
      },
      {
        "w": "手紙",
        "r": "てがみ",
        "m": "bức thư"
      },
      {
        "w": "用紙",
        "r": "ようし",
        "m": "giấy mẫu"
      },
      {
        "w": "白紙",
        "r": "はくし",
        "m": "giấy trắng"
      }
    ],
    "id": 89
  },
  {
    "g": 10,
    "k": "店",
    "hv": "ĐIẾM",
    "mean": "Cửa hàng, tiệm",
    "s": 8,
    "rad": "Nghiễm (广)",
    "kun": "みせ",
    "on": "てん",
    "tip": "Mái nhà 广 ngoài → chữ Chiếm (占) bên trong.",
    "mem": "Dưới mái hiên (广) bày quầy bán hàng (占) — cửa tiệm.",
    "art": "shop",
    "ex": [
      {
        "w": "店",
        "r": "みせ",
        "m": "cửa hàng"
      },
      {
        "w": "店員",
        "r": "てんいん",
        "m": "nhân viên cửa hàng"
      },
      {
        "w": "喫茶店",
        "r": "きっさてん",
        "m": "quán cà phê"
      },
      {
        "w": "支店",
        "r": "してん",
        "m": "chi nhánh"
      }
    ],
    "id": 90
  },
  {
    "g": 10,
    "k": "客",
    "hv": "KHÁCH",
    "mean": "Khách hàng, hành khách",
    "s": 9,
    "rad": "Miên (宀)",
    "kun": "—",
    "on": "きゃく、かく",
    "tip": "Mái nhà Miên (宀) ở trên → chữ Các (各) ở dưới.",
    "mem": "Mỗi người (各) bước chân đến dưới mái nhà (宀) — vị khách quý.",
    "art": "person",
    "ex": [
      {
        "w": "客",
        "r": "きゃく",
        "m": "khách hàng"
      },
      {
        "w": "旅客",
        "r": "りょかく",
        "m": "hành khách"
      },
      {
        "w": "観客",
        "r": "かんきゃく",
        "m": "khán giả"
      }
    ],
    "id": 91
  },
  {
    "g": 10,
    "k": "売",
    "hv": "MẠI",
    "mean": "Bán",
    "s": 7,
    "rad": "Sĩ (士)",
    "kun": "う・る",
    "on": "ばい",
    "tip": "Chữ Sĩ (士) trên → nắp 冖 giữa → đôi chân 儿 dưới.",
    "mem": "Người thương nhân (士) mở nắp quầy hàng (冖) mang đi bán.",
    "art": "buy",
    "ex": [
      {
        "w": "売る",
        "r": "うる",
        "m": "bán"
      },
      {
        "w": "売り場",
        "r": "うりば",
        "m": "quầy bán hàng"
      },
      {
        "w": "商売",
        "r": "しょうばい",
        "m": "buôn bán"
      },
      {
        "w": "販売",
        "r": "はんばい",
        "m": "việc bán hàng"
      }
    ],
    "id": 92
  },
  {
    "g": 10,
    "k": "品",
    "hv": "PHẨM",
    "mean": "Hàng hóa, sản phẩm",
    "s": 9,
    "rad": "Khẩu (口)",
    "kun": "しな",
    "on": "ひん",
    "tip": "Viết 1 chữ Khẩu (口) trên đỉnh, 2 chữ Khẩu (口) xếp ngay ngắn bên dưới.",
    "mem": "Ba thùng hàng (口・口・口) xếp chồng gọn gàng — hàng hóa, sản phẩm.",
    "art": "shop",
    "ex": [
      {
        "w": "品物",
        "r": "しなもの",
        "m": "hàng hóa"
      },
      {
        "w": "商品",
        "r": "しょうひん",
        "m": "sản phẩm"
      },
      {
        "w": "食品",
        "r": "しょくひん",
        "m": "thực phẩm"
      },
      {
        "w": "上品",
        "r": "じょうひん",
        "m": "thanh lịch"
      }
    ],
    "id": 93
  },
  {
    "g": 10,
    "k": "薬",
    "hv": "DƯỢC",
    "mean": "Thuốc",
    "s": 16,
    "rad": "Thảo (艹)",
    "kun": "くすり",
    "on": "やく",
    "tip": "Bộ Thảo đầu (艹 - thảo mộc) ở trên → chữ Lạc (楽 - vui khỏe) ở dưới.",
    "mem": "Cỏ cây thảo mộc (艹) giúp cơ thể vui khỏe trở lại (楽) — thuốc.",
    "art": "medical",
    "ex": [
      {
        "w": "薬",
        "r": "くすり",
        "m": "thuốc"
      },
      {
        "w": "薬局",
        "r": "やっきょく",
        "m": "hiệu thuốc"
      },
      {
        "w": "目薬",
        "r": "めぐすり",
        "m": "thuốc nhỏ mắt"
      },
      {
        "w": "薬品",
        "r": "やくひん",
        "m": "dược phẩm"
      }
    ],
    "id": 94
  },
  {
    "g": 10,
    "k": "待",
    "hv": "ĐÃI",
    "mean": "Đợi, chờ, tiếp đãi",
    "s": 9,
    "rad": "Xích (彳)",
    "kun": "ま・つ",
    "on": "たい",
    "tip": "Bộ Xích (彳 - bước chân) bên trái → chữ Tự (寺 - chùa) bên phải.",
    "mem": "Dừng bước chân (彳) đứng chờ bạn trước cổng chùa (寺).",
    "art": "time",
    "ex": [
      {
        "w": "待つ",
        "r": "まつ",
        "m": "đợi, chờ"
      },
      {
        "w": "待ち合わせ",
        "r": "まちあわせ",
        "m": "hẹn gặp"
      },
      {
        "w": "期待",
        "r": "きたい",
        "m": "kỳ vọng"
      },
      {
        "w": "招待",
        "r": "しょうたい",
        "m": "mời, chiêu đãi"
      }
    ],
    "id": 95
  },
  {
    "g": 10,
    "k": "合",
    "hv": "HỢP",
    "mean": "Hợp, vừa vặn, khớp",
    "s": 6,
    "rad": "Khẩu (口)",
    "kun": "あ・う",
    "on": "ごう、あい",
    "tip": "Mái 人 trên → nét ngang 一 → chữ Khẩu (口) ở dưới.",
    "mem": "Chiếc nắp (人・一) đậy vừa khít lên miệng hộp (口) — hợp, khớp.",
    "art": "check",
    "ex": [
      {
        "w": "合う",
        "r": "あう",
        "m": "hợp, vừa"
      },
      {
        "w": "間に合う",
        "r": "まにあう",
        "m": "kịp giờ"
      },
      {
        "w": "合格",
        "r": "ごうかく",
        "m": "thi đỗ"
      },
      {
        "w": "場合",
        "r": "ばあい",
        "m": "trường hợp"
      }
    ],
    "id": 96
  },
  {
    "g": 10,
    "k": "計",
    "hv": "KẾ",
    "mean": "Đo lường, tính toán, kế hoạch",
    "s": 9,
    "rad": "Ngôn (言)",
    "kun": "はか・る",
    "on": "けい",
    "tip": "Bộ Ngôn (言 - lời nói) bên trái → chữ Thập (十 - số 10) bên phải.",
    "mem": "Đếm miệng (言) từ 1 đến 10 (十) — tính toán, đo đạc.",
    "art": "number",
    "ex": [
      {
        "w": "計る",
        "r": "はかる",
        "m": "đo, cân"
      },
      {
        "w": "合計",
        "r": "ごうけい",
        "m": "tổng cộng"
      },
      {
        "w": "時計",
        "r": "とけい",
        "m": "đồng hồ"
      },
      {
        "w": "計算",
        "r": "けいさん",
        "m": "tính toán"
      }
    ],
    "id": 97
  },
  {
    "g": 10,
    "k": "辺",
    "hv": "BIÊN",
    "mean": "Xung quanh, vùng lân cận, bờ",
    "s": 5,
    "rad": "Sước (辶)",
    "kun": "あた・り、べ",
    "on": "へん",
    "tip": "Chữ Đao (刀) bên trong trước → bộ Sước (辶) bọc ngoài sau.",
    "mem": "Con đường (辶) chạy dọc theo đường ranh sắc (刀) — vùng lân cận, ven bờ.",
    "art": "pin",
    "ex": [
      {
        "w": "辺り",
        "r": "あたり",
        "m": "xung quanh"
      },
      {
        "w": "この辺",
        "r": "このへん",
        "m": "quanh đây"
      },
      {
        "w": "海辺",
        "r": "うみべ",
        "m": "ven biển"
      },
      {
        "w": "周辺",
        "r": "しゅうへん",
        "m": "vùng lân cận"
      }
    ],
    "id": 98
  },
  {
    "g": 11,
    "k": "交",
    "hv": "GIAO",
    "mean": "Giao lưu, giao nhau, trao đổi",
    "s": 6,
    "rad": "Đầu (亠)",
    "kun": "まじ・わる",
    "on": "こう",
    "tip": "Đầu 亠 → 2 chấm 2 bên → 2 nét bắt chéo nhau thành chữ X ở dưới.",
    "mem": "Hai chân bắt chéo giao nhau — giao thông, giao lưu.",
    "art": "road",
    "ex": [
      {
        "w": "交通",
        "r": "こうつう",
        "m": "giao thông"
      },
      {
        "w": "交番",
        "r": "こうばん",
        "m": "đồn cảnh sát"
      },
      {
        "w": "交換",
        "r": "こうかん",
        "m": "trao đổi"
      },
      {
        "w": "交わる",
        "r": "まじわる",
        "m": "giao nhau"
      }
    ],
    "id": 99
  },
  {
    "g": 11,
    "k": "通",
    "hv": "THÔNG",
    "mean": "Đi qua, thông suốt, đi lại",
    "s": 10,
    "rad": "Sước (辶)",
    "kun": "とお・る、かよ・う",
    "on": "つう",
    "tip": "Phần 甬 bên trong (7 nét) trước → bộ Sước (辶 - con đường) sau.",
    "mem": "Con đường (辶) thông suốt chạy thẳng không bị cản trở.",
    "art": "road",
    "ex": [
      {
        "w": "通る",
        "r": "とおる",
        "m": "đi qua"
      },
      {
        "w": "通う",
        "r": "かよう",
        "m": "đi lại (đi học/làm)"
      },
      {
        "w": "通勤",
        "r": "つうきん",
        "m": "đi làm hằng ngày"
      },
      {
        "w": "交通",
        "r": "こうつう",
        "m": "giao thông"
      }
    ],
    "id": 100
  },
  {
    "g": 11,
    "k": "荷",
    "hv": "HÀ",
    "mean": "Hành lý, hàng hóa",
    "s": 10,
    "rad": "Thảo (艹)",
    "kun": "に",
    "on": "か",
    "tip": "Bộ Thảo đầu (艹) ở trên → chữ Hà (何 - người vác đồ) ở dưới.",
    "mem": "Người (何) gánh bó cỏ/hàng (艹) trên vai — hành lý.",
    "art": "buy",
    "ex": [
      {
        "w": "荷物",
        "r": "にもつ",
        "m": "hành lý, bưu kiện"
      },
      {
        "w": "手荷物",
        "r": "てにもつ",
        "m": "hành lý xách tay"
      }
    ],
    "id": 101
  },
  {
    "g": 11,
    "k": "送",
    "hv": "TỐNG",
    "mean": "Gửi đi, tiễn đưa",
    "s": 9,
    "rad": "Sước (辶)",
    "kun": "おく・る",
    "on": "そう",
    "tip": "Phần 关 (6 nét) bên trong trước → bộ Sước (辶) bọc ngoài sau.",
    "mem": "Cầm hai tay tiễn bước người hoặc gửi bưu kiện đi trên con đường (辶).",
    "art": "front",
    "ex": [
      {
        "w": "送る",
        "r": "おくる",
        "m": "gửi, tiễn"
      },
      {
        "w": "放送",
        "r": "ほうそう",
        "m": "phát sóng"
      },
      {
        "w": "郵送",
        "r": "ゆうそう",
        "m": "gửi bưu điện"
      },
      {
        "w": "送金",
        "r": "そうきん",
        "m": "chuyển tiền"
      }
    ],
    "id": 102
  },
  {
    "g": 11,
    "k": "宅",
    "hv": "TRẠCH",
    "mean": "Nhà cửa, tư gia",
    "s": 6,
    "rad": "Miên (宀)",
    "kun": "—",
    "on": "たく",
    "tip": "Mái nhà Miên (宀) trên → phần 乇 (3 nét) bên dưới.",
    "mem": "Dưới mái nhà (宀) có người sinh sống an cư — tư gia.",
    "art": "home",
    "ex": [
      {
        "w": "お宅",
        "r": "おたく",
        "m": "nhà (lịch sự)"
      },
      {
        "w": "帰宅",
        "r": "きたく",
        "m": "về nhà"
      },
      {
        "w": "宅配便",
        "r": "たくはいびん",
        "m": "chuyển phát nhanh"
      }
    ],
    "id": 103
  },
  {
    "g": 11,
    "k": "止",
    "hv": "CHỈ",
    "mean": "Dừng lại, ngừng",
    "s": 4,
    "rad": "Chỉ (止)",
    "kun": "と・まる、と・める、や・める",
    "on": "し",
    "tip": "Sổ giữa → ngang ngắn phải → sổ ngắn trái → ngang đáy dài.",
    "mem": "Hình dấu bàn chân dừng đứng yên tại chỗ.",
    "art": "stop",
    "ex": [
      {
        "w": "止まる",
        "r": "とまる",
        "m": "dừng lại (tự)"
      },
      {
        "w": "止める",
        "r": "とめる",
        "m": "làm dừng lại (tha)"
      },
      {
        "w": "中止",
        "r": "ちゅうし",
        "m": "hủy bỏ, tạm ngừng"
      },
      {
        "w": "禁止",
        "r": "きんし",
        "m": "cấm chỉ"
      }
    ],
    "id": 104
  },
  {
    "g": 11,
    "k": "急",
    "hv": "CẤP",
    "mean": "Vội vàng, khẩn cấp",
    "s": 9,
    "rad": "Tâm (心)",
    "kun": "いそ・ぐ",
    "on": "きゅう",
    "tip": "Đầu ⺈ → bộ Kệ ヨ ở giữa → chữ Tâm (心 - trái tim) ở dưới.",
    "mem": "Bàn tay (ヨ) vội vàng nắm lấy khi trái tim (心) đập thình thịch — khẩn cấp.",
    "art": "fast",
    "ex": [
      {
        "w": "急ぐ",
        "r": "いそぐ",
        "m": "vội vàng"
      },
      {
        "w": "急に",
        "r": "きゅうに",
        "m": "đột nhiên"
      },
      {
        "w": "急行",
        "r": "きゅうこう",
        "m": "tàu tốc hành"
      },
      {
        "w": "至急",
        "r": "しきゅう",
        "m": "khẩn cấp"
      }
    ],
    "id": 105
  },
  {
    "g": 11,
    "k": "特",
    "hv": "ĐẶC",
    "mean": "Đặc biệt, riêng biệt",
    "s": 10,
    "rad": "Ngưu (牛)",
    "kun": "—",
    "on": "とく",
    "tip": "Bộ Ngưu (牜 - con trâu/bò) bên trái → chữ Tự (寺 - chùa) bên phải.",
    "mem": "Con bò quý (牜) được chọn riêng dâng lên ngôi chùa (寺) — đặc biệt.",
    "art": "star",
    "ex": [
      {
        "w": "特に",
        "r": "とくに",
        "m": "đặc biệt là"
      },
      {
        "w": "特別",
        "r": "とくべつ",
        "m": "đặc biệt"
      },
      {
        "w": "特徴",
        "r": "とくちょう",
        "m": "đặc trưng"
      }
    ],
    "id": 106
  },
  {
    "g": 11,
    "k": "鉄",
    "hv": "THIẾT",
    "mean": "Sắt, đường sắt",
    "s": 13,
    "rad": "Kim (金)",
    "kun": "くろがね",
    "on": "てつ",
    "tip": "Bộ Kim (金 - kim loại) bên trái → chữ Thất (失) bên phải.",
    "mem": "Kim loại (金) cứng bền dùng làm đường ray tàu hỏa — sắt.",
    "art": "train",
    "ex": [
      {
        "w": "鉄",
        "r": "てつ",
        "m": "sắt"
      },
      {
        "w": "鉄道",
        "r": "てつどう",
        "m": "đường sắt"
      },
      {
        "w": "鉄筋",
        "r": "てっきん",
        "m": "cốt thép"
      }
    ],
    "id": 107
  },
  {
    "g": 11,
    "k": "船",
    "hv": "THUYỀN",
    "mean": "Tàu, thuyền",
    "s": 11,
    "rad": "Chu (舟)",
    "kun": "ふね、ふな",
    "on": "せん",
    "tip": "Bộ Chu (舟 - chiếc thuyền) bên trái → chữ Bát (八) trên chữ Khẩu (口) bên phải.",
    "mem": "Con thuyền (舟) lớn chở nhiều hành khách vượt sóng ra khơi.",
    "art": "ship",
    "ex": [
      {
        "w": "船",
        "r": "ふね",
        "m": "tàu, thuyền"
      },
      {
        "w": "船便",
        "r": "ふなびん",
        "m": "gửi đường biển"
      },
      {
        "w": "漁船",
        "r": "ぎょせん",
        "m": "thuyền đánh cá"
      },
      {
        "w": "風船",
        "r": "ふうせん",
        "m": "bóng bay"
      }
    ],
    "id": 108
  },
  {
    "g": 12,
    "k": "部",
    "hv": "BỘ",
    "mean": "Bộ phận, phòng ban",
    "s": 11,
    "rad": "Ấp (阝)",
    "kun": "—",
    "on": "ぶ",
    "tip": "Chữ Lập (立) trên chữ Khẩu (口) bên trái → bộ Ấp (阝) bên phải.",
    "mem": "Phân chia thành từng khu vực, phòng ban rõ ràng.",
    "art": "city",
    "ex": [
      {
        "w": "全部",
        "r": "ぜんぶ",
        "m": "toàn bộ"
      },
      {
        "w": "部屋",
        "r": "へや",
        "m": "căn phòng"
      },
      {
        "w": "部長",
        "r": "ぶちょう",
        "m": "trưởng phòng"
      }
    ],
    "id": 109
  },
  {
    "g": 12,
    "k": "屋",
    "hv": "ỐC",
    "mean": "Mái nhà, cửa tiệm",
    "s": 9,
    "rad": "Thi (尸)",
    "kun": "や",
    "on": "おく",
    "tip": "Bộ Thi (尸 - mái che) ngoài → chữ Chí (至 - đến) bên trong.",
    "mem": "Nơi có mái che (尸) mà mọi người tìm đến (至) — căn nhà, cửa hiệu.",
    "art": "shop",
    "ex": [
      {
        "w": "本屋",
        "r": "ほんや",
        "m": "hiệu sách"
      },
      {
        "w": "屋根",
        "r": "やね",
        "m": "mái nhà"
      },
      {
        "w": "屋上",
        "r": "おくじょう",
        "m": "sân thượng"
      },
      {
        "w": "屋内",
        "r": "おくない",
        "m": "trong nhà"
      }
    ],
    "id": 110
  },
  {
    "g": 12,
    "k": "教",
    "hv": "GIÁO",
    "mean": "Dạy dỗ, chỉ dẫn",
    "s": 11,
    "rad": "Phộc (攵)",
    "kun": "おし・える",
    "on": "きょう",
    "tip": "Chữ Hiếu (孝 - con cái học tập) bên trái → bộ Phộc (攵 - thước gõ) bên phải.",
    "mem": "Thầy cầm thước chỉ bảng (攵) tận tâm dạy dỗ học trò (孝).",
    "art": "school",
    "ex": [
      {
        "w": "教える",
        "r": "おしえる",
        "m": "dạy, chỉ cho"
      },
      {
        "w": "教師",
        "r": "きょうし",
        "m": "giáo viên"
      },
      {
        "w": "教育",
        "r": "きょういく",
        "m": "giáo dục"
      },
      {
        "w": "教会",
        "r": "きょうかい",
        "m": "nhà thờ"
      }
    ],
    "id": 111
  },
  {
    "g": 12,
    "k": "室",
    "hv": "THẤT",
    "mean": "Căn phòng",
    "s": 9,
    "rad": "Miên (宀)",
    "kun": "むろ",
    "on": "しつ",
    "tip": "Mái nhà Miên (宀) ở trên → chữ Chí (至 - đi vào) ở dưới.",
    "mem": "Không gian kín dưới mái nhà (宀) để bước vào (至) học tập hay họp hành.",
    "art": "home",
    "ex": [
      {
        "w": "教室",
        "r": "きょうしつ",
        "m": "phòng học"
      },
      {
        "w": "会議室",
        "r": "かいぎしつ",
        "m": "phòng họp"
      },
      {
        "w": "氷室",
        "r": "ひむろ",
        "m": "phòng lạnh"
      }
    ],
    "id": 112
  },
  {
    "g": 12,
    "k": "会",
    "hv": "HỘI",
    "mean": "Gặp gỡ, hội họp",
    "s": 6,
    "rad": "Nhân (人)",
    "kun": "あ・う",
    "on": "かい、え",
    "tip": "Mái 人 ở trên → chữ Vân (云) ở dưới.",
    "mem": "Mọi người cùng tụ họp dưới một mái nhà (人) để gặp gỡ, trao đổi.",
    "art": "friend",
    "ex": [
      {
        "w": "会う",
        "r": "あう",
        "m": "gặp gỡ"
      },
      {
        "w": "会社",
        "r": "かいしゃ",
        "m": "công ty"
      },
      {
        "w": "会議",
        "r": "かいぎ",
        "m": "cuộc họp"
      }
    ],
    "id": 113
  },
  {
    "g": 12,
    "k": "社",
    "hv": "XÃ",
    "mean": "Công ty, xã hội, đền thờ",
    "s": 7,
    "rad": "Thị (礻)",
    "kun": "やしろ",
    "on": "しゃ",
    "tip": "Bộ Thị (礻 - bàn thờ) bên trái → chữ Thổ (土 - đất) bên phải.",
    "mem": "Ngôi đền thờ thần đất (礻・土) nơi cộng đồng gắn kết thành xã hội, công ty.",
    "art": "city",
    "ex": [
      {
        "w": "会社",
        "r": "かいしゃ",
        "m": "công ty"
      },
      {
        "w": "社会",
        "r": "しゃかい",
        "m": "xã hội"
      },
      {
        "w": "入社",
        "r": "にゅうしゃ",
        "m": "vào công ty"
      },
      {
        "w": "神社",
        "r": "じんじゃ",
        "m": "đền Thần đạo"
      }
    ],
    "id": 114
  },
  {
    "g": 12,
    "k": "駅",
    "hv": "DỊCH",
    "mean": "Nhà ga",
    "s": 14,
    "rad": "Mã (馬)",
    "kun": "—",
    "on": "えき",
    "tip": "Bộ Mã (馬 - ngựa) bên trái → chữ Xích (尺) bên phải.",
    "mem": "Xưa là trạm đổi ngựa (馬), nay trở thành nhà ga tàu điện.",
    "art": "train",
    "ex": [
      {
        "w": "駅",
        "r": "えき",
        "m": "nhà ga"
      },
      {
        "w": "駅前",
        "r": "えきまえ",
        "m": "trước nhà ga"
      },
      {
        "w": "駅員",
        "r": "えきいん",
        "m": "nhân viên nhà ga"
      }
    ],
    "id": 115
  },
  {
    "g": 12,
    "k": "工",
    "hv": "CÔNG",
    "mean": "Thợ, công trình, thủ công",
    "s": 3,
    "rad": "Công (工)",
    "kun": "—",
    "on": "こう、く",
    "tip": "Ngang trên → sổ thẳng giữa → ngang đáy dài hơn.",
    "mem": "Hình chiếc thước thợ chữ I của người thợ xây dựng.",
    "art": "tool",
    "ex": [
      {
        "w": "工場",
        "r": "こうじょう",
        "m": "nhà máy"
      },
      {
        "w": "工事",
        "r": "こうじ",
        "m": "công trình thi công"
      },
      {
        "w": "工夫",
        "r": "くふう",
        "m": "sáng kiến, cố gắng"
      }
    ],
    "id": 116
  },
  {
    "g": 12,
    "k": "場",
    "hv": "TRƯỜNG",
    "mean": "Địa điểm, sân bãi, nơi chốn",
    "s": 12,
    "rad": "Thổ (土)",
    "kun": "ば",
    "on": "じょう",
    "tip": "Bộ Thổ (土 - đất) bên trái → phần 昜 (mặt trời chiếu sáng) bên phải.",
    "mem": "Bãi đất rộng (土) tràn ngập ánh mặt trời (昜) — địa điểm, quảng trường.",
    "art": "pin",
    "ex": [
      {
        "w": "場所",
        "r": "ばしょ",
        "m": "địa điểm"
      },
      {
        "w": "広場",
        "r": "ひろば",
        "m": "quảng trường"
      },
      {
        "w": "工場",
        "r": "こうじょう",
        "m": "nhà máy"
      },
      {
        "w": "会場",
        "r": "かいじょう",
        "m": "hội trường"
      }
    ],
    "id": 117
  },
  {
    "g": 12,
    "k": "病",
    "hv": "BỆNH",
    "mean": "Ốm, bệnh tật",
    "s": 10,
    "rad": "Nạch (疒)",
    "kun": "や・む、やまい",
    "on": "びょう",
    "tip": "Bộ Nạch (疒 - giường bệnh) ngoài → chữ Bính (丙) bên trong.",
    "mem": "Người nằm trên giường bệnh (疒) vì bị ốm.",
    "art": "medical",
    "ex": [
      {
        "w": "病院",
        "r": "びょういん",
        "m": "bệnh viện"
      },
      {
        "w": "病気",
        "r": "びょうき",
        "m": "bệnh tật"
      },
      {
        "w": "病む",
        "r": "やむ",
        "m": "bị ốm, mắc bệnh"
      }
    ],
    "id": 118
  },
  {
    "g": 12,
    "k": "院",
    "hv": "VIỆN",
    "mean": "Viện, tòa nhà công cộng",
    "s": 10,
    "rad": "Phụ (阝)",
    "kun": "—",
    "on": "いん",
    "tip": "Bộ Phụ (阝 - bức tường) bên trái → chữ Hoàn (完) bên phải.",
    "mem": "Khu nhà lớn có tường bao (阝) kiên cố hoàn chỉnh (完) — bệnh viện, học viện.",
    "art": "medical",
    "ex": [
      {
        "w": "病院",
        "r": "びょういん",
        "m": "bệnh viện"
      },
      {
        "w": "退院",
        "r": "たいいん",
        "m": "xuất viện"
      },
      {
        "w": "学院",
        "r": "がくいん",
        "m": "học viện"
      }
    ],
    "id": 119
  },
  {
    "g": 12,
    "k": "公",
    "hv": "CÔNG",
    "mean": "Công cộng, chung",
    "s": 4,
    "rad": "Bát (八)",
    "kun": "おおやけ",
    "on": "こう",
    "tip": "Chữ Bát (八 - chia đều) ở trên → bộ Tư (ム - riêng tư) ở dưới.",
    "mem": "Chia sẻ (八) điều riêng tư (ム) cho tất cả mọi người — công cộng.",
    "art": "tree",
    "ex": [
      {
        "w": "公園",
        "r": "こうえん",
        "m": "công viên"
      },
      {
        "w": "公開",
        "r": "こうかい",
        "m": "công khai"
      },
      {
        "w": "公",
        "r": "おおやけ",
        "m": "công khai, chung"
      }
    ],
    "id": 120
  },
  {
    "g": 12,
    "k": "園",
    "hv": "VIÊN",
    "mean": "Vườn, công viên",
    "s": 13,
    "rad": "Vi (囗)",
    "kun": "その",
    "on": "えん",
    "tip": "Khung 囗 ngoài (chừa đáy) → chữ Viên (袁) bên trong → đóng đáy.",
    "mem": "Khu đất có hàng rào (囗) bao quanh trồng hoa cỏ — công viên, vườn.",
    "art": "flower",
    "ex": [
      {
        "w": "公園",
        "r": "こうえん",
        "m": "công viên"
      },
      {
        "w": "動物園",
        "r": "どうぶつえん",
        "m": "sở thú"
      },
      {
        "w": "庭園",
        "r": "ていえん",
        "m": "sân vườn"
      },
      {
        "w": "保育園",
        "r": "ほいくえん",
        "m": "nhà trẻ"
      }
    ],
    "id": 121
  },
  {
    "g": 12,
    "k": "図",
    "hv": "ĐỒ",
    "mean": "Bản đồ, sơ đồ, hình vẽ",
    "s": 7,
    "rad": "Vi (囗)",
    "kun": "はか・る",
    "on": "ず、と",
    "tip": "Khung 囗 ngoài (chừa đáy) → 3 chấm + nét chéo bên trong → đóng đáy.",
    "mem": "Khung giấy (囗) vẽ các ký hiệu đánh dấu vị trí — bản đồ, sơ đồ.",
    "art": "pin",
    "ex": [
      {
        "w": "地図",
        "r": "ちず",
        "m": "bản đồ"
      },
      {
        "w": "図書館",
        "r": "としょかん",
        "m": "thư viện"
      },
      {
        "w": "図る",
        "r": "はかる",
        "m": "lập kế hoạch, mưu tính"
      }
    ],
    "id": 122
  },
  {
    "g": 12,
    "k": "館",
    "hv": "QUÁN",
    "mean": "Tòa nhà, quán, thư viện",
    "s": 16,
    "rad": "Thực (飠)",
    "kun": "やかた",
    "on": "かん",
    "tip": "Bộ Thực (飠) bên trái → chữ Quan (官) bên phải.",
    "mem": "Tòa nhà công (官) đón tiếp và phục vụ ăn nghỉ (飠) — lữ quán, thư viện.",
    "art": "city",
    "ex": [
      {
        "w": "図書館",
        "r": "としょかん",
        "m": "thư viện"
      },
      {
        "w": "旅館",
        "r": "りょかん",
        "m": "lữ quán Nhật"
      },
      {
        "w": "大使館",
        "r": "たいしかん",
        "m": "đại sứ quán"
      },
      {
        "w": "本館",
        "r": "ほんかん",
        "m": "tòa nhà chính"
      }
    ],
    "id": 123
  },
  {
    "g": 12,
    "k": "映",
    "hv": "ÁNH",
    "mean": "Chiếu, phản chiếu, phim",
    "s": 9,
    "rad": "Nhật (日)",
    "kun": "うつ・る、は・える",
    "on": "えい",
    "tip": "Bộ Nhật (日 - ánh sáng) bên trái → chữ Ương (央 - chính giữa) bên phải.",
    "mem": "Ánh sáng (日) chiếu thẳng vào chính giữa (央) màn ảnh — phim ảnh.",
    "art": "camera",
    "ex": [
      {
        "w": "映画",
        "r": "えいが",
        "m": "phim điện ảnh"
      },
      {
        "w": "映る",
        "r": "うつる",
        "m": "được phản chiếu"
      },
      {
        "w": "映像",
        "r": "えいぞう",
        "m": "hình ảnh, video"
      },
      {
        "w": "上映",
        "r": "じょうえい",
        "m": "trình chiếu phim"
      }
    ],
    "id": 124
  },
  {
    "g": 12,
    "k": "画",
    "hv": "HỌA",
    "mean": "Vẽ, bức tranh, kế hoạch",
    "s": 8,
    "rad": "Điền (田)",
    "kun": "—",
    "on": "が、かく",
    "tip": "Ngang trên → chữ Điền (田) ở giữa → khung 凵 bọc dưới.",
    "mem": "Đóng khung (凵) bức tranh phong cảnh cánh đồng (田).",
    "art": "palette",
    "ex": [
      {
        "w": "映画",
        "r": "えいが",
        "m": "phim điện ảnh"
      },
      {
        "w": "企画",
        "r": "きかく",
        "m": "kế hoạch, dự án"
      },
      {
        "w": "画師",
        "r": "えし",
        "m": "họa sĩ"
      }
    ],
    "id": 125
  },
  {
    "g": 13,
    "k": "勉",
    "hv": "MIỄN",
    "mean": "Cố gắng, nỗ lực, siêng năng",
    "s": 10,
    "rad": "Lực (力)",
    "kun": "つと・める",
    "on": "べん",
    "tip": "Chữ Miễn (免) bên trái → chữ Lực (力 - sức mạnh) bên phải.",
    "mem": "Dồn hết sức lực (力) để nỗ lực học tập mỗi ngày.",
    "art": "study",
    "ex": [
      {
        "w": "勉強",
        "r": "べんきょう",
        "m": "học tập"
      },
      {
        "w": "勤勉",
        "r": "きんべん",
        "m": "siêng năng"
      },
      {
        "w": "勉学",
        "r": "べんがく",
        "m": "chăm chỉ học hành"
      }
    ],
    "id": 126
  },
  {
    "g": 13,
    "k": "強",
    "hv": "CƯỜNG",
    "mean": "Mạnh mẽ, cưỡng ép",
    "s": 11,
    "rad": "Cung (弓)",
    "kun": "つよ・い、し・いる",
    "on": "きょう、ごう",
    "tip": "Bộ Cung (弓) bên trái → bộ Tư (ム) trên chữ Trùng (虫) bên phải.",
    "mem": "Cánh cung (弓) kéo căng tràn đầy sức mạnh.",
    "art": "strong",
    "ex": [
      {
        "w": "強い",
        "r": "つよい",
        "m": "mạnh mẽ"
      },
      {
        "w": "勉強",
        "r": "べんきょう",
        "m": "học tập"
      },
      {
        "w": "強力",
        "r": "きょうりょく",
        "m": "hùng mạnh"
      },
      {
        "w": "最強",
        "r": "さいきょう",
        "m": "mạnh nhất"
      }
    ],
    "id": 127
  },
  {
    "g": 13,
    "k": "宿",
    "hv": "TÚC",
    "mean": "Nghỉ trọ, bài tập về nhà",
    "s": 11,
    "rad": "Miên (宀)",
    "kun": "やど、やど・る",
    "on": "しゅく",
    "tip": "Mái nhà Miên (宀) ở trên → Nhân đứng (亻) + chữ Bách (百) ở dưới.",
    "mem": "Ngôi nhà (宀) chứa được trăm (百) người (亻) tá túc nghỉ qua đêm.",
    "art": "home",
    "ex": [
      {
        "w": "宿題",
        "r": "しゅくだい",
        "m": "bài tập về nhà"
      },
      {
        "w": "宿泊",
        "r": "しゅくはく",
        "m": "ngủ trọ"
      },
      {
        "w": "宿",
        "r": "やど",
        "m": "nhà trọ"
      }
    ],
    "id": 128
  },
  {
    "g": 13,
    "k": "題",
    "hv": "ĐỀ",
    "mean": "Chủ đề, câu hỏi, tiêu đề",
    "s": 18,
    "rad": "Hiệt (頁)",
    "kun": "—",
    "on": "だい",
    "tip": "Chữ Thị (是) bên trái kéo chân dài → bộ Hiệt (頁 - trang giấy/đầu) bên phải.",
    "mem": "Dòng tiêu đề nổi bật ngay đầu trang giấy (頁).",
    "art": "book",
    "ex": [
      {
        "w": "問題",
        "r": "もんだい",
        "m": "câu hỏi, vấn đề"
      },
      {
        "w": "宿題",
        "r": "しゅくだい",
        "m": "bài tập về nhà"
      },
      {
        "w": "話題",
        "r": "わだい",
        "m": "chủ đề câu chuyện"
      },
      {
        "w": "食べ放題",
        "r": "たべほうだい",
        "m": "buffet ăn thỏa thích"
      }
    ],
    "id": 129
  },
  {
    "g": 13,
    "k": "質",
    "hv": "CHẤT",
    "mean": "Chất lượng, bản chất, hỏi",
    "s": 15,
    "rad": "Bối (貝)",
    "kun": "たち、ただ・す",
    "on": "しつ、しち",
    "tip": "2 bộ Cân (斤・斤) ở trên → chữ Bối (貝 - tiền/giá trị) ở dưới.",
    "mem": "Cân đo kỹ lưỡng giá trị (貝) để kiểm định chất lượng.",
    "art": "gem",
    "ex": [
      {
        "w": "質問",
        "r": "しつもん",
        "m": "câu hỏi"
      },
      {
        "w": "体質",
        "r": "たいしつ",
        "m": "thể chất"
      },
      {
        "w": "質屋",
        "r": "しちや",
        "m": "tiệm cầm đồ"
      },
      {
        "w": "質す",
        "r": "ただす",
        "m": "xác minh, hỏi rõ"
      }
    ],
    "id": 130
  },
  {
    "g": 13,
    "k": "問",
    "hv": "VẤN",
    "mean": "Hỏi, tra hỏi, ghé thăm",
    "s": 11,
    "rad": "Khẩu (口)",
    "kun": "と・う",
    "on": "もん",
    "tip": "Cổng Môn (門) bên ngoài trước → chữ Khẩu (口 - miệng) bên trong.",
    "mem": "Đứng ngay trước cổng (門) mở miệng (口) hỏi thăm đường.",
    "art": "speak",
    "ex": [
      {
        "w": "質問",
        "r": "しつもん",
        "m": "câu hỏi"
      },
      {
        "w": "問題",
        "r": "もんだい",
        "m": "vấn đề"
      },
      {
        "w": "訪問",
        "r": "ほうもん",
        "m": "ghé thăm"
      },
      {
        "w": "問い合わせ",
        "r": "といあわせ",
        "m": "liên hệ hỏi đáp"
      }
    ],
    "id": 131
  },
  {
    "g": 13,
    "k": "試",
    "hv": "THÍ",
    "mean": "Thử nghiệm, thi cử",
    "s": 13,
    "rad": "Ngôn (言)",
    "kun": "ため・す、こころ・みる",
    "on": "し",
    "tip": "Bộ Ngôn (言) bên trái → chữ Thức (式 - kiểu mẫu) bên phải.",
    "mem": "Dùng lời nói (言) kiểm tra theo đúng quy chuẩn (式) — thử nghiệm, thi.",
    "art": "study",
    "ex": [
      {
        "w": "試す",
        "r": "ためす",
        "m": "thử"
      },
      {
        "w": "試験",
        "r": "しけん",
        "m": "kỳ thi"
      },
      {
        "w": "試合",
        "r": "しあい",
        "m": "trận đấu"
      },
      {
        "w": "試着",
        "r": "しちゃく",
        "m": "thử quần áo"
      }
    ],
    "id": 132
  },
  {
    "g": 13,
    "k": "験",
    "hv": "NGHIỆM",
    "mean": "Kiểm nghiệm, kinh nghiệm",
    "s": 18,
    "rad": "Mã (馬)",
    "kun": "—",
    "on": "けん",
    "tip": "Bộ Mã (馬 - ngựa) bên trái → phần 僉 rút gọn (人 + 一 + 口 + 人) bên phải.",
    "mem": "Chạy thử ngựa (馬) để kiểm nghiệm sức bền và tích lũy kinh nghiệm.",
    "art": "check",
    "ex": [
      {
        "w": "試験",
        "r": "しけん",
        "m": "kỳ thi, kiểm tra"
      },
      {
        "w": "経験",
        "r": "けいけん",
        "m": "kinh nghiệm"
      },
      {
        "w": "受験",
        "r": "じゅけん",
        "m": "dự thi"
      }
    ],
    "id": 133
  },
  {
    "g": 13,
    "k": "答",
    "hv": "ĐÁP",
    "mean": "Trả lời, đáp án",
    "s": 12,
    "rad": "Trúc (竹)",
    "kun": "こた・える、こた・え",
    "on": "とう",
    "tip": "Bộ Trúc đầu (⺮) ở trên → chữ Hợp (合 - khớp) ở dưới.",
    "mem": "Viết câu trả lời lên thẻ tre (⺮) sao cho khớp đúng (合) với câu hỏi.",
    "art": "check",
    "ex": [
      {
        "w": "答える",
        "r": "こたえる",
        "m": "trả lời"
      },
      {
        "w": "答え",
        "r": "こたえ",
        "m": "câu trả lời"
      },
      {
        "w": "解答",
        "r": "かいとう",
        "m": "lời giải"
      },
      {
        "w": "正答",
        "r": "せいとう",
        "m": "đáp án đúng"
      }
    ],
    "id": 134
  },
  {
    "g": 13,
    "k": "考",
    "hv": "KHẢO",
    "mean": "Suy nghĩ, xem xét",
    "s": 6,
    "rad": "Lão (老)",
    "kun": "かんが・える",
    "on": "こう",
    "tip": "Phần đầu chữ Lão (耂 - người già) ở trên → nét 丂 ở dưới.",
    "mem": "Bậc trưởng lão (耂) chống gậy trầm ngâm suy nghĩ thấu đáo.",
    "art": "think",
    "ex": [
      {
        "w": "考える",
        "r": "かんがえる",
        "m": "suy nghĩ"
      },
      {
        "w": "参考",
        "r": "さんこう",
        "m": "tham khảo"
      },
      {
        "w": "思考",
        "r": "しこう",
        "m": "tư duy"
      }
    ],
    "id": 135
  },
  {
    "g": 14,
    "k": "字",
    "hv": "TỰ",
    "mean": "Chữ viết, ký tự",
    "s": 6,
    "rad": "Tử (子)",
    "kun": "あざ",
    "on": "じ",
    "tip": "Mái nhà Miên (宀) ở trên → chữ Tử (子 - đứa trẻ) ở dưới.",
    "mem": "Đứa trẻ (子) ngồi ngay ngắn dưới mái nhà (宀) tập viết từng con chữ.",
    "art": "write",
    "ex": [
      {
        "w": "字",
        "r": "じ",
        "m": "chữ viết"
      },
      {
        "w": "漢字",
        "r": "かんじ",
        "m": "chữ Hán"
      },
      {
        "w": "数字",
        "r": "すうじ",
        "m": "chữ số"
      }
    ],
    "id": 136
  },
  {
    "g": 14,
    "k": "文",
    "hv": "VĂN",
    "mean": "Văn chương, câu văn",
    "s": 4,
    "rad": "Văn (文)",
    "kun": "ふみ",
    "on": "ぶん、もん",
    "tip": "Chấm đỉnh → ngang → phẩy cong → mác dài bắt chéo.",
    "mem": "Hoa văn đan chéo tinh tế — biểu tượng của văn hóa, văn chương.",
    "art": "book",
    "ex": [
      {
        "w": "文法",
        "r": "ぶんぽう",
        "m": "ngữ pháp"
      },
      {
        "w": "文化",
        "r": "ぶんか",
        "m": "văn hóa"
      },
      {
        "w": "文字",
        "r": "もじ",
        "m": "chữ cái, ký tự"
      },
      {
        "w": "文句",
        "r": "もんく",
        "m": "lời phàn nàn"
      }
    ],
    "id": 137
  },
  {
    "g": 14,
    "k": "漢",
    "hv": "HÁN",
    "mean": "Hán, Trung Hoa",
    "s": 13,
    "rad": "Thủy (氵)",
    "kun": "—",
    "on": "かん",
    "tip": "Bộ 3 chấm thủy (氵) bên trái → phần 艹 + 口 + 夫 bên phải.",
    "mem": "Dòng sông Hán (氵) rộng lớn nơi khởi nguồn chữ Hán.",
    "art": "book",
    "ex": [
      {
        "w": "漢字",
        "r": "かんじ",
        "m": "chữ Hán"
      },
      {
        "w": "漢語",
        "r": "かんご",
        "m": "từ Hán"
      },
      {
        "w": "漢和",
        "r": "かんわ",
        "m": "Hán–Nhật"
      }
    ],
    "id": 138
  },
  {
    "g": 14,
    "k": "数",
    "hv": "SỐ",
    "mean": "Con số, đếm",
    "s": 13,
    "rad": "Phộc (攵)",
    "kun": "かず、かぞ・える",
    "on": "すう",
    "tip": "Trái: Mễ (米) trên Nữ (女). Phải: bộ Phộc (攵).",
    "mem": "Đếm từng hạt gạo (米) cẩn thận — con số, toán học.",
    "art": "number",
    "ex": [
      {
        "w": "数",
        "r": "かず",
        "m": "số lượng"
      },
      {
        "w": "数える",
        "r": "かぞえる",
        "m": "đếm"
      },
      {
        "w": "数学",
        "r": "すうがく",
        "m": "toán học"
      },
      {
        "w": "点数",
        "r": "てんすう",
        "m": "điểm số"
      }
    ],
    "id": 139
  },
  {
    "g": 14,
    "k": "英",
    "hv": "ANH",
    "mean": "Nước Anh, anh hùng, tinh hoa",
    "s": 8,
    "rad": "Thảo (艹)",
    "kun": "—",
    "on": "えい",
    "tip": "Bộ Thảo đầu (艹) ở trên → chữ Ương (央 - trung tâm) ở dưới.",
    "mem": "Bông hoa (艹) nở rộ ngay chính giữa (央) — tinh hoa, anh hùng, tiếng Anh.",
    "art": "language",
    "ex": [
      {
        "w": "英語",
        "r": "えいご",
        "m": "tiếng Anh"
      },
      {
        "w": "英国",
        "r": "えいこく",
        "m": "nước Anh"
      },
      {
        "w": "英雄",
        "r": "えいゆう",
        "m": "anh hùng"
      }
    ],
    "id": 140
  },
  {
    "g": 14,
    "k": "語",
    "hv": "NGỮ",
    "mean": "Ngôn ngữ, kể chuyện",
    "s": 14,
    "rad": "Ngôn (言)",
    "kun": "かた・る",
    "on": "ご",
    "tip": "Bộ Ngôn (言) bên trái → chữ Ngũ (五) trên chữ Khẩu (口) bên phải.",
    "mem": "Năm (五) cái miệng (口) cùng cất lời (言) — ngôn ngữ.",
    "art": "language",
    "ex": [
      {
        "w": "日本語",
        "r": "にほんご",
        "m": "tiếng Nhật"
      },
      {
        "w": "言語",
        "r": "げんご",
        "m": "ngôn ngữ"
      },
      {
        "w": "語る",
        "r": "かたる",
        "m": "kể lại"
      },
      {
        "w": "物語",
        "r": "ものがたり",
        "m": "câu chuyện"
      }
    ],
    "id": 141
  },
  {
    "g": 14,
    "k": "化",
    "hv": "HÓA",
    "mean": "Biến hóa, thay đổi",
    "s": 4,
    "rad": "Chủy (匕)",
    "kun": "ば・ける",
    "on": "か、け",
    "tip": "Bộ Nhân đứng (亻) bên trái → bộ Chủy (匕 - người lộn ngược) bên phải.",
    "mem": "Một người đứng thẳng (亻) biến hóa lộn ngược (匕) — sự biến đổi.",
    "art": "star",
    "ex": [
      {
        "w": "文化",
        "r": "ぶんか",
        "m": "văn hóa"
      },
      {
        "w": "変化",
        "r": "へんか",
        "m": "biến đổi"
      },
      {
        "w": "化粧",
        "r": "けしょう",
        "m": "trang điểm"
      },
      {
        "w": "お化け",
        "r": "おばけ",
        "m": "con ma"
      }
    ],
    "id": 142
  },
  {
    "g": 14,
    "k": "育",
    "hv": "DỤC",
    "mean": "Nuôi dưỡng, giáo dục",
    "s": 8,
    "rad": "Nhục (月)",
    "kun": "そだ・つ、そだ・てる",
    "on": "いく",
    "tip": "Đầu 亠 + ム ở trên → bộ Nhục (月 - cơ thể) ở dưới.",
    "mem": "Em bé lớn dần cơ thể (月) từng ngày nhờ sự nuôi dưỡng, giáo dục.",
    "art": "child",
    "ex": [
      {
        "w": "育つ",
        "r": "そだつ",
        "m": "lớn lên, phát triển"
      },
      {
        "w": "育てる",
        "r": "そだてる",
        "m": "nuôi dưỡng"
      },
      {
        "w": "教育",
        "r": "きょういく",
        "m": "giáo dục"
      },
      {
        "w": "体育",
        "r": "たいいく",
        "m": "thể dục"
      }
    ],
    "id": 143
  },
  {
    "g": 15,
    "k": "研",
    "hv": "NGHIÊN",
    "mean": "Mài giũa, nghiên cứu",
    "s": 9,
    "rad": "Thạch (石)",
    "kun": "と・ぐ",
    "on": "けん",
    "tip": "Bộ Thạch (石 - đá) bên trái → chữ Khai không cổng (开) bên phải.",
    "mem": "Mài dao trên viên đá (石) cho sắc bén — rèn luyện, nghiên cứu.",
    "art": "study",
    "ex": [
      {
        "w": "研究",
        "r": "けんきゅう",
        "m": "nghiên cứu"
      },
      {
        "w": "研修",
        "r": "けんしゅう",
        "m": "thực tập, đào tạo"
      },
      {
        "w": "研ぐ",
        "r": "とぐ",
        "m": "mài sắc, vo gạo"
      }
    ],
    "id": 144
  },
  {
    "g": 15,
    "k": "究",
    "hv": "CỨU",
    "mean": "Nghiên cứu sâu, cùng cực",
    "s": 7,
    "rad": "Huyệt (穴)",
    "kun": "きわ・める",
    "on": "きゅう",
    "tip": "Bộ Huyệt (穴 - hang sâu) ở trên → chữ Cửu (九) ở dưới.",
    "mem": "Đào sâu tận đáy hang (穴) 9 lần (九) để tìm ra chân lý — nghiên cứu.",
    "art": "study",
    "ex": [
      {
        "w": "研究",
        "r": "けんきゅう",
        "m": "nghiên cứu"
      },
      {
        "w": "究める",
        "r": "きわめる",
        "m": "nghiên cứu tới cùng"
      },
      {
        "w": "究極",
        "r": "きゅうきょく",
        "m": "tối thượng, cùng cực"
      },
      {
        "w": "探究",
        "r": "たんきゅう",
        "m": "tìm tòi, khám phá"
      }
    ],
    "id": 145
  },
  {
    "g": 15,
    "k": "医",
    "hv": "Y",
    "mean": "Y học, bác sĩ",
    "s": 7,
    "rad": "Phương (匚)",
    "kun": "—",
    "on": "い",
    "tip": "Ngang trên → chữ Thỉ (矢 - mũi tên) bên trong → nét sổ gập đáy ∟ sau cùng.",
    "mem": "Chiếc hộp y tế (匚) đựng dụng cụ gắp mũi tên (矢) chữa thương.",
    "art": "medical",
    "ex": [
      {
        "w": "医者",
        "r": "いしゃ",
        "m": "bác sĩ"
      },
      {
        "w": "医学",
        "r": "いがく",
        "m": "y học"
      },
      {
        "w": "医療",
        "r": "いりょう",
        "m": "y tế"
      }
    ],
    "id": 146
  },
  {
    "g": 15,
    "k": "科",
    "hv": "KHOA",
    "mean": "Khoa, bộ môn, môn học",
    "s": 9,
    "rad": "Hòa (禾)",
    "kun": "—",
    "on": "か",
    "tip": "Bộ Hòa (禾 - lúa) bên trái → bộ Đẩu (斗 - cái gàu đong) bên phải.",
    "mem": "Dùng gàu (斗) phân loại lúa (禾) thành từng nhóm — phân khoa, bộ môn.",
    "art": "study",
    "ex": [
      {
        "w": "学科",
        "r": "がっか",
        "m": "chuyên ngành, môn học"
      },
      {
        "w": "歯科",
        "r": "しか",
        "m": "nha khoa"
      },
      {
        "w": "理科",
        "r": "りか",
        "m": "môn khoa học tự nhiên"
      }
    ],
    "id": 147
  },
  {
    "g": 15,
    "k": "政",
    "hv": "CHÍNH",
    "mean": "Chính trị, cai trị",
    "s": 9,
    "rad": "Phộc (攵)",
    "kun": "まつりごと",
    "on": "せい、しょう",
    "tip": "Chữ Chính (正 - đúng đắn) bên trái → bộ Phộc (攵 - điều hành) bên phải.",
    "mem": "Điều hành đất nước (攵) theo lẽ đúng đắn (正) — chính trị.",
    "art": "city",
    "ex": [
      {
        "w": "政治",
        "r": "せいじ",
        "m": "chính trị"
      },
      {
        "w": "政府",
        "r": "せいふ",
        "m": "chính phủ"
      },
      {
        "w": "政党",
        "r": "せいとう",
        "m": "chính đảng"
      }
    ],
    "id": 148
  },
  {
    "g": 15,
    "k": "治",
    "hv": "TRỊ",
    "mean": "Chữa trị, cai trị, ổn định",
    "s": 8,
    "rad": "Thủy (氵)",
    "kun": "なお・る、なお・す、おさ・める",
    "on": "じ、ち",
    "tip": "Bộ 3 chấm thủy (氵) bên trái → chữ Đài (台) bên phải.",
    "mem": "Đắp đê trị thủy dòng nước (氵) cho yên bình — chữa trị, trị an.",
    "art": "medical",
    "ex": [
      {
        "w": "治す",
        "r": "なおす",
        "m": "chữa bệnh"
      },
      {
        "w": "治る",
        "r": "なおる",
        "m": "khỏi bệnh"
      },
      {
        "w": "治療",
        "r": "ちりょう",
        "m": "điều trị"
      },
      {
        "w": "治安",
        "r": "ちあん",
        "m": "trị an"
      }
    ],
    "id": 149
  },
  {
    "g": 15,
    "k": "経",
    "hv": "KINH",
    "mean": "Trải qua, kinh doanh, kinh tế",
    "s": 11,
    "rad": "Mịch (糸)",
    "kun": "た・つ、へ・る",
    "on": "けい、きょう",
    "tip": "Bộ Mịch (糸 - sợi dọc) bên trái → phần 圣 (又 trên 土) bên phải.",
    "mem": "Sợi chỉ dọc (糸) căng xuyên suốt khung cửi — trải qua thời gian, kinh nghiệm.",
    "art": "thread",
    "ex": [
      {
        "w": "経験",
        "r": "けいけん",
        "m": "kinh nghiệm"
      },
      {
        "w": "経済",
        "r": "けいざい",
        "m": "kinh tế"
      },
      {
        "w": "経営",
        "r": "けいえい",
        "m": "kinh doanh"
      },
      {
        "w": "経つ",
        "r": "たつ",
        "m": "trôi qua (thời gian)"
      }
    ],
    "id": 150
  },
  {
    "g": 15,
    "k": "済",
    "hv": "TẾ",
    "mean": "Hoàn thành, thanh toán, kinh tế",
    "s": 11,
    "rad": "Thủy (氵)",
    "kun": "す・む",
    "on": "さい、ざい",
    "tip": "Bộ 3 chấm thủy (氵) bên trái → chữ Tề (斉) bên phải.",
    "mem": "Dòng nước (氵) chảy qua sông êm đẹp — hoàn tất công việc, kinh tế.",
    "art": "check",
    "ex": [
      {
        "w": "経済",
        "r": "けいざい",
        "m": "kinh tế"
      },
      {
        "w": "済む",
        "r": "すむ",
        "m": "xong xuôi, hoàn thành"
      },
      {
        "w": "完済",
        "r": "かんさい",
        "m": "trả hết nợ"
      }
    ],
    "id": 151
  },
  {
    "g": 15,
    "k": "歴",
    "hv": "LỊCH",
    "mean": "Lịch sử, lý lịch, từng trải",
    "s": 14,
    "rad": "Chỉ (止)",
    "kun": "—",
    "on": "れき",
    "tip": "Mái 厂 ngoài → chữ Lâm (林 - rừng) ở trên → chữ Chỉ (止 - bước chân) ở dưới.",
    "mem": "Bước chân (止) đi qua cánh rừng (林) thời gian — lịch sử, học vấn.",
    "art": "book",
    "ex": [
      {
        "w": "歴史",
        "r": "れきし",
        "m": "lịch sử"
      },
      {
        "w": "学歴",
        "r": "がくれき",
        "m": "học vấn, lý lịch học tập"
      },
      {
        "w": "歴代",
        "r": "れきだい",
        "m": "các triều đại"
      }
    ],
    "id": 152
  },
  {
    "g": 15,
    "k": "史",
    "hv": "SỬ",
    "mean": "Lịch sử, sử sách",
    "s": 5,
    "rad": "Khẩu (口)",
    "kun": "—",
    "on": "し",
    "tip": "Khung chữ 口 ở trên → phẩy cong xuyên giữa → mác dài sang phải.",
    "mem": "Bàn tay cầm bút ghi chép lại mọi biến cố thành sách lịch sử.",
    "art": "book",
    "ex": [
      {
        "w": "歴史",
        "r": "れきし",
        "m": "lịch sử"
      },
      {
        "w": "女史",
        "r": "じょし",
        "m": "nữ sĩ, bà (tôn xưng)"
      }
    ],
    "id": 153
  },
  {
    "g": 16,
    "k": "運",
    "hv": "VẬN",
    "mean": "Vận chuyển, vận động, vận may",
    "s": 12,
    "rad": "Sước (辶)",
    "kun": "はこ・ぶ",
    "on": "うん",
    "tip": "Chữ Quân (軍 - đoàn xe) bên trong trước → bộ Sước (辶 - con đường) sau.",
    "mem": "Đoàn xe (軍) di chuyển trên con đường (辶) — vận chuyển, vận động.",
    "art": "road",
    "ex": [
      {
        "w": "運ぶ",
        "r": "はこぶ",
        "m": "vận chuyển, khuân vác"
      },
      {
        "w": "運動",
        "r": "うんどう",
        "m": "vận động, thể thao"
      },
      {
        "w": "運転",
        "r": "うんてん",
        "m": "lái xe"
      },
      {
        "w": "幸運",
        "r": "こううん",
        "m": "may mắn"
      }
    ],
    "id": 154
  },
  {
    "g": 16,
    "k": "動",
    "hv": "ĐỘNG",
    "mean": "Chuyển động, hoạt động",
    "s": 11,
    "rad": "Lực (力)",
    "kun": "うご・く、うご・かす",
    "on": "どう",
    "tip": "Chữ Trọng (重 - nặng) bên trái → chữ Lực (力 - sức mạnh) bên phải.",
    "mem": "Dùng sức mạnh (力) đẩy vật nặng (重) di chuyển — chuyển động.",
    "art": "fast",
    "ex": [
      {
        "w": "動く",
        "r": "うごく",
        "m": "chuyển động"
      },
      {
        "w": "移動",
        "r": "いどう",
        "m": "di chuyển"
      },
      {
        "w": "動詞",
        "r": "どうし",
        "m": "động từ"
      },
      {
        "w": "活動",
        "r": "かつどう",
        "m": "hoạt động"
      }
    ],
    "id": 155
  },
  {
    "g": 16,
    "k": "旅",
    "hv": "LỮ",
    "mean": "Du lịch, chuyến đi",
    "s": 10,
    "rad": "Phương (方)",
    "kun": "たび",
    "on": "りょ",
    "tip": "Bộ Phương (方 - lá cờ) bên trái → phẩy ngang + 4 nét đoàn người bên phải.",
    "mem": "Đoàn người đi theo lá cờ (方) hướng dẫn viên — du lịch.",
    "art": "globe",
    "ex": [
      {
        "w": "旅行",
        "r": "りょこう",
        "m": "du lịch"
      },
      {
        "w": "旅",
        "r": "たび",
        "m": "chuyến đi"
      },
      {
        "w": "旅館",
        "r": "りょかん",
        "m": "lữ quán"
      },
      {
        "w": "一人旅",
        "r": "ひとりたび",
        "m": "du lịch một mình"
      }
    ],
    "id": 156
  },
  {
    "g": 16,
    "k": "泳",
    "hv": "VỊNH",
    "mean": "Bơi lội",
    "s": 8,
    "rad": "Thủy (氵)",
    "kun": "およ・ぐ",
    "on": "えい",
    "tip": "Bộ 3 chấm thủy (氵) bên trái → chữ Vĩnh (永 - dòng nước dài) bên phải.",
    "mem": "Sải tay bơi giữa làn nước (氵) trải dài (永).",
    "art": "water",
    "ex": [
      {
        "w": "泳ぐ",
        "r": "およぐ",
        "m": "bơi"
      },
      {
        "w": "水泳",
        "r": "すいえい",
        "m": "môn bơi lội"
      }
    ],
    "id": 157
  },
  {
    "g": 16,
    "k": "世",
    "hv": "THẾ",
    "mean": "Thế giới, thế hệ",
    "s": 5,
    "rad": "Nhất (一)",
    "kun": "よ",
    "on": "せ、せい",
    "tip": "Ngang dài → 2 sổ giữa → ngang nối → sổ trái gập ngang đáy.",
    "mem": "Ba chữ Thập (十・十・十 = 30 năm) nối liền thành một thế hệ, thế giới.",
    "art": "globe",
    "ex": [
      {
        "w": "世界",
        "r": "せかい",
        "m": "thế giới"
      },
      {
        "w": "世の中",
        "r": "よのなか",
        "m": "xã hội, đời sống"
      },
      {
        "w": "世紀",
        "r": "せいき",
        "m": "thế kỷ"
      },
      {
        "w": "世論",
        "r": "よろん",
        "m": "dư luận"
      }
    ],
    "id": 158
  },
  {
    "g": 16,
    "k": "界",
    "hv": "GIỚI",
    "mean": "Ranh giới, thế giới, lĩnh vực",
    "s": 9,
    "rad": "Điền (田)",
    "kun": "—",
    "on": "かい",
    "tip": "Chữ Điền (田 - ruộng) ở trên → chữ Giới (介 - ngăn cách) ở dưới.",
    "mem": "Đường bờ ngăn cách (介) các thửa ruộng (田) — ranh giới, giới hạn.",
    "art": "globe",
    "ex": [
      {
        "w": "世界",
        "r": "せかい",
        "m": "thế giới"
      },
      {
        "w": "限界",
        "r": "げんかい",
        "m": "giới hạn"
      },
      {
        "w": "業界",
        "r": "ぎょうかい",
        "m": "ngành nghề"
      },
      {
        "w": "視界",
        "r": "しかい",
        "m": "tầm nhìn"
      }
    ],
    "id": 159
  },
  {
    "g": 16,
    "k": "練",
    "hv": "LUYỆN",
    "mean": "Luyện tập, rèn luyện",
    "s": 14,
    "rad": "Mịch (糸)",
    "kun": "ね・る",
    "on": "れん",
    "tip": "Bộ Mịch (糸 - sợi tơ) bên trái → chữ Đông biến thể (東 không có nét ngang giữa) bên phải.",
    "mem": "Tỉ mỉ luộc mềm và xe từng sợi tơ (糸) cho bền đẹp — luyện tập.",
    "art": "strong",
    "ex": [
      {
        "w": "練習",
        "r": "れんしゅう",
        "m": "luyện tập"
      },
      {
        "w": "訓練",
        "r": "くんれん",
        "m": "huấn luyện"
      },
      {
        "w": "練る",
        "r": "ねる",
        "m": "nhào trộn, rèn giũa"
      },
      {
        "w": "試練",
        "r": "しれん",
        "m": "thử thách"
      }
    ],
    "id": 160
  },
  {
    "g": 16,
    "k": "習",
    "hv": "TẬP",
    "mean": "Học tập, luyện tập",
    "s": 11,
    "rad": "Vũ (羽)",
    "kun": "なら・う",
    "on": "しゅう",
    "tip": "Chữ Vũ (羽 - đôi cánh) ở trên → chữ Bạch (白) ở dưới.",
    "mem": "Chú chim non vỗ đôi cánh (羽) tập bay ngày này qua ngày khác — học tập.",
    "art": "wing",
    "ex": [
      {
        "w": "習う",
        "r": "ならう",
        "m": "học (từ ai đó)"
      },
      {
        "w": "練習",
        "r": "れんしゅう",
        "m": "luyện tập"
      },
      {
        "w": "学習",
        "r": "がくしゅう",
        "m": "học tập"
      },
      {
        "w": "自習",
        "r": "じしゅう",
        "m": "tự học"
      }
    ],
    "id": 161
  },
  {
    "g": 16,
    "k": "写",
    "hv": "TẢ",
    "mean": "Chụp ảnh, sao chép",
    "s": 5,
    "rad": "Mịch (冖)",
    "kun": "うつ・す、うつ・る",
    "on": "しゃ",
    "tip": "Nắp 冖 ở trên → nét ngang + sổ gập móc + ngang dài cắt qua.",
    "mem": "Khung ống kính máy ảnh (冖) ghi lại hình ảnh chân thực.",
    "art": "camera",
    "ex": [
      {
        "w": "写真",
        "r": "しゃしん",
        "m": "bức ảnh"
      },
      {
        "w": "写す",
        "r": "うつす",
        "m": "chụp ảnh, chép lại"
      },
      {
        "w": "写る",
        "r": "うつる",
        "m": "được chụp lên ảnh"
      }
    ],
    "id": 162
  },
  {
    "g": 16,
    "k": "真",
    "hv": "CHÂN",
    "mean": "Chân thực, thật sự",
    "s": 10,
    "rad": "Mục (目)",
    "kun": "ま、まこと",
    "on": "しん",
    "tip": "Chữ Thập (十) trên → chữ Mục (目) giữa → ngang dài + 2 chân ハ dưới.",
    "mem": "Nhìn tận mắt (目) mười phần rõ ràng (十) — sự thật, chân thực.",
    "art": "check",
    "ex": [
      {
        "w": "写真",
        "r": "しゃしん",
        "m": "bức ảnh"
      },
      {
        "w": "真実",
        "r": "しんじつ",
        "m": "sự thật"
      },
      {
        "w": "真面目",
        "r": "まじめ",
        "m": "nghiêm túc"
      },
      {
        "w": "真剣",
        "r": "しんけん",
        "m": "nghiêm túc, hết mình"
      }
    ],
    "id": 163
  },
  {
    "g": 16,
    "k": "楽",
    "hv": "LẠC / NHẠC",
    "mean": "Vui vẻ, thoải mái, âm nhạc",
    "s": 13,
    "rad": "Mộc (木)",
    "kun": "たの・しい、たの・しむ",
    "on": "らく、がく",
    "tip": "Chữ Bạch (白) + 2 bộ 冫 hai bên ở trên → chữ Mộc (木) ở dưới.",
    "mem": "Chiếc trống và chuông treo trên giá gỗ (木) tấu lên âm nhạc vui tươi.",
    "art": "music",
    "ex": [
      {
        "w": "楽しい",
        "r": "たのしい",
        "m": "vui vẻ"
      },
      {
        "w": "音楽",
        "r": "おんがく",
        "m": "âm nhạc"
      },
      {
        "w": "楽",
        "r": "らく",
        "m": "thoải mái, dễ chịu"
      },
      {
        "w": "楽しみ",
        "r": "たのしみ",
        "m": "niềm vui"
      }
    ],
    "id": 164
  },
  {
    "g": 16,
    "k": "声",
    "hv": "THANH",
    "mean": "Giọng nói, tiếng kêu",
    "s": 7,
    "rad": "Sĩ (士)",
    "kun": "こえ",
    "on": "せい",
    "tip": "Chữ Sĩ (士) trên → khung 尸 có nét sổ ngăn ở dưới.",
    "mem": "Âm thanh ngân vang từ chiếc khánh đá gõ vào không gian — giọng nói.",
    "art": "music",
    "ex": [
      {
        "w": "声",
        "r": "こえ",
        "m": "giọng nói"
      },
      {
        "w": "音声",
        "r": "おんせい",
        "m": "âm thanh"
      },
      {
        "w": "声楽",
        "r": "せいがく",
        "m": "thanh nhạc"
      }
    ],
    "id": 165
  },
  {
    "g": 16,
    "k": "歌",
    "hv": "CA",
    "mean": "Hát, bài hát",
    "s": 14,
    "rad": "Khiếm (欠)",
    "kun": "うた、うた・う",
    "on": "か",
    "tip": "2 chữ Khả (可) xếp chồng bên trái → chữ Khiếm (欠 - người há miệng) bên phải.",
    "mem": "Người mở miệng (欠) ngân nga giai điệu lặp lại (哥) — ca hát.",
    "art": "music",
    "ex": [
      {
        "w": "歌う",
        "r": "うたう",
        "m": "hát"
      },
      {
        "w": "歌",
        "r": "うた",
        "m": "bài hát"
      },
      {
        "w": "歌手",
        "r": "かしゅ",
        "m": "ca sĩ"
      },
      {
        "w": "歌詞",
        "r": "かし",
        "m": "lời bài hát"
      }
    ],
    "id": 166
  },
  {
    "g": 16,
    "k": "集",
    "hv": "TẬP",
    "mean": "Tập hợp, sưu tầm",
    "s": 12,
    "rad": "Chuy (隹)",
    "kun": "あつ・める、あつ・まる",
    "on": "しゅう",
    "tip": "Bộ Chuy (隹 - con chim, 8 nét) ở trên → chữ Mộc (木 - cái cây) ở dưới.",
    "mem": "Đàn chim (隹) bay về đậu kín trên một cành cây (木) — tập hợp.",
    "art": "tree",
    "ex": [
      {
        "w": "集める",
        "r": "あつめる",
        "m": "sưu tầm, gom lại"
      },
      {
        "w": "集まる",
        "r": "あつまる",
        "m": "tập trung lại"
      },
      {
        "w": "集中",
        "r": "しゅうちゅう",
        "m": "tập trung"
      },
      {
        "w": "集合",
        "r": "しゅうごう",
        "m": "tập hợp"
      }
    ],
    "id": 167
  },
  {
    "g": 17,
    "k": "作",
    "hv": "TÁC",
    "mean": "Làm, chế tạo, nấu",
    "s": 7,
    "rad": "Nhân (亻)",
    "kun": "つく・る",
    "on": "さく、さ",
    "tip": "Bộ Nhân đứng (亻) bên trái → chữ Tạ (乍 - 5 nét) bên phải.",
    "mem": "Người thợ (亻) cắt gọt gỗ (乍) chế tạo sản phẩm.",
    "art": "tool",
    "ex": [
      {
        "w": "作る",
        "r": "つくる",
        "m": "làm, tạo, nấu"
      },
      {
        "w": "作家",
        "r": "さっか",
        "m": "tác giả"
      },
      {
        "w": "作品",
        "r": "さくひん",
        "m": "tác phẩm"
      },
      {
        "w": "操作",
        "r": "そうさ",
        "m": "thao tác"
      }
    ],
    "id": 168
  },
  {
    "g": 17,
    "k": "使",
    "hv": "SỬ",
    "mean": "Sử dụng, dùng",
    "s": 8,
    "rad": "Nhân (亻)",
    "kun": "つか・う",
    "on": "し",
    "tip": "Bộ Nhân đứng (亻) bên trái → chữ Lại (吏) bên phải.",
    "mem": "Người (亻) cầm công cụ thực thi nhiệm vụ — sử dụng.",
    "art": "tool",
    "ex": [
      {
        "w": "使う",
        "r": "つかう",
        "m": "sử dụng, dùng"
      },
      {
        "w": "使用",
        "r": "しよう",
        "m": "việc sử dụng"
      },
      {
        "w": "天使",
        "r": "てんし",
        "m": "thiên sứ"
      }
    ],
    "id": 169
  },
  {
    "g": 17,
    "k": "思",
    "hv": "TƯ",
    "mean": "Suy nghĩ, nhớ",
    "s": 9,
    "rad": "Tâm (心)",
    "kun": "おも・う",
    "on": "し",
    "tip": "Chữ Điền (田 - bộ não) ở trên → chữ Tâm (心 - trái tim) ở dưới.",
    "mem": "Dùng cả bộ não (田) và trái tim (心) để suy nghĩ, nhớ nhung.",
    "art": "think",
    "ex": [
      {
        "w": "思う",
        "r": "おもう",
        "m": "nghĩ, cho rằng"
      },
      {
        "w": "思い出",
        "r": "おもいで",
        "m": "kỷ niệm"
      },
      {
        "w": "思い出す",
        "r": "おもいだす",
        "m": "nhớ lại"
      },
      {
        "w": "意思",
        "r": "いし",
        "m": "ý định"
      }
    ],
    "id": 170
  },
  {
    "g": 17,
    "k": "持",
    "hv": "TRÌ",
    "mean": "Cầm, mang, giữ",
    "s": 9,
    "rad": "Thủ (扌)",
    "kun": "も・つ",
    "on": "じ",
    "tip": "Bộ Tài gảy (扌 - bàn tay) bên trái → chữ Tự (寺 - chùa) bên phải.",
    "mem": "Dùng bàn tay (扌) nâng niu cầm giữ lễ vật mang lên chùa (寺).",
    "art": "hand",
    "ex": [
      {
        "w": "持つ",
        "r": "もつ",
        "m": "cầm, mang, có"
      },
      {
        "w": "金持ち",
        "r": "かねもち",
        "m": "người giàu"
      },
      {
        "w": "気持ち",
        "r": "きもち",
        "m": "cảm giác, tâm trạng"
      },
      {
        "w": "維持",
        "r": "いじ",
        "m": "duy trì"
      }
    ],
    "id": 171
  },
  {
    "g": 17,
    "k": "当",
    "hv": "ĐƯƠNG",
    "mean": "Trúng, đương nhiên, thích hợp",
    "s": 6,
    "rad": "Tiểu (小)",
    "kun": "あ・たる、あ・てる",
    "on": "とう",
    "tip": "3 nét đầu Tiểu biến thể (⺌) trên → bộ Kệ (ヨ) ở dưới.",
    "mem": "Bàn tay (ヨ) chạm trúng mục tiêu tỏa tia sáng (⺌) — trúng đích.",
    "art": "check",
    "ex": [
      {
        "w": "当たる",
        "r": "あたる",
        "m": "trúng, chạm vào"
      },
      {
        "w": "当然",
        "r": "とうぜん",
        "m": "đương nhiên"
      },
      {
        "w": "当たり",
        "r": "あたり",
        "m": "trúng thưởng, chính xác"
      }
    ],
    "id": 172
  },
  {
    "g": 17,
    "k": "知",
    "hv": "TRI",
    "mean": "Biết, tri thức",
    "s": 8,
    "rad": "Thỉ (矢)",
    "kun": "し・る",
    "on": "ち",
    "tip": "Chữ Thỉ (矢 - mũi tên) bên trái → chữ Khẩu (口 - miệng) bên phải.",
    "mem": "Mở miệng (口) nói ra câu trả lời nhanh như mũi tên (矢) — hiểu biết.",
    "art": "think",
    "ex": [
      {
        "w": "知る",
        "r": "しる",
        "m": "biết"
      },
      {
        "w": "知らせ",
        "r": "しらせ",
        "m": "thông báo"
      },
      {
        "w": "知識",
        "r": "ちしき",
        "m": "kiến thức"
      }
    ],
    "id": 173
  },
  {
    "g": 17,
    "k": "働",
    "hv": "ĐỘNG",
    "mean": "Làm việc, lao động",
    "s": 13,
    "rad": "Nhân (亻)",
    "kun": "はたら・く",
    "on": "どう",
    "tip": "Bộ Nhân đứng (亻) bên trái → chữ Động (動) bên phải.",
    "mem": "Con người (亻) vận động (動) tạo ra của cải — làm việc, lao động.",
    "art": "strong",
    "ex": [
      {
        "w": "働く",
        "r": "はたらく",
        "m": "làm việc"
      },
      {
        "w": "労働",
        "r": "ろうどう",
        "m": "lao động"
      }
    ],
    "id": 174
  },
  {
    "g": 17,
    "k": "始",
    "hv": "THỦY",
    "mean": "Bắt đầu",
    "s": 8,
    "rad": "Nữ (女)",
    "kun": "はじ・める、はじ・まる",
    "on": "し",
    "tip": "Bộ Nữ (女 - người phụ nữ) bên trái → chữ Đài (台 - sinh linh) bên phải.",
    "mem": "Người mẹ (女) mang thai sinh ra sự sống — điểm khởi đầu.",
    "art": "front",
    "ex": [
      {
        "w": "始める",
        "r": "はじめる",
        "m": "bắt đầu (tha)"
      },
      {
        "w": "始まる",
        "r": "はじまる",
        "m": "bắt đầu (tự)"
      },
      {
        "w": "開始",
        "r": "かいし",
        "m": "khởi đầu"
      }
    ],
    "id": 175
  },
  {
    "g": 17,
    "k": "終",
    "hv": "CHUNG",
    "mean": "Kết thúc, cuối cùng",
    "s": 11,
    "rad": "Mịch (糸)",
    "kun": "お・わる、お・える、つい・に",
    "on": "しゅう",
    "tip": "Bộ Mịch (糸 - sợi chỉ) bên trái → chữ Đông (冬 - mùa cuối năm) bên phải.",
    "mem": "Thắt nút sợi chỉ (糸) khi mùa đông (冬) khép lại — kết thúc.",
    "art": "stop",
    "ex": [
      {
        "w": "終わる",
        "r": "おわる",
        "m": "kết thúc"
      },
      {
        "w": "最終",
        "r": "さいしゅう",
        "m": "cuối cùng"
      },
      {
        "w": "終了",
        "r": "しゅうりょう",
        "m": "hoàn thành"
      },
      {
        "w": "終日",
        "r": "しゅうじつ",
        "m": "cả ngày"
      }
    ],
    "id": 176
  },
  {
    "g": 17,
    "k": "乗",
    "hv": "THỪA",
    "mean": "Lên xe, cưỡi",
    "s": 9,
    "rad": "Phiệt (丿)",
    "kun": "の・る、の・せる",
    "on": "じょう",
    "tip": "Phẩy đỉnh → ngang → phần 北 giữa → nét sổ dài xuyên suốt → phẩy, mác.",
    "mem": "Người trèo lên ngồi vững trên tán cây/xe — lên xe.",
    "art": "train",
    "ex": [
      {
        "w": "乗る",
        "r": "のる",
        "m": "lên xe/tàu"
      },
      {
        "w": "乗り場",
        "r": "のりば",
        "m": "bến xe, chỗ lên tàu"
      },
      {
        "w": "乗車",
        "r": "じょうしゃ",
        "m": "lên xe"
      },
      {
        "w": "乗客",
        "r": "じょうきゃく",
        "m": "hành khách"
      }
    ],
    "id": 177
  },
  {
    "g": 17,
    "k": "降",
    "hv": "GIÁNG",
    "mean": "Xuống xe, rơi xuống (mưa/tuyết)",
    "s": 10,
    "rad": "Phụ (阝)",
    "kun": "お・りる、ふ・る",
    "on": "こう",
    "tip": "Bộ Phụ (阝 - bậc thang) bên trái → bộ Trĩ (夂) + phần dưới bên phải.",
    "mem": "Bước chân đi dần xuống các bậc thang (阝) — xuống xe, mưa rơi.",
    "art": "down",
    "ex": [
      {
        "w": "降る",
        "r": "ふる",
        "m": "rơi (mưa, tuyết)"
      },
      {
        "w": "降りる",
        "r": "おりる",
        "m": "xuống xe"
      },
      {
        "w": "以降",
        "r": "いこう",
        "m": "từ đó trở đi"
      },
      {
        "w": "降水",
        "r": "こうすい",
        "m": "lượng mưa"
      }
    ],
    "id": 178
  },
  {
    "g": 17,
    "k": "開",
    "hv": "KHAI",
    "mean": "Mở, khai trương",
    "s": 12,
    "rad": "Môn (門)",
    "kun": "あ・ける、あ・く、ひら・く",
    "on": "かい",
    "tip": "Cổng Môn (門) bên ngoài trước → chữ Khai (开 - hai tay mở chốt) bên trong.",
    "mem": "Hai tay tháo then mở rộng hai cánh cổng (門).",
    "art": "door_open",
    "ex": [
      {
        "w": "開ける",
        "r": "あける",
        "m": "mở (tha)"
      },
      {
        "w": "開く",
        "r": "あく / ひらく",
        "m": "mở (tự) / mở quán"
      },
      {
        "w": "開店",
        "r": "かいてん",
        "m": "mở cửa hàng"
      },
      {
        "w": "開発",
        "r": "かいはつ",
        "m": "phát triển"
      }
    ],
    "id": 179
  },
  {
    "g": 17,
    "k": "閉",
    "hv": "BẾ",
    "mean": "Đóng lại, khép lại",
    "s": 11,
    "rad": "Môn (門)",
    "kun": "し・める、し・まる、と・じる",
    "on": "へい",
    "tip": "Cổng Môn (門) bên ngoài trước → chữ Tài (才 - chốt cửa) bên trong.",
    "mem": "Gài thanh chốt (才) khóa chặt hai cánh cổng (門) — đóng lại.",
    "art": "door_close",
    "ex": [
      {
        "w": "閉める",
        "r": "しめる",
        "m": "đóng cửa (tha)"
      },
      {
        "w": "閉まる",
        "r": "しまる",
        "m": "cửa đóng (tự)"
      },
      {
        "w": "閉じる",
        "r": "とじる",
        "m": "gấp sách, nhắm mắt"
      },
      {
        "w": "閉店",
        "r": "へいてん",
        "m": "đóng cửa quán"
      }
    ],
    "id": 180
  },
  {
    "g": 17,
    "k": "発",
    "hv": "PHÁT",
    "mean": "Xuất phát, phát âm, phát ra",
    "s": 9,
    "rad": "Bát (癶)",
    "kun": "た・つ",
    "on": "はつ、ほつ",
    "tip": "Bộ Bát (癶 - hai bàn chân dang ra) ở trên → 2 ngang + phẩy, cong móc ở dưới.",
    "mem": "Đôi chân (癶) đạp mạnh bật đà phóng đi — xuất phát, phát ra.",
    "art": "fast",
    "ex": [
      {
        "w": "出発",
        "r": "しゅっぱつ",
        "m": "xuất phát"
      },
      {
        "w": "発音",
        "r": "はつおん",
        "m": "phát âm"
      },
      {
        "w": "発つ",
        "r": "たつ",
        "m": "khởi hành"
      }
    ],
    "id": 181
  },
  {
    "g": 17,
    "k": "着",
    "hv": "TRƯỚC",
    "mean": "Đến nơi, mặc (quần áo)",
    "s": 12,
    "rad": "Dương (羊)",
    "kun": "つ・く、き・る",
    "on": "ちゃく",
    "tip": "Đầu Dương (羊) kéo phẩy dài xuống trái → chữ Mục (目) ở dưới.",
    "mem": "Khoác tấm áo lông cừu (羊) ấm áp lên người; cập bến đến nơi.",
    "art": "cloth",
    "ex": [
      {
        "w": "着く",
        "r": "つく",
        "m": "đến nơi"
      },
      {
        "w": "着る",
        "r": "きる",
        "m": "mặc (áo)"
      },
      {
        "w": "到着",
        "r": "とうちゃく",
        "m": "cập bến, đến nơi"
      }
    ],
    "id": 182
  },
  {
    "g": 17,
    "k": "走",
    "hv": "TẨU",
    "mean": "Chạy",
    "s": 7,
    "rad": "Tẩu (走)",
    "kun": "はし・る",
    "on": "そう",
    "tip": "Chữ Thổ (土) ở trên → sổ + ngang ngắn + phẩy + mác dài ở dưới.",
    "mem": "Người vung tay sải bước chân thật dài chạy trên mặt đất (土).",
    "art": "fast",
    "ex": [
      {
        "w": "走る",
        "r": "はしる",
        "m": "chạy"
      },
      {
        "w": "競走",
        "r": "きょうそう",
        "m": "chạy đua"
      },
      {
        "w": "逃走",
        "r": "とうそう",
        "m": "chạy trốn"
      }
    ],
    "id": 183
  },
  {
    "g": 17,
    "k": "歩",
    "hv": "BỘ",
    "mean": "Đi bộ, bước chân",
    "s": 8,
    "rad": "Chỉ (止)",
    "kun": "ある・く、あゆ・む",
    "on": "ほ",
    "tip": "Chữ Chỉ (止 - bàn chân) ở trên → chữ Thiểu (少 - bước ngắn) ở dưới.",
    "mem": "Hai bàn chân (止・少) bước nối tiếp nhau từng bước nhỏ — đi bộ.",
    "art": "foot",
    "ex": [
      {
        "w": "歩く",
        "r": "あるく",
        "m": "đi bộ"
      },
      {
        "w": "散歩",
        "r": "さんぽ",
        "m": "đi dạo"
      },
      {
        "w": "歩道",
        "r": "ほどう",
        "m": "vỉa hè, đường đi bộ"
      },
      {
        "w": "一歩",
        "r": "いっぽ",
        "m": "một bước chân"
      }
    ],
    "id": 184
  },
  {
    "g": 18,
    "k": "近",
    "hv": "CẬN",
    "mean": "Gần, gần đây",
    "s": 7,
    "rad": "Sước (辶)",
    "kun": "ちか・い",
    "on": "きん",
    "tip": "Chữ Cân (斤 - cái rìu) bên trong trước → bộ Sước (辶 - con đường) sau.",
    "mem": "Quãng đường (辶) ngắn chỉ bằng một tầm với rìu (斤) — rất gần.",
    "art": "pin",
    "ex": [
      {
        "w": "近い",
        "r": "ちかい",
        "m": "gần"
      },
      {
        "w": "最近",
        "r": "さいきん",
        "m": "gần đây"
      },
      {
        "w": "近所",
        "r": "きんじょ",
        "m": "hàng xóm"
      }
    ],
    "id": 185
  },
  {
    "g": 18,
    "k": "遠",
    "hv": "VIỄN",
    "mean": "Xa, xa xôi",
    "s": 13,
    "rad": "Sước (辶)",
    "kun": "とお・い",
    "on": "えん、おん",
    "tip": "Phần 袁 (土 + 口 + phần dưới 衣) trước → bộ Sước (辶) bọc ngoài sau.",
    "mem": "Khoác áo dài (袁) đi trên con đường (辶) tít tắp — rất xa.",
    "art": "road",
    "ex": [
      {
        "w": "遠い",
        "r": "とおい",
        "m": "xa"
      },
      {
        "w": "遠足",
        "r": "えんそく",
        "m": "chuyến dã ngoại"
      },
      {
        "w": "永遠",
        "r": "えいえん",
        "m": "vĩnh viễn"
      },
      {
        "w": "遠回り",
        "r": "とおまわり",
        "m": "đi đường vòng"
      }
    ],
    "id": 186
  },
  {
    "g": 18,
    "k": "重",
    "hv": "TRỌNG",
    "mean": "Nặng, chồng chất, quan trọng",
    "s": 9,
    "rad": "Lý (里)",
    "kun": "おも・い、かさ・ねる",
    "on": "じゅう、ちょう",
    "tip": "Phẩy + ngang trên → chữ Nhật (日) → sổ dài xuyên qua → 2 nét ngang đáy.",
    "mem": "Bao tải lớn chất chồng nặng trĩu lên vai người gánh.",
    "art": "heavy",
    "ex": [
      {
        "w": "重い",
        "r": "おもい",
        "m": "nặng"
      },
      {
        "w": "体重",
        "r": "たいじゅう",
        "m": "cân nặng"
      },
      {
        "w": "尊重",
        "r": "そんちょう",
        "m": "tôn trọng"
      },
      {
        "w": "重ねる",
        "r": "かさねる",
        "m": "xếp chồng lên"
      }
    ],
    "id": 187
  },
  {
    "g": 18,
    "k": "軽",
    "hv": "KHINH",
    "mean": "Nhẹ, nhẹ nhàng",
    "s": 12,
    "rad": "Xa (車)",
    "kun": "かる・い",
    "on": "けい",
    "tip": "Bộ Xa (車 - xe) bên trái → phần 圣 (又 trên 土) bên phải.",
    "mem": "Chiếc xe (車) nhỏ gọn lướt đi nhẹ nhàng trên đường.",
    "art": "wing",
    "ex": [
      {
        "w": "軽い",
        "r": "かるい",
        "m": "nhẹ"
      },
      {
        "w": "軽食",
        "r": "けいしょく",
        "m": "bữa ăn nhẹ"
      },
      {
        "w": "軽油",
        "r": "けいゆ",
        "m": "dầu diesel"
      }
    ],
    "id": 188
  },
  {
    "g": 18,
    "k": "早",
    "hv": "TẢO",
    "mean": "Sớm, nhanh",
    "s": 6,
    "rad": "Nhật (日)",
    "kun": "はや・い",
    "on": "そう、さっ",
    "tip": "Chữ Nhật (日 - mặt trời) ở trên → chữ Thập (十) ở dưới.",
    "mem": "Mặt trời (日) vừa nhô lên khỏi ngọn cây (十) — buổi sáng sớm.",
    "art": "sun",
    "ex": [
      {
        "w": "早い",
        "r": "はやい",
        "m": "sớm, nhanh"
      },
      {
        "w": "早朝",
        "r": "そうちょう",
        "m": "sáng sớm"
      },
      {
        "w": "早退",
        "r": "そうたい",
        "m": "về sớm"
      },
      {
        "w": "早速",
        "r": "さっそく",
        "m": "ngay lập tức"
      }
    ],
    "id": 189
  },
  {
    "g": 18,
    "k": "速",
    "hv": "TỐC",
    "mean": "Nhanh, tốc độ",
    "s": 10,
    "rad": "Sước (辶)",
    "kun": "はや・い、すみ・やか",
    "on": "そく",
    "tip": "Chữ Thúc (束 - bó chặt) bên trong trước → bộ Sước (辶) bọc ngoài sau.",
    "mem": "Buộc gọn hành trang (束) để chạy thật nhanh trên đường (辶).",
    "art": "fast",
    "ex": [
      {
        "w": "速い",
        "r": "はやい",
        "m": "nhanh (tốc độ)"
      },
      {
        "w": "高速",
        "r": "こうそく",
        "m": "tốc độ cao, cao tốc"
      },
      {
        "w": "速達",
        "r": "そくたつ",
        "m": "chuyển phát nhanh"
      }
    ],
    "id": 190
  },
  {
    "g": 18,
    "k": "遅",
    "hv": "TRÌ",
    "mean": "Chậm, muộn, trễ",
    "s": 12,
    "rad": "Sước (辶)",
    "kun": "おそ・い、おく・れる",
    "on": "ち",
    "tip": "Bộ Thi (尸) + chữ Dương (羊) bên trong trước → bộ Sước (辶) sau.",
    "mem": "Chú cừu (羊) thong thả bước trên đường (辶) nên bị chậm trễ.",
    "art": "time",
    "ex": [
      {
        "w": "遅い",
        "r": "おそい",
        "m": "chậm, muộn"
      },
      {
        "w": "遅れる",
        "r": "おくれる",
        "m": "bị trễ"
      },
      {
        "w": "遅刻",
        "r": "ちこく",
        "m": "đi muộn"
      },
      {
        "w": "遅延",
        "r": "ちえん",
        "m": "trì hoãn"
      }
    ],
    "id": 191
  },
  {
    "g": 18,
    "k": "広",
    "hv": "QUẢNG",
    "mean": "Rộng lớn",
    "s": 5,
    "rad": "Nghiễm (广)",
    "kun": "ひろ・い",
    "on": "こう",
    "tip": "Mái nhà rộng 广 ngoài → bộ Tư (ム) bên trong.",
    "mem": "Gian nhà mái cao (广) thoáng đãng rộng rãi.",
    "art": "big",
    "ex": [
      {
        "w": "広い",
        "r": "ひろい",
        "m": "rộng"
      },
      {
        "w": "広場",
        "r": "ひろば",
        "m": "quảng trường"
      },
      {
        "w": "広告",
        "r": "こうこく",
        "m": "quảng cáo"
      },
      {
        "w": "広げる",
        "r": "ひろげる",
        "m": "mở rộng"
      }
    ],
    "id": 192
  },
  {
    "g": 18,
    "k": "細",
    "hv": "TẾ",
    "mean": "Mảnh, nhỏ, chi tiết",
    "s": 11,
    "rad": "Mịch (糸)",
    "kun": "ほそ・い、こま・かい",
    "on": "さい",
    "tip": "Bộ Mịch (糸 - sợi chỉ) bên trái → chữ Điền (田) bên phải.",
    "mem": "Sợi chỉ (糸) mảnh mai chia nhỏ từng ô (田) — chi tiết, mảnh.",
    "art": "thread",
    "ex": [
      {
        "w": "細い",
        "r": "ほそい",
        "m": "thon, mảnh"
      },
      {
        "w": "細かい",
        "r": "こまかい",
        "m": "nhỏ nhặt, tiền lẻ"
      },
      {
        "w": "詳細",
        "r": "しょうさい",
        "m": "chi tiết"
      },
      {
        "w": "細心",
        "r": "さいしん",
        "m": "tỉ mỉ, cẩn trọng"
      }
    ],
    "id": 193
  },
  {
    "g": 18,
    "k": "太",
    "hv": "THÁI",
    "mean": "Béo, dày, to lớn",
    "s": 4,
    "rad": "Đại (大)",
    "kun": "ふと・い、ふと・る",
    "on": "たい、た",
    "tip": "Viết chữ Đại (大 - to lớn) trước → thêm 1 dấu chấm ở giữa dưới.",
    "mem": "Đã to lớn (大) lại thêm một phần nữa (丶) — dày, béo.",
    "art": "big",
    "ex": [
      {
        "w": "太い",
        "r": "ふとい",
        "m": "dày, to tròn"
      },
      {
        "w": "太る",
        "r": "ふとる",
        "m": "tăng cân, béo lên"
      },
      {
        "w": "太陽",
        "r": "たいよう",
        "m": "mặt trời"
      },
      {
        "w": "丸太",
        "r": "まるた",
        "m": "khúc gỗ tròn"
      }
    ],
    "id": 194
  },
  {
    "g": 18,
    "k": "暑",
    "hv": "THỬ",
    "mean": "Nóng (thời tiết)",
    "s": 12,
    "rad": "Nhật (日)",
    "kun": "あつ・い",
    "on": "しょ",
    "tip": "Chữ Nhật (日 - mặt trời) ở trên → chữ Giả (者) ở dưới.",
    "mem": "Mặt trời (日) nắng gắt chiếu thẳng xuống đầu người (者) — nóng bức.",
    "art": "fire",
    "ex": [
      {
        "w": "暑い",
        "r": "あつい",
        "m": "nóng (thời tiết)"
      },
      {
        "w": "蒸し暑い",
        "r": "むしあつい",
        "m": "oi bức"
      },
      {
        "w": "猛暑",
        "r": "もうしょ",
        "m": "nắng nóng gay gắt"
      }
    ],
    "id": 195
  },
  {
    "g": 18,
    "k": "寒",
    "hv": "HÀN",
    "mean": "Lạnh (thời tiết)",
    "s": 12,
    "rad": "Miên (宀)",
    "kun": "さむ・い",
    "on": "かん",
    "tip": "Mái nhà Miên (宀) trên → lớp rơm rạ + 2 chấm băng (冫) ở dưới.",
    "mem": "Trong nhà (宀) phải lót rơm chắn băng giá (冫) — trời rét lạnh.",
    "art": "snow",
    "ex": [
      {
        "w": "寒い",
        "r": "さむい",
        "m": "lạnh (thời tiết)"
      },
      {
        "w": "寒風",
        "r": "かんぷう",
        "m": "gió lạnh"
      },
      {
        "w": "極寒",
        "r": "ごっかん",
        "m": "cực lạnh"
      }
    ],
    "id": 196
  },
  {
    "g": 18,
    "k": "低",
    "hv": "ĐÊ",
    "mean": "Thấp, giảm xuống",
    "s": 7,
    "rad": "Nhân (亻)",
    "kun": "ひく・い",
    "on": "てい",
    "tip": "Bộ Nhân đứng (亻) bên trái → chữ Thị (氏) + gạch ngang đáy bên phải.",
    "mem": "Người (亻) cúi thấp xuống sát vạch đất (一) — thấp.",
    "art": "down",
    "ex": [
      {
        "w": "低い",
        "r": "ひくい",
        "m": "thấp"
      },
      {
        "w": "最低",
        "r": "さいてい",
        "m": "thấp nhất, tối thiểu"
      },
      {
        "w": "低下",
        "r": "ていか",
        "m": "sụt giảm"
      }
    ],
    "id": 197
  },
  {
    "g": 18,
    "k": "短",
    "hv": "ĐOẢN",
    "mean": "Ngắn",
    "s": 12,
    "rad": "Thỉ (矢)",
    "kun": "みじか・い",
    "on": "たん",
    "tip": "Chữ Thỉ (矢 - mũi tên) bên trái → chữ Đậu (豆 - hạt đậu) bên phải.",
    "mem": "Mũi tên (矢) bị đo ngắn lại chỉ bằng hạt đậu (豆) — ngắn ngủi.",
    "art": "small",
    "ex": [
      {
        "w": "短い",
        "r": "みじかい",
        "m": "ngắn"
      },
      {
        "w": "短期",
        "r": "たんき",
        "m": "ngắn hạn"
      },
      {
        "w": "短所",
        "r": "たんしょ",
        "m": "khuyết điểm, sở đoản"
      },
      {
        "w": "短気",
        "r": "たんき",
        "m": "nóng tính"
      }
    ],
    "id": 198
  },
  {
    "g": 18,
    "k": "弱",
    "hv": "NHƯỢC",
    "mean": "Yếu, suy yếu",
    "s": 10,
    "rad": "Cung (弓)",
    "kun": "よわ・い",
    "on": "じゃく",
    "tip": "Viết 2 chữ Cung (弓) kèm 2 nét băng (冫) song song nhau.",
    "mem": "Hai cánh cung (弓・弓) mềm uốn cong không đủ sức căng — yếu ớt.",
    "art": "small",
    "ex": [
      {
        "w": "弱い",
        "r": "よわい",
        "m": "yếu"
      },
      {
        "w": "弱点",
        "r": "じゃくてん",
        "m": "điểm yếu"
      },
      {
        "w": "弱者",
        "r": "じゃくしゃ",
        "m": "kẻ yếu"
      }
    ],
    "id": 199
  },
  {
    "g": 18,
    "k": "若",
    "hv": "NHƯỢC",
    "mean": "Trẻ tuổi, giả sử",
    "s": 8,
    "rad": "Thảo (艹)",
    "kun": "わか・い、も・し",
    "on": "じゃく、にゃく",
    "tip": "Bộ Thảo đầu (艹 - cỏ non) ở trên → chữ Hữu (右) ở dưới.",
    "mem": "Bàn tay (右) hái ngọn cỏ non xanh mơn mởn (艹) — tuổi trẻ.",
    "art": "flower",
    "ex": [
      {
        "w": "若い",
        "r": "わかい",
        "m": "trẻ tuổi"
      },
      {
        "w": "若年",
        "r": "じゃくねん",
        "m": "tuổi trẻ"
      },
      {
        "w": "老若",
        "r": "ろうにゃく",
        "m": "già trẻ"
      }
    ],
    "id": 200
  },
  {
    "g": 18,
    "k": "静",
    "hv": "TĨNH",
    "mean": "Yên tĩnh, bình tĩnh",
    "s": 14,
    "rad": "Thanh (青)",
    "kun": "しず・か",
    "on": "せい、じょう",
    "tip": "Chữ Thanh (青 - xanh trong) bên trái → chữ Tranh (争) bên phải.",
    "mem": "Dừng mọi tranh cãi (争) trở về khoảng trời xanh (青) — yên tĩnh.",
    "art": "color_blue",
    "ex": [
      {
        "w": "静か",
        "r": "しずか",
        "m": "yên tĩnh"
      },
      {
        "w": "冷静",
        "r": "れいせい",
        "m": "bình tĩnh"
      },
      {
        "w": "安静",
        "r": "あんせい",
        "m": "an dưỡng"
      }
    ],
    "id": 201
  },
  {
    "g": 18,
    "k": "有",
    "hv": "HỮU",
    "mean": "Có, tồn tại, nổi tiếng",
    "s": 6,
    "rad": "Nguyệt (月)",
    "kun": "あ・る",
    "on": "ゆう、う",
    "tip": "Phẩy + ngang (bàn tay) trên → chữ Nguyệt (月 - miếng thịt) ở dưới.",
    "mem": "Bàn tay cầm chắc phần thịt quý (月) — sở hữu, có.",
    "art": "gem",
    "ex": [
      {
        "w": "有る",
        "r": "ある",
        "m": "có (đồ vật)"
      },
      {
        "w": "有名",
        "r": "ゆうめい",
        "m": "nổi tiếng"
      },
      {
        "w": "有能",
        "r": "ゆうのう",
        "m": "có năng lực"
      },
      {
        "w": "有無",
        "r": "うむ",
        "m": "có hay không"
      }
    ],
    "id": 202
  },
  {
    "g": 18,
    "k": "心",
    "hv": "TÂM",
    "mean": "Trái tim, tâm trí",
    "s": 4,
    "rad": "Tâm (心)",
    "kun": "こころ",
    "on": "しん",
    "tip": "Chấm trái → nét cong móc đáy → chấm giữa → chấm phải.",
    "mem": "Hình trái tim đang đập ở lồng ngực với 3 nhịp rung cảm.",
    "art": "heart",
    "ex": [
      {
        "w": "心",
        "r": "こころ",
        "m": "trái tim, tấm lòng"
      },
      {
        "w": "安心",
        "r": "あんしん",
        "m": "an tâm"
      },
      {
        "w": "関心",
        "r": "かんしん",
        "m": "sự quan tâm"
      },
      {
        "w": "中心",
        "r": "ちゅうしん",
        "m": "trung tâm"
      }
    ],
    "id": 203
  },
  {
    "g": 18,
    "k": "同",
    "hv": "ĐỒNG",
    "mean": "Giống nhau, cùng nhau",
    "s": 6,
    "rad": "Khẩu (口)",
    "kun": "おな・じ",
    "on": "どう",
    "tip": "Khung Quynh (冂) ngoài → nét ngang 一 + chữ Khẩu (口) bên trong.",
    "mem": "Cùng chung một mái nhà (冂) và một tiếng nói (一・口) — giống nhau.",
    "art": "friend",
    "ex": [
      {
        "w": "同じ",
        "r": "おなじ",
        "m": "giống nhau"
      },
      {
        "w": "同時",
        "r": "どうじ",
        "m": "đồng thời"
      },
      {
        "w": "同様",
        "r": "どうよう",
        "m": "tương tự"
      }
    ],
    "id": 204
  },
  {
    "g": 18,
    "k": "便",
    "hv": "TIỆN",
    "mean": "Thuận tiện, tin tức, chuyến",
    "s": 9,
    "rad": "Nhân (亻)",
    "kun": "たよ・り",
    "on": "べん、びん",
    "tip": "Bộ Nhân đứng (亻) bên trái → chữ Canh (更 - đổi mới) bên phải.",
    "mem": "Con người (亻) cải tiến mọi thứ (更) cho cuộc sống thêm thuận tiện.",
    "art": "check",
    "ex": [
      {
        "w": "便利",
        "r": "べんり",
        "m": "tiện lợi"
      },
      {
        "w": "便り",
        "r": "たより",
        "m": "tin tức, thư từ"
      },
      {
        "w": "船便",
        "r": "ふなびん",
        "m": "gửi đường biển"
      }
    ],
    "id": 205
  },
  {
    "g": 18,
    "k": "利",
    "hv": "LỢI",
    "mean": "Lợi ích, sắc bén, có ích",
    "s": 7,
    "rad": "Đao (刂)",
    "kun": "き・く",
    "on": "り",
    "tip": "Bộ Hòa (禾 - lúa) bên trái → bộ Đao đứng (刂 - liềm sắc) bên phải.",
    "mem": "Dùng liềm sắc (刂) gặt lúa chín (禾) thu hoạch lợi ích.",
    "art": "gold",
    "ex": [
      {
        "w": "便利",
        "r": "べんり",
        "m": "tiện lợi"
      },
      {
        "w": "利用",
        "r": "りよう",
        "m": "sử dụng, tận dụng"
      },
      {
        "w": "利益",
        "r": "りえき",
        "m": "lợi nhuận"
      },
      {
        "w": "利点",
        "r": "りてん",
        "m": "ưu điểm, lợi thế"
      }
    ],
    "id": 206
  },
  {
    "g": 18,
    "k": "親",
    "hv": "THÂN",
    "mean": "Bố mẹ, thân thiết",
    "s": 16,
    "rad": "Kiến (見)",
    "kun": "おや、した・しい",
    "on": "しん",
    "tip": "Trái: Lập (立) trên Mộc (木). Phải: Kiến (見 - nhìn).",
    "mem": "Đứng (立) trên cây (木) ngóng nhìn (見) con về — tấm lòng cha mẹ.",
    "art": "heart",
    "ex": [
      {
        "w": "親",
        "r": "おや",
        "m": "bố mẹ"
      },
      {
        "w": "親切",
        "r": "しんせつ",
        "m": "thân thiện, tốt bụng"
      },
      {
        "w": "親しい",
        "r": "したしい",
        "m": "thân thiết"
      },
      {
        "w": "親戚",
        "r": "しんせき",
        "m": "họ hàng"
      }
    ],
    "id": 207
  },
  {
    "g": 18,
    "k": "切",
    "hv": "THIẾT",
    "mean": "Cắt, quan trọng, hết",
    "s": 4,
    "rad": "Đao (刀)",
    "kun": "き・る",
    "on": "せつ、さい",
    "tip": "Chữ Thất (七) bên trái → chữ Đao (刀 - con dao) bên phải.",
    "mem": "Dùng con dao (刀) cắt gọn thành bảy (七) phần.",
    "art": "tool",
    "ex": [
      {
        "w": "切る",
        "r": "きる",
        "m": "cắt"
      },
      {
        "w": "大切",
        "r": "たいせつ",
        "m": "quan trọng"
      },
      {
        "w": "親切",
        "r": "しんせつ",
        "m": "tốt bụng"
      },
      {
        "w": "締め切り",
        "r": "しめきり",
        "m": "hạn chót"
      }
    ],
    "id": 208
  },
  {
    "g": 18,
    "k": "不",
    "hv": "BẤT",
    "mean": "Không, bất",
    "s": 4,
    "rad": "Nhất (一)",
    "kun": "—",
    "on": "ふ、ぶ",
    "tip": "Ngang trên → phẩy trái → sổ thẳng giữa → chấm dài phải.",
    "mem": "Bông hoa bị chặn lại không nở lên được — phủ định, không.",
    "art": "stop",
    "ex": [
      {
        "w": "不運",
        "r": "ふうん",
        "m": "không may mắn"
      },
      {
        "w": "不便",
        "r": "ふべん",
        "m": "bất tiện"
      },
      {
        "w": "不作法",
        "r": "ぶさほう",
        "m": "bất lịch sự"
      }
    ],
    "id": 209
  }
];

export const KANJI_N4_SLIDE_REVIEWS: Record<number, string[]> = {
  "1": [
    "朝ご飯を食べる時間がなくなってしまった。",
    "ちょっと休みましょう。昼休みだ。",
    "毎晩、寝る前に、宿題をしています。",
    "明日、夜勤？",
    "そのままにして、後で私がやる。",
    "午前中に完了出来る？",
    "今週の土曜日、休む。",
    "君の過去には僕がいなかった。君の未来には僕がいる。"
  ],
  "2": [
    "あなたのご家族はお元気ですか。",
    "兄と一緒に映画を見に行きました。",
    "一緒に水族館へ行かない？",
    "弟子は師匠の教えを守ります。",
    "私の姉は先生です。",
    "あなたの妹はとてもかわいいですね。",
    "私の妻は犬が大好きです。",
    "彼は主に野菜を食べます。",
    "彼女の心の奥には秘密があります。",
    "王子はその日、王になった。",
    "息子は絵の才能があるようだ。"
  ],
  "3": [
    "自分のことが話題になるたびに、彼女は顔を赤らめる。",
    "罪を告白する。",
    "空が黒ずんで雨が降りそうだ。",
    "色々な問題が起こっています。",
    "銀行は9時に開く。",
    "緑茶アイスを飲みたいね。",
    "紙を丸める。",
    "スープを茶碗に入れるには、お玉がいるね。"
  ],
  "4": [
    "夏休みに何をしたいですか。",
    "日本の春夏秋冬は美しいと言われている。",
    "台風が近づいているので、早く帰ってください。",
    "この小説の舞台は江戸時代だ。",
    "曇天の日は気分が沈みがちだ。",
    "大雪で電車が止まってしまい、帰れなくなった。",
    "星は空高く輝く。",
    "太陽が光る。"
  ],
  "5": [
    "彼は家を建てるつもりでその土地を買った。",
    "山を越え谷を越える。",
    "それは自ずから明らかだ。",
    "偶然、私は道端で彼女に会った。",
    "庭に雑草から花が生えた。",
    "この事故の原因は何ですか？",
    "今日は海に行きましょう。",
    "この池はとてもきれいですね。"
  ],
  "6": [
    "万里の長城はすべて農民の使役によって建設された。",
    "野菜をたくさん食べなさい。",
    "羽は鳥に固有のものだ。",
    "馬に乗って花見をする。"
  ],
  "7": [
    "寒いですから、毛布をかけて。",
    "シャツが破れているから、糸で縫っている。",
    "洋食が好きなんですが、いいところを知ってる？"
  ],
  "8": [
    "会社は給料を増やすことを決めた。",
    "仕事の資料を整理する。",
    "夕飯に何食べたい？",
    "この言葉の意味はわかりますか？",
    "今日は仕事のあと、酒を飲みに行こう。"
  ],
  "9": [
    "私の住所は東京都港区です。",
    "私は東京に住んでいます。",
    "学校に行くには、この道をまっすぐ行ってください。",
    "私の近所には、とても親切な人が住んでいます。",
    "東京都は日本の首都です。",
    "日本の都道府県は47です。",
    "東京都は23区からなります。",
    "私の電話番号は090-1234-5678です。",
    "夏休みに帰国する予定です。"
  ],
  "10": [
    "店で薬を売る。",
    "客が店で薬を買う。",
    "薬局にはたくさんの商品がある。",
    "彼女は彼を待っています。",
    "合計いくらですか？",
    "この辺で何か食べたいところありますか？",
    "分からない場合には、すぐに連絡してください。"
  ],
  "11": [
    "荷物を宅配で送りました。",
    "交通機関を使って、会社に通っています。",
    "立ち入り禁止です。",
    "急いで仕事に戻らなければなりません。",
    "特に、この点に注意してください。",
    "鉄道は便利です。",
    "船便は時間がかかることがあります。"
  ],
  "12": [
    "彼は彼女に会うために公園に行った。",
    "教室はどこですか？",
    "全部のお金を持ってきてください。",
    "本屋で本を買いました。",
    "母は私に料理を教えてくれました。",
    "駅で電車に乗ります。",
    "場所を覚えていますか？",
    "病院で診察を受けます。",
    "動物園で動物を見ます。",
    "図書館で本を借ります。",
    "大使館でパスポートを更新します。"
  ],
  "13": [
    "鏡に自分の顔が映る。",
    "会社は新しい製品の企画を進めている。",
    "彼は英語を勉強している。",
    "宿題を早くやらないと、遅刻するよ。",
    "問題を解決する。",
    "新しい薬を試してみるつもりです。",
    "疑問に思うところは、何ですか？",
    "新しいことにもどんどんチャレンジして、経験を積んでいきましょう。"
  ],
  "14": [
    "漢字は難しいですが、覚えるととても便利です。",
    "数字は数を表すためのものです。",
    "日本語の文法は難しいですが、勉強すれば必ず身につきます。",
    "問題の答えを教えてください。",
    "今日は1から10まで数えましょう。",
    "私は英語を勉強しています。",
    "両親は子供たちを育てました。"
  ],
  "15": [
    "包丁が切れなくなったので、研ぎに行きました。",
    "科学者は宇宙を究めることを目指しています。",
    "病院にはたくさんの医者がいます。",
    "歯科で虫歯の治療を受けました。",
    "私は政治に興味があります。",
    "医者は患者の病気を治すために一生懸命働いています。",
    "彼は失敗の経験から学びました。",
    "歴史は私たちに多くのことを教えてくれます。"
  ],
  "16": [
    "幸運を祈る。",
    "来週、旅行に行きます。",
    "水泳は私の好きなスポーツです。",
    "世界にはたくさんの国があります。",
    "毎日練習をしています。",
    "日本語を習っています。",
    "写真は、思い出を残すことができます。",
    "真実はいつも一つです。"
  ],
  "17": [
    "私の部屋から鳥の声が聞こえる。",
    "日本語の歌を歌える。",
    "日本料理が作れる？",
    "トイレは今、使用禁止だ。",
    "日本についてどう思う？",
    "会議は9時から始まる予定です。",
    "今日の授業はここまで終わりです。",
    "暑いから、窓を開けて。",
    "本を閉じて、見ないで。",
    "まもなく電車が到着します。ご注意ください。",
    "一緒に散歩しない？"
  ],
  "18": [
    "私の近所はとても親切だ。",
    "私の体重は60キロだ。",
    "毎晩、10時に軽食を食べている。",
    "今日、頭が痛いので、早退した。",
    "電車が遅れたので、会議に遅刻してしまった。",
    "何をしても細心にしなければならない。",
    "私は血圧が低いです。",
    "静かにして下さい。",
    "フオンさんはロアンさんと同じぐらい可愛い。"
  ]
};
