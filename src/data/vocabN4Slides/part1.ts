import type { N5VocabSlideLesson } from "../vocabN5SlideData";

export const N4_VOCAB_SLIDE_PART1: N5VocabSlideLesson[] = [
  {
    num: 26,
    title_jp: "第26課・ことば",
    title_vi: "Bài 26: Hỏi lý do (~んです), Phân loại rác & Khám phá Vũ trụ",
    theme: {"accent":"#4F46E5","accent2":"#06B6D4","bg":"#EEF2FF","soft":"#E0E7FF"},
    groups: [
      {
        name: "Động từ trọng tâm (Phần 1)",
        icon: "🔍",
        desc: "Xem/kiểm tra, khám bệnh, tìm kiếm, tìm đồ mất, trễ giờ, kịp giờ",
        words: [
          {"jp":"みます","kanji":"見ます","pos":"v","vi":"Xem, kiểm tra, xem xét","icon":"👀","img":"l26_g0_w0","ex_jp":"ちょっと<ruby>見<rt>み</rt></ruby>ていただけませんか。","ex_vi":"Anh/chị có thể xem giúp tôi một chút được không?"},
          {"jp":"みます","kanji":"診ます","pos":"v","vi":"Khám bệnh (bác sĩ khám)","icon":"🩺","img":"l26_g0_w1","ex_jp":"<ruby>医者<rt>いしゃ</rt></ruby>に<ruby>診<rt>み</rt></ruby>てもらいました。","ex_vi":"Tôi đã được bác sĩ khám bệnh."},
          {"jp":"さがします","kanji":"探します","pos":"v","vi":"Tìm kiếm (cái muốn có)","icon":"🔎","img":"l26_g0_w2","ex_jp":"<ruby>新<rt>あたら</rt></ruby>しいアパートを<ruby>探<rt>さが</rt></ruby>しています。","ex_vi":"Tôi đang tìm một căn hộ mới."},
          {"jp":"さがします","kanji":"捜します","pos":"v","vi":"Tìm kiếm (đồ bị mất, người lạc)","icon":"🕵️","img":"l26_g0_w3","ex_jp":"なくした<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>捜<rt>さが</rt></ruby>しています。","ex_vi":"Tôi đang tìm chiếc chìa khóa bị mất."},
          {"jp":"おくれます","kanji":"遅れます","pos":"v","vi":"Trễ, muộn [giờ]","icon":"⏰","img":"l26_g0_w4","ex_jp":"バスが<ruby>遅<rt>おく</rt></ruby>れて、<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>遅<rt>おく</rt></ruby>れました。","ex_vi":"Xe buýt đến muộn nên tôi bị trễ cuộc họp."},
          {"jp":"まにあいます","kanji":"間に合います","pos":"v","vi":"Kịp [giờ, tàu, hẹn]","icon":"🏃","img":"l26_g0_w5","ex_jp":"<ruby>急<rt>いそ</rt></ruby>げば、<ruby>電車<rt>でんしゃ</rt></ruby>に<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>います。","ex_vi":"Nếu vội thì sẽ kịp chuyến tàu."}
        ]
      },
      {
        name: "Động từ & Trạng thái cơ thể",
        icon: "💪",
        desc: "Làm, nhặt, liên lạc, khỏe trong người, mệt trong người, khác/sai",
        words: [
          {"jp":"やります","kanji":"","pos":"v","vi":"Làm, thực hiện","icon":"✊","img":"l26_g1_w0","ex_jp":"<ruby>明日<rt>あした</rt></ruby>は<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>宿題<rt>しゅくだい</rt></ruby>をやります。","ex_vi":"Ngày mai tôi sẽ làm bài tập tiếng Nhật."},
          {"jp":"ひろいます","kanji":"拾います","pos":"v","vi":"Nhặt, lượm","icon":"🤲","img":"l26_g1_w1","ex_jp":"<ruby>道<rt>みち</rt></ruby>で<ruby>財布<rt>さいふ</rt></ruby>を<ruby>拾<rt>ひろ</rt></ruby>いました。","ex_vi":"Tôi đã nhặt được chiếc ví trên đường."},
          {"jp":"れんらくします","kanji":"連絡します","pos":"v","vi":"Liên lạc, báo tin","icon":"📱","img":"l26_g1_w2","ex_jp":"<ruby>着<rt>つ</rt></ruby>いたら、すぐ<ruby>連絡<rt>れんらく</rt></ruby>してください。","ex_vi":"Khi nào đến nơi hãy liên lạc ngay nhé."},
          {"jp":"きぶんがいい","kanji":"気分がいい","pos":"adj","vi":"Cảm thấy khỏe, dễ chịu","icon":"😊","img":"l26_g1_w3","ex_jp":"<ruby>薬<rt>くすり</rt></ruby>を<ruby>飲<rt>の</rt></ruby>んで、<ruby>気分<rt>きぶん</rt></ruby>がよくなりました。","ex_vi":"Uống thuốc xong tôi thấy trong người dễ chịu hơn rồi."},
          {"jp":"きぶんがわるい","kanji":"気分が悪い","pos":"adj","vi":"Cảm thấy mệt, khó chịu","icon":"🤒","img":"l26_g1_w4","ex_jp":"ちょっと<ruby>気分<rt>きぶん</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>いので、<ruby>休<rt>やす</rt></ruby>みます。","ex_vi":"Trong người hơi khó chịu nên tôi xin phép nghỉ."},
          {"jp":"ちがいます","kanji":"違います","pos":"v","vi":"Khác, không phải, sai","icon":"❌","img":"l26_g1_w5","ex_jp":"いいえ、<ruby>違<rt>ちが</rt></ruby>います。それは<ruby>私<rt>わたし</rt></ruby>のじゃありません。","ex_vi":"Không phải đâu. Cái đó không phải của tôi."}
        ]
      },
      {
        name: "Sự kiện, Địa điểm & Đời sống",
        icon: "🎪",
        desc: "Hội thao, múa Bon, chợ trời, địa điểm, tình nguyện viên, cái ví",
        words: [
          {"jp":"うんどうかい","kanji":"運動会","pos":"n","vi":"Hội thi thể thao","icon":"🏅","img":"l26_g2_w0","ex_jp":"<ruby>来週<rt>らいしゅう</rt></ruby>の<ruby>日曜日<rt>にちようび</rt></ruby>、<ruby>学校<rt>がっこう</rt></ruby>で<ruby>運動会<rt>うんどうかい</rt></ruby>があります。","ex_vi":"Chủ nhật tuần sau ở trường có hội thi thể thao."},
          {"jp":"ぼんおどり","kanji":"盆踊り","pos":"n","vi":"Lễ hội múa Bon (mùa hè)","icon":"🏮","img":"l26_g2_w1","ex_jp":"<ruby>夏<rt>なつ</rt></ruby>にみんなで<ruby>盆踊<rt>ぼんおど</rt></ruby>りを<ruby>見<rt>み</rt></ruby>に<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Mùa hè mọi người cùng đi xem lễ hội múa Bon."},
          {"jp":"フリーマーケット","kanji":"","pos":"n","vi":"Chợ trời, chợ đồ cũ","icon":"🛍️","img":"l26_g2_w2","ex_jp":"<ruby>公園<rt>こうえん</rt></ruby>のフリーマーケットで<ruby>服<rt>ふく</rt></ruby>を<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Tôi đã mua quần áo ở chợ trời trong công viên."},
          {"jp":"ばしょ","kanji":"場所","pos":"n","vi":"Địa điểm, nơi chốn","icon":"📍","img":"l26_g2_w3","ex_jp":"パーティーの<ruby>場所<rt>ばしょ</rt></ruby>はどこですか。","ex_vi":"Địa điểm tổ chức bữa tiệc ở đâu vậy?"},
          {"jp":"ボランティア","kanji":"","pos":"n","vi":"Tình nguyện viên, hoạt động tình nguyện","icon":"🤝","img":"l26_g2_w4","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>にボランティアに<ruby>参加<rt>さんか</rt></ruby>します。","ex_vi":"Cuối tuần tôi tham gia hoạt động tình nguyện."},
          {"jp":"さいふ","kanji":"財布","pos":"n","vi":"Cái ví tiền","icon":"👛","img":"l26_g2_w5","ex_jp":"<ruby>電車<rt>でんしゃ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>財布<rt>さいふ</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れました。","ex_vi":"Tôi đã để quên ví trên tàu điện."}
        ]
      },
      {
        name: "Đời sống, Thời gian & Phương ngữ",
        icon: "🏛️",
        desc: "Rác, Tòa nhà Quốc hội, ngày thường, tiếng địa phương, lần tới, khá",
        words: [
          {"jp":"ごみ","kanji":"","pos":"n","vi":"Rác","icon":"🗑️","img":"l26_g3_w0","ex_jp":"ここにごみを<ruby>捨<rt>す</rt></ruby>てないでください。","ex_vi":"Xin đừng vứt rác ở đây."},
          {"jp":"こっかいぎじどう","kanji":"国会議事堂","pos":"n","vi":"Tòa nhà Quốc hội (Nhật Bản)","icon":"🏛️","img":"l26_g3_w1","ex_jp":"<ruby>東京<rt>とうきょう</rt></ruby>で<ruby>国会議事堂<rt>こっかいぎじどう</rt></ruby>を<ruby>見学<rt>けんがく</rt></ruby>しました。","ex_vi":"Tôi đã tham quan Tòa nhà Quốc hội ở Tokyo."},
          {"jp":"へいじつ","kanji":"平日","pos":"n","vi":"Ngày thường (thứ 2 – thứ 6)","icon":"📅","img":"l26_g3_w2","ex_jp":"<ruby>平日<rt>へいじつ</rt></ruby>は<ruby>仕事<rt>しごと</rt></ruby>で<ruby>忙<rt>いそが</rt></ruby>しいです。","ex_vi":"Ngày thường tôi rất bận công việc."},
          {"jp":"～べん","kanji":"～弁","pos":"n","vi":"Tiếng địa phương ~ (VD: 関西弁)","icon":"🗣️","img":"l26_g3_w3","ex_jp":"<ruby>大阪<rt>おおさか</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>は<ruby>大阪弁<rt>おおさかべん</rt></ruby>で<ruby>話<rt>はな</rt></ruby>します。","ex_vi":"Người Osaka nói chuyện bằng phương ngữ Osaka."},
          {"jp":"こんど","kanji":"今度","pos":"adv","vi":"Lần tới, dịp tới","icon":"🗓️","img":"l26_g3_w4","ex_jp":"<ruby>今度<rt>こんど</rt></ruby>の<ruby>日曜日<rt>にちようび</rt></ruby>、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>食事<rt>しょくじ</rt></ruby>しませんか。","ex_vi":"Chủ nhật tới mình cùng đi ăn nhé?"},
          {"jp":"ずいぶん","kanji":"","pos":"adv","vi":"Khá, tương đối, rất nhiều","icon":"😮","img":"l26_g3_w5","ex_jp":"<ruby>日本語<rt>にほんご</rt></ruby>がずいぶん<ruby>上手<rt>じょうず</rt></ruby>になりましたね。","ex_vi":"Tiếng Nhật của bạn đã giỏi lên khá nhiều rồi đấy."}
        ]
      },
      {
        name: "Phó từ & Từ chỉ định mở rộng",
        icon: "🌐",
        desc: "Trực tiếp, lúc nào cũng, ở đâu cũng, ai cũng, cái gì cũng, ~ như thế này",
        words: [
          {"jp":"ちょくせつ","kanji":"直接","pos":"adv","vi":"Trực tiếp","icon":"➡️","img":"l26_g4_w0","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>に<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>質問<rt>しつもん</rt></ruby>しました。","ex_vi":"Tôi đã hỏi trực tiếp thầy giáo."},
          {"jp":"いつでも","kanji":"","pos":"adv","vi":"Lúc nào cũng, bất cứ khi nào","icon":"🕐","img":"l26_g4_w1","ex_jp":"<ruby>質問<rt>しつもん</rt></ruby>があったら、いつでも<ruby>聞<rt>き</rt></ruby>いてください。","ex_vi":"Nếu có câu hỏi thì lúc nào cũng cứ hỏi nhé."},
          {"jp":"どこでも","kanji":"","pos":"adv","vi":"Ở đâu cũng, bất cứ nơi đâu","icon":"🗺️","img":"l26_g4_w2","ex_jp":"このカードはどこでも<ruby>使<rt>つか</rt></ruby>えます。","ex_vi":"Chiếc thẻ này có thể dùng ở bất cứ đâu."},
          {"jp":"だれでも","kanji":"","pos":"adv","vi":"Ai cũng, bất cứ ai","icon":"👥","img":"l26_g4_w3","ex_jp":"この<ruby>公園<rt>こうえん</rt></ruby>はだれでも<ruby>入<rt>はい</rt></ruby>れます。","ex_vi":"Công viên này ai cũng có thể vào được."},
          {"jp":"なんでも","kanji":"何でも","pos":"adv","vi":"Cái gì cũng, bất cứ thứ gì","icon":"🎁","img":"l26_g4_w4","ex_jp":"<ruby>彼<rt>かれ</rt></ruby>は<ruby>何<rt>なん</rt></ruby>でもよく<ruby>食<rt>た</rt></ruby>べます。","ex_vi":"Anh ấy cái gì cũng ăn rất ngon miệng."},
          {"jp":"こんな～","kanji":"","pos":"adv","vi":"Cái ~ như thế này","icon":"👇","img":"l26_g4_w5","ex_jp":"こんな<ruby>辞書<rt>じしょ</rt></ruby>がほしいんです。","ex_vi":"Tôi muốn có một quyển từ điển như thế này."}
        ]
      },
      {
        name: "Chỉ định từ & Phân loại rác (Phần 1)",
        icon: "♻️",
        desc: "Như thế đó, như thế kia, được dọn gọn, đổ rác, rác cháy được, nơi để",
        words: [
          {"jp":"そんな～","kanji":"","pos":"adv","vi":"Cái ~ như thế đó (gần người nghe)","icon":"👉","img":"l26_g5_w0","ex_jp":"そんなかばんはどこで<ruby>買<rt>か</rt></ruby>いましたか。","ex_vi":"Chiếc cặp như thế đó bạn mua ở đâu vậy?"},
          {"jp":"あんな～","kanji":"","pos":"adv","vi":"Cái ~ như thế kia (xa cả hai)","icon":"👆","img":"l26_g5_w1","ex_jp":"あんな<ruby>広<rt>ひろ</rt></ruby>い<ruby>家<rt>いえ</rt></ruby>に<ruby>住<rt>す</rt></ruby>みたいです。","ex_vi":"Tôi muốn sống trong ngôi nhà rộng như thế kia."},
          {"jp":"かたづきます","kanji":"片付きます","pos":"v","vi":"Được dọn dẹp gọn gàng","icon":"✨","img":"l26_g5_w2","ex_jp":"<ruby>部屋<rt>へや</rt></ruby>がきれいに<ruby>片付<rt>かたづ</rt></ruby>きました。","ex_vi":"Căn phòng đã được dọn dẹp gọn gàng sạch sẽ."},
          {"jp":"だします","kanji":"出します","pos":"v","vi":"Đổ [rác], đem [rác] ra","icon":"🚮","img":"l26_g5_w3","ex_jp":"<ruby>朝<rt>あさ</rt></ruby><ruby>8時<rt>はちじ</rt></ruby>までにごみを<ruby>出<rt>だ</rt></ruby>してください。","ex_vi":"Hãy đem rác ra đổ trước 8 giờ sáng."},
          {"jp":"もえるごみ","kanji":"燃えるごみ","pos":"n","vi":"Rác cháy được (rác hữu cơ/giấy)","icon":"🔥","img":"l26_g5_w4","ex_jp":"<ruby>燃<rt>も</rt></ruby>えるごみは<ruby>月曜日<rt>げつようび</rt></ruby>と<ruby>木曜日<rt>もくようび</rt></ruby>です。","ex_vi":"Rác cháy được thu vào thứ Hai và thứ Năm."},
          {"jp":"おきば","kanji":"置き場","pos":"n","vi":"Nơi để, chỗ tập kết","icon":"📦","img":"l26_g5_w5","ex_jp":"ごみ<ruby>置<rt>お</rt></ruby>き<ruby>場<rt>ば</rt></ruby>は<ruby>駐車場<rt>ちゅうしゃじょう</rt></ruby>の<ruby>横<rt>よこ</rt></ruby>です。","ex_vi":"Chỗ để rác ở bên cạnh bãi đỗ xe."}
        ]
      },
      {
        name: "Phân loại rác & Sinh hoạt (Phần 2)",
        icon: "🧴",
        desc: "Bên cạnh, cái chai, cái lon, khí ga, công ty ~",
        words: [
          {"jp":"よこ","kanji":"横","pos":"n","vi":"Bên cạnh, phía ngang","icon":"↔️","img":"l26_g6_w0","ex_jp":"<ruby>銀行<rt>ぎんこう</rt></ruby>の<ruby>横<rt>よこ</rt></ruby>に<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>があります。","ex_vi":"Bên cạnh ngân hàng có bưu điện."},
          {"jp":"びん","kanji":"瓶","pos":"n","vi":"Cái chai, lọ thủy tinh","icon":"🍾","img":"l26_g6_w1","ex_jp":"びんとかんは<ruby>別<rt>べつ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>に<ruby>出<rt>だ</rt></ruby>します。","ex_vi":"Chai thủy tinh và lon đem đổ vào ngày khác."},
          {"jp":"かん","kanji":"缶","pos":"n","vi":"Cái lon, hộp thiếc","icon":"🥫","img":"l26_g6_w2","ex_jp":"ジュースのかんをリサイクルします。","ex_vi":"Tái chế vỏ lon nước hoa quả."},
          {"jp":"ガス","kanji":"","pos":"n","vi":"Khí ga, ga đun nấu","icon":"🔥","img":"l26_g6_w3","ex_jp":"<ruby>出<rt>で</rt></ruby>かける<ruby>前<rt>まえ</rt></ruby>にガスを<ruby>消<rt>け</rt></ruby>しましたか。","ex_vi":"Trước khi ra ngoài bạn đã tắt bếp ga chưa?"},
          {"jp":"～がいしゃ","kanji":"～会社","pos":"n","vi":"Công ty ~ (VD: ガス会社)","icon":"🏢","img":"l26_g6_w4","ex_jp":"ガス<ruby>会社<rt>がいしゃ</rt></ruby>に<ruby>電話<rt>でんわ</rt></ruby>をかけました。","ex_vi":"Tôi đã gọi điện cho công ty ga."}
        ]
      },
      {
        name: "Đọc hiểu: Vũ trụ & Kính ngữ",
        icon: "🚀",
        desc: "Vũ trụ, ông/bà/ngài ~, tàu vũ trụ, sợ, trạm vũ trụ, phi hành gia",
        words: [
          {"jp":"うちゅう","kanji":"宇宙","pos":"n","vi":"Vũ trụ","icon":"🌌","img":"l26_g7_w0","ex_jp":"いつか<ruby>宇宙<rt>うちゅう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>ってみたいです。","ex_vi":"Một ngày nào đó tôi muốn thử đi vào vũ trụ."},
          {"jp":"～さま","kanji":"～様","pos":"n","vi":"Ông / Bà / Ngài ~ (kính trọng hơn さん)","icon":"🙇","img":"l26_g7_w1","ex_jp":"<ruby>田中様<rt>たなかさま</rt></ruby>、こちらへどうぞ。","ex_vi":"Xin mời ngài Tanaka đi lối này."},
          {"jp":"うちゅうせん","kanji":"宇宙船","pos":"n","vi":"Tàu vũ trụ","icon":"🚀","img":"l26_g7_w2","ex_jp":"<ruby>宇宙船<rt>うちゅうせん</rt></ruby>に<ruby>乗<rt>の</rt></ruby>って<ruby>月<rt>つき</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Lên tàu vũ trụ bay đến Mặt Trăng."},
          {"jp":"こわい","kanji":"怖い","pos":"adj","vi":"Sợ, đáng sợ","icon":"😨","img":"l26_g7_w3","ex_jp":"<ruby>夜<rt>よる</rt></ruby>の<ruby>暗<rt>くら</rt></ruby>い<ruby>道<rt>みち</rt></ruby>はちょっと<ruby>怖<rt>こわ</rt></ruby>いです。","ex_vi":"Con đường tối vào ban đêm hơi đáng sợ một chút."},
          {"jp":"うちゅうステーション","kanji":"宇宙ステーション","pos":"n","vi":"Trạm vũ trụ","icon":"🛰️","img":"l26_g7_w4","ex_jp":"<ruby>宇宙<rt>うちゅう</rt></ruby>ステーションから<ruby>地球<rt>ちきゅう</rt></ruby>が<ruby>見<rt>み</rt></ruby>えます。","ex_vi":"Từ trạm vũ trụ có thể nhìn thấy Trái Đất."},
          {"jp":"うちゅうひこうし","kanji":"宇宙飛行士","pos":"n","vi":"Nhà du hành vũ trụ, phi hành gia","icon":"👩‍🚀","img":"l26_g7_w5","ex_jp":"<ruby>私<rt>わたし</rt></ruby>の<ruby>夢<rt>ゆめ</rt></ruby>は<ruby>宇宙飛行士<rt>うちゅうひこうし</rt></ruby>になることです。","ex_vi":"Ước mơ của tôi là trở thành phi hành gia."}
        ]
      }
    ],
    expressions: [
      {"jp":"どうしたんですか。","vi":"Có chuyện gì vậy? / Anh/chị làm sao thế?","note":"Mẫu câu trọng tâm Bài 26 dùng hỏi lý do hoặc tình huống khi thấy điều bất thường"},
      {"jp":"こまったなあ / 困ったなあ","vi":"Gay go quá nhỉ / Chết thật!","note":"Thán từ bày tỏ sự bối rối, lo lắng khi gặp rắc rối"},
      {"jp":"～ていただけませんか。","vi":"Anh/chị có thể làm ~ giúp tôi được không?","note":"Cách nhờ vả lịch sự cao (VD: ちょっと見ていただけませんか)"},
      {"jp":"ごみの出し方（だしかた）","vi":"Cách đổ rác / Quy định phân loại rác","note":"Chủ đề Hội thoại Bài 26: 燃えるごみ (rác cháy được), びん・かん (chai/lon), ごみ置き場 (nơi để rác)"}
    ],
    quiz: [
      {"q":"Động từ nào mang nghĩa 'bác sĩ khám bệnh'?","opts":["見ます（みます）","診ます（みます）","探します（さがします）","拾います（ひろいます）"],"ans":1},
      {"q":"Khi muốn nói 'tìm chiếc chìa khóa bị mất', nên dùng chữ Hán nào?","opts":["探します","捜します","見ます","出します"],"ans":1},
      {"q":"「間に合います（まにあいます）」 có nghĩa là gì?","opts":["Bị trễ giờ","Kịp giờ","Được dọn gọn","Liên lạc"],"ans":1},
      {"q":"「燃えるごみ（もえるごみ）」 nghĩa là gì trong quy định phân loại rác ở Nhật?","opts":["Rác không cháy được","Rác cháy được","Chai thủy tinh","Nơi để rác"],"ans":1},
      {"q":"Cụm từ 「いつでも・どこでも・だれでも」 lần lượt có nghĩa là gì?","opts":["Lúc nào cũng / Ở đâu cũng / Ai cũng","Hôm nay / Ở đây / Người này","Lần tới / Bên cạnh / Trực tiếp","Không bao giờ / Không đâu / Không ai"],"ans":0},
      {"q":"「宇宙飛行士（うちゅうひこうし）」 là nghề nghiệp gì?","opts":["Tình nguyện viên","Bác sĩ","Nhà du hành vũ trụ (Phi hành gia)","Nhân viên công ty ga"],"ans":2}
    ]
  },
  {
    num: 27,
    title_jp: "第27課・ことば",
    title_vi: "Bài 27: Thể khả năng, Tri giác, Nhà ở & Ước mơ",
    theme: {"accent":"#2563EB","accent2":"#06B6D4","bg":"#F0F9FF","soft":"#DBEAFE"},
    groups: [
      {
        name: "Động từ khả năng & Tri giác",
        icon: "👀",
        desc: "Nuôi thú cưng, chạy, nhìn thấy, nghe thấy, hoàn thành, mở lớp",
        words: [
          {"jp":"かいます","kanji":"飼います","pos":"v","vi":"Nuôi (động vật, thú cưng)","icon":"🐶","img":"l27_g0_w0","ex_jp":"<ruby>私<rt>わたし</rt></ruby>は<ruby>家<rt>いえ</rt></ruby>で<ruby>犬<rt>いぬ</rt></ruby>を<ruby>飼<rt>か</rt></ruby>っています。","ex_vi":"Tôi đang nuôi chó ở nhà."},
          {"jp":"はしります","kanji":"走ります","pos":"v","vi":"Chạy (trên đường)","icon":"🏃","img":"l27_g0_w1","ex_jp":"<ruby>毎朝<rt>まいあさ</rt></ruby>、<ruby>公園<rt>こうえん</rt></ruby>の<ruby>道<rt>みち</rt></ruby>を<ruby>走<rt>はし</rt></ruby>ります。","ex_vi":"Mỗi sáng tôi chạy bộ trên con đường trong công viên."},
          {"jp":"みえます","kanji":"見えます","pos":"v","vi":"Nhìn thấy, có thể nhìn thấy (tự nhiên)","icon":"🏔️","img":"l27_g0_w2","ex_jp":"<ruby>窓<rt>まど</rt></ruby>から<ruby>富士山<rt>ふじさん</rt></ruby>がよく<ruby>見<rt>み</rt></ruby>えます。","ex_vi":"Từ cửa sổ có thể nhìn thấy rõ núi Phú Sĩ."},
          {"jp":"きこえます","kanji":"聞こえます","pos":"v","vi":"Nghe thấy, có thể nghe thấy (tự nhiên)","icon":"👂","img":"l27_g0_w3","ex_jp":"<ruby>外<rt>そと</rt></ruby>から<ruby>鳥<rt>とり</rt></ruby>の<ruby>声<rt>こえ</rt></ruby>が<ruby>聞<rt>き</rt></ruby>こえます。","ex_vi":"Nghe thấy tiếng chim hót từ bên ngoài."},
          {"jp":"できます","kanji":"","pos":"v","vi":"Được xây xong, hoàn thành (công trình)","icon":"🏗️","img":"l27_g0_w4","ex_jp":"<ruby>駅<rt>えき</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>新<rt>あたら</rt></ruby>しいスーパーができました。","ex_vi":"Trước nhà ga vừa xây xong một siêu thị mới."},
          {"jp":"ひらきます","kanji":"開きます","pos":"v","vi":"Mở (lớp học, hội thảo)","icon":"🎓","img":"l27_g0_w5","ex_jp":"<ruby>来月<rt>らいげつ</rt></ruby>、<ruby>料理<rt>りょうり</rt></ruby>の<ruby>教室<rt>きょうしつ</rt></ruby>を<ruby>開<rt>ひら</rt></ruby>きます。","ex_vi":"Tháng sau tôi sẽ mở một lớp học nấu ăn."}
        ]
      },
      {
        name: "Thú cưng, Âm thanh & Thiên nhiên",
        icon: "🎆",
        desc: "Thú cưng, chim, giọng nói, sóng biển, pháo hoa, bầu trời",
        words: [
          {"jp":"ペット","kanji":"","pos":"n","vi":"Thú cưng, động vật cảnh","icon":"🐾","img":"l27_g1_w0","ex_jp":"このマンションではペットが<ruby>飼<rt>か</rt></ruby>えません。","ex_vi":"Ở chung cư này không thể nuôi thú cưng."},
          {"jp":"とり","kanji":"鳥","pos":"n","vi":"Con chim","icon":"🐦","img":"l27_g1_w1","ex_jp":"<ruby>木<rt>き</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>にきれいな<ruby>鳥<rt>とり</rt></ruby>がいます。","ex_vi":"Trên cây có một chú chim rất đẹp."},
          {"jp":"こえ","kanji":"声","pos":"n","vi":"Giọng nói, tiếng kêu","icon":"🗣️","img":"l27_g1_w2","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>の<ruby>声<rt>こえ</rt></ruby>はとても<ruby>大<rt>おお</rt></ruby>きいです。","ex_vi":"Giọng nói của thầy giáo rất to."},
          {"jp":"なみ","kanji":"波","pos":"n","vi":"Sóng biển","icon":"🌊","img":"l27_g1_w3","ex_jp":"<ruby>海<rt>うみ</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くで<ruby>波<rt>なみ</rt></ruby>の<ruby>音<rt>おと</rt></ruby>が<ruby>聞<rt>き</rt></ruby>こえます。","ex_vi":"Ở gần biển có thể nghe thấy tiếng sóng."},
          {"jp":"はなび","kanji":"花火","pos":"n","vi":"Pháo hoa","icon":"🎆","img":"l27_g1_w4","ex_jp":"<ruby>夏<rt>なつ</rt></ruby>は<ruby>家族<rt>かぞく</rt></ruby>と<ruby>花火<rt>はなび</rt></ruby>を<ruby>見<rt>み</rt></ruby>に<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Mùa hè tôi đi xem pháo hoa cùng gia đình."},
          {"jp":"そら","kanji":"空","pos":"n","vi":"Bầu trời","icon":"🌤️","img":"l27_g1_w5","ex_jp":"<ruby>今日<rt>きょう</rt></ruby>は<ruby>空<rt>そら</rt></ruby>が<ruby>青<rt>あお</rt></ruby>くてきれいです。","ex_vi":"Hôm nay bầu trời xanh và đẹp quá."}
        ]
      },
      {
        name: "Nhà ở, Phòng ốc & Dịch vụ",
        icon: "🏠",
        desc: "Nhà, chung cư, bếp, lớp học, phòng tiệc, giặt ủi",
        words: [
          {"jp":"いえ","kanji":"家","pos":"n","vi":"Ngôi nhà","icon":"🏡","img":"l27_g2_w0","ex_jp":"いつか<ruby>自分<rt>じぶん</rt></ruby>の<ruby>家<rt>いえ</rt></ruby>を<ruby>建<rt>た</rt></ruby>てたいです。","ex_vi":"Một ngày nào đó tôi muốn xây ngôi nhà của riêng mình."},
          {"jp":"マンション","kanji":"","pos":"n","vi":"Chung cư, căn hộ","icon":"🏢","img":"l27_g2_w1","ex_jp":"<ruby>新<rt>あたら</rt></ruby>しいマンションに<ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>しました。","ex_vi":"Tôi đã chuyển đến một khu chung cư mới."},
          {"jp":"キッチン","kanji":"","pos":"n","vi":"Nhà bếp","icon":"🍳","img":"l27_g2_w2","ex_jp":"<ruby>広<rt>ひろ</rt></ruby>いキッチンで<ruby>毎日<rt>まいにち</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>をします。","ex_vi":"Tôi nấu ăn mỗi ngày trong căn bếp rộng rãi."},
          {"jp":"～きょうしつ","kanji":"～教室","pos":"n","vi":"Lớp học ~","icon":"🎹","img":"l27_g2_w3","ex_jp":"<ruby>毎週<rt>まいしゅう</rt></ruby><ruby>土曜日<rt>どようび</rt></ruby>にピアノ<ruby>教室<rt>きょうしつ</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Mỗi thứ Bảy tôi đều đến lớp học piano."},
          {"jp":"パーティールーム","kanji":"","pos":"n","vi":"Phòng tiệc","icon":"🥂","img":"l27_g2_w4","ex_jp":"ホテルのパーティールームを<ruby>予約<rt>よやく</rt></ruby>しました。","ex_vi":"Tôi đã đặt phòng tiệc của khách sạn."},
          {"jp":"クリーニング","kanji":"","pos":"n","vi":"Giặt ủi, tiệm giặt là","icon":"👔","img":"l27_g2_w5","ex_jp":"スーツをクリーニングに<ruby>出<rt>だ</rt></ruby>しました。","ex_vi":"Tôi đã đem bộ vest đi giặt ủi."}
        ]
      },
      {
        name: "Đồ đạc, Dụng cụ & Hành động",
        icon: "🛠️",
        desc: "Dụng cụ, nội thất, giá sách, xây dựng, lắp thêm, bay",
        words: [
          {"jp":"どうぐ","kanji":"道具","pos":"n","vi":"Dụng cụ, công cụ","icon":"🔧","img":"l27_g3_w0","ex_jp":"<ruby>料理<rt>りょうり</rt></ruby>の<ruby>道具<rt>どうぐ</rt></ruby>をきれいに<ruby>洗<rt>あら</rt></ruby>います。","ex_vi":"Tôi rửa sạch các dụng cụ nấu ăn."},
          {"jp":"かぐ","kanji":"家具","pos":"n","vi":"Đồ nội thất","icon":"🛋️","img":"l27_g3_w1","ex_jp":"<ruby>日曜日<rt>にちようび</rt></ruby>に<ruby>新<rt>あたら</rt></ruby>しい<ruby>家具<rt>かぐ</rt></ruby>を<ruby>買<rt>か</rt></ruby>いに<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Chủ nhật tôi sẽ đi mua đồ nội thất mới."},
          {"jp":"ほんだな","kanji":"本棚","pos":"n","vi":"Giá sách, kệ sách","icon":"📚","img":"l27_g3_w2","ex_jp":"<ruby>日曜大工<rt>にちようだいく</rt></ruby>で<ruby>本棚<rt>ほんだな</rt></ruby>を<ruby>作<rt>つく</rt></ruby>りました。","ex_vi":"Tôi đã tự làm giá sách vào ngày nghỉ."},
          {"jp":"たてます","kanji":"建てます","pos":"v","vi":"Xây dựng (nhà, tòa nhà)","icon":"🏠","img":"l27_g3_w3","ex_jp":"<ruby>海<rt>うみ</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くに<ruby>家<rt>いえ</rt></ruby>を<ruby>建<rt>た</rt></ruby>てました。","ex_vi":"Tôi đã xây một ngôi nhà gần biển."},
          {"jp":"つけます","kanji":"付けます","pos":"v","vi":"Lắp thêm, gắn thêm","icon":"📎","img":"l27_g3_w4","ex_jp":"かばんにかわいいポケットを<ruby>付<rt>つ</rt></ruby>けました。","ex_vi":"Tôi đã gắn thêm một chiếc túi nhỏ dễ thương vào cặp."},
          {"jp":"とびます","kanji":"飛びます","pos":"v","vi":"Bay","icon":"🕊️","img":"l27_g3_w5","ex_jp":"<ruby>鳥<rt>とり</rt></ruby>が<ruby>自由<rt>じゆう</rt></ruby>に<ruby>空<rt>そら</rt></ruby>を<ruby>飛<rt>と</rt></ruby>んでいます。","ex_vi":"Những chú chim đang tự do bay trên bầu trời."}
        ]
      },
      {
        name: "Cảm xúc, Tính chất & Trạng từ",
        icon: "✨",
        desc: "Lo lắng, tuyệt vời, rất thích, kỳ diệu, rõ ràng, tự do",
        words: [
          {"jp":"しんぱい[な]","kanji":"心配[な]","pos":"adj","vi":"Lo lắng","icon":"😟","img":"l27_g4_w0","ex_jp":"<ruby>試験<rt>しけん</rt></ruby>の<ruby>結果<rt>けっか</rt></ruby>がとても<ruby>心配<rt>しんぱい</rt></ruby>です。","ex_vi":"Tôi rất lo lắng về kết quả kỳ thi."},
          {"jp":"すばらしい","kanji":"素晴らしい","pos":"adj","vi":"Tuyệt vời","icon":"🌟","img":"l27_g4_w1","ex_jp":"<ruby>山<rt>やま</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>からの<ruby>景色<rt>けしき</rt></ruby>は<ruby>素晴<rt>すば</rt></ruby>らしいです。","ex_vi":"Phong cảnh nhìn từ trên đỉnh núi thật tuyệt vời."},
          {"jp":"だいすき[な]","kanji":"大好き[な]","pos":"adj","vi":"Rất thích","icon":"❤️","img":"l27_g4_w2","ex_jp":"<ruby>子<rt>こ</rt></ruby>どもたちは<ruby>漫画<rt>まんが</rt></ruby>が<ruby>大好<rt>だいす</rt></ruby>きです。","ex_vi":"Trẻ em rất thích truyện tranh."},
          {"jp":"ふしぎ[な]","kanji":"不思議[な]","pos":"adj","vi":"Kỳ diệu, bí ẩn, kỳ lạ","icon":"🔮","img":"l27_g4_w3","ex_jp":"ロボットは<ruby>不思議<rt>ふしぎ</rt></ruby>な<ruby>道具<rt>どうぐ</rt></ruby>を<ruby>持<rt>も</rt></ruby>っています。","ex_vi":"Chú rô-bốt có rất nhiều bảo bối kỳ diệu."},
          {"jp":"はっきり","kanji":"","pos":"adv","vi":"Rõ, rõ ràng","icon":"🔍","img":"l27_g4_w4","ex_jp":"<ruby>遠<rt>とお</rt></ruby>くの<ruby>山<rt>やま</rt></ruby>がはっきり<ruby>見<rt>み</rt></ruby>えます。","ex_vi":"Có thể nhìn thấy rõ ràng ngọn núi ở phía xa."},
          {"jp":"じゆうに","kanji":"自由に","pos":"adv","vi":"Tự do, tùy thích","icon":"🦋","img":"l27_g4_w5","ex_jp":"<ruby>休日<rt>きゅうじつ</rt></ruby>は<ruby>自由<rt>じゆう</rt></ruby>に<ruby>時間<rt>じかん</rt></ruby>を<ruby>使<rt>つか</rt></ruby>います。","ex_vi":"Ngày nghỉ tôi sử dụng thời gian một cách tự do."}
        ]
      },
      {
        name: "Chỉ người, Thời gian & Biểu hiện",
        icon: "⏳",
        desc: "Vị/ngài, sau ~, chỉ ~, khác, một ngày nào đó, ví dụ",
        words: [
          {"jp":"かた","kanji":"方","pos":"n","vi":"Vị, ngài (kính ngữ của ひと)","icon":"🎩","img":"l27_g5_w0","ex_jp":"あの<ruby>方<rt>かた</rt></ruby>はどちらの<ruby>会社<rt>かいしゃ</rt></ruby>の<ruby>方<rt>かた</rt></ruby>ですか。","ex_vi":"Vị kia là người của công ty nào vậy ạ?"},
          {"jp":"～ご","kanji":"～後","pos":"n","vi":"Sau ~ (khoảng thời gian)","icon":"⏰","img":"l27_g5_w1","ex_jp":"<ruby>3年後<rt>さんねんご</rt></ruby>に<ruby>日本<rt>にほん</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>きたいです。","ex_vi":"Sau 3 năm nữa tôi muốn làm việc tại Nhật Bản."},
          {"jp":"～しか","kanji":"","pos":"adv","vi":"Chỉ ~ (đi với thể phủ định)","icon":"☝️","img":"l27_g5_w2","ex_jp":"<ruby>財布<rt>さいふ</rt></ruby>に<ruby>千円<rt>せんえん</rt></ruby>しかありません。","ex_vi":"Trong ví tôi chỉ còn 1000 yên thôi."},
          {"jp":"ほかの","kanji":"","pos":"adv","vi":"Khác (+ Danh từ)","icon":"🔄","img":"l27_g5_w3","ex_jp":"ほかの<ruby>色<rt>いろ</rt></ruby>も<ruby>見<rt>み</rt></ruby>せてください。","ex_vi":"Xin hãy cho tôi xem cả màu khác nữa."},
          {"jp":"いつか","kanji":"","pos":"adv","vi":"Một ngày nào đó, một lúc nào đó","icon":"🌈","img":"l27_g5_w4","ex_jp":"いつか<ruby>世界<rt>せかい</rt></ruby>を<ruby>旅行<rt>りょこう</rt></ruby>したいです。","ex_vi":"Một ngày nào đó tôi muốn đi du lịch vòng quanh thế giới."},
          {"jp":"たとえば","kanji":"例えば","pos":"adv","vi":"Ví dụ như","icon":"💡","img":"l27_g5_w5","ex_jp":"スポーツ、<ruby>例<rt>たと</rt></ruby>えばサッカーが<ruby>好<rt>す</rt></ruby>きです。","ex_vi":"Tôi thích thể thao, ví dụ như bóng đá."}
        ]
      },
      {
        name: "Đọc hiểu: Truyện tranh & Bảo bối",
        icon: "📖",
        desc: "Trẻ em, nhân vật chính, hình dạng, túi áo/quần",
        words: [
          {"jp":"こどもたち","kanji":"子どもたち","pos":"n","vi":"Trẻ em, lũ trẻ","icon":"👧","img":"l27_g6_w0","ex_jp":"<ruby>子<rt>こ</rt></ruby>どもたちが<ruby>公園<rt>こうえん</rt></ruby>で<ruby>元気<rt>げんき</rt></ruby>に<ruby>遊<rt>あそ</rt></ruby>んでいます。","ex_vi":"Lũ trẻ đang vui chơi khỏe mạnh trong công viên."},
          {"jp":"しゅじんこう","kanji":"主人公","pos":"n","vi":"Nhân vật chính","icon":"🦸","img":"l27_g6_w1","ex_jp":"この<ruby>映画<rt>えいが</rt></ruby>の<ruby>主人公<rt>しゅじんこう</rt></ruby>はとても<ruby>優<rt>やさ</rt></ruby>しいです。","ex_vi":"Nhân vật chính của bộ phim này rất tốt bụng."},
          {"jp":"かたち","kanji":"形","pos":"n","vi":"Hình dạng, kiểu dáng","icon":"🔷","img":"l27_g6_w2","ex_jp":"この<ruby>雲<rt>くも</rt></ruby>は<ruby>面白<rt>おもしろ</rt></ruby>い<ruby>形<rt>かたち</rt></ruby>をしていますね。","ex_vi":"Đám mây này có hình dạng thú vị nhỉ."},
          {"jp":"ポケット","kanji":"","pos":"n","vi":"Túi (áo, quần)","icon":"🧥","img":"l27_g6_w3","ex_jp":"コートのポケットに<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>入<rt>い</rt></ruby>れました。","ex_vi":"Tôi đã bỏ chìa khóa vào túi áo khoác."}
        ]
      },
      {
        name: "Đọc hiểu: Quá khứ, Bản thân & Tương lai",
        icon: "🚀",
        desc: "Ngày xưa, bản thân, tương lai",
        words: [
          {"jp":"むかし","kanji":"昔","pos":"n","vi":"Ngày xưa, thời xưa","icon":"🏯","img":"l27_g7_w0","ex_jp":"<ruby>昔<rt>むかし</rt></ruby>、この<ruby>町<rt>まち</rt></ruby>には<ruby>大<rt>おお</rt></ruby>きな<ruby>森<rt>もり</rt></ruby>がありました。","ex_vi":"Ngày xưa ở thị trấn này có một khu rừng lớn."},
          {"jp":"じぶん","kanji":"自分","pos":"n","vi":"Bản thân, tự mình","icon":"🙋","img":"l27_g7_w1","ex_jp":"<ruby>自分<rt>じぶん</rt></ruby>で<ruby>朝<rt>あさ</rt></ruby>ごはんを<ruby>作<rt>つく</rt></ruby>りました。","ex_vi":"Tôi đã tự tay nấu bữa sáng."},
          {"jp":"しょうらい","kanji":"将来","pos":"n","vi":"Tương lai","icon":"🌅","img":"l27_g7_w2","ex_jp":"<ruby>将来<rt>しょうらい</rt></ruby>、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>店<rt>みせ</rt></ruby>を<ruby>開<rt>ひら</rt></ruby>きたいです。","ex_vi":"Trong tương lai tôi muốn mở cửa hàng của riêng mình."}
        ]
      }
    ],
    expressions: [
      {"jp":"見えます・聞こえます（みえます・きこえます）","vi":"Nhìn thấy / Nghe thấy (tự nhiên lọt vào mắt, tai)","note":"Đi với trợ từ が (山が見えます, 波の音が聞こえます) — phân biệt với thể khả năng 見られます・聞けます"},
      {"jp":"～しか + Phủ định（～しかありません）","vi":"Chỉ có ~ thôi (nhấn mạnh sự ít ỏi)","note":"Khác với ～だけ: ～しか luôn bắt buộc đi kèm động từ chia ở thể phủ định"},
      {"jp":"N1は～ますが、N2は～ません","vi":"N1 thì có thể ~, nhưng N2 thì không thể ~","note":"Mẫu câu đối chiếu hai vế tương phản trong Bài 27 (VD: ひらがなは書けますが、漢字は書けません)"},
      {"jp":"ドラえもんの不思議なポケット","vi":"Chiếc túi thần kỳ của Doraemon (Bài đọc hiểu Bài 27)","note":"Bài đọc hiểu kinh điển Bài 27 nói về nhân vật chính (主人公) và những bảo bối kỳ diệu (不思議な道具)"}
    ],
    quiz: [
      {"q":"Động từ 「飼います（かいます）」 có nghĩa là gì?","opts":["Mua sắm","Nuôi (động vật, thú cưng)","Viết chữ","Xây nhà"],"ans":1},
      {"q":"Câu 「窓から海が見えます」 sử dụng 「見えます」 với sắc thái nào?","opts":["Cố tình đi xem phim","Biển tự nhiên lọt vào tầm mắt qua cửa sổ","Không thể đi biển","Đang xây nhà gần biển"],"ans":1},
      {"q":"「～しか」 luôn đi kèm với dạng động từ nào?","opts":["Thể khẳng định","Thể phủ định","Thể mệnh lệnh","Thể khả năng khẳng định"],"ans":1},
      {"q":"Từ nào mang nghĩa 'giá sách, kệ sách'?","opts":["家具（かぐ）","道具（どうぐ）","本棚（ほんだな）","キッチン"],"ans":2},
      {"q":"「将来（しょうらい）」 và 「昔（むかし）」 lần lượt có nghĩa là gì?","opts":["Tương lai / Ngày xưa","Ngày xưa / Tương lai","Bản thân / Tự do","Rõ ràng / Kỳ diệu"],"ans":0},
      {"q":"「主人公（しゅじんこう）」 trong bài đọc hiểu Bài 27 nghĩa là gì?","opts":["Chồng tôi","Nhân vật chính","Trẻ em","Người hàng xóm"],"ans":1}
    ]
  },
  {
    num: 28,
    title_jp: "第28課・ことば",
    title_vi: "Bài 28: Vừa làm vừa..., Thói quen & Liệt kê lý do",
    theme: {"accent":"#E11D48","accent2":"#F97316","bg":"#FFF1F2","soft":"#FFE4E6"},
    groups: [
      {
        name: "Động từ hoạt động & Đời sống",
        icon: "💃",
        desc: "Bán chạy, nhảy múa, nhai, lựa chọn, đi học đều đặn, ghi chép",
        words: [
          {"jp":"うれます","kanji":"売れます","pos":"v","vi":"Bán chạy, được bán (bánh mì ~)","icon":"🥐","img":"l28_g0_w0","ex_jp":"この<ruby>店<rt>みせ</rt></ruby>のパンはとてもよく<ruby>売<rt>う</rt></ruby>れます。","ex_vi":"Bánh mì của cửa hàng này bán rất chạy."},
          {"jp":"おどります","kanji":"踊ります","pos":"v","vi":"Nhảy, khiêu vũ","icon":"💃","img":"l28_g0_w1","ex_jp":"<ruby>夏祭<rt>なつまつ</rt></ruby>りでみんなと<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>踊<rt>おど</rt></ruby>ります。","ex_vi":"Tôi nhảy cùng mọi người ở lễ hội mùa hè."},
          {"jp":"かみます","kanji":"","pos":"v","vi":"Nhai","icon":"🍬","img":"l28_g0_w2","ex_jp":"ガムをかみながらテレビを<ruby>見<rt>み</rt></ruby>ます。","ex_vi":"Tôi vừa nhai kẹo cao su vừa xem tivi."},
          {"jp":"えらびます","kanji":"選びます","pos":"v","vi":"Chọn, lựa chọn","icon":"☑️","img":"l28_g0_w3","ex_jp":"<ruby>母<rt>はは</rt></ruby>の<ruby>誕生日<rt>たんじょうび</rt></ruby>のプレゼントを<ruby>選<rt>えら</rt></ruby>びます。","ex_vi":"Tôi chọn quà sinh nhật cho mẹ."},
          {"jp":"かよいます","kanji":"通います","pos":"v","vi":"Đi lại thường xuyên (đi học đại học)","icon":"🏫","img":"l28_g0_w4","ex_jp":"<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>電車<rt>でんしゃ</rt></ruby>で<ruby>大学<rt>だいがく</rt></ruby>に<ruby>通<rt>かよ</rt></ruby>っています。","ex_vi":"Mỗi ngày tôi đều đi học đại học bằng tàu điện."},
          {"jp":"メモします","kanji":"","pos":"v","vi":"Ghi chép, ghi chú","icon":"📝","img":"l28_g0_w5","ex_jp":"<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>電話番号<rt>でんわばんごう</rt></ruby>をノートにメモします。","ex_vi":"Tôi ghi chú số điện thoại quan trọng vào sổ."}
        ]
      },
      {
        name: "Tính cách, Trạng thái & Địa điểm",
        icon: "🌟",
        desc: "Nghiêm túc, nhiệt tình, đáng kính, vừa vặn, phong cảnh, tiệm làm đẹp",
        words: [
          {"jp":"まじめ[な]","kanji":"","pos":"adj","vi":"Nghiêm túc, chăm chỉ","icon":"📚","img":"l28_g1_w0","ex_jp":"<ruby>田中<rt>たなか</rt></ruby>さんは<ruby>仕事<rt>しごと</rt></ruby>がとてもまじめな<ruby>人<rt>ひと</rt></ruby>です。","ex_vi":"Anh Tanaka là người rất nghiêm túc trong công việc."},
          {"jp":"ねっしん[な]","kanji":"熱心[な]","pos":"adj","vi":"Nhiệt tình, nhiệt tâm, hết lòng","icon":"🔥","img":"l28_g1_w1","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>はいつも<ruby>熱心<rt>ねっしん</rt></ruby>に<ruby>教<rt>おし</rt></ruby>えてくれます。","ex_vi":"Thầy giáo luôn giảng dạy rất nhiệt tình."},
          {"jp":"えらい","kanji":"偉い","pos":"adj","vi":"Vĩ đại, đáng kính, giỏi giang","icon":"🏆","img":"l28_g1_w2","ex_jp":"ワットさんはとても<ruby>偉<rt>えら</rt></ruby>い<ruby>先生<rt>せんせい</rt></ruby>です。","ex_vi":"Thầy Watt là một người thầy rất đáng kính."},
          {"jp":"ちょうどいい","kanji":"","pos":"adj","vi":"Vừa vặn, vừa đủ, vừa đúng","icon":"👌","img":"l28_g1_w3","ex_jp":"この<ruby>靴<rt>くつ</rt></ruby>のサイズもちょうどいいです。","ex_vi":"Kích cỡ của đôi giày này vừa vặn quá."},
          {"jp":"けしき","kanji":"景色","pos":"n","vi":"Phong cảnh","icon":"🏞️","img":"l28_g1_w4","ex_jp":"この<ruby>山<rt>やま</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>からの<ruby>景色<rt>けしき</rt></ruby>はとてもきれいです。","ex_vi":"Phong cảnh nhìn từ trên đỉnh núi này rất đẹp."},
          {"jp":"びよういん","kanji":"美容院","pos":"n","vi":"Hiệu làm đẹp, salon tóc","icon":"💇","img":"l28_g1_w5","ex_jp":"<ruby>明日<rt>あした</rt></ruby>、<ruby>美容院<rt>びよういん</rt></ruby>へ<ruby>髪<rt>かみ</rt></ruby>を<ruby>切<rt>き</rt></ruby>りに<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Ngày mai tôi sẽ đến tiệm làm đẹp để cắt tóc."}
        ]
      },
      {
        name: "Nhà bếp, Kinh nghiệm & Đặc tính",
        icon: "🎨",
        desc: "Nhà bếp, kinh nghiệm, sức lực, được yêu thích, hình dáng, màu sắc",
        words: [
          {"jp":"だいどころ","kanji":"台所","pos":"n","vi":"Nhà bếp","icon":"🍳","img":"l28_g2_w0","ex_jp":"<ruby>広<rt>ひろ</rt></ruby>い<ruby>台所<rt>だいどころ</rt></ruby>で<ruby>家族<rt>かぞく</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ります。","ex_vi":"Tôi nấu ăn cho gia đình trong căn bếp rộng."},
          {"jp":"けいけん","kanji":"経験","pos":"n","vi":"Kinh nghiệm","icon":"💼","img":"l28_g2_w1","ex_jp":"<ruby>彼<rt>かれ</rt></ruby>は<ruby>日本<rt>にほん</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>いた<ruby>経験<rt>けいけん</rt></ruby>があります。","ex_vi":"Anh ấy có kinh nghiệm từng làm việc ở Nhật."},
          {"jp":"ちから","kanji":"力","pos":"n","vi":"Sức lực, năng lực","icon":"💪","img":"l28_g2_w2","ex_jp":"<ruby>兄<rt>あに</rt></ruby>は<ruby>力<rt>ちから</rt></ruby>が<ruby>強<rt>つよ</rt></ruby>くて、<ruby>重<rt>おも</rt></ruby>い<ruby>荷物<rt>にもつ</rt></ruby>も<ruby>運<rt>はこ</rt></ruby>べます。","ex_vi":"Anh trai tôi khỏe nên có thể khiêng cả hành lý nặng."},
          {"jp":"にんき","kanji":"人気","pos":"n","vi":"Được yêu thích, nổi tiếng","icon":"⭐","img":"l28_g2_w3","ex_jp":"このレストランは<ruby>若<rt>わか</rt></ruby>い<ruby>人<rt>ひと</rt></ruby>に<ruby>人気<rt>にんき</rt></ruby>があります。","ex_vi":"Nhà hàng này rất được giới trẻ yêu thích."},
          {"jp":"かたち","kanji":"形","pos":"n","vi":"Hình, hình dáng","icon":"🔷","img":"l28_g2_w4","ex_jp":"この<ruby>箱<rt>はこ</rt></ruby>はかわいい<ruby>丸<rt>まる</rt></ruby>い<ruby>形<rt>かたち</rt></ruby>をしています。","ex_vi":"Chiếc hộp này có hình tròn rất dễ thương."},
          {"jp":"いろ","kanji":"色","pos":"n","vi":"Màu sắc","icon":"🎨","img":"l28_g2_w5","ex_jp":"デザインもいいし、<ruby>色<rt>いろ</rt></ruby>もきれいです。","ex_vi":"Thiết kế vừa đẹp mà màu sắc cũng tươi nữa."}
        ]
      },
      {
        name: "Hương vị, Mua sắm & Thu nhập",
        icon: "💰",
        desc: "Vị, kẹo cao su, hàng hóa, giá cả, tiền lương, tiền thưởng",
        words: [
          {"jp":"あじ","kanji":"味","pos":"n","vi":"Vị, hương vị","icon":"🍜","img":"l28_g3_w0","ex_jp":"このラーメンは<ruby>味<rt>あじ</rt></ruby>もいいし、<ruby>値段<rt>ねだん</rt></ruby>も<ruby>安<rt>やす</rt></ruby>いです。","ex_vi":"Món ramen này vị vừa ngon mà giá lại rẻ."},
          {"jp":"ガム","kanji":"","pos":"n","vi":"Kẹo cao su","icon":"🫧","img":"l28_g3_w1","ex_jp":"<ruby>眠<rt>ねむ</rt></ruby>いとき、よくガムをかみます。","ex_vi":"Khi buồn ngủ tôi thường nhai kẹo cao su."},
          {"jp":"しなもの","kanji":"品物","pos":"n","vi":"Hàng hóa, mặt hàng","icon":"🛍️","img":"l28_g3_w2","ex_jp":"このスーパーは<ruby>品物<rt>しなもの</rt></ruby>が<ruby>多<rt>おお</rt></ruby>くて<ruby>便利<rt>べんり</rt></ruby>です。","ex_vi":"Siêu thị này có nhiều mặt hàng nên rất tiện lợi."},
          {"jp":"ねだん","kanji":"値段","pos":"n","vi":"Giá cả","icon":"🏷️","img":"l28_g3_w3","ex_jp":"そのかばんの<ruby>値段<rt>ねだん</rt></ruby>はいくらですか。","ex_vi":"Giá của chiếc cặp đó là bao nhiêu vậy?"},
          {"jp":"きゅうりょう","kanji":"給料","pos":"n","vi":"Tiền lương","icon":"💵","img":"l28_g3_w4","ex_jp":"<ruby>毎月<rt>まいつき</rt></ruby><ruby>25日<rt>にじゅうごにち</rt></ruby>に<ruby>給料<rt>きゅうりょう</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ります。","ex_vi":"Ngày 25 hàng tháng tôi nhận được tiền lương."},
          {"jp":"ボーナス","kanji":"","pos":"n","vi":"Tiền thưởng","icon":"🎁","img":"l28_g3_w5","ex_jp":"<ruby>夏<rt>なつ</rt></ruby>のボーナスで<ruby>新<rt>あたら</rt></ruby>しいパソコンを<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Tôi đã mua máy tính mới bằng tiền thưởng mùa hè."}
        ]
      },
      {
        name: "Giải trí, Truyền hình & Văn học",
        icon: "📺",
        desc: "Trò chơi, chương trình TV, phim truyền hình, ca sĩ, tiểu thuyết, nhà văn",
        words: [
          {"jp":"ゲーム","kanji":"","pos":"n","vi":"Trò chơi, game","icon":"🎮","img":"l28_g4_w0","ex_jp":"<ruby>休日<rt>きゅうじつ</rt></ruby>は<ruby>友達<rt>ともだち</rt></ruby>とゲームをして<ruby>遊<rt>あそ</rt></ruby>びます。","ex_vi":"Ngày nghỉ tôi chơi game cùng bạn bè."},
          {"jp":"ばんぐみ","kanji":"番組","pos":"n","vi":"Chương trình (TV, phát thanh)","icon":"📺","img":"l28_g4_w1","ex_jp":"<ruby>毎晩<rt>まいばん</rt></ruby>、<ruby>日本語<rt>にほんご</rt></ruby>のニュース<ruby>番組<rt>ばんぐみ</rt></ruby>を<ruby>見<rt>み</rt></ruby>ます。","ex_vi":"Mỗi tối tôi đều xem chương trình thời sự tiếng Nhật."},
          {"jp":"ドラマ","kanji":"","pos":"n","vi":"Phim truyền hình, kịch","icon":"🎬","img":"l28_g4_w2","ex_jp":"このドラマは<ruby>面白<rt>おもしろ</rt></ruby>いし、<ruby>毎週<rt>まいしゅう</rt></ruby><ruby>見<rt>み</rt></ruby>ています。","ex_vi":"Bộ phim truyền hình này hay nên tuần nào tôi cũng xem."},
          {"jp":"かしゅ","kanji":"歌手","pos":"n","vi":"Ca sĩ","icon":"🎤","img":"l28_g4_w3","ex_jp":"<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>歌<rt>うた</rt></ruby>も<ruby>上手<rt>じょうず</rt></ruby>だし、<ruby>人気<rt>にんき</rt></ruby>のある<ruby>歌手<rt>かしゅ</rt></ruby>です。","ex_vi":"Cô ấy hát hay và là một ca sĩ được yêu thích."},
          {"jp":"しょうせつ","kanji":"小説","pos":"n","vi":"Tiểu thuyết","icon":"📖","img":"l28_g4_w4","ex_jp":"<ruby>寝<rt>ね</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に<ruby>日本<rt>にほん</rt></ruby>の<ruby>小説<rt>しょうせつ</rt></ruby>を<ruby>読<rt>よ</rt></ruby>んでいます。","ex_vi":"Trước khi ngủ tôi thường đọc tiểu thuyết Nhật Bản."},
          {"jp":"しょうせつか","kanji":"小説家","pos":"n","vi":"Tiểu thuyết gia, nhà văn","icon":"✍️","img":"l28_g4_w5","ex_jp":"<ruby>将来<rt>しょうらい</rt></ruby>、<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>小説家<rt>しょうせつか</rt></ruby>になりたいです。","ex_vi":"Tương lai tôi muốn trở thành nhà văn nổi tiếng."}
        ]
      },
      {
        name: "Hậu tố nghề nghiệp, Máy móc & Gia đình",
        icon: "👨‍👩‍👧‍👦",
        desc: "Nhà ~, máy ~, con trai/con gái (của mình và của người khác)",
        words: [
          {"jp":"～か","kanji":"～家","pos":"n","vi":"Nhà ~ (chuyên gia, nghề nghiệp)","icon":"🎼","img":"l28_g5_w0","ex_jp":"<ruby>兄<rt>あに</rt></ruby>は<ruby>音楽家<rt>おんがくか</rt></ruby>として<ruby>働<rt>はたら</rt></ruby>いています。","ex_vi":"Anh trai tôi đang làm việc với tư cách là nhạc sĩ."},
          {"jp":"～き","kanji":"～機","pos":"n","vi":"Máy ~ (thiết bị)","icon":"⚙️","img":"l28_g5_w1","ex_jp":"<ruby>新<rt>あたら</rt></ruby>しい<ruby>洗濯機<rt>せんたくき</rt></ruby>と<ruby>掃除機<rt>そうじき</rt></ruby>を<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Tôi đã mua máy giặt và máy hút bụi mới."},
          {"jp":"むすこ","kanji":"息子","pos":"n","vi":"Con trai (của mình)","icon":"👦","img":"l28_g5_w2","ex_jp":"<ruby>息子<rt>むすこ</rt></ruby>は<ruby>今年<rt>ことし</rt></ruby>、<ruby>高校生<rt>こうこうせい</rt></ruby>になりました。","ex_vi":"Con trai tôi năm nay đã lên cấp ba rồi."},
          {"jp":"むすこさん","kanji":"息子さん","pos":"n","vi":"Con trai (của người khác)","icon":"🧑","img":"l28_g5_w3","ex_jp":"<ruby>田中<rt>たなか</rt></ruby>さんの<ruby>息子<rt>むすこ</rt></ruby>さんは<ruby>大学生<rt>だいがくせい</rt></ruby>です。","ex_vi":"Con trai của anh Tanaka là sinh viên đại học."},
          {"jp":"むすめ","kanji":"娘","pos":"n","vi":"Con gái (của mình)","icon":"👧","img":"l28_g5_w4","ex_jp":"<ruby>娘<rt>むすめ</rt></ruby>は<ruby>毎日<rt>まいにち</rt></ruby>、ピアノを<ruby>練習<rt>れんしゅう</rt></ruby>しています。","ex_vi":"Con gái tôi ngày nào cũng luyện tập piano."},
          {"jp":"むすめさん","kanji":"娘さん","pos":"n","vi":"Con gái (của người khác)","icon":"👩","img":"l28_g5_w5","ex_jp":"<ruby>山田<rt>やまだ</rt></ruby>さんの<ruby>娘<rt>むすめ</rt></ruby>さんはとても<ruby>優<rt>やさ</rt></ruby>しいです。","ex_vi":"Con gái của anh Yamada rất dịu dàng."}
        ]
      },
      {
        name: "Bản thân, Tương lai, Phó từ & Liên từ",
        icon: "🔗",
        desc: "Bản thân, tương lai, một lúc, thường thì, hơn nữa, vì vậy",
        words: [
          {"jp":"じぶん","kanji":"自分","pos":"n","vi":"Bản thân, tự mình","icon":"🙋","img":"l28_g6_w0","ex_jp":"<ruby>自分<rt>じぶん</rt></ruby>で<ruby>朝<rt>あさ</rt></ruby>ごはんを<ruby>作<rt>つく</rt></ruby>って<ruby>食<rt>た</rt></ruby>べます。","ex_vi":"Tôi tự mình nấu và ăn bữa sáng."},
          {"jp":"しょうらい","kanji":"将来","pos":"n","vi":"Tương lai","icon":"🌅","img":"l28_g6_w1","ex_jp":"<ruby>将来<rt>しょうらい</rt></ruby>、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>店<rt>みせ</rt></ruby>を<ruby>持<rt>も</rt></ruby>ちたいです。","ex_vi":"Trong tương lai tôi muốn có cửa hàng của riêng mình."},
          {"jp":"しばらく","kanji":"","pos":"adv","vi":"Một lúc, một thời gian","icon":"⏳","img":"l28_g6_w2","ex_jp":"しばらくここで<ruby>待<rt>ま</rt></ruby>っていてください。","ex_vi":"Xin hãy đợi ở đây một lúc nhé."},
          {"jp":"たいてい","kanji":"","pos":"adv","vi":"Thường, thông thường","icon":"🗓️","img":"l28_g6_w3","ex_jp":"<ruby>日曜日<rt>にちようび</rt></ruby>はたいてい<ruby>家<rt>いえ</rt></ruby>でゆっくりします。","ex_vi":"Ngày Chủ nhật tôi thường nghỉ ngơi thư giãn ở nhà."},
          {"jp":"それに","kanji":"","pos":"adv","vi":"Hơn nữa, thêm vào đó","icon":"➕","img":"l28_g6_w4","ex_jp":"この<ruby>部屋<rt>へや</rt></ruby>は<ruby>広<rt>ひろ</rt></ruby>いです。それに、<ruby>静<rt>しず</rt></ruby>かです。","ex_vi":"Căn phòng này rộng. Hơn nữa lại còn yên tĩnh."},
          {"jp":"それで","kanji":"","pos":"adv","vi":"Vì vậy, thế nên","icon":"➡️","img":"l28_g6_w5","ex_jp":"<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>りました。それで、<ruby>試合<rt>しあい</rt></ruby>は<ruby>中止<rt>ちゅうし</rt></ruby>になりました。","ex_vi":"Trời đã mưa. Thế nên trận đấu bị hủy."}
        ]
      },
      {
        name: "Hội thoại & Thông báo sự kiện",
        icon: "📢",
        desc: "Thực ra, hội thoại, thông báo, tham gia, ngày tháng, thứ Bảy",
        words: [
          {"jp":"じつは","kanji":"実は","pos":"adv","vi":"Thực ra, thật ra là","icon":"🤫","img":"l28_g7_w0","ex_jp":"<ruby>実<rt>じつ</rt></ruby>は、<ruby>来月<rt>らいげつ</rt></ruby><ruby>大阪<rt>おおさか</rt></ruby>へ<ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>します。","ex_vi":"Thực ra tháng sau tôi sẽ chuyển nhà đến Osaka."},
          {"jp":"かいわ","kanji":"会話","pos":"n","vi":"Hội thoại","icon":"💬","img":"l28_g7_w1","ex_jp":"<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>友達<rt>ともだち</rt></ruby>と<ruby>日本語<rt>にほんご</rt></ruby>で<ruby>会話<rt>かいわ</rt></ruby>を<ruby>練習<rt>れんしゅう</rt></ruby>します。","ex_vi":"Mỗi ngày tôi luyện hội thoại tiếng Nhật với bạn."},
          {"jp":"おしらせ","kanji":"お知らせ","pos":"n","vi":"Thông báo","icon":"📢","img":"l28_g7_w2","ex_jp":"<ruby>学校<rt>がっこう</rt></ruby>から<ruby>大切<rt>たいせつ</rt></ruby>なお<ruby>知<rt>し</rt></ruby>らせが<ruby>届<rt>とど</rt></ruby>きました。","ex_vi":"Có thông báo quan trọng từ trường gửi đến."},
          {"jp":"さんかします","kanji":"参加します","pos":"v","vi":"Tham gia","icon":"🙋‍♂️","img":"l28_g7_w3","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>のボランティア<ruby>活動<rt>かつどう</rt></ruby>に<ruby>参加<rt>さんか</rt></ruby>します。","ex_vi":"Tôi sẽ tham gia hoạt động tình nguyện cuối tuần."},
          {"jp":"ひにち","kanji":"日にち","pos":"n","vi":"Ngày, ngày tháng","icon":"📅","img":"l28_g7_w4","ex_jp":"パーティーの<ruby>日<rt>ひ</rt></ruby>にちが<ruby>決<rt>き</rt></ruby>まったら<ruby>連絡<rt>れんらく</rt></ruby>します。","ex_vi":"Khi nào chốt ngày tổ chức tiệc tôi sẽ liên lạc."},
          {"jp":"ど","kanji":"土","pos":"n","vi":"Thứ Bảy (viết tắt trên lịch)","icon":"🗓️","img":"l28_g7_w5","ex_jp":"<ruby>土<rt>ど</rt></ruby>・<ruby>日<rt>にち</rt></ruby>は<ruby>会社<rt>かいしゃ</rt></ruby>が<ruby>休<rt>やす</rt></ruby>みです。","ex_vi":"Thứ Bảy và Chủ nhật công ty được nghỉ."}
        ]
      },
      {
        name: "Đọc hiểu: Địa điểm & Hoạt động cộng đồng",
        icon: "🏟️",
        desc: "Nhà thi đấu, miễn phí, mời/rủ, sự kiện",
        words: [
          {"jp":"たいいくかん","kanji":"体育館","pos":"n","vi":"Nhà thi đấu, nhà thể chất","icon":"🏟️","img":"l28_g8_w0","ex_jp":"<ruby>体育館<rt>たいいくかん</rt></ruby>でバスケットボールの<ruby>試合<rt>しあい</rt></ruby>があります。","ex_vi":"Ở nhà thi đấu có trận đấu bóng rổ."},
          {"jp":"むりょう","kanji":"無料","pos":"n","vi":"Miễn phí","icon":"🆓","img":"l28_g8_w1","ex_jp":"このイベントは<ruby>入場<rt>にゅうじょう</rt></ruby>が<ruby>無料<rt>むりょう</rt></ruby>です。","ex_vi":"Sự kiện này vào cửa miễn phí."},
          {"jp":"さそいます","kanji":"誘います","pos":"v","vi":"Mời, rủ","icon":"🤝","img":"l28_g8_w2","ex_jp":"<ruby>友達<rt>ともだち</rt></ruby>を<ruby>映画<rt>えいが</rt></ruby>に<ruby>誘<rt>さそ</rt></ruby>いました。","ex_vi":"Tôi đã rủ bạn đi xem phim."},
          {"jp":"イベント","kanji":"","pos":"n","vi":"Sự kiện","icon":"🎉","img":"l28_g8_w3","ex_jp":"<ruby>来週<rt>らいしゅう</rt></ruby>、<ruby>公園<rt>こうえん</rt></ruby>で<ruby>国際<rt>こくさい</rt></ruby>イベントが<ruby>開<rt>ひら</rt></ruby>かれます。","ex_vi":"Tuần sau sẽ có sự kiện quốc tế tổ chức ở công viên."}
        ]
      }
    ],
    expressions: [
      {"jp":"［ちょっと］お願いがあるんですが。","vi":"Tôi có (chút) việc muốn nhờ...","note":"Câu mở đầu lịch sự, nhẹ nhàng trước khi nhờ vả ai đó giúp đỡ"},
      {"jp":"Vます (bỏ ます) + ながら","vi":"Vừa làm V1 vừa làm V2","note":"Hành động chính đứng ở vế sau (VD: 音楽を聞きながら勉強します — Vừa nghe nhạc vừa học)"},
      {"jp":"普通形 + し、普通形 + し","vi":"Vừa ~ lại vừa ~ (liệt kê đặc điểm / lý do)","note":"Dùng liệt kê nhiều ưu điểm, nhược điểm hoặc nhiều lý do dẫn đến kết quả (thường đi với それに・それで)"},
      {"jp":"うーん...","vi":"Ừm... (khi đang suy nghĩ, cân nhắc hoặc từ chối khéo)","note":"Khác với うん (ừ, đồng ý thân mật); dùng khi do dự trước khi trả lời"}
    ],
    quiz: [
      {"q":"Động từ 「通います（かよいます）」 trong 「大学に通います」 mang nghĩa gì?","opts":["Bán chạy","Đi lại thường xuyên (đi học, đi làm)","Nhảy múa","Mời rủ"],"ans":1},
      {"q":"Phân biệt 「美容院（びよういん）」 và 「病院（びょういん）」:","opts":["美容院 là hiệu làm đẹp, 病院 là bệnh viện","美容院 là bệnh viện, 病院 là hiệu làm đẹp","Cả hai đều là hiệu làm đẹp","美容院 là nhà bếp"],"ans":0},
      {"q":"Liên từ nào dùng để bổ sung thêm lý do/đặc điểm cùng chiều ('Hơn nữa, thêm vào đó')?","opts":["それで","それに","しばらく","たいてい"],"ans":1},
      {"q":"Khi nói về con gái của NGƯỜI KHÁC một cách lịch sự, ta dùng từ nào?","opts":["娘（むすめ）","息子（むすこ）","娘さん（むすめさん）","息子さん（むすこさん）"],"ans":2},
      {"q":"「無料（むりょう）」 trong thông báo sự kiện nghĩa là gì?","opts":["Giá rất đắt","Miễn phí","Nhà thi đấu","Tiền thưởng"],"ans":1},
      {"q":"Câu 「ちょっとお願いがあるんですが」 thường dùng khi nào?","opts":["Khi cảm ơn ai đó","Khi mở lời lịch sự để nhờ vả việc gì đó","Khi xin lỗi vì đi muộn","Khi tạm biệt bạn bè"],"ans":1}
    ]
  },
  {
    num: 29,
    title_jp: "第29課・ことば",
    title_vi: "Bài 29: Tự động từ trạng thái (~ています), Sự cố & Đồ để quên",
    theme: {"accent":"#0D9488","accent2":"#F59E0B","bg":"#F0FDFA","soft":"#CCFBF1"},
    groups: [
      {
        name: "Tự động từ trạng thái (Đóng mở & Điện)",
        icon: "💡",
        desc: "Cửa mở, cửa đóng, đèn sáng, đèn tắt, bị hỏng, bị vỡ",
        words: [
          {"jp":"あきます","kanji":"開きます","pos":"v","vi":"Mở [cửa ~]","icon":"🚪","img":"l29_g0_w0","ex_jp":"ドアが<ruby>開<rt>あ</rt></ruby>いています。","ex_vi":"Cửa đang mở."},
          {"jp":"しまります","kanji":"閉まります","pos":"v","vi":"Đóng [cửa ~]","icon":"🔒","img":"l29_g0_w1","ex_jp":"<ruby>窓<rt>まど</rt></ruby>が<ruby>閉<rt>し</rt></ruby>まっています。","ex_vi":"Cửa sổ đang đóng."},
          {"jp":"つきます","kanji":"","pos":"v","vi":"Sáng [điện ~]","icon":"💡","img":"l29_g0_w2","ex_jp":"<ruby>部屋<rt>へや</rt></ruby>の<ruby>電気<rt>でんき</rt></ruby>がついています。","ex_vi":"Đèn trong phòng đang sáng."},
          {"jp":"きえます","kanji":"消えます","pos":"v","vi":"Tắt [điện ~]","icon":"🌙","img":"l29_g0_w3","ex_jp":"テレビの<ruby>電気<rt>でんき</rt></ruby>が<ruby>消<rt>き</rt></ruby>えています。","ex_vi":"Tivi đang tắt."},
          {"jp":"こわれます","kanji":"壊れます","pos":"v","vi":"Hỏng [cái ghế bị ~]","icon":"🪑","img":"l29_g0_w4","ex_jp":"このいすは<ruby>壊<rt>こわ</rt></ruby>れています。","ex_vi":"Chiếc ghế này bị hỏng rồi."},
          {"jp":"われます","kanji":"割れます","pos":"v","vi":"Vỡ [cái cốc bị ~]","icon":"🥛","img":"l29_g0_w5","ex_jp":"ガラスのコップが<ruby>割<rt>わ</rt></ruby>れてしまいました。","ex_vi":"Chiếc cốc thủy tinh bị vỡ mất rồi."}
        ]
      },
      {
        name: "Tự động từ trạng thái (Hư hại & Vận hành)",
        icon: "🔧",
        desc: "Bị gãy, bị rách, bị bẩn, có gắn túi, tuột cúc, dừng lại",
        words: [
          {"jp":"おれます","kanji":"折れます","pos":"v","vi":"Gãy [cái cây bị ~]","icon":"🌿","img":"l29_g1_w0","ex_jp":"<ruby>台風<rt>たいふう</rt></ruby>で<ruby>木<rt>き</rt></ruby>の<ruby>枝<rt>えだ</rt></ruby>が<ruby>折<rt>お</rt></ruby>れました。","ex_vi":"Cành cây bị gãy vì cơn bão."},
          {"jp":"やぶれます","kanji":"破れます","pos":"v","vi":"Rách [tờ giấy bị ~]","icon":"📄","img":"l29_g1_w1","ex_jp":"<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>袋<rt>ふくろ</rt></ruby>が<ruby>破<rt>やぶ</rt></ruby>れています。","ex_vi":"Chiếc túi quan trọng bị rách rồi."},
          {"jp":"よごれます","kanji":"汚れます","pos":"v","vi":"Bẩn [quần áo bị ~]","icon":"👕","img":"l29_g1_w2","ex_jp":"<ruby>白<rt>しろ</rt></ruby>いシャツが<ruby>汚<rt>よご</rt></ruby>れてしまいました。","ex_vi":"Chiếc áo sơ mi trắng bị bẩn mất rồi."},
          {"jp":"つきます","kanji":"付きます","pos":"v","vi":"Có gắn, có kèm theo [túi]","icon":"🎒","img":"l29_g1_w3","ex_jp":"このかばんにはポケットが<ruby>付<rt>つ</rt></ruby>いています。","ex_vi":"Chiếc cặp này có gắn kèm túi nhỏ."},
          {"jp":"はずれます","kanji":"外れます","pos":"v","vi":"Tuột, bung [cúc áo bị ~]","icon":"🪡","img":"l29_g1_w4","ex_jp":"コートのボタンが<ruby>外<rt>はず</rt></ruby>れていますよ。","ex_vi":"Cúc áo khoác của bạn bị tuột kìa."},
          {"jp":"とまります","kanji":"止まります","pos":"v","vi":"Dừng lại [xe hơi, thang máy ~]","icon":"🛑","img":"l29_g1_w5","ex_jp":"エレベーターが<ruby>急<rt>きゅう</rt></ruby>に<ruby>止<rt>と</rt></ruby>まりました。","ex_vi":"Thang máy đột nhiên dừng lại."}
        ]
      },
      {
        name: "Hành động xử lý sự cố & Dọn dẹp",
        icon: "🧹",
        desc: "Nhầm/sai, đánh rơi, được khóa, lau chùi, thay mới, dọn dẹp",
        words: [
          {"jp":"まちがえます","kanji":"","pos":"v","vi":"Nhầm, sai","icon":"❌","img":"l29_g2_w0","ex_jp":"<ruby>電話番号<rt>でんわばんごう</rt></ruby>をまちがえてしまいました。","ex_vi":"Tôi lỡ bấm nhầm số điện thoại mất rồi."},
          {"jp":"おとします","kanji":"落とします","pos":"v","vi":"Đánh rơi","icon":"👛","img":"l29_g2_w1","ex_jp":"<ruby>道<rt>みち</rt></ruby>で<ruby>財布<rt>さいふ</rt></ruby>を<ruby>落<rt>お</rt></ruby>としてしまいました。","ex_vi":"Tôi lỡ đánh rơi chiếc ví trên đường mất rồi."},
          {"jp":"かかります","kanji":"掛かります","pos":"v","vi":"Được khóa [ổ khóa ~]","icon":"🔐","img":"l29_g2_w2","ex_jp":"ドアにかぎが<ruby>掛<rt>か</rt></ruby>かっています。","ex_vi":"Cửa đang được khóa."},
          {"jp":"ふきます","kanji":"","pos":"v","vi":"Lau, chùi","icon":"🧽","img":"l29_g2_w3","ex_jp":"<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>にテーブルをふきます。","ex_vi":"Tôi lau bàn trước khi ăn cơm."},
          {"jp":"とりかえます","kanji":"取り替えます","pos":"v","vi":"Thay, đổi mới","icon":"🔋","img":"l29_g2_w4","ex_jp":"<ruby>時計<rt>とけい</rt></ruby>の<ruby>電池<rt>でんち</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>替<rt>か</rt></ruby>えました。","ex_vi":"Tôi đã thay pin cho đồng hồ."},
          {"jp":"かたづけます","kanji":"片づけます","pos":"v","vi":"Dọn dẹp","icon":"✨","img":"l29_g2_w5","ex_jp":"テストの<ruby>前<rt>まえ</rt></ruby>に<ruby>部屋<rt>へや</rt></ruby>を<ruby>片<rt>かた</rt></ruby>づけます。","ex_vi":"Tôi dọn dẹp phòng trước kỳ thi."}
        ]
      },
      {
        name: "Đồ dùng ăn uống & Vật dụng",
        icon: "🍽️",
        desc: "Cái đĩa, cái bát, cái cốc, thủy tinh, cái túi, giấy tờ",
        words: [
          {"jp":"[お]さら","kanji":"[お]皿","pos":"n","vi":"Cái đĩa","icon":"🍽️","img":"l29_g3_w0","ex_jp":"<ruby>食<rt>た</rt></ruby>べた<ruby>後<rt>あと</rt></ruby>でお<ruby>皿<rt>さら</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>いました。","ex_vi":"Sau khi ăn xong tôi đã rửa đĩa."},
          {"jp":"[お]ちゃわん","kanji":"","pos":"n","vi":"Cái bát (ăn cơm)","icon":"🍚","img":"l29_g3_w1","ex_jp":"<ruby>新<rt>あたら</rt></ruby>しいおちゃわんを<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Tôi đã mua một chiếc bát ăn cơm mới."},
          {"jp":"コップ","kanji":"","pos":"n","vi":"Cái cốc","icon":"🥤","img":"l29_g3_w2","ex_jp":"コップに<ruby>冷<rt>つめ</rt></ruby>たい<ruby>水<rt>みず</rt></ruby>を<ruby>入<rt>い</rt></ruby>れます。","ex_vi":"Tôi rót nước lạnh vào cốc."},
          {"jp":"ガラス","kanji":"","pos":"n","vi":"Thủy tinh, kính","icon":"🪟","img":"l29_g3_w3","ex_jp":"<ruby>窓<rt>まど</rt></ruby>のガラスがとてもきれいです。","ex_vi":"Kính cửa sổ rất sạch và trong."},
          {"jp":"ふくろ","kanji":"袋","pos":"n","vi":"Cái túi, bao","icon":"🛍️","img":"l29_g3_w4","ex_jp":"<ruby>買<rt>か</rt></ruby>い<ruby>物<rt>もの</rt></ruby>の<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>袋<rt>ふくろ</rt></ruby>に<ruby>入<rt>い</rt></ruby>れます。","ex_vi":"Tôi cho đồ mua sắm vào túi."},
          {"jp":"しょるい","kanji":"書類","pos":"n","vi":"Giấy tờ, hồ sơ","icon":"📑","img":"l29_g3_w5","ex_jp":"この<ruby>書類<rt>しょるい</rt></ruby>に<ruby>名前<rt>なまえ</rt></ruby>を<ruby>書<rt>か</rt></ruby>いてください。","ex_vi":"Xin hãy viết tên vào bộ hồ sơ này."}
        ]
      },
      {
        name: "Thiên nhiên, Địa điểm & Giao tiếp",
        icon: "👮",
        desc: "Cành cây, nhân viên nhà ga, bốt cảnh sát, diễn văn, hồi âm, Truyện Genji",
        words: [
          {"jp":"えだ","kanji":"枝","pos":"n","vi":"Cành cây","icon":"🌳","img":"l29_g4_w0","ex_jp":"<ruby>桜<rt>さくら</rt></ruby>の<ruby>枝<rt>えだ</rt></ruby>にきれいな<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>きました。","ex_vi":"Hoa đẹp đã nở trên cành cây anh đào."},
          {"jp":"えきいん","kanji":"駅員","pos":"n","vi":"Nhân viên nhà ga","icon":"🚉","img":"l29_g4_w1","ex_jp":"<ruby>駅員<rt>えきいん</rt></ruby>さんに<ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きました。","ex_vi":"Tôi đã hỏi nhân viên nhà ga về đồ để quên."},
          {"jp":"こうばん","kanji":"交番","pos":"n","vi":"Đồn cảnh sát, bốt cảnh sát","icon":"🚓","img":"l29_g4_w2","ex_jp":"<ruby>交番<rt>こうばん</rt></ruby>は<ruby>道<rt>みち</rt></ruby>の<ruby>角<rt>かど</rt></ruby>にあります。","ex_vi":"Bốt cảnh sát nằm ở góc đường."},
          {"jp":"スピーチ","kanji":"","pos":"n","vi":"Bài phát biểu, diễn văn","icon":"🎙️","img":"l29_g4_w3","ex_jp":"<ruby>明日<rt>あした</rt></ruby>、クラスで<ruby>日本語<rt>にほんご</rt></ruby>のスピーチをします。","ex_vi":"Ngày mai tôi sẽ phát biểu bằng tiếng Nhật trước lớp."},
          {"jp":"へんじ","kanji":"返事","pos":"n","vi":"Trả lời, hồi âm","icon":"✉️","img":"l29_g4_w4","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>にメールの<ruby>返事<rt>へんじ</rt></ruby>を<ruby>送<rt>おく</rt></ruby>りました。","ex_vi":"Tôi đã gửi email hồi âm cho thầy giáo."},
          {"jp":"げんじものがたり","kanji":"源氏物語","pos":"n","vi":"Truyện Genji (tiểu thuyết cổ thời Heian)","icon":"📜","img":"l29_g4_w5","ex_jp":"<ruby>源氏物語<rt>げんじものがたり</rt></ruby>は<ruby>日本<rt>にほん</rt></ruby>の<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>古<rt>ふる</rt></ruby>い<ruby>小説<rt>しょうせつ</rt></ruby>です。","ex_vi":"Truyện Genji là tiểu thuyết cổ nổi tiếng của Nhật Bản."}
        ]
      },
      {
        name: "Hội thoại: Quên đồ trên tàu",
        icon: "🚆",
        desc: "Đoàn tàu vừa rồi, đồ để quên, cỡ này, phía ~, túi áo/quần, quanh ~",
        words: [
          {"jp":"いまのでんしゃ","kanji":"今の電車","pos":"n","vi":"Đoàn tàu vừa rồi","icon":"🚆","img":"l29_g5_w0","ex_jp":"<ruby>今<rt>いま</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>にかばんを<ruby>忘<rt>わす</rt></ruby>れてしまいました。","ex_vi":"Tôi lỡ để quên cặp trên chuyến tàu vừa rồi mất rồi."},
          {"jp":"わすれもの","kanji":"忘れ物","pos":"n","vi":"Đồ để quên, vật để quên","icon":"🎒","img":"l29_g5_w1","ex_jp":"<ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>がないか<ruby>確認<rt>かくにん</rt></ruby>してください。","ex_vi":"Hãy kiểm tra xem có để quên đồ gì không nhé."},
          {"jp":"このくらい","kanji":"","pos":"adv","vi":"Khoảng ngần này, cỡ này","icon":"📏","img":"l29_g5_w2","ex_jp":"かばんの<ruby>大<rt>おお</rt></ruby>きさはこのくらいです。","ex_vi":"Kích cỡ của chiếc cặp khoảng ngần này ạ."},
          {"jp":"～がわ","kanji":"～側","pos":"n","vi":"Phía ~, bên ~","icon":"↔️","img":"l29_g5_w3","ex_jp":"<ruby>駅<rt>えき</rt></ruby>の<ruby>左側<rt>ひだりがわ</rt></ruby>に<ruby>出口<rt>でぐち</rt></ruby>があります。","ex_vi":"Ở phía bên trái nhà ga có lối ra."},
          {"jp":"ポケット","kanji":"","pos":"n","vi":"Túi áo, túi quần","icon":"🧥","img":"l29_g5_w4","ex_jp":"<ruby>上着<rt>うわぎ</rt></ruby>のポケットに<ruby>切符<rt>きっぷ</rt></ruby>を<ruby>入<rt>い</rt></ruby>れました。","ex_vi":"Tôi đã bỏ vé tàu vào túi áo khoác."},
          {"jp":"～へん","kanji":"～辺","pos":"n","vi":"Xung quanh ~, chỗ ~","icon":"📍","img":"l29_g5_w5","ex_jp":"この<ruby>辺<rt>へん</rt></ruby>にコンビニはありますか。","ex_vi":"Quanh đây có cửa hàng tiện lợi nào không?"}
        ]
      },
      {
        name: "Hội thoại & Đọc hiểu: Động đất (Phần 1)",
        icon: "🌋",
        desc: "Giá hành lý trên tàu, nếu không lầm thì, động đất, bức tường, kim đồng hồ, chỉ",
        words: [
          {"jp":"あみだな","kanji":"網棚","pos":"n","vi":"Giá lưới, giá hành lý (trên tàu)","icon":"🧳","img":"l29_g6_w0","ex_jp":"<ruby>網棚<rt>あみだな</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>にかばんを<ruby>置<rt>お</rt></ruby>きました。","ex_vi":"Tôi đã đặt chiếc cặp lên giá hành lý trên tàu."},
          {"jp":"たしか","kanji":"確か","pos":"adv","vi":"Nếu không lầm thì, hình như","icon":"🤔","img":"l29_g6_w1","ex_jp":"<ruby>確<rt>たし</rt></ruby>か、<ruby>会議<rt>かいぎ</rt></ruby>は<ruby>3時<rt>さんじ</rt></ruby>からでした。","ex_vi":"Nếu tôi không nhầm thì cuộc họp bắt đầu từ 3 giờ."},
          {"jp":"じしん","kanji":"地震","pos":"n","vi":"Động đất","icon":"🌋","img":"l29_g6_w2","ex_jp":"ゆうべ、<ruby>大<rt>おお</rt></ruby>きい<ruby>地震<rt>じしん</rt></ruby>がありました。","ex_vi":"Tối qua đã có một trận động đất lớn."},
          {"jp":"かべ","kanji":"壁","pos":"n","vi":"Bức tường","icon":"🧱","img":"l29_g6_w3","ex_jp":"<ruby>壁<rt>かべ</rt></ruby>にきれいなカレンダーが<ruby>掛<rt>か</rt></ruby>かっています。","ex_vi":"Trên tường có treo một tờ lịch đẹp."},
          {"jp":"はり","kanji":"針","pos":"n","vi":"Kim đồng hồ","icon":"🕰️","img":"l29_g6_w4","ex_jp":"<ruby>時計<rt>とけい</rt></ruby>の<ruby>針<rt>はり</rt></ruby>が<ruby>5時<rt>ごじ</rt></ruby>で<ruby>止<rt>と</rt></ruby>まっています。","ex_vi":"Kim đồng hồ đang dừng lại ở số 5 giờ."},
          {"jp":"さします","kanji":"指します","pos":"v","vi":"Chỉ (kim đồng hồ chỉ ~)","icon":"👆","img":"l29_g6_w5","ex_jp":"<ruby>時計<rt>とけい</rt></ruby>の<ruby>針<rt>はり</rt></ruby>は<ruby>12時<rt>じゅうにじ</rt></ruby>を<ruby>指<rt>さ</rt></ruby>しています。","ex_vi":"Kim đồng hồ đang chỉ 12 giờ."}
        ]
      },
      {
        name: "Đọc hiểu: Động đất & Tin tức (Phần 2)",
        icon: "📺",
        desc: "Trước nhà ga, đổ/ngã, phía tây, hướng ~, cháy, phóng viên",
        words: [
          {"jp":"えきまえ","kanji":"駅前","pos":"n","vi":"Khu vực trước nhà ga","icon":"🏙️","img":"l29_g7_w0","ex_jp":"<ruby>駅前<rt>えきまえ</rt></ruby>に<ruby>大<rt>おお</rt></ruby>きいデパートができました。","ex_vi":"Trước nhà ga vừa xây xong một trung tâm thương mại lớn."},
          {"jp":"たおれます","kanji":"倒れます","pos":"v","vi":"Đổ, ngã đổ","icon":"🌲","img":"l29_g7_w1","ex_jp":"<ruby>強<rt>つよ</rt></ruby>い<ruby>風<rt>かぜ</rt></ruby>で<ruby>古<rt>ふる</rt></ruby>い<ruby>木<rt>き</rt></ruby>が<ruby>倒<rt>たお</rt></ruby>れました。","ex_vi":"Cây cổ thụ đã bị đổ do gió mạnh."},
          {"jp":"にし","kanji":"西","pos":"n","vi":"Phía tây","icon":"🧭","img":"l29_g7_w2","ex_jp":"<ruby>図書館<rt>としょかん</rt></ruby>はこの<ruby>通<rt>とお</rt></ruby>りの<ruby>西<rt>にし</rt></ruby>にあります。","ex_vi":"Thư viện nằm ở phía tây con đường này."},
          {"jp":"～のほう","kanji":"～の方","pos":"n","vi":"Hướng ~, phía ~","icon":"➡️","img":"l29_g7_w3","ex_jp":"<ruby>西<rt>にし</rt></ruby>の<ruby>方<rt>ほう</rt></ruby>から<ruby>黒<rt>くろ</rt></ruby>い<ruby>雲<rt>くも</rt></ruby>が<ruby>来<rt>き</rt></ruby>ました。","ex_vi":"Mây đen đang kéo đến từ phía tây."},
          {"jp":"もえます","kanji":"燃えます","pos":"v","vi":"Cháy","icon":"🔥","img":"l29_g7_w4","ex_jp":"<ruby>紙<rt>かみ</rt></ruby>や<ruby>木<rt>き</rt></ruby>はよく<ruby>燃<rt>も</rt></ruby>えます。","ex_vi":"Giấy và gỗ rất dễ cháy."},
          {"jp":"レポーター","kanji":"","pos":"n","vi":"Phóng viên (hiện trường)","icon":"🎤","img":"l29_g7_w5","ex_jp":"テレビのレポーターが<ruby>駅前<rt>えきまえ</rt></ruby>からニュースを<ruby>伝<rt>つた</rt></ruby>えています。","ex_vi":"Phóng viên truyền hình đang đưa tin từ trước nhà ga."}
        ]
      }
    ],
    expressions: [
      {"jp":"お先にどうぞ。（おさきにどうぞ。）","vi":"Xin mời anh/chị đi trước.","note":"Câu nói lịch sự dùng khi nhường người khác đi hoặc làm việc gì trước mình"},
      {"jp":"覚えていません。（おぼえていません。）","vi":"Tôi không nhớ.","note":"Diễn tả trạng thái không nhớ (khác với 忘れました nhấn mạnh hành động đã quên)"},
      {"jp":"［ああ、］よかった。","vi":"Ồ, may quá!","note":"Câu cảm thán bày tỏ sự nhẹ nhõm sau khi hết lo lắng (VD: tìm lại được đồ để quên)"},
      {"jp":"Vています（Trạng thái） & Vてしまいました","vi":"Đang trong trạng thái ~ / Đã lỡ ~ mất rồi (hoặc hoàn tất xong xuôi)","note":"Hai mẫu ngữ pháp trọng tâm Bài 29: ドアが開いています (cửa đang mở), 財布を落としてしまいました (lỡ đánh rơi ví)"}
    ],
    quiz: [
      {"q":"Khi muốn nói 'Cửa sổ đang mở' (miêu tả trạng thái trước mắt), câu nào đúng?","opts":["窓を開けています","窓が開いています","窓が閉まります","窓が壊しました"],"ans":1},
      {"q":"Phân biệt 「割れます・折れます・破れます」 lần lượt dùng cho:","opts":["Cốc vỡ / Cành cây gãy / Giấy rách","Giấy rách / Cốc vỡ / Cành cây gãy","Cành cây gãy / Giấy rách / Cốc vỡ","Đèn tắt / Cửa đóng / Cúc tuột"],"ans":0},
      {"q":"「交番（こうばん）」 và 「駅員（えきいん）」 lần lượt có nghĩa là gì?","opts":["Bốt cảnh sát / Nhân viên nhà ga","Nhân viên nhà ga / Bốt cảnh sát","Trước nhà ga / Phóng viên","Giá hành lý / Đồ để quên"],"ans":0},
      {"q":"Khi nói 'Tôi lỡ đánh rơi ví mất rồi', dùng động từ nào?","opts":["財布を落としてしまいました","財布が落ちてしまいました","財布を忘れてしまいました","財布を片づけました"],"ans":0},
      {"q":"「網棚（あみだな）」 là vị trí nào trên tàu điện?","opts":["Cửa tàu","Giá lưới để hành lý phía trên","Ghế ngồi ưu tiên","Phòng soát vé"],"ans":1},
      {"q":"Câu 「ああ、よかった。」 được dùng trong tình huống nào?","opts":["Khi mời ai đó đi trước","Khi không nhớ rõ điều gì","Khi thở phào nhẹ nhõm vì hết lo lắng","Khi hỏi đường đến nhà ga"],"ans":2}
    ]
  },
  {
    num: 30,
    title_jp: "第30課・ことば",
    title_vi: "Bài 30: Trạng thái chuẩn bị (~てあります / ~ておきます) & Đời sống",
    theme: {"accent":"#0EA5E9","accent2":"#F59E0B","bg":"#F0F9FF","soft":"#E0F2FE"},
    groups: [
      {
        name: "Động từ bày trí & sắp đặt (Phần 1)",
        icon: "🖼️",
        desc: "Dán lên, treo lên, trang trí, xếp thành hàng, trồng cây, đưa về chỗ cũ",
        words: [
          {"jp":"はります","kanji":"貼ります","pos":"v","vi":"Dán, dán lên","icon":"📌","img":"l30_g0_w0","ex_jp":"<ruby>壁<rt>かべ</rt></ruby>にポスターを<ruby>貼<rt>は</rt></ruby>ります。","ex_vi":"Tôi dán áp phích lên tường."},
          {"jp":"かけます","kanji":"掛けます","pos":"v","vi":"Treo (tranh, đồng hồ...)","icon":"🖼️","img":"l30_g0_w1","ex_jp":"<ruby>壁<rt>かべ</rt></ruby>に<ruby>絵<rt>え</rt></ruby>を<ruby>掛<rt>か</rt></ruby>けます。","ex_vi":"Tôi treo bức tranh lên tường."},
          {"jp":"かざります","kanji":"飾ります","pos":"v","vi":"Trang trí, trưng bày","icon":"💐","img":"l30_g0_w2","ex_jp":"<ruby>部屋<rt>へや</rt></ruby>にきれいな<ruby>花<rt>はな</rt></ruby>を<ruby>飾<rt>かざ</rt></ruby>ります。","ex_vi":"Tôi trang trí phòng bằng những bông hoa đẹp."},
          {"jp":"ならべます","kanji":"並べます","pos":"v","vi":"Xếp thành hàng, bày ra","icon":"📚","img":"l30_g0_w3","ex_jp":"<ruby>机<rt>つくえ</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>に<ruby>本<rt>ほん</rt></ruby>を<ruby>並<rt>なら</rt></ruby>べます。","ex_vi":"Tôi xếp sách thành hàng trên bàn."},
          {"jp":"うえます","kanji":"植えます","pos":"v","vi":"Trồng (cây, hoa)","icon":"🌱","img":"l30_g0_w4","ex_jp":"<ruby>庭<rt>にわ</rt></ruby>に<ruby>桜<rt>さくら</rt></ruby>の<ruby>木<rt>き</rt></ruby>を<ruby>植<rt>う</rt></ruby>えます。","ex_vi":"Tôi trồng cây hoa anh đào trong vườn."},
          {"jp":"もどします","kanji":"戻します","pos":"v","vi":"Đưa về, trả về chỗ cũ","icon":"↩️","img":"l30_g0_w5","ex_jp":"<ruby>本<rt>ほん</rt></ruby>を<ruby>元<rt>もと</rt></ruby>の<ruby>所<rt>ところ</rt></ruby>に<ruby>戻<rt>もど</rt></ruby>します。","ex_vi":"Tôi trả quyển sách về vị trí ban đầu."}
        ]
      },
      {
        name: "Động từ thu dọn & chuẩn bị học (Phần 2)",
        icon: "📝",
        desc: "Gom lại/tóm tắt, cất vào, quyết định, chuẩn bị bài mới, ôn bài cũ, để nguyên",
        words: [
          {"jp":"まとめます","kanji":"","pos":"v","vi":"Gom lại, nhóm lại, tóm tắt","icon":"🗂️","img":"l30_g1_w0","ex_jp":"<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>意見<rt>いけん</rt></ruby>をレポートにまとめます。","ex_vi":"Tôi tổng hợp ý kiến cuộc họp vào báo cáo."},
          {"jp":"しまいます","kanji":"","pos":"v","vi":"Cất vào, để vào chỗ kín","icon":"🗄️","img":"l30_g1_w1","ex_jp":"<ruby>使<rt>つか</rt></ruby>った<ruby>道具<rt>どうぐ</rt></ruby>を<ruby>箱<rt>はこ</rt></ruby>にしまいます。","ex_vi":"Tôi cất dụng cụ đã dùng vào trong hộp."},
          {"jp":"きめます","kanji":"決めます","pos":"v","vi":"Quyết định","icon":"✅","img":"l30_g1_w2","ex_jp":"みんなで<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>予定<rt>よてい</rt></ruby>を<ruby>決<rt>き</rt></ruby>めます。","ex_vi":"Mọi người cùng quyết định kế hoạch du lịch."},
          {"jp":"よしゅうします","kanji":"予習します","pos":"v","vi":"Chuẩn bị bài mới (trước giờ học)","icon":"📖","img":"l30_g1_w3","ex_jp":"<ruby>授業<rt>じゅぎょう</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>新<rt>あたら</rt></ruby>しい<ruby>単語<rt>たんご</rt></ruby>を<ruby>予習<rt>よしゅう</rt></ruby>します。","ex_vi":"Trước giờ học tôi chuẩn bị trước từ vựng mới."},
          {"jp":"ふくしゅうします","kanji":"復習します","pos":"v","vi":"Ôn bài cũ (sau giờ học)","icon":"✍️","img":"l30_g1_w4","ex_jp":"<ruby>家<rt>いえ</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>ってから<ruby>今日<rt>きょう</rt></ruby>の<ruby>文法<rt>ぶんぽう</rt></ruby>を<ruby>復習<rt>ふくしゅう</rt></ruby>します。","ex_vi":"Sau khi về nhà tôi ôn lại ngữ pháp hôm nay."},
          {"jp":"そのままにします","kanji":"","pos":"v","vi":"Để nguyên như thế","icon":"🪑","img":"l30_g1_w5","ex_jp":"いすは<ruby>後<rt>あと</rt></ruby>で<ruby>使<rt>つか</rt></ruby>いますから、そのままにしておきます。","ex_vi":"Lát nữa còn dùng ghế nên tôi để nguyên như thế."}
        ]
      },
      {
        name: "Học tập, Họp hành & Kế hoạch",
        icon: "📅",
        desc: "Giờ học, bài giảng, cuộc họp, kế hoạch, bản thông báo, lịch làm việc",
        words: [
          {"jp":"じゅぎょう","kanji":"授業","pos":"n","vi":"Giờ học, buổi học","icon":"🏫","img":"l30_g2_w0","ex_jp":"<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>授業<rt>じゅぎょう</rt></ruby>は<ruby>朝<rt>あさ</rt></ruby><ruby>9時<rt>くじ</rt></ruby>から<ruby>始<rt>はじ</rt></ruby>まります。","ex_vi":"Giờ học tiếng Nhật bắt đầu từ 9 giờ sáng."},
          {"jp":"こうぎ","kanji":"講義","pos":"n","vi":"Bài giảng (ở đại học)","icon":"🎓","img":"l30_g2_w1","ex_jp":"<ruby>大学<rt>だいがく</rt></ruby>で<ruby>面白<rt>おもしろ</rt></ruby>い<ruby>歴史<rt>れきし</rt></ruby>の<ruby>講義<rt>こうぎ</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きました。","ex_vi":"Tôi đã nghe một bài giảng lịch sử thú vị ở đại học."},
          {"jp":"ミーティング","kanji":"","pos":"n","vi":"Cuộc họp, buổi họp nhóm","icon":"🤝","img":"l30_g2_w2","ex_jp":"<ruby>午後<rt>ごご</rt></ruby><ruby>2時<rt>にじ</rt></ruby>から<ruby>会議室<rt>かいぎしつ</rt></ruby>でミーティングがあります。","ex_vi":"Từ 2 giờ chiều có cuộc họp ở phòng họp."},
          {"jp":"よてい","kanji":"予定","pos":"n","vi":"Kế hoạch, dự định","icon":"🗓️","img":"l30_g2_w3","ex_jp":"<ruby>来週<rt>らいしゅう</rt></ruby>の<ruby>週末<rt>しゅうまつ</rt></ruby>は<ruby>友達<rt>ともだち</rt></ruby>と<ruby>会<rt>あ</rt></ruby>う<ruby>予定<rt>よてい</rt></ruby>です。","ex_vi":"Cuối tuần sau tôi có dự định gặp bạn."},
          {"jp":"おしらせ","kanji":"お知らせ","pos":"n","vi":"Bản thông báo, tin báo","icon":"📢","img":"l30_g2_w4","ex_jp":"<ruby>掲示板<rt>けいじばん</rt></ruby>に<ruby>試験<rt>しけん</rt></ruby>のお<ruby>知<rt>し</rt></ruby>らせが<ruby>貼<rt>は</rt></ruby>ってあります。","ex_vi":"Trên bảng tin có dán thông báo về kỳ thi."},
          {"jp":"よていひょう","kanji":"予定表","pos":"n","vi":"Lịch làm việc, bảng kế hoạch","icon":"📋","img":"l30_g2_w5","ex_jp":"<ruby>今月<rt>こんげつ</rt></ruby>の<ruby>予定表<rt>よていひょう</rt></ruby>をみんなに<ruby>配<rt>くば</rt></ruby>りました。","ex_vi":"Tôi đã phát lịch làm việc tháng này cho mọi người."}
        ]
      },
      {
        name: "Tài liệu & Đồ vật trong nhà (Phần 1)",
        icon: "🏺",
        desc: "Sách hướng dẫn du lịch, tờ lịch, poster, thùng rác, búp bê, lọ hoa",
        words: [
          {"jp":"ガイドブック","kanji":"","pos":"n","vi":"Sách hướng dẫn du lịch","icon":"🗺️","img":"l30_g3_w0","ex_jp":"<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>京都<rt>きょうと</rt></ruby>のガイドブックを<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Trước chuyến đi tôi đã mua sách hướng dẫn du lịch Kyoto."},
          {"jp":"カレンダー","kanji":"","pos":"n","vi":"Lịch, tờ lịch","icon":"📆","img":"l30_g3_w1","ex_jp":"カレンダーに<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>予定<rt>よてい</rt></ruby>が<ruby>書<rt>か</rt></ruby>いてあります。","ex_vi":"Trên lịch có viết sẵn các kế hoạch quan trọng."},
          {"jp":"ポスター","kanji":"","pos":"n","vi":"Poster, tờ áp phích","icon":"🎨","img":"l30_g3_w2","ex_jp":"<ruby>部屋<rt>へや</rt></ruby>の<ruby>壁<rt>かべ</rt></ruby>に<ruby>好<rt>す</rt></ruby>きな<ruby>映画<rt>えいが</rt></ruby>のポスターが<ruby>貼<rt>は</rt></ruby>ってあります。","ex_vi":"Trên tường phòng có dán áp phích bộ phim yêu thích."},
          {"jp":"ごみばこ","kanji":"ごみ箱","pos":"n","vi":"Thùng rác","icon":"🗑️","img":"l30_g3_w3","ex_jp":"<ruby>机<rt>つくえ</rt></ruby>の<ruby>横<rt>よこ</rt></ruby>にごみ<ruby>箱<rt>ばこ</rt></ruby>が<ruby>置<rt>お</rt></ruby>いてあります。","ex_vi":"Bên cạnh bàn làm việc có đặt một chiếc thùng rác."},
          {"jp":"にんぎょう","kanji":"人形","pos":"n","vi":"Con búp bê, con rối","icon":"🪆","img":"l30_g3_w4","ex_jp":"<ruby>棚<rt>たな</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>にかわいい<ruby>日本<rt>にほん</rt></ruby>の<ruby>人形<rt>にんぎょう</rt></ruby>が<ruby>飾<rt>かざ</rt></ruby>ってあります。","ex_vi":"Trên kệ có trưng bày một con búp bê Nhật rất dễ thương."},
          {"jp":"かびん","kanji":"花瓶","pos":"n","vi":"Lọ hoa, bình hoa","icon":"🏺","img":"l30_g3_w5","ex_jp":"テーブルの<ruby>上<rt>うえ</rt></ruby>の<ruby>花瓶<rt>かびん</rt></ruby>に<ruby>花<rt>はな</rt></ruby>が<ruby>入<rt>い</rt></ruby>れてあります。","ex_vi":"Trong lọ hoa trên bàn có cắm sẵn hoa."}
        ]
      },
      {
        name: "Đồ đạc & Không gian nhà ở (Phần 2)",
        icon: "🏠",
        desc: "Cái gương, ngăn kéo, lối vào nhà, hành lang, bức tường, cái ao",
        words: [
          {"jp":"かがみ","kanji":"鏡","pos":"n","vi":"Cái gương","icon":"🪞","img":"l30_g4_w0","ex_jp":"<ruby>毎朝<rt>まいあさ</rt></ruby>、<ruby>鏡<rt>かがみ</rt></ruby>を<ruby>見<rt>み</rt></ruby>て<ruby>髪<rt>かみ</rt></ruby>を<ruby>直<rt>なお</rt></ruby>します。","ex_vi":"Mỗi sáng tôi soi gương để chỉnh lại tóc."},
          {"jp":"ひきだし","kanji":"引き出し","pos":"n","vi":"Ngăn kéo","icon":"🗄️","img":"l30_g4_w1","ex_jp":"はさみは<ruby>机<rt>つくえ</rt></ruby>の<ruby>引<rt>ひ</rt></ruby>き<ruby>出<rt>だ</rt></ruby>しにしまってあります。","ex_vi":"Cái kéo được cất sẵn trong ngăn kéo bàn."},
          {"jp":"げんかん","kanji":"玄関","pos":"n","vi":"Lối vào nhà, hiên cửa","icon":"🚪","img":"l30_g4_w2","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>の<ruby>家<rt>いえ</rt></ruby>では<ruby>玄関<rt>げんかん</rt></ruby>で<ruby>靴<rt>くつ</rt></ruby>を<ruby>脱<rt>ぬ</rt></ruby>ぎます。","ex_vi":"Ở nhà kiểu Nhật, mọi người cởi giày ở lối vào."},
          {"jp":"ろうか","kanji":"廊下","pos":"n","vi":"Hành lang","icon":"🚶","img":"l30_g4_w3","ex_jp":"<ruby>学校<rt>がっこう</rt></ruby>の<ruby>廊下<rt>ろうか</rt></ruby>を<ruby>走<rt>はし</rt></ruby>らないでください。","ex_vi":"Xin đừng chạy ở hành lang trường học."},
          {"jp":"かべ","kanji":"壁","pos":"n","vi":"Bức tường","icon":"🧱","img":"l30_g4_w4","ex_jp":"<ruby>白<rt>しろ</rt></ruby>い<ruby>壁<rt>かべ</rt></ruby>に<ruby>時計<rt>とけい</rt></ruby>が<ruby>掛<rt>か</rt></ruby>けてあります。","ex_vi":"Trên bức tường trắng có treo một chiếc đồng hồ."},
          {"jp":"いけ","kanji":"池","pos":"n","vi":"Cái ao","icon":"🏞️","img":"l30_g4_w5","ex_jp":"<ruby>公園<rt>こうえん</rt></ruby>の<ruby>池<rt>いけ</rt></ruby>にきれいな<ruby>鯉<rt>こい</rt></ruby>が<ruby>泳<rt>およ</rt></ruby>いでいます。","ex_vi":"Trong cái ao ở công viên có những chú cá chép đẹp đang bơi."}
        ]
      },
      {
        name: "Vị trí, Hình dáng & Trạng thái",
        icon: "🧭",
        desc: "Chỗ ban đầu, xung quanh, ở giữa, góc phòng, vẫn/chưa, hình tròn",
        words: [
          {"jp":"もとのところ","kanji":"元の所","pos":"n","vi":"Chỗ cũ, vị trí ban đầu","icon":"📍","img":"l30_g5_w0","ex_jp":"<ruby>使<rt>つか</rt></ruby>い<ruby>終<rt>お</rt></ruby>わったら、<ruby>元<rt>もと</rt></ruby>の<ruby>所<rt>ところ</rt></ruby>に<ruby>戻<rt>もど</rt></ruby>してください。","ex_vi":"Dùng xong hãy trả lại về vị trí ban đầu nhé."},
          {"jp":"まわり","kanji":"周り","pos":"n","vi":"Xung quanh","icon":"🔄","img":"l30_g5_w1","ex_jp":"<ruby>池<rt>いけ</rt></ruby>の<ruby>周<rt>まわ</rt></ruby>りにたくさん<ruby>木<rt>き</rt></ruby>が<ruby>植<rt>う</rt></ruby>えてあります。","ex_vi":"Xung quanh cái ao có trồng rất nhiều cây."},
          {"jp":"まんなか","kanji":"真ん中","pos":"n","vi":"Ở giữa, trung tâm","icon":"🎯","img":"l30_g5_w2","ex_jp":"<ruby>部屋<rt>へや</rt></ruby>の<ruby>真<rt>ま</rt></ruby>ん<ruby>中<rt>なか</rt></ruby>に<ruby>大<rt>おお</rt></ruby>きいテーブルがあります。","ex_vi":"Ở chính giữa phòng có một chiếc bàn lớn."},
          {"jp":"すみ","kanji":"隅","pos":"n","vi":"Góc (bên trong không gian)","icon":"📐","img":"l30_g5_w3","ex_jp":"<ruby>部屋<rt>へや</rt></ruby>の<ruby>隅<rt>すみ</rt></ruby>にごみ<ruby>箱<rt>ばこ</rt></ruby>を<ruby>置<rt>お</rt></ruby>きました。","ex_vi":"Tôi đã đặt thùng rác ở góc phòng."},
          {"jp":"まだ","kanji":"","pos":"adv","vi":"Vẫn còn / Vẫn chưa","icon":"⏳","img":"l30_g5_w4","ex_jp":"<ruby>雨<rt>あめ</rt></ruby>はまだ<ruby>降<rt>ふ</rt></ruby>っていますか。","ex_vi":"Trời vẫn còn đang mưa à?"},
          {"jp":"まるい","kanji":"丸い","pos":"adj","vi":"Tròn","icon":"⚪","img":"l30_g5_w5","ex_jp":"<ruby>今夜<rt>こんや</rt></ruby>は<ruby>丸<rt>まる</rt></ruby>くてきれいな<ruby>月<rt>つき</rt></ruby>が<ruby>見<rt>み</rt></ruby>えます。","ex_vi":"Tối nay có thể nhìn thấy mặt trăng tròn và đẹp."}
        ]
      },
      {
        name: "Hội thoại: Phòng chống thiên tai",
        icon: "🎒",
        desc: "Ba lô, túi khẩn cấp, lúc khẩn cấp, sinh hoạt/sống, đèn pin, như là ~",
        words: [
          {"jp":"リュック","kanji":"","pos":"n","vi":"Ba lô","icon":"🎒","img":"l30_g6_w0","ex_jp":"<ruby>山<rt>やま</rt></ruby>へ<ruby>登<rt>のぼ</rt></ruby>るとき、リュックを<ruby>背負<rt>せお</rt></ruby>って<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Khi leo núi tôi đeo ba lô đi theo."},
          {"jp":"ひじょうぶくろ","kanji":"非常袋","pos":"n","vi":"Túi đựng đồ khẩn cấp","icon":"🆘","img":"l30_g6_w1","ex_jp":"<ruby>地震<rt>じしん</rt></ruby>に<ruby>備<rt>そな</rt></ruby>えて<ruby>非常袋<rt>ひじょうぶくろ</rt></ruby>を<ruby>準備<rt>じゅんび</rt></ruby>しておきます。","ex_vi":"Tôi chuẩn bị sẵn túi đồ khẩn cấp để phòng động đất."},
          {"jp":"ひじょうじ","kanji":"非常時","pos":"n","vi":"Trường hợp khẩn cấp, lúc khẩn cấp","icon":"🚨","img":"l30_g6_w2","ex_jp":"<ruby>非常時<rt>ひじょうじ</rt></ruby>は<ruby>慌<rt>あわ</rt></ruby>てずに<ruby>避難<rt>ひなん</rt></ruby>してください。","ex_vi":"Khi có tình huống khẩn cấp hãy bình tĩnh sơ tán."},
          {"jp":"せいかつします","kanji":"生活します","pos":"v","vi":"Sinh hoạt, sống","icon":"🏡","img":"l30_g6_w3","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>で<ruby>生活<rt>せいかつ</rt></ruby>してもう<ruby>3年<rt>さんねん</rt></ruby>になります。","ex_vi":"Tôi sinh sống ở Nhật đã được 3 năm rồi."},
          {"jp":"かいちゅうでんとう","kanji":"懐中電灯","pos":"n","vi":"Đèn pin","icon":"🔦","img":"l30_g6_w4","ex_jp":"<ruby>停電<rt>ていでん</rt></ruby>のときに<ruby>懐中電灯<rt>かいちゅうでんとう</rt></ruby>が<ruby>役<rt>やく</rt></ruby>に<ruby>立<rt>た</rt></ruby>ちます。","ex_vi":"Khi mất điện thì đèn pin rất có ích."},
          {"jp":"～とか、～とか","kanji":"","pos":"expr","vi":"Như là ~, nào là ~ (liệt kê ví dụ)","icon":"💬","img":"l30_g6_w5","ex_jp":"<ruby>非常袋<rt>ひじょうぶくろ</rt></ruby>に<ruby>水<rt>みず</rt></ruby>とか、<ruby>懐中電灯<rt>かいちゅうでんとう</rt></ruby>とかが<ruby>入<rt>い</rt></ruby>れてあります。","ex_vi":"Trong túi khẩn cấp có để sẵn nào là nước, nào là đèn pin."}
        ]
      },
      {
        name: "Đọc hiểu: Giấc mơ & Cảm xúc",
        icon: "🌙",
        desc: "Một ~ nọ, nằm mơ, vui mừng, ghét/khó chịu, thế là/rồi thì, tỉnh giấc",
        words: [
          {"jp":"ある～","kanji":"","pos":"adv","vi":"Một ~ nào đó, một ~ nọ","icon":"📖","img":"l30_g7_w0","ex_jp":"ある<ruby>日<rt>ひ</rt></ruby>、<ruby>公園<rt>こうえん</rt></ruby>で<ruby>不思議<rt>ふしぎ</rt></ruby>な<ruby>猫<rt>ねこ</rt></ruby>に<ruby>会<rt>あ</rt></ruby>いました。","ex_vi":"Một ngày nọ, tôi đã gặp một chú mèo kỳ lạ ở công viên."},
          {"jp":"ゆめをみます","kanji":"夢を見ます","pos":"v","vi":"Nằm mơ","icon":"💭","img":"l30_g7_w1","ex_jp":"ゆうべ、<ruby>空<rt>そら</rt></ruby>を<ruby>飛<rt>と</rt></ruby>ぶ<ruby>楽<rt>たの</rt></ruby>しい<ruby>夢<rt>ゆめ</rt></ruby>を<ruby>見<rt>み</rt></ruby>ました。","ex_vi":"Đêm qua tôi đã mơ một giấc mơ vui là mình bay trên trời."},
          {"jp":"うれしい","kanji":"","pos":"adj","vi":"Vui mừng, hạnh phúc","icon":"😄","img":"l30_g7_w2","ex_jp":"<ruby>試験<rt>しけん</rt></ruby>に<ruby>合格<rt>ごうかく</rt></ruby>して、とてもうれしいです。","ex_vi":"Tôi rất vui mừng vì đã đỗ kỳ thi."},
          {"jp":"いや[な]","kanji":"嫌[な]","pos":"adj","vi":"Ghét, chán, khó chịu","icon":"😣","img":"l30_g7_w3","ex_jp":"<ruby>朝<rt>あさ</rt></ruby><ruby>早<rt>はや</rt></ruby>く<ruby>起<rt>お</rt></ruby>きるのは<ruby>嫌<rt>いや</rt></ruby>です。","ex_vi":"Tôi không thích việc phải dậy sớm vào buổi sáng."},
          {"jp":"すると","kanji":"","pos":"adv","vi":"Sau đó, thế là, liền","icon":"⚡","img":"l30_g7_w4","ex_jp":"ボタンを<ruby>押<rt>お</rt></ruby>しました。すると、ドアが<ruby>静<rt>しず</rt></ruby>かに<ruby>開<rt>あ</rt></ruby>きました。","ex_vi":"Tôi ấn nút. Thế là cánh cửa lặng lẽ mở ra."},
          {"jp":"めがさめます","kanji":"目が覚めます","pos":"v","vi":"Tỉnh giấc, tỉnh ngủ","icon":"🌅","img":"l30_g7_w5","ex_jp":"<ruby>今朝<rt>けさ</rt></ruby>は<ruby>鳥<rt>とり</rt></ruby>の<ruby>声<rt>こえ</rt></ruby>で<ruby>早<rt>はや</rt></ruby>く<ruby>目<rt>め</rt></ruby>が<ruby>覚<rt>さ</rt></ruby>めました。","ex_vi":"Sáng nay tôi tỉnh giấc sớm nhờ tiếng chim hót."}
        ]
      }
    ],
    expressions: [
      {"jp":"N1に N2が Vてあります","vi":"Có ~ được (ai đó) làm sẵn ở ~","note":"Diễn tả trạng thái kết quả do ai đó chủ ý làm trước (VD: 壁にカレンダーが掛けてあります — Trên tường có treo lịch)"},
      {"jp":"Vておきます","vi":"Làm sẵn ~ trước (để chuẩn bị)","note":"Dùng khi chuẩn bị trước cho một mục đích hoặc giữ nguyên trạng thái (VD: 非常袋を準備しておきます)"},
      {"jp":"～とか、～とか","vi":"Nào là ~, nào là ~ (liệt kê mẫu)","note":"Liệt kê ví dụ tiêu biểu trong văn nói tự nhiên (VD: 水とか、パンとか買っておきます)"},
      {"jp":"そのままにしておきます","vi":"Cứ để nguyên như thế","note":"Giữ nguyên trạng thái hiện tại để lát nữa tiếp tục sử dụng (VD: 道具はそのままにしておいてください)"}
    ],
    quiz: [
      {"q":"Muốn nói 'Trên tường có dán poster' (nhấn mạnh trạng thái do ai đó chủ ý làm), câu nào đúng?","opts":["壁にポスターが貼ってあります","壁にポスターを貼っています","壁にポスターが掛けてあります","壁にポスターを戻します"],"ans":0},
      {"q":"Cặp động từ 「予習します（よしゅうします）」 và 「復習します（ふくしゅうします）」 lần lượt có nghĩa là gì?","opts":["Chuẩn bị bài mới / Ôn bài cũ","Ôn bài cũ / Chuẩn bị bài mới","Gom lại / Cất đi","Quyết định / Để nguyên"],"ans":0},
      {"q":"「懐中電灯（かいちゅうでんとう）」 trong túi khẩn cấp 「非常袋」 là đồ vật gì?","opts":["Lọ hoa","Đèn pin","Thùng rác","Cái gương"],"ans":1},
      {"q":"Từ nào chỉ vị trí 'góc bên trong căn phòng' (VD: 部屋の～)?","opts":["真ん中（まんなか）","周り（まわり）","隅（すみ）","玄関（げんかん）"],"ans":2},
      {"q":"Khi muốn nói 'Trước khi học tôi chuẩn bị bài sẵn', dùng mẫu câu nào?","opts":["授業の前に予習してあります","授業の前に予習しておきます","授業の前に予習してしまいます","授業の前に予習しています"],"ans":1},
      {"q":"「目が覚めます（めがさめます）」 có nghĩa là gì?","opts":["Nằm mơ","Tỉnh giấc, tỉnh ngủ","Vui mừng","Đi ngủ"],"ans":1}
    ]
  }
];
