export interface KanjiTopic {
  id: number;
  name: string;
  short: string;
  badgeKanji: string;
  description: string;
}

export interface KanjiVocabItem {
  id: string;
  word: string;
  reading: string;
  meaning: string;
  sentenceJp: string;
  sentenceVi: string;
  breakdown: string;
}

export interface KanjiItem {
  id: number;
  topicId: number;
  kanji: string;
  hanviet: string;
  meaning: string;
  strokes: number;
  radical: string;
  kun: string;
  on: string;
  strokeTip: string;
  mnemonic: string;
  art: string;
  vocabItems: KanjiVocabItem[];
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

export const KANJI_N5_TOPICS: KanjiTopic[] = [
  {
    id: 1,
    name: 'Nhóm 1: Số đếm & Tiền tệ',
    short: 'Số đếm',
    badgeKanji: '一',
    description: '14 chữ Hán nền tảng đếm số từ 1 đến Vạn và đồng Yên dùng hàng ngày.',
  },
  {
    id: 2,
    name: 'Nhóm 2: Thời gian & Lịch',
    short: 'Thời gian',
    badgeKanji: '時',
    description: '13 chữ Hán về ngày tháng, thứ trong tuần, giờ phút và các mốc thời gian.',
  },
  {
    id: 3,
    name: 'Nhóm 3: Phương hướng & Vị trí',
    short: 'Phương hướng',
    badgeKanji: '東',
    description: '12 chữ Hán chỉ trên dưới, trong ngoài, trái phải, trước sau và Đông Tây Nam Bắc.',
  },
  {
    id: 4,
    name: 'Nhóm 4: Con người & Cơ thể',
    short: 'Con người',
    badgeKanji: '人',
    description: '13 chữ Hán về con người, gia đình, bạn bè và các bộ phận cơ thể.',
  },
  {
    id: 5,
    name: 'Nhóm 5: Thiên nhiên',
    short: 'Thiên nhiên',
    badgeKanji: '山',
    description: '8 chữ Hán tượng hình núi sông, đồng ruộng, bầu trời, mưa, khí và hoa.',
  },
  {
    id: 6,
    name: 'Nhóm 6: Tính từ cơ bản',
    short: 'Tính từ',
    badgeKanji: '大',
    description: '10 chữ Hán miêu tả kích thước, giá cả, mới cũ, độ dài, số lượng và màu trắng.',
  },
  {
    id: 7,
    name: 'Nhóm 7: Động từ thường dùng',
    short: 'Động từ',
    badgeKanji: '行',
    description: '11 chữ Hán hành động thiết yếu: đi, đến, nhìn, nghe, ăn, uống, đọc, viết, nói, mua, nghỉ.',
  },
  {
    id: 8,
    name: 'Nhóm 8: Học tập & Đời sống',
    short: 'Học tập',
    badgeKanji: '学',
    description: '4 chữ Hán cốt lõi trong môi trường học đường: học tập, trường học, ngôn ngữ và sách.',
  },
];

interface RawKanjiEntry {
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
  ex: { w: string; r: string; m: string; sj?: string; sv?: string }[];
}

const RAW_85_KANJI: RawKanjiEntry[] = [
  // --- NHÓM 1: SỐ ĐẾM & TIỀN TỆ (14) ---
  {
    id: 1, g: 1, k: '一', hv: 'NHẤT', mean: 'Số một', s: 1, rad: 'Nhất (一)',
    kun: 'ひと・つ', on: 'イチ、イツ',
    tip: 'Viết 1 nét ngang duy nhất từ trái sang phải.',
    mem: 'Một nét gạch ngang duy nhất tượng trưng cho con số 1.',
    art: 'one',
    ex: [
      { w: '一つ', r: 'ひとつ', m: 'một cái', sj: 'りんごを一つください。', sv: 'Cho tôi một quả táo.' },
      { w: '一月', r: 'いちがつ', m: 'tháng Một', sj: '一月はとても寒いです。', sv: 'Tháng Một rất lạnh.' },
      { w: '一人', r: 'ひとり', m: 'một người', sj: '一人で日本へ行きます。', sv: 'Tôi đi Nhật một mình.' },
    ],
  },
  {
    id: 2, g: 1, k: '二', hv: 'NHỊ', mean: 'Số hai', s: 2, rad: 'Nhị (二)',
    kun: 'ふた・つ', on: 'ニ',
    tip: 'Nét ngang trên ngắn hơn, nét ngang dưới dài hơn.',
    mem: 'Hai nét gạch ngang song song như hai chiếc đũa — số 2.',
    art: 'two',
    ex: [
      { w: '二つ', r: 'ふたつ', m: 'hai cái', sj: 'みかんを二つ食べました。', sv: 'Tôi đã ăn hai quả quýt.' },
      { w: '二月', r: 'にがつ', m: 'tháng Hai', sj: '二月にテストがあります。', sv: 'Tháng Hai có kỳ thi.' },
      { w: '二人', r: 'ふたり', m: 'hai người', sj: '友達と二人で映画を見ました。', sv: 'Tôi cùng bạn hai người đi xem phim.' },
    ],
  },
  {
    id: 3, g: 1, k: '三', hv: 'TAM', mean: 'Số ba', s: 3, rad: 'Nhất (一)',
    kun: 'みっ・つ', on: 'サン',
    tip: 'Viết từ trên xuống dưới; nét giữa ngắn nhất, nét đáy dài nhất.',
    mem: 'Ba nét ngang tượng trưng cho Thiên – Nhân – Địa (số 3).',
    art: 'three',
    ex: [
      { w: '三つ', r: 'みっつ', m: 'ba cái', sj: 'テーブルの上にパンが三つあります。', sv: 'Trên bàn có ba chiếc bánh mì.' },
      { w: '三月', r: 'さんがつ', m: 'tháng Ba', sj: '三月から学校が始まります。', sv: 'Từ tháng Ba trường học bắt đầu.' },
      { w: '三日', r: 'みっか', m: 'mùng 3 / 3 ngày', sj: '三日休みました。', sv: 'Tôi đã nghỉ 3 ngày.' },
    ],
  },
  {
    id: 4, g: 1, k: '四', hv: 'TỨ', mean: 'Số bốn', s: 5, rad: 'Vi (囗)',
    kun: 'よっ・つ、よん', on: 'シ',
    tip: 'Viết khung ngoài trước (chừa đáy), 2 nét bên trong rồi đóng đáy sau cùng.',
    mem: 'Cửa sổ vuông mở 2 rèm bên trong tạo thành 4 góc — số 4.',
    art: 'four',
    ex: [
      { w: '四つ', r: 'よっつ', m: 'bốn cái', sj: 'かばんを四つ持っています。', sv: 'Tôi có bốn chiếc cặp.' },
      { w: '四月', r: 'しがつ', m: 'tháng Tư', sj: '四月に桜の花が咲きます。', sv: 'Tháng Tư hoa anh đào nở.' },
      { w: '四日', r: 'よっか', m: 'mùng 4 / 4 ngày', sj: '四日に友達が来ます。', sv: 'Mùng 4 bạn tôi sẽ đến.' },
    ],
  },
  {
    id: 5, g: 1, k: '五', hv: 'NGŨ', mean: 'Số năm', s: 4, rad: 'Nhị (二)',
    kun: 'いつ・つ', on: 'ゴ',
    tip: 'Nét ngang trên → sổ nghiêng → ngang gập → nét ngang đáy cuối cùng.',
    mem: 'Hình dáng cuộn chỉ đan chéo giữa hai thanh ngang (5 ngón tay nắm).',
    art: 'five',
    ex: [
      { w: '五つ', r: 'いつつ', m: 'năm cái', sj: 'ここに椅子が五つあります。', sv: 'Ở đây có năm cái ghế.' },
      { w: '五月', r: 'ごがつ', m: 'tháng Năm', sj: '五月は天気がいいです。', sv: 'Tháng Năm thời tiết đẹp.' },
      { w: '五日', r: 'いつか', m: 'mùng 5 / 5 ngày', sj: '五日に東京へ行きます。', sv: 'Mùng 5 tôi đi Tokyo.' },
    ],
  },
  {
    id: 6, g: 1, k: '六', hv: 'LỤC', mean: 'Số sáu', s: 4, rad: 'Bát (八)',
    kun: 'むっ・つ', on: 'ロク',
    tip: 'Chấm đỉnh → ngang → phẩy trái → chấm phải.',
    mem: 'Chiếc mũ chóp rộng đội trên hai chân đứng vững — số 6.',
    art: 'six',
    ex: [
      { w: '六つ', r: 'むっつ', m: 'sáu cái', sj: '箱の中に本が六つあります。', sv: 'Trong hộp có sáu cuốn sách.' },
      { w: '六月', r: 'ろくがつ', m: 'tháng Sáu', sj: '六月は雨が多いです。', sv: 'Tháng Sáu có nhiều mưa.' },
      { w: '六日', r: 'むいか', m: 'mùng 6 / 6 ngày', sj: '六日に会いましょう。', sv: 'Hãy gặp nhau vào mùng 6 nhé.' },
    ],
  },
  {
    id: 7, g: 1, k: '七', hv: 'THẤT', mean: 'Số bảy', s: 2, rad: 'Nhất (一)',
    kun: 'なな・つ', on: 'シチ',
    tip: 'Nét ngang hơi nghiêng lên trước, rồi nét sổ cong móc.',
    mem: 'Giống số 7 viết ngược lộn đầu lại.',
    art: 'seven',
    ex: [
      { w: '七つ', r: 'ななつ', m: 'bảy cái', sj: 'たまごを七つ買いました。', sv: 'Tôi đã mua bảy quả trứng.' },
      { w: '七月', r: 'しちがつ', m: 'tháng Bảy', sj: '七月に花火を見ます。', sv: 'Tháng Bảy tôi xem pháo hoa.' },
      { w: '七日', r: 'なのか', m: 'mùng 7 / 7 ngày', sj: '七日から休みです。', sv: 'Từ mùng 7 là ngày nghỉ.' },
    ],
  },
  {
    id: 8, g: 1, k: '八', hv: 'BÁT', mean: 'Số tám', s: 2, rad: 'Bát (八)',
    kun: 'やっ・つ', on: 'ハチ',
    tip: 'Nét phẩy trái ngắn hơn, nét mác phải dài và rộng hơn.',
    mem: 'Hình hai cánh mở rộng ra hai bên (cũng gợi núi Phú Sĩ chia đôi).',
    art: 'eight',
    ex: [
      { w: '八つ', r: 'やっつ', m: 'tám cái', sj: 'コップが八つあります。', sv: 'Có tám cái cốc.' },
      { w: '八月', r: 'はちがつ', m: 'tháng Tám', sj: '八月に海へ行きます。', sv: 'Tháng Tám tôi đi biển.' },
      { w: '八日', r: 'ようか', m: 'mùng 8 / 8 ngày', sj: '八日に旅行します。', sv: 'Mùng 8 tôi đi du lịch.' },
    ],
  },
  {
    id: 9, g: 1, k: '九', hv: 'CỬU', mean: 'Số chín', s: 2, rad: 'Ất (乙)',
    kun: 'ここの・つ', on: 'キュウ、ク',
    tip: 'Nét phẩy cong từ trên xuống trước, rồi nét ngang gập móc.',
    mem: 'Cánh tay gập khuỷu co cơ bắp — sức mạnh số 9.',
    art: 'nine',
    ex: [
      { w: '九つ', r: 'ここのつ', m: 'chín cái', sj: 'みかんが九つあります。', sv: 'Có chín quả quýt.' },
      { w: '九月', r: 'くがつ', m: 'tháng Chín', sj: '九月は少し涼しいです。', sv: 'Tháng Chín hơi mát mẻ.' },
      { w: '九日', r: 'ここのか', m: 'mùng 9 / 9 ngày', sj: '九日に手紙を書きました。', sv: 'Mùng 9 tôi đã viết thư.' },
    ],
  },
  {
    id: 10, g: 1, k: '十', hv: 'THẬP', mean: 'Số mười', s: 2, rad: 'Thập (十)',
    kun: 'とお', on: 'ジュウ',
    tip: 'Nét ngang trước, nét sổ thẳng xuyên giữa sau.',
    mem: 'Dấu cộng (+) gom tròn đủ 10 ngón tay của hai bàn tay.',
    art: 'ten',
    ex: [
      { w: '十日', r: 'とおか', m: 'mùng 10 / 10 ngày', sj: '十日に日本へ来ます。', sv: 'Mùng 10 tôi sẽ đến Nhật.' },
      { w: '十月', r: 'じゅうがつ', m: 'tháng Mười', sj: '十月の空はきれいです。', sv: 'Bầu trời tháng Mười rất đẹp.' },
      { w: '十分', r: 'じゅっぷん', m: '10 phút', sj: '駅から家まで十分かかります。', sv: 'Từ ga đến nhà mất 10 phút.' },
    ],
  },
  {
    id: 11, g: 1, k: '百', hv: 'BÁCH', mean: 'Một trăm', s: 6, rad: 'Bạch (白)',
    kun: '—', on: 'ヒャク',
    tip: 'Nét ngang 一 trên đầu trước, rồi viết chữ 白 (Bạch) bên dưới.',
    mem: 'Một (一) tờ giấy trắng (白) in mệnh giá 100.',
    art: 'hundred',
    ex: [
      { w: '百円', r: 'ひゃくえん', m: '100 yên', sj: 'この水は百円です。', sv: 'Chai nước này giá 100 yên.' },
      { w: '三百', r: 'さんびゃく', m: '300', sj: 'この本は三百円です。', sv: 'Cuốn sách này giá 300 yên.' },
      { w: '六百', r: 'ろっぴゃく', m: '600', sj: 'りんごを六百円で買いました。', sv: 'Tôi đã mua táo hết 600 yên.' },
    ],
  },
  {
    id: 12, g: 1, k: '千', hv: 'THIÊN', mean: 'Một nghìn', s: 3, rad: 'Thập (十)',
    kun: 'ち', on: 'セン',
    tip: 'Nét phẩy trên đầu từ phải sang trái → ngang → sổ thẳng.',
    mem: 'Số mười (十) đội thêm nét phẩy trên đầu biến thành 1.000.',
    art: 'thousand',
    ex: [
      { w: '千円', r: 'せんえん', m: '1.000 yên', sj: 'ランチは千円でした。', sv: 'Bữa trưa hết 1.000 yên.' },
      { w: '三千', r: 'さんぜん', m: '3.000', sj: 'このシャツは三千円です。', sv: 'Chiếc áo sơ mi này 3.000 yên.' },
      { w: '八千', r: 'はっせん', m: '8.000', sj: 'かばんは八千円です。', sv: 'Cái cặp giá 8.000 yên.' },
    ],
  },
  {
    id: 13, g: 1, k: '万', hv: 'VẠN', mean: 'Mười nghìn', s: 3, rad: 'Nhất (一)',
    kun: '—', on: 'マン、バン',
    tip: 'Nét ngang → nét gập móc bên phải → nét phẩy trái sau cùng.',
    mem: 'Tờ tiền lớn mệnh giá 1 vạn yên (10.000¥) có móc giữ chắc.',
    art: 'tenthousand',
    ex: [
      { w: '一万円', r: 'いちまんえん', m: '10.000 yên', sj: '新しい靴は一万円です。', sv: 'Đôi giày mới giá 10.000 yên.' },
      { w: '万人', r: 'ばんにん', m: 'mọi người / vạn người', sj: '万人に好かれる音楽です。', sv: 'Đó là âm nhạc được mọi người yêu thích.' },
      { w: '三万', r: 'さんまん', m: '30.000', sj: 'カメラは三万円でした。', sv: 'Máy ảnh giá 30.000 yên.' },
    ],
  },
  {
    id: 14, g: 1, k: '円', hv: 'VIÊN', mean: 'Đồng Yên / Hình tròn', s: 4, rad: 'Quynh (冂)',
    kun: 'まる・い', on: 'エン',
    tip: 'Sổ trái → ngang gập móc phải → sổ giữa → ngang giữa.',
    mem: 'Hình đồng xu tròn của Nhật đặt trong khung quầy thu ngân.',
    art: 'yen',
    ex: [
      { w: '百円', r: 'ひゃくえん', m: '100 yên', sj: 'コーヒーは百円です。', sv: 'Cà phê giá 100 yên.' },
      { w: '千円', r: 'せんえん', m: '1.000 yên', sj: '辞書を千円で買いました。', sv: 'Tôi mua từ điển với giá 1.000 yên.' },
      { w: '円い', r: 'まるい', m: 'tròn', sj: '円いテーブルを買いました。', sv: 'Tôi đã mua một chiếc bàn tròn.' },
    ],
  },

  // --- NHÓM 2: THỜI GIAN & LỊCH (13) ---
  {
    id: 15, g: 2, k: '日', hv: 'NHẬT', mean: 'Mặt trời / Ngày', s: 4, rad: 'Nhật (日)',
    kun: 'ひ、か', on: 'ニチ、ジツ',
    tip: 'Sổ trái → ngang gập phải → ngang giữa → đóng đáy.',
    mem: 'Hình mặt trời tròn có chấm tâm, dần vuông hóa thành chữ 日.',
    art: 'sun',
    ex: [
      { w: '日本', r: 'にほん', m: 'Nhật Bản', sj: '日本の食べ物はおいしいです。', sv: 'Đồ ăn Nhật Bản rất ngon.' },
      { w: '日曜日', r: 'にちようび', m: 'Chủ Nhật', sj: '日曜日に公園へ行きます。', sv: 'Chủ Nhật tôi đi công viên.' },
      { w: '毎日', r: 'まいにち', m: 'mỗi ngày', sj: '毎日日本語を勉強します。', sv: 'Mỗi ngày tôi đều học tiếng Nhật.' },
    ],
  },
  {
    id: 16, g: 2, k: '月', hv: 'NGUYỆT', mean: 'Mặt trăng / Tháng', s: 4, rad: 'Nguyệt (月)',
    kun: 'つき', on: 'ゲツ、ガツ',
    tip: 'Phẩy trái → ngang gập móc → 2 nét ngang bên trong.',
    mem: 'Vầng trăng lưỡi liềm có hai dải mây vắt ngang bầu trời đêm.',
    art: 'moon',
    ex: [
      { w: '月曜日', r: 'げつようび', m: 'thứ Hai', sj: '月曜日に学校へ行きます。', sv: 'Thứ Hai tôi đi học.' },
      { w: '一月', r: 'いちがつ', m: 'tháng Một', sj: '一月に雪が降ります。', sv: 'Tháng Một tuyết rơi.' },
      { w: '今月', r: 'こんげつ', m: 'tháng này', sj: '今月はとても忙しいです。', sv: 'Tháng này rất bận rộn.' },
    ],
  },
  {
    id: 17, g: 2, k: '火', hv: 'HỎA', mean: 'Lửa', s: 4, rad: 'Hỏa (火)',
    kun: 'ひ', on: 'カ',
    tip: 'Chấm trái → phẩy phải → nét người 人 ở giữa sau cùng.',
    mem: 'Ngọn lửa bùng cháy có hai tia lửa bắn ra hai bên.',
    art: 'fire',
    ex: [
      { w: '火曜日', r: 'かようび', m: 'thứ Ba', sj: '火曜日に会議があります。', sv: 'Thứ Ba có cuộc họp.' },
      { w: '花火', r: 'はなび', m: 'pháo hoa', sj: '夏に花火を見ました。', sv: 'Mùa hè tôi đã xem pháo hoa.' },
      { w: '火事', r: 'かじ', m: 'hỏa hoạn', sj: '火事に気をつけてください。', sv: 'Xin hãy cẩn thận hỏa hoạn.' },
    ],
  },
  {
    id: 18, g: 2, k: '水', hv: 'THỦY', mean: 'Nước', s: 4, rad: 'Thủy (水)',
    kun: 'みず', on: 'スイ',
    tip: 'Sổ móc giữa trước → gập trái → phẩy phải → mác phải.',
    mem: 'Dòng nước chảy xiết ở giữa, bắn bọt sóng sang hai bên.',
    art: 'water',
    ex: [
      { w: '水曜日', r: 'すいようび', m: 'thứ Tư', sj: '水曜日に図書館へ行きます。', sv: 'Thứ Tư tôi đi thư viện.' },
      { w: 'お水', r: 'おみず', m: 'nước uống', sj: '冷たいお水をください。', sv: 'Cho tôi một ly nước mát.' },
      { w: '水泳', r: 'すいえい', m: 'bơi lội', sj: '水泳が好きです。', sv: 'Tôi thích bơi lội.' },
    ],
  },
  {
    id: 19, g: 2, k: '木', hv: 'MỘC', mean: 'Cây / Gỗ', s: 4, rad: 'Mộc (木)',
    kun: 'き', on: 'モク、ボク',
    tip: 'Ngang → sổ thẳng → phẩy trái → mác phải.',
    mem: 'Thân cây thẳng đứng, tán cành vươn ngang và rễ bám đất.',
    art: 'tree',
    ex: [
      { w: '木曜日', r: 'もくようび', m: 'thứ Năm', sj: '木曜日に日本語のクラスがあります。', sv: 'Thứ Năm có lớp tiếng Nhật.' },
      { w: '木', r: 'き', m: 'cái cây', sj: '公園に大きい木があります。', sv: 'Trong công viên có cái cây lớn.' },
      { w: '大木', r: 'たいぼく', m: 'cây đại thụ', sj: '山の上に大木があります。', sv: 'Trên núi có cây đại thụ.' },
    ],
  },
  {
    id: 20, g: 2, k: '金', hv: 'KIM', mean: 'Vàng / Tiền / Kim loại', s: 8, rad: 'Kim (金)',
    kun: 'かね', on: 'キン、コン',
    tip: 'Mái nhà 人 ở trên → 2 ngang → sổ giữa → 2 chấm vàng → ngang đáy.',
    mem: 'Mái mỏ che phủ hai cục vàng lấp lánh nằm sâu trong lòng đất.',
    art: 'gold',
    ex: [
      { w: 'お金', r: 'おかね', m: 'tiền', sj: '銀行でお金をおろします。', sv: 'Tôi rút tiền ở ngân hàng.' },
      { w: '金曜日', r: 'きんようび', m: 'thứ Sáu', sj: '金曜日の夜に友達と食事します。', sv: 'Tối thứ Sáu tôi ăn tối với bạn.' },
      { w: '料金', r: 'りょうきん', m: 'phí, cước phí', sj: '入場料金は五百円です。', sv: 'Phí vào cửa là 500 yên.' },
    ],
  },
  {
    id: 21, g: 2, k: '土', hv: 'THỔ', mean: 'Đất', s: 3, rad: 'Thổ (土)',
    kun: 'つち', on: 'ド、ト',
    tip: 'Ngang ngắn trên → sổ thẳng → ngang dài đáy.',
    mem: 'Mầm cây nhỏ nhú lên từ mặt đất phẳng rộng bên dưới.',
    art: 'earth',
    ex: [
      { w: '土曜日', r: 'どようび', m: 'thứ Bảy', sj: '土曜日に買い物へ行きます。', sv: 'Thứ Bảy tôi đi mua sắm.' },
      { w: '土地', r: 'とち', m: 'đất đai', sj: '東京の土地は高いです。', sv: 'Đất đai ở Tokyo rất đắt.' },
      { w: 'お土産', r: 'おみやげ', m: 'quà lưu niệm', sj: '家族にお土産を買いました。', sv: 'Tôi đã mua quà lưu niệm cho gia đình.' },
    ],
  },
  {
    id: 22, g: 2, k: '年', hv: 'NIÊN', mean: 'Năm', s: 6, rad: 'Can (干)',
    kun: 'とし', on: 'ネン',
    tip: 'Phẩy → ngang trên → ngang giữa → sổ ngắn trái → ngang đáy → sổ dài xuyên suốt.',
    mem: 'Người nông dân gánh lúa thu hoạch — mỗi vụ mùa là một năm.',
    art: 'year',
    ex: [
      { w: '今年', r: 'ことし', m: 'năm nay', sj: '今年、日本へ行きます。', sv: 'Năm nay tôi sẽ đi Nhật.' },
      { w: '来年', r: 'らいねん', m: 'năm sau', sj: '来年の四月に大学に入ります。', sv: 'Tháng Tư năm sau tôi vào đại học.' },
      { w: '毎年', r: 'まいとし', m: 'mỗi năm', sj: '毎年、家族と旅行します。', sv: 'Mỗi năm tôi đều du lịch cùng gia đình.' },
    ],
  },
  {
    id: 23, g: 2, k: '時', hv: 'THỜI', mean: 'Giờ / Thời gian', s: 10, rad: 'Nhật (日)',
    kun: 'とき', on: 'ジ',
    tip: 'Viết bộ Nhật (日) bên trái trước, sau đó viết chữ Tự (寺 - chùa) bên phải.',
    mem: 'Mặt trời (日) chiếu xuống ngôi chùa (寺) báo hiệu giờ gõ chuông.',
    art: 'time',
    ex: [
      { w: '一時', r: 'いちじ', m: '1 giờ', sj: '一時にお昼を食べます。', sv: '1 giờ tôi ăn cơm trưa.' },
      { w: '時間', r: 'じかん', m: 'thời gian', sj: '今日は時間がありません。', sv: 'Hôm nay tôi không có thời gian.' },
      { w: '時々', r: 'ときどき', m: 'thỉnh thoảng', sj: '時々、映画を見ます。', sv: 'Thỉnh thoảng tôi xem phim.' },
    ],
  },
  {
    id: 24, g: 2, k: '分', hv: 'PHÂN', mean: 'Phút / Chia / Hiểu', s: 4, rad: 'Đao (刀)',
    kun: 'わ・かる、わ・ける', on: 'フン、ブン、プン',
    tip: 'Viết chữ Bát (八) ở trên trước, chữ Đao (刀) ở dưới sau.',
    mem: 'Dùng con dao (刀) chia (八) chiếc bánh thành từng phần/phút.',
    art: 'minute',
    ex: [
      { w: '五分', r: 'ごふん', m: '5 phút', sj: 'あと五分で電車が来ます。', sv: 'Còn 5 phút nữa tàu sẽ đến.' },
      { w: '分かる', r: 'わかる', m: 'hiểu', sj: '日本語が少し分かります。', sv: 'Tôi hiểu một chút tiếng Nhật.' },
      { w: '半分', r: 'はんぶん', m: 'một nửa', sj: 'ケーキを半分食べました。', sv: 'Tôi đã ăn một nửa chiếc bánh.' },
    ],
  },
  {
    id: 25, g: 2, k: '半', hv: 'BÁN', mean: 'Một nửa', s: 5, rad: 'Thập (十)',
    kun: 'なか・ば', on: 'ハン',
    tip: 'Chấm trái → phẩy phải → ngang ngắn → ngang dài → sổ thẳng chia đôi.',
    mem: 'Một đường thẳng chẻ đôi vật thể cân xứng thành hai nửa bằng nhau.',
    art: 'half',
    ex: [
      { w: '三時半', r: 'さんじはん', m: '3 giờ rưỡi', sj: '三時半に学校が終わります。', sv: '3 giờ rưỡi tan học.' },
      { w: '半分', r: 'はんぶん', m: 'một nửa', sj: 'りんごを半分に切ります。', sv: 'Tôi cắt quả táo làm đôi.' },
      { w: '半年', r: 'はんとし', m: 'nửa năm', sj: '日本に来て半年になります。', sv: 'Tôi đến Nhật đã được nửa năm.' },
    ],
  },
  {
    id: 26, g: 2, k: '今', hv: 'KIM', mean: 'Bây giờ / Hiện tại', s: 4, rad: 'Nhân (人)',
    kun: 'いま', on: 'コン、キン',
    tip: 'Mái 人 ở trên → chấm/ngang ngắn → nét ngang gập phẩy ở dưới.',
    mem: 'Chiếc đồng hồ nằm gọn dưới mái nhà chỉ đúng khoảnh khắc hiện tại.',
    art: 'now',
    ex: [
      { w: '今', r: 'いま', m: 'bây giờ', sj: '今、何時ですか。', sv: 'Bây giờ là mấy giờ?' },
      { w: '今日', r: 'きょう', m: 'hôm nay', sj: '今日はとてもいい天気です。', sv: 'Hôm nay thời tiết rất đẹp.' },
      { w: '今月', r: 'こんげつ', m: 'tháng này', sj: '今月の二十日に試験があります。', sv: 'Ngày 20 tháng này có kỳ thi.' },
    ],
  },
  {
    id: 27, g: 2, k: '毎', hv: 'MỖI', mean: 'Mỗi / Hằng', s: 6, rad: 'Vô (毋)',
    kun: 'ごと', on: 'マイ',
    tip: 'Phẩy + ngang ở trên trước, sau đó viết bộ Mẫu (母 - mẹ) ở dưới.',
    mem: 'Người mẹ (母) đội mũ ra đồng làm việc đều đặn mỗi ngày.',
    art: 'every',
    ex: [
      { w: '毎日', r: 'まいにち', m: 'mỗi ngày', sj: '毎日六時に起きます。', sv: 'Mỗi ngày tôi thức dậy lúc 6 giờ.' },
      { w: '毎朝', r: 'まいあさ', m: 'mỗi sáng', sj: '毎朝コーヒーを飲みます。', sv: 'Mỗi sáng tôi uống cà phê.' },
      { w: '毎年', r: 'まいねん', m: 'mỗi năm', sj: '毎年ここで花見をします。', sv: 'Mỗi năm tôi đều ngắm hoa ở đây.' },
    ],
  },

  // --- NHÓM 3: PHƯƠNG HƯỚNG & VỊ TRÍ (12) ---
  {
    id: 28, g: 3, k: '上', hv: 'THƯỢNG', mean: 'Trên / Lên', s: 3, rad: 'Nhất (一)',
    kun: 'うえ、あ・がる、のぼ・る', on: 'ジョウ',
    tip: 'Sổ thẳng trước → nét ngang ngắn bên phải → nét ngang dài đáy.',
    mem: 'Mũi tên/cọc chỉ lên phía trên đường chân trời.',
    art: 'up',
    ex: [
      { w: '上', r: 'うえ', m: 'phía trên', sj: '机の上に本があります。', sv: 'Trên bàn có quyển sách.' },
      { w: '上手', r: 'じょうず', m: 'giỏi, khéo', sj: '田中さんは日本語が上手です。', sv: 'Anh Tanaka rất giỏi tiếng Nhật.' },
      { w: '上がる', r: 'あがる', m: 'tăng lên, đi lên', sj: 'エレベーターで上に上がります。', sv: 'Đi lên trên bằng thang máy.' },
    ],
  },
  {
    id: 29, g: 3, k: '下', hv: 'HẠ', mean: 'Dưới / Xuống', s: 3, rad: 'Nhất (一)',
    kun: 'した、さ・がる、くだ・さい', on: 'カ、ゲ',
    tip: 'Ngang dài trên → sổ thẳng xuống → chấm nhỏ bên phải.',
    mem: 'Vật treo rủ xuống phía dưới mặt bàn phẳng.',
    art: 'down',
    ex: [
      { w: '下', r: 'した', m: 'phía dưới', sj: '椅子の下に猫がいます。', sv: 'Dưới ghế có con mèo.' },
      { w: '下手', r: 'へた', m: 'kém, vụng', sj: '私は歌が下手です。', sv: 'Tôi hát không hay.' },
      { w: '下さい', r: 'ください', m: 'xin hãy cho tôi', sj: 'お水を下さい。', sv: 'Xin hãy cho tôi nước.' },
    ],
  },
  {
    id: 30, g: 3, k: '中', hv: 'TRUNG', mean: 'Giữa / Bên trong', s: 4, rad: 'Cổn (丨)',
    kun: 'なか', on: 'チュウ',
    tip: 'Viết khung chữ 口 trước, nét sổ thẳng xuyên chính giữa sau cùng.',
    mem: 'Mũi tên bắn trúng ngay chính giữa tâm bia hình chữ nhật.',
    art: 'middle',
    ex: [
      { w: '中', r: 'なか', m: 'bên trong', sj: 'かばんの中に財布があります。', sv: 'Trong cặp có cái ví.' },
      { w: '中国', r: 'ちゅうごく', m: 'Trung Quốc', sj: '来月、中国へ出張します。', sv: 'Tháng sau tôi đi công tác Trung Quốc.' },
      { w: '一日中', r: 'いちにちじゅう', m: 'suốt cả ngày', sj: '今日は一日中雨が降りました。', sv: 'Hôm nay trời mưa suốt cả ngày.' },
    ],
  },
  {
    id: 31, g: 3, k: '外', hv: 'NGOẠI', mean: 'Bên ngoài', s: 5, rad: 'Tịch (夕)',
    kun: 'そと、ほか', on: 'ガイ、ゲ',
    tip: 'Viết bộ Tịch (夕 - buổi tối) bên trái, bộ Bốc (卜) bên phải.',
    mem: 'Buổi tối (夕) bước ra ngoài xem bói (卜) dưới ánh trăng.',
    art: 'outside',
    ex: [
      { w: '外', r: 'そと', m: 'bên ngoài', sj: '外はとても寒いです。', sv: 'Bên ngoài rất lạnh.' },
      { w: '外国人', r: 'がいこくじん', m: 'người nước ngoài', sj: 'この町には外国人が多いです。', sv: 'Thành phố này có nhiều người nước ngoài.' },
      { w: '外国', r: 'がいこく', m: 'nước ngoài', sj: '外国へ旅行したいです。', sv: 'Tôi muốn đi du lịch nước ngoài.' },
    ],
  },
  {
    id: 32, g: 3, k: '左', hv: 'TẢ', mean: 'Bên trái', s: 5, rad: 'Công (工)',
    kun: 'ひだり', on: 'サ',
    tip: 'Ngang → phẩy dài xuống trái → chữ Công (工) bên trong.',
    mem: 'Tay trái cầm thước thợ (工 - Công) để giữ đồ khi làm việc.',
    art: 'left',
    ex: [
      { w: '左', r: 'ひだり', m: 'bên trái', sj: 'あそこを左へ曲がってください。', sv: 'Xin hãy rẽ trái ở đằng kia.' },
      { w: '左手', r: 'ひだりて', m: 'tay trái', sj: '左手で書きます。', sv: 'Tôi viết bằng tay trái.' },
      { w: '左右', r: 'さゆう', m: 'trái phải', sj: '道を渡る前に左右を見ます。', sv: 'Trước khi sang đường hãy nhìn trái phải.' },
    ],
  },
  {
    id: 33, g: 3, k: '右', hv: 'HỮU', mean: 'Bên phải', s: 5, rad: 'Khẩu (口)',
    kun: 'みぎ', on: 'ウ、ユウ',
    tip: 'Phẩy trước → ngang sau (ngược với 左!) → chữ Khẩu (口) bên trong.',
    mem: 'Tay phải đưa thức ăn lên miệng (口 - Khẩu).',
    art: 'right',
    ex: [
      { w: '右', r: 'みぎ', m: 'bên phải', sj: '駅の右に本屋があります。', sv: 'Bên phải nhà ga có hiệu sách.' },
      { w: '右手', r: 'みぎて', m: 'tay phải', sj: '右手にバッグを持っています。', sv: 'Tay phải tôi đang cầm túi.' },
      { w: '右側', r: 'みぎがわ', m: 'phía bên phải', sj: '右側を歩いてください。', sv: 'Xin hãy đi phía bên phải.' },
    ],
  },
  {
    id: 34, g: 3, k: '前', hv: 'TIỀN', mean: 'Phía trước', s: 9, rad: 'Đao (刂)',
    kun: 'まえ', on: 'ゼン',
    tip: '2 chấm trên → ngang → chữ 月 (trái) → bộ Đao 刂 (phải).',
    mem: 'Con thuyền (月) tiến về phía trước dưới ánh trăng, rẽ sóng sắc như dao (刂).',
    art: 'front',
    ex: [
      { w: '前', r: 'まえ', m: 'phía trước', sj: '駅の前で会いましょう。', sv: 'Hãy gặp nhau trước nhà ga nhé.' },
      { w: '名前', r: 'なまえ', m: 'tên', sj: 'ここに名前を書いてください。', sv: 'Xin hãy viết tên vào đây.' },
      { w: '午前', r: 'ごぜん', m: 'buổi sáng (AM)', sj: '午前九時に会社へ行きます。', sv: '9 giờ sáng tôi đến công ty.' },
    ],
  },
  {
    id: 35, g: 3, k: '後', hv: 'HẬU', mean: 'Phía sau', s: 9, rad: 'Xích (彳)',
    kun: 'うし・ろ、あと', on: 'ゴ、コウ',
    tip: 'Bộ Xích 彳 (bước chân) bên trái → bộ 幺 (sợi dây) → bộ 夂 bên dưới.',
    mem: 'Bước chân (彳) đi chậm lại phía sau vì vướng sợi dây (幺).',
    art: 'back',
    ex: [
      { w: '後ろ', r: 'うしろ', m: 'phía sau', sj: '学校の後ろに山があります。', sv: 'Phía sau trường học có ngọn núi.' },
      { w: '午後', r: 'ごご', m: 'buổi chiều (PM)', sj: '午後二時に映画を見ます。', sv: '2 giờ chiều tôi xem phim.' },
      { w: '後で', r: 'あとで', m: 'sau đó', sj: '後で電話します。', sv: 'Lát nữa tôi sẽ gọi điện.' },
    ],
  },
  {
    id: 36, g: 3, k: '東', hv: 'ĐÔNG', mean: 'Phía Đông', s: 8, rad: 'Mộc (木)',
    kun: 'ひがし', on: 'トウ',
    tip: 'Ngang trên → chữ 日 ở giữa → sổ thẳng xuyên suốt → phẩy trái, mác phải.',
    mem: 'Mặt trời (日) mọc lên sau tán cây (木) — đó là hướng Đông!',
    art: 'east',
    ex: [
      { w: '東', r: 'ひがし', m: 'phía Đông', sj: '太陽は東から上ります。', sv: 'Mặt trời mọc từ phía Đông.' },
      { w: '東京', r: 'とうきょう', m: 'Tokyo', sj: '東京は大きくてにぎやかです。', sv: 'Tokyo vừa lớn vừa nhộn nhịp.' },
      { w: '東口', r: 'ひがしぐち', m: 'cửa Đông', sj: '駅の東口で待っています。', sv: 'Tôi đang đợi ở cửa Đông nhà ga.' },
    ],
  },
  {
    id: 37, g: 3, k: '西', hv: 'TÂY', mean: 'Phía Tây', s: 6, rad: 'Á (襾)',
    kun: 'にし', on: 'セイ、サイ',
    tip: 'Ngang trên → khung hộp → 2 chân nhỏ bên trong → đóng đáy.',
    mem: 'Chú chim trở về tổ khi mặt trời lặn ở phía Tây.',
    art: 'west',
    ex: [
      { w: '西', r: 'にし', m: 'phía Tây', sj: '西の空が赤いです。', sv: 'Bầu trời phía Tây đỏ rực.' },
      { w: '西口', r: 'にしぐち', m: 'cửa Tây', sj: '西口にバス乗り場があります。', sv: 'Ở cửa Tây có trạm xe buýt.' },
      { w: '関西', r: 'かんさい', m: 'vùng Kansai', sj: '関西の料理はおいしいです。', sv: 'Món ăn vùng Kansai rất ngon.' },
    ],
  },
  {
    id: 38, g: 3, k: '南', hv: 'NAM', mean: 'Phía Nam', s: 9, rad: 'Thập (十)',
    kun: 'みなみ', on: 'ナン',
    tip: 'Thập 十 ở trên → khung 冂 → 2 chấm + 2 ngang + sổ ngắn bên trong.',
    mem: 'Ngôi nhà ấm áp mở cửa đón nắng gió phương Nam.',
    art: 'south',
    ex: [
      { w: '南', r: 'みなみ', m: 'phía Nam', sj: '南の部屋は暖かいです。', sv: 'Căn phòng hướng Nam rất ấm áp.' },
      { w: '南口', r: 'みなみぐち', m: 'cửa Nam', sj: '南口から出てください。', sv: 'Xin hãy ra từ cửa Nam.' },
      { w: '東南アジア', r: 'とうなんアジア', m: 'Đông Nam Á', sj: 'ベトナムは東南アジアにあります。', sv: 'Việt Nam nằm ở Đông Nam Á.' },
    ],
  },
  {
    id: 39, g: 3, k: '北', hv: 'BẮC', mean: 'Phía Bắc', s: 5, rad: 'Chủy (匕)',
    kun: 'きた', on: 'ホク',
    tip: 'Nét bên trái (ngang, sổ, hất) trước, rồi chữ 匕 bên phải.',
    mem: 'Hai người ngồi quay lưng vào nhau tránh gió lạnh phương Bắc.',
    art: 'north',
    ex: [
      { w: '北', r: 'きた', m: 'phía Bắc', sj: '北から冷たい風が吹きます。', sv: 'Gió lạnh thổi từ phía Bắc.' },
      { w: '北口', r: 'きたぐち', m: 'cửa Bắc', sj: '北口に大きいデパートがあります。', sv: 'Ở cửa Bắc có cửa hàng bách hóa lớn.' },
      { w: '北海道', r: 'ほっかいどう', m: 'Hokkaido', sj: '冬に北海道へスキーに行きます。', sv: 'Mùa đông tôi đi trượt tuyết ở Hokkaido.' },
    ],
  },

  // --- NHÓM 4: CON NGƯỜI & CƠ THỂ (13) ---
  {
    id: 40, g: 4, k: '人', hv: 'NHÂN', mean: 'Con người', s: 2, rad: 'Nhân (人)',
    kun: 'ひと', on: 'ジン、ニン',
    tip: 'Nét phẩy cong từ trên xuống trái trước, nét mác tựa vào thân sau.',
    mem: 'Hình dáng một người đang bước đi bằng hai chân.',
    art: 'person',
    ex: [
      { w: '人', r: 'ひと', m: 'người', sj: 'あの人は先生です。', sv: 'Người kia là giáo viên.' },
      { w: '日本人', r: 'にほんじん', m: 'người Nhật', sj: '友達は日本人です。', sv: 'Bạn tôi là người Nhật.' },
      { w: '三人', r: 'さんにん', m: 'ba người', sj: '家族は三人です。', sv: 'Gia đình tôi có ba người.' },
    ],
  },
  {
    id: 41, g: 4, k: '子', hv: 'TỬ', mean: 'Trẻ em / Con', s: 3, rad: 'Tử (子)',
    kun: 'こ', on: 'シ、ス',
    tip: 'Ngang phẩy trên → sổ cong móc → nét ngang dài dang tay sau cùng.',
    mem: 'Em bé quấn tã đang dang hai cánh tay nhỏ xíu đòi bế.',
    art: 'child',
    ex: [
      { w: '子ども', r: 'こども', m: 'trẻ em', sj: '公園で子どもが遊んでいます。', sv: 'Trẻ em đang chơi trong công viên.' },
      { w: '男の子', r: 'おとこのこ', m: 'bé trai', sj: '元気な男の子ですね。', sv: 'Cậu bé thật khỏe mạnh và năng động nhỉ.' },
      { w: '女の子', r: 'おんなのこ', m: 'bé gái', sj: 'あの女の子は本を読んでいます。', sv: 'Bé gái kia đang đọc sách.' },
    ],
  },
  {
    id: 42, g: 4, k: '女', hv: 'NỮ', mean: 'Phụ nữ / Con gái', s: 3, rad: 'Nữ (女)',
    kun: 'おんな', on: 'ジョ、ニョ',
    tip: 'Nét phẩy gập xuống phải → phẩy cong → nét ngang dài cuối cùng.',
    mem: 'Dáng người phụ nữ mặc kimono ngồi quỳ dịu dàng, uyển chuyển.',
    art: 'woman',
    ex: [
      { w: '女の人', r: 'おんなのひと', m: 'người phụ nữ', sj: 'あそこに女の人がいます。', sv: 'Ở đằng kia có một người phụ nữ.' },
      { w: '彼女', r: 'かのじょ', m: 'cô ấy / bạn gái', sj: '彼女は優しい人です。', sv: 'Cô ấy là người tốt bụng.' },
      { w: '女性', r: 'じょせい', m: 'nữ giới', sj: 'この店には女性が多いです。', sv: 'Cửa hàng này có nhiều khách nữ.' },
    ],
  },
  {
    id: 43, g: 4, k: '男', hv: 'NAM', mean: 'Đàn ông / Con trai', s: 7, rad: 'Điền (田)',
    kun: 'おとこ', on: 'ダン、ナン',
    tip: 'Viết chữ Điền (田 - ruộng) ở trên trước, chữ Lực (力 - sức mạnh) ở dưới.',
    mem: 'Người bỏ sức lực (力) cày cấy ngoài cánh đồng (田) — đàn ông.',
    art: 'man',
    ex: [
      { w: '男の人', r: 'おとこのひと', m: 'người đàn ông', sj: '背が高い男の人が来ました。', sv: 'Một người đàn ông cao đã đến.' },
      { w: '男の子', r: 'おとこのこ', m: 'bé trai', sj: '男の子が二人います。', sv: 'Có hai bé trai.' },
      { w: '男性', r: 'だんせい', m: 'nam giới', sj: 'あの男性は社長です。', sv: 'Người đàn ông kia là giám đốc.' },
    ],
  },
  {
    id: 44, g: 4, k: '父', hv: 'PHỤ', mean: 'Bố / Cha', s: 4, rad: 'Phụ (父)',
    kun: 'ちち', on: 'フ',
    tip: 'Phẩy trái, chấm phải ở trên → 2 nét chéo nhau giống chữ X ở dưới.',
    mem: 'Đôi ria mép và hai chiếc rìu bắt chéo của người cha trụ cột gia đình.',
    art: 'father',
    ex: [
      { w: '父', r: 'ちち', m: 'bố tôi', sj: '父は銀行で働いています。', sv: 'Bố tôi làm việc ở ngân hàng.' },
      { w: 'お父さん', r: 'おとうさん', m: 'bố (lịch sự)', sj: 'お父さんはお元気ですか。', sv: 'Bố của bạn có khỏe không?' },
      { w: '父母', r: 'ふぼ', m: 'cha mẹ', sj: '父母に手紙を送りました。', sv: 'Tôi đã gửi thư cho cha mẹ.' },
    ],
  },
  {
    id: 45, g: 4, k: '母', hv: 'MẪU', mean: 'Mẹ', s: 5, rad: 'Vô (毋)',
    kun: 'はは', on: 'ボ',
    tip: 'Khung 2 nét → 2 chấm tròn bên trong → nét ngang dài cắt ngang cuối cùng.',
    mem: 'Hình người mẹ dịu hiền ôm con vào lòng cho con bú (2 chấm tròn).',
    art: 'mother',
    ex: [
      { w: '母', r: 'はは', m: 'mẹ tôi', sj: '母の料理はおいしいです。', sv: 'Món ăn mẹ tôi nấu rất ngon.' },
      { w: 'お母さん', r: 'おかあさん', m: 'mẹ (lịch sự)', sj: 'お母さんに花をあげました。', sv: 'Tôi đã tặng hoa cho mẹ.' },
      { w: '母国', r: 'ぼこく', m: 'mẫu quốc, quê hương', sj: '母国の家族に電話しました。', sv: 'Tôi đã gọi điện cho gia đình ở quê nhà.' },
    ],
  },
  {
    id: 46, g: 4, k: '友', hv: 'HỮU', mean: 'Bạn bè', s: 4, rad: 'Hựu (又)',
    kun: 'とも', on: 'ユウ',
    tip: 'Ngang → phẩy dài xuống trái → chữ Hựu (又 - bàn tay) ở dưới.',
    mem: 'Hai bàn tay bắt chặt lấy nhau — biểu tượng của tình bạn.',
    art: 'friend',
    ex: [
      { w: '友達', r: 'ともだち', m: 'bạn bè', sj: '友達と日本語を話します。', sv: 'Tôi nói chuyện tiếng Nhật với bạn.' },
      { w: '友人', r: 'ゆうじん', m: 'người bạn', sj: '日本の友人に会いました。', sv: 'Tôi đã gặp một người bạn Nhật.' },
      { w: '親友', r: 'しんゆう', m: 'bạn thân', sj: '彼は私の親友です。', sv: 'Cậu ấy là bạn thân của tôi.' },
    ],
  },
  {
    id: 47, g: 4, k: '先', hv: 'TIÊN', mean: 'Trước / Tiên phong', s: 6, rad: 'Nhi (儿)',
    kun: 'さき', on: 'セン',
    tip: 'Phẩy nhỏ → ngang → sổ → ngang dài → 2 chân 儿 bước đi ở dưới.',
    mem: 'Đôi chân (儿) bước đi trước (先) dẫn đường cho người khác.',
    art: 'ahead',
    ex: [
      { w: '先生', r: 'せんせい', m: 'giáo viên, thầy/cô', sj: '先生、質問があります。', sv: 'Thầy/cô ơi, em có câu hỏi ạ.' },
      { w: '先週', r: 'せんしゅう', m: 'tuần trước', sj: '先週、富士山へ行きました。', sv: 'Tuần trước tôi đã đi núi Phú Sĩ.' },
      { w: '先月', r: 'せんげつ', m: 'tháng trước', sj: '先月、新しい本を買いました。', sv: 'Tháng trước tôi đã mua sách mới.' },
    ],
  },
  {
    id: 48, g: 4, k: '生', hv: 'SINH', mean: 'Sống / Sinh ra / Tươi', s: 5, rad: 'Sinh (生)',
    kun: 'い・きる、う・まれる、なま', on: 'セイ、ショウ',
    tip: 'Phẩy trái → 2 nét ngang → sổ thẳng giữa → ngang đáy dài nhất.',
    mem: 'Chồi non vươn lá từ mặt đất (土) — biểu tượng của sự sống.',
    art: 'life',
    ex: [
      { w: '学生', r: 'がくせい', m: 'học sinh, sinh viên', sj: '私は大学の学生です。', sv: 'Tôi là sinh viên đại học.' },
      { w: '生まれる', r: 'うまれる', m: 'được sinh ra', sj: '私はハノイで生まれました。', sv: 'Tôi sinh ra ở Hà Nội.' },
      { w: '生活', r: 'せいかつ', m: 'cuộc sống', sj: '日本の生活は楽しいです。', sv: 'Cuộc sống ở Nhật rất vui.' },
    ],
  },
  {
    id: 49, g: 4, k: '目', hv: 'MỤC', mean: 'Con mắt', s: 5, rad: 'Mục (目)',
    kun: 'め', on: 'モク',
    tip: 'Khung chữ nhật đứng → 2 nét ngang bên trong → đóng đáy.',
    mem: 'Con mắt xoay dọc lên, ở giữa có tròng đen (2 nét ngang).',
    art: 'eye',
    ex: [
      { w: '目', r: 'め', m: 'con mắt', sj: '目が少し疲れました。', sv: 'Mắt tôi hơi mỏi rồi.' },
      { w: '目的', r: 'もくてき', m: 'mục đích', sj: '日本へ行く目的は勉強です。', sv: 'Mục đích đi Nhật là để học tập.' },
      { w: '一日目', r: 'いちにちめ', m: 'ngày thứ nhất', sj: '旅行の一日目は東京です。', sv: 'Ngày thứ nhất của chuyến đi là Tokyo.' },
    ],
  },
  {
    id: 50, g: 4, k: '口', hv: 'KHẨU', mean: 'Cái miệng / Cửa ra vào', s: 3, rad: 'Khẩu (口)',
    kun: 'くち', on: 'コウ、ク',
    tip: 'Sổ trái → ngang gập phải → nét ngang đáy đóng kín.',
    mem: 'Hình cái miệng đang mở to nói hoặc cửa ra vào nhà ga.',
    art: 'mouth',
    ex: [
      { w: '口', r: 'くち', m: 'cái miệng', sj: '大きい口を開けてください。', sv: 'Xin hãy há miệng to ra.' },
      { w: '入口', r: 'いりぐち', m: 'lối vào', sj: '入口は右側にあります。', sv: 'Lối vào ở phía bên phải.' },
      { w: '出口', r: 'でぐち', m: 'lối ra', sj: '駅の出口で会いましょう。', sv: 'Hãy gặp nhau ở lối ra nhà ga.' },
    ],
  },
  {
    id: 51, g: 4, k: '手', hv: 'THỦ', mean: 'Bàn tay', s: 4, rad: 'Thủ (手)',
    kun: 'て', on: 'シュ',
    tip: 'Phẩy ngang đỉnh → ngang giữa → ngang dài dưới → sổ cong móc giữa.',
    mem: 'Bàn tay xòe ra với các ngón tay và cổ tay cong bên dưới.',
    art: 'hand',
    ex: [
      { w: '手', r: 'て', m: 'bàn tay', sj: '食べる前に手を洗います。', sv: 'Trước khi ăn tôi rửa tay.' },
      { w: '手紙', r: 'てがみ', m: 'bức thư', sj: '母に手紙を書きました。', sv: 'Tôi đã viết thư cho mẹ.' },
      { w: '上手', r: 'じょうず', m: 'giỏi, khéo tay', sj: '料理がとても上手ですね。', sv: 'Bạn nấu ăn giỏi quá nhỉ.' },
    ],
  },
  {
    id: 52, g: 4, k: '足', hv: 'TÚC', mean: 'Bàn chân / Đủ', s: 7, rad: 'Túc (足)',
    kun: 'あし、た・りる', on: 'ソク',
    tip: 'Chữ 口 (đầu gối) trên → sổ + ngang ngắn → phẩy trái → mác dài phải.',
    mem: 'Đầu gối (口) và đôi chân đang sải bước chạy về phía trước.',
    art: 'foot',
    ex: [
      { w: '足', r: 'あし', m: 'chân, bàn chân', sj: 'たくさん歩いて足が痛いです。', sv: 'Đi bộ nhiều nên chân tôi đau.' },
      { w: '足りる', r: 'たりる', m: 'đủ', sj: 'お金は足りますか。', sv: 'Tiền có đủ không?' },
      { w: '遠足', r: 'えんそく', m: 'chuyến dã ngoại', sj: '明日は学校の遠足です。', sv: 'Ngày mai là chuyến dã ngoại của trường.' },
    ],
  },

  // --- NHÓM 5: THIÊN NHIÊN (8) ---
  {
    id: 53, g: 5, k: '山', hv: 'SƠN', mean: 'Ngọn núi', s: 3, rad: 'Sơn (山)',
    kun: 'やま', on: 'サン',
    tip: 'Sổ cao ở giữa trước → sổ gập ngang bên trái → sổ phải.',
    mem: 'Ba đỉnh núi nhấp nhô, đỉnh giữa cao nhất như núi Phú Sĩ.',
    art: 'mountain',
    ex: [
      { w: '山', r: 'やま', m: 'ngọn núi', sj: '週末に山に登ります。', sv: 'Cuối tuần tôi leo núi.' },
      { w: '富士山', r: 'ふじさん', m: 'núi Phú Sĩ', sj: '富士山は日本一高い山です。', sv: 'Núi Phú Sĩ là ngọn núi cao nhất Nhật Bản.' },
      { w: '火山', r: 'かざん', m: 'núi lửa', sj: '日本には火山が多いです。', sv: 'Ở Nhật có nhiều núi lửa.' },
    ],
  },
  {
    id: 54, g: 5, k: '川', hv: 'XUYÊN', mean: 'Dòng sông', s: 3, rad: 'Xuyên (川)',
    kun: 'かわ', on: 'セン',
    tip: 'Phẩy trái → sổ ngắn giữa → sổ dài thẳng bên phải.',
    mem: 'Ba dòng nước uốn lượn chảy song song tạo thành con sông.',
    art: 'river',
    ex: [
      { w: '川', r: 'かわ', m: 'con sông', sj: 'この川の水はとてもきれいです。', sv: 'Nước con sông này rất sạch.' },
      { w: '山川', r: 'やまかわ', m: 'núi và sông', sj: '山川が美しい町です。', sv: 'Đó là thị trấn có núi sông tươi đẹp.' },
      { w: '小川', r: 'おがわ', m: 'con suối nhỏ', sj: '家の近くに小川があります。', sv: 'Gần nhà có một con suối nhỏ.' },
    ],
  },
  {
    id: 55, g: 5, k: '田', hv: 'ĐIỀN', mean: 'Cánh đồng / Ruộng lúa', s: 5, rad: 'Điền (田)',
    kun: 'た', on: 'デン',
    tip: 'Khung ngoài → sổ giữa → ngang giữa → đóng đáy cuối cùng.',
    mem: 'Cánh đồng lúa nhìn từ trên cao chia thành 4 ô bờ thửa vuông vức.',
    art: 'ricefield',
    ex: [
      { w: '田んぼ', r: 'たんぼ', m: 'ruộng lúa', sj: '田舎に広い田んぼがあります。', sv: 'Ở quê có cánh đồng lúa rộng.' },
      { w: '田中さん', r: 'たなかさん', m: 'anh/chị Tanaka', sj: '田中さんは私の先生です。', sv: 'Thầy Tanaka là giáo viên của tôi.' },
      { w: '水田', r: 'すいでん', m: 'ruộng nước', sj: '春に水田に水を入れます。', sv: 'Mùa xuân người ta dẫn nước vào ruộng.' },
    ],
  },
  {
    id: 56, g: 5, k: '空', hv: 'KHÔNG', mean: 'Bầu trời / Trống rỗng', s: 8, rad: 'Huyệt (穴)',
    kun: 'そら、あ・く、から', on: 'クウ',
    tip: 'Bộ Huyệt (穴 - hang/vòm) ở trên → chữ Công (工) ở dưới.',
    mem: 'Vòm trời (穴) rộng lớn bao trùm công trình (工) bên dưới.',
    art: 'sky',
    ex: [
      { w: '空', r: 'そら', m: 'bầu trời', sj: '今日の空は青いですね。', sv: 'Bầu trời hôm nay thật xanh nhỉ.' },
      { w: '空港', r: 'くうこう', m: 'sân bay', sj: 'バスで空港へ行きます。', sv: 'Tôi đi sân bay bằng xe buýt.' },
      { w: '空気', r: 'くうき', m: 'không khí', sj: '山の空気はおいしいです。', sv: 'Không khí trên núi rất trong lành.' },
    ],
  },
  {
    id: 57, g: 5, k: '雨', hv: 'VŨ', mean: 'Cơn mưa', s: 8, rad: 'Vũ (雨)',
    kun: 'あめ', on: 'ウ',
    tip: 'Ngang trên (mây) → khung cửa sổ → sổ giữa → 4 giọt mưa bên trong.',
    mem: 'Nhìn qua khung cửa sổ thấy 4 giọt mưa rơi xuống từ đám mây.',
    art: 'rain',
    ex: [
      { w: '雨', r: 'あめ', m: 'mưa', sj: '外は雨が降っています。', sv: 'Bên ngoài trời đang mưa.' },
      { w: '大雨', r: 'おおあめ', m: 'mưa to', sj: '昨日は大雨でした。', sv: 'Hôm qua trời mưa to.' },
      { w: '雨天', r: 'うてん', m: 'trời mưa', sj: '雨天の時は中で休みます。', sv: 'Khi trời mưa thì nghỉ ở bên trong.' },
    ],
  },
  {
    id: 58, g: 5, k: '天', hv: 'THIÊN', mean: 'Trời / Thiên đường', s: 4, rad: 'Đại (大)',
    kun: 'あめ、あま', on: 'テン',
    tip: '2 nét ngang trên (nét 2 hơi dài hơn) → nét người 人 ở dưới.',
    mem: 'Vùng không gian (一) nằm phía trên đầu người dang tay (大) — bầu trời.',
    art: 'heaven',
    ex: [
      { w: '天気', r: 'てんき', m: 'thời tiết', sj: '明日はいい天気でしょう。', sv: 'Ngày mai chắc thời tiết sẽ đẹp.' },
      { w: '天国', r: 'てんごく', m: 'thiên đường', sj: 'ここはまるで天国のようです。', sv: 'Nơi đây đẹp cứ như thiên đường vậy.' },
      { w: '天才', r: 'てんさい', m: 'thiên tài', sj: '彼は音楽の天才です。', sv: 'Anh ấy là thiên tài âm nhạc.' },
    ],
  },
  {
    id: 59, g: 5, k: '気', hv: 'KHÍ', mean: 'Khí / Tinh thần / Tâm trạng', s: 6, rad: 'Khí (气)',
    kun: '—', on: 'キ、ケ',
    tip: 'Bộ Khí (气 - hơi bốc lên) trước → dấu chéo 〆 bên trong sau.',
    mem: 'Làn hơi nước ấm áp bốc lên từ nồi cơm tỏa năng lượng (nguyên khí).',
    art: 'spirit',
    ex: [
      { w: '元気', r: 'げんき', m: 'khỏe mạnh, vui vẻ', sj: 'お元気ですか。はい、元気です。', sv: 'Bạn có khỏe không? Vâng, tôi khỏe.' },
      { w: '天気', r: 'てんき', m: 'thời tiết', sj: '今日はとてもいい天気です。', sv: 'Hôm nay thời tiết rất đẹp.' },
      { w: '電気', r: 'でんき', m: 'điện, đèn điện', sj: '部屋の電気をつけてください。', sv: 'Xin hãy bật đèn trong phòng.' },
    ],
  },
  {
    id: 60, g: 5, k: '花', hv: 'HOA', mean: 'Bông hoa', s: 7, rad: 'Thảo (艹)',
    kun: 'はな', on: 'カ',
    tip: 'Bộ Thảo đầu (艹 - cỏ cây) ở trên → chữ Hóa (化) ở dưới.',
    mem: 'Cây cỏ (艹) biến hóa (化) rực rỡ thành bông hoa xinh đẹp.',
    art: 'flower',
    ex: [
      { w: '花', r: 'はな', m: 'bông hoa', sj: 'きれいな花を買いました。', sv: 'Tôi đã mua những bông hoa đẹp.' },
      { w: '花火', r: 'はなび', m: 'pháo hoa', sj: '川の上で花火を見ました。', sv: 'Tôi đã xem pháo hoa trên sông.' },
      { w: '花見', r: 'はなみ', m: 'ngắm hoa anh đào', sj: '春に友達と花見をします。', sv: 'Mùa xuân tôi đi ngắm hoa cùng bạn bè.' },
    ],
  },

  // --- NHÓM 6: TÍNH TỪ CƠ BẢN (10) ---
  {
    id: 61, g: 6, k: '大', hv: 'ĐẠI', mean: 'To lớn', s: 3, rad: 'Đại (大)',
    kun: 'おお・きい', on: 'ダイ、タイ',
    tip: 'Ngang → phẩy cong từ trên xuống → mác sang phải.',
    mem: 'Người dang rộng cả hai tay hai chân khoe kích thước to lớn.',
    art: 'big',
    ex: [
      { w: '大きい', r: 'おおきい', m: 'to, lớn', sj: '大きい声が聞こえます。', sv: 'Tôi nghe thấy tiếng nói lớn.' },
      { w: '大学', r: 'だいがく', m: 'đại học', sj: '大学で日本語を勉強します。', sv: 'Tôi học tiếng Nhật ở trường đại học.' },
      { w: '大人', r: 'おとな', m: 'người lớn', sj: '大人の切符は千円です。', sv: 'Vé người lớn giá 1.000 yên.' },
    ],
  },
  {
    id: 62, g: 6, k: '小', hv: 'TIỂU', mean: 'Nhỏ bé', s: 3, rad: 'Tiểu (小)',
    kun: 'ちい・さい、こ', on: 'ショウ',
    tip: 'Sổ móc ở giữa trước → chấm trái → chấm phải.',
    mem: 'Ba hạt cát nhỏ xíu chia tách ra — biểu tượng cho sự nhỏ bé.',
    art: 'small',
    ex: [
      { w: '小さい', r: 'ちいさい', m: 'nhỏ, bé', sj: '小さい犬がいます。', sv: 'Có một chú chó nhỏ.' },
      { w: '小学校', r: 'しょうがっこう', m: 'trường tiểu học', sj: '家の前に小学校があります。', sv: 'Trước nhà có trường tiểu học.' },
      { w: '小川', r: 'おがわ', m: 'suối nhỏ', sj: '小川で魚を見ました。', sv: 'Tôi đã thấy cá dưới con suối nhỏ.' },
    ],
  },
  {
    id: 63, g: 6, k: '高', hv: 'CAO', mean: 'Cao / Đắt', s: 10, rad: 'Cao (高)',
    kun: 'たか・い', on: 'コウ',
    tip: 'Mái nhọn 亠 → cửa sổ trên 口 → tầng dưới 冂 → cửa nhỏ 口.',
    mem: 'Tòa tháp canh hai tầng mái cao vút — vừa cao vừa đắt đỏ.',
    art: 'tall',
    ex: [
      { w: '高い', r: 'たかい', m: 'cao / đắt', sj: 'このカメラはとても高いです。', sv: 'Chiếc máy ảnh này rất đắt.' },
      { w: '高校', r: 'こうこう', m: 'trường THPT', sj: '弟は高校の学生です。', sv: 'Em trai tôi là học sinh cấp 3.' },
      { w: '最高', r: 'さいこう', m: 'tuyệt nhất, cao nhất', sj: '今日の旅行は最高でした。', sv: 'Chuyến du lịch hôm nay thật tuyệt vời.' },
    ],
  },
  {
    id: 64, g: 6, k: '安', hv: 'AN', mean: 'Rẻ / Yên bình', s: 6, rad: 'Miên (宀)',
    kun: 'やす・い', on: 'アン',
    tip: 'Mái nhà Miên (宀) ở trên trước → chữ Nữ (女) ở dưới.',
    mem: 'Người phụ nữ (女) bình yên dưới mái nhà (宀) — an tâm, giá rẻ.',
    art: 'cheap',
    ex: [
      { w: '安い', r: 'やすい', m: 'rẻ', sj: 'この店の食べ物は安いです。', sv: 'Đồ ăn ở quán này rất rẻ.' },
      { w: '安心', r: 'あんしん', m: 'yên tâm', sj: 'それを聞いて安心しました。', sv: 'Nghe điều đó tôi thấy yên tâm rồi.' },
      { w: '安全', r: 'あんぜん', m: 'an toàn', sj: '日本はとても安全な国です。', sv: 'Nhật Bản là đất nước rất an toàn.' },
    ],
  },
  {
    id: 65, g: 6, k: '新', hv: 'TÂN', mean: 'Mới', s: 13, rad: 'Cân (斤)',
    kun: 'あたら・しい、あら・た', on: 'シン',
    tip: 'Trái: 立 (đứng) trên 木 (cây). Phải: 斤 (cái rìu).',
    mem: 'Dùng rìu (斤) chặt cây (木) đứng (立) lấy gỗ tươi mới.',
    art: 'new',
    ex: [
      { w: '新しい', r: 'あたらしい', m: 'mới', sj: '新しいパソコンを買いました。', sv: 'Tôi đã mua máy tính mới.' },
      { w: '新聞', r: 'しんぶん', m: 'báo chí', sj: '毎朝、新聞を読みます。', sv: 'Mỗi sáng tôi đọc báo.' },
      { w: '新年', r: 'しんねん', m: 'năm mới', sj: '新年おめでとうございます。', sv: 'Chúc mừng năm mới.' },
    ],
  },
  {
    id: 66, g: 6, k: '古', hv: 'CỔ', mean: 'Cũ / Xưa', s: 5, rad: 'Khẩu (口)',
    kun: 'ふる・い', on: 'コ',
    tip: 'Chữ Thập (十) ở trên trước → chữ Khẩu (口) ở dưới.',
    mem: 'Câu chuyện truyền miệng (口) qua mười (十) thế hệ đã trở nên cổ xưa.',
    art: 'old',
    ex: [
      { w: '古い', r: 'ふるい', m: 'cũ', sj: 'これは古いお寺です。', sv: 'Đây là ngôi chùa cổ.' },
      { w: '中古', r: 'ちゅうこ', m: 'đồ cũ (second-hand)', sj: '中古の自転車を買いました。', sv: 'Tôi đã mua một chiếc xe đạp cũ.' },
      { w: '古本', r: 'ふるほん', m: 'sách cũ', sj: '古本屋で安い本を見つけました。', sv: 'Tôi tìm thấy sách rẻ ở tiệm sách cũ.' },
    ],
  },
  {
    id: 67, g: 6, k: '長', hv: 'TRƯỜNG', mean: 'Dài / Người đứng đầu', s: 8, rad: 'Trường (長)',
    kun: 'なが・い', on: 'チョウ',
    tip: 'Sổ + 3 ngang trên → ngang dài giữa → sổ hất → phẩy nhỏ → mác dài.',
    mem: 'Mái tóc dài thướt tha bay trong gió của vị trưởng lão.',
    art: 'long',
    ex: [
      { w: '長い', r: 'ながい', m: 'dài', sj: 'この川はとても長いです。', sv: 'Con sông này rất dài.' },
      { w: '社長', r: 'しゃちょう', m: 'giám đốc công ty', sj: '社長は今、会議中です。', sv: 'Giám đốc hiện đang họp.' },
      { w: '校長', r: 'こうちょう', m: 'hiệu trưởng', sj: '校長先生はとても優しいです。', sv: 'Thầy hiệu trưởng rất hiền.' },
    ],
  },
  {
    id: 68, g: 6, k: '多', hv: 'ĐA', mean: 'Nhiều', s: 6, rad: 'Tịch (夕)',
    kun: 'おお・い', on: 'タ',
    tip: 'Viết chữ Tịch (夕) ở trên trước, lặp lại chữ Tịch (夕) ở dưới.',
    mem: 'Hai buổi tối (夕 + 夕) chồng lên nhau — rất nhiều!',
    art: 'many',
    ex: [
      { w: '多い', r: 'おおい', m: 'nhiều', sj: '東京は人が多いです。', sv: 'Tokyo rất đông người.' },
      { w: '多分', r: 'たぶん', m: 'có lẽ', sj: '明日は多分雨が降ります。', sv: 'Ngày mai có lẽ trời sẽ mưa.' },
      { w: '多数', r: 'たすう', m: 'đa số', sj: '多数の学生が参加しました。', sv: 'Đa số học sinh đã tham gia.' },
    ],
  },
  {
    id: 69, g: 6, k: '少', hv: 'THIỂU', mean: 'Ít / Thiếu', s: 4, rad: 'Tiểu (小)',
    kun: 'すく・ない、すこ・し', on: 'ショウ',
    tip: 'Viết chữ Tiểu (小 - nhỏ) trước → nét phẩy dài cắt dưới sau cùng.',
    mem: 'Đã nhỏ (小) lại còn bị cắt bớt một miếng — còn lại rất ít.',
    art: 'few',
    ex: [
      { w: '少ない', r: 'すくない', m: 'ít', sj: '今日は休みの人が少ないです。', sv: 'Hôm nay ít người nghỉ.' },
      { w: '少し', r: 'すこし', m: 'một chút', sj: '少し休んでから勉強します。', sv: 'Nghỉ một chút rồi tôi sẽ học.' },
      { w: '少年', r: 'しょうねん', m: 'thiếu niên', sj: 'あの少年は毎日走っています。', sv: 'Cậu thiếu niên kia chạy bộ mỗi ngày.' },
    ],
  },
  {
    id: 70, g: 6, k: '白', hv: 'BẠCH', mean: 'Màu trắng', s: 5, rad: 'Bạch (白)',
    kun: 'しろ、しろ・い', on: 'ハク、ビャク',
    tip: 'Phẩy nhỏ trên đỉnh → viết chữ Nhật (日) bên dưới.',
    mem: 'Tia sáng trắng tinh đầu tiên ló ra từ vầng mặt trời (日).',
    art: 'white',
    ex: [
      { w: '白い', r: 'しろい', m: 'trắng', sj: '白いシャツを着ています。', sv: 'Tôi đang mặc áo sơ mi trắng.' },
      { w: '白', r: 'しろ', m: 'màu trắng', sj: '白が一番好きです。', sv: 'Tôi thích màu trắng nhất.' },
      { w: '白鳥', r: 'はくちょう', m: 'thiên nga', sj: '湖に美しい白鳥がいます。', sv: 'Trên hồ có chú thiên nga xinh đẹp.' },
    ],
  },

  // --- NHÓM 7: ĐỘNG TỪ THƯỜNG DÙNG (11) ---
  {
    id: 71, g: 7, k: '行', hv: 'HÀNH', mean: 'Đi / Tổ chức', s: 6, rad: 'Hành (行)',
    kun: 'い・く、おこな・う', on: 'コウ、ギョウ',
    tip: 'Bộ Xích 彳 bên trái trước → 2 ngang + sổ móc bên phải.',
    mem: 'Hình ngã tư đường phố nơi mọi người đi lại tấp nập.',
    art: 'go',
    ex: [
      { w: '行く', r: 'いく', m: 'đi', sj: '毎日電車で学校へ行きます。', sv: 'Mỗi ngày tôi đi học bằng tàu điện.' },
      { w: '旅行', r: 'りょこう', m: 'du lịch', sj: '夏休みに日本へ旅行します。', sv: 'Kỳ nghỉ hè tôi đi du lịch Nhật Bản.' },
      { w: '銀行', r: 'ぎんこう', m: 'ngân hàng', sj: '駅の前に銀行があります。', sv: 'Trước nhà ga có ngân hàng.' },
    ],
  },
  {
    id: 72, g: 7, k: '来', hv: 'LAI', mean: 'Đến / Tới', s: 7, rad: 'Mộc (木)',
    kun: 'く・る', on: 'ライ',
    tip: 'Ngang trên → 2 chấm 2 bên → ngang giữa → sổ thẳng → phẩy, mác.',
    mem: 'Bông lúa mì trĩu hạt mang mùa màng sung túc tìm đến.',
    art: 'come',
    ex: [
      { w: '来る', r: 'くる', m: 'đến', sj: '明日、友達が家に来ます。', sv: 'Ngày mai bạn sẽ đến nhà tôi.' },
      { w: '来年', r: 'らいねん', m: 'năm sau', sj: '来年もよろしくお願いします。', sv: 'Năm sau cũng mong được giúp đỡ.' },
      { w: '来月', r: 'らいげつ', m: 'tháng sau', sj: '来月、新しい仕事が始まります。', sv: 'Tháng sau công việc mới sẽ bắt đầu.' },
    ],
  },
  {
    id: 73, g: 7, k: '見', hv: 'KIẾN', mean: 'Nhìn / Xem / Thấy', s: 7, rad: 'Kiến (見)',
    kun: 'み・る', on: 'ケン',
    tip: 'Chữ Mục (目 - mắt) ở trên → 2 chân 儿 ở dưới.',
    mem: 'Đôi mắt to (目) gắn trên hai chân (儿) chạy đi quan sát mọi thứ.',
    art: 'see',
    ex: [
      { w: '見る', r: 'みる', m: 'xem, nhìn', sj: '夜、テレビを見ます。', sv: 'Buổi tối tôi xem tivi.' },
      { w: '見せる', r: 'みせる', m: 'cho xem', sj: 'その写真を見せてください。', sv: 'Xin hãy cho tôi xem bức ảnh đó.' },
      { w: '意見', r: 'いけん', m: 'ý kiến', sj: 'あなたの意見を聞かせてください。', sv: 'Hãy cho tôi nghe ý kiến của bạn.' },
    ],
  },
  {
    id: 74, g: 7, k: '聞', hv: 'VĂN', mean: 'Nghe / Hỏi', s: 14, rad: 'Nhĩ (耳)',
    kun: 'き・く', on: 'ブン、モン',
    tip: 'Viết cổng 門 (Môn) bên ngoài trước → viết chữ 耳 (Nhĩ - tai) bên trong.',
    mem: 'Ghế sát đôi tai (耳) vào cánh cổng (門) để lắng nghe tin tức.',
    art: 'hear',
    ex: [
      { w: '聞く', r: 'きく', m: 'nghe / hỏi', sj: '毎日、日本の音楽を聞きます。', sv: 'Mỗi ngày tôi nghe nhạc Nhật.' },
      { w: '新聞', r: 'しんぶん', m: 'báo chí', sj: '父は朝、新聞を読みます。', sv: 'Bố tôi đọc báo vào buổi sáng.' },
      { w: '聞こえる', r: 'きこえる', m: 'nghe thấy', sj: '鳥の声が聞こえます。', sv: 'Có thể nghe thấy tiếng chim hót.' },
    ],
  },
  {
    id: 75, g: 7, k: '食', hv: 'THỰC', mean: 'Ăn / Thức ăn', s: 9, rad: 'Thực (食)',
    kun: 'た・べる', on: 'ショク',
    tip: 'Mái 人 trên → chữ 良 (tốt lành) ở dưới.',
    mem: 'Ngồi dưới mái nhà (人) thưởng thức món ăn ngon lành (良).',
    art: 'eat',
    ex: [
      { w: '食べる', r: 'たべる', m: 'ăn', sj: '朝ごはんを食べましたか。', sv: 'Bạn đã ăn sáng chưa?' },
      { w: '食べ物', r: 'たべもの', m: 'đồ ăn', sj: '好きな食べ物は何ですか。', sv: 'Món ăn yêu thích của bạn là gì?' },
      { w: '食事', r: 'しょくじ', m: 'bữa ăn', sj: 'レストランで食事します。', sv: 'Tôi dùng bữa ở nhà hàng.' },
    ],
  },
  {
    id: 76, g: 7, k: '飲', hv: 'ẨM', mean: 'Uống', s: 12, rad: 'Thực (飠)',
    kun: 'の・む', on: 'イン',
    tip: 'Bộ Thực 飠 bên trái (8 nét) → chữ Khiếm 欠 (người há miệng) bên phải.',
    mem: 'Người há miệng (欠) thưởng thức đồ ăn thức uống (飠).',
    art: 'drink',
    ex: [
      { w: '飲む', r: 'のむ', m: 'uống', sj: '毎日たくさん水を飲みます。', sv: 'Mỗi ngày tôi uống nhiều nước.' },
      { w: '飲み物', r: 'のみもの', m: 'đồ uống', sj: '冷たい飲み物を買いましょう。', sv: 'Hãy mua đồ uống lạnh nhé.' },
      { w: '飲食', r: 'いんしょく', m: 'ăn uống', sj: '図書館の中で飲食はできません。', sv: 'Không được ăn uống trong thư viện.' },
    ],
  },
  {
    id: 77, g: 7, k: '読', hv: 'ĐỘC', mean: 'Đọc', s: 14, rad: 'Ngôn (言)',
    kun: 'よ・む', on: 'ドク',
    tip: 'Bộ Ngôn 言 (lời nói) bên trái → chữ Mại 売 (bán) bên phải.',
    mem: 'Cất lời (言) đọc to nội dung cuốn sách vừa mua bán (売).',
    art: 'read',
    ex: [
      { w: '読む', r: 'よむ', m: 'đọc', sj: '寝る前に本を読みます。', sv: 'Trước khi ngủ tôi đọc sách.' },
      { w: '読書', r: 'どくしょ', m: 'đọc sách', sj: '私の趣味は読書です。', sv: 'Sở thích của tôi là đọc sách.' },
      { w: '読み方', r: 'よみかた', m: 'cách đọc', sj: 'この漢字の読み方を教えてください。', sv: 'Xin hãy chỉ cho tôi cách đọc chữ Hán này.' },
    ],
  },
  {
    id: 78, g: 7, k: '書', hv: 'THƯ', mean: 'Viết / Sách', s: 10, rad: 'Viết (曰)',
    kun: 'か・く', on: 'ショ',
    tip: 'Phần trên (bàn tay cầm bút 聿) 6 nét → chữ 日 (trang giấy) ở dưới.',
    mem: 'Bàn tay cầm chiếc bút lông viết từng dòng chữ lên trang giấy (日).',
    art: 'write',
    ex: [
      { w: '書く', r: 'かく', m: 'viết', sj: 'ノートに新しい漢字を書きます。', sv: 'Tôi viết chữ Hán mới vào vở.' },
      { w: '辞書', r: 'じしょ', m: 'từ điển', sj: '辞書で言葉の意味を調べます。', sv: 'Tôi tra nghĩa của từ bằng từ điển.' },
      { w: '図書館', r: 'としょかん', m: 'thư viện', sj: '図書館で本を借りました。', sv: 'Tôi đã mượn sách ở thư viện.' },
    ],
  },
  {
    id: 79, g: 7, k: '話', hv: 'THOẠI', mean: 'Nói chuyện / Câu chuyện', s: 13, rad: 'Ngôn (言)',
    kun: 'はな・す、はなし', on: 'ワ',
    tip: 'Bộ Ngôn 言 (7 nét) bên trái → chữ Thiệt 舌 (cái lưỡi - 6 nét) bên phải.',
    mem: 'Dùng lời nói (言) và cái lưỡi (舌) linh hoạt để trò chuyện.',
    art: 'speak',
    ex: [
      { w: '話す', r: 'はなす', m: 'nói chuyện', sj: '先生と日本語で話しました。', sv: 'Tôi đã nói chuyện với thầy bằng tiếng Nhật.' },
      { w: '電話', r: 'でんわ', m: 'điện thoại', sj: '夜、母に電話します。', sv: 'Tối nay tôi sẽ gọi điện cho mẹ.' },
      { w: '会話', r: 'かいわ', m: 'hội thoại', sj: '毎日会話の練習をしています。', sv: 'Mỗi ngày tôi đều luyện hội thoại.' },
    ],
  },
  {
    id: 80, g: 7, k: '買', hv: 'MÃI', mean: 'Mua', s: 12, rad: 'Bối (貝)',
    kun: 'か・う', on: 'バイ',
    tip: 'Bộ Võng 罒 (cái lưới/giỏ) ở trên → chữ Bối 貝 (tiền vỏ sò) ở dưới.',
    mem: 'Trả tiền (貝) để cho hàng hóa vào giỏ lưới (罒) mang về — mua.',
    art: 'buy',
    ex: [
      { w: '買う', r: 'かう', m: 'mua', sj: 'スーパーで野菜を買います。', sv: 'Tôi mua rau ở siêu thị.' },
      { w: '買い物', r: 'かいもの', m: 'mua sắm', sj: '日曜日に母と買い物します。', sv: 'Chủ Nhật tôi đi mua sắm cùng mẹ.' },
      { w: '売買', r: 'ばいばい', m: 'mua bán', sj: 'ここで古本の売買をしています。', sv: 'Ở đây có mua bán sách cũ.' },
    ],
  },
  {
    id: 81, g: 7, k: '休', hv: 'HƯU', mean: 'Nghỉ ngơi', s: 6, rad: 'Nhân (亻)',
    kun: 'やす・む', on: 'キュウ',
    tip: 'Bộ Nhân đứng 亻 bên trái → chữ Mộc 木 (cây) bên phải.',
    mem: 'Người (亻) tựa lưng dưới bóng cây (木) mát rượi để nghỉ ngơi.',
    art: 'rest',
    ex: [
      { w: '休む', r: 'やすむ', m: 'nghỉ ngơi', sj: '疲れたので、少し休みます。', sv: 'Vì mệt rồi nên tôi nghỉ một chút.' },
      { w: '休み', r: 'やすみ', m: 'ngày nghỉ, giờ giải lao', sj: '明日は会社の休みです。', sv: 'Ngày mai là ngày nghỉ của công ty.' },
      { w: '休日', r: 'きゅうじつ', m: 'ngày lễ, ngày nghỉ', sj: '休日に友達と遊びます。', sv: 'Ngày nghỉ tôi đi chơi với bạn.' },
    ],
  },

  // --- NHÓM 8: HỌC TẬP & ĐỜI SỐNG (4) ---
  {
    id: 82, g: 8, k: '学', hv: 'HỌC', mean: 'Học tập', s: 8, rad: 'Tử (子)',
    kun: 'まな・ぶ', on: 'ガク',
    tip: '3 tia sáng trên mái nhà 冖 → chữ Tử 子 (đứa trẻ) ngồi học bên dưới.',
    mem: 'Đứa trẻ (子) ngồi dưới mái trường (冖) tiếp thu 3 tia tri thức.',
    art: 'study',
    ex: [
      { w: '学生', r: 'がくせい', m: 'học sinh, sinh viên', sj: 'この学校には学生が多いです。', sv: 'Trường này có rất nhiều học sinh.' },
      { w: '学校', r: 'がっこう', m: 'trường học', sj: '八時に学校へ行きます。', sv: '8 giờ tôi đi đến trường.' },
      { w: '大学', r: 'だいがく', m: 'đại học', sj: '兄は東京の大学にいます。', sv: 'Anh trai tôi đang học đại học ở Tokyo.' },
    ],
  },
  {
    id: 83, g: 8, k: '校', hv: 'HIỆU', mean: 'Trường học', s: 10, rad: 'Mộc (木)',
    kun: '—', on: 'コウ',
    tip: 'Bộ Mộc 木 bên trái → chữ Giao 交 (giao lưu) bên phải.',
    mem: 'Ngôi trường gỗ (木) nơi thầy trò gặp gỡ, giao lưu (交) học tập.',
    art: 'school',
    ex: [
      { w: '学校', r: 'がっこう', m: 'trường học', sj: '学校は家の近くにあります。', sv: 'Trường học ở gần nhà tôi.' },
      { w: '高校', r: 'こうこう', m: 'trường cấp 3', sj: '高校の友達と会いました。', sv: 'Tôi đã gặp bạn thời cấp 3.' },
      { w: '校長', r: 'こうちょう', m: 'hiệu trưởng', sj: '校長先生が話しています。', sv: 'Thầy hiệu trưởng đang phát biểu.' },
    ],
  },
  {
    id: 84, g: 8, k: '語', hv: 'NGỮ', mean: 'Ngôn ngữ / Tiếng', s: 14, rad: 'Ngôn (言)',
    kun: 'かた・る', on: 'ゴ',
    tip: 'Bộ Ngôn 言 bên trái → chữ Ngũ 五 (5) trên chữ Khẩu 口 (miệng) bên phải.',
    mem: 'Năm (五) cái miệng (口) cùng nói lời (言) — tạo nên ngôn ngữ.',
    art: 'language',
    ex: [
      { w: '日本語', r: 'にほんご', m: 'tiếng Nhật', sj: '日本語はとても面白いです。', sv: 'Tiếng Nhật rất thú vị.' },
      { w: '英語', r: 'えいご', m: 'tiếng Anh', sj: '彼女は英語が上手です。', sv: 'Cô ấy giỏi tiếng Anh.' },
      { w: '外国語', r: 'がいこくご', m: 'ngoại ngữ', sj: '大学で外国語を勉強します。', sv: 'Tôi học ngoại ngữ ở đại học.' },
    ],
  },
  {
    id: 85, g: 8, k: '本', hv: 'BẢN', mean: 'Sách / Gốc rễ / Nhật Bản', s: 5, rad: 'Mộc (木)',
    kun: 'もと', on: 'ホン',
    tip: 'Viết chữ Mộc 木 (cây) trước → thêm 1 nét gạch ngang đánh dấu gốc rễ.',
    mem: 'Gạch ngang đánh dấu phần gốc rễ của cây (木) — sách là gốc của tri thức.',
    art: 'book',
    ex: [
      { w: '本', r: 'ほん', m: 'quyển sách', sj: 'この本はとても分かりやすいです。', sv: 'Cuốn sách này rất dễ hiểu.' },
      { w: '日本', r: 'にほん', m: 'Nhật Bản', sj: '来年、日本へ留学します。', sv: 'Năm sau tôi đi du học Nhật Bản.' },
      { w: '本屋', r: 'ほんや', m: 'hiệu sách', sj: '本屋で日本語の辞書を買いました。', sv: 'Tôi đã mua từ điển tiếng Nhật ở hiệu sách.' },
    ],
  },
];

// Build lookup map of kanji -> hanviet for automatic compound breakdowns
const KANJI_HV_MAP: Record<string, string> = {};
RAW_85_KANJI.forEach((item) => {
  KANJI_HV_MAP[item.k] = item.hv;
});

function buildBreakdown(word: string, primaryKanji: string, primaryHv: string): string {
  const parts: string[] = [];
  for (const ch of Array.from(word)) {
    if (KANJI_HV_MAP[ch]) {
      parts.push(`${ch} (${KANJI_HV_MAP[ch]})`);
    }
  }
  if (parts.length > 0) return parts.join(' + ');
  return `${primaryKanji} (${primaryHv})`;
}

export const KANJI_N5_DATA: KanjiItem[] = RAW_85_KANJI.map((raw) => ({
  id: raw.id,
  topicId: raw.g,
  kanji: raw.k,
  hanviet: raw.hv,
  meaning: raw.mean,
  strokes: raw.s,
  radical: raw.rad,
  kun: raw.kun,
  on: raw.on,
  strokeTip: raw.tip,
  mnemonic: raw.mem,
  art: raw.art,
  vocabItems: raw.ex.map((ex, exIdx) => ({
    id: `k85-${raw.id}-v${exIdx + 1}`,
    word: ex.w,
    reading: ex.r,
    meaning: ex.m,
    sentenceJp: ex.sj || `${ex.w}（${ex.r}）を使います。`,
    sentenceVi: ex.sv || `Sử dụng từ "${ex.m}".`,
    breakdown: buildBreakdown(ex.w, raw.k, raw.hv),
  })),
}));

export interface FlattenedVocabItem extends KanjiVocabItem {
  parentKanjiId: number;
  parentKanji: string;
  parentHanviet: string;
  topicId: number;
}

export const ALL_KANJI_N5_VOCAB: FlattenedVocabItem[] = KANJI_N5_DATA.flatMap((k) =>
  k.vocabItems.map((v) => ({
    ...v,
    parentKanjiId: k.id,
    parentKanji: k.kanji,
    parentHanviet: k.hanviet,
    topicId: k.topicId,
  }))
);

// ============================================================================
// 15 CURATED CONFUSABLE CLUSTERS STRICTLY FROM THE 85 CORE N5 KANJI
// ============================================================================
export const CONFUSABLE_KANJI_CLUSTERS: ConfusableCluster[] = [
  {
    id: 'c-1',
    title: 'Nhóm 01 · 人 (Nhân) · 八 (Bát) · 大 (Đại) · 天 (Thiên)',
    summaryTip: 'Nhìn phần đỉnh và số nét ngang: 2 nét chụm là Người (人), tách rời đỉnh là Tám (八), 1 ngang là To (大), 2 ngang trên đầu là Trời (天).',
    members: [
      { kanji: '人', hanviet: 'NHÂN', meaning: 'Con người', keyFeature: 'Nét mác phải tựa vào thân nét phẩy trái như hai chân bước đi', sampleWord: '日本人 (にほんじん) – Người Nhật' },
      { kanji: '八', hanviet: 'BÁT', meaning: 'Số tám', keyFeature: 'Hai nét tách rời hẳn ở đỉnh, mở rộng ra hai bên', sampleWord: '八月 (はちがつ) – Tháng Tám' },
      { kanji: '大', hanviet: 'ĐẠI', meaning: 'To lớn', keyFeature: 'Chữ 人 dang rộng tay bằng 1 nét ngang ở giữa', sampleWord: '大学 (だいがく) – Đại học' },
      { kanji: '天', hanviet: 'THIÊN', meaning: 'Trời', keyFeature: 'Trên đầu chữ 大 có thêm 1 nét ngang chỉ bầu trời', sampleWord: '天気 (てんき) – Thời tiết' },
    ],
  },
  {
    id: 'c-2',
    title: 'Nhóm 02 · 十 (Thập) · 千 (Thiên) · 土 (Thổ) · 上 (Thượng) · 下 (Hạ)',
    summaryTip: 'Soi nét ngang dài và hướng chỉ: Dấu cộng (十), thêm phẩy đỉnh là Nghìn (千), ngang đáy dài là Đất (土), ngang đáy chỉ lên (上), ngang đỉnh chỉ xuống (下).',
    members: [
      { kanji: '十', hanviet: 'THẬP', meaning: 'Số mười', keyFeature: 'Chỉ gồm 1 nét ngang + 1 nét sổ cắt giữa như dấu cộng', sampleWord: '十分 (じゅっぷん) – 10 phút' },
      { kanji: '千', hanviet: 'THIÊN', meaning: 'Một nghìn', keyFeature: 'Chữ 十 đội thêm 1 nét phẩy nghiêng trên đỉnh', sampleWord: '千円 (せんえん) – 1.000 yên' },
      { kanji: '土', hanviet: 'THỔ', meaning: 'Đất', keyFeature: 'Ngang trên ngắn, ngang đáy dài phẳng như mặt đất', sampleWord: '土曜日 (どようび) – Thứ Bảy' },
      { kanji: '上', hanviet: 'THƯỢNG', meaning: 'Trên / Lên', keyFeature: 'Cọc chỉ lên nằm phía trên nét ngang đáy', sampleWord: '上手 (じょうず) – Giỏi' },
      { kanji: '下', hanviet: 'HẠ', meaning: 'Dưới / Xuống', keyFeature: 'Cọc và chấm rủ xuống phía dưới nét ngang trên', sampleWord: '下手 (へた) – Kém' },
    ],
  },
  {
    id: 'c-3',
    title: 'Nhóm 03 · 日 (Nhật) · 目 (Mục) · 白 (Bạch) · 百 (Bách) · 田 (Điền)',
    summaryTip: 'Đếm số nét bên trong khung vuông và phần đỉnh: 1 ngang là Nhật (日), 2 ngang là Mắt (目), phẩy đỉnh là Trắng (白), thêm ngang đầu là Trăm (百), dấu cộng trong là Ruộng (田).',
    members: [
      { kanji: '日', hanviet: 'NHẬT', meaning: 'Mặt trời / Ngày', keyFeature: 'Khung chữ nhật đứng, chỉ có 1 nét ngang ở giữa', sampleWord: '毎日 (まいにち) – Mỗi ngày' },
      { kanji: '目', hanviet: 'MỤC', meaning: 'Con mắt', keyFeature: 'Khung hẹp cao hơn, có tới 2 nét ngang ở giữa (con ngươi)', sampleWord: '目的 (もくてき) – Mục đích' },
      { kanji: '白', hanviet: 'BẠCH', meaning: 'Màu trắng', keyFeature: 'Chữ 日 có thêm 1 tia phẩy nhỏ trên đỉnh', sampleWord: '白い (しろい) – Trắng' },
      { kanji: '百', hanviet: 'BÁCH', meaning: 'Một trăm', keyFeature: 'Chữ 一 (một) đè lên đầu chữ 白 (trắng)', sampleWord: '百円 (ひゃくえん) – 100 yên' },
      { kanji: '田', hanviet: 'ĐIỀN', meaning: 'Ruộng lúa', keyFeature: 'Khung vuông rộng chia thành 4 ô thửa ruộng bằng dấu +', sampleWord: '田んぼ (たんぼ) – Ruộng lúa' },
    ],
  },
  {
    id: 'c-4',
    title: 'Nhóm 04 · 木 (Mộc) · 本 (Bản) · 休 (Hưu) · 来 (Lai) · 東 (Đông)',
    summaryTip: 'Tất cả đều xây từ gốc chữ Mộc (木): gốc trơn là Cây (木), gạch dưới gốc là Sách (本), thêm người 亻 tựa vào là Nghỉ (休), thêm 2 hạt lúa là Đến (来), lồng mặt trời 日 là Đông (東).',
    members: [
      { kanji: '木', hanviet: 'MỘC', meaning: 'Cây / Gỗ', keyFeature: 'Cây nguyên bản 4 nét, không có thêm nét phụ ở thân', sampleWord: '木曜日 (もくようび) – Thứ Năm' },
      { kanji: '本', hanviet: 'BẢN', meaning: 'Sách / Gốc rễ', keyFeature: 'Có thêm 1 gạch ngang ngắn đánh dấu phần gốc cây', sampleWord: '日本 (にほん) – Nhật Bản' },
      { kanji: '休', hanviet: 'HƯU', meaning: 'Nghỉ ngơi', keyFeature: 'Bộ Nhân đứng 亻 bên trái tựa vào cây 木 bên phải', sampleWord: '休み (やすみ) – Ngày nghỉ' },
      { kanji: '来', hanviet: 'LAI', meaning: 'Đến', keyFeature: 'Nét ngang trên cùng và 2 chấm hạt lúa kẹp hai bên thân cây', sampleWord: '来年 (らいねん) – Năm sau' },
      { kanji: '東', hanviet: 'ĐÔNG', meaning: 'Phía Đông', keyFeature: 'Mặt trời 日 lồng giữa thân cây 木', sampleWord: '東京 (とうきょう) – Tokyo' },
    ],
  },
  {
    id: 'c-5',
    title: 'Nhóm 05 · 左 (Tả) · 右 (Hữu) · 友 (Hữu)',
    summaryTip: 'Nhìn phần lõi bên trong chữ ナ: bên trái cầm thước thợ 工 (左), bên phải đưa lên miệng 口 (右), bạn bè nắm bàn tay 又 (友).',
    members: [
      { kanji: '左', hanviet: 'TẢ', meaning: 'Bên trái', keyFeature: 'Bên trong có chữ Công (工) — nhớ "tay trái cầm công cụ"', sampleWord: '左手 (ひだりて) – Tay trái' },
      { kanji: '右', hanviet: 'HỮU', meaning: 'Bên phải', keyFeature: 'Bên trong có chữ Khẩu (口) — nhớ "tay phải đưa đồ vào miệng"', sampleWord: '右手 (みぎて) – Tay phải' },
      { kanji: '友', hanviet: 'HỮU', meaning: 'Bạn bè', keyFeature: 'Bên trong có bộ Hựu (又 - bàn tay) — hai tay bắt chặt tình bạn', sampleWord: '友達 (ともだち) – Bạn bè' },
    ],
  },
  {
    id: 'c-6',
    title: 'Nhóm 06 · 小 (Tiểu) · 少 (Thiểu) · 水 (Thủy) · 火 (Hỏa)',
    summaryTip: 'Phân biệt phần đáy và nét cắt: Nhỏ đứng thẳng (小), cắt xiên đáy thành Ít (少), nét giữa có sóng hai bên là Nước (水), chữ 人 ở giữa là Lửa (火).',
    members: [
      { kanji: '小', hanviet: 'TIỂU', meaning: 'Nhỏ bé', keyFeature: 'Nét sổ móc giữa + 2 chấm đối xứng cân bằng', sampleWord: '小さい (ちいさい) – Nhỏ' },
      { kanji: '少', hanviet: 'THIỂU', meaning: 'Ít / Thiếu', keyFeature: 'Chữ 小 bị chém thêm 1 nét phẩy dài quét từ phải xuống trái', sampleWord: '少し (すこし) – Một chút' },
      { kanji: '水', hanviet: 'THỦY', meaning: 'Nước', keyFeature: 'Trục sổ móc ở giữa, bên trái là nét gập, bên phải 2 nét phẩy mác', sampleWord: 'お水 (おみず) – Nước uống' },
      { kanji: '火', hanviet: 'HỎA', meaning: 'Lửa', keyFeature: 'Chính giữa là chữ 人 (không sổ thẳng), hai tia lửa đối xứng trên cao', sampleWord: '花火 (はなび) – Pháo hoa' },
    ],
  },
  {
    id: 'c-7',
    title: 'Nhóm 07 · 先 (Tiên) · 生 (Sinh) · 年 (Niên) · 半 (Bán)',
    summaryTip: 'Chú ý phần chân chữ: đôi chân 儿 bước đi là Trước (先), đứng vững trên mặt đất 土 là Sống (生), sổ xuyên dài xuống đáy là Năm (年) và Một nửa (半).',
    members: [
      { kanji: '先', hanviet: 'TIÊN', meaning: 'Trước', keyFeature: 'Dưới chân có đôi chân 儿 đang bước đi lên trước', sampleWord: '先生 (せんせい) – Giáo viên' },
      { kanji: '生', hanviet: 'SINH', meaning: 'Sống / Sinh ra', keyFeature: 'Nét ngang đáy dài bằng phẳng, không có chân tách đôi', sampleWord: '学生 (がくせい) – Học sinh' },
      { kanji: '年', hanviet: 'NIÊN', meaning: 'Năm', keyFeature: 'Phẩy + ngang ở đỉnh, sổ thẳng dài xuyên hết xuống dưới cùng', sampleWord: '今年 (ことし) – Năm nay' },
      { kanji: '半', hanviet: 'BÁN', meaning: 'Một nửa', keyFeature: '2 chấm đối xứng ở trên đỉnh + 2 ngang + sổ giữa chia đôi cân xứng', sampleWord: '半分 (はんぶん) – Một nửa' },
    ],
  },
  {
    id: 'c-8',
    title: 'Nhóm 08 · 今 (Kim) · 金 (Kim) · 食 (Thực) · 飲 (Ẩm)',
    summaryTip: 'Nhóm mái nhà 人 ở trên: Mái nhỏ đơn giản là Bây giờ (今), hai chấm vàng dưới mái là Tiền/Vàng (金), dưới mái là 良 là Ăn (食), bộ Thực 飠 + người há miệng 欠 là Uống (飲).',
    members: [
      { kanji: '今', hanviet: 'KIM', meaning: 'Bây giờ', keyFeature: 'Chỉ 4 nét gọn: mái 人 + chấm + nét ngang gập phẩy', sampleWord: '今日 (きょう) – Hôm nay' },
      { kanji: '金', hanviet: 'KIM', meaning: 'Vàng / Tiền', keyFeature: 'Dưới mái 人 là chữ Vương 王 có thêm 2 chấm vàng hai bên', sampleWord: 'お金 (おかね) – Tiền' },
      { kanji: '食', hanviet: 'THỰC', meaning: 'Ăn', keyFeature: 'Mái 人 che trên chữ 良 (ngon lành)', sampleWord: '食べる (たべる) – Ăn' },
      { kanji: '飲', hanviet: 'ẨM', meaning: 'Uống', keyFeature: 'Cấu trúc trái-phải: bộ Thực 飠 bên trái + người há miệng 欠 bên phải', sampleWord: '飲む (のむ) – Uống' },
    ],
  },
  {
    id: 'c-9',
    title: 'Nhóm 09 · 見 (Kiến) · 買 (Mãi)',
    summaryTip: 'Cả hai đều có bộ Mục 目 ở thân, chỉ khác đầu và chân: Mắt 目 + hai chân 儿 là Nhìn (見); lưới 罒 trên đầu + vỏ sò 貝 (có 2 chấm chân) là Mua (買).',
    members: [
      { kanji: '見', hanviet: 'KIẾN', meaning: 'Nhìn / Xem', keyFeature: 'Đầu trơn (chữ 目 ở trên cùng) + hai chân cong 儿 bước đi', sampleWord: '見る (みる) – Xem, nhìn' },
      { kanji: '買', hanviet: 'MÃI', meaning: 'Mua', keyFeature: 'Đội giỏ lưới 罒 trên đầu + chữ Bối 貝 (tiền) ở dưới', sampleWord: '買う (かう) – Mua' },
    ],
  },
  {
    id: 'c-10',
    title: 'Nhóm 10 · 読 (Độc) · 話 (Thoại) · 語 (Ngữ)',
    summaryTip: 'Cả 3 đều mang bộ Ngôn 言 bên trái — nhìn bộ bên phải để phân biệt: 売 (bán sách) là Đọc (読), 舌 (cái lưỡi) là Nói (話), 五+口 (năm miệng) là Ngôn ngữ (語).',
    members: [
      { kanji: '読', hanviet: 'ĐỘC', meaning: 'Đọc', keyFeature: 'Bên phải là chữ 売 (sĩ 士 + mái 冖 + chân 儿)', sampleWord: '読む (よむ) – Đọc' },
      { kanji: '話', hanviet: 'THOẠI', meaning: 'Nói chuyện', keyFeature: 'Bên phải là chữ Thiệt 舌 (千 trên 口 - cái lưỡi)', sampleWord: '電話 (でんわ) – Điện thoại' },
      { kanji: '語', hanviet: 'NGỮ', meaning: 'Ngôn ngữ', keyFeature: 'Bên phải là 五 (5) chồng trên 口 (miệng)', sampleWord: '日本語 (にほんご) – Tiếng Nhật' },
    ],
  },
  {
    id: 'c-11',
    title: 'Nhóm 11 · 四 (Tứ) · 西 (Tây) · 南 (Nam) · 北 (Bắc)',
    summaryTip: 'Bốn và Tây cực dễ nhầm: Số 4 (四) không có ngang nhô đầu, còn Tây (西) có nét ngang dài chìa rộng trên mái khung hộp!',
    members: [
      { kanji: '四', hanviet: 'TỨ', meaning: 'Số bốn', keyFeature: 'Đỉnh khung bằng phẳng không có nét ngang nhô ra', sampleWord: '四月 (しがつ) – Tháng Tư' },
      { kanji: '西', hanviet: 'TÂY', meaning: 'Phía Tây', keyFeature: 'Có 1 nét ngang dài phủ rộng lên trên khung vuông', sampleWord: '西口 (にしぐち) – Cửa Tây' },
      { kanji: '南', hanviet: 'NAM', meaning: 'Phía Nam', keyFeature: 'Chữ Thập 十 đội trên ngôi nhà 冂 chứa chữ 羊 rút gọn', sampleWord: '南口 (みなみぐち) – Cửa Nam' },
      { kanji: '北', hanviet: 'BẮC', meaning: 'Phía Bắc', keyFeature: 'Hai phần quay lưng vào nhau ở giữa, bên phải là chữ 匕', sampleWord: '北海道 (ほっかいどう) – Hokkaido' },
    ],
  },
  {
    id: 'c-12',
    title: 'Nhóm 12 · 母 (Mẫu) · 毎 (Mỗi) · 女 (Nữ) · 安 (An)',
    summaryTip: 'Mẹ (母) đội thêm mũ 𠂉 trên đầu thành Mỗi ngày (毎); Phụ nữ (女) vào dưới mái nhà 宀 thành Yên bình / Rẻ (安).',
    members: [
      { kanji: '母', hanviet: 'MẪU', meaning: 'Mẹ', keyFeature: 'Khung tròn 2 chấm bên trong + 1 gạch ngang cắt xuyên', sampleWord: 'お母さん (おかあさん) – Mẹ' },
      { kanji: '毎', hanviet: 'MỖI', meaning: 'Mỗi / Hằng', keyFeature: 'Chính là chữ 母 đội thêm mái phẩy-ngang 𠂉 ở trên', sampleWord: '毎日 (まいにち) – Mỗi ngày' },
      { kanji: '女', hanviet: 'NỮ', meaning: 'Phụ nữ', keyFeature: '3 nét uốn lượn dáng người phụ nữ quỳ', sampleWord: '女の人 (おんなのひと) – Phụ nữ' },
      { kanji: '安', hanviet: 'AN', meaning: 'Rẻ / Yên bình', keyFeature: 'Mái nhà Miên 宀 che phủ chữ 女 bên dưới', sampleWord: '安い (やすい) – Rẻ' },
    ],
  },
  {
    id: 'c-13',
    title: 'Nhóm 13 · 行 (Hành) · 後 (Hậu) · 前 (Tiền)',
    summaryTip: 'Phân biệt bộ Xích 彳 bên trái: 行 gọn gàng với 2 ngang + sổ móc bên phải; 後 có cuộn dây 幺 + chân 夂; 前 có mặt trăng 月 + dao 刂.',
    members: [
      { kanji: '行', hanviet: 'HÀNH', meaning: 'Đi', keyFeature: 'Bộ 彳 bên trái + 2 ngang và 1 sổ móc đơn giản bên phải', sampleWord: '行く (いく) – Đi' },
      { kanji: '後', hanviet: 'HẬU', meaning: 'Phía sau', keyFeature: 'Bộ 彳 bên trái + cuộn dây 幺 trên chân bước chậm 夂', sampleWord: '後ろ (うしろ) – Phía sau' },
      { kanji: '前', hanviet: 'TIỀN', meaning: 'Phía trước', keyFeature: '2 sừng chấm trên mái + chữ 月 (trái) và dao 刂 (phải)', sampleWord: '名前 (なまえ) – Tên' },
    ],
  },
  {
    id: 'c-14',
    title: 'Nhóm 14 · 聞 (Văn) · 書 (Thư) · 時 (Thời) · 高 (Cao)',
    summaryTip: 'Nhóm chữ nhiều nét (10–14 nét): Cổng 門 kẹp tai 耳 là Nghe (聞), tay bút 聿 trên trang giấy 日 là Viết (書), Mặt trời 日 cạnh chùa 寺 là Giờ (時), tháp 2 tầng là Cao (高).',
    members: [
      { kanji: '聞', hanviet: 'VĂN', meaning: 'Nghe / Hỏi', keyFeature: 'Khung cổng 門 bao bọc chữ Nhĩ 耳 (tai) ở chính giữa', sampleWord: '聞く (きく) – Nghe, hỏi' },
      { kanji: '書', hanviet: 'THƯ', meaning: 'Viết / Sách', keyFeature: 'Nhiều nét ngang chồng phía trên (bút 聿) + chữ 日 ở đáy', sampleWord: '書く (かく) – Viết' },
      { kanji: '時', hanviet: 'THỜI', meaning: 'Giờ / Thời gian', keyFeature: 'Cấu trúc trái-phải: bộ Nhật 日 + chữ Tự 寺 (土 trên 寸)', sampleWord: '時間 (じかん) – Thời gian' },
      { kanji: '高', hanviet: 'CAO', meaning: 'Cao / Đắt', keyFeature: 'Mái nhọn 亠 + hai tầng cửa sổ 口 xếp dọc', sampleWord: '高い (たかい) – Cao, đắt' },
    ],
  },
  {
    id: 'c-15',
    title: 'Nhóm 15 · 山 (Sơn) · 川 (Xuyên) · 三 (Tam) · 口 (Khẩu) · 円 (Viên)',
    summaryTip: 'Các chữ tượng hình cực ngắn (3–4 nét): 3 đỉnh nối đáy là Núi (山), 3 dòng dọc rời là Sông (川), 3 gạch ngang là Ba (三), hộp kín là Miệng (口), khung có vách chữ T là Yên (円).',
    members: [
      { kanji: '山', hanviet: 'SƠN', meaning: 'Ngọn núi', keyFeature: '3 nét dọc nối liền bởi 1 nét đáy nằm ngang', sampleWord: '富士山 (ふじさん) – Núi Phú Sĩ' },
      { kanji: '川', hanviet: 'XUYÊN', meaning: 'Dòng sông', keyFeature: '3 nét dọc chảy song song tách rời nhau hoàn toàn', sampleWord: '川 (かわ) – Con sông' },
      { kanji: '三', hanviet: 'TAM', meaning: 'Số ba', keyFeature: '3 nét nằm ngang song song (nét giữa ngắn nhất)', sampleWord: '三つ (みっつ) – Ba cái' },
      { kanji: '円', hanviet: 'VIÊN', meaning: 'Đồng Yên', keyFeature: 'Khung 冂 hở đáy, bên trong có chữ T chia đôi phía trên', sampleWord: '千円 (せんえん) – 1.000 yên' },
    ],
  },
];
