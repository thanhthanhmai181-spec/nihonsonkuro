import type { N5VocabSlideLesson } from "../vocabN5SlideData";

export const N4_VOCAB_SLIDE_PART4: N5VocabSlideLesson[] = [
  {
    num: 41,
    title_jp: "第41課・ことば",
    title_vi: "Bài 41: Kính ngữ Cho – Nhận, Gia đình & Truyện Urashima Taro",
    theme: {"accent":"#E11D48","accent2":"#F43F5E","bg":"#FFF1F2","soft":"#FFE4E6"},
    groups: [
      {
        name: "Động từ Cho – Nhận & Tác động",
        icon: "🎁",
        desc: "Nhận (khiêm nhường), cho/tặng (tôn kính), cho người dưới/vật nuôi, nâng lên, hạ xuống, đối xử tử tế",
        words: [
          {"jp":"いただきます","kanji":"","pos":"v","vi":"Nhận (khiêm nhường ngữ của もらいます)","icon":"🙇","img":"l41_g0_w0","ex_jp":"わたしは<ruby>部長<rt>ぶちょう</rt></ruby>にすてきなネクタイをいただきました。","ex_vi":"Tôi đã được trưởng phòng tặng cho một chiếc cà vạt rất đẹp."},
          {"jp":"くださいます","kanji":"","pos":"v","vi":"Cho, tặng (tôi) (tôn kính ngữ của くれます)","icon":"🎁","img":"l41_g0_w1","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>がわたしに<ruby>辞書<rt>じしょ</rt></ruby>をくださいました。","ex_vi":"Thầy giáo đã tặng cho tôi một cuốn từ điển."},
          {"jp":"やります","kanji":"","pos":"v","vi":"Cho, tặng (người dưới, động vật, cây cối)","icon":"🌱","img":"l41_g0_w2","ex_jp":"<ruby>毎朝<rt>まいあさ</rt></ruby>、<ruby>花<rt>はな</rt></ruby>に<ruby>水<rt>みず</rt></ruby>をやります。","ex_vi":"Mỗi sáng tôi đều tưới nước cho hoa."},
          {"jp":"あげます","kanji":"上げます","pos":"v","vi":"Nâng, nâng lên, tăng lên","icon":"⬆️","img":"l41_g0_w3","ex_jp":"<ruby>少<rt>すこ</rt></ruby>し<ruby>寒<rt>さむ</rt></ruby>いので、エアコンの<ruby>温度<rt>おんど</rt></ruby>を<ruby>上<rt>あ</rt></ruby>げました。","ex_vi":"Vì hơi lạnh nên tôi đã tăng nhiệt độ điều hòa lên."},
          {"jp":"さげます","kanji":"下げます","pos":"v","vi":"Hạ, hạ xuống, giảm xuống","icon":"⬇️","img":"l41_g0_w4","ex_jp":"テレビの<ruby>音<rt>おと</rt></ruby>をもう<ruby>少<rt>すこ</rt></ruby>し<ruby>下<rt>さ</rt></ruby>げてくださいますか。","ex_vi":"Anh/chị có thể giảm nhỏ tiếng tivi xuống một chút được không ạ?"},
          {"jp":"しんせつにします","kanji":"親切にします","pos":"v","vi":"Giúp đỡ, đối xử thân thiện, tử tế","icon":"🤝","img":"l41_g0_w5","ex_jp":"<ruby>田中<rt>たなか</rt></ruby>さんはいつもわたしに<ruby>親切<rt>しんせつ</rt></ruby>にしてくださいます。","ex_vi":"Anh Tanaka lúc nào cũng đối xử rất tử tế với tôi."}
        ]
      },
      {
        name: "Tính từ, Quà tặng & Hứng thú",
        icon: "🎀",
        desc: "Đáng yêu, hiếm có, quà mừng, tiền mừng tuổi, thăm người ốm, sự hứng thú",
        words: [
          {"jp":"かわいい","kanji":"","pos":"adj-i","vi":"Xinh, đáng yêu","icon":"🐱","img":"l41_g1_w0","ex_jp":"<ruby>友達<rt>ともだち</rt></ruby>の<ruby>赤<rt>あか</rt></ruby>ちゃんはとてもかわいいです。","ex_vi":"Em bé của bạn tôi trông rất đáng yêu."},
          {"jp":"めずらしい","kanji":"珍しい","pos":"adj-i","vi":"Hiếm, hiếm có, lạ","icon":"🦋","img":"l41_g1_w1","ex_jp":"<ruby>社長<rt>しゃちょう</rt></ruby>に<ruby>珍<rt>めずら</rt></ruby>しいお<ruby>土産<rt>みやげ</rt></ruby>をいただきました。","ex_vi":"Tôi đã được giám đốc tặng cho một món quà lưu niệm hiếm có."},
          {"jp":"おいわい","kanji":"お祝い","pos":"n","vi":"Mừng, quà mừng (～をします: tổ chức mừng)","icon":"🎊","img":"l41_g1_w2","ex_jp":"<ruby>結婚<rt>けっこん</rt></ruby>のお<ruby>祝<rt>いわ</rt></ruby>いに、きれいな<ruby>皿<rt>さら</rt></ruby>をいただきました。","ex_vi":"Tôi đã nhận được một chiếc đĩa đẹp làm quà mừng đám cưới."},
          {"jp":"おとしだま","kanji":"お年玉","pos":"n","vi":"Tiền mừng tuổi (lì xì đầu năm)","icon":"🧧","img":"l41_g1_w3","ex_jp":"お<ruby>正月<rt>しょうがつ</rt></ruby>に<ruby>祖父<rt>そふ</rt></ruby>からお<ruby>年玉<rt>おとしだま</rt></ruby>をもらいました。","ex_vi":"Vào dịp Tết, tôi đã nhận được tiền mừng tuổi từ ông."},
          {"jp":"[お]みまい","kanji":"[お]見舞い","pos":"n","vi":"Thăm người ốm, quà thăm bệnh","icon":"💐","img":"l41_g1_w4","ex_jp":"<ruby>日曜日<rt>にちようび</rt></ruby>に<ruby>病院<rt>びょういん</rt></ruby>へお<ruby>見舞<rt>みま</rt></ruby>いに<ruby>行<rt>い</rt></ruby>きます。","ex_vi":"Chủ nhật này tôi sẽ đến bệnh viện thăm người ốm."},
          {"jp":"きょうみ","kanji":"興味","pos":"n","vi":"Sự quan tâm, hứng thú","icon":"✨","img":"l41_g1_w5","ex_jp":"わたしは<ruby>日本<rt>にほん</rt></ruby>の<ruby>歴史<rt>れきし</rt></ruby>に<ruby>興味<rt>きょうみ</rt></ruby>があります。","ex_vi":"Tôi có hứng thú với lịch sử Nhật Bản."}
        ]
      },
      {
        name: "Thông tin, Ngôn ngữ & Động vật",
        icon: "📚",
        desc: "Thông tin, ngữ pháp, phát âm, con khỉ, thức ăn cho vật nuôi, đồ chơi",
        words: [
          {"jp":"じょうほう","kanji":"情報","pos":"n","vi":"Thông tin","icon":"💡","img":"l41_g2_w0","ex_jp":"<ruby>先輩<rt>せんぱい</rt></ruby>が<ruby>仕事<rt>しごと</rt></ruby>の<ruby>新<rt>あたら</rt></ruby>しい<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えてくださいました。","ex_vi":"Tiền bối đã chỉ cho tôi những thông tin mới về công việc."},
          {"jp":"ぶんぽう","kanji":"文法","pos":"n","vi":"Ngữ pháp","icon":"📖","img":"l41_g2_w1","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>に<ruby>難<rt>むずか</rt></ruby>しい<ruby>文法<rt>ぶんぽう</rt></ruby>をわかりやすく<ruby>説明<rt>せつめい</rt></ruby>していただきました。","ex_vi":"Tôi đã được thầy giáo giải thích ngữ pháp khó một cách dễ hiểu."},
          {"jp":"はつおん","kanji":"発音","pos":"n","vi":"Phát âm","icon":"🗣️","img":"l41_g2_w2","ex_jp":"<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>発音<rt>はつおん</rt></ruby>を<ruby>直<rt>なお</rt></ruby>していただきました。","ex_vi":"Tôi đã được sửa lỗi phát âm tiếng Nhật."},
          {"jp":"さる","kanji":"猿","pos":"n","vi":"Con khỉ","icon":"🐒","img":"l41_g2_w3","ex_jp":"<ruby>動物園<rt>どうぶつえん</rt></ruby>で<ruby>猿<rt>さる</rt></ruby>にえさをやりました。","ex_vi":"Tôi đã cho khỉ ăn ở sở thú."},
          {"jp":"えさ","kanji":"","pos":"n","vi":"Đồ ăn cho động vật, mồi","icon":"🥣","img":"l41_g2_w4","ex_jp":"<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>犬<rt>いぬ</rt></ruby>にえさをやっています。","ex_vi":"Mỗi ngày tôi đều cho chó ăn."},
          {"jp":"おもちゃ","kanji":"","pos":"n","vi":"Đồ chơi","icon":"🧸","img":"l41_g2_w5","ex_jp":"<ruby>誕生日<rt>たんじょうび</rt></ruby>に<ruby>息子<rt>むすこ</rt></ruby>におもちゃを<ruby>買<rt>か</rt></ruby>ってやりました。","ex_vi":"Vào ngày sinh nhật, tôi đã mua đồ chơi cho con trai."}
        ]
      },
      {
        name: "Sách tranh, Bưu ảnh & Đồ dùng",
        icon: "🧤",
        desc: "Sách tranh, bưu ảnh, cái tua-vít, khăn tay, tất/vớ, găng tay",
        words: [
          {"jp":"えほん","kanji":"絵本","pos":"n","vi":"Sách tranh (cho trẻ em)","icon":"📕","img":"l41_g3_w0","ex_jp":"<ruby>毎晩<rt>まいばん</rt></ruby>、<ruby>寝<rt>ね</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に<ruby>娘<rt>むすめ</rt></ruby>に<ruby>絵本<rt>えほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>んでやります。","ex_vi":"Mỗi tối trước khi đi ngủ tôi đều đọc sách tranh cho con gái nghe."},
          {"jp":"えはがき","kanji":"絵はがき","pos":"n","vi":"Bưu ảnh","icon":"🖼️","img":"l41_g3_w1","ex_jp":"<ruby>旅行<rt>りょこう</rt></ruby><ruby>先<rt>さき</rt></ruby>から<ruby>友達<rt>ともだち</rt></ruby>に<ruby>絵<rt>え</rt></ruby>はがきを<ruby>送<rt>おく</rt></ruby>りました。","ex_vi":"Tôi đã gửi bưu ảnh cho bạn bè từ nơi đi du lịch."},
          {"jp":"ドライバー","kanji":"","pos":"n","vi":"Cái tua-vít","icon":"🪛","img":"l41_g3_w2","ex_jp":"<ruby>管理人<rt>かんりにん</rt></ruby>さんにドライバーを<ruby>貸<rt>か</rt></ruby>していただきました。","ex_vi":"Tôi đã mượn bác quản lý một chiếc tua-vít."},
          {"jp":"ハンカチ","kanji":"","pos":"n","vi":"Khăn mùi xoa, khăn tay","icon":"🧻","img":"l41_g3_w3","ex_jp":"<ruby>母<rt>はは</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>に<ruby>母<rt>はは</rt></ruby>にきれいなハンカチをあげました。","ex_vi":"Vào Ngày của Mẹ, tôi đã tặng mẹ một chiếc khăn tay đẹp."},
          {"jp":"くつした","kanji":"靴下","pos":"n","vi":"Cái tất, đôi vớ","icon":"🧦","img":"l41_g3_w4","ex_jp":"<ruby>祖母<rt>そぼ</rt></ruby>が<ruby>暖<rt>あたた</rt></ruby>かい<ruby>靴下<rt>くつした</rt></ruby>を<ruby>編<rt>あ</rt></ruby>んでくれました。","ex_vi":"Bà đã đan cho tôi một đôi tất ấm áp."},
          {"jp":"てぶくろ","kanji":"手袋","pos":"n","vi":"Cái găng tay","icon":"🧤","img":"l41_g3_w5","ex_jp":"<ruby>冬<rt>ふゆ</rt></ruby>はとても<ruby>寒<rt>さむ</rt></ruby>いので、<ruby>手袋<rt>てぶくろ</rt></ruby>を<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Mùa đông rất lạnh nên tôi đã mua một đôi găng tay."}
        ]
      },
      {
        name: "Mầm non & Điều hòa Nhiệt độ",
        icon: "🌡️",
        desc: "Trường mầm non, thiết bị sưởi, điều hòa làm mát, nhiệt độ",
        words: [
          {"jp":"ようちえん","kanji":"幼稚園","pos":"n","vi":"Trường mầm non, mẫu giáo","icon":"🏫","img":"l41_g4_w0","ex_jp":"<ruby>毎朝<rt>まいあさ</rt></ruby>、<ruby>車<rt>くるま</rt></ruby>で<ruby>子供<rt>こども</rt></ruby>を<ruby>幼稚園<rt>ようちえん</rt></ruby>へ<ruby>送<rt>おく</rt></ruby>ってやります。","ex_vi":"Mỗi sáng tôi đều chở con đến trường mầm non bằng ô tô."},
          {"jp":"だんぼう","kanji":"暖房","pos":"n","vi":"Thiết bị làm ấm, lò sưởi, điều hòa sưởi","icon":"🔥","img":"l41_g4_w1","ex_jp":"<ruby>部屋<rt>へや</rt></ruby>が<ruby>寒<rt>さむ</rt></ruby>いので、<ruby>暖房<rt>だんぼう</rt></ruby>をつけましょう。","ex_vi":"Trong phòng lạnh quá nên chúng ta hãy bật máy sưởi lên nhé."},
          {"jp":"れいぼう","kanji":"冷房","pos":"n","vi":"Thiết bị làm mát, máy điều hòa","icon":"❄️","img":"l41_g4_w2","ex_jp":"<ruby>夏<rt>なつ</rt></ruby>は<ruby>冷房<rt>れいぼう</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>を<ruby>26度<rt>にじゅうろくど</rt></ruby>にしています。","ex_vi":"Mùa hè tôi thường để nhiệt độ điều hòa làm mát ở 26 độ."},
          {"jp":"おんど","kanji":"温度","pos":"n","vi":"Nhiệt độ","icon":"🌡️","img":"l41_g4_w3","ex_jp":"すみませんが、エアコンの<ruby>温度<rt>おんど</rt></ruby>を<ruby>少<rt>すこ</rt></ruby>し<ruby>下<rt>さ</rt></ruby>げていただけませんか。","ex_vi":"Xin lỗi, anh/chị có thể hạ nhiệt độ điều hòa xuống một chút được không ạ?"}
        ]
      },
      {
        name: "Gia đình: Ông bà, Cháu & Chú bác",
        icon: "👨‍👩‍👧‍👦",
        desc: "Ông (mình), bà (mình), cháu (mình), cháu (người khác), chú/bác (mình), chú/bác (người khác)",
        words: [
          {"jp":"そふ","kanji":"祖父","pos":"n","vi":"Ông (của mình)","icon":"👴","img":"l41_g5_w0","ex_jp":"わたしの<ruby>祖父<rt>そふ</rt></ruby>は<ruby>今年<rt>ことし</rt></ruby><ruby>80歳<rt>はちじゅっさい</rt></ruby>になりました。","ex_vi":"Ông của tôi năm nay đã bước sang tuổi 80."},
          {"jp":"そぼ","kanji":"祖母","pos":"n","vi":"Bà (của mình)","icon":"👵","img":"l41_g5_w1","ex_jp":"<ruby>祖母<rt>そぼ</rt></ruby>は<ruby>料理<rt>りょうり</rt></ruby>がとても<ruby>上手<rt>じょうず</rt></ruby>です。","ex_vi":"Bà của tôi nấu ăn rất ngon."},
          {"jp":"まご","kanji":"孫","pos":"n","vi":"Cháu (nội/ngoại của mình)","icon":"👶","img":"l41_g5_w2","ex_jp":"<ruby>祖父<rt>そふ</rt></ruby>は<ruby>孫<rt>まご</rt></ruby>に<ruby>会<rt>あ</rt></ruby>うのをいつも<ruby>楽<rt>たの</rt></ruby>しみにしています。","ex_vi":"Ông tôi lúc nào cũng mong chờ được gặp cháu."},
          {"jp":"おまごさん","kanji":"お孫さん","pos":"n","vi":"Cháu (của người khác)","icon":"👧","img":"l41_g5_w3","ex_jp":"お<ruby>孫<rt>まご</rt></ruby>さんは<ruby>今年<rt>ことし</rt></ruby><ruby>幼稚園<rt>ようちえん</rt></ruby>に<ruby>入<rt>はい</rt></ruby>るそうですね。","ex_vi":"Nghe nói cháu của ông/bà năm nay sẽ vào học mẫu giáo phải không ạ?"},
          {"jp":"おじ","kanji":"","pos":"n","vi":"Chú, cậu, bác trai (của mình)","icon":"👨","img":"l41_g5_w4","ex_jp":"<ruby>入学<rt>にゅうがく</rt></ruby>のお<ruby>祝<rt>いわ</rt></ruby>いに、おじがカメラをくれました。","ex_vi":"Chú của tôi đã tặng cho tôi một chiếc máy ảnh nhân dịp nhập học."},
          {"jp":"おじさん","kanji":"","pos":"n","vi":"Chú, cậu, bác trai (của người khác)","icon":"🧔","img":"l41_g5_w5","ex_jp":"ミラーさんのおじさんはアメリカに<ruby>住<rt>す</rt></ruby>んでいます。","ex_vi":"Chú của anh Miller đang sống ở Mỹ."}
        ]
      },
      {
        name: "Họ hàng, Quản lý & Xưng hô",
        icon: "🏠",
        desc: "Cô/dì (mình), cô/dì (người khác), người quản lý, ～さん (chức danh), vừa rồi, nhà (kính ngữ)",
        words: [
          {"jp":"おば","kanji":"","pos":"n","vi":"Cô, dì, bác gái (của mình)","icon":"👩","img":"l41_g6_w0","ex_jp":"おばは<ruby>京都<rt>きょうと</rt></ruby>で<ruby>花屋<rt>はなや</rt></ruby>を<ruby>経営<rt>けいえい</rt></ruby>しています。","ex_vi":"Cô của tôi đang kinh doanh một cửa hàng hoa ở Kyoto."},
          {"jp":"おばさん","kanji":"","pos":"n","vi":"Cô, dì, bác gái (của người khác)","icon":"👩‍🦱","img":"l41_g6_w1","ex_jp":"<ruby>佐藤<rt>さとう</rt></ruby>さんのおばさんはとても<ruby>優<rt>やさ</rt></ruby>しい<ruby>方<rt>かた</rt></ruby>です。","ex_vi":"Cô của chị Sato là một người rất hiền lành và tốt bụng."},
          {"jp":"かんりにん","kanji":"管理人","pos":"n","vi":"Người quản lý (tòa nhà, chung cư)","icon":"🔑","img":"l41_g6_w2","ex_jp":"マンションの<ruby>管理人<rt>かんりにん</rt></ruby>さんに<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>預<rt>あず</rt></ruby>かっていただきました。","ex_vi":"Tôi đã nhờ bác quản lý chung cư giữ hộ hành lý."},
          {"jp":"～さん","kanji":"","pos":"suf","vi":"Ông/bà ~ (gắn sau nghề nghiệp/chức danh để lịch sự)","icon":"🏷️","img":"l41_g6_w3","ex_jp":"<ruby>管理人<rt>かんりにん</rt></ruby>さん、いつもありがとうございます。","ex_vi":"Bác quản lý ơi, cháu luôn cảm ơn bác rất nhiều ạ."},
          {"jp":"このあいだ","kanji":"この間","pos":"n","vi":"Vừa rồi, hôm nọ","icon":"🗓️","img":"l41_g6_w4","ex_jp":"この<ruby>間<rt>あいだ</rt></ruby>はすてきなプレゼントをありがとうございました。","ex_vi":"Hôm nọ cảm ơn anh/chị rất nhiều vì món quà tuyệt đẹp ạ."},
          {"jp":"おたく","kanji":"お宅","pos":"n","vi":"Nhà (kính ngữ của うち hoặc いえ)","icon":"🏡","img":"l41_g6_w5","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>のお<ruby>宅<rt>たく</rt></ruby>へ<ruby>伺<rt>うかが</rt></ruby>いました。","ex_vi":"Tôi đã đến thăm nhà của thầy giáo."}
        ]
      },
      {
        name: "Hội thoại & Mở đầu Cổ tích",
        icon: "📖",
        desc: "Đôi lời, từng ~, cặp đôi/hai người, chuyện cổ tích, một ~ nọ, người đàn ông",
        words: [
          {"jp":"ひとこと","kanji":"一言","pos":"n","vi":"Đôi lời, một lời","icon":"💬","img":"l41_g7_w0","ex_jp":"<ruby>部長<rt>ぶちょう</rt></ruby>、ぜひ<ruby>一言<rt>ひとこと</rt></ruby>お<ruby>願<rt>ねが</rt></ruby>いいたします。","ex_vi":"Thưa trưởng phòng, xin ngài vui lòng phát biểu đôi lời ạ."},
          {"jp":"～ずつ","kanji":"","pos":"suf","vi":"Từng ~, mỗi lần ~","icon":"⚖️","img":"l41_g7_w1","ex_jp":"この<ruby>薬<rt>くすり</rt></ruby>を<ruby>1日<rt>いちにち</rt></ruby>に<ruby>1錠<rt>いちじょう</rt></ruby>ずつ<ruby>飲<rt>の</rt></ruby>んでください。","ex_vi":"Xin hãy uống loại thuốc này mỗi ngày từng viên một."},
          {"jp":"ふたり","kanji":"二人","pos":"n","vi":"Cặp đôi, hai người","icon":"💑","img":"l41_g7_w2","ex_jp":"お<ruby>二人<rt>ふたり</rt></ruby>の<ruby>結婚<rt>けっこん</rt></ruby>を<ruby>心<rt>こころ</rt></ruby>からお<ruby>祝<rt>いわ</rt></ruby>いいたします。","ex_vi":"Tôi xin chân thành chúc mừng lễ cưới của hai bạn."},
          {"jp":"むかしばなし","kanji":"昔話","pos":"n","vi":"Chuyện cổ tích","icon":"📜","img":"l41_g7_w3","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>の<ruby>昔話<rt>むかしばなし</rt></ruby>の<ruby>中<rt>なか</rt></ruby>で<ruby>浦島<rt>うらしま</rt></ruby><ruby>太郎<rt>たろう</rt></ruby>が<ruby>好<rt>す</rt></ruby>きです。","ex_vi":"Trong các truyện cổ tích Nhật Bản, tôi thích chuyện Urashima Taro."},
          {"jp":"ある～","kanji":"","pos":"adj","vi":"Một ~ nào đó, một ~ nọ","icon":"🌟","img":"l41_g7_w4","ex_jp":"ある<ruby>日<rt>ひ</rt></ruby>、<ruby>男<rt>おとこ</rt></ruby>が<ruby>海<rt>うみ</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くを<ruby>歩<rt>ある</rt></ruby>いていました。","ex_vi":"Một ngày nọ, có người đàn ông đang đi dạo gần bờ biển."},
          {"jp":"おとこ","kanji":"男","pos":"n","vi":"Người đàn ông, nam giới","icon":"🧑","img":"l41_g7_w5","ex_jp":"<ruby>昔<rt>むかし</rt></ruby>、ある<ruby>村<rt>むら</rt></ruby>に<ruby>優<rt>やさ</rt></ruby>しい<ruby>男<rt>おとこ</rt></ruby>が<ruby>住<rt>す</rt></ruby>んでいました。","ex_vi":"Ngày xưa, ở một ngôi làng nọ có một người đàn ông hiền lành sinh sống."}
        ]
      },
      {
        name: "Đọc hiểu: Cứu rùa & Thủy cung",
        icon: "🐢",
        desc: "Trẻ em, bắt nạt, con rùa, giúp đỡ, hiền lành/tử tế, công chúa",
        words: [
          {"jp":"こどもたち","kanji":"子どもたち","pos":"n","vi":"Trẻ em, bọn trẻ","icon":"👧","img":"l41_g8_w0","ex_jp":"<ruby>浜辺<rt>はまべ</rt></ruby>で<ruby>子<rt>こ</rt></ruby>どもたちが<ruby>遊<rt>あそ</rt></ruby>んでいました。","ex_vi":"Bọn trẻ đang chơi đùa trên bãi biển."},
          {"jp":"いじめます","kanji":"","pos":"v","vi":"Bắt nạt","icon":"😤","img":"l41_g8_w1","ex_jp":"<ruby>子<rt>こ</rt></ruby>どもたちが<ruby>小<rt>ちい</rt></ruby>さなかめをいじめていました。","ex_vi":"Lũ trẻ đang bắt nạt một chú rùa nhỏ."},
          {"jp":"かめ","kanji":"","pos":"n","vi":"Con rùa","icon":"🐢","img":"l41_g8_w2","ex_jp":"かめは<ruby>浦島<rt>うらしま</rt></ruby><ruby>太郎<rt>たろう</rt></ruby>を<ruby>海<rt>うみ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>へ<ruby>連<rt>つ</rt></ruby>れて<ruby>行<rt>い</rt></ruby>きました。","ex_vi":"Chú rùa đã đưa Urashima Taro đi vào trong lòng biển."},
          {"jp":"たすけます","kanji":"助けます","pos":"v","vi":"Giúp, cứu giúp","icon":"🛟","img":"l41_g8_w3","ex_jp":"<ruby>浦島<rt>うらしま</rt></ruby><ruby>太郎<rt>たろう</rt></ruby>はかめを<ruby>助<rt>たす</rt></ruby>けてやりました。","ex_vi":"Urashima Taro đã cứu giúp chú rùa."},
          {"jp":"やさしい","kanji":"優しい","pos":"adj-i","vi":"Hiền lành, tình cảm, tử tế","icon":"💛","img":"l41_g8_w4","ex_jp":"お<ruby>姫様<rt>ひめさま</rt></ruby>はとても<ruby>優<rt>やさ</rt></ruby>しくてきれいでした。","ex_vi":"Nàng công chúa vô cùng dịu dàng và xinh đẹp."},
          {"jp":"おひめさま","kanji":"お姫様","pos":"n","vi":"Công chúa","icon":"👑","img":"l41_g8_w5","ex_jp":"お<ruby>姫様<rt>ひめさま</rt></ruby>が<ruby>帰<rt>かえ</rt></ruby>るときにきれいな<ruby>箱<rt>はこ</rt></ruby>をくださいました。","ex_vi":"Khi ra về, công chúa đã tặng cho một chiếc hộp rất đẹp."}
        ]
      },
      {
        name: "Đọc hiểu: Trở về & Hộp châu báu",
        icon: "💨",
        desc: "Sống/sinh hoạt, đất liền, thế rồi, khói, trắng toát, nội dung/bên trong",
        words: [
          {"jp":"くらします","kanji":"暮らします","pos":"v","vi":"Sống, sinh hoạt","icon":"🏘️","img":"l41_g9_w0","ex_jp":"<ruby>海<rt>うみ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>で<ruby>楽<rt>たの</rt></ruby>しく<ruby>暮<rt>く</rt></ruby>らしました。","ex_vi":"Anh đã sống những ngày tháng vui vẻ dưới đáy biển."},
          {"jp":"りく","kanji":"陸","pos":"n","vi":"Đất liền, lục địa","icon":"🏝️","img":"l41_g9_w1","ex_jp":"<ruby>浦島<rt>うらしま</rt></ruby><ruby>太郎<rt>たろう</rt></ruby>はかめに<ruby>乗<rt>の</rt></ruby>って<ruby>陸<rt>りく</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>りました。","ex_vi":"Urashima Taro cưỡi rùa quay trở về đất liền."},
          {"jp":"すると","kanji":"","pos":"conj","vi":"Thế rồi, ngay sau đó","icon":"⚡","img":"l41_g9_w2","ex_jp":"<ruby>箱<rt>はこ</rt></ruby>を<ruby>開<rt>あ</rt></ruby>けました。すると、<ruby>中<rt>なか</rt></ruby>から<ruby>白<rt>しろ</rt></ruby>い<ruby>煙<rt>けむり</rt></ruby>が<ruby>出<rt>で</rt></ruby>てきました。","ex_vi":"Anh mở chiếc hộp ra. Thế rồi, từ bên trong tỏa ra làn khói trắng."},
          {"jp":"けむり","kanji":"煙","pos":"n","vi":"Khói","icon":"💨","img":"l41_g9_w3","ex_jp":"<ruby>箱<rt>はこ</rt></ruby>からたくさんの<ruby>煙<rt>けむり</rt></ruby>が<ruby>出<rt>で</rt></ruby>てきました。","ex_vi":"Rất nhiều khói bốc ra từ trong chiếc hộp."},
          {"jp":"まっしろ[な]","kanji":"真っ白[な]","pos":"adj-na","vi":"Trắng toát, trắng ngần","icon":"🤍","img":"l41_g9_w4","ex_jp":"あっという<ruby>間<rt>ま</rt></ruby>に<ruby>髪<rt>かみ</rt></ruby>が<ruby>真<rt>ま</rt></ruby>っ<ruby>白<rt>しろ</rt></ruby>になってしまいました。","ex_vi":"Trong chớp mắt, mái tóc đã biến thành trắng toát mất rồi."},
          {"jp":"なかみ","kanji":"中身","pos":"n","vi":"Nội dung, cái ở bên trong","icon":"📦","img":"l41_g9_w5","ex_jp":"その<ruby>箱<rt>はこ</rt></ruby>の<ruby>中身<rt>なかみ</rt></ruby>は<ruby>時間<rt>じかん</rt></ruby>だったのかもしれません。","ex_vi":"Cái bên trong chiếc hộp đó có lẽ chính là thời gian."}
        ]
      }
    ],
    expressions: [
      {"jp":"どうぞ お幸せに。","vi":"Chúc hai người hạnh phúc.","note":"Câu chúc kinh điển trong đám cưới (xuất hiện ở Hội thoại Bài 41)."},
      {"jp":"N1 に N2 を いただきます / くださいます / やります","vi":"Cho – Nhận phân theo vai vế & đối tượng","note":"いただきます (nhận từ bề trên), くださいます (bề trên cho mình/người nhà mình), やります (cho người dưới, động vật, cây cối)."},
      {"jp":"Vて + いただきます / くださいます / やります","vi":"Nhờ làm / Được làm cho / Làm cho (lịch sự & thân mật)","note":"VD: 先生に発音を直していただきました (Được thầy sửa phát âm cho); 子どもに絵本を読んでやりました (Đọc sách tranh cho con)."},
      {"jp":"Vて + くださいませんか","vi":"Anh/chị có thể ~ giúp tôi được không ạ?","note":"Cách nhờ vả lịch sự hơn ～てください, dùng với cấp trên hoặc người chưa thân quen."},
      {"jp":"浦島太郎（うらしまたろう）","vi":"Urashima Taro (Nhân vật chính trong bài Đọc hiểu Bài 41)","note":"Truyện cổ tích nổi tiếng của Nhật Bản về chàng ngư dân cứu rùa, được mời xuống Thủy cung và nhận chiếc hộp Tamatebako."}
    ],
    quiz: [
      {"q":"Động từ khiêm nhường ngữ của 「もらいます」 (nhận từ bề trên) là gì?","opts":["くださいます","いただきます","やります","あげます"],"ans":1},
      {"q":"Khi muốn nói 「Tôi tưới nước cho hoa / cho chó ăn」, dùng động từ nào?","opts":["くださいます","いただきます","やります","さげます"],"ans":2},
      {"q":"Từ 「お年玉（おとしだま）」 có nghĩa là gì?","opts":["Quà thăm người ốm","Quà mừng đám cưới","Tiền mừng tuổi (lì xì)","Bưu ảnh"],"ans":2},
      {"q":"Cặp từ 「暖房（だんぼう）」 và 「冷房（れいぼう）」 lần lượt chỉ gì?","opts":["Thiết bị sưởi và thiết bị làm mát","Nhiệt độ cao và nhiệt độ thấp","Găng tay và tất chân","Ông nội và bà nội"],"ans":0},
      {"q":"Trong tiếng Nhật, khi nói về 「cháu của người khác」, ta dùng từ nào?","opts":["そふ","まご","おまごさん","おじさん"],"ans":2},
      {"q":"Trong truyện cổ tích Urashima Taro (Bài 41), 「真っ白な煙（まっしろなけむり）」 nghĩa là gì?","opts":["Đất liền rộng lớn","Làn khói trắng toát","Chiếc hộp bí mật","Con rùa hiền lành"],"ans":1}
    ]
  },
  {
    num: 42,
    title_jp: "第42課・ことば",
    title_vi: "Bài 42: Mục đích, Công dụng, Đồ gia dụng & Phát minh Mì ly",
    theme: {"accent":"#0284C7","accent2":"#0EA5E9","bg":"#F0F9FF","soft":"#E0F2FE"},
    groups: [
      {
        name: "Động từ Thao tác & Tính chất",
        icon: "🍳",
        desc: "Bọc/gói, đun sôi, trộn/khuấy, tính toán, xếp hàng, chắc bền",
        words: [
          {"jp":"つつみます","kanji":"包みます","pos":"v","vi":"Bọc, gói","icon":"🎁","img":"l42_g0_w0","ex_jp":"プレゼントをきれいな<ruby>紙<rt>かみ</rt></ruby>で<ruby>包<rt>つつ</rt></ruby>みました。","ex_vi":"Tôi đã gói món quà bằng một tờ giấy đẹp."},
          {"jp":"わかします","kanji":"沸かします","pos":"v","vi":"Đun sôi","icon":"♨️","img":"l42_g0_w1","ex_jp":"お<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>むために、お<ruby>湯<rt>ゆ</rt></ruby>を<ruby>沸<rt>わ</rt></ruby>かします。","ex_vi":"Tôi đun sôi nước để uống trà."},
          {"jp":"まぜます","kanji":"混ぜます","pos":"v","vi":"Trộn, khuấy","icon":"🥣","img":"l42_g0_w2","ex_jp":"<ruby>卵<rt>たまご</rt></ruby>と<ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>をよく<ruby>混<rt>ま</rt></ruby>ぜてください。","ex_vi":"Hãy trộn đều trứng và sữa tươi."},
          {"jp":"けいさんします","kanji":"計算します","pos":"v","vi":"Tính toán, làm tính","icon":"🧮","img":"l42_g0_w3","ex_jp":"<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>費用<rt>ひよう</rt></ruby>を<ruby>計算<rt>けいさん</rt></ruby>しました。","ex_vi":"Tôi đã tính toán chi phí cho chuyến du lịch."},
          {"jp":"ならびます","kanji":"並びます","pos":"v","vi":"Xếp hàng","icon":"🧍","img":"l42_g0_w4","ex_jp":"<ruby>人気<rt>にんき</rt></ruby>のラーメン<ruby>屋<rt>や</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>にたくさんの<ruby>人<rt>ひと</rt></ruby>が<ruby>並<rt>なら</rt></ruby>んでいます。","ex_vi":"Rất nhiều người đang xếp hàng trước quán mì ramen nổi tiếng."},
          {"jp":"じょうぶ[な]","kanji":"丈夫[な]","pos":"adj-na","vi":"Chắc, bền, khỏe mạnh","icon":"💪","img":"l42_g0_w5","ex_jp":"このかばんは<ruby>軽<rt>かる</rt></ruby>くてとても<ruby>丈夫<rt>じょうぶ</rt></ruby>です。","ex_vi":"Chiếc cặp này vừa nhẹ lại vừa rất bền chắc."}
        ]
      },
      {
        name: "Con người, Nhà ở & Thiên nhiên",
        icon: "🌿",
        desc: "Căn hộ cho thuê, luật sư, nhạc sĩ, trẻ em, thiên nhiên, giáo dục",
        words: [
          {"jp":"アパート","kanji":"","pos":"n","vi":"Căn hộ cho thuê, nhà tập thể","icon":"🏢","img":"l42_g1_w0","ex_jp":"<ruby>駅<rt>えき</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くの<ruby>静<rt>しず</rt></ruby>かなアパートに<ruby>住<rt>す</rt></ruby>んでいます。","ex_vi":"Tôi đang sống ở một căn hộ yên tĩnh gần nhà ga."},
          {"jp":"べんごし","kanji":"弁護士","pos":"n","vi":"Luật sư","icon":"⚖️","img":"l42_g1_w1","ex_jp":"<ruby>弁護士<rt>べんごし</rt></ruby>になるために、<ruby>毎日<rt>まいにち</rt></ruby><ruby>法律<rt>ほうりつ</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>しています。","ex_vi":"Tôi đang học luật mỗi ngày để trở thành luật sư."},
          {"jp":"おんがくか","kanji":"音楽家","pos":"n","vi":"Nhạc sĩ","icon":"🎼","img":"l42_g1_w2","ex_jp":"<ruby>将来<rt>しょうらい</rt></ruby>は<ruby>世界<rt>せかい</rt></ruby>で<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>音楽家<rt>おんがくか</rt></ruby>になりたいです。","ex_vi":"Trong tương lai tôi muốn trở thành một nhạc sĩ nổi tiếng thế giới."},
          {"jp":"こどもたち","kanji":"子どもたち","pos":"n","vi":"Trẻ em, bọn trẻ","icon":"👧","img":"l42_g1_w3","ex_jp":"<ruby>公園<rt>こうえん</rt></ruby>で<ruby>子<rt>こ</rt></ruby>どもたちが<ruby>元気<rt>げんき</rt></ruby>に<ruby>遊<rt>あそ</rt></ruby>んでいます。","ex_vi":"Lũ trẻ đang vui chơi đầy năng lượng trong công viên."},
          {"jp":"しぜん","kanji":"自然","pos":"n","vi":"Tự nhiên, thiên nhiên","icon":"🌲","img":"l42_g1_w4","ex_jp":"<ruby>山<rt>やま</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>くは<ruby>自然<rt>しぜん</rt></ruby>が<ruby>豊<rt>ゆた</rt></ruby>かで<ruby>空気<rt>くうき</rt></ruby>がきれいです。","ex_vi":"Gần núi thiên nhiên trù phú và không khí rất trong lành."},
          {"jp":"きょういく","kanji":"教育","pos":"n","vi":"Giáo dục, việc học hành","icon":"🎓","img":"l42_g1_w5","ex_jp":"<ruby>子<rt>こ</rt></ruby>どもの<ruby>教育<rt>きょういく</rt></ruby>のために<ruby>貯金<rt>ちょきん</rt></ruby>しています。","ex_vi":"Tôi đang tiết kiệm tiền cho việc giáo dục của con cái."}
        ]
      },
      {
        name: "Xã hội, Pháp luật & Hòa bình",
        icon: "🕊️",
        desc: "Văn hóa, xã hội, chính trị, pháp luật, chiến tranh, hòa bình",
        words: [
          {"jp":"ぶんか","kanji":"文化","pos":"n","vi":"Văn hóa","icon":"🎎","img":"l42_g2_w0","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>の<ruby>文化<rt>ぶんか</rt></ruby>を<ruby>研究<rt>けんきゅう</rt></ruby>するために<ruby>留学<rt>りゅうがく</rt></ruby>しました。","ex_vi":"Tôi đã đi du học để nghiên cứu về văn hóa Nhật Bản."},
          {"jp":"しゃかい","kanji":"社会","pos":"n","vi":"Xã hội","icon":"🏙️","img":"l42_g2_w1","ex_jp":"<ruby>大学<rt>だいがく</rt></ruby>で<ruby>日本<rt>にほん</rt></ruby>の<ruby>社会<rt>しゃかい</rt></ruby>について<ruby>勉強<rt>べんきょう</rt></ruby>しています。","ex_vi":"Tôi đang học về xã hội Nhật Bản ở trường đại học."},
          {"jp":"せいじ","kanji":"政治","pos":"n","vi":"Chính trị","icon":"🏛️","img":"l42_g2_w2","ex_jp":"<ruby>毎日<rt>まいにち</rt></ruby><ruby>新聞<rt>しんぶん</rt></ruby>で<ruby>政治<rt>せいじ</rt></ruby>のニュースを<ruby>読<rt>よ</rt></ruby>みます。","ex_vi":"Mỗi ngày tôi đều đọc tin tức chính trị trên báo."},
          {"jp":"ほうりつ","kanji":"法律","pos":"n","vi":"Pháp luật","icon":"📜","img":"l42_g2_w3","ex_jp":"<ruby>国<rt>くに</rt></ruby>によって<ruby>法律<rt>ほうりつ</rt></ruby>が<ruby>違<rt>ちが</rt></ruby>います。","ex_vi":"Pháp luật khác nhau tùy theo từng quốc gia."},
          {"jp":"せんそう","kanji":"戦争","pos":"n","vi":"Chiến tranh","icon":"⚔️","img":"l42_g2_w4","ex_jp":"<ruby>歴史<rt>れきし</rt></ruby>の<ruby>授業<rt>じゅぎょう</rt></ruby>で<ruby>戦争<rt>せんそう</rt></ruby>の<ruby>原因<rt>げんいん</rt></ruby>を<ruby>学<rt>まな</rt></ruby>びました。","ex_vi":"Trong giờ lịch sử, tôi đã học về nguyên nhân của chiến tranh."},
          {"jp":"へいわ","kanji":"平和","pos":"n","vi":"Hòa bình","icon":"🕊️","img":"l42_g2_w5","ex_jp":"<ruby>世界中<rt>せかいじゅう</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が<ruby>平和<rt>へいわ</rt></ruby>な<ruby>生活<rt>せいかつ</rt></ruby>を<ruby>望<rt>のぞ</rt></ruby>んでいます。","ex_vi":"Người dân trên khắp thế giới đều mong muốn một cuộc sống hòa bình."}
        ]
      },
      {
        name: "Mục đích, Học thuật & Quốc tế",
        icon: "🎯",
        desc: "Mục đích, luận văn, niềm vui, Liên Hợp Quốc",
        words: [
          {"jp":"もくてき","kanji":"目的","pos":"n","vi":"Mục đích","icon":"🎯","img":"l42_g3_w0","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>き</rt></ruby>た<ruby>目的<rt>もくてき</rt></ruby>は<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>することです。","ex_vi":"Mục đích tôi đến Nhật Bản là để học tiếng Nhật."},
          {"jp":"ろんぶん","kanji":"論文","pos":"n","vi":"Luận văn, bài báo học thuật","icon":"📄","img":"l42_g3_w1","ex_jp":"<ruby>卒業<rt>そつぎょう</rt></ruby><ruby>論文<rt>ろんぶん</rt></ruby>を<ruby>書<rt>か</rt></ruby>くために<ruby>図書館<rt>としょかん</rt></ruby>で<ruby>資料<rt>しりょう</rt></ruby>を<ruby>集<rt>あつ</rt></ruby>めています。","ex_vi":"Tôi đang thu thập tài liệu ở thư viện để viết luận văn tốt nghiệp."},
          {"jp":"たのしみ","kanji":"楽しみ","pos":"n","vi":"Niềm vui, điều mong chờ","icon":"🎉","img":"l42_g3_w2","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>友達<rt>ともだち</rt></ruby>と<ruby>会<rt>あ</rt></ruby>うのが<ruby>一番<rt>いちばん</rt></ruby>の<ruby>楽<rt>たの</rt></ruby>しみです。","ex_vi":"Gặp gỡ bạn bè vào cuối tuần là niềm vui lớn nhất của tôi."},
          {"jp":"こくれん","kanji":"国連","pos":"n","vi":"Liên Hợp Quốc","icon":"🌐","img":"l42_g3_w3","ex_jp":"<ruby>将来<rt>しょうらい</rt></ruby>、<ruby>国連<rt>こくれん</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>くのがわたしの<ruby>夢<rt>ゆめ</rt></ruby>です。","ex_vi":"Làm việc tại Liên Hợp Quốc trong tương lai là ước mơ của tôi."}
        ]
      },
      {
        name: "Đồ dùng Nhà bếp",
        icon: "🫖",
        desc: "Máy xay sinh tố, ấm đun nước, cái nắp, mở nắp chai, mở đồ hộp, đồ hộp",
        words: [
          {"jp":"ミキサー","kanji":"","pos":"n","vi":"Máy xay sinh tố","icon":"🥤","img":"l42_g4_w0","ex_jp":"このミキサーはジュースを<ruby>作<rt>つく</rt></ruby>るのに<ruby>使<rt>つか</rt></ruby>います。","ex_vi":"Chiếc máy xay sinh tố này dùng để làm nước ép."},
          {"jp":"やかん","kanji":"","pos":"n","vi":"Cái ấm đun nước","icon":"🫖","img":"l42_g4_w1","ex_jp":"やかんはお<ruby>湯<rt>ゆ</rt></ruby>を<ruby>沸<rt>わ</rt></ruby>かすのに<ruby>使<rt>つか</rt></ruby>います。","ex_vi":"Cái ấm nước dùng để đun sôi nước."},
          {"jp":"ふた","kanji":"","pos":"n","vi":"Cái nắp, cái vung","icon":"🍲","img":"l42_g4_w2","ex_jp":"お<ruby>湯<rt>ゆ</rt></ruby>を<ruby>入<rt>い</rt></ruby>れたら、ふたをして<ruby>3分<rt>さんぷん</rt></ruby><ruby>待<rt>ま</rt></ruby>ってください。","ex_vi":"Sau khi rót nước sôi vào, hãy đậy nắp lại và đợi 3 phút."},
          {"jp":"せんぬき","kanji":"栓抜き","pos":"n","vi":"Cái mở nắp chai","icon":"🍾","img":"l42_g4_w3","ex_jp":"<ruby>栓抜<rt>せんぬ</rt></ruby>きはビールの<ruby>栓<rt>せん</rt></ruby>を<ruby>抜<rt>ぬ</rt></ruby>くのに<ruby>使<rt>つか</rt></ruby>います。","ex_vi":"Cái mở nắp chai dùng để bật nắp chai bia."},
          {"jp":"かんきり","kanji":"缶切り","pos":"n","vi":"Cái mở đồ hộp","icon":"🥫","img":"l42_g4_w4","ex_jp":"<ruby>缶切<rt>かんき</rt></ruby>りは<ruby>缶詰<rt>かんづめ</rt></ruby>を<ruby>開<rt>あ</rt></ruby>けるのに<ruby>使<rt>つか</rt></ruby>います。","ex_vi":"Cái mở đồ hộp dùng để mở đồ hộp."},
          {"jp":"かんづめ","kanji":"缶詰","pos":"n","vi":"Đồ hộp","icon":"🥫","img":"l42_g4_w5","ex_jp":"<ruby>地震<rt>じしん</rt></ruby>のときのために、<ruby>水<rt>みず</rt></ruby>や<ruby>缶詰<rt>かんづめ</rt></ruby>を<ruby>用意<rt>ようい</rt></ruby>しています。","ex_vi":"Tôi chuẩn bị sẵn nước và đồ hộp phòng khi có động đất."}
        ]
      },
      {
        name: "Vật dụng Truyền thống & Đời sống",
        icon: "🧧",
        desc: "Phong bì tiền mừng, vải gói đồ Furoshiki, bàn tính, nhiệt kế, nguyên liệu",
        words: [
          {"jp":"のしぶくろ","kanji":"のし袋","pos":"n","vi":"Phong bì tiền mừng (bao lì xì Nhật)","icon":"🧧","img":"l42_g5_w0","ex_jp":"のし<ruby>袋<rt>ぶくろ</rt></ruby>はお<ruby>祝<rt>いわ</rt></ruby>いのお<ruby>金<rt>かね</rt></ruby>を<ruby>包<rt>つつ</rt></ruby>むのに<ruby>使<rt>つか</rt></ruby>います。","ex_vi":"Phong bì noshibukuro dùng để gói tiền mừng."},
          {"jp":"ふろしき","kanji":"","pos":"n","vi":"Tấm vải để gói đồ (Furoshiki)","icon":"🧣","img":"l42_g5_w1","ex_jp":"ふろしきは<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>包<rt>つつ</rt></ruby>んで<ruby>運<rt>はこ</rt></ruby>ぶのにとても<ruby>便利<rt>べんり</rt></ruby>です。","ex_vi":"Tấm vải furoshiki rất tiện để gói và mang đồ đạc."},
          {"jp":"そろばん","kanji":"","pos":"n","vi":"Bàn tính gẩy (Soroban)","icon":"🧮","img":"l42_g5_w2","ex_jp":"<ruby>昔<rt>むかし</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>では<ruby>計算<rt>けいさん</rt></ruby>するのにそろばんを<ruby>使<rt>つか</rt></ruby>いました。","ex_vi":"Ngày xưa ở Nhật người ta dùng bàn tính gẩy để tính toán."},
          {"jp":"たいおんけい","kanji":"体温計","pos":"n","vi":"Nhiệt kế đo thân nhiệt","icon":"🌡️","img":"l42_g5_w3","ex_jp":"<ruby>体温計<rt>たいおんけい</rt></ruby>は<ruby>熱<rt>ねつ</rt></ruby>を<ruby>測<rt>はか</rt></ruby>るのに<ruby>使<rt>つか</rt></ruby>います。","ex_vi":"Nhiệt kế dùng để đo thân nhiệt."},
          {"jp":"ざいりょう","kanji":"材料","pos":"n","vi":"Nguyên liệu, vật liệu","icon":"🥕","img":"l42_g5_w4","ex_jp":"カレーを<ruby>作<rt>つく</rt></ruby>るために、スーパーで<ruby>材料<rt>ざいりょう</rt></ruby>を<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Tôi đã mua nguyên liệu ở siêu thị để nấu cà ri."}
        ]
      },
      {
        name: "Phó từ, Nghi vấn & Hội thoại",
        icon: "💬",
        desc: "Một ~ nọ, hết sức chăm chỉ, tại sao, bao nhiêu, có (thưởng), một nửa",
        words: [
          {"jp":"ある～","kanji":"","pos":"adj","vi":"Một ~ nào đó, một ~ nọ","icon":"✨","img":"l42_g6_w0","ex_jp":"ある<ruby>日<rt>ひ</rt></ruby>、すばらしいアイデアを<ruby>思<rt>おも</rt></ruby>いつきました。","ex_vi":"Một ngày nọ, tôi đã nảy ra một ý tưởng tuyệt vời."},
          {"jp":"いっしょうけんめい","kanji":"一生懸命","pos":"adv","vi":"Hết sức, chăm chỉ, hết mình","icon":"🔥","img":"l42_g6_w1","ex_jp":"<ruby>試験<rt>しけん</rt></ruby>に<ruby>合格<rt>ごうかく</rt></ruby>するために、<ruby>一生懸命<rt>いっしょうけんめい</rt></ruby><ruby>勉強<rt>べんきょう</rt></ruby>します。","ex_vi":"Tôi học hành hết sức chăm chỉ để đỗ kỳ thi."},
          {"jp":"なぜ","kanji":"","pos":"adv","vi":"Tại sao","icon":"❓","img":"l42_g6_w2","ex_jp":"なぜ<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>しているんですか。","ex_vi":"Tại sao bạn lại đang học tiếng Nhật vậy?"},
          {"jp":"どのくらい","kanji":"","pos":"adv","vi":"Bao nhiêu, khoảng bao lâu","icon":"📏","img":"l42_g6_w3","ex_jp":"<ruby>家<rt>いえ</rt></ruby>を<ruby>建<rt>た</rt></ruby>てるのに、お<ruby>金<rt>かね</rt></ruby>がどのくらいかかりますか。","ex_vi":"Để xây một ngôi nhà thì tốn khoảng bao nhiêu tiền?"},
          {"jp":"でます","kanji":"出ます","pos":"v","vi":"Có (tiền thưởng: ボーナスが出ます)","icon":"💴","img":"l42_g6_w4","ex_jp":"<ruby>来月<rt>らいげつ</rt></ruby>ボーナスが<ruby>出<rt>で</rt></ruby>たら、<ruby>家族<rt>かぞく</rt></ruby>と<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>きたいです。","ex_vi":"Tháng sau khi có tiền thưởng, tôi muốn đi du lịch cùng gia đình."},
          {"jp":"はんぶん","kanji":"半分","pos":"n","vi":"Một nửa","icon":"🌓","img":"l42_g6_w5","ex_jp":"ボーナスが<ruby>出<rt>で</rt></ruby>たら、<ruby>半分<rt>はんぶん</rt></ruby>は<ruby>貯金<rt>ちょきん</rt></ruby>するつもりです。","ex_vi":"Khi có tiền thưởng, tôi dự định sẽ tiết kiệm một nửa."}
        ]
      },
      {
        name: "Tài chính & Phát minh Mì ly (1)",
        icon: "🍜",
        desc: "Khoản vay trả góp, mì ly, đầu tiên trên thế giới, bát tô, mì sợi, nhân rộng",
        words: [
          {"jp":"ローン","kanji":"","pos":"n","vi":"Khoản vay trả góp, tiền vay góp","icon":"🏦","img":"l42_g7_w0","ex_jp":"<ruby>家<rt>いえ</rt></ruby>を<ruby>買<rt>か</rt></ruby>うために<ruby>銀行<rt>ぎんこう</rt></ruby>でローンを<ruby>組<rt>く</rt></ruby>みました。","ex_vi":"Tôi đã vay trả góp ngân hàng để mua nhà."},
          {"jp":"カップめん","kanji":"カップ麺","pos":"n","vi":"Mì ly, mì ăn liền đựng trong cốc","icon":"🍜","img":"l42_g7_w1","ex_jp":"<ruby>忙<rt>いそが</rt></ruby>しいときは、カップめんがとても<ruby>便利<rt>べんり</rt></ruby>です。","ex_vi":"Những lúc bận rộn thì mì ly vô cùng tiện lợi."},
          {"jp":"せかいはつ","kanji":"世界初","pos":"n","vi":"Đầu tiên trên thế giới","icon":"🏆","img":"l42_g7_w2","ex_jp":"<ruby>1958年<rt>ねん</rt></ruby>に<ruby>世界初<rt>せかいはつ</rt></ruby>のインスタントラーメンが<ruby>作<rt>つく</rt></ruby>られました。","ex_vi":"Năm 1958, loại mì ăn liền đầu tiên trên thế giới đã được tạo ra."},
          {"jp":"どんぶり","kanji":"","pos":"n","vi":"Cái bát tô","icon":"🥣","img":"l42_g7_w3","ex_jp":"<ruby>熱<rt>あつ</rt></ruby>いラーメンを<ruby>大<rt>おお</rt></ruby>きなどんぶりに<ruby>入<rt>い</rt></ruby>れました。","ex_vi":"Tôi đã cho mì ramen nóng vào một chiếc bát tô lớn."},
          {"jp":"めん","kanji":"","pos":"n","vi":"Mì sợi","icon":"🍝","img":"l42_g7_w4","ex_jp":"このラーメン<ruby>屋<rt>や</rt></ruby>のめんはとてもおいしいです。","ex_vi":"Sợi mì của quán ramen này rất ngon."},
          {"jp":"ひろめます","kanji":"広めます","pos":"v","vi":"Nhân rộng, phổ biến, mở rộng","icon":"📣","img":"l42_g7_w5","ex_jp":"おいしい<ruby>日本料理<rt>にほんりょうり</rt></ruby>を<ruby>世界中<rt>せかいじゅう</rt></ruby>に<ruby>広<rt>ひろ</rt></ruby>めたいです。","ex_vi":"Tôi muốn phổ biến ẩm thực Nhật Bản thơm ngon ra khắp thế giới."}
        ]
      },
      {
        name: "Phát minh Mì ly (2)",
        icon: "🫖",
        desc: "Bởi/do ~, điều tra thị trường, bẻ ra/chia nhỏ, đổ vào/rót vào",
        words: [
          {"jp":"～によって","kanji":"","pos":"expr","vi":"Bởi ~, nhờ ~, do ~","icon":"🔗","img":"l42_g8_w0","ex_jp":"カップめんは<ruby>安藤<rt>あんどう</rt></ruby><ruby>百福<rt>ももふく</rt></ruby>によって<ruby>発明<rt>はつめい</rt></ruby>されました。","ex_vi":"Mì ly đã được phát minh bởi ông Ando Momofuku."},
          {"jp":"しじょうちょうさ","kanji":"市場調査","pos":"n","vi":"Điều tra thị trường","icon":"📊","img":"l42_g8_w1","ex_jp":"<ruby>新<rt>あたら</rt></ruby>しい<ruby>商品<rt>しょうひん</rt></ruby>を<ruby>売<rt>う</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に<ruby>市場調査<rt>しじょうちょうさ</rt></ruby>をしました。","ex_vi":"Trước khi bán sản phẩm mới, chúng tôi đã tiến hành điều tra thị trường."},
          {"jp":"わります","kanji":"割ります","pos":"v","vi":"Bẻ ra, chia nhỏ, làm vỡ","icon":"💥","img":"l42_g8_w2","ex_jp":"めんを<ruby>半分<rt>はんぶん</rt></ruby>に<ruby>割<rt>わ</rt></ruby>ってコップに<ruby>入<rt>い</rt></ruby>れました。","ex_vi":"Người ta bẻ đôi vắt mì rồi cho vào cốc."},
          {"jp":"そそぎます","kanji":"注ぎます","pos":"v","vi":"Đổ vào, rót vào","icon":"💧","img":"l42_g8_w3","ex_jp":"カップにお<ruby>湯<rt>ゆ</rt></ruby>を<ruby>注<rt>そそ</rt></ruby>いで、<ruby>3分<rt>さんぷん</rt></ruby><ruby>待<rt>ま</rt></ruby>ちます。","ex_vi":"Rót nước sôi vào ly rồi chờ 3 phút."}
        ]
      }
    ],
    expressions: [
      {"jp":"Vる / Nの + ために","vi":"Để ~ / Vì mục đích ~","note":"Diễn tả mục đích hướng tới (ý chí). VD: 自分の店を持つために貯金しています (Tiết kiệm tiền để mở cửa hàng riêng)."},
      {"jp":"Vる / N + のに 使います / 便利です / かかります","vi":"Dùng để ~ / Tiện cho việc ~ / Tốn ~ để ~","note":"Nói về công dụng, sự tiện lợi hoặc thời gian/chi phí cần thiết. VD: ふろしきは荷物を包むのに便利です."},
      {"jp":"エリーゼのために（ベートーベン）","vi":"Bản nhạc \"Für Elise\" (Beethoven, 1770–1827)","note":"Tác phẩm âm nhạc kinh điển xuất hiện trong ví dụ ngữ pháp Bài 42."},
      {"jp":"安藤百福（あんどうももふく）＆ チキンラーメン","vi":"Ando Momofuku (1910–2007) & Mì ăn liền Chicken Ramen","note":"Bài Đọc hiểu Bài 42 kể câu chuyện nhà phát minh người Nhật sáng tạo ra mì ăn liền và mì ly (カップめん) đầu tiên trên thế giới."},
      {"jp":"こどもニュース","vi":"Bản tin thiếu nhi (chương trình giả định)","note":"Xuất hiện trong phần luyện tập Bài 42 (các câu hỏi giải thích đơn giản cho trẻ em)."}
    ],
    quiz: [
      {"q":"Động từ 「沸かします（わかします）」 có nghĩa là gì?","opts":["Bọc, gói","Đun sôi","Trộn, khuấy","Xếp hàng"],"ans":1},
      {"q":"Vật dụng nào dùng để 「お祝いのお金を包む」(gói tiền mừng) ở Nhật?","opts":["ふろしき","そろばん","のし袋（のしぶくろ）","体温計（たいおんけい）"],"ans":2},
      {"q":"Dụng cụ 「栓抜き（せんぬき）」 và 「缶切り（かんきり）」 lần lượt là gì?","opts":["Cái mở nắp chai và cái mở đồ hộp","Cái ấm nước và cái nắp vung","Máy xay sinh tố và bát tô","Bàn tính và nhiệt kế"],"ans":0},
      {"q":"Trong câu 「熱を測るのに使います」(Dùng để đo sốt), ta đang nói về vật dụng nào?","opts":["ミキサー","やかん","体温計（たいおんけい）","缶詰（かんづめ）"],"ans":2},
      {"q":"Từ 「一生懸命（いっしょうけんめい）」 có nghĩa là gì?","opts":["Một nửa","Đầu tiên trên thế giới","Hết sức, chăm chỉ","Điều tra thị trường"],"ans":2},
      {"q":"Trong bài Đọc hiểu về mì ly (カップめん), động từ 「注ぎます（そそぎます）」 nghĩa là gì?","opts":["Bẻ ra, chia nhỏ","Đổ vào, rót vào (nước sôi)","Nhân rộng, phổ biến","Tính toán"],"ans":1}
    ]
  },
  {
    num: 43,
    title_jp: "第43課・ことば",
    title_vi: "Bài 43: Phỏng đoán Trực quan (～そうです), Biến đổi & Cảm nhận",
    theme: {"accent":"#D97706","accent2":"#F59E0B","bg":"#FFFBEB","soft":"#FEF3C7"},
    groups: [
      {
        name: "Tăng – Giảm (Số lượng & Giá cả)",
        icon: "📈",
        desc: "Tăng lên (số lượng/xuất khẩu), giảm xuống (số lượng), tăng (giá cả), giảm (giá cả)",
        words: [
          {"jp":"ふえます","kanji":"増えます","pos":"v","vi":"Tăng, tăng lên [xuất khẩu ~ / số lượng ~]","icon":"📈","img":"l43_g0_w0","ex_jp":"<ruby>今年<rt>ことし</rt></ruby>は<ruby>車<rt>くるま</rt></ruby>の<ruby>輸出<rt>ゆしゅつ</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えそうです。","ex_vi":"Năm nay lượng xuất khẩu ô tô có vẻ sẽ tăng lên."},
          {"jp":"へります","kanji":"減ります","pos":"v","vi":"Giảm, giảm xuống [xuất khẩu ~ / số lượng ~]","icon":"📉","img":"l43_g0_w1","ex_jp":"<ruby>来年<rt>らいねん</rt></ruby>は<ruby>輸出<rt>ゆしゅつ</rt></ruby>が<ruby>減<rt>へ</rt></ruby>りそうです。","ex_vi":"Năm sau lượng xuất khẩu có vẻ sẽ giảm xuống."},
          {"jp":"あがります","kanji":"上がります","pos":"v","vi":"Tăng, tăng lên [giá cả ~]","icon":"⬆️","img":"l43_g0_w2","ex_jp":"<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>野菜<rt>やさい</rt></ruby>の<ruby>値段<rt>ねだん</rt></ruby>が<ruby>上<rt>あ</rt></ruby>がりそうです。","ex_vi":"Từ tháng sau giá rau củ có vẻ sẽ tăng lên."},
          {"jp":"さがります","kanji":"下がります","pos":"v","vi":"Giảm, giảm xuống [giá cả ~]","icon":"⬇️","img":"l43_g0_w3","ex_jp":"パソコンの<ruby>値段<rt>ねだん</rt></ruby>が<ruby>少<rt>すこ</rt></ruby>し<ruby>下<rt>さ</rt></ruby>がりそうです。","ex_vi":"Giá máy tính cá nhân có vẻ sẽ giảm xuống một chút."}
        ]
      },
      {
        name: "Động từ Sự cố & Trạng thái",
        icon: "⚠️",
        desc: "Đứt (dây), tuột/bung (cúc áo), rơi (hành lý), mất/hết (xăng)",
        words: [
          {"jp":"きれます","kanji":"切れます","pos":"v","vi":"Đứt [sợi dây bị ~]","icon":"🪢","img":"l43_g1_w0","ex_jp":"<ruby>荷物<rt>にもつ</rt></ruby>のひもが<ruby>今<rt>いま</rt></ruby>にも<ruby>切<rt>き</rt></ruby>れそうです。","ex_vi":"Sợi dây buộc hành lý trông sắp đứt đến nơi rồi."},
          {"jp":"とれます","kanji":"","pos":"v","vi":"Tuột, bung [cái cúc bị ~]","icon":"🔘","img":"l43_g1_w1","ex_jp":"コートのボタンがとれそうですよ。","ex_vi":"Cúc áo khoác của bạn sắp bị bung ra rồi kìa."},
          {"jp":"おちます","kanji":"落ちます","pos":"v","vi":"Rơi [hành lý bị ~]","icon":"📦","img":"l43_g1_w2","ex_jp":"<ruby>自転車<rt>じてんしゃ</rt></ruby>から<ruby>荷物<rt>にもつ</rt></ruby>が<ruby>落<rt>お</rt></ruby>ちそうです。","ex_vi":"Hành lý sắp rơi khỏi xe đạp rồi."},
          {"jp":"なくなります","kanji":"","pos":"v","vi":"Mất, hết [xăng bị ~]","icon":"⛽","img":"l43_g1_w3","ex_jp":"そろそろガソリンがなくなりそうです。","ex_vi":"Xăng có vẻ sắp hết đến nơi rồi."}
        ]
      },
      {
        name: "Tính từ Miêu tả & Đánh giá",
        icon: "✨",
        desc: "Lạ/kỳ quặc, hạnh phúc, thoải mái/nhàn hạ, ngon, dở, buồn tẻ/chán",
        words: [
          {"jp":"へん[な]","kanji":"変[な]","pos":"adj-na","vi":"Lạ, kỳ quặc, kỳ lạ","icon":"🤔","img":"l43_g2_w0","ex_jp":"あの<ruby>部屋<rt>へや</rt></ruby>から<ruby>変<rt>へん</rt></ruby>な<ruby>音<rt>おと</rt></ruby>が<ruby>聞<rt>き</rt></ruby>こえます。","ex_vi":"Có tiếng động kỳ lạ phát ra từ căn phòng kia."},
          {"jp":"しあわせ[な]","kanji":"幸せ[な]","pos":"adj-na","vi":"Hạnh phúc","icon":"💖","img":"l43_g2_w1","ex_jp":"<ruby>写真<rt>しゃしん</rt></ruby>の<ruby>家族<rt>かぞく</rt></ruby>はとても<ruby>幸<rt>しあわ</rt></ruby>せそうですね。","ex_vi":"Gia đình trong bức ảnh trông thật hạnh phúc quá nhỉ."},
          {"jp":"らく[な]","kanji":"楽[な]","pos":"adj-na","vi":"Thoải mái, nhàn hạ, dễ dàng","icon":"😌","img":"l43_g2_w2","ex_jp":"この<ruby>靴<rt>くつ</rt></ruby>は<ruby>軽<rt>かる</rt></ruby>くて<ruby>歩<rt>ある</rt></ruby>きやすくて<ruby>楽<rt>らく</rt></ruby>そうです。","ex_vi":"Đôi giày này vừa nhẹ vừa dễ đi, trông thật thoải mái."},
          {"jp":"うまい","kanji":"","pos":"adj-i","vi":"Ngon (thường dùng thân mật)","icon":"🍜","img":"l43_g2_w3","ex_jp":"このラーメンはとてもうまそうですね。","ex_vi":"Bát mì ramen này trông ngon quá đi mất."},
          {"jp":"まずい","kanji":"","pos":"adj-i","vi":"Dở, không ngon","icon":"😖","img":"l43_g2_w4","ex_jp":"この<ruby>薬<rt>くすり</rt></ruby>は<ruby>苦<rt>にが</rt></ruby>くてまずそうです。","ex_vi":"Loại thuốc này trông có vẻ đắng và khó uống."},
          {"jp":"つまらない","kanji":"","pos":"adj-i","vi":"Buồn tẻ, không hấp dẫn, không thú vị","icon":"🥱","img":"l43_g2_w5","ex_jp":"その<ruby>映画<rt>えいが</rt></ruby>は<ruby>少<rt>すこ</rt></ruby>しつまらなそうです。","ex_vi":"Bộ phim đó trông có vẻ hơi nhàm chán."}
        ]
      },
      {
        name: "Tính từ, Danh từ & Cảm thán",
        icon: "🔥",
        desc: "Hiền lành, xăng, lửa, tờ rơi/quảng cáo, sắp đến nơi, ôi! (cảm thán)",
        words: [
          {"jp":"やさしい","kanji":"優しい","pos":"adj-i","vi":"Hiền lành, dịu dàng, tử tế","icon":"💛","img":"l43_g3_w0","ex_jp":"<ruby>佐藤<rt>さとう</rt></ruby>さんはとても<ruby>優<rt>やさ</rt></ruby>しそうな<ruby>人<rt>ひと</rt></ruby>ですね。","ex_vi":"Chị Sato trông là một người rất hiền lành và tốt bụng nhỉ."},
          {"jp":"ガソリン","kanji":"","pos":"n","vi":"Xăng","icon":"⛽","img":"l43_g3_w1","ex_jp":"ドライブに<ruby>行<rt>い</rt></ruby>く<ruby>前<rt>まえ</rt></ruby>に、ガソリンを<ruby>入<rt>い</rt></ruby>れてきます。","ex_vi":"Trước khi đi lái xe dạo chơi, tôi đi đổ xăng rồi quay lại ngay."},
          {"jp":"ひ","kanji":"火","pos":"n","vi":"Lửa","icon":"🔥","img":"l43_g3_w2","ex_jp":"<ruby>風<rt>かぜ</rt></ruby>が<ruby>強<rt>つよ</rt></ruby>いので、<ruby>火<rt>ひ</rt></ruby>が<ruby>消<rt>き</rt></ruby>えそうです。","ex_vi":"Vì gió mạnh nên ngọn lửa sắp tắt đến nơi rồi."},
          {"jp":"パンフレット","kanji":"","pos":"n","vi":"Tờ rơi, tờ quảng cáo, sách giới thiệu mỏng","icon":"📄","img":"l43_g3_w3","ex_jp":"<ruby>受付<rt>うけつけ</rt></ruby>で<ruby>旅行<rt>りょこう</rt></ruby>のパンフレットをもらってきます。","ex_vi":"Tôi ra quầy lễ tân lấy tờ rơi du lịch rồi quay lại ngay."},
          {"jp":"いまにも","kanji":"今にも","pos":"adv","vi":"(Có vẻ, sắp) ~ đến nơi, bất cứ lúc nào","icon":"⛈️","img":"l43_g3_w4","ex_jp":"<ruby>空<rt>そら</rt></ruby>が<ruby>暗<rt>くら</rt></ruby>くなってきました。<ruby>今<rt>いま</rt></ruby>にも<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>りそうです。","ex_vi":"Bầu trời tối sầm lại rồi. Trời trông sắp mưa đến nơi rồi."},
          {"jp":"わあ","kanji":"","pos":"expr","vi":"Ôi! Chà! (cảm thán khi ngạc nhiên, thích thú)","icon":"🤩","img":"l43_g3_w5","ex_jp":"わあ、きれいですね。まるで<ruby>絵<rt>え</rt></ruby>のようです。","ex_vi":"Ôi, đẹp quá! Cứ như một bức tranh vậy."}
        ]
      },
      {
        name: "Đọc hiểu: Hoa hồng & Lái xe đi chơi",
        icon: "🌹",
        desc: "Hoa hồng, lái xe đi chơi, lý do, xin lỗi/tạ lỗi, quen biết",
        words: [
          {"jp":"ばら","kanji":"","pos":"n","vi":"Hoa hồng","icon":"🌹","img":"l43_g4_w0","ex_jp":"<ruby>妻<rt>つま</rt></ruby>の<ruby>誕生日<rt>たんじょうび</rt></ruby>に<ruby>赤<rt>あか</rt></ruby>いばらを<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Tôi đã mua hoa hồng đỏ nhân dịp sinh nhật vợ."},
          {"jp":"ドライブ","kanji":"","pos":"n","vi":"Lái xe (đi chơi, dạo mát)","icon":"🚗","img":"l43_g4_w1","ex_jp":"<ruby>日曜日<rt>にちようび</rt></ruby>に<ruby>海<rt>うみ</rt></ruby>へドライブに<ruby>行<rt>い</rt></ruby>きました。","ex_vi":"Chủ nhật tôi đã lái xe đi dạo chơi ra biển."},
          {"jp":"りゆう","kanji":"理由","pos":"n","vi":"Lý do","icon":"💡","img":"l43_g4_w2","ex_jp":"<ruby>遅<rt>おく</rt></ruby>れた<ruby>理由<rt>りゆう</rt></ruby>を<ruby>先生<rt>せんせい</rt></ruby>に<ruby>説明<rt>せつめい</rt></ruby>しました。","ex_vi":"Tôi đã giải thích với thầy giáo lý do bị muộn."},
          {"jp":"あやまります","kanji":"謝ります","pos":"v","vi":"Xin lỗi, tạ lỗi","icon":"🙇","img":"l43_g4_w3","ex_jp":"<ruby>約束<rt>やくそく</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れてしまったので、<ruby>友達<rt>ともだち</rt></ruby>に<ruby>謝<rt>あやま</rt></ruby>りました。","ex_vi":"Vì lỡ quên mất cuộc hẹn nên tôi đã xin lỗi bạn."},
          {"jp":"しりあいます","kanji":"知り合います","pos":"v","vi":"Quen biết, làm quen","icon":"🤝","img":"l43_g4_w4","ex_jp":"<ruby>大学<rt>だいがく</rt></ruby>のパーティーで<ruby>今<rt>いま</rt></ruby>の<ruby>妻<rt>つま</rt></ruby>と<ruby>知<rt>し</rt></ruby>り<ruby>合<rt>あ</rt></ruby>いました。","ex_vi":"Tôi đã quen biết vợ mình hiện tại ở buổi tiệc của trường đại học."}
        ]
      }
    ],
    expressions: [
      {"jp":"Vます (bỏ ます) + そうです","vi":"Có vẻ sắp ~ (dự đoán sự việc sắp xảy ra qua dấu hiệu trực quan)","note":"Thường đi kèm 今にも (sắp đến nơi). VD: 今にも雨が降りそうです (Trời sắp mưa đến nơi rồi); ボタンがとれそうです (Cúc áo sắp bung rồi)."},
      {"jp":"Aい (bỏ い) / Aな (bỏ な) + そうです","vi":"Trông có vẻ ~ (nhận xét qua vẻ bề ngoài)","note":"Ngoại lệ: いい → よさそうです; ない → なさそうです. VD: おいしそうです (Trông có vẻ ngon); 幸せそうです (Trông có vẻ hạnh phúc)."},
      {"jp":"Vて + きます","vi":"Đi làm ~ rồi quay lại ngay","note":"Diễn tả việc đi tới một nơi làm gì đó rồi quay về chỗ cũ. VD: ちょっとパンフレットをもらってきます (Tôi đi lấy tờ rơi một chút rồi quay lại)."},
      {"jp":"毎日楽しそうです（まいにち たのしそうです）","vi":"Ngày nào cũng có vẻ vui vẻ nhỉ","note":"Tiêu đề Hội thoại Bài 43 khi chị Hayashi và anh Schmidt xem ảnh gia đình và hỏi thăm cậu con trai Hans."},
      {"jp":"やさしい vs 易しい / うまい vs まずい","vi":"Phân biệt cặp từ đồng âm & trái nghĩa thường gặp ở N4","note":"優しい (hiền lành, tử tế) khác với 易しい (dễ dàng); うまい (ngon, thân mật) đối lập với まずい (dở)."}
    ],
    quiz: [
      {"q":"Để nói 「Sợi dây sắp đứt đến nơi rồi」, ta chọn động từ nào trong Bài 43?","opts":["とれます","切れます（きれます）","落ちます（おちます）","減ります（へります）"],"ans":1},
      {"q":"Khi muốn nói 「Cúc áo bị tuột / bung ra」, ta dùng động từ nào?","opts":["とれます","切れます","上がります","謝ります"],"ans":0},
      {"q":"Cặp động từ nào dùng cho 「Giá cả tăng lên / giảm xuống (値段が～)」?","opts":["増えます / 減ります","上がります / 下がります","落ちます / なくなります","謝ります / 知り合います"],"ans":1},
      {"q":"Tính từ 「楽[な]（らく[な]）」 có nghĩa là gì?","opts":["Lạ, kỳ quặc","Buồn tẻ, nhàm chán","Thoải mái, nhàn hạ, dễ dàng","Hiền lành, tử tế"],"ans":2},
      {"q":"Phó từ 「今にも（いまにも）」 thường đi kèm mẫu câu nào?","opts":["～てきます","Vます + そうです (sắp ~ đến nơi)","～ために","～のに使います"],"ans":1},
      {"q":"Trong phần Đọc hiểu Bài 43, 「謝ります（あやまります）」 và 「知り合います（しりあいます）」 có nghĩa lần lượt là gì?","opts":["Xin lỗi và Quen biết","Lái xe và Lý do","Tăng lên và Giảm xuống","Hoa hồng và Hạnh phúc"],"ans":0}
    ]
  },
  {
    num: 44,
    title_jp: "第44課・ことば",
    title_vi: "Bài 44: Quá mức (～すぎます), Dễ/Khó, Tiệm cắt tóc & Kiêng kỵ",
    theme: {"accent":"#0D9488","accent2":"#14B8A6","bg":"#F0FDFA","soft":"#CCFBF1"},
    groups: [
      {
        name: "Động từ Cảm xúc & Trạng thái",
        icon: "😊",
        desc: "Khóc, cười, ngủ, khô, ướt, trượt",
        words: [
          {"jp":"なきます","kanji":"泣きます","pos":"v","vi":"Khóc","icon":"😢","img":"l44_g0_w0","ex_jp":"<ruby>悲<rt>かな</rt></ruby>しい<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>て、<ruby>思<rt>おも</rt></ruby>わず<ruby>泣<rt>な</rt></ruby>いてしまいました。","ex_vi":"Xem bộ phim buồn nên tôi đã bất giác bật khóc."},
          {"jp":"わらいます","kanji":"笑います","pos":"v","vi":"Cười","icon":"😄","img":"l44_g0_w1","ex_jp":"とてもおもしろい<ruby>話<rt>はなし</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いて、みんなで<ruby>笑<rt>わら</rt></ruby>いました。","ex_vi":"Nghe câu chuyện rất thú vị nên mọi người đã cùng nhau cười."},
          {"jp":"ねむります","kanji":"眠ります","pos":"v","vi":"Ngủ, ngủ say","icon":"😴","img":"l44_g0_w2","ex_jp":"<ruby>疲<rt>つか</rt></ruby>れていたので、ゆうべはぐっすり<ruby>眠<rt>ねむ</rt></ruby>りました。","ex_vi":"Vì mệt nên tối qua tôi đã ngủ một giấc thật sâu."},
          {"jp":"かわきます","kanji":"乾きます","pos":"v","vi":"Khô [áo sơ mi ~]","icon":"☀️","img":"l44_g0_w3","ex_jp":"<ruby>今日<rt>きょう</rt></ruby>は<ruby>天気<rt>てんき</rt></ruby>がいいので、<ruby>洗濯物<rt>せんたくもの</rt></ruby>が<ruby>乾<rt>かわ</rt></ruby>きやすいです。","ex_vi":"Hôm nay thời tiết đẹp nên đồ giặt rất dễ khô."},
          {"jp":"ぬれます","kanji":"","pos":"v","vi":"Ướt [áo sơ mi ~]","icon":"🌧️","img":"l44_g0_w4","ex_jp":"<ruby>傘<rt>かさ</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れて、<ruby>雨<rt>あめ</rt></ruby>でシャツがぬれてしまいました。","ex_vi":"Vì quên ô nên áo sơ mi của tôi đã bị ướt mưa mất rồi."},
          {"jp":"すべります","kanji":"滑ります","pos":"v","vi":"Trượt, trơn trượt","icon":"⛸️","img":"l44_g0_w5","ex_jp":"<ruby>雨<rt>あめ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>はこの<ruby>道<rt>みち</rt></ruby>は<ruby>滑<rt>すべ</rt></ruby>りやすいので、<ruby>気<rt>き</rt></ruby>をつけてください。","ex_vi":"Ngày mưa con đường này rất dễ trơn trượt nên hãy cẩn thận."}
        ]
      },
      {
        name: "Sự cố, Điều chỉnh & Mức độ",
        icon: "🎛️",
        desc: "Xảy ra (tai nạn), điều chỉnh, an toàn, nguy hiểm, đậm/nồng, nhạt/loãng",
        words: [
          {"jp":"おきます","kanji":"起きます","pos":"v","vi":"Xảy ra [tai nạn ~]","icon":"🚨","img":"l44_g1_w0","ex_jp":"この<ruby>交差点<rt>こうさてん</rt></ruby>は<ruby>事故<rt>じこ</rt></ruby>が<ruby>起<rt>お</rt></ruby>きやすいですから、<ruby>注意<rt>ちゅうい</rt></ruby>しましょう。","ex_vi":"Ngã tư này rất dễ xảy ra tai nạn nên hãy chú ý nhé."},
          {"jp":"ちょうせつします","kanji":"調節します","pos":"v","vi":"Điều tiết, điều chỉnh","icon":"🎛️","img":"l44_g1_w1","ex_jp":"<ruby>暑<rt>あつ</rt></ruby>いので、エアコンの<ruby>温度<rt>おんど</rt></ruby>を<ruby>調節<rt>ちょうせつ</rt></ruby>してください。","ex_vi":"Vì nóng quá nên hãy điều chỉnh nhiệt độ điều hòa nhé."},
          {"jp":"あんぜん[な]","kanji":"安全[な]","pos":"adj-na","vi":"An toàn","icon":"🛡️","img":"l44_g1_w2","ex_jp":"この<ruby>町<rt>まち</rt></ruby>は<ruby>夜<rt>よる</rt></ruby>も<ruby>安全<rt>あんぜん</rt></ruby>で<ruby>住<rt>す</rt></ruby>みやすいです。","ex_vi":"Thị trấn này ban đêm cũng an toàn và rất dễ sống."},
          {"jp":"きけん[な]","kanji":"危険[な]","pos":"adj-na","vi":"Nguy hiểm","icon":"⚠️","img":"l44_g1_w3","ex_jp":"<ruby>台風<rt>たいふう</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>に<ruby>海<rt>うみ</rt></ruby>へ<ruby>近<rt>ちか</rt></ruby>づくのはとても<ruby>危険<rt>きけん</rt></ruby>です。","ex_vi":"Đến gần biển vào ngày bão là vô cùng nguy hiểm."},
          {"jp":"こい","kanji":"濃い","pos":"adj-i","vi":"Đậm, nồng (vị, màu sắc)","icon":"☕","img":"l44_g1_w4","ex_jp":"このコーヒーは<ruby>少<rt>すこ</rt></ruby>し<ruby>濃<rt>こ</rt></ruby>すぎます。","ex_vi":"Ly cà phê này hơi quá đậm."},
          {"jp":"うすい","kanji":"薄い","pos":"adj-i","vi":"Nhạt, loãng; mỏng","icon":"🍵","img":"l44_g1_w5","ex_jp":"<ruby>体<rt>からだ</rt></ruby>のために、<ruby>味<rt>あじ</rt></ruby>を<ruby>薄<rt>うす</rt></ruby>くして<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作<rt>つく</rt></ruby>っています。","ex_vi":"Vì sức khỏe nên tôi nấu ăn với vị nhạt đi."}
        ]
      },
      {
        name: "Độ dày, Kích thước & Tự nhiên",
        icon: "📏",
        desc: "Dày, to/mập, mảnh/gầy, không khí, nước mắt",
        words: [
          {"jp":"あつい","kanji":"厚い","pos":"adj-i","vi":"Dày (sách, áo, vách)","icon":"📚","img":"l44_g2_w0","ex_jp":"この<ruby>辞書<rt>じしょ</rt></ruby>は<ruby>厚<rt>あつ</rt></ruby>すぎて、かばんに<ruby>入<rt>はい</rt></ruby>りません。","ex_vi":"Cuốn từ điển này quá dày nên không nhét vừa cặp."},
          {"jp":"ふとい","kanji":"太い","pos":"adj-i","vi":"To, mập; (nét) đậm","icon":"🖍️","img":"l44_g2_w1","ex_jp":"<ruby>見<rt>み</rt></ruby>やすいように、<ruby>太<rt>ふと</rt></ruby>いペンで<ruby>名前<rt>なまえ</rt></ruby>を<ruby>書<rt>か</rt></ruby>きました。","ex_vi":"Để dễ nhìn, tôi đã viết tên bằng cây bút nét to."},
          {"jp":"ほそい","kanji":"細い","pos":"adj-i","vi":"Mảnh, gầy, thon; (nét) mảnh","icon":"✏️","img":"l44_g2_w2","ex_jp":"この<ruby>道<rt>みち</rt></ruby>は<ruby>細<rt>ほそ</rt></ruby>いので、<ruby>大<rt>おお</rt></ruby>きい<ruby>車<rt>くるま</rt></ruby>は<ruby>通<rt>とお</rt></ruby>りにくいです。","ex_vi":"Con đường này hẹp nên xe lớn khó đi qua."},
          {"jp":"くうき","kanji":"空気","pos":"n","vi":"Không khí","icon":"🍃","img":"l44_g2_w3","ex_jp":"<ruby>山<rt>やま</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>は<ruby>空気<rt>くうき</rt></ruby>がとてもきれいです。","ex_vi":"Trên đỉnh núi không khí rất trong lành."},
          {"jp":"なみだ","kanji":"涙","pos":"n","vi":"Nước mắt","icon":"💧","img":"l44_g2_w4","ex_jp":"うれしくて、<ruby>自然<rt>しぜん</rt></ruby>に<ruby>涙<rt>なみだ</rt></ruby>が<ruby>出<rt>で</rt></ruby>ました。","ex_vi":"Vì vui quá nên nước mắt tự nhiên chảy ra."}
        ]
      },
      {
        name: "Ẩm thực & Định lượng",
        icon: "🍱",
        desc: "Món ăn Nhật, món ăn Âu Mỹ, thức ăn kèm cơm, lượng, ~ lần",
        words: [
          {"jp":"わしょく","kanji":"和食","pos":"n","vi":"Món ăn Nhật (Hòa thực)","icon":"🍱","img":"l44_g3_w0","ex_jp":"<ruby>朝<rt>あさ</rt></ruby>ごはんは<ruby>和食<rt>わしょく</rt></ruby>にします。","ex_vi":"Bữa sáng tôi chọn món ăn Nhật."},
          {"jp":"ようしょく","kanji":"洋食","pos":"n","vi":"Món ăn Âu Mỹ (Dương thực)","icon":"🍽️","img":"l44_g3_w1","ex_jp":"<ruby>今晩<rt>こんばん</rt></ruby>はレストランで<ruby>洋食<rt>ようしょく</rt></ruby>を<ruby>食<rt>た</rt></ruby>べましょう。","ex_vi":"Tối nay chúng ta cùng ăn món Âu ở nhà hàng nhé."},
          {"jp":"おかず","kanji":"","pos":"n","vi":"Thức ăn kèm cơm, món mặn","icon":"🍲","img":"l44_g3_w2","ex_jp":"スーパーで<ruby>晩<rt>ばん</rt></ruby>ごはんのおかずを<ruby>買<rt>か</rt></ruby>って<ruby>帰<rt>かえ</rt></ruby>ります。","ex_vi":"Tôi mua thức ăn kèm cơm bữa tối ở siêu thị rồi về."},
          {"jp":"りょう","kanji":"量","pos":"n","vi":"Lượng, số lượng","icon":"⚖️","img":"l44_g3_w3","ex_jp":"ダイエットしているので、ごはんの<ruby>量<rt>りょう</rt></ruby>を<ruby>少<rt>すく</rt></ruby>なくしました。","ex_vi":"Vì đang ăn kiêng nên tôi đã giảm lượng cơm xuống."},
          {"jp":"～ばい","kanji":"～倍","pos":"suf","vi":"~ lần (gấp ~ lần)","icon":"✖️","img":"l44_g3_w4","ex_jp":"この<ruby>部屋<rt>へや</rt></ruby>は<ruby>前<rt>まえ</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>の<ruby>2倍<rt>にばい</rt></ruby>の<ruby>広<rt>ひろ</rt></ruby>さです。","ex_vi":"Căn phòng này rộng gấp 2 lần căn phòng trước."}
        ]
      },
      {
        name: "Khách sạn & Đời sống",
        icon: "🏨",
        desc: "Phòng đơn, phòng đôi, quần áo giặt, đĩa DVD",
        words: [
          {"jp":"シングル","kanji":"","pos":"n","vi":"Phòng đơn (1 giường)","icon":"🛏️","img":"l44_g4_w0","ex_jp":"<ruby>出張<rt>しゅっちょう</rt></ruby>なので、ホテルのシングルを<ruby>予約<rt>よやく</rt></ruby>しました。","ex_vi":"Vì đi công tác nên tôi đã đặt phòng đơn ở khách sạn."},
          {"jp":"ツイン","kanji":"","pos":"n","vi":"Phòng đôi (2 giường đơn)","icon":"🏨","img":"l44_g4_w1","ex_jp":"<ruby>友達<rt>ともだち</rt></ruby>と<ruby>二人<rt>ふたり</rt></ruby>で<ruby>旅行<rt>りょこう</rt></ruby>するので、ツインにします。","ex_vi":"Vì đi du lịch hai người cùng bạn nên tôi chọn phòng đôi."},
          {"jp":"せんたくもの","kanji":"洗濯物","pos":"n","vi":"Quần áo giặt, đồ giặt","icon":"🧺","img":"l44_g4_w2","ex_jp":"<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>りそうなので、<ruby>洗濯物<rt>せんたくもの</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>込<rt>こ</rt></ruby>みます。","ex_vi":"Trời sắp mưa nên tôi đi thu quần áo phơi vào."},
          {"jp":"DVD","kanji":"","pos":"n","vi":"Đĩa DVD","icon":"📀","img":"l44_g4_w3","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>は<ruby>家<rt>いえ</rt></ruby>で<ruby>映画<rt>えいが</rt></ruby>のDVDを<ruby>見<rt>み</rt></ruby>ます。","ex_vi":"Cuối tuần tôi ở nhà xem đĩa DVD phim."}
        ]
      },
      {
        name: "Hội thoại: Tiệm cắt tóc",
        icon: "💇",
        desc: "Cắt tóc, gội đầu, kiểu tóc ngắn",
        words: [
          {"jp":"カット","kanji":"","pos":"n","vi":"Cắt tóc","icon":"✂️","img":"l44_g5_w0","ex_jp":"<ruby>今日<rt>きょう</rt></ruby>はカットとシャンプーをお<ruby>願<rt>ねが</rt></ruby>いします。","ex_vi":"Hôm nay cho tôi cắt tóc và gội đầu nhé."},
          {"jp":"シャンプー","kanji":"","pos":"n","vi":"Gội đầu; dầu gội","icon":"🧴","img":"l44_g5_w1","ex_jp":"<ruby>美容院<rt>びよういん</rt></ruby>のシャンプーはとても<ruby>気持<rt>きも</rt></ruby>ちがいいです。","ex_vi":"Gội đầu ở tiệm làm tóc cảm giác rất dễ chịu."},
          {"jp":"ショート","kanji":"","pos":"n","vi":"Kiểu tóc ngắn","icon":"💇","img":"l44_g5_w2","ex_jp":"<ruby>夏<rt>なつ</rt></ruby>になったので、<ruby>髪<rt>かみ</rt></ruby>をショートにしました。","ex_vi":"Vì đã sang hè nên tôi đã cắt tóc kiểu ngắn."}
        ]
      },
      {
        name: "Đọc hiểu: Cách diễn đạt & Thứ tự",
        icon: "📖",
        desc: "Tỏ vẻ không thích, hơn nữa, khéo léo/tốt, thứ tự, yên tâm",
        words: [
          {"jp":"いやがります","kanji":"嫌がります","pos":"v","vi":"Không thích, tỏ thái độ khó chịu","icon":"😒","img":"l44_g6_w0","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>では<ruby>4<rt>よん</rt></ruby>や<ruby>9<rt>きゅう</rt></ruby>の<ruby>数字<rt>すうじ</rt></ruby>を<ruby>嫌<rt>いや</rt></ruby>がる<ruby>人<rt>ひと</rt></ruby>もいます。","ex_vi":"Ở Nhật cũng có những người không thích các con số 4 hay 9."},
          {"jp":"また","kanji":"","pos":"conj","vi":"Thêm nữa, hơn nữa, lại","icon":"➕","img":"l44_g6_w1","ex_jp":"この<ruby>店<rt>みせ</rt></ruby>は<ruby>安<rt>やす</rt></ruby>くて、また<ruby>料理<rt>りょうり</rt></ruby>もおいしいです。","ex_vi":"Quán này vừa rẻ, hơn nữa đồ ăn cũng rất ngon."},
          {"jp":"うまく","kanji":"","pos":"adv","vi":"Tốt, giỏi, khéo léo, trôi chảy","icon":"👍","img":"l44_g6_w2","ex_jp":"<ruby>練習<rt>れんしゅう</rt></ruby>したおかげで、<ruby>発表<rt>はっぴょう</rt></ruby>がうまくできました。","ex_vi":"Nhờ luyện tập mà buổi thuyết trình đã diễn ra rất suôn sẻ."},
          {"jp":"じゅんじょ","kanji":"順序","pos":"n","vi":"Thứ tự, trình tự","icon":"🔢","img":"l44_g6_w3","ex_jp":"<ruby>仕事<rt>しごと</rt></ruby>は<ruby>正<rt>ただ</rt></ruby>しい<ruby>順序<rt>じゅんじょ</rt></ruby>で<ruby>進<rt>すす</rt></ruby>めることが<ruby>大切<rt>たいせつ</rt></ruby>です。","ex_vi":"Điều quan trọng là tiến hành công việc theo đúng trình tự."},
          {"jp":"あんしん[な]","kanji":"安心[な]","pos":"adj-na","vi":"Yên tâm, an tâm","icon":"😌","img":"l44_g6_w4","ex_jp":"<ruby>無事<rt>ぶじ</rt></ruby>に<ruby>着<rt>つ</rt></ruby>いたと<ruby>連絡<rt>れんらく</rt></ruby>があって、<ruby>安心<rt>あんしん</rt></ruby>しました。","ex_vi":"Nhận được tin đã đến nơi bình an nên tôi rất yên tâm."}
        ]
      },
      {
        name: "Đọc hiểu: Ví dụ & Kiêng kỵ",
        icon: "🍀",
        desc: "Cách diễn đạt, ví dụ như, chia tay, những cái này, không may/điềm xấu",
        words: [
          {"jp":"ひょうげん","kanji":"表現","pos":"n","vi":"Cách nói, cách diễn đạt, biểu hiện","icon":"💬","img":"l44_g7_w0","ex_jp":"<ruby>日本語<rt>にほんご</rt></ruby>には<ruby>丁寧<rt>ていねい</rt></ruby>な<ruby>表現<rt>ひょうげん</rt></ruby>がたくさんあります。","ex_vi":"Trong tiếng Nhật có rất nhiều cách diễn đạt lịch sự."},
          {"jp":"たとえば","kanji":"例えば","pos":"adv","vi":"Ví dụ, chẳng hạn","icon":"💡","img":"l44_g7_w1","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>の<ruby>和食<rt>わしょく</rt></ruby>は、<ruby>例<rt>たと</rt></ruby>えばすしや<ruby>天<rt>てん</rt></ruby>ぷらなどが<ruby>有名<rt>ゆうめい</rt></ruby>です。","ex_vi":"Món ăn Nhật nổi tiếng chẳng hạn như sushi hay tempura."},
          {"jp":"わかれます","kanji":"別れます","pos":"v","vi":"Chia tay, từ biệt","icon":"👋","img":"l44_g7_w2","ex_jp":"<ruby>駅<rt>えき</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>で<ruby>友達<rt>ともだち</rt></ruby>と<ruby>別<rt>わか</rt></ruby>れました。","ex_vi":"Tôi đã chia tay bạn ở trước nhà ga."},
          {"jp":"これら","kanji":"","pos":"n","vi":"Những cái này","icon":"📦","img":"l44_g7_w3","ex_jp":"これらの<ruby>言葉<rt>ことば</rt></ruby>は<ruby>結婚式<rt>けっこんしき</rt></ruby>では<ruby>使<rt>つか</rt></ruby>わないほうがいいです。","ex_vi":"Những từ ngữ này tốt hơn là không nên dùng trong lễ cưới."},
          {"jp":"えんぎがわるい","kanji":"縁起が悪い","pos":"expr","vi":"Không may, không lành, điềm xấu","icon":"🐈‍⬛","img":"l44_g7_w4","ex_jp":"<ruby>結婚式<rt>けっこんしき</rt></ruby>で「<ruby>切<rt>き</rt></ruby>れる」という<ruby>言葉<rt>ことば</rt></ruby>は<ruby>縁起<rt>えんぎ</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>いです。","ex_vi":"Từ 'cắt đứt' trong đám cưới bị coi là không may mắn."}
        ]
      }
    ],
    expressions: [
      {"jp":"Vます / Aい / Aな + すぎます","vi":"Quá ~ (vượt quá mức cho phép)","note":"VD: ゆうべお酒を飲みすぎました (Tối qua tôi uống quá nhiều rượu); このコーヒーは濃すぎます (Cà phê này quá đậm)."},
      {"jp":"Vます + やすいです / にくいです","vi":"Dễ ~ / Khó ~","note":"VD: 洗濯物が乾きやすいです (Đồ giặt dễ khô); この道は細くて通りにくいです (Đường này hẹp khó đi)."},
      {"jp":"Aい(く) / Aな(に) / Nに + します","vi":"Làm cho ~ (thay đổi trạng thái) / Chọn ~ (quyết định)","note":"VD: 味を薄くします (Làm vị nhạt đi); ホテルはシングルにします (Tôi chọn phòng đơn)."},
      {"jp":"どうなさいますか。/ どういうふうになさいますか。","vi":"Quý khách muốn làm dịch vụ gì ạ? / Muốn cắt kiểu như thế nào ạ?","note":"Mẫu câu kính ngữ tiêu chuẩn trong Hội thoại Bài 44 tại tiệm cắt tóc."},
      {"jp":"～みたいにしてください。/ これでよろしいでしょうか。/ [どうも]お疲れ様でした。","vi":"Hãy cắt giống như ~. / Như thế này đã được chưa ạ? / Cảm ơn quý khách ạ.","note":"Chuỗi câu giao tiếp trọn vẹn khi yêu cầu kiểu tóc và kết thúc tại salon (và tên khách sạn giả định ホテルひろしま trong bài tập)."}
    ],
    quiz: [
      {"q":"Cặp động từ trái nghĩa 「乾きます（かわきます）」 và 「ぬれます」 có nghĩa là gì?","opts":["Khóc và Cười","Khô và Ướt","An toàn và Nguy hiểm","Đậm và Nhạt"],"ans":1},
      {"q":"Khi muốn nói 「Cà phê này quá đậm」, ta dùng tính từ nào?","opts":["薄い（うすい）","濃い（こい）","厚い（あつい）","細い（ほそい）"],"ans":1},
      {"q":"Từ 「和食（わしょく）」 và 「洋食（ようしょく）」 lần lượt chỉ gì?","opts":["Phòng đơn và Phòng đôi","Món ăn Nhật và Món ăn Âu Mỹ","Cắt tóc và Gội đầu","Thức ăn kèm cơm và Lượng"],"ans":1},
      {"q":"Tại khách sạn, phòng có 2 giường đơn cho 2 người gọi là gì?","opts":["シングル","ツイン","ショート","カット"],"ans":1},
      {"q":"Cụm từ 「縁起が悪い（えんぎがわるい）」 trong bài Đọc hiểu Bài 44 có nghĩa là gì?","opts":["Rất yên tâm","Đúng trình tự","Không may, điềm xấu","Diễn đạt khéo léo"],"ans":2},
      {"q":"Tại tiệm cắt tóc, câu 「～みたいにしてください」 dùng để nói gì?","opts":["Xin lỗi, tôi đi gội đầu","Hãy cắt (làm) giống như ~","Thế này đã được chưa ạ?","Cảm ơn quý khách đã vất vả"],"ans":1}
    ]
  },
  {
    num: 45,
    title_jp: "第45課・ことば",
    title_vi: "Bài 45: Giả định Trường hợp, Sự cố Khẩn cấp & Giải chạy Marathon",
    theme: {"accent":"#7C3AED","accent2":"#A855F7","bg":"#F5F3FF","soft":"#EDE9FE"},
    groups: [
      {
        name: "Động từ & Phó từ Hành động",
        icon: "⚡",
        desc: "Tin tưởng, hủy bỏ, thông báo, đột nhiên, cố gắng quá sức",
        words: [
          {"jp":"しんじます","kanji":"信じます","pos":"v","vi":"Tin, tin tưởng","icon":"🤝","img":"l45_g0_w0","ex_jp":"わたしは<ruby>友達<rt>ともだち</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>を<ruby>信<rt>しん</rt></ruby>じています。","ex_vi":"Tôi tin tưởng lời nói của bạn mình."},
          {"jp":"キャンセルします","kanji":"","pos":"v","vi":"Hủy bỏ, hủy (đặt chỗ, lịch hẹn)","icon":"❌","img":"l45_g0_w1","ex_jp":"<ruby>急<rt>きゅう</rt></ruby>な<ruby>仕事<rt>しごと</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ったので、ホテルの<ruby>予約<rt>よやく</rt></ruby>をキャンセルしました。","ex_vi":"Vì có việc đột xuất nên tôi đã hủy đặt phòng khách sạn."},
          {"jp":"しらせます","kanji":"知らせます","pos":"v","vi":"Thông báo, báo cho biết","icon":"📢","img":"l45_g0_w2","ex_jp":"<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>遅<rt>おく</rt></ruby>れる<ruby>場合<rt>ばあい</rt></ruby>は、<ruby>電話<rt>でんわ</rt></ruby>で<ruby>知<rt>し</rt></ruby>らせてください。","ex_vi":"Trong trường hợp đến muộn cuộc họp, xin hãy gọi điện báo cho biết."},
          {"jp":"きゅうに","kanji":"急に","pos":"adv","vi":"Đột nhiên, bất ngờ","icon":"🌩️","img":"l45_g0_w3","ex_jp":"さっきまで<ruby>晴<rt>は</rt></ruby>れていたのに、<ruby>急<rt>きゅう</rt></ruby>に<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>り<ruby>出<rt>だ</rt></ruby>しました。","ex_vi":"Vừa nãy trời còn nắng thế mà đột nhiên lại đổ mưa."},
          {"jp":"むりに","kanji":"無理に","pos":"adv","vi":"Cố quá sức, ép buộc (làm không hợp lý)","icon":"😣","img":"l45_g0_w4","ex_jp":"<ruby>体<rt>からだ</rt></ruby>の<ruby>調子<rt>ちょうし</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>いときは、<ruby>無理<rt>むり</rt></ruby>に<ruby>働<rt>はたら</rt></ruby>かないほうがいいです。","ex_vi":"Khi sức khỏe không tốt thì không nên cố làm việc quá sức."}
        ]
      },
      {
        name: "Giấy tờ, Sự kiện & Khẩn cấp",
        icon: "🚨",
        desc: "Giấy bảo hành, hóa đơn, cắm trại, đình chỉ, số 110, số 119",
        words: [
          {"jp":"ほしょうしょ","kanji":"保証書","pos":"n","vi":"Giấy bảo hành","icon":"📜","img":"l45_g1_w0","ex_jp":"<ruby>故障<rt>こしょう</rt></ruby>した<ruby>場合<rt>ばあい</rt></ruby>は、<ruby>保証書<rt>ほしょうしょ</rt></ruby>を<ruby>持<rt>も</rt></ruby>って<ruby>店<rt>みせ</rt></ruby>へ<ruby>来<rt>き</rt></ruby>てください。","ex_vi":"Trong trường hợp bị hỏng, xin hãy mang giấy bảo hành đến cửa hàng."},
          {"jp":"りょうしゅうしょ","kanji":"領収書","pos":"n","vi":"Hóa đơn, biên lai","icon":"🧾","img":"l45_g1_w1","ex_jp":"すみませんが、<ruby>領収書<rt>りょうしゅうしょ</rt></ruby>をお<ruby>願<rt>ねが</rt></ruby>いします。","ex_vi":"Xin lỗi, vui lòng cho tôi xin hóa đơn."},
          {"jp":"キャンプ","kanji":"","pos":"n","vi":"Cắm trại, trại","icon":"⛺","img":"l45_g1_w2","ex_jp":"<ruby>夏休<rt>なつやす</rt></ruby>みに<ruby>家族<rt>かぞく</rt></ruby>と<ruby>山<rt>やま</rt></ruby>へキャンプに<ruby>行<rt>い</rt></ruby>きました。","ex_vi":"Kỳ nghỉ hè tôi đã đi cắm trại trên núi cùng gia đình."},
          {"jp":"ちゅうし","kanji":"中止","pos":"n","vi":"Đình chỉ, dừng lại, hủy bỏ","icon":"🚫","img":"l45_g1_w3","ex_jp":"<ruby>大雨<rt>おおあめ</rt></ruby>の<ruby>場合<rt>ばあい</rt></ruby>は、<ruby>明日<rt>あした</rt></ruby>の<ruby>試合<rt>しあい</rt></ruby>は<ruby>中止<rt>ちゅうし</rt></ruby>になります。","ex_vi":"Trong trường hợp mưa to, trận đấu ngày mai sẽ bị hủy bỏ."},
          {"jp":"110ばん","kanji":"110番","pos":"n","vi":"Số 110 (gọi cảnh sát khi khẩn cấp ở Nhật)","icon":"🚓","img":"l45_g1_w4","ex_jp":"<ruby>事故<rt>じこ</rt></ruby>や<ruby>泥棒<rt>どろぼう</rt></ruby>の<ruby>場合<rt>ばあい</rt></ruby>は、すぐ<ruby>110番<rt>ひゃくとおばん</rt></ruby>にかけてください。","ex_vi":"Khi gặp tai nạn hoặc trộm cắp, hãy gọi ngay số 110."},
          {"jp":"119ばん","kanji":"119番","pos":"n","vi":"Số 119 (gọi cứu hỏa, cấp cứu khi khẩn cấp)","icon":"🚑","img":"l45_g1_w5","ex_jp":"<ruby>火事<rt>かじ</rt></ruby>や<ruby>急病<rt>きゅうびょう</rt></ruby>の<ruby>場合<rt>ばあい</rt></ruby>は、<ruby>119番<rt>ひゃくじゅうきゅうばん</rt></ruby>に<ruby>電話<rt>でんわ</rt></ruby>します。","ex_vi":"Trong trường hợp hỏa hoạn hoặc ốm đột ngột, hãy gọi số 119."}
        ]
      },
      {
        name: "Điểm số, Hoa mơ & Hội thoại Giải chạy",
        icon: "🏃",
        desc: "Điểm số, hoa mơ, nhân viên phụ trách, đường chạy, xuất phát, hạng ~",
        words: [
          {"jp":"てん","kanji":"点","pos":"n","vi":"Điểm, điểm số","icon":"💯","img":"l45_g2_w0","ex_jp":"<ruby>一生懸命<rt>いっしょうけんめい</rt></ruby><ruby>勉強<rt>べんきょう</rt></ruby>したのに、テストは<ruby>60点<rt>ろくじゅってん</rt></ruby>でした。","ex_vi":"Mặc dù đã học hành chăm chỉ thế mà bài kiểm tra chỉ được 60 điểm."},
          {"jp":"うめ","kanji":"梅","pos":"n","vi":"Hoa mơ, quả mơ","icon":"🌸","img":"l45_g2_w1","ex_jp":"<ruby>2月<rt>にがつ</rt></ruby>になると、<ruby>公園<rt>こうえん</rt></ruby>の<ruby>梅<rt>うめ</rt></ruby>の<ruby>花<rt>はな</rt></ruby>がきれいに<ruby>咲<rt>さ</rt></ruby>きます。","ex_vi":"Hễ sang tháng 2, hoa mơ trong công viên lại nở rất đẹp."},
          {"jp":"かかりいん","kanji":"係員","pos":"n","vi":"Nhân viên phụ trách","icon":"🧑‍💼","img":"l45_g2_w2","ex_jp":"わからないことがあったら、<ruby>近<rt>ちか</rt></ruby>くの<ruby>係員<rt>かかりいん</rt></ruby>に<ruby>聞<rt>き</rt></ruby>いてください。","ex_vi":"Nếu có điều gì không hiểu, xin hãy hỏi nhân viên phụ trách gần đó."},
          {"jp":"コース","kanji":"","pos":"n","vi":"Đường chạy (marathon), lộ trình","icon":"🛣️","img":"l45_g2_w3","ex_jp":"このマラソンは<ruby>公園<rt>こうえん</rt></ruby>の<ruby>周<rt>まわ</rt></ruby>りを<ruby>走<rt>はし</rt></ruby>るコースです。","ex_vi":"Giải marathon này có đường chạy vòng quanh công viên."},
          {"jp":"スタート","kanji":"","pos":"n","vi":"Xuất phát, vạch xuất phát","icon":"🏁","img":"l45_g2_w4","ex_jp":"<ruby>午前<rt>ごぜん</rt></ruby><ruby>9時<rt>くじ</rt></ruby>に<ruby>一斉<rt>いっせい</rt></ruby>にスタートします。","ex_vi":"Đúng 9 giờ sáng sẽ đồng loạt xuất phát."},
          {"jp":"～い","kanji":"～位","pos":"suf","vi":"Thứ ~, vị trí thứ ~, hạng ~","icon":"🥇","img":"l45_g2_w5","ex_jp":"<ruby>去年<rt>きょねん</rt></ruby>の<ruby>大会<rt>たいかい</rt></ruby>では<ruby>3位<rt>さんい</rt></ruby>に<ruby>入<rt>はい</rt></ruby>りました。","ex_vi":"Ở giải đấu năm ngoái tôi đã đạt hạng 3."}
        ]
      },
      {
        name: "Thi đấu & Đọc hiểu: Nỗi lo thức dậy",
        icon: "⏰",
        desc: "Vô địch, nỗi lo/phiền muộn, đồng hồ báo thức, tỉnh giấc, sinh viên đại học",
        words: [
          {"jp":"ゆうしょうします","kanji":"優勝します","pos":"v","vi":"Vô địch, đoạt giải nhất","icon":"🏆","img":"l45_g3_w0","ex_jp":"<ruby>毎日<rt>まいにち</rt></ruby><ruby>練習<rt>れんしゅう</rt></ruby>して、ついに<ruby>大会<rt>たいかい</rt></ruby>で<ruby>優勝<rt>ゆうしょう</rt></ruby>しました。","ex_vi":"Luyện tập mỗi ngày và cuối cùng tôi đã vô địch giải đấu."},
          {"jp":"なやみ","kanji":"悩み","pos":"n","vi":"Nỗi lo, sự trăn trở, phiền muộn","icon":"😟","img":"l45_g3_w1","ex_jp":"<ruby>朝<rt>あさ</rt></ruby>なかなか<ruby>起<rt>お</rt></ruby>きられないのが、わたしの<ruby>悩<rt>なや</rt></ruby>みです。","ex_vi":"Sáng mãi không dậy nổi chính là nỗi phiền muộn của tôi."},
          {"jp":"めざまし[とけい]","kanji":"目覚まし[時計]","pos":"n","vi":"Đồng hồ báo thức","icon":"⏰","img":"l45_g3_w2","ex_jp":"<ruby>遅刻<rt>ちこく</rt></ruby>しないように、<ruby>目覚<rt>めざ</rt></ruby>まし<ruby>時計<rt>どけい</rt></ruby>を2つ[ふたつ]<ruby>買<rt>か</rt></ruby>いました。","ex_vi":"Để không bị muộn, tôi đã mua hẳn 2 chiếc đồng hồ báo thức."},
          {"jp":"めがさめます","kanji":"目が覚めます","pos":"v","vi":"Tỉnh giấc, thức dậy","icon":"👀","img":"l45_g3_w3","ex_jp":"<ruby>今朝<rt>けさ</rt></ruby>は<ruby>6時<rt>ろくじ</rt></ruby>にぱっと<ruby>目<rt>め</rt></ruby>が<ruby>覚<rt>さ</rt></ruby>めました。","ex_vi":"Sáng nay tôi đã tỉnh giấc ngay lúc 6 giờ."},
          {"jp":"だいがくせい","kanji":"大学生","pos":"n","vi":"Sinh viên đại học","icon":"🎓","img":"l45_g3_w4","ex_jp":"この<ruby>質問<rt>しつもん</rt></ruby>を<ruby>送<rt>おく</rt></ruby>ったのは<ruby>東京<rt>とうきょう</rt></ruby>に<ruby>住<rt>す</rt></ruby>む<ruby>大学生<rt>だいがくせい</rt></ruby>です。","ex_vi":"Người gửi câu hỏi này là một sinh viên đại học sống ở Tokyo."}
        ]
      },
      {
        name: "Đọc hiểu: Giải pháp Báo thức",
        icon: "🔔",
        desc: "Câu trả lời, reo/kêu, cài đặt, tuy thế/mặc dù vậy",
        words: [
          {"jp":"かいとう","kanji":"回答","pos":"n","vi":"Câu trả lời, hồi đáp","icon":"✉️","img":"l45_g4_w0","ex_jp":"<ruby>悩<rt>なや</rt></ruby>み<ruby>相談<rt>そうだん</rt></ruby>のコーナーに<ruby>親切<rt>しんせつ</rt></ruby>な<ruby>回答<rt>かいとう</rt></ruby>が<ruby>届<rt>とど</rt></ruby>きました。","ex_vi":"Một câu trả lời tận tình đã được gửi đến chuyên mục tư vấn nỗi lo."},
          {"jp":"なります","kanji":"鳴ります","pos":"v","vi":"Reo, kêu (chuông, đồng hồ)","icon":"🔔","img":"l45_g4_w1","ex_jp":"<ruby>目覚<rt>めざ</rt></ruby>まし<ruby>時計<rt>どけい</rt></ruby>が<ruby>鳴<rt>な</rt></ruby>っているのに、<ruby>全然<rt>ぜんぜん</rt></ruby><ruby>起<rt>お</rt></ruby>きません。","ex_vi":"Mặc dù đồng hồ báo thức đang reo thế mà vẫn chẳng chịu dậy."},
          {"jp":"セットします","kanji":"","pos":"v","vi":"Cài đặt, đặt (giờ, thiết bị)","icon":"⚙️","img":"l45_g4_w2","ex_jp":"<ruby>寝<rt>ね</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に、<ruby>目覚<rt>めざ</rt></ruby>ましを<ruby>朝<rt>あさ</rt></ruby><ruby>6時半<rt>ろくじはん</rt></ruby>にセットします。","ex_vi":"Trước khi ngủ tôi đặt báo thức lúc 6 giờ rưỡi sáng."},
          {"jp":"それでも","kanji":"","pos":"conj","vi":"Tuy thế, mặc dù vậy","icon":"🤔","img":"l45_g4_w3","ex_jp":"<ruby>目覚<rt>めざ</rt></ruby>ましを3つ[みっつ]セットしました。それでも、<ruby>起<rt>お</rt></ruby>きられませんでした。","ex_vi":"Tôi đã đặt 3 cái báo thức. Tuy thế nhưng vẫn không dậy nổi."}
        ]
      }
    ],
    expressions: [
      {"jp":"楽しみにしています（たのしみにしています）","vi":"Tôi rất mong đợi / trông chờ.","note":"Cụm từ lịch sự, thân thiện dùng khi mong chờ một sự kiện, buổi gặp gỡ hoặc giải đấu sắp tới."},
      {"jp":"以上です。（いじょうです。）","vi":"Xin hết. / Đến đây là hết ạ.","note":"Dùng để kết thúc một bài phát biểu, báo cáo hoặc phần thông báo thể lệ."},
      {"jp":"V辞書 / Vない / Vた / Aい / Aな / Nの + 場合は、～","vi":"Trong trường hợp ~ thì ~","note":"Ngữ pháp trọng tâm Bài 45: giả định tình huống có thể xảy ra và đưa ra cách xử lý (VD: 会議に遅れる場合は、連絡してください)."},
      {"jp":"Thể thông thường + のに、～","vi":"Mặc dù ~ thế mà ~","note":"Diễn tả kết quả trái ngược với dự đoán kèm sắc thái ngạc nhiên hoặc thất vọng (VD: 目覚ましが鳴ったのに、起きられませんでした)."}
    ],
    quiz: [
      {"q":"Khi muốn nói 「giấy bảo hành」 và 「hóa đơn/biên lai」 trong tiếng Nhật, cặp từ nào đúng?","opts":["保証書（ほしょうしょ） và 領収書（りょうしゅうしょ）","回答（かいとう） và 悩み（なやみ）","中止（ちゅうし） và 優勝（ゆうしょう）","係員（かかりいん） và 大学生（だいがくせい）"],"ans":0},
      {"q":"Ở Nhật Bản, khi xảy ra hỏa hoạn hoặc cần xe cấp cứu khẩn cấp, bạn gọi số nào?","opts":["110番（ひゃくとおばん）","119番（ひゃくじゅうきゅうばん）","113番","115番"],"ans":1},
      {"q":"Động từ 「知らせます（しらせます）」 có nghĩa là gì?","opts":["Tin tưởng","Hủy bỏ","Thông báo, báo cho biết","Đoạt giải nhất"],"ans":2},
      {"q":"Trong hội thoại giải chạy marathon, từ 「優勝します（ゆうしょうします）」 nghĩa là gì?","opts":["Xuất phát","Vô địch, đoạt giải nhất","Đình chỉ trận đấu","Nhân viên phụ trách"],"ans":1},
      {"q":"Cụm từ 「目が覚めます（めがさめます）」 trong bài Đọc hiểu Bài 45 có nghĩa là gì?","opts":["Cài đặt đồng hồ","Chuông reo","Tỉnh giấc, thức dậy","Trăn trở, phiền muộn"],"ans":2},
      {"q":"Liên từ 「それでも」 dùng để nối hai câu mang nghĩa gì?","opts":["Đột nhiên, bất ngờ","Cố gắng quá sức","Xin hết","Tuy thế, mặc dù vậy"],"ans":3}
    ]
  }
];
