import type { N5VocabSlideLesson } from "../vocabN5SlideData";

export const N4_VOCAB_SLIDE_PART2: N5VocabSlideLesson[] = [
  {
    num: 31,
    title_jp: "第31課・ことば",
    title_vi: "Bài 31: Thể ý chí, Kế hoạch, Nghi lễ & Thiên nhiên",
    theme: {"accent":"#7C3AED","accent2":"#EC4899","bg":"#F5F3FF","soft":"#EDE9FE"},
    groups: [
      {
        name: "Động từ Học tập & Sự kiện",
        icon: "🎓",
        desc: "Bắt đầu (buổi lễ), tiếp tục, tìm thấy, thi, nhập học, tốt nghiệp",
        words: [
          {"jp":"はじまります","kanji":"始まります","pos":"v","vi":"Bắt đầu (buổi lễ ~)","icon":"🎉","img":"l31_g0_w0","ex_jp":"<ruby>9時<rt>くじ</rt></ruby>に<ruby>卒業式<rt>そつぎょうしき</rt></ruby>が<ruby>始<rt>はじ</rt></ruby>まります。","ex_vi":"Lễ tốt nghiệp sẽ bắt đầu lúc 9 giờ."},
          {"jp":"つづけます","kanji":"続けます","pos":"v","vi":"Tiếp tục","icon":"🏃","img":"l31_g0_w1","ex_jp":"<ruby>国<rt>くに</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>っても、<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>勉強<rt>べんきょう</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けます。","ex_vi":"Dù về nước tôi vẫn sẽ tiếp tục học tiếng Nhật."},
          {"jp":"みつけます","kanji":"見つけます","pos":"v","vi":"Tìm thấy, phát hiện","icon":"🔍","img":"l31_g0_w2","ex_jp":"<ruby>公園<rt>こうえん</rt></ruby>でかわいい<ruby>猫<rt>ねこ</rt></ruby>を<ruby>見<rt>み</rt></ruby>つけました。","ex_vi":"Tôi đã tìm thấy một chú mèo dễ thương ở công viên."},
          {"jp":"うけます","kanji":"受けます","pos":"v","vi":"Thi, tham dự (kỳ thi)","icon":"📝","img":"l31_g0_w3","ex_jp":"<ruby>来月<rt>らいげつ</rt></ruby>、<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>試験<rt>しけん</rt></ruby>を<ruby>受<rt>う</rt></ruby>けるつもりです。","ex_vi":"Tháng sau tôi dự định sẽ thi kỳ thi tiếng Nhật."},
          {"jp":"にゅうがくします","kanji":"入学します","pos":"v","vi":"Nhập học (vào đại học)","icon":"🌸","img":"l31_g0_w4","ex_jp":"<ruby>来年<rt>らいねん</rt></ruby>の<ruby>春<rt>はる</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>の<ruby>大学<rt>だいがく</rt></ruby>に<ruby>入学<rt>にゅうがく</rt></ruby>します。","ex_vi":"Mùa xuân năm sau tôi sẽ nhập học đại học ở Nhật."},
          {"jp":"そつぎょうします","kanji":"卒業します","pos":"v","vi":"Tốt nghiệp (đại học)","icon":"🎓","img":"l31_g0_w5","ex_jp":"<ruby>今年<rt>ことし</rt></ruby>の<ruby>3月<rt>さんがつ</rt></ruby>に<ruby>大学<rt>だいがく</rt></ruby>を<ruby>卒業<rt>そつぎょう</rt></ruby>しました。","ex_vi":"Tôi đã tốt nghiệp đại học vào tháng 3 năm nay."}
        ]
      },
      {
        name: "Công việc, Nghỉ ngơi & Hội họp",
        icon: "💼",
        desc: "Tham dự, nghỉ giải lao, kỳ nghỉ dài, bài văn, triển lãm, ở lại",
        words: [
          {"jp":"しゅっせきします","kanji":"出席します","pos":"v","vi":"Tham dự, có mặt (cuộc họp)","icon":"🤝","img":"l31_g1_w0","ex_jp":"あしたの<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>出席<rt>しゅっせき</rt></ruby>する<ruby>予定<rt>よてい</rt></ruby>です。","ex_vi":"Tôi có kế hoạch tham dự cuộc họp ngày mai."},
          {"jp":"きゅうけいします","kanji":"休憩します","pos":"v","vi":"Nghỉ giải lao, nghỉ ngơi","icon":"☕","img":"l31_g1_w1","ex_jp":"ちょっと<ruby>疲<rt>つか</rt></ruby>れましたから、<ruby>10分<rt>じゅっぷん</rt></ruby><ruby>休憩<rt>きゅうけい</rt></ruby>しましょう。","ex_vi":"Hơi mệt rồi nên chúng ta nghỉ giải lao 10 phút nhé."},
          {"jp":"れんきゅう","kanji":"連休","pos":"n","vi":"Kỳ nghỉ dài, ngày nghỉ liền nhau","icon":"🗓️","img":"l31_g1_w2","ex_jp":"<ruby>今度<rt>こんど</rt></ruby>の<ruby>連休<rt>れんきゅう</rt></ruby>に<ruby>温泉<rt>おんせん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>こうと<ruby>思<rt>おも</rt></ruby>っています。","ex_vi":"Kỳ nghỉ dài tới tôi định đi suối nước nóng."},
          {"jp":"さくぶん","kanji":"作文","pos":"n","vi":"Bài văn, bài luận","icon":"✍️","img":"l31_g1_w3","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>日本語<rt>にほんご</rt></ruby>で<ruby>作文<rt>さくぶん</rt></ruby>を<ruby>書<rt>か</rt></ruby>くつもりです。","ex_vi":"Cuối tuần tôi dự định viết một bài văn bằng tiếng Nhật."},
          {"jp":"てんらんかい","kanji":"展覧会","pos":"n","vi":"Buổi triển lãm","icon":"🖼️","img":"l31_g1_w4","ex_jp":"<ruby>美術館<rt>びじゅつかん</rt></ruby>でピカソの<ruby>展覧会<rt>てんらんかい</rt></ruby>を<ruby>見<rt>み</rt></ruby>ました。","ex_vi":"Tôi đã xem triển lãm của Picasso ở bảo tàng mỹ thuật."},
          {"jp":"のこります","kanji":"残ります","pos":"v","vi":"Ở lại, còn lại","icon":"🏡","img":"l31_g1_w5","ex_jp":"<ruby>卒業<rt>そつぎょう</rt></ruby>しても、<ruby>日本<rt>にほん</rt></ruby>に<ruby>残<rt>のこ</rt></ruby>って<ruby>働<rt>はたら</rt></ruby>きたいです。","ex_vi":"Dù tốt nghiệp tôi vẫn muốn ở lại Nhật làm việc."}
        ]
      },
      {
        name: "Nghi lễ & Giao tiếp Đời sống",
        icon: "💐",
        desc: "Lễ cưới, lễ tang, nghi lễ, khách hàng, Internet",
        words: [
          {"jp":"けっこんしき","kanji":"結婚式","pos":"n","vi":"Lễ cưới, đám cưới","icon":"💍","img":"l31_g2_w0","ex_jp":"<ruby>来週<rt>らいしゅう</rt></ruby>、<ruby>友達<rt>ともだち</rt></ruby>の<ruby>結婚式<rt>けっこんしき</rt></ruby>に<ruby>出席<rt>しゅっせき</rt></ruby>します。","ex_vi":"Tuần sau tôi sẽ tham dự lễ cưới của bạn."},
          {"jp":"[お]そうしき","kanji":"[お]葬式","pos":"n","vi":"Lễ tang, đám tang","icon":"🕯️","img":"l31_g2_w1","ex_jp":"お<ruby>葬式<rt>そうしき</rt></ruby>のときは<ruby>黒<rt>くろ</rt></ruby>い<ruby>服<rt>ふく</rt></ruby>を<ruby>着<rt>き</rt></ruby>ます。","ex_vi":"Khi đi lễ tang thì mặc trang phục màu đen."},
          {"jp":"しき","kanji":"式","pos":"n","vi":"Nghi lễ, buổi lễ","icon":"🎀","img":"l31_g2_w2","ex_jp":"<ruby>入学式<rt>にゅうがくしき</rt></ruby>は<ruby>午前<rt>ごぜん</rt></ruby><ruby>10時<rt>じゅうじ</rt></ruby>から<ruby>始<rt>はじ</rt></ruby>まります。","ex_vi":"Lễ nhập học bắt đầu từ 10 giờ sáng."},
          {"jp":"おきゃく[さん]","kanji":"お客[さん]","pos":"n","vi":"Khách, khách hàng","icon":"🙇","img":"l31_g2_w3","ex_jp":"<ruby>午後<rt>ごご</rt></ruby><ruby>3時<rt>さんじ</rt></ruby>に<ruby>大切<rt>たいせつ</rt></ruby>なお<ruby>客<rt>きゃく</rt></ruby>さんが<ruby>来<rt>き</rt></ruby>ます。","ex_vi":"Lúc 3 giờ chiều sẽ có vị khách quan trọng đến."},
          {"jp":"インターネット","kanji":"","pos":"n","vi":"Mạng Internet","icon":"🌐","img":"l31_g2_w4","ex_jp":"インターネットでホテルの<ruby>予約<rt>よやく</rt></ruby>をしました。","ex_vi":"Tôi đã đặt phòng khách sạn qua Internet."}
        ]
      },
      {
        name: "Công ty & Cơ sở Học tập",
        icon: "🏢",
        desc: "Trụ sở chính, chi nhánh, nhà thờ, cao học, rạp chiếu phim",
        words: [
          {"jp":"ほんしゃ","kanji":"本社","pos":"n","vi":"Trụ sở chính","icon":"🏙️","img":"l31_g3_w0","ex_jp":"<ruby>私<rt>わたし</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>の<ruby>本社<rt>ほんしゃ</rt></ruby>は<ruby>東京<rt>とうきょう</rt></ruby>にあります。","ex_vi":"Trụ sở chính công ty tôi ở Tokyo."},
          {"jp":"してん","kanji":"支店","pos":"n","vi":"Chi nhánh","icon":"🏬","img":"l31_g3_w1","ex_jp":"<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>大阪<rt>おおさか</rt></ruby>の<ruby>支店<rt>してん</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>く<ruby>予定<rt>よてい</rt></ruby>です。","ex_vi":"Từ tháng sau tôi dự định làm việc ở chi nhánh Osaka."},
          {"jp":"きょうかい","kanji":"教会","pos":"n","vi":"Nhà thờ","icon":"⛪","img":"l31_g3_w2","ex_jp":"あの<ruby>白<rt>しろ</rt></ruby>い<ruby>教会<rt>きょうかい</rt></ruby>で<ruby>結婚式<rt>けっこんしき</rt></ruby>をしました。","ex_vi":"Tôi đã tổ chức lễ cưới tại nhà thờ màu trắng kia."},
          {"jp":"だいがくいん","kanji":"大学院","pos":"n","vi":"Cao học, trường sau đại học","icon":"📚","img":"l31_g3_w3","ex_jp":"<ruby>大学<rt>だいがく</rt></ruby>を<ruby>卒業<rt>そつぎょう</rt></ruby>したら、<ruby>大学院<rt>だいがくいん</rt></ruby>へ<ruby>入<rt>はい</rt></ruby>りたいです。","ex_vi":"Sau khi tốt nghiệp đại học tôi muốn học lên cao học."},
          {"jp":"えいがかん","kanji":"映画館","pos":"n","vi":"Rạp chiếu phim","icon":"🎬","img":"l31_g3_w4","ex_jp":"<ruby>日曜日<rt>にちようび</rt></ruby>に<ruby>友達<rt>ともだち</rt></ruby>と<ruby>映画館<rt>えいがかん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>こう。","ex_vi":"Chủ nhật cùng đi rạp chiếu phim với bạn thôi."}
        ]
      },
      {
        name: "Du lịch, Giải trí & Địa danh",
        icon: "♨️",
        desc: "Vườn thú, suối nước nóng, Công viên Ueno, ngôi làng",
        words: [
          {"jp":"どうぶつえん","kanji":"動物園","pos":"n","vi":"Vườn thú, sở thú","icon":"🐼","img":"l31_g4_w0","ex_jp":"<ruby>連休<rt>れんきゅう</rt></ruby>に<ruby>家族<rt>かぞく</rt></ruby>と<ruby>動物園<rt>どうぶつえん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Kỳ nghỉ dài tôi sẽ đi sở thú cùng gia đình."},
          {"jp":"おんせん","kanji":"温泉","pos":"n","vi":"Suối nước nóng","icon":"♨️","img":"l31_g4_w1","ex_jp":"<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>温<rt>あたた</rt></ruby>かい<ruby>温泉<rt>おんせん</rt></ruby>に<ruby>入<rt>はい</rt></ruby>りたいですね。","ex_vi":"Mùa đông thật muốn ngâm mình trong suối nước nóng ấm áp nhỉ."},
          {"jp":"うえのこうえん","kanji":"上野公園","pos":"n","vi":"Công viên Ueno (ở Tokyo)","icon":"🌸","img":"l31_g4_w2","ex_jp":"<ruby>春<rt>はる</rt></ruby>になると、<ruby>上野公園<rt>うえのこうえん</rt></ruby>の<ruby>桜<rt>さくら</rt></ruby>がとてもきれいです。","ex_vi":"Hễ đến mùa xuân, hoa anh đào ở công viên Ueno rất đẹp."},
          {"jp":"むら","kanji":"村","pos":"n","vi":"Làng, ngôi làng","icon":"🏘️","img":"l31_g4_w3","ex_jp":"<ruby>私<rt>わたし</rt></ruby>のふるさとには<ruby>静<rt>しず</rt></ruby>かな<ruby>村<rt>むら</rt></ruby>があります。","ex_vi":"Ở quê tôi có một ngôi làng yên bình."}
        ]
      },
      {
        name: "Đời sống, Hướng & Tần suất",
        icon: "🧭",
        desc: "Thành phố lớn, ai đó, phía ~, suốt/liền, mỗi tháng, thông thường",
        words: [
          {"jp":"とかい","kanji":"都会","pos":"n","vi":"Thành phố lớn, nơi đô hội","icon":"🌆","img":"l31_g5_w0","ex_jp":"<ruby>都会<rt>とかい</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>は<ruby>便利<rt>べんり</rt></ruby>ですが、とてもにぎやかです。","ex_vi":"Cuộc sống ở thành phố lớn tiện lợi nhưng rất ồn ào náo nhiệt."},
          {"jp":"だれか","kanji":"","pos":"adv","vi":"Ai đó","icon":"👤","img":"l31_g5_w1","ex_jp":"だれか<ruby>会議室<rt>かいぎしつ</rt></ruby>にいますか。","ex_vi":"Có ai đó ở trong phòng họp không?"},
          {"jp":"～のほう","kanji":"～の方","pos":"n","vi":"Phía ~, hướng ~","icon":"🧭","img":"l31_g5_w2","ex_jp":"<ruby>駅<rt>えき</rt></ruby>のほうへ<ruby>歩<rt>ある</rt></ruby>いて<ruby>行<rt>い</rt></ruby>きましょう。","ex_vi":"Chúng ta hãy đi bộ về phía nhà ga nhé."},
          {"jp":"ずっと","kanji":"","pos":"adv","vi":"Suốt, liền (hoặc hơn hẳn)","icon":"⏳","img":"l31_g5_w3","ex_jp":"これからもずっと<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>するつもりです。","ex_vi":"Từ nay về sau tôi dự định sẽ học tiếng Nhật suốt."},
          {"jp":"つきに","kanji":"月に","pos":"adv","vi":"Mỗi tháng, trong một tháng","icon":"📅","img":"l31_g5_w4","ex_jp":"<ruby>月<rt>つき</rt></ruby>に<ruby>2回<rt>にかい</rt></ruby>、<ruby>映画館<rt>えいがかん</rt></ruby>で<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ます。","ex_vi":"Mỗi tháng tôi xem phim ở rạp 2 lần."},
          {"jp":"ふつうの","kanji":"普通の","pos":"adj","vi":"Thông thường, bình thường","icon":"✨","img":"l31_g5_w5","ex_jp":"これは<ruby>普通<rt>ふつう</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>ですから、<ruby>少<rt>すこ</rt></ruby>し<ruby>時間<rt>じかん</rt></ruby>がかかります。","ex_vi":"Đây là tàu thường nên sẽ mất chút thời gian."}
        ]
      },
      {
        name: "Đọc hiểu: Tự do & Bầu trời",
        icon: "🌤️",
        desc: "Chán/ghét, bầu trời, đóng/nhắm, trẻ em, tự do",
        words: [
          {"jp":"いや[な]","kanji":"嫌[な]","pos":"adj","vi":"Chán, ghét, khó chịu","icon":"😣","img":"l31_g6_w0","ex_jp":"うるさい<ruby>音<rt>おと</rt></ruby>は<ruby>嫌<rt>いや</rt></ruby>ですね。","ex_vi":"Tiếng ồn ào thật khó chịu nhỉ."},
          {"jp":"そら","kanji":"空","pos":"n","vi":"Bầu trời","icon":"🌤️","img":"l31_g6_w1","ex_jp":"<ruby>山<rt>やま</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>から<ruby>見<rt>み</rt></ruby>る<ruby>空<rt>そら</rt></ruby>は<ruby>広<rt>ひろ</rt></ruby>くて<ruby>青<rt>あお</rt></ruby>いです。","ex_vi":"Bầu trời nhìn từ đỉnh núi thật rộng và xanh."},
          {"jp":"とじます","kanji":"閉じます","pos":"v","vi":"Đóng lại, nhắm (mắt)","icon":"😌","img":"l31_g6_w2","ex_jp":"<ruby>目<rt>め</rt></ruby>を<ruby>閉<rt>と</rt></ruby>じて、<ruby>静<rt>しず</rt></ruby>かな<ruby>音楽<rt>おんがく</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きます。","ex_vi":"Nhắm mắt lại và lắng nghe bản nhạc êm dịu."},
          {"jp":"こどもたち","kanji":"子どもたち","pos":"n","vi":"Trẻ em, lũ trẻ","icon":"👧","img":"l31_g6_w3","ex_jp":"<ruby>公園<rt>こうえん</rt></ruby>で<ruby>子<rt>こ</rt></ruby>どもたちが<ruby>楽<rt>たの</rt></ruby>しそうに<ruby>遊<rt>あそ</rt></ruby>んでいます。","ex_vi":"Lũ trẻ đang vui chơi hồn nhiên trong công viên."},
          {"jp":"じゆうに","kanji":"自由に","pos":"adv","vi":"Tự do, thoải mái","icon":"🕊️","img":"l31_g6_w4","ex_jp":"<ruby>鳥<rt>とり</rt></ruby>のように<ruby>空<rt>そら</rt></ruby>を<ruby>自由<rt>じゆう</rt></ruby>に<ruby>飛<rt>と</rt></ruby>びたいです。","ex_vi":"Tôi muốn bay tự do trên bầu trời như những chú chim."}
        ]
      },
      {
        name: "Đọc hiểu: Thế giới & Thiên nhiên",
        icon: "🌍",
        desc: "Khắp thế giới, tập trung, đẹp, thiên nhiên, sự tuyệt vời, nhận ra",
        words: [
          {"jp":"せかいじゅう","kanji":"世界中","pos":"n","vi":"Khắp thế giới","icon":"🌍","img":"l31_g7_w0","ex_jp":"<ruby>世界中<rt>せかいじゅう</rt></ruby>からたくさんの<ruby>人<rt>ひと</rt></ruby>が<ruby>集<rt>あつ</rt></ruby>まります。","ex_vi":"Rất nhiều người từ khắp thế giới tập trung lại."},
          {"jp":"あつまります","kanji":"集まります","pos":"v","vi":"Tập trung, tụ họp","icon":"👥","img":"l31_g7_w1","ex_jp":"<ruby>午前<rt>ごぜん</rt></ruby><ruby>8時<rt>はちじ</rt></ruby>に<ruby>駅<rt>えき</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>集<rt>あつ</rt></ruby>まりましょう。","ex_vi":"Chúng ta hãy tập trung trước nhà ga lúc 8 giờ sáng nhé."},
          {"jp":"うつくしい","kanji":"美しい","pos":"adj","vi":"Đẹp, mỹ lệ","icon":"🌺","img":"l31_g7_w2","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>の<ruby>秋<rt>あき</rt></ruby>は<ruby>山<rt>やま</rt></ruby>がとても<ruby>美<rt>うつく</rt></ruby>しいです。","ex_vi":"Mùa thu ở Nhật núi non vô cùng tươi đẹp."},
          {"jp":"しぜん","kanji":"自然","pos":"n","vi":"Thiên nhiên, tự nhiên","icon":"🌲","img":"l31_g7_w3","ex_jp":"<ruby>村<rt>むら</rt></ruby>には<ruby>美<rt>うつく</rt></ruby>しい<ruby>自然<rt>しぜん</rt></ruby>がたくさん<ruby>残<rt>のこ</rt></ruby>っています。","ex_vi":"Ở ngôi làng vẫn còn lưu giữ rất nhiều thiên nhiên tươi đẹp."},
          {"jp":"すばらしさ","kanji":"","pos":"n","vi":"Sự tuyệt vời, vẻ tuyệt diệu","icon":"✨","img":"l31_g7_w4","ex_jp":"<ruby>旅行<rt>りょこう</rt></ruby>をして、<ruby>自然<rt>しぜん</rt></ruby>のすばらしさに<ruby>気<rt>き</rt></ruby>がつきました。","ex_vi":"Đi du lịch rồi tôi mới nhận ra sự tuyệt vời của thiên nhiên."},
          {"jp":"きがつきます","kanji":"気がつきます","pos":"v","vi":"Để ý, nhận ra","icon":"💡","img":"l31_g7_w5","ex_jp":"<ruby>大切<rt>たいせつ</rt></ruby>なことにようやく<ruby>気<rt>き</rt></ruby>がつきました。","ex_vi":"Cuối cùng tôi cũng đã nhận ra điều quan trọng."}
        ]
      }
    ],
    expressions: [
      {"jp":"V（意向形）＋と思っています","vi":"Tôi đang định ~ (ý định đã có từ trước)","note":"Mẫu câu trọng tâm Bài 31 — VD: 将来、自分の会社を作ろうと思っています (Tương lai tôi định mở công ty riêng)."},
      {"jp":"Vる / Vない ＋ つもりです","vi":"Tôi dự định ~ / Tôi định sẽ không ~","note":"Diễn tả ý chí, quyết tâm rõ ràng — VD: 国へ帰っても、日本語を続けるつもりです。"},
      {"jp":"Vる / Nの ＋ 予定（よてい）です","vi":"Theo kế hoạch / lịch trình là ~","note":"Dùng cho kế hoạch đã lên lịch sẵn — VD: 来月、大阪の支店へ出張する予定です。"},
      {"jp":"ピカソの展覧会（てんらんかい）＆ 村の映画館","vi":"Triển lãm Picasso & Bài đọc về ngôi làng và thiên nhiên","note":"Hai chủ đề văn hóa quen thuộc trong Hội thoại (ピカソ: danh họa Tây Ban Nha) và Đọc hiểu Bài 31 (nhận ra vẻ đẹp tự nhiên của làng quê)."}
    ],
    quiz: [
      {"q":"Động từ nào có nghĩa là 'tham dự, có mặt (tại cuộc họp)'?","opts":["入学します","卒業します","出席します","休憩します"],"ans":2},
      {"q":"「連休（れんきゅう）」 có nghĩa là gì?","opts":["Nghỉ giải lao","Kỳ nghỉ dài (ngày nghỉ liền nhau)","Mỗi tháng","Lễ tốt nghiệp"],"ans":1},
      {"q":"Cặp từ trái nghĩa về cơ cấu công ty 「本社（ほんしゃ）」 và 「支店（してん）」 nghĩa là gì?","opts":["Nhà thờ và Bảo tàng","Đại học và Cao học","Trụ sở chính và Chi nhánh","Thành phố và Ngôi làng"],"ans":2},
      {"q":"「目を閉じます（めをとじます）」 có nghĩa là gì?","opts":["Mở mắt ra","Nhắm mắt lại","Tìm thấy","Nhận ra"],"ans":1},
      {"q":"Từ nào mang nghĩa 'để ý thấy, nhận ra'?","opts":["気がつきます","集まります","残ります","続けます"],"ans":0},
      {"q":"「世界中（せかいじゅう）」 có nghĩa là gì?","opts":["Trong lớp học","Ở công viên Ueno","Khắp thế giới","Suối nước nóng"],"ans":2}
    ]
  },
  {
    num: 32,
    title_jp: "第32課・ことば",
    title_vi: "Bài 32: Lời khuyên, Phỏng đoán, Sức khỏe & Thời tiết",
    theme: {"accent":"#0EA5E9","accent2":"#10B981","bg":"#F0F9FF","soft":"#E0F2FE"},
    groups: [
      {
        name: "Động từ Thi cử & Hoạt động",
        icon: "🏃",
        desc: "Vận động, thành công, thất bại, thi đỗ, tham gia, gắng quá sức",
        words: [
          {"jp":"うんどうします","kanji":"運動します","pos":"v","vi":"Vận động, tập thể thao","icon":"🏃","img":"l32_g0_w0","ex_jp":"<ruby>健康<rt>けんこう</rt></ruby>のために<ruby>毎日<rt>まいにち</rt></ruby><ruby>運動<rt>うんどう</rt></ruby>したほうがいいです。","ex_vi":"Vì sức khỏe nên tập thể thao mỗi ngày thì tốt hơn."},
          {"jp":"せいこうします","kanji":"成功します","pos":"v","vi":"Thành công","icon":"🏆","img":"l32_g0_w1","ex_jp":"<ruby>一生懸命<rt>いっしょうけんめい</rt></ruby><ruby>頑張<rt>がんば</rt></ruby>れば、きっと<ruby>成功<rt>せいこう</rt></ruby>しますよ。","ex_vi":"Nếu cố gắng hết sức thì chắc chắn sẽ thành công thôi."},
          {"jp":"しっぱいします","kanji":"失敗します","pos":"v","vi":"Thất bại, trượt [thi ~]","icon":"😢","img":"l32_g0_w2","ex_jp":"あまり<ruby>勉強<rt>べんきょう</rt></ruby>しませんでしたから、<ruby>試験<rt>しけん</rt></ruby>に<ruby>失敗<rt>しっぱい</rt></ruby>するかもしれません。","ex_vi":"Vì không học nhiều nên có thể tôi sẽ trượt kỳ thi."},
          {"jp":"ごうかくします","kanji":"合格します","pos":"v","vi":"Đỗ, thi đỗ [thi ~]","icon":"🎉","img":"l32_g0_w3","ex_jp":"<ruby>毎日<rt>まいにち</rt></ruby><ruby>復習<rt>ふくしゅう</rt></ruby>していますから、<ruby>試験<rt>しけん</rt></ruby>に<ruby>合格<rt>ごうかく</rt></ruby>するでしょう。","ex_vi":"Vì ôn tập mỗi ngày nên chắc chắn sẽ đỗ kỳ thi thôi."},
          {"jp":"でます","kanji":"出ます","pos":"v","vi":"Tham gia [trận đấu], dự [tiệc]","icon":"⚽","img":"l32_g0_w4","ex_jp":"<ruby>日曜日<rt>にちようび</rt></ruby>のサッカーの<ruby>試合<rt>しあい</rt></ruby>に<ruby>出<rt>で</rt></ruby>ます。","ex_vi":"Tôi sẽ tham gia trận đấu bóng đá vào Chủ nhật."},
          {"jp":"むりをします","kanji":"無理をします","pos":"v","vi":"Gắng quá sức, làm quá sức","icon":"🥵","img":"l32_g0_w5","ex_jp":"<ruby>体<rt>からだ</rt></ruby>のために、あまり<ruby>無理<rt>むり</rt></ruby>をしないほうがいいです。","ex_vi":"Vì sức khỏe, bạn không nên gắng quá sức thì hơn."}
        ]
      },
      {
        name: "Động từ Thời tiết & Chăm sóc",
        icon: "🌤️",
        desc: "Tạnh mưa, trời nắng, trời có mây, tiếp diễn, bị cảm, làm lạnh",
        words: [
          {"jp":"やみます","kanji":"","pos":"v","vi":"Tạnh, ngừng [mưa ~]","icon":"🌦️","img":"l32_g1_w0","ex_jp":"もうすぐ<ruby>雨<rt>あめ</rt></ruby>がやむでしょう。","ex_vi":"Chắc sắp tạnh mưa rồi đấy."},
          {"jp":"はれます","kanji":"晴れます","pos":"v","vi":"Nắng, quang đãng","icon":"☀️","img":"l32_g1_w1","ex_jp":"<ruby>天気予報<rt>てんきよほう</rt></ruby>によると、あしたは<ruby>晴<rt>は</rt></ruby>れるでしょう。","ex_vi":"Theo dự báo thời tiết, ngày mai trời sẽ nắng."},
          {"jp":"くもります","kanji":"曇ります","pos":"v","vi":"Có mây, âm u","icon":"☁️","img":"l32_g1_w2","ex_jp":"<ruby>午後<rt>ごご</rt></ruby>から<ruby>曇<rt>くも</rt></ruby>るかもしれません。","ex_vi":"Từ buổi chiều có thể trời sẽ có mây."},
          {"jp":"つづきます","kanji":"続きます","pos":"v","vi":"Tiếp tục, tiếp diễn [sốt ~]","icon":"🌡️","img":"l32_g1_w3","ex_jp":"<ruby>熱<rt>ねつ</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>きますから、<ruby>病院<rt>びょういん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>ったほうがいいです。","ex_vi":"Vì sốt kéo dài nên bạn nên đi bệnh viện thì tốt hơn."},
          {"jp":"ひきます","kanji":"","pos":"v","vi":"Bị [cảm ~]","icon":"🤧","img":"l32_g1_w4","ex_jp":"<ruby>寒<rt>さむ</rt></ruby>いですから、かぜをひかないように<ruby>気<rt>き</rt></ruby>をつけてください。","ex_vi":"Trời lạnh nên hãy cẩn thận kẻo bị cảm nhé."},
          {"jp":"ひやします","kanji":"冷やします","pos":"v","vi":"Làm lạnh, chườm lạnh","icon":"🧊","img":"l32_g1_w5","ex_jp":"やけどをしたら、すぐ<ruby>水<rt>みず</rt></ruby>で<ruby>冷<rt>ひ</rt></ruby>やしたほうがいいです。","ex_vi":"Nếu bị bỏng thì nên làm mát bằng nước ngay lập tức."}
        ]
      },
      {
        name: "Đường sá & Tính từ Mô tả",
        icon: "🚦",
        desc: "Đông đúc, vắng vẻ, đầy đủ, kỳ lạ/có vấn đề, ồn ào",
        words: [
          {"jp":"こみます","kanji":"込みます","pos":"v","vi":"Đông đúc, tắc [đường ~]","icon":"🚗","img":"l32_g2_w0","ex_jp":"<ruby>夕方<rt>ゆうがた</rt></ruby>は<ruby>道<rt>みち</rt></ruby>が<ruby>込<rt>こ</rt></ruby>みますから、<ruby>電車<rt>でんしゃ</rt></ruby>で<ruby>行<rt>い</rt></ruby>きましょう。","ex_vi":"Chiều tối đường đông nên chúng ta hãy đi bằng tàu điện."},
          {"jp":"すきます","kanji":"","pos":"v","vi":"Vắng, thoáng [đường ~]","icon":"🛣️","img":"l32_g2_w1","ex_jp":"<ruby>昼<rt>ひる</rt></ruby>ごろは<ruby>道<rt>みち</rt></ruby>がすくでしょう。","ex_vi":"Khoảng buổi trưa chắc đường sẽ vắng thôi."},
          {"jp":"じゅうぶん[な]","kanji":"十分[な]","pos":"adj","vi":"Đủ, đầy đủ","icon":"💯","img":"l32_g2_w2","ex_jp":"<ruby>試験<rt>しけん</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>十分<rt>じゅうぶん</rt></ruby>な<ruby>睡眠<rt>すいみん</rt></ruby>をとったほうがいいです。","ex_vi":"Trước kỳ thi nên ngủ đủ giấc thì tốt hơn."},
          {"jp":"おかしい","kanji":"","pos":"adj","vi":"Lạ, có vấn đề, buồn cười","icon":"🤨","img":"l32_g2_w3","ex_jp":"エンジンのおとがちょっとおかしいですね。","ex_vi":"Tiếng động cơ hơi lạ (có vấn đề) nhỉ."},
          {"jp":"うるさい","kanji":"","pos":"adj","vi":"Ồn ào, (âm thanh) to","icon":"📢","img":"l32_g2_w4","ex_jp":"<ruby>夜<rt>よる</rt></ruby><ruby>遅<rt>おそ</rt></ruby>くにうるさい<ruby>音楽<rt>おんがく</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いてはいけません。","ex_vi":"Đêm khuya không được nghe nhạc ồn ào."}
        ]
      },
      {
        name: "Y tế, Bệnh tật & Chấn thương",
        icon: "🩺",
        desc: "Bác sĩ, bỏng, vết thương, ho, bệnh cúm, dạ dày",
        words: [
          {"jp":"せんせい","kanji":"先生","pos":"n","vi":"Bác sĩ (cách gọi lịch sự)","icon":"👨‍⚕️","img":"l32_g3_w0","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>、<ruby>昨日<rt>きのう</rt></ruby>から<ruby>頭<rt>あたま</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>いんです。","ex_vi":"Thưa bác sĩ, từ hôm qua tôi bị đau đầu ạ."},
          {"jp":"やけど","kanji":"","pos":"n","vi":"Vết bỏng (～をします: bị bỏng)","icon":"🔥","img":"l32_g3_w1","ex_jp":"<ruby>料理<rt>りょうり</rt></ruby>をしているとき、<ruby>手<rt>て</rt></ruby>にやけどをしました。","ex_vi":"Lúc đang nấu ăn tôi bị bỏng ở tay."},
          {"jp":"けが","kanji":"","pos":"n","vi":"Vết thương (～をします: bị thương)","icon":"🩹","img":"l32_g3_w2","ex_jp":"<ruby>階段<rt>かいだん</rt></ruby>から<ruby>落<rt>お</rt></ruby>ちて、<ruby>足<rt>あし</rt></ruby>にけがをしました。","ex_vi":"Tôi bị ngã cầu thang nên bị thương ở chân."},
          {"jp":"せき","kanji":"","pos":"n","vi":"Ho (～がでます: bị ho)","icon":"😷","img":"l32_g3_w3","ex_jp":"<ruby>昨日<rt>きのう</rt></ruby>からせきが<ruby>止<rt>と</rt></ruby>まりません。","ex_vi":"Từ hôm qua cơn ho vẫn không dứt."},
          {"jp":"インフルエンザ","kanji":"","pos":"n","vi":"Bệnh cúm","icon":"🤒","img":"l32_g3_w4","ex_jp":"<ruby>冬<rt>ふゆ</rt></ruby>になると、インフルエンザが<ruby>流行<rt>はや</rt></ruby>ります。","ex_vi":"Hễ đến mùa đông là bệnh cúm lại bùng phát."},
          {"jp":"い","kanji":"胃","pos":"n","vi":"Dạ dày","icon":"🫀","img":"l32_g3_w5","ex_jp":"ストレスのせいで<ruby>胃<rt>い</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>くなりました。","ex_vi":"Do căng thẳng nên tôi bị đau dạ dày."}
        ]
      },
      {
        name: "Sức khỏe & Căng thẳng",
        icon: "💚",
        desc: "Khỏe mạnh, stress, làm việc quá sức, sức khỏe, rắc rối",
        words: [
          {"jp":"げんき","kanji":"元気","pos":"n","vi":"Khỏe mạnh, sức khỏe, tinh thần","icon":"💪","img":"l32_g4_w0","ex_jp":"<ruby>最近<rt>さいきん</rt></ruby>、あまり<ruby>元気<rt>げんき</rt></ruby>がないですね。","ex_vi":"Dạo này trông bạn không được khỏe lắm nhỉ."},
          {"jp":"ストレス","kanji":"","pos":"n","vi":"Stress, căng thẳng tâm lý","icon":"🤯","img":"l32_g4_w1","ex_jp":"<ruby>運動<rt>うんどう</rt></ruby>をしてストレスをなくしましょう。","ex_vi":"Hãy tập thể thao để giải tỏa căng thẳng nhé."},
          {"jp":"はたらきすぎ","kanji":"働きすぎ","pos":"n","vi":"Làm việc quá sức","icon":"💼","img":"l32_g4_w2","ex_jp":"<ruby>働<rt>はたら</rt></ruby>きすぎですから、<ruby>週末<rt>しゅうまつ</rt></ruby>はゆっくり<ruby>休<rt>やす</rt></ruby>んでください。","ex_vi":"Bạn làm việc quá sức rồi nên cuối tuần hãy nghỉ ngơi thong thả nhé."},
          {"jp":"けんこう","kanji":"健康","pos":"n","vi":"Sức khỏe, an khang","icon":"🥗","img":"l32_g4_w3","ex_jp":"<ruby>毎日<rt>まいにち</rt></ruby><ruby>野菜<rt>やさい</rt></ruby>を<ruby>食<rt>た</rt></ruby>べて、<ruby>健康<rt>けんこう</rt></ruby>に<ruby>気<rt>き</rt></ruby>をつけています。","ex_vi":"Tôi ăn rau mỗi ngày và chú ý giữ gìn sức khỏe."},
          {"jp":"こまります","kanji":"困ります","pos":"v","vi":"Rắc rối, khó xử, gặp vấn đề","icon":"😰","img":"l32_g4_w4","ex_jp":"<ruby>財布<rt>さいふ</rt></ruby>をなくして、とても<ruby>困<rt>こま</rt></ruby>っています。","ex_vi":"Tôi làm mất ví nên đang rất khốn đốn."}
        ]
      },
      {
        name: "Bầu trời, Thiên nhiên & Phương hướng 1",
        icon: "☀️",
        desc: "Bầu trời, mặt trời, ngôi sao, gió, phía đông, phía tây",
        words: [
          {"jp":"そら","kanji":"空","pos":"n","vi":"Bầu trời","icon":"🌤️","img":"l32_g5_w0","ex_jp":"<ruby>空<rt>そら</rt></ruby>が<ruby>暗<rt>くら</rt></ruby>くなりましたから、<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>るかもしれません。","ex_vi":"Bầu trời tối sầm lại rồi nên có thể trời sẽ mưa."},
          {"jp":"たいよう","kanji":"太陽","pos":"n","vi":"Mặt trời","icon":"☀️","img":"l32_g5_w1","ex_jp":"<ruby>朝<rt>あさ</rt></ruby>、<ruby>東<rt>ひがし</rt></ruby>の<ruby>空<rt>そら</rt></ruby>から<ruby>太陽<rt>たいよう</rt></ruby>が<ruby>昇<rt>のぼ</rt></ruby>ります。","ex_vi":"Buổi sáng mặt trời mọc từ bầu trời phía đông."},
          {"jp":"ほし","kanji":"星","pos":"n","vi":"Sao, ngôi sao","icon":"⭐","img":"l32_g5_w2","ex_jp":"<ruby>今夜<rt>こんや</rt></ruby>は<ruby>晴<rt>は</rt></ruby>れていますから、<ruby>星<rt>ほし</rt></ruby>がよく<ruby>見<rt>み</rt></ruby>えるでしょう。","ex_vi":"Tối nay trời quang nên chắc sẽ thấy rõ các ngôi sao."},
          {"jp":"かぜ","kanji":"風","pos":"n","vi":"Gió","icon":"🍃","img":"l32_g5_w3","ex_jp":"<ruby>午後<rt>ごご</rt></ruby>から<ruby>強<rt>つよ</rt></ruby>い<ruby>風<rt>かぜ</rt></ruby>が<ruby>吹<rt>ふ</rt></ruby>くかもしれません。","ex_vi":"Từ buổi chiều có thể sẽ có gió mạnh thổi."},
          {"jp":"ひがし","kanji":"東","pos":"n","vi":"Phía đông","icon":"🧭","img":"l32_g5_w4","ex_jp":"<ruby>駅<rt>えき</rt></ruby>の<ruby>東<rt>ひがし</rt></ruby>に<ruby>大<rt>おお</rt></ruby>きいスーパーがあります。","ex_vi":"Ở phía đông nhà ga có một siêu thị lớn."},
          {"jp":"にし","kanji":"西","pos":"n","vi":"Phía tây","icon":"🧭","img":"l32_g5_w5","ex_jp":"<ruby>夕方<rt>ゆうがた</rt></ruby>、<ruby>太陽<rt>たいよう</rt></ruby>は<ruby>西<rt>にし</rt></ruby>へ<ruby>沈<rt>しず</rt></ruby>みます。","ex_vi":"Buổi chiều tối mặt trời lặn về phía tây."}
        ]
      },
      {
        name: "Phương hướng 2, Đời sống & Kỹ thuật",
        icon: "🧭",
        desc: "Phía nam, phía bắc, châu Âu, ~ quốc tế, nước máy, động cơ",
        words: [
          {"jp":"みなみ","kanji":"南","pos":"n","vi":"Phía nam","icon":"🧭","img":"l32_g6_w0","ex_jp":"<ruby>南<rt>みなみ</rt></ruby>の<ruby>海<rt>うみ</rt></ruby>はとても<ruby>温<rt>あたた</rt></ruby>かいです。","ex_vi":"Vùng biển phía nam rất ấm áp."},
          {"jp":"きた","kanji":"北","pos":"n","vi":"Phía bắc","icon":"🧭","img":"l32_g6_w1","ex_jp":"<ruby>北<rt>きた</rt></ruby>の<ruby>地方<rt>ちほう</rt></ruby>は<ruby>冬<rt>ふゆ</rt></ruby>になると<ruby>雪<rt>ゆき</rt></ruby>がたくさん<ruby>降<rt>ふ</rt></ruby>ります。","ex_vi":"Vùng phía bắc hễ đến mùa đông là tuyết rơi rất nhiều."},
          {"jp":"ヨーロッパ","kanji":"","pos":"n","vi":"Châu Âu","icon":"🌍","img":"l32_g6_w2","ex_jp":"いつかヨーロッパを<ruby>旅行<rt>りょこう</rt></ruby>したいと<ruby>思<rt>おも</rt></ruby>っています。","ex_vi":"Tôi nghĩ một ngày nào đó mình muốn đi du lịch châu Âu."},
          {"jp":"こくさい～","kanji":"国際～","pos":"n","vi":"~ quốc tế","icon":"🌐","img":"l32_g6_w3","ex_jp":"あした<ruby>国際<rt>こくさい</rt></ruby><ruby>会議<rt>かいぎ</rt></ruby>に<ruby>出席<rt>しゅっせき</rt></ruby>します。","ex_vi":"Ngày mai tôi sẽ tham dự hội nghị quốc tế."},
          {"jp":"すいどう","kanji":"水道","pos":"n","vi":"Nước máy","icon":"🚰","img":"l32_g6_w4","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>の<ruby>水道<rt>すいどう</rt></ruby>の<ruby>水<rt>みず</rt></ruby>はそのまま<ruby>飲<rt>の</rt></ruby>めます。","ex_vi":"Nước máy ở Nhật có thể uống trực tiếp được."},
          {"jp":"エンジン","kanji":"","pos":"n","vi":"Động cơ","icon":"⚙️","img":"l32_g6_w5","ex_jp":"<ruby>車<rt>くるま</rt></ruby>のエンジンがかかりません。","ex_vi":"Động cơ xe ô tô không khởi động được."}
        ]
      },
      {
        name: "Đội nhóm & Thời gian",
        icon: "⏰",
        desc: "Đội, tối nay, chiều tối, trước, muộn/khuya",
        words: [
          {"jp":"チーム","kanji":"","pos":"n","vi":"Đội, nhóm","icon":"⚽","img":"l32_g7_w0","ex_jp":"<ruby>私<rt>わたし</rt></ruby>たちのチームがきっと<ruby>勝<rt>か</rt></ruby>つでしょう。","ex_vi":"Đội của chúng tôi chắc chắn sẽ thắng thôi."},
          {"jp":"こんや","kanji":"今夜","pos":"n","vi":"Tối nay, đêm nay","icon":"🌙","img":"l32_g7_w1","ex_jp":"<ruby>今夜<rt>こんや</rt></ruby>は<ruby>雪<rt>ゆき</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>るかもしれません。","ex_vi":"Đêm nay có thể sẽ có tuyết rơi."},
          {"jp":"ゆうがた","kanji":"夕方","pos":"n","vi":"Chiều tối","icon":"🌇","img":"l32_g7_w2","ex_jp":"<ruby>夕方<rt>ゆうがた</rt></ruby><ruby>6時<rt>ろくじ</rt></ruby>ごろ<ruby>家<rt>いえ</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>ります。","ex_vi":"Khoảng 6 giờ chiều tối tôi về nhà."},
          {"jp":"まえ","kanji":"","pos":"n","vi":"Trước (thời gian, không gian)","icon":"⏪","img":"l32_g7_w3","ex_jp":"<ruby>授業<rt>じゅぎょう</rt></ruby>のまえに<ruby>予習<rt>よしゅう</rt></ruby>をしておきます。","ex_vi":"Tôi chuẩn bị bài trước giờ học."},
          {"jp":"おそく","kanji":"遅く","pos":"adv","vi":"Muộn, khuya","icon":"🌃","img":"l32_g7_w4","ex_jp":"<ruby>夜<rt>よる</rt></ruby><ruby>遅<rt>おそ</rt></ruby>くまで<ruby>仕事<rt>しごと</rt></ruby>をしないほうがいいです。","ex_vi":"Không nên làm việc đến đêm khuya thì tốt hơn."}
        ]
      },
      {
        name: "Phó từ Mức độ & Đọc hiểu: Bói sao",
        icon: "🔮",
        desc: "Như thế này, như thế đó, như thế kia, bói sao, cung Kim Ngưu",
        words: [
          {"jp":"こんなに","kanji":"","pos":"adv","vi":"Như thế này, đến mức này","icon":"👇","img":"l32_g8_w0","ex_jp":"こんなにたくさんの<ruby>宿題<rt>しゅくだい</rt></ruby>は<ruby>1日<rt>いちにち</rt></ruby>でできません。","ex_vi":"Nhiều bài tập như thế này thì không thể làm xong trong 1 ngày."},
          {"jp":"そんなに","kanji":"","pos":"adv","vi":"Như thế đó (phía người nghe)","icon":"👉","img":"l32_g8_w1","ex_jp":"そんなに<ruby>心配<rt>しんぱい</rt></ruby>しなくても<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>ですよ。","ex_vi":"Không cần lo lắng như thế đâu, ổn cả mà."},
          {"jp":"あんなに","kanji":"","pos":"adv","vi":"Như thế kia (xa cả hai)","icon":"👆","img":"l32_g8_w2","ex_jp":"あんなに<ruby>高<rt>たか</rt></ruby>い<ruby>山<rt>やま</rt></ruby>には<ruby>登<rt>のぼ</rt></ruby>れません。","ex_vi":"Ngọn núi cao như thế kia thì tôi không leo nổi đâu."},
          {"jp":"ほしうらない","kanji":"星占い","pos":"n","vi":"Bói sao, chiêm tinh","icon":"🔮","img":"l32_g8_w3","ex_jp":"<ruby>毎朝<rt>まいあさ</rt></ruby>テレビで<ruby>星占<rt>ほしうらな</rt></ruby>いを<ruby>見<rt>み</rt></ruby>ます。","ex_vi":"Mỗi sáng tôi đều xem bói sao trên TV."},
          {"jp":"おうしざ","kanji":"牡牛座","pos":"n","vi":"Cung Kim Ngưu","icon":"♉","img":"l32_g8_w4","ex_jp":"<ruby>私<rt>わたし</rt></ruby>の<ruby>星座<rt>せいざ</rt></ruby>は<ruby>牡牛座<rt>おうしざ</rt></ruby>です。","ex_vi":"Cung hoàng đạo của tôi là cung Kim Ngưu."}
        ]
      },
      {
        name: "Đọc hiểu: Vận may & Tình yêu",
        icon: "🍀",
        desc: "Xổ số, trúng số, tình yêu, người yêu, vật may mắn, hòn đá",
        words: [
          {"jp":"たからくじ","kanji":"宝くじ","pos":"n","vi":"Vé số, xổ số","icon":"🎟️","img":"l32_g9_w0","ex_jp":"<ruby>駅前<rt>えきまえ</rt></ruby>で<ruby>宝<rt>たから</rt></ruby>くじを<ruby>1枚<rt>いちまい</rt></ruby><ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Tôi đã mua 1 tờ vé số ở trước nhà ga."},
          {"jp":"あたります","kanji":"当たります","pos":"v","vi":"Trúng [xổ số ~]","icon":"🎊","img":"l32_g9_w1","ex_jp":"<ruby>宝<rt>たから</rt></ruby>くじが<ruby>当<rt>あ</rt></ruby>たったら、<ruby>大<rt>おお</rt></ruby>きい<ruby>家<rt>いえ</rt></ruby>を<ruby>買<rt>か</rt></ruby>いたいです。","ex_vi":"Nếu trúng xổ số, tôi muốn mua một ngôi nhà lớn."},
          {"jp":"れんあい","kanji":"恋愛","pos":"n","vi":"Tình yêu, yêu đương","icon":"💘","img":"l32_g9_w2","ex_jp":"<ruby>今年<rt>ことし</rt></ruby>は<ruby>恋愛<rt>れんあい</rt></ruby>の<ruby>運<rt>うん</rt></ruby>がとてもいいそうです。","ex_vi":"Nghe nói năm nay vận tình duyên rất tốt."},
          {"jp":"こいびと","kanji":"恋人","pos":"n","vi":"Người yêu","icon":"💑","img":"l32_g9_w3","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>恋人<rt>こいびと</rt></ruby>と<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>に<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Cuối tuần tôi sẽ đi xem phim với người yêu."},
          {"jp":"ラッキーアイテム","kanji":"","pos":"n","vi":"Vật phẩm may mắn","icon":"🍀","img":"l32_g9_w4","ex_jp":"<ruby>今日<rt>きょう</rt></ruby>のラッキーアイテムは<ruby>白<rt>しろ</rt></ruby>いハンカチです。","ex_vi":"Vật phẩm may mắn hôm nay là chiếc khăn tay màu trắng."},
          {"jp":"いし","kanji":"石","pos":"n","vi":"Hòn đá, viên đá","icon":"🪨","img":"l32_g9_w5","ex_jp":"<ruby>川<rt>かわ</rt></ruby>のそばで<ruby>丸<rt>まる</rt></ruby>くてきれいな<ruby>石<rt>いし</rt></ruby>を<ruby>拾<rt>ひろ</rt></ruby>いました。","ex_vi":"Tôi đã nhặt được một viên đá tròn đẹp bên bờ sông."}
        ]
      }
    ],
    expressions: [
      {"jp":"それはいけませんね。","vi":"Thế thì không ổn rồi / Thật không tốt chút nào.","note":"Câu bày tỏ sự cảm thông, lo lắng trong Hội thoại Bài 32 khi nghe ai đó bị ốm hay gặp chuyện không hay."},
      {"jp":"Vた / Vない ＋ ほうがいいです","vi":"Nên làm ~ / Không nên làm ~ thì tốt hơn","note":"Mẫu câu khuyên nhủ trọng tâm Bài 32 — VD: 毎日運動したほうがいいです / 無理をしないほうがいいです。"},
      {"jp":"Thể thông thường ＋ でしょう","vi":"Chắc là ~ / Có lẽ sẽ ~ (phỏng đoán cao)","note":"Dùng khi dự đoán thời tiết, kết quả có cơ sở — VD: あしたは晴れるでしょう。"},
      {"jp":"Thể thông thường ＋ かもしれません","vi":"Có thể là ~ / Biết đâu ~ (khả năng thấp hơn ~でしょう)","note":"Diễn tả khả năng có thể xảy ra — VD: 午後から雨が降るかもしれません。"}
    ],
    quiz: [
      {"q":"Động từ nào có nghĩa là 'đỗ, thi đỗ (kỳ thi)'?","opts":["失敗します","合格します","運動します","困ります"],"ans":1},
      {"q":"Khi nói 'tạnh mưa' trong tiếng Nhật, ta dùng cụm từ nào?","opts":["雨が晴れます","雨が曇ります","雨がやみます","雨が続きます"],"ans":2},
      {"q":"「やけど」 và 「けが」 lần lượt có nghĩa là gì?","opts":["Ho và Cúm","Vết bỏng và Vết thương","Dạ dày và Căng thẳng","Sức khỏe và Tập thể dục"],"ans":1},
      {"q":"Cặp từ trái nghĩa về tình trạng đường sá 「込みます」 và 「すきます」 nghĩa là gì?","opts":["Nắng và Mây","Đông đúc và Vắng vẻ","Thành công và Thất bại","Sớm và Muộn"],"ans":1},
      {"q":"「星占い（ほしうらない）」 trong bài đọc hiểu Bài 32 có nghĩa là gì?","opts":["Dự báo thời tiết","Bói sao, chiêm tinh","Trúng xổ số","Vật phẩm may mắn"],"ans":1},
      {"q":"Câu nói 「それはいけませんね。」 thường dùng trong tình huống nào?","opts":["Chúc mừng bạn thi đỗ","Bày tỏ sự cảm thông khi nghe ai đó bị ốm hoặc gặp chuyện không tốt","Hỏi đường đến nhà ga","Rủ bạn đi ăn tối"],"ans":1}
    ]
  },
  {
    num: 33,
    title_jp: "第33課・ことば",
    title_vi: "Bài 33: Mệnh lệnh, Cấm đoán, Biển báo & Truyền đạt",
    theme: {"accent":"#E11D48","accent2":"#F59E0B","bg":"#FFF1F2","soft":"#FFE4E6"},
    groups: [
      {
        name: "Động từ Hành động & Quy tắc",
        icon: "🏃",
        desc: "Chạy trốn, làm ồn, từ bỏ, ném, bảo vệ/tuân thủ, tái chế",
        words: [
          {"jp":"にげます","kanji":"逃げます","pos":"v","vi":"Chạy trốn, bỏ chạy","icon":"🏃","img":"l33_g0_w0","ex_jp":"<ruby>危<rt>あぶ</rt></ruby>ないですから、<ruby>早<rt>はや</rt></ruby>く<ruby>逃<rt>に</rt></ruby>げてください。","ex_vi":"Nguy hiểm lắm, hãy chạy trốn nhanh lên."},
          {"jp":"さわぎます","kanji":"騒ぎます","pos":"v","vi":"Làm ồn, làm rùm beng","icon":"📢","img":"l33_g0_w1","ex_jp":"<ruby>図書館<rt>としょかん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>で<ruby>騒<rt>さわ</rt></ruby>ぐなと<ruby>注意<rt>ちゅうい</rt></ruby>されました。","ex_vi":"Tôi bị nhắc nhở là không được làm ồn trong thư viện."},
          {"jp":"あきらめます","kanji":"","pos":"v","vi":"Từ bỏ, đầu hàng","icon":"🏳️","img":"l33_g0_w2","ex_jp":"どんなに<ruby>難<rt>むずか</rt></ruby>しくても、あきらめないでください。","ex_vi":"Dù khó đến đâu cũng xin đừng từ bỏ."},
          {"jp":"なげます","kanji":"投げます","pos":"v","vi":"Ném","icon":"⚾","img":"l33_g0_w3","ex_jp":"<ruby>公園<rt>こうえん</rt></ruby>で<ruby>友<rt>とも</rt></ruby>だちにボールを<ruby>投<rt>な</rt></ruby>げました。","ex_vi":"Tôi đã ném quả bóng cho bạn ở công viên."},
          {"jp":"まもります","kanji":"守ります","pos":"v","vi":"Bảo vệ, tuân thủ, giữ","icon":"🛡️","img":"l33_g0_w4","ex_jp":"<ruby>交通<rt>こうつう</rt></ruby>の<ruby>規則<rt>きそく</rt></ruby>をきちんと<ruby>守<rt>まも</rt></ruby>らなければなりません。","ex_vi":"Phải tuân thủ nghiêm chỉnh luật lệ giao thông."},
          {"jp":"リサイクルします","kanji":"","pos":"v","vi":"Tái chế","icon":"♻️","img":"l33_g0_w5","ex_jp":"ペットボトルや<ruby>古<rt>ふる</rt></ruby>い<ruby>紙<rt>かみ</rt></ruby>をリサイクルします。","ex_vi":"Tôi tái chế chai nhựa và giấy cũ."}
        ]
      },
      {
        name: "Động từ Công việc & Giao tiếp",
        icon: "💼",
        desc: "Bắt đầu, tham dự, truyền đạt, chú ý, rời chỗ, quay lại",
        words: [
          {"jp":"はじまります","kanji":"始まります","pos":"v","vi":"Bắt đầu [buổi lễ ~]","icon":"🎉","img":"l33_g1_w0","ex_jp":"<ruby>入学式<rt>にゅうがくしき</rt></ruby>は<ruby>午前<rt>ごぜん</rt></ruby><ruby>10時<rt>じゅうじ</rt></ruby>に<ruby>始<rt>はじ</rt></ruby>まります。","ex_vi":"Lễ khai giảng bắt đầu lúc 10 giờ sáng."},
          {"jp":"しゅっせきします","kanji":"出席します","pos":"v","vi":"Tham dự, tham gia [cuộc họp ~]","icon":"🙋","img":"l33_g1_w1","ex_jp":"あしたの<ruby>午後<rt>ごご</rt></ruby>、<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>出席<rt>しゅっせき</rt></ruby>します。","ex_vi":"Chiều mai tôi sẽ tham dự một cuộc họp quan trọng."},
          {"jp":"つたえます","kanji":"伝えます","pos":"v","vi":"Truyền, truyền đạt","icon":"📨","img":"l33_g1_w2","ex_jp":"<ruby>渡辺<rt>わたなべ</rt></ruby>さんに、あした<ruby>休<rt>やす</rt></ruby>むと<ruby>伝<rt>つた</rt></ruby>えていただけませんか。","ex_vi":"Bạn có thể nhắn lại với anh Watanabe là ngày mai tôi nghỉ không?"},
          {"jp":"ちゅういします","kanji":"注意します","pos":"v","vi":"Chú ý, cẩn thận [ô tô ~]","icon":"⚠️","img":"l33_g1_w3","ex_jp":"<ruby>道<rt>みち</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>るとき、<ruby>車<rt>くるま</rt></ruby>に<ruby>注意<rt>ちゅうい</rt></ruby>してください。","ex_vi":"Khi sang đường, hãy chú ý xe ô tô."},
          {"jp":"はずします","kanji":"外します","pos":"v","vi":"Rời, không có ở [chỗ ngồi ~]","icon":"💺","img":"l33_g1_w4","ex_jp":"すみません、<ruby>山田<rt>やまだ</rt></ruby>は<ruby>今<rt>いま</rt></ruby>、<ruby>席<rt>せき</rt></ruby>を<ruby>外<rt>はず</rt></ruby>しています。","ex_vi":"Xin lỗi, anh Yamada hiện đang rời khỏi chỗ ngồi."},
          {"jp":"もどります","kanji":"戻ります","pos":"v","vi":"Trở lại, quay trở lại","icon":"↩️","img":"l33_g1_w5","ex_jp":"<ruby>部長<rt>ぶちょう</rt></ruby>は<ruby>30分<rt>さんじゅっぷん</rt></ruby>ほどで<ruby>戻<rt>もど</rt></ruby>ります。","ex_vi":"Trưởng phòng sẽ quay lại trong khoảng 30 phút nữa."}
        ]
      },
      {
        name: "Liên lạc, Đánh giá & Đời sống",
        icon: "📞",
        desc: "Có điện thoại, không được, giống, cảnh sát, chỗ ngồi, quả bóng",
        words: [
          {"jp":"あります","kanji":"","pos":"v","vi":"Có [điện thoại gọi đến ~]","icon":"📞","img":"l33_g2_w0","ex_jp":"さっき<ruby>田中<rt>たなか</rt></ruby>さんから<ruby>電話<rt>でんわ</rt></ruby>がありましたよ。","ex_vi":"Lúc nãy có điện thoại của anh Tanaka gọi đến đấy."},
          {"jp":"だめ[な]","kanji":"","pos":"na","vi":"Hỏng, không được, không thể","icon":"🙅","img":"l33_g2_w1","ex_jp":"ここは<ruby>駐車禁止<rt>ちゅうしゃきんし</rt></ruby>ですから、<ruby>止<rt>と</rt></ruby>めてはだめです。","ex_vi":"Ở đây cấm đỗ xe nên không được đỗ đâu."},
          {"jp":"おなじ","kanji":"同じ","pos":"adj","vi":"Giống, cùng","icon":"👯","img":"l33_g2_w2","ex_jp":"<ruby>私<rt>わたし</rt></ruby>と<ruby>妹<rt>いもうと</rt></ruby>は<ruby>同<rt>おな</rt></ruby>じかばんを<ruby>持<rt>も</rt></ruby>っています。","ex_vi":"Tôi và em gái dùng chiếc cặp giống hệt nhau."},
          {"jp":"けいさつ","kanji":"警察","pos":"n","vi":"Cảnh sát","icon":"👮","img":"l33_g2_w3","ex_jp":"<ruby>財布<rt>さいふ</rt></ruby>をなくしたので、<ruby>警察<rt>けいさつ</rt></ruby>へ<ruby>届<rt>とど</rt></ruby>けに<ruby>行<rt>い</rt></ruby>きました。","ex_vi":"Vì làm mất ví nên tôi đã đến báo cảnh sát."},
          {"jp":"せき","kanji":"席","pos":"n","vi":"Chỗ ngồi, ghế","icon":"🪑","img":"l33_g2_w4","ex_jp":"<ruby>電車<rt>でんしゃ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>でお<ruby>年寄<rt>としよ</rt></ruby>りに<ruby>席<rt>せき</rt></ruby>を<ruby>譲<rt>ゆず</rt></ruby>りました。","ex_vi":"Tôi đã nhường ghế cho người lớn tuổi trên tàu điện."},
          {"jp":"ボール","kanji":"","pos":"n","vi":"Quả bóng","icon":"⚽","img":"l33_g2_w5","ex_jp":"<ruby>道路<rt>どうろ</rt></ruby>でボールを<ruby>投<rt>な</rt></ruby>げてはいけません。","ex_vi":"Không được ném bóng trên đường phố."}
        ]
      },
      {
        name: "Quy định, Hạn chót & An toàn",
        icon: "🚧",
        desc: "Ký hiệu, hạn chót, quy tắc, nguy hiểm, cấm sử dụng, cấm vào",
        words: [
          {"jp":"マーク","kanji":"","pos":"n","vi":"Ký hiệu, biểu tượng","icon":"🏷️","img":"l33_g3_w0","ex_jp":"あのマークはどういう<ruby>意味<rt>いみ</rt></ruby>ですか。","ex_vi":"Ký hiệu kia có nghĩa là gì vậy?"},
          {"jp":"しめきり","kanji":"締め切り","pos":"n","vi":"Hạn chót, hạn cuối","icon":"⏰","img":"l33_g3_w1","ex_jp":"レポートの<ruby>締<rt>し</rt></ruby>め<ruby>切<rt>き</rt></ruby>りは<ruby>今週<rt>こんしゅう</rt></ruby>の<ruby>金曜日<rt>きんようび</rt></ruby>です。","ex_vi":"Hạn chót nộp báo cáo là thứ Sáu tuần này."},
          {"jp":"きそく","kanji":"規則","pos":"n","vi":"Quy tắc, kỷ luật","icon":"📋","img":"l33_g3_w2","ex_jp":"<ruby>寮<rt>りょう</rt></ruby>の<ruby>規則<rt>きそく</rt></ruby>をしっかり<ruby>読<rt>よ</rt></ruby>んでください。","ex_vi":"Hãy đọc kỹ nội quy của ký túc xá."},
          {"jp":"きけん","kanji":"危険","pos":"na","vi":"Nguy hiểm","icon":"⚠️","img":"l33_g3_w3","ex_jp":"この<ruby>川<rt>かわ</rt></ruby>は<ruby>深<rt>ふか</rt></ruby>くて<ruby>危険<rt>きけん</rt></ruby>ですから、<ruby>泳<rt>およ</rt></ruby>ぐな。","ex_vi":"Con sông này sâu và nguy hiểm lắm, đừng bơi."},
          {"jp":"しようきんし","kanji":"使用禁止","pos":"n","vi":"Cấm sử dụng","icon":"🚫","img":"l33_g3_w4","ex_jp":"<ruby>故障<rt>こしょう</rt></ruby>しているので、「<ruby>使用禁止<rt>しようきんし</rt></ruby>」と<ruby>書<rt>か</rt></ruby>いてあります。","ex_vi":"Vì đang hỏng nên có ghi biển 'Cấm sử dụng'."},
          {"jp":"たちいりきんし","kanji":"立入禁止","pos":"n","vi":"Cấm vào","icon":"🚧","img":"l33_g3_w5","ex_jp":"「<ruby>立入禁止<rt>たちいりきんし</rt></ruby>」は<ruby>入<rt>はい</rt></ruby>るなという<ruby>意味<rt>いみ</rt></ruby>です。","ex_vi":"'Cấm vào' có nghĩa là không được bước vào."}
        ]
      },
      {
        name: "Biển báo Giao thông & Lối đi",
        icon: "🚪",
        desc: "Chạy chậm, cửa vào, cửa ra, cửa thoát hiểm, đang ~",
        words: [
          {"jp":"じょこう","kanji":"徐行","pos":"n","vi":"Chạy chậm","icon":"🐢","img":"l33_g4_w0","ex_jp":"<ruby>学校<rt>がっこう</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に「<ruby>徐行<rt>じょこう</rt></ruby>」のマークがあります。","ex_vi":"Trước cổng trường có biển báo 'Chạy chậm'."},
          {"jp":"いりぐち","kanji":"入口","pos":"n","vi":"Cửa vào, lối vào","icon":"🚪","img":"l33_g4_w1","ex_jp":"<ruby>美術館<rt>びじゅつかん</rt></ruby>の<ruby>入口<rt>いりぐち</rt></ruby>で<ruby>友<rt>とも</rt></ruby>だちを<ruby>待<rt>ま</rt></ruby>っています。","ex_vi":"Tôi đang đợi bạn ở lối vào bảo tàng mỹ thuật."},
          {"jp":"でぐち","kanji":"出口","pos":"n","vi":"Cửa ra, lối ra","icon":"🚶","img":"l33_g4_w2","ex_jp":"<ruby>駅<rt>えき</rt></ruby>の<ruby>東<rt>ひがし</rt></ruby>の<ruby>出口<rt>でぐち</rt></ruby>で<ruby>会<rt>あ</rt></ruby>いましょう。","ex_vi":"Chúng ta hãy gặp nhau ở cửa ra phía Đông của nhà ga nhé."},
          {"jp":"ひじょうぐち","kanji":"非常口","pos":"n","vi":"Cửa thoát hiểm","icon":"🆘","img":"l33_g4_w3","ex_jp":"<ruby>火事<rt>かじ</rt></ruby>のときは<ruby>非常口<rt>ひじょうぐち</rt></ruby>から<ruby>逃<rt>に</rt></ruby>げてください。","ex_vi":"Khi có hỏa hoạn hãy thoát ra bằng cửa thoát hiểm."},
          {"jp":"～ちゅう","kanji":"～中","pos":"suf","vi":"Đang ~","icon":"⏳","img":"l33_g4_w4","ex_jp":"ただいま<ruby>工事中<rt>こうじちゅう</rt></ruby>ですので、<ruby>気<rt>き</rt></ruby>をつけてください。","ex_vi":"Hiện tại đang thi công nên xin hãy cẩn thận."}
        ]
      },
      {
        name: "Biển hiệu Cửa hàng & Dịch vụ",
        icon: "🏪",
        desc: "Miễn phí, giảm giá, uống không giới hạn, đang dùng, đang tuyển",
        words: [
          {"jp":"むりょう","kanji":"無料","pos":"n","vi":"Miễn phí","icon":"🎁","img":"l33_g5_w0","ex_jp":"<ruby>小学生<rt>しょうがくせい</rt></ruby><ruby>以下<rt>いか</rt></ruby>は<ruby>入場料<rt>にゅうじょうりょう</rt></ruby>が<ruby>無料<rt>むりょう</rt></ruby>です。","ex_vi":"Học sinh tiểu học trở xuống được miễn phí vé vào cửa."},
          {"jp":"わりびき","kanji":"割引","pos":"n","vi":"Giảm giá","icon":"🏷️","img":"l33_g5_w1","ex_jp":"<ruby>学生証<rt>がくせいしょう</rt></ruby>を<ruby>見<rt>み</rt></ruby>せると、20%<ruby>割引<rt>わりびき</rt></ruby>になります。","ex_vi":"Nếu xuất trình thẻ sinh viên sẽ được giảm giá 20%."},
          {"jp":"のみほうだい","kanji":"飲み放題","pos":"n","vi":"Uống thoải mái không giới hạn","icon":"🍹","img":"l33_g5_w2","ex_jp":"このレストランは<ruby>2時間<rt>にじかん</rt></ruby><ruby>飲<rt>の</rt></ruby>み<ruby>放題<rt>ほうだい</rt></ruby>のコースがあります。","ex_vi":"Nhà hàng này có gói uống thoải mái trong 2 tiếng."},
          {"jp":"しようちゅう","kanji":"使用中","pos":"n","vi":"Đang sử dụng","icon":"🔴","img":"l33_g5_w3","ex_jp":"<ruby>会議室<rt>かいぎしつ</rt></ruby>は<ruby>今<rt>いま</rt></ruby>、<ruby>使用中<rt>しようちゅう</rt></ruby>ですから<ruby>入<rt>はい</rt></ruby>れません。","ex_vi":"Phòng họp hiện đang được sử dụng nên không thể vào."},
          {"jp":"ぼしゅうちゅう","kanji":"募集中","pos":"n","vi":"Đang tuyển","icon":"📣","img":"l33_g5_w4","ex_jp":"あのカフェはアルバイト<ruby>募集中<rt>ぼしゅうちゅう</rt></ruby>だそうです。","ex_vi":"Nghe nói quán cà phê kia đang tuyển nhân viên làm thêm."}
        ]
      },
      {
        name: "Phó từ, Hậu tố & Hội thoại",
        icon: "💬",
        desc: "~ thế nào, dù bao nhiêu, không ~ nữa, còn ~, khoảng ~, đỗ xe trái phép",
        words: [
          {"jp":"どういう～","kanji":"","pos":"adv","vi":"~ gì, ~ thế nào","icon":"❓","img":"l33_g6_w0","ex_jp":"この<ruby>漢字<rt>かんじ</rt></ruby>はどういう<ruby>意味<rt>いみ</rt></ruby>か<ruby>教<rt>おし</rt></ruby>えてください。","ex_vi":"Xin hãy chỉ cho tôi biết chữ Kanji này có nghĩa là gì."},
          {"jp":"いくら[～ても]","kanji":"","pos":"adv","vi":"[Dù có] ~ bao nhiêu đi nữa","icon":"🧗","img":"l33_g6_w1","ex_jp":"いくら<ruby>考<rt>かんが</rt></ruby>えても、この<ruby>問題<rt>もんだい</rt></ruby>の<ruby>答<rt>こた</rt></ruby>えがわかりません。","ex_vi":"Dù có suy nghĩ bao nhiêu đi nữa tôi vẫn không tìm ra đáp án bài này."},
          {"jp":"もう","kanji":"","pos":"adv","vi":"Không ~ nữa (đi với phủ định)","icon":"✋","img":"l33_g6_w2","ex_jp":"おなかがいっぱいですから、もう<ruby>食<rt>た</rt></ruby>べられません。","ex_vi":"Tôi no bụng rồi nên không thể ăn thêm nữa."},
          {"jp":"あと～","kanji":"","pos":"adv","vi":"Còn ~ (lại)","icon":"⏱️","img":"l33_g6_w3","ex_jp":"<ruby>試験<rt>しけん</rt></ruby>の<ruby>終了<rt>しゅうりょう</rt></ruby>まであと<ruby>10分<rt>じゅっぷん</rt></ruby>です。","ex_vi":"Chỉ còn 10 phút nữa là hết giờ thi."},
          {"jp":"～ほど","kanji":"","pos":"suf","vi":"Khoảng ~","icon":"📏","img":"l33_g6_w4","ex_jp":"<ruby>駅<rt>えき</rt></ruby>から<ruby>家<rt>いえ</rt></ruby>まで<ruby>歩<rt>ある</rt></ruby>いて<ruby>10分<rt>じゅっぷん</rt></ruby>ほどかかります。","ex_vi":"Từ nhà ga đi bộ về nhà mất khoảng 10 phút."},
          {"jp":"ちゅうしゃいはん","kanji":"駐車違反","pos":"n","vi":"Đỗ xe trái phép","icon":"🚗","img":"l33_g6_w5","ex_jp":"<ruby>駐車違反<rt>ちゅうしゃいはん</rt></ruby>をして、<ruby>車<rt>くるま</rt></ruby>に<ruby>紙<rt>かみ</rt></ruby>を<ruby>貼<rt>は</rt></ruby>られました。","ex_vi":"Vì đỗ xe trái phép nên xe tôi đã bị dán giấy phạt."}
        ]
      },
      {
        name: "Hội thoại & Đọc hiểu: Động đất & Tương trợ",
        icon: "🤝",
        desc: "Tiền phạt, động đất, xảy ra, giúp đỡ lẫn nhau, vốn là",
        words: [
          {"jp":"ばっきん","kanji":"罰金","pos":"n","vi":"Tiền phạt","icon":"💸","img":"l33_g7_w0","ex_jp":"<ruby>駐車違反<rt>ちゅうしゃいはん</rt></ruby>の<ruby>罰金<rt>ばっきん</rt></ruby>を<ruby>払<rt>はら</rt></ruby>わなければなりません。","ex_vi":"Tôi phải đóng tiền phạt vì lỗi đỗ xe trái phép."},
          {"jp":"じしん","kanji":"地震","pos":"n","vi":"Động đất","icon":"🫨","img":"l33_g7_w1","ex_jp":"<ruby>昨日<rt>きのう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>、<ruby>大<rt>おお</rt></ruby>きな<ruby>地震<rt>じしん</rt></ruby>がありました。","ex_vi":"Đêm qua đã có một trận động đất lớn."},
          {"jp":"おきます","kanji":"起きます","pos":"v","vi":"Xảy ra (sự cố, thiên tai)","icon":"⚡","img":"l33_g7_w2","ex_jp":"いつ<ruby>地震<rt>じしん</rt></ruby>が<ruby>起<rt>お</rt></ruby>きるかわかりませんから、<ruby>準備<rt>じゅんび</rt></ruby>しておきます。","ex_vi":"Vì không biết khi nào động đất sẽ xảy ra nên tôi chuẩn bị sẵn."},
          {"jp":"たすけあいます","kanji":"助け合います","pos":"v","vi":"Giúp đỡ lẫn nhau","icon":"🤝","img":"l33_g7_w3","ex_jp":"<ruby>困<rt>こま</rt></ruby>ったときはみんなで<ruby>助<rt>たす</rt></ruby>け<ruby>合<rt>あ</rt></ruby>いましょう。","ex_vi":"Những lúc khó khăn chúng ta hãy cùng giúp đỡ lẫn nhau."},
          {"jp":"もともと","kanji":"","pos":"adv","vi":"Vốn là, nguyên là","icon":"🌱","img":"l33_g7_w4","ex_jp":"この<ruby>言葉<rt>ことば</rt></ruby>はもともと<ruby>仏教<rt>ぶっきょう</rt></ruby>から<ruby>来<rt>き</rt></ruby>たそうです。","ex_vi":"Nghe nói từ này vốn bắt nguồn từ Phật giáo."}
        ]
      },
      {
        name: "Đọc hiểu: Cảm xúc & Chào hỏi",
        icon: "💛",
        desc: "Buồn, hơn nữa, chào hỏi, đối phương, tâm trạng",
        words: [
          {"jp":"かなしい","kanji":"悲しい","pos":"i","vi":"Buồn","icon":"😢","img":"l33_g8_w0","ex_jp":"<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>友<rt>とも</rt></ruby>だちと<ruby>別<rt>わか</rt></ruby>れるのはとても<ruby>悲<rt>かな</rt></ruby>しいです。","ex_vi":"Chia tay người bạn thân thiết thật sự rất buồn."},
          {"jp":"もっと","kanji":"","pos":"adv","vi":"Hơn, hơn nữa","icon":"📈","img":"l33_g8_w1","ex_jp":"<ruby>日本語<rt>にほんご</rt></ruby>がもっと<ruby>上手<rt>じょうず</rt></ruby>になりたいです。","ex_vi":"Tôi muốn giỏi tiếng Nhật hơn nữa."},
          {"jp":"あいさつ","kanji":"","pos":"n","vi":"Chào hỏi","icon":"🙇","img":"l33_g8_w2","ex_jp":"<ruby>毎朝<rt>まいあさ</rt></ruby>、<ruby>近所<rt>きんじょ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>に<ruby>元気<rt>げんき</rt></ruby>にあいさつします。","ex_vi":"Mỗi sáng tôi đều chào hỏi hàng xóm thật tươi vui."},
          {"jp":"あいて","kanji":"相手","pos":"n","vi":"Đối phương, người đối diện","icon":"👥","img":"l33_g8_w3","ex_jp":"<ruby>話<rt>はな</rt></ruby>すときは<ruby>相手<rt>あいて</rt></ruby>の<ruby>目<rt>め</rt></ruby>を<ruby>見<rt>み</rt></ruby>たほうがいいです。","ex_vi":"Khi nói chuyện nên nhìn vào mắt đối phương thì tốt hơn."},
          {"jp":"きもち","kanji":"気持ち","pos":"n","vi":"Tâm trạng, cảm xúc, tấm lòng","icon":"💛","img":"l33_g8_w4","ex_jp":"<ruby>相手<rt>あいて</rt></ruby>の<ruby>気持<rt>きも</rt></ruby>ちを<ruby>考<rt>かんが</rt></ruby>えて<ruby>言葉<rt>ことば</rt></ruby>を<ruby>選<rt>えら</rt></ruby>びます。","ex_vi":"Tôi cân nhắc cảm xúc của đối phương rồi mới chọn lời nói."}
        ]
      }
    ],
    expressions: [
      {"jp":"V (thể mệnh lệnh) / Vるな","vi":"Hãy làm ~! / Cấm làm ~!","note":"Thể mệnh lệnh (逃げろ, 頑張れ) và thể cấm đoán (騒ぐな, 入るな) dùng trong tình huống khẩn cấp, biển báo, cổ vũ hoặc cấp trên nói với cấp dưới."},
      {"jp":"「～」はどういう意味ですか。— ～という意味です。","vi":"「～」 có nghĩa là gì? — Có nghĩa là ~.","note":"Mẫu câu giải thích ý nghĩa biển báo, ký hiệu hoặc chữ Kanji — VD: 「立入禁止」は入るなという意味です。"},
      {"jp":"～と言っていました","vi":"(Ai đó) đã nói rằng ~","note":"Dùng để truyền đạt lại lời nói của người thứ ba — VD: 田中さんはあした休むと言っていました。"},
      {"jp":"～と伝えていただけませんか。","vi":"Bạn có thể nhắn lại rằng ~ giúp tôi được không?","note":"Câu nhờ nhắn tin lịch sự khi người cần gặp đang rời chỗ ngồi (席を外しています) trong Hội thoại Bài 33."}
    ],
    quiz: [
      {"q":"Biển báo 「立入禁止（たちいりきんし）」 có nghĩa là gì?","opts":["Cấm sử dụng","Cấm vào","Cửa thoát hiểm","Đang sử dụng"],"ans":1},
      {"q":"Khi đồng nghiệp không có ở bàn làm việc, câu nói tiếng Nhật chuẩn là gì?","opts":["席を投げています","席を逃げています","席を外しています","席を守っています"],"ans":2},
      {"q":"「駐車違反（ちゅうしゃいはん）」 và 「罰金（ばっきん）」 có nghĩa là gì?","opts":["Đỗ xe miễn phí và Tiền thưởng","Đỗ xe trái phép và Tiền phạt","Chạy chậm và Hạn chót","Cửa ra và Cửa vào"],"ans":1},
      {"q":"Biển hiệu 「飲み放題（のみほうだい）」 ở nhà hàng Nhật nghĩa là gì?","opts":["Miễn phí nước lọc","Giảm giá đồ uống","Uống thoải mái không giới hạn","Đang tuyển nhân viên"],"ans":2},
      {"q":"Động từ nào có nghĩa là 'giúp đỡ lẫn nhau'?","opts":["伝えます","助け合います","あきらめます","出席します"],"ans":1},
      {"q":"「非常口（ひじょうぐち）」 là nơi nào trong tòa nhà?","opts":["Cửa vào chính","Cửa thoát hiểm","Phòng họp đang sử dụng","Quầy giảm giá"],"ans":1}
    ]
  },
  {
    num: 34,
    title_jp: "第34課・ことば",
    title_vi: "Bài 34: Làm theo hướng dẫn, Màu sắc, Trà đạo & Nấu ăn",
    theme: {"accent":"#0D9488","accent2":"#F59E0B","bg":"#F0FDFA","soft":"#CCFBF1"},
    groups: [
      {
        name: "Động từ Thao tác & Hành động",
        icon: "🔧",
        desc: "Đánh răng/mài, lắp ráp, gấp/bẻ gãy, nhận thấy, chấm, được tìm thấy",
        words: [
          {"jp":"みがきます","kanji":"磨きます","pos":"v","vi":"Đánh [răng], mài (歯を～)","icon":"🪥","img":"l34_g0_w0","ex_jp":"<ruby>毎晩<rt>まいばん</rt></ruby>、<ruby>寝<rt>ね</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に<ruby>歯<rt>は</rt></ruby>を<ruby>磨<rt>みが</rt></ruby>きます。","ex_vi":"Mỗi tối tôi đều đánh răng trước khi đi ngủ."},
          {"jp":"くみたてます","kanji":"組み立てます","pos":"v","vi":"Lắp, lắp ráp, lắp đặt","icon":"🪛","img":"l34_g0_w1","ex_jp":"<ruby>説明書<rt>せつめいしょ</rt></ruby>のとおりに、<ruby>本棚<rt>ほんだな</rt></ruby>を<ruby>組<rt>く</rt></ruby>み<ruby>立<rt>た</rt></ruby>てました。","ex_vi":"Tôi đã lắp ráp chiếc giá sách theo đúng sách hướng dẫn."},
          {"jp":"おります","kanji":"折ります","pos":"v","vi":"Gấp, gập, bẻ gãy","icon":"🦢","img":"l34_g0_w2","ex_jp":"<ruby>線<rt>せん</rt></ruby>のとおりに<ruby>紙<rt>かみ</rt></ruby>を<ruby>折<rt>お</rt></ruby>ってください。","ex_vi":"Xin hãy gấp tờ giấy theo đúng đường kẻ."},
          {"jp":"きがつきます","kanji":"気がつきます","pos":"v","vi":"Nhận thấy, phát hiện (忘れ物に～)","icon":"💡","img":"l34_g0_w3","ex_jp":"<ruby>電車<rt>でんしゃ</rt></ruby>を<ruby>降<rt>お</rt></ruby>りたあとで、<ruby>忘<rt>わす</rt></ruby>れ<ruby>物<rt>もの</rt></ruby>に<ruby>気<rt>き</rt></ruby>がつきました。","ex_vi":"Sau khi xuống tàu điện, tôi mới nhận ra mình bỏ quên đồ."},
          {"jp":"つけます","kanji":"付けます","pos":"v","vi":"Chấm [xì dầu] (しょうゆを～)","icon":"🍣","img":"l34_g0_w4","ex_jp":"すしにしょうゆをつけて<ruby>食<rt>た</rt></ruby>べます。","ex_vi":"Tôi chấm sushi vào xì dầu rồi ăn."},
          {"jp":"みつかります","kanji":"見つかります","pos":"v","vi":"Được tìm thấy (かぎが～)","icon":"🔑","img":"l34_g0_w5","ex_jp":"さがしていた<ruby>部屋<rt>へや</rt></ruby>のかぎが<ruby>見<rt>み</rt></ruby>つかりました。","ex_vi":"Chiếc chìa khóa phòng tôi đang tìm đã được tìm thấy rồi."}
        ]
      },
      {
        name: "Giao tiếp, Địa điểm & Hướng dẫn",
        icon: "📖",
        desc: "Đặt câu hỏi, che ô, CLB thể thao, thành/lâu đài, sách hướng dẫn, sơ đồ",
        words: [
          {"jp":"しつもんします","kanji":"質問します","pos":"v","vi":"Hỏi, đặt câu hỏi","icon":"🙋","img":"l34_g1_w0","ex_jp":"わからないことがあったら、<ruby>先生<rt>せんせい</rt></ruby>に<ruby>質問<rt>しつもん</rt></ruby>します。","ex_vi":"Nếu có điều gì không hiểu, tôi sẽ đặt câu hỏi với thầy cô."},
          {"jp":"さします","kanji":"","pos":"v","vi":"Che [ô] (かさを～)","icon":"☂️","img":"l34_g1_w1","ex_jp":"<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>ってきたので、かさをさして<ruby>歩<rt>ある</rt></ruby>きました。","ex_vi":"Vì trời đổ mưa nên tôi đã che ô đi bộ."},
          {"jp":"スポーツクラブ","kanji":"","pos":"n","vi":"Câu lạc bộ thể thao, phòng tập","icon":"🏋️","img":"l34_g1_w2","ex_jp":"<ruby>仕事<rt>しごと</rt></ruby>が<ruby>終<rt>お</rt></ruby>わったあとで、スポーツクラブへ<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Sau khi tan làm, tôi đến câu lạc bộ thể thao."},
          {"jp":"[お]しろ","kanji":"[お]城","pos":"n","vi":"Thành, lâu đài","icon":"🏯","img":"l34_g1_w3","ex_jp":"<ruby>姫路城<rt>ひめじじょう</rt></ruby>はとても<ruby>美<rt>うつく</rt></ruby>しいお<ruby>城<rt>しろ</rt></ruby>です。","ex_vi":"Thành Himeji là một tòa lâu đài vô cùng xinh đẹp."},
          {"jp":"せつめいしょ","kanji":"説明書","pos":"n","vi":"Quyển hướng dẫn, sách hướng dẫn","icon":"📘","img":"l34_g1_w4","ex_jp":"<ruby>新<rt>あたら</rt></ruby>しい<ruby>機械<rt>きかい</rt></ruby>を<ruby>使<rt>つか</rt></ruby>う<ruby>前<rt>まえ</rt></ruby>に、<ruby>説明書<rt>せつめいしょ</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みます。","ex_vi":"Trước khi dùng máy mới, tôi đọc sách hướng dẫn."},
          {"jp":"ず","kanji":"図","pos":"n","vi":"Sơ đồ, hình vẽ","icon":"📐","img":"l34_g1_w5","ex_jp":"この<ruby>図<rt>ず</rt></ruby>を<ruby>見<rt>み</rt></ruby>ながら、<ruby>箱<rt>はこ</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ってください。","ex_vi":"Xin hãy vừa nhìn sơ đồ này vừa làm chiếc hộp."}
        ]
      },
      {
        name: "Ký hiệu & Màu sắc cơ bản",
        icon: "🎨",
        desc: "Đường kẻ, dấu mũi tên, màu đen, màu trắng, màu đỏ, màu xanh da trời",
        words: [
          {"jp":"せん","kanji":"線","pos":"n","vi":"Đường, đường kẻ","icon":"📏","img":"l34_g2_w0","ex_jp":"<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>言葉<rt>ことば</rt></ruby>の<ruby>下<rt>した</rt></ruby>に<ruby>線<rt>せん</rt></ruby>を<ruby>引<rt>ひ</rt></ruby>きます。","ex_vi":"Tôi kẻ một đường dưới những từ ngữ quan trọng."},
          {"jp":"やじるし","kanji":"矢印","pos":"n","vi":"Dấu mũi tên","icon":"➡️","img":"l34_g2_w1","ex_jp":"<ruby>矢印<rt>やじるし</rt></ruby>のとおりに<ruby>右<rt>みぎ</rt></ruby>へ<ruby>曲<rt>ま</rt></ruby>がってください。","ex_vi":"Xin hãy rẽ phải theo đúng chiều dấu mũi tên."},
          {"jp":"くろ","kanji":"黒","pos":"n","vi":"Màu đen","icon":"🖤","img":"l34_g2_w2","ex_jp":"<ruby>黒<rt>くろ</rt></ruby>と<ruby>白<rt>しろ</rt></ruby>のシャツを<ruby>1枚<rt>いちまい</rt></ruby>ずつ<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Tôi đã mua mỗi loại một chiếc áo sơ mi màu đen và màu trắng."},
          {"jp":"しろ","kanji":"白","pos":"n","vi":"Màu trắng","icon":"🤍","img":"l34_g2_w3","ex_jp":"<ruby>白<rt>しろ</rt></ruby>い<ruby>雪<rt>ゆき</rt></ruby>が<ruby>静<rt>しず</rt></ruby>かに<ruby>降<rt>ふ</rt></ruby>っています。","ex_vi":"Tuyết trắng đang rơi lặng lẽ."},
          {"jp":"あか","kanji":"赤","pos":"n","vi":"Màu đỏ","icon":"❤️","img":"l34_g2_w4","ex_jp":"<ruby>信号<rt>しんごう</rt></ruby>が<ruby>赤<rt>あか</rt></ruby>ですから、<ruby>止<rt>と</rt></ruby>まってください。","ex_vi":"Đèn tín hiệu đang màu đỏ nên xin hãy dừng lại."},
          {"jp":"あお","kanji":"青","pos":"n","vi":"Màu xanh da trời","icon":"💙","img":"l34_g2_w5","ex_jp":"<ruby>今日<rt>きょう</rt></ruby>は<ruby>空<rt>そら</rt></ruby>の<ruby>青<rt>あお</rt></ruby>がとてもきれいです。","ex_vi":"Hôm nay sắc xanh của bầu trời thật đẹp."}
        ]
      },
      {
        name: "Màu sắc, Gia vị & Khách khứa",
        icon: "🧂",
        desc: "Màu xanh đậm, màu vàng, màu nâu, xì dầu, nước xốt, vị khách",
        words: [
          {"jp":"こん","kanji":"紺","pos":"n","vi":"Màu xanh đậm, xanh than","icon":"🧥","img":"l34_g3_w0","ex_jp":"<ruby>面接<rt>めんせつ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>は<ruby>紺<rt>こん</rt></ruby>のスーツを<ruby>着<rt>き</rt></ruby>て<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Ngày phỏng vấn tôi sẽ mặc bộ vest màu xanh than."},
          {"jp":"きいろ","kanji":"黄色","pos":"n","vi":"Màu vàng","icon":"💛","img":"l34_g3_w1","ex_jp":"<ruby>黄色<rt>きいろ</rt></ruby>のひまわりがたくさん<ruby>咲<rt>さ</rt></ruby>いています。","ex_vi":"Rất nhiều hoa hướng dương màu vàng đang nở rộ."},
          {"jp":"ちゃいろ","kanji":"茶色","pos":"n","vi":"Màu nâu","icon":"🤎","img":"l34_g3_w2","ex_jp":"<ruby>秋<rt>あき</rt></ruby>になると<ruby>木<rt>き</rt></ruby>の<ruby>葉<rt>は</rt></ruby>が<ruby>茶色<rt>ちゃいろ</rt></ruby>になります。","ex_vi":"Khi mùa thu đến, lá cây chuyển sang màu nâu."},
          {"jp":"しょうゆ","kanji":"","pos":"n","vi":"Xì dầu, nước tương","icon":"🍶","img":"l34_g3_w3","ex_jp":"すみませんが、しょうゆを<ruby>取<rt>と</rt></ruby>っていただけませんか。","ex_vi":"Xin lỗi, bạn có thể lấy giúp tôi chai xì dầu không?"},
          {"jp":"ソース","kanji":"","pos":"n","vi":"Nước chấm, nước xốt","icon":"🥫","img":"l34_g3_w4","ex_jp":"とんかつにソースをかけて<ruby>食<rt>た</rt></ruby>べるのが<ruby>好<rt>す</rt></ruby>きです。","ex_vi":"Tôi thích rưới nước xốt lên thịt heo chiên xù rồi ăn."},
          {"jp":"おきゃく[さん]","kanji":"お客[さん]","pos":"n","vi":"Vị khách, khách hàng","icon":"🙇","img":"l34_g3_w5","ex_jp":"<ruby>午後<rt>ごご</rt></ruby><ruby>3時<rt>さんじ</rt></ruby>にお<ruby>客<rt>きゃく</rt></ruby>さんが<ruby>来<rt>き</rt></ruby>ますから、お<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>用意<rt>ようい</rt></ruby>します。","ex_vi":"3 giờ chiều sẽ có khách đến nên tôi chuẩn bị trà."}
        ]
      },
      {
        name: "Phó từ & Văn hóa Trà đạo",
        icon: "🍵",
        desc: "~ hay ~, tối qua, vừa lúc nãy, trà đạo, pha trà matcha, trước",
        words: [
          {"jp":"～か～","kanji":"","pos":"adv","vi":"~ hay ~, ~ hoặc ~","icon":"🔀","img":"l34_g4_w0","ex_jp":"<ruby>朝<rt>あさ</rt></ruby>ごはんはパンかごはんを<ruby>食<rt>た</rt></ruby>べます。","ex_vi":"Bữa sáng tôi ăn bánh mì hoặc cơm."},
          {"jp":"ゆうべ","kanji":"","pos":"time","vi":"Tối qua, đêm qua","icon":"🌙","img":"l34_g4_w1","ex_jp":"ゆうべ、おそくまで<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ていました。","ex_vi":"Tối qua tôi đã xem phim đến tận khuya."},
          {"jp":"さっき","kanji":"","pos":"time","vi":"Vừa rồi, vừa lúc nãy","icon":"⏱️","img":"l34_g4_w2","ex_jp":"さっき、<ruby>田中<rt>たなか</rt></ruby>さんから<ruby>電話<rt>でんわ</rt></ruby>がありましたよ。","ex_vi":"Vừa lúc nãy anh Tanaka có gọi điện tới đấy."},
          {"jp":"さどう","kanji":"茶道","pos":"n","vi":"Trà đạo","icon":"🎋","img":"l34_g4_w3","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>先生<rt>せんせい</rt></ruby>のうちで<ruby>茶道<rt>さどう</rt></ruby>を<ruby>習<rt>なら</rt></ruby>っています。","ex_vi":"Cuối tuần tôi học trà đạo tại nhà cô giáo."},
          {"jp":"おちゃをたてます","kanji":"お茶をたてます","pos":"v","vi":"Pha trà, khuấy trà (matcha)","icon":"🍵","img":"l34_g4_w4","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>がやったとおりに、お<ruby>茶<rt>ちゃ</rt></ruby>をたててみます。","ex_vi":"Tôi sẽ thử đánh trà matcha theo đúng cách cô giáo đã làm."},
          {"jp":"さきに","kanji":"先に","pos":"adv","vi":"Trước","icon":"🚶","img":"l34_g4_w5","ex_jp":"お<ruby>先<rt>さき</rt></ruby>にどうぞ。<ruby>私<rt>わたし</rt></ruby>はあとで<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Xin mời bạn đi trước. Tôi sẽ đi sau."}
        ]
      },
      {
        name: "Hội thoại & Nguyên liệu nấu ăn (1)",
        icon: "🍲",
        desc: "Đặt lên, đắng, cơm oyako-don, nguyên liệu, ~ suất, ~ gam",
        words: [
          {"jp":"のせます","kanji":"載せます","pos":"v","vi":"Để lên, đặt lên","icon":"🍓","img":"l34_g5_w0","ex_jp":"ケーキの<ruby>上<rt>うえ</rt></ruby>にいちごを<ruby>載<rt>の</rt></ruby>せました。","ex_vi":"Tôi đã đặt quả dâu tây lên trên chiếc bánh kem."},
          {"jp":"にがい","kanji":"苦い","pos":"i","vi":"Đắng","icon":"😖","img":"l34_g5_w1","ex_jp":"この<ruby>抹茶<rt>まっちゃ</rt></ruby>は<ruby>少<rt>すこ</rt></ruby>し<ruby>苦<rt>にが</rt></ruby>いですが、おいしいです。","ex_vi":"Trà matcha này hơi đắng một chút nhưng rất ngon."},
          {"jp":"おやこどんぶり","kanji":"親子どんぶり","pos":"n","vi":"Món oyako-don (cơm tô gà trứng)","icon":"🍚","img":"l34_g5_w2","ex_jp":"<ruby>今日<rt>きょう</rt></ruby>の<ruby>昼<rt>ひる</rt></ruby>ごはんに<ruby>親子<rt>おやこ</rt></ruby>どんぶりを<ruby>作<rt>つく</rt></ruby>りました。","ex_vi":"Bữa trưa hôm nay tôi đã nấu món cơm tô gà trứng oyako-don."},
          {"jp":"ざいりょう","kanji":"材料","pos":"n","vi":"Nguyên liệu","icon":"🥕","img":"l34_g5_w3","ex_jp":"スーパーでカレーの<ruby>材料<rt>ざいりょう</rt></ruby>を<ruby>買<rt>か</rt></ruby>ってきます。","ex_vi":"Tôi đi siêu thị mua nguyên liệu nấu cà ri."},
          {"jp":"～ぶん","kanji":"～分","pos":"suf","vi":"~ suất, ~ phần (người)","icon":"🍱","img":"l34_g5_w4","ex_jp":"<ruby>2人分<rt>ふたりぶん</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作<rt>つく</rt></ruby>りました。","ex_vi":"Tôi đã nấu phần ăn cho 2 người."},
          {"jp":"～グラム","kanji":"","pos":"suf","vi":"~ gam (g)","icon":"⚖️","img":"l34_g5_w5","ex_jp":"<ruby>鶏肉<rt>とりにく</rt></ruby>を200グラム<ruby>買<rt>か</rt></ruby>ってください。","ex_vi":"Hãy mua 200 gam thịt gà nhé."}
        ]
      },
      {
        name: "Nguyên liệu & Định lượng nấu ăn (2)",
        icon: "🧅",
        desc: "~ cái/quả, hành tây, một phần tư, gia vị, độ lớn thích hợp, cái nồi",
        words: [
          {"jp":"～こ","kanji":"～個","pos":"suf","vi":"~ cái, ~ quả, ~ miếng (vật nhỏ)","icon":"🥚","img":"l34_g6_w0","ex_jp":"<ruby>冷蔵庫<rt>れいぞうこ</rt></ruby>に<ruby>卵<rt>たまご</rt></ruby>が<ruby>3個<rt>さんこ</rt></ruby>あります。","ex_vi":"Trong tủ lạnh có 3 quả trứng."},
          {"jp":"たまねぎ","kanji":"","pos":"n","vi":"Hành tây","icon":"🧅","img":"l34_g6_w1","ex_jp":"たまねぎを<ruby>薄<rt>うす</rt></ruby>く<ruby>切<rt>き</rt></ruby>ってください。","ex_vi":"Xin hãy thái mỏng củ hành tây."},
          {"jp":"よんぶんのいち","kanji":"4分の1","pos":"n","vi":"Một phần tư (1/4)","icon":"🥧","img":"l34_g6_w2","ex_jp":"たまねぎを<ruby>4分<rt>よんぶん</rt></ruby>の<ruby>1<rt>いち</rt></ruby><ruby>使<rt>つか</rt></ruby>います。","ex_vi":"Chúng ta dùng một phần tư củ hành tây."},
          {"jp":"ちょうみりょう","kanji":"調味料","pos":"n","vi":"Gia vị","icon":"🧂","img":"l34_g6_w3","ex_jp":"<ruby>調味料<rt>ちょうみりょう</rt></ruby>を<ruby>全部<rt>ぜんぶ</rt></ruby>なべに<ruby>入<rt>い</rt></ruby>れてまぜます。","ex_vi":"Cho hết tất cả gia vị vào nồi rồi trộn đều."},
          {"jp":"てきとうなおおきさに","kanji":"適当な大きさに","pos":"adv","vi":"(Cắt thành) độ lớn thích hợp","icon":"🔪","img":"l34_g6_w4","ex_jp":"<ruby>鶏肉<rt>とりにく</rt></ruby>と<ruby>野菜<rt>やさい</rt></ruby>を<ruby>適当<rt>てきとう</rt></ruby>な<ruby>大<rt>おお</rt></ruby>きさに<ruby>切<rt>き</rt></ruby>ります。","ex_vi":"Cắt thịt gà và rau củ thành kích thước vừa ăn."},
          {"jp":"なべ","kanji":"","pos":"n","vi":"Cái nồi","icon":"🍲","img":"l34_g6_w5","ex_jp":"<ruby>大<rt>おお</rt></ruby>きいなべでスープを<ruby>作<rt>つく</rt></ruby>っています。","ex_vi":"Tôi đang nấu súp bằng một chiếc nồi lớn."}
        ]
      },
      {
        name: "Nấu nướng & Thời gian (Đọc hiểu)",
        icon: "🔥",
        desc: "Lửa, đặt lên bếp đun, nấu/ninh, chín/được nấu, bát tô, trôi qua",
        words: [
          {"jp":"ひ","kanji":"火","pos":"n","vi":"Lửa","icon":"🔥","img":"l34_g7_w0","ex_jp":"<ruby>料理<rt>りょうり</rt></ruby>が<ruby>終<rt>お</rt></ruby>わったら、<ruby>必<rt>かなら</rt></ruby>ず<ruby>火<rt>ひ</rt></ruby>を<ruby>消<rt>け</rt></ruby>してください。","ex_vi":"Nấu ăn xong nhất định phải tắt bếp lửa nhé."},
          {"jp":"ひにかけます","kanji":"火にかけます","pos":"v","vi":"Đặt lên bếp, đun","icon":"🍳","img":"l34_g7_w1","ex_jp":"<ruby>水<rt>みず</rt></ruby>と<ruby>材料<rt>ざいりょう</rt></ruby>を<ruby>入<rt>い</rt></ruby>れたなべを<ruby>火<rt>ひ</rt></ruby>にかけます。","ex_vi":"Đặt nồi đã cho nước và nguyên liệu lên bếp đun."},
          {"jp":"にます","kanji":"煮ます","pos":"v","vi":"Nấu, ninh, kho","icon":"🥘","img":"l34_g7_w2","ex_jp":"<ruby>弱<rt>よわ</rt></ruby>い<ruby>火<rt>ひ</rt></ruby>で<ruby>10分<rt>じゅっぷん</rt></ruby>ぐらいゆっくり<ruby>煮<rt>に</rt></ruby>ます。","ex_vi":"Đun nhỏ lửa và ninh từ từ trong khoảng 10 phút."},
          {"jp":"にえます","kanji":"煮えます","pos":"v","vi":"Chín, được nấu chín","icon":"✨","img":"l34_g7_w3","ex_jp":"<ruby>鶏肉<rt>とりにく</rt></ruby>が<ruby>煮<rt>に</rt></ruby>えたら、<ruby>卵<rt>たまご</rt></ruby>を<ruby>入<rt>い</rt></ruby>れます。","ex_vi":"Khi thịt gà đã nấu chín, ta cho trứng vào."},
          {"jp":"どんぶり","kanji":"","pos":"n","vi":"Bát tô","icon":"🥣","img":"l34_g7_w4","ex_jp":"<ruby>温<rt>あたた</rt></ruby>かいごはんをどんぶりに<ruby>入<rt>い</rt></ruby>れます。","ex_vi":"Cho cơm nóng vào bát tô."},
          {"jp":"たちます","kanji":"","pos":"v","vi":"Trôi qua (thời gian)","icon":"⏳","img":"l34_g7_w5","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>き</rt></ruby>てから、もう<ruby>3年<rt>さんねん</rt></ruby>たちました。","ex_vi":"Kể từ khi đến Nhật đã trôi qua 3 năm rồi."}
        ]
      }
    ],
    expressions: [
      {"jp":"Vた / Nの + とおりに、～","vi":"Làm đúng theo ~","note":"Diễn tả hành động làm chính xác theo lời nói, hình vẽ hoặc hướng dẫn — VD: 私が説明したとおりに、組み立ててください。"},
      {"jp":"Vた / Nの + あとで、～","vi":"Sau khi ~, thì ~","note":"Diễn tả trình tự thời gian giữa hai hành động — VD: 仕事が終わったあとで、スポーツクラブへ行きます。"},
      {"jp":"Vて / Vないで、～","vi":"Làm V2 trong trạng thái làm / không làm V1","note":"Mô tả cách thức hoặc trạng thái kèm theo hành động chính — VD: しょうゆをつけて食べます / 砂糖を入れないで飲みます。"},
      {"jp":"これでいいですか。 / いかがですか。","vi":"Thế này có được không? / Bạn thấy thế nào ạ?","note":"Câu hỏi xác nhận thao tác và hỏi cảm nhận lịch sự trong bài Hội thoại Trà đạo Bài 34."}
    ],
    quiz: [
      {"q":"Động từ 「組み立てます（くみたてます）」 có nghĩa là gì?","opts":["Gấp giấy","Lắp ráp, lắp đặt","Đánh răng","Che ô"],"ans":1},
      {"q":"Trong trà đạo, cụm từ 「お茶をたてます」 nghĩa là gì?","opts":["Uống trà đá","Mua lá trà","Pha trà, đánh trà matcha","Rửa ấm trà"],"ans":2},
      {"q":"Từ nào chỉ 'màu xanh đậm / xanh than'?","opts":["赤（あか）","黄色（きいろ）","紺（こん）","茶色（ちゃいろ）"],"ans":2},
      {"q":"Trong công thức nấu món 親子どんぶり, 「火にかけます」 nghĩa là gì?","opts":["Tắt bếp","Đặt nồi lên bếp đun","Thái hành tây","Múc cơm ra bát tô"],"ans":1},
      {"q":"Phân biệt 「煮ます（にます）」 và 「煮えます（にえます）」:","opts":["Đều là ngoại động từ","煮ます là nấu/ninh (tha động từ), 煮えます là chín/được nấu (tự động từ)","煮ます là chín, 煮えます là bật lửa","煮ます là chấm xì dầu, 煮えます là trộn gia vị"],"ans":1},
      {"q":"Câu 「電車を降りたあとで、忘れ物に気がつきました」 có nghĩa là gì?","opts":["Trước khi lên tàu tôi đã tìm thấy chìa khóa","Sau khi xuống tàu tôi mới nhận ra đồ bỏ quên","Trên tàu tôi đã hỏi nhân viên nhà ga","Sau khi xuống tàu tôi đã che ô đi bộ"],"ans":1}
    ]
  },
  {
    num: 35,
    title_jp: "第35課・ことば",
    title_vi: "Bài 35: Thể điều kiện, Thiên nhiên, Máy tính & Du lịch",
    theme: {"accent":"#2563EB","accent2":"#F97316","bg":"#EFF6FF","soft":"#DBEAFE"},
    groups: [
      {
        name: "Động từ & Biến đổi Trạng thái",
        icon: "🌸",
        desc: "Hoa nở, đổi màu, gặp rắc rối, đánh dấu tròn, khỏi bệnh, sửa xong",
        words: [
          {"jp":"さきます","kanji":"咲きます","pos":"v","vi":"Nở (hoa ~ / 花が～)","icon":"🌸","img":"l35_g0_w0","ex_jp":"<ruby>春<rt>はる</rt></ruby>になれば、<ruby>桜<rt>さくら</rt></ruby>の<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>きます。","ex_vi":"Hễ mùa xuân đến thì hoa anh đào sẽ nở."},
          {"jp":"かわります","kanji":"変わります","pos":"v","vi":"Thay đổi, đổi (màu ~ / 色が～)","icon":"🍁","img":"l35_g0_w1","ex_jp":"<ruby>秋<rt>あき</rt></ruby>になると、<ruby>木<rt>き</rt></ruby>の<ruby>葉<rt>は</rt></ruby>の<ruby>色<rt>いろ</rt></ruby>が<ruby>変<rt>か</rt></ruby>わります。","ex_vi":"Khi mùa thu đến, màu sắc của lá cây thay đổi."},
          {"jp":"こまります","kanji":"困ります","pos":"v","vi":"Rắc rối, khó xử, có vấn đề","icon":"😟","img":"l35_g0_w2","ex_jp":"パスワードを<ruby>忘<rt>わす</rt></ruby>れてしまって、<ruby>困<rt>こま</rt></ruby>っています。","ex_vi":"Tôi lỡ quên mất mật khẩu nên đang rất rắc rối."},
          {"jp":"つけます","kanji":"付けます","pos":"v","vi":"Vẽ, đánh dấu (tròn / 丸を～)","icon":"⭕","img":"l35_g0_w3","ex_jp":"<ruby>正<rt>ただ</rt></ruby>しい<ruby>答<rt>こた</rt></ruby>えに<ruby>丸<rt>まる</rt></ruby>を<ruby>付<rt>つ</rt></ruby>けてください。","ex_vi":"Xin hãy đánh dấu tròn vào đáp án đúng."},
          {"jp":"なおります","kanji":"治ります","pos":"v","vi":"Khỏi (bệnh ~ / 病気が～)","icon":"💊","img":"l35_g0_w4","ex_jp":"<ruby>薬<rt>くすり</rt></ruby>を<ruby>飲<rt>の</rt></ruby>めば、すぐにかぜが<ruby>治<rt>なお</rt></ruby>りますよ。","ex_vi":"Nếu uống thuốc thì bệnh cảm sẽ nhanh khỏi thôi."},
          {"jp":"なおります","kanji":"直ります","pos":"v","vi":"Được sửa xong (hỏng hóc ~ / 故障が～)","icon":"🔧","img":"l35_g0_w5","ex_jp":"パソコンの<ruby>故障<rt>こしょう</rt></ruby>がやっと<ruby>直<rt>なお</rt></ruby>りました。","ex_vi":"Lỗi hỏng hóc của máy tính cuối cùng cũng đã được sửa xong."}
        ]
      },
      {
        name: "Máy tính, Đánh giá & Cảnh quan",
        icon: "💻",
        desc: "Click chuột, nhập dữ liệu, đúng/chính xác, bên kia, hòn đảo, bến cảng",
        words: [
          {"jp":"クリックします","kanji":"","pos":"v","vi":"Click chuột, nhấp chuột","icon":"🖱️","img":"l35_g1_w0","ex_jp":"ここをクリックすれば、<ruby>次<rt>つぎ</rt></ruby>のページが<ruby>開<rt>ひら</rt></ruby>きます。","ex_vi":"Nếu nhấp chuột vào đây thì trang tiếp theo sẽ mở ra."},
          {"jp":"にゅうりょくします","kanji":"入力します","pos":"v","vi":"Nhập vào (dữ liệu, thông tin)","icon":"⌨️","img":"l35_g1_w1","ex_jp":"<ruby>名前<rt>なまえ</rt></ruby>と<ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>入力<rt>にゅうりょく</rt></ruby>してください。","ex_vi":"Xin hãy nhập tên và địa chỉ vào."},
          {"jp":"ただしい","kanji":"正しい","pos":"adj","vi":"Đúng, chính xác","icon":"✅","img":"l35_g1_w2","ex_jp":"<ruby>漢字<rt>かんじ</rt></ruby>の<ruby>正<rt>ただ</rt></ruby>しい<ruby>読<rt>よ</rt></ruby>み<ruby>方<rt>かた</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えてください。","ex_vi":"Xin hãy dạy tôi cách đọc chính xác của chữ Hán."},
          {"jp":"むこう","kanji":"向こう","pos":"n","vi":"Bên kia, bên đấy, phía đằng kia","icon":"👉","img":"l35_g1_w3","ex_jp":"<ruby>天気<rt>てんき</rt></ruby>がよければ、<ruby>向<rt>む</rt></ruby>こうに<ruby>島<rt>しま</rt></ruby>が<ruby>見<rt>み</rt></ruby>えます。","ex_vi":"Nếu thời tiết đẹp thì có thể nhìn thấy hòn đảo ở phía bên kia."},
          {"jp":"しま","kanji":"島","pos":"n","vi":"Đảo, hòn đảo","icon":"🏝️","img":"l35_g1_w4","ex_jp":"<ruby>夏休<rt>なつやす</rt></ruby>みに<ruby>南<rt>みなみ</rt></ruby>のきれいな<ruby>島<rt>しま</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きたいです。","ex_vi":"Kỳ nghỉ hè tôi muốn đi đến một hòn đảo xinh đẹp ở phía nam."},
          {"jp":"みなと","kanji":"港","pos":"n","vi":"Cảng, bến cảng","icon":"⚓","img":"l35_g1_w5","ex_jp":"<ruby>港<rt>みなと</rt></ruby>から<ruby>大<rt>おお</rt></ruby>きい<ruby>船<rt>ふね</rt></ruby>が<ruby>出<rt>で</rt></ruby>ていきます。","ex_vi":"Con tàu lớn đang rời khỏi bến cảng."}
        ]
      },
      {
        name: "Địa điểm, Hoạt động & Lịch sử",
        icon: "⛰️",
        desc: "Hàng xóm/lân cận, sân thượng, nước ngoài, leo núi, lịch sử, cơ hội",
        words: [
          {"jp":"きんじょ","kanji":"近所","pos":"n","vi":"Hàng xóm, khu vực lân cận","icon":"🏘️","img":"l35_g2_w0","ex_jp":"<ruby>近所<rt>きんじょ</rt></ruby>のスーパーで<ruby>新鮮<rt>しんせん</rt></ruby>な<ruby>野菜<rt>やさい</rt></ruby>を<ruby>買<rt>か</rt></ruby>います。","ex_vi":"Tôi mua rau tươi ở siêu thị khu vực lân cận."},
          {"jp":"おくじょう","kanji":"屋上","pos":"n","vi":"Sân thượng","icon":"🏙️","img":"l35_g2_w1","ex_jp":"デパートの<ruby>屋上<rt>おくじょう</rt></ruby>から<ruby>町<rt>まち</rt></ruby>の<ruby>景色<rt>けしき</rt></ruby>が<ruby>見<rt>み</rt></ruby>えます。","ex_vi":"Từ sân thượng trung tâm thương mại có thể ngắm cảnh thành phố."},
          {"jp":"かいがい","kanji":"海外","pos":"n","vi":"Nước ngoài, hải ngoại","icon":"✈️","img":"l35_g2_w2","ex_jp":"<ruby>機会<rt>きかい</rt></ruby>があれば、<ruby>海外<rt>かいがい</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>いてみたいです。","ex_vi":"Nếu có cơ hội, tôi muốn thử làm việc ở nước ngoài."},
          {"jp":"やまのぼり","kanji":"山登り","pos":"n","vi":"Leo núi","icon":"🥾","img":"l35_g2_w3","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>友達<rt>ともだち</rt></ruby>と<ruby>山登<rt>やまのぼ</rt></ruby>りに<ruby>行<rt>い</rt></ruby>く<ruby>予定<rt>よてい</rt></ruby>です。","ex_vi":"Cuối tuần tôi dự định đi leo núi cùng bạn bè."},
          {"jp":"れきし","kanji":"歴史","pos":"n","vi":"Lịch sử","icon":"📜","img":"l35_g2_w4","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>の<ruby>歴史<rt>れきし</rt></ruby>に<ruby>興味<rt>きょうみ</rt></ruby>があります。","ex_vi":"Tôi có hứng thú với lịch sử Nhật Bản."},
          {"jp":"きかい","kanji":"機会","pos":"n","vi":"Cơ hội","icon":"🌟","img":"l35_g2_w5","ex_jp":"<ruby>今度<rt>こんど</rt></ruby><ruby>機会<rt>きかい</rt></ruby>があれば、ぜひ<ruby>北海道<rt>ほっかいどう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きたいです。","ex_vi":"Lần tới nếu có cơ hội, tôi nhất định muốn đi Hokkaido."}
        ]
      },
      {
        name: "Giấy phép, Ký hiệu & Thiết bị",
        icon: "🎛️",
        desc: "Giấy phép, vòng tròn, Furigana, thiết bị, cần gạt, phím",
        words: [
          {"jp":"きょか","kanji":"許可","pos":"n","vi":"Phép, giấy phép, sự cho phép","icon":"📋","img":"l35_g3_w0","ex_jp":"ここで<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>るには、<ruby>許可<rt>きょか</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。","ex_vi":"Để chụp ảnh ở đây thì cần phải có giấy phép."},
          {"jp":"まる","kanji":"丸","pos":"n","vi":"Tròn, vòng tròn","icon":"🔴","img":"l35_g3_w1","ex_jp":"<ruby>地図<rt>ちず</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>に<ruby>赤<rt>あか</rt></ruby>い<ruby>丸<rt>まる</rt></ruby>を<ruby>書<rt>か</rt></ruby>きました。","ex_vi":"Tôi đã vẽ một vòng tròn màu đỏ lên trên bản đồ."},
          {"jp":"ふりがな","kanji":"","pos":"n","vi":"Furigana (chữ Kana đọc Hán tự)","icon":"あ","img":"l35_g3_w2","ex_jp":"むずかしい<ruby>漢字<rt>かんじ</rt></ruby>にふりがなを<ruby>付<rt>つ</rt></ruby>けてください。","ex_vi":"Xin hãy ghi thêm Furigana cho những chữ Hán khó."},
          {"jp":"せつび","kanji":"設備","pos":"n","vi":"Thiết bị, trang thiết bị","icon":"🏭","img":"l35_g3_w3","ex_jp":"このホテルは<ruby>新<rt>あたら</rt></ruby>しい<ruby>設備<rt>せつび</rt></ruby>がたくさんあります。","ex_vi":"Khách sạn này có rất nhiều trang thiết bị mới."},
          {"jp":"レバー","kanji":"","pos":"n","vi":"Cần, cần gạt","icon":"🕹️","img":"l35_g3_w4","ex_jp":"このレバーを<ruby>引<rt>ひ</rt></ruby>けば、<ruby>機械<rt>きかい</rt></ruby>が<ruby>動<rt>うご</rt></ruby>きます。","ex_vi":"Nếu kéo chiếc cần gạt này thì máy sẽ chạy."},
          {"jp":"キー","kanji":"","pos":"n","vi":"Phím (bàn phím, phím đàn)","icon":"🎹","img":"l35_g3_w5","ex_jp":"<ruby>入力<rt>にゅうりょく</rt></ruby>したら、<ruby>最後<rt>さいご</rt></ruby>にこのキーを<ruby>押<rt>お</rt></ruby>してください。","ex_vi":"Sau khi nhập xong, cuối cùng hãy nhấn phím này nhé."}
        ]
      },
      {
        name: "Đồ dùng, Thiên nhiên & Phó từ",
        icon: "🍚",
        desc: "Rèm cửa, sợi dây, nồi cơm điện, cái lá, ngày xưa, hơn nữa",
        words: [
          {"jp":"カーテン","kanji":"","pos":"n","vi":"Cái rèm cửa","icon":"🪟","img":"l35_g4_w0","ex_jp":"<ruby>朝<rt>あさ</rt></ruby><ruby>起<rt>お</rt></ruby>きたら、まずカーテンを<ruby>開<rt>あ</rt></ruby>けます。","ex_vi":"Sáng thức dậy, việc đầu tiên tôi làm là mở rèm cửa."},
          {"jp":"ひも","kanji":"","pos":"n","vi":"Sợi dây","icon":"🪢","img":"l35_g4_w1","ex_jp":"<ruby>古<rt>ふる</rt></ruby>い<ruby>新聞<rt>しんぶん</rt></ruby>をひもでしばって<ruby>出<rt>だ</rt></ruby>します。","ex_vi":"Tôi buộc báo cũ bằng sợi dây rồi đem bỏ."},
          {"jp":"すいはんき","kanji":"炊飯器","pos":"n","vi":"Nồi cơm điện","icon":"🍚","img":"l35_g4_w2","ex_jp":"<ruby>新<rt>あたら</rt></ruby>しい<ruby>炊飯器<rt>すいはんき</rt></ruby>を<ruby>買<rt>か</rt></ruby>ったので、ごはんがおいしいです。","ex_vi":"Vì mới mua nồi cơm điện mới nên cơm nấu rất ngon."},
          {"jp":"は","kanji":"葉","pos":"n","vi":"Cái lá","icon":"🍃","img":"l35_g4_w3","ex_jp":"<ruby>風<rt>かぜ</rt></ruby>が<ruby>吹<rt>ふ</rt></ruby>いて、<ruby>木<rt>き</rt></ruby>の<ruby>葉<rt>は</rt></ruby>が<ruby>落<rt>お</rt></ruby>ちています。","ex_vi":"Gió thổi khiến những chiếc lá cây đang rơi xuống."},
          {"jp":"むかし","kanji":"昔","pos":"n","vi":"Ngày xưa, thời xưa","icon":"🏯","img":"l35_g4_w4","ex_jp":"<ruby>昔<rt>むかし</rt></ruby>、このあたりには<ruby>田<rt>た</rt></ruby>んぼがたくさんありました。","ex_vi":"Ngày xưa quanh vùng này có rất nhiều ruộng lúa."},
          {"jp":"もっと","kanji":"","pos":"adv","vi":"Hơn, nữa, thêm nữa","icon":"📈","img":"l35_g4_w5","ex_jp":"もっと<ruby>安<rt>やす</rt></ruby>ければ、<ruby>買<rt>か</rt></ruby>いたいと<ruby>思<rt>おも</rt></ruby>います。","ex_vi":"Nếu rẻ hơn nữa thì tôi nghĩ mình sẽ muốn mua."}
        ]
      },
      {
        name: "Hội thoại: Lên kế hoạch Du lịch",
        icon: "🚌",
        desc: "Nếu thế thì, xe buýt đêm, à/ờ, công ty du lịch, chi tiết, bãi trượt tuyết",
        words: [
          {"jp":"それなら","kanji":"","pos":"adv","vi":"Nếu thế thì, vậy thì","icon":"💡","img":"l35_g5_w0","ex_jp":"<ruby>時間<rt>じかん</rt></ruby>がないんですか。それなら、タクシーで<ruby>行<rt>い</rt></ruby>きましょう。","ex_vi":"Bạn không có thời gian à? Nếu thế thì đi bằng taxi nhé."},
          {"jp":"やこうバス","kanji":"夜行バス","pos":"n","vi":"(Chuyến) xe buýt chạy đêm","icon":"🚌","img":"l35_g5_w1","ex_jp":"<ruby>夜行<rt>やこう</rt></ruby>バスで<ruby>行<rt>い</rt></ruby>けば、ホテル<ruby>代<rt>だい</rt></ruby>がかかりません。","ex_vi":"Nếu đi bằng xe buýt đêm thì sẽ không tốn tiền khách sạn."},
          {"jp":"さあ","kanji":"","pos":"adv","vi":"À, ờ (lưỡng lự, không rõ)","icon":"🤔","img":"l35_g5_w2","ex_jp":"さあ、<ruby>私<rt>わたし</rt></ruby>もよくわかりません。","ex_vi":"À... tôi cũng không rõ lắm."},
          {"jp":"りょこうしゃ","kanji":"旅行社","pos":"n","vi":"Công ty du lịch","icon":"🧳","img":"l35_g5_w3","ex_jp":"<ruby>旅行社<rt>りょこうしゃ</rt></ruby>へ<ruby>行<rt>い</rt></ruby>けば、<ruby>詳<rt>くわ</rt></ruby>しいパンフレットがもらえます。","ex_vi":"Nếu đến công ty du lịch thì sẽ nhận được tờ rơi chi tiết."},
          {"jp":"くわしい","kanji":"詳しい","pos":"adj","vi":"Cụ thể, chi tiết, am hiểu","icon":"📖","img":"l35_g5_w4","ex_jp":"<ruby>田中<rt>たなか</rt></ruby>さんは<ruby>日本<rt>にほん</rt></ruby>の<ruby>温泉<rt>おんせん</rt></ruby>にとても<ruby>詳<rt>くわ</rt></ruby>しいです。","ex_vi":"Anh Tanaka rất am hiểu về các suối nước nóng ở Nhật Bản."},
          {"jp":"スキーじょう","kanji":"スキー場","pos":"n","vi":"Khu trượt tuyết, bãi trượt tuyết","icon":"⛷️","img":"l35_g5_w5","ex_jp":"<ruby>冬<rt>ふゆ</rt></ruby><ruby>休<rt>やす</rt></ruby>みに<ruby>長野<rt>ながの</rt></ruby>のスキー<ruby>場<rt>じょう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Kỳ nghỉ đông tôi sẽ đến khu trượt tuyết ở Nagano."}
        ]
      },
      {
        name: "Đọc hiểu: Tục ngữ & Mối quan hệ",
        icon: "🤝",
        desc: "Màu đỏ son, giao lưu, tục ngữ, quan hệ, chơi thân, cần thiết",
        words: [
          {"jp":"しゅ","kanji":"朱","pos":"n","vi":"Đỏ, màu đỏ son","icon":"🔴","img":"l35_g6_w0","ex_jp":"「<ruby>朱<rt>しゅ</rt></ruby>に<ruby>交<rt>まじ</rt></ruby>われば<ruby>赤<rt>あか</rt></ruby>くなる」ということわざがあります。","ex_vi":"Có câu tục ngữ là 'Gần mực thì đen, gần đèn thì sáng' (Tiếp xúc với màu son sẽ hóa đỏ)."},
          {"jp":"まじわります","kanji":"交わります","pos":"v","vi":"Giao lưu với, quan hệ với","icon":"🤝","img":"l35_g6_w1","ex_jp":"いろいろな<ruby>国<rt>くに</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>と<ruby>交<rt>まじ</rt></ruby>わるのは<ruby>楽<rt>たの</rt></ruby>しいです。","ex_vi":"Giao lưu với người dân từ nhiều quốc gia khác nhau thật thú vị."},
          {"jp":"ことわざ","kanji":"","pos":"n","vi":"Ngạn ngữ, tục ngữ","icon":"📜","img":"l35_g6_w2","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>にはおもしろいことわざがたくさんあります。","ex_vi":"Ở Nhật Bản có rất nhiều câu tục ngữ thú vị."},
          {"jp":"かんけい","kanji":"関係","pos":"n","vi":"Quan hệ, mối quan hệ","icon":"🔗","img":"l35_g6_w3","ex_jp":"<ruby>人<rt>ひと</rt></ruby>との<ruby>関係<rt>かんけい</rt></ruby>を<ruby>大切<rt>たいせつ</rt></ruby>にしたいです。","ex_vi":"Tôi muốn trân trọng mối quan hệ với mọi người."},
          {"jp":"なかよくします","kanji":"仲よくします","pos":"v","vi":"Quan hệ tốt với, chơi thân với","icon":"😊","img":"l35_g6_w4","ex_jp":"クラスのみんなと<ruby>仲<rt>なか</rt></ruby>よくしています。","ex_vi":"Tôi có mối quan hệ rất thân thiết với tất cả mọi người trong lớp."},
          {"jp":"ひつよう[な]","kanji":"必要[な]","pos":"adj","vi":"Cần thiết","icon":"⭐","img":"l35_g6_w5","ex_jp":"<ruby>海外<rt>かいがい</rt></ruby>へ<ruby>旅行<rt>りょこう</rt></ruby>するとき、パスポートが<ruby>必要<rt>ひつよう</rt></ruby>です。","ex_vi":"Khi đi du lịch nước ngoài thì hộ chiếu là thứ cần thiết."}
        ]
      }
    ],
    expressions: [
      {"jp":"これで終わりましょう。","vi":"Chúng ta dừng lại / kết thúc ở đây nhé.","note":"Câu nói lịch sự dùng để kết thúc buổi họp, giờ học hoặc cuộc thảo luận khi không còn ý kiến nào khác."},
      {"jp":"Vば / Aければ / Nなら、～","vi":"Nếu ~ thì ~ (Thể điều kiện)","note":"Mẫu câu trọng tâm Bài 35 — VD: 春になれば、桜が咲きます / 天気がよければ、島が見えます / 旅行なら、6月がいいです。"},
      {"jp":"～ば ～ほど","vi":"Càng ~ càng ~","note":"Diễn tả mức độ thay đổi tỉ lệ thuận — VD: 日本語は勉強すれば勉強するほど、おもしろくなります。"},
      {"jp":"朱に交われば赤くなる","vi":"Gần mực thì đen, gần đèn thì sáng (Tục ngữ Bài đọc hiểu)","note":"Nghĩa đen: 'Nếu tiếp xúc với mực đỏ son (朱) thì sẽ trở nên đỏ' — nhấn mạnh tầm ảnh hưởng của bạn bè và môi trường xung quanh."}
    ],
    quiz: [
      {"q":"Động từ 「咲きます（さきます）」 thường đi với danh từ nào?","opts":["雨が咲きます","花が咲きます","色が咲きます","病気が咲きます"],"ans":1},
      {"q":"Phân biệt 「治ります」 và 「直ります」 (cùng đọc là なおります):","opts":["Đều dùng cho máy móc","治ります dùng cho khỏi bệnh, 直ります dùng cho đồ vật được sửa xong","治ります dùng cho sửa xe, 直ります dùng cho khỏi cảm","Cả hai đều có nghĩa là đánh dấu tròn"],"ans":1},
      {"q":"Từ 「屋上（おくじょう）」 có nghĩa là gì?","opts":["Tầng hầm","Hành lang","Sân thượng","Bến cảng"],"ans":2},
      {"q":"Từ 「炊飯器（すいはんき）」 là đồ gia dụng nào?","opts":["Máy giặt","Lò vi sóng","Nồi cơm điện","Tủ lạnh"],"ans":2},
      {"q":"Tính từ 「詳しい（くわしい）」 mang ý nghĩa gì?","opts":["Chính xác, đúng đắn","Cụ thể, chi tiết, am hiểu","Cần thiết","Rắc rối, khó xử"],"ans":1},
      {"q":"Trong bài Đọc hiểu Bài 35, từ 「ことわざ」 có nghĩa là gì?","opts":["Lịch sử","Giấy phép","Tục ngữ, ngạn ngữ","Mối quan hệ"],"ans":2}
    ]
  }
];
