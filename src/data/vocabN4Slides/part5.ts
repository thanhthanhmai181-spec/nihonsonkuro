import type { N5VocabSlideLesson } from "../vocabN5SlideData";

export const N4_VOCAB_SLIDE_PART5: N5VocabSlideLesson[] = [
  {
    num: 46,
    title_jp: "第46課・ことば",
    title_vi: "Bài 46: Vừa mới / Sắp / Chắc chắn, Dịch vụ Ga & Chuyện Thường Ngày",
    theme: {"accent":"#0F766E","accent2":"#14B8A6","bg":"#F0FDFA","soft":"#CCFBF1"},
    groups: [
      {
        name: "Động từ Giao nhận, Di chuyển & Học tập",
        icon: "🎓",
        desc: "Đưa/giao cho, về trở lại, xe buýt xuất phát, hành lý được gửi đến, nhập học, tốt nghiệp",
        words: [
          {"jp":"わたします","kanji":"渡します","pos":"v","vi":"Đưa cho, giao cho","icon":"🤝","img":"l46_g0_w0","ex_jp":"ミラーさんにこの<ruby>書類<rt>しょるい</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>してください。","ex_vi":"Xin hãy đưa tập tài liệu này cho anh Miller."},
          {"jp":"かえってきます","kanji":"帰って来ます","pos":"v","vi":"Về, trở lại","icon":"🏠","img":"l46_g0_w1","ex_jp":"<ruby>父<rt>ちち</rt></ruby>はたった<ruby>今<rt>いま</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>から<ruby>帰<rt>かえ</rt></ruby>って<ruby>来<rt>き</rt></ruby>たところです。","ex_vi":"Bố tôi vừa mới đi làm về xong."},
          {"jp":"でます","kanji":"出ます [バスが～]","pos":"v","vi":"Xuất phát, chạy [xe buýt ~]","icon":"🚌","img":"l46_g0_w2","ex_jp":"バスはちょうど<ruby>今<rt>いま</rt></ruby><ruby>出<rt>で</rt></ruby>たところです。","ex_vi":"Xe buýt vừa mới xuất phát đúng lúc này xong."},
          {"jp":"とどきます","kanji":"届きます [荷物が～]","pos":"v","vi":"Được gửi đến, được chuyển đến [hành lý ~]","icon":"📦","img":"l46_g0_w3","ex_jp":"<ruby>国<rt>くに</rt></ruby>から<ruby>送<rt>おく</rt></ruby>った<ruby>荷物<rt>にもつ</rt></ruby>はもうすぐ<ruby>届<rt>とど</rt></ruby>くはずです。","ex_vi":"Hành lý gửi từ quê nhà chắc chắn sắp được chuyển đến rồi."},
          {"jp":"にゅうがくします","kanji":"入学します [大学に～]","pos":"v","vi":"Nhập học, vào [(trường) đại học]","icon":"🌸","img":"l46_g0_w4","ex_jp":"<ruby>弟<rt>おとうと</rt></ruby>は<ruby>今年<rt>ことし</rt></ruby>の<ruby>春<rt>はる</rt></ruby>、<ruby>大学<rt>だいがく</rt></ruby>に<ruby>入学<rt>にゅうがく</rt></ruby>しました。","ex_vi":"Em trai tôi đã nhập học đại học vào mùa xuân năm nay."},
          {"jp":"そつぎょうします","kanji":"卒業します [大学を～]","pos":"v","vi":"Tốt nghiệp [(trường) đại học]","icon":"🎓","img":"l46_g0_w5","ex_jp":"わたしは<ruby>去年<rt>きょねん</rt></ruby>、<ruby>大学<rt>だいがく</rt></ruby>を<ruby>卒業<rt>そつぎょう</rt></ruby>したばかりです。","ex_vi":"Tôi vừa mới tốt nghiệp đại học năm ngoái thôi."}
        ]
      },
      {
        name: "Nấu nướng, Giao hàng & Sự cố",
        icon: "🍞",
        desc: "Nướng/rán, được nướng chín, đi vắng, dịch vụ chuyển phát tận nhà, nguyên nhân, phía chúng tôi",
        words: [
          {"jp":"やきます","kanji":"焼きます","pos":"v","vi":"Nướng, rán","icon":"🍖","img":"l46_g1_w0","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>家族<rt>かぞく</rt></ruby>と<ruby>庭<rt>にわ</rt></ruby>で<ruby>肉<rt>にく</rt></ruby>を<ruby>焼<rt>や</rt></ruby>きます。","ex_vi":"Cuối tuần tôi sẽ nướng thịt ở sân vườn cùng gia đình."},
          {"jp":"やけます","kanji":"焼けます [パンが～] [肉が～]","pos":"v","vi":"Được nướng chín [bánh mì ~], [thịt ~]","icon":"🥐","img":"l46_g1_w1","ex_jp":"ちょうど<ruby>今<rt>いま</rt></ruby>、おいしいパンが<ruby>焼<rt>や</rt></ruby>けたところです。","ex_vi":"Ngay lúc này bánh mì thơm ngon vừa mới nướng chín xong."},
          {"jp":"るす","kanji":"留守","pos":"n","vi":"Đi vắng, vắng nhà","icon":"🚪","img":"l46_g1_w2","ex_jp":"<ruby>田中<rt>たなか</rt></ruby>さんは<ruby>旅行<rt>りょこう</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>なので、<ruby>今<rt>いま</rt></ruby><ruby>留守<rt>るす</rt></ruby>のはずです。","ex_vi":"Anh Tanaka đang đi du lịch nên chắc chắn bây giờ anh ấy đi vắng."},
          {"jp":"たくはいびん","kanji":"宅配便","pos":"n","vi":"Dịch vụ chuyển phát tận nhà","icon":"🚚","img":"l46_g1_w3","ex_jp":"<ruby>今日<rt>きょう</rt></ruby>の<ruby>午後<rt>ごご</rt></ruby>、<ruby>宅配便<rt>たくはいびん</rt></ruby>で<ruby>荷物<rt>にもつ</rt></ruby>が<ruby>届<rt>とど</rt></ruby>きます。","ex_vi":"Chiều nay hành lý sẽ được gửi đến bằng dịch vụ chuyển phát tận nhà."},
          {"jp":"げんいん","kanji":"原因","pos":"n","vi":"Nguyên nhân","icon":"🔍","img":"l46_g1_w4","ex_jp":"<ruby>機械<rt>きかい</rt></ruby>が<ruby>故障<rt>こしょう</rt></ruby>した<ruby>原因<rt>げんいん</rt></ruby>を<ruby>調<rt>しら</rt></ruby>べています。","ex_vi":"Tôi đang kiểm tra nguyên nhân khiến cái máy bị hỏng."},
          {"jp":"こちら","kanji":"","pos":"n","vi":"Đây, đằng này, phía chúng tôi (lịch sự)","icon":"💁","img":"l46_g1_w5","ex_jp":"はい、こちらはガスサービスセンターでございます。","ex_vi":"Vâng, đây là Trung tâm dịch vụ ga ạ."}
        ]
      },
      {
        name: "Vị trí, Thời gian & Khoảnh khắc",
        icon: "⏱️",
        desc: "Chỗ ~/nơi ~, nửa năm, vừa đúng/đúng lúc, vừa mới rồi",
        words: [
          {"jp":"～のところ","kanji":"～の所","pos":"n","vi":"Chỗ ~, nơi ~","icon":"📍","img":"l46_g2_w0","ex_jp":"<ruby>駅<rt>えき</rt></ruby>の<ruby>改札<rt>かいさつ</rt></ruby>の<ruby>所<rt>ところ</rt></ruby>で<ruby>待<rt>ま</rt></ruby>っていますね。","ex_vi":"Tôi sẽ đợi ở chỗ cổng soát vé nhà ga nhé."},
          {"jp":"はんとし","kanji":"半年","pos":"n","vi":"Nửa năm","icon":"🗓️","img":"l46_g2_w1","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>き</rt></ruby>てから、まだ<ruby>半年<rt>はんとし</rt></ruby>しかたっていません。","ex_vi":"Kể từ khi đến Nhật, mới chỉ trôi qua có nửa năm thôi."},
          {"jp":"ちょうど","kanji":"","pos":"adv","vi":"Vừa đúng, đúng lúc","icon":"🎯","img":"l46_g2_w2","ex_jp":"ちょうど<ruby>今<rt>いま</rt></ruby>、<ruby>昼<rt>ひる</rt></ruby>ごはんを<ruby>食<rt>た</rt></ruby>べ<ruby>終<rt>お</rt></ruby>わったところです。","ex_vi":"Vừa đúng lúc này tôi mới ăn xong bữa trưa."},
          {"jp":"たったいま","kanji":"たった今","pos":"adv","vi":"Vừa mới rồi, vừa mới tức thì","icon":"⚡","img":"l46_g2_w3","ex_jp":"<ruby>佐藤<rt>さとう</rt></ruby>さんはたった<ruby>今<rt>いま</rt></ruby><ruby>帰<rt>かえ</rt></ruby>ったところです。","ex_vi":"Chị Sato vừa mới về ngay lúc nãy xong."}
        ]
      },
      {
        name: "Hội thoại: Dịch vụ Ga & Bảo trì",
        icon: "🔥",
        desc: "Trung tâm dịch vụ ga, bếp ga, trạng thái/tình hình, hướng đến/đang trên đường đến",
        words: [
          {"jp":"ガスサービスセンター","kanji":"","pos":"n","vi":"Trung tâm dịch vụ ga","icon":"☎️","img":"l46_g3_w0","ex_jp":"ガスレンジが<ruby>壊<rt>こわ</rt></ruby>れたので、ガスサービスセンターに<ruby>電話<rt>でんわ</rt></ruby>しました。","ex_vi":"Vì bếp ga bị hỏng nên tôi đã gọi điện cho trung tâm dịch vụ ga."},
          {"jp":"ガスレンジ","kanji":"","pos":"n","vi":"Bếp ga","icon":"🔥","img":"l46_g3_w1","ex_jp":"<ruby>昨日<rt>きのう</rt></ruby>からガスレンジの<ruby>火<rt>ひ</rt></ruby>がつかなくなりました。","ex_vi":"Từ hôm qua bếp ga đã không bật được lửa nữa."},
          {"jp":"ぐあい","kanji":"具合","pos":"n","vi":"Trạng thái, tình hình (máy móc, sức khỏe)","icon":"⚙️","img":"l46_g3_w2","ex_jp":"ガスレンジの<ruby>具合<rt>ぐあい</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>いので、<ruby>見<rt>み</rt></ruby>ていただけませんか。","ex_vi":"Tình trạng bếp ga không tốt nên anh/chị xem giúp tôi được không ạ?"},
          {"jp":"むかいます","kanji":"向かいます","pos":"v","vi":"Hướng đến, đang trên đường đến","icon":"🚶","img":"l46_g3_w3","ex_jp":"<ruby>担当<rt>たんとう</rt></ruby>の<ruby>者<rt>もの</rt></ruby>が<ruby>今<rt>いま</rt></ruby>そちらへ<ruby>向<rt>む</rt></ruby>かっているところです。","ex_vi":"Nhân viên phụ trách hiện đang trên đường đến chỗ anh/chị ạ."}
        ]
      },
      {
        name: "Đọc hiểu: May mắn & Sự cố trong nhà",
        icon: "🍀",
        desc: "May mắn/gặp may, sàn nhà, ngã/té, chuông cửa",
        words: [
          {"jp":"ついています","kanji":"","pos":"v","vi":"May mắn, gặp may (～ていません: xui xẻo)","icon":"🍀","img":"l46_g4_w0","ex_jp":"<ruby>今日<rt>きょう</rt></ruby>は<ruby>財布<rt>さいふ</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れて、<ruby>本当<rt>ほんとう</rt></ruby>についていません。","ex_vi":"Hôm nay tôi quên ví, đúng là xui xẻo thật."},
          {"jp":"ゆか","kanji":"床","pos":"n","vi":"Sàn nhà","icon":"🪵","img":"l46_g4_w1","ex_jp":"<ruby>床<rt>ゆか</rt></ruby>がぬれているので、<ruby>滑<rt>すべ</rt></ruby>らないように<ruby>気<rt>き</rt></ruby>をつけてください。","ex_vi":"Sàn nhà đang ướt nên xin hãy cẩn thận kẻo trượt chân."},
          {"jp":"ころびます","kanji":"転びます","pos":"v","vi":"Ngã, té","icon":"💫","img":"l46_g4_w2","ex_jp":"<ruby>急<rt>いそ</rt></ruby>いで<ruby>走<rt>はし</rt></ruby>ったとき、<ruby>階段<rt>かいだん</rt></ruby>で<ruby>転<rt>ころ</rt></ruby>んでしまいました。","ex_vi":"Lúc chạy vội tôi đã lỡ bị ngã ở cầu thang."},
          {"jp":"ベル","kanji":"","pos":"n","vi":"Chuông cửa, chuông báo","icon":"🔔","img":"l46_g4_w3","ex_jp":"<ruby>玄関<rt>げんかん</rt></ruby>のベルが<ruby>鳴<rt>な</rt></ruby>ったので、ドアを<ruby>開<rt>あ</rt></ruby>けました。","ex_vi":"Vì chuông cửa ở lối vào kêu nên tôi đã ra mở cửa."}
        ]
      },
      {
        name: "Đọc hiểu: Chuông reo & Trình tự sự việc",
        icon: "📋",
        desc: "Reng/kêu, vội vàng/hốt hoảng, theo thứ tự/lần lượt, sự việc",
        words: [
          {"jp":"なります","kanji":"鳴ります","pos":"v","vi":"Reng, kêu (chuông, điện thoại)","icon":"🔊","img":"l46_g5_w0","ex_jp":"<ruby>朝<rt>あさ</rt></ruby><ruby>6時<rt>ろくじ</rt></ruby>に<ruby>目覚<rt>めざ</rt></ruby>まし<ruby>時計<rt>どけい</rt></ruby>が<ruby>鳴<rt>な</rt></ruby>ります。","ex_vi":"Đồng hồ báo thức kêu lúc 6 giờ sáng."},
          {"jp":"あわてて","kanji":"慌てて","pos":"adv","vi":"Vội vàng, hốt hoảng","icon":"🏃","img":"l46_g5_w1","ex_jp":"<ruby>寝坊<rt>ねぼう</rt></ruby>したので、<ruby>慌<rt>あわ</rt></ruby>てて<ruby>家<rt>いえ</rt></ruby>を<ruby>出<rt>で</rt></ruby>ました。","ex_vi":"Vì ngủ quên nên tôi đã vội vàng ra khỏi nhà."},
          {"jp":"じゅんばんに","kanji":"順番に","pos":"adv","vi":"Theo thứ tự, lần lượt","icon":"🔢","img":"l46_g5_w2","ex_jp":"<ruby>受付<rt>うけつけ</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>順番<rt>じゅんばん</rt></ruby>に<ruby>並<rt>なら</rt></ruby>んでください。","ex_vi":"Xin hãy xếp hàng lần lượt trước quầy lễ tân."},
          {"jp":"できごと","kanji":"出来事","pos":"n","vi":"Sự việc, chuyện xảy ra","icon":"📰","img":"l46_g5_w3","ex_jp":"<ruby>今日<rt>きょう</rt></ruby>あったうれしい<ruby>出来事<rt>できごと</rt></ruby>を<ruby>日記<rt>にっき</rt></ruby>に<ruby>書<rt>か</rt></ruby>きました。","ex_vi":"Tôi đã viết vào nhật ký sự việc vui xảy ra hôm nay."}
        ]
      }
    ],
    expressions: [
      {"jp":"今（いま）いいですか。","vi":"Bây giờ nói chuyện một chút có được không ạ?","note":"Câu mở lời lịch sự trước khi bắt chuyện, hỏi việc hoặc gọi điện trao đổi."},
      {"jp":"申し訳（もうしわけ）ありません。","vi":"Thành thật xin lỗi. / Tôi vô cùng xin lỗi.","note":"Cách xin lỗi trang trọng (cao hơn すみません), thường dùng trong công việc và dịch vụ khách hàng."},
      {"jp":"どちら様（さま）でしょうか。","vi":"Xin hỏi ai đấy ạ? / Ai đang gọi đấy ạ?","note":"Cách hỏi tên người đối diện cực kỳ lịch sự qua điện thoại hoặc khi có khách gõ cửa."},
      {"jp":"お待（ま）たせしました。","vi":"Xin lỗi vì đã để anh/chị phải đợi.","note":"Câu cửa miệng lịch sự khi đến gặp khách, giao hàng hoặc quay lại sau khi để ai đó chờ."},
      {"jp":"Vるところ / Vているところ / Vたところ & Vたばかり / ～はず","vi":"Trọng tâm ngữ pháp Bài 46","note":"～ところ diễn tả đúng thời điểm (sắp / đang / vừa mới xong); Vたばかり nhấn mạnh cảm giác mới làm chưa lâu; ～はず diễn tả suy đoán có căn cứ chắc chắn."}
    ],
    quiz: [
      {"q":"Khi muốn nói 「Xe buýt vừa mới xuất phát đúng lúc này xong」, dùng động từ nào?","opts":["届きました","出ました","渡しました","向かいました"],"ans":1},
      {"q":"Từ 「留守（るす）」 có nghĩa là gì?","opts":["Đi vắng, vắng nhà","Chuyển phát tận nhà","Nguyên nhân sự cố","Trạng thái máy móc"],"ans":0},
      {"q":"Khi bánh mì 「tự nó được nướng chín」, ta dùng động từ nào?","opts":["焼きます","焼けます","鳴ります","転びます"],"ans":1},
      {"q":"Câu nói lịch sự 「どちら様でしょうか」 trong hội thoại điện thoại nghĩa là gì?","opts":["Bây giờ anh/chị có rảnh không?","Xin lỗi vì đã để anh/chị phải đợi","Xin hỏi ai đang gọi đấy ạ?","Thành thật xin lỗi quý khách"],"ans":2},
      {"q":"Phó từ 「慌てて（あわてて）」 có nghĩa là gì?","opts":["Vừa đúng, đúng lúc","Theo thứ tự, lần lượt","Vừa mới tức thì","Vội vàng, hốt hoảng"],"ans":3},
      {"q":"Từ 「出来事（できごと）」 trong bài Đọc hiểu Bài 46 mang nghĩa nào?","opts":["Sàn nhà","Chuông cửa","Sự việc, chuyện xảy ra","Dịch vụ chuyển phát"],"ans":2}
    ]
  },
  {
    num: 47,
    title_jp: "第47課・ことば",
    title_vi: "Bài 47: Nghe nói (~そうです) / Hình như (~ようです), Khoa học & Tình yêu",
    theme: {"accent":"#7C3AED","accent2":"#EC4899","bg":"#F5F3FF","soft":"#EDE9FE"},
    groups: [
      {
        name: "Động từ Tự nhiên, Con người & Cảm giác",
        icon: "🌬️",
        desc: "Gió thổi, rác cháy, qua đời, tụ họp, chia tay, có âm thanh / vị / mùi",
        words: [
          {"jp":"ふきます","kanji":"吹きます [風が～]","pos":"v","vi":"Thổi [gió ~]","icon":"🌬️","img":"l47_g0_w0","ex_jp":"<ruby>天気<rt>てんき</rt></ruby><ruby>予報<rt>よほう</rt></ruby>によると、<ruby>明日<rt>あした</rt></ruby>は<ruby>強<rt>つよ</rt></ruby>い<ruby>風<rt>かぜ</rt></ruby>が<ruby>吹<rt>ふ</rt></ruby>くそうです。","ex_vi":"Theo dự báo thời tiết, nghe nói ngày mai gió sẽ thổi mạnh."},
          {"jp":"もえます","kanji":"燃えます [ごみが～]","pos":"v","vi":"Cháy [rác ~]","icon":"🔥","img":"l47_g0_w1","ex_jp":"この<ruby>紙<rt>かみ</rt></ruby>はよく<ruby>燃<rt>も</rt></ruby>えるごみに<ruby>入<rt>い</rt></ruby>れてください。","ex_vi":"Xin hãy bỏ tờ giấy này vào loại rác cháy được."},
          {"jp":"なくなります","kanji":"亡くなります","pos":"v","vi":"Qua đời, mất (cách nói lịch sự)","icon":"🕊️","img":"l47_g0_w2","ex_jp":"<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>小説家<rt>しょうせつか</rt></ruby>が<ruby>昨日<rt>きのう</rt></ruby><ruby>亡<rt>な</rt></ruby>くなったそうです。","ex_vi":"Nghe nói vị tiểu thuyết gia nổi tiếng đã qua đời hôm qua."},
          {"jp":"あつまります","kanji":"集まります [人が～]","pos":"v","vi":"Tập trung, tụ họp [người ~]","icon":"👥","img":"l47_g0_w3","ex_jp":"<ruby>駅前<rt>えきまえ</rt></ruby>に<ruby>大勢<rt>おおぜい</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が<ruby>集<rt>あつ</rt></ruby>まっています。","ex_vi":"Rất đông người đang tập trung trước nhà ga."},
          {"jp":"わかれます","kanji":"別れます [人が～]","pos":"v","vi":"Chia tay, rời nhau [người ~]","icon":"💔","img":"l47_g0_w4","ex_jp":"<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>恋人<rt>こいびと</rt></ruby>と<ruby>別<rt>わか</rt></ruby>れたようです。","ex_vi":"Hình như cô ấy đã chia tay người yêu rồi."},
          {"jp":"します","kanji":"します [音・声 / 味 / においが～]","pos":"v","vi":"Có [âm thanh / tiếng], [vị], [mùi]","icon":"👃","img":"l47_g0_w5","ex_jp":"<ruby>台所<rt>だいどころ</rt></ruby>からおいしそうなにおいがします。","ex_vi":"Từ nhà bếp tỏa ra mùi có vẻ rất ngon."}
        ]
      },
      {
        name: "Tính từ & Nghiên cứu, Dữ liệu",
        icon: "🧪",
        desc: "Nghiêm khắc, tồi tệ, đáng sợ, thí nghiệm, dữ liệu, dân số",
        words: [
          {"jp":"きびしい","kanji":"厳しい","pos":"adj","vi":"Nghiêm, nghiêm khắc, nghiêm ngặt","icon":"📏","img":"l47_g1_w0","ex_jp":"あの<ruby>先生<rt>せんせい</rt></ruby>はテストの<ruby>採点<rt>さいてん</rt></ruby>がとても<ruby>厳<rt>きび</rt></ruby>しいそうです。","ex_vi":"Nghe nói thầy giáo đó chấm điểm bài kiểm tra rất nghiêm khắc."},
          {"jp":"ひどい","kanji":"","pos":"adj","vi":"Tồi tệ, khủng khiếp, quá đáng","icon":"⛈️","img":"l47_g1_w1","ex_jp":"<ruby>昨日<rt>きのう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>はひどい<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>りました。","ex_vi":"Đêm qua đã có một trận mưa khủng khiếp."},
          {"jp":"こわい","kanji":"怖い","pos":"adj","vi":"Sợ, đáng sợ, khiếp","icon":"👻","img":"l47_g1_w2","ex_jp":"<ruby>夜<rt>よる</rt></ruby>ひとりで<ruby>怖<rt>こわ</rt></ruby>い<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>るのはいやです。","ex_vi":"Tôi không thích xem phim kinh dị một mình vào ban đêm."},
          {"jp":"じっけん","kanji":"実験","pos":"n","vi":"Thí nghiệm, thực nghiệm","icon":"🧪","img":"l47_g1_w3","ex_jp":"<ruby>大学<rt>だいがく</rt></ruby>の<ruby>研究室<rt>けんきゅうしつ</rt></ruby>で<ruby>毎日<rt>まいにち</rt></ruby><ruby>実験<rt>じっけん</rt></ruby>をしています。","ex_vi":"Tôi làm thí nghiệm mỗi ngày ở phòng nghiên cứu của trường đại học."},
          {"jp":"データ","kanji":"","pos":"n","vi":"Dữ liệu, số liệu","icon":"📊","img":"l47_g1_w4","ex_jp":"このデータによると、<ruby>日本<rt>にほん</rt></ruby>の<ruby>夏<rt>なつ</rt></ruby>は<ruby>年々<rt>ねんねん</rt></ruby><ruby>暑<rt>あつ</rt></ruby>くなっています。","ex_vi":"Theo số liệu này, mùa hè ở Nhật ngày càng nóng lên qua từng năm."},
          {"jp":"じんこう","kanji":"人口","pos":"n","vi":"Dân số","icon":"🌍","img":"l47_g1_w5","ex_jp":"ニュースによると、この<ruby>町<rt>まち</rt></ruby>の<ruby>人口<rt>じんこう</rt></ruby>は<ruby>増<rt>ふ</rt></ruby>えているそうです。","ex_vi":"Theo tin tức, nghe nói dân số của thị trấn này đang tăng lên."}
        ]
      },
      {
        name: "Mùi hương, Ngành học & Xe khẩn cấp",
        icon: "🔬",
        desc: "Mùi, khoa học, y học, văn học, xe cảnh sát, xe cấp cứu",
        words: [
          {"jp":"におい","kanji":"","pos":"n","vi":"Mùi, mùi hương","icon":"🌸","img":"l47_g2_w0","ex_jp":"<ruby>部屋<rt>へや</rt></ruby>の<ruby>中<rt>なか</rt></ruby>でいい<ruby>花<rt>はな</rt></ruby>のにおいがしますね。","ex_vi":"Trong phòng có mùi hoa thơm quá nhỉ."},
          {"jp":"かがく","kanji":"科学","pos":"n","vi":"Khoa học","icon":"🔬","img":"l47_g2_w1","ex_jp":"<ruby>兄<rt>あに</rt></ruby>は<ruby>大学<rt>だいがく</rt></ruby>で<ruby>科学<rt>かがく</rt></ruby>を<ruby>研究<rt>けんきゅう</rt></ruby>しています。","ex_vi":"Anh trai tôi đang nghiên cứu khoa học ở trường đại học."},
          {"jp":"いがく","kanji":"医学","pos":"n","vi":"Y học","icon":"🩺","img":"l47_g2_w2","ex_jp":"<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>医者<rt>いしゃ</rt></ruby>になるために<ruby>医学<rt>いがく</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>しています。","ex_vi":"Cô ấy đang học y học để trở thành bác sĩ."},
          {"jp":"ぶんがく","kanji":"文学","pos":"n","vi":"Văn học","icon":"📚","img":"l47_g2_w3","ex_jp":"わたしは<ruby>日本<rt>にほん</rt></ruby>の<ruby>文学<rt>ぶんがく</rt></ruby>に<ruby>興味<rt>きょうみ</rt></ruby>があります。","ex_vi":"Tôi có hứng thú với văn học Nhật Bản."},
          {"jp":"パトカー","kanji":"","pos":"n","vi":"Xe cảnh sát","icon":"🚓","img":"l47_g2_w4","ex_jp":"<ruby>外<rt>そと</rt></ruby>でパトカーの<ruby>音<rt>おと</rt></ruby>がします。<ruby>事故<rt>じこ</rt></ruby>があったようです。","ex_vi":"Bên ngoài có tiếng xe cảnh sát. Hình như đã xảy ra tai nạn."},
          {"jp":"きゅうきゅうしゃ","kanji":"救急車","pos":"n","vi":"Xe cấp cứu","icon":"🚑","img":"l47_g2_w5","ex_jp":"<ruby>急<rt>きゅう</rt></ruby>に<ruby>具合<rt>ぐあい</rt></ruby>が<ruby>悪<rt>わる</rt></ruby>くなったので、<ruby>救急車<rt>きゅうきゅうしゃ</rt></ruby>を<ruby>呼<rt>よ</rt></ruby>びました。","ex_vi":"Vì đột nhiên thấy không khỏe nên tôi đã gọi xe cấp cứu."}
        ]
      },
      {
        name: "Ý kiến, Lãnh đạo & Nguồn thông tin",
        icon: "🏛️",
        desc: "Tán thành, phản đối, tổng thống, theo ~ (nguồn tin)",
        words: [
          {"jp":"さんせい","kanji":"賛成","pos":"n","vi":"Tán thành, đồng ý","icon":"👍","img":"l47_g3_w0","ex_jp":"みんなその<ruby>計画<rt>けいかく</rt></ruby>に<ruby>賛成<rt>さんせい</rt></ruby>しました。","ex_vi":"Mọi người đều đã tán thành kế hoạch đó."},
          {"jp":"はんたい","kanji":"反対","pos":"n","vi":"Phản đối","icon":"👎","img":"l47_g3_w1","ex_jp":"その<ruby>意見<rt>いけん</rt></ruby>には<ruby>反対<rt>はんたい</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いようです。","ex_vi":"Hình như có nhiều người phản đối ý kiến đó."},
          {"jp":"だいとうりょう","kanji":"大統領","pos":"n","vi":"Tổng thống","icon":"🏛️","img":"l47_g3_w2","ex_jp":"<ruby>新聞<rt>しんぶん</rt></ruby>によると、<ruby>来月<rt>らいげつ</rt></ruby><ruby>大統領<rt>だいとうりょう</rt></ruby>が<ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>く</rt></ruby>るそうです。","ex_vi":"Theo báo chí, nghe nói tháng sau Tổng thống sẽ đến Nhật Bản."},
          {"jp":"～によると","kanji":"","pos":"adv","vi":"Theo ~ (biểu thị nguồn thông tin)","icon":"📰","img":"l47_g3_w3","ex_jp":"<ruby>天気<rt>てんき</rt></ruby><ruby>予報<rt>よほう</rt></ruby>によると、<ruby>午後<rt>ごご</rt></ruby>から<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>るそうです。","ex_vi":"Theo dự báo thời tiết, nghe nói từ chiều trời sẽ mưa."}
        ]
      },
      {
        name: "Hội thoại: Tình yêu & Đính hôn",
        icon: "💍",
        desc: "Đính hôn, hình như/có vẻ là, người yêu, đối phương, quen biết làm quen",
        words: [
          {"jp":"こんやくします","kanji":"婚約します","pos":"v","vi":"Đính hôn","icon":"💍","img":"l47_g4_w0","ex_jp":"<ruby>山田<rt>やまだ</rt></ruby>さんは<ruby>来年<rt>らいねん</rt></ruby><ruby>結婚<rt>けっこん</rt></ruby>するために<ruby>婚約<rt>こんやく</rt></ruby>したそうです。","ex_vi":"Nghe nói anh Yamada đã đính hôn để năm sau kết hôn."},
          {"jp":"どうも","kanji":"","pos":"adv","vi":"Hình như, có vẻ như là, có lẽ là","icon":"🤔","img":"l47_g4_w1","ex_jp":"どうも<ruby>外<rt>そと</rt></ruby>は<ruby>寒<rt>さむ</rt></ruby>いようですね。","ex_vi":"Hình như bên ngoài trời lạnh lắm thì phải."},
          {"jp":"こいびと","kanji":"恋人","pos":"n","vi":"Người yêu","icon":"💑","img":"l47_g4_w2","ex_jp":"ミラーさんにきれいな<ruby>恋人<rt>こいびと</rt></ruby>ができたそうです。","ex_vi":"Nghe nói anh Miller vừa có người yêu xinh đẹp."},
          {"jp":"あいて","kanji":"相手","pos":"n","vi":"Đối phương, đối tác, người kia","icon":"🤝","img":"l47_g4_w3","ex_jp":"<ruby>婚約<rt>こんやく</rt></ruby>の<ruby>相手<rt>あいて</rt></ruby>はどんな<ruby>人<rt>ひと</rt></ruby>ですか。","ex_vi":"Người đính hôn cùng (đối phương) là người như thế nào vậy?"},
          {"jp":"しりあいます","kanji":"知り合います","pos":"v","vi":"Gặp gỡ, quen biết làm quen","icon":"✨","img":"l47_g4_w4","ex_jp":"<ruby>二<rt>ふた</rt></ruby><ruby>人<rt>り</rt></ruby>は<ruby>友達<rt>ともだち</rt></ruby>のパーティーで<ruby>知<rt>し</rt></ruby>り<ruby>合<rt>あ</rt></ruby>ったそうです。","ex_vi":"Nghe nói hai người đã quen biết nhau ở bữa tiệc của bạn."}
        ]
      },
      {
        name: "Đọc hiểu: Đời sống & Giới tính",
        icon: "💄",
        desc: "Trang điểm, chăm sóc, nữ giới, nam giới",
        words: [
          {"jp":"けしょう","kanji":"化粧","pos":"n","vi":"Sự trang điểm (～をします: trang điểm)","icon":"💄","img":"l47_g5_w0","ex_jp":"<ruby>母<rt>はは</rt></ruby>は<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>10分<rt>じゅっぷん</rt></ruby>ぐらい<ruby>化粧<rt>けしょう</rt></ruby>をします。","ex_vi":"Mỗi sáng mẹ tôi trang điểm khoảng 10 phút."},
          {"jp":"せわをします","kanji":"世話をします","pos":"v","vi":"Chăm sóc, giúp đỡ","icon":"🌱","img":"l47_g5_w1","ex_jp":"<ruby>祖母<rt>そぼ</rt></ruby>は<ruby>毎日<rt>まいにち</rt></ruby><ruby>庭<rt>にわ</rt></ruby>の<ruby>花<rt>はな</rt></ruby>や<ruby>犬<rt>いぬ</rt></ruby>の<ruby>世話<rt>せわ</rt></ruby>をしています。","ex_vi":"Bà tôi ngày nào cũng chăm sóc hoa trong vườn và chú chó."},
          {"jp":"じょせい","kanji":"女性","pos":"n","vi":"Nữ giới, phụ nữ","icon":"👩","img":"l47_g5_w2","ex_jp":"この<ruby>会社<rt>かいしゃ</rt></ruby>には<ruby>元気<rt>げんき</rt></ruby>な<ruby>女性<rt>じょせい</rt></ruby>の<ruby>社員<rt>しゃいん</rt></ruby>が<ruby>多<rt>おお</rt></ruby>いです。","ex_vi":"Công ty này có nhiều nhân viên nữ rất năng động."},
          {"jp":"だんせい","kanji":"男性","pos":"n","vi":"Nam giới, đàn ông","icon":"👨","img":"l47_g5_w3","ex_jp":"<ruby>最近<rt>さいきん</rt></ruby>は<ruby>料理<rt>りょうり</rt></ruby>が<ruby>好<rt>す</rt></ruby>きな<ruby>男性<rt>だんせい</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えているそうです。","ex_vi":"Nghe nói gần đây nam giới thích nấu ăn đang tăng lên."}
        ]
      },
      {
        name: "Đọc hiểu: Tuổi thọ, Lý do & Quan hệ",
        icon: "🌿",
        desc: "Sống lâu/trường thọ, lý do, mối quan hệ",
        words: [
          {"jp":"ながいき","kanji":"長生き","pos":"n","vi":"Sống lâu, trường thọ (～します)","icon":"🐢","img":"l47_g6_w0","ex_jp":"データによると、<ruby>女性<rt>じょせい</rt></ruby>のほうが<ruby>男性<rt>だんせい</rt></ruby>より<ruby>長生<rt>ながい</rt></ruby>きするそうです。","ex_vi":"Theo số liệu, nghe nói phụ nữ sống lâu hơn nam giới."},
          {"jp":"りゆう","kanji":"理由","pos":"n","vi":"Lý do","icon":"💡","img":"l47_g6_w1","ex_jp":"なぜ<ruby>女性<rt>じょせい</rt></ruby>が<ruby>長生<rt>ながい</rt></ruby>きするのか、<ruby>理由<rt>りゆう</rt></ruby>を<ruby>調<rt>しら</rt></ruby>べています。","ex_vi":"Tôi đang tìm hiểu lý do tại sao phụ nữ lại sống lâu hơn."},
          {"jp":"かんけい","kanji":"関係","pos":"n","vi":"Mối quan hệ, sự liên quan","icon":"🔗","img":"l47_g6_w2","ex_jp":"<ruby>運動<rt>うんどう</rt></ruby>と<ruby>健康<rt>けんこう</rt></ruby>には<ruby>深<rt>ふか</rt></ruby>い<ruby>関係<rt>かんけい</rt></ruby>があるようです。","ex_vi":"Hình như giữa vận động và sức khỏe có mối quan hệ sâu sắc."}
        ]
      }
    ],
    expressions: [
      {"jp":"～によると、…そうです。","vi":"Theo ~ thì nghe nói là...","note":"Cấu trúc truyền đạt lại thông tin nghe được từ nguồn cụ thể (báo chí, dự báo thời tiết, số liệu...). Đi với Thể thông thường."},
      {"jp":"どうも ～ようです。","vi":"Hình như / Có vẻ như là...","note":"Diễn tả phán đoán chủ quan dựa trên giác quan (nhìn, nghe, ngửi) hoặc suy luận. Phó từ どうも hay đi kèm để tăng sắc thái phỏng đoán."},
      {"jp":"音（おと）・声（こえ）・味（あじ）・においがします","vi":"Có âm thanh / giọng nói / vị / mùi...","note":"Cách diễn đạt đặc trưng bằng trợ từ が + します khi cảm nhận bằng giác quan."},
      {"jp":"お相手（あいて）はどんな方（かた）ですか。","vi":"Đối phương (người ấy) là người như thế nào vậy?","note":"Câu hỏi lịch sự khi nghe tin ai đó đính hôn hoặc có người yêu trong bài Hội thoại Bài 47."},
      {"jp":"「どうして女性（じょせい）のほうが長生（ながい）きするのか」","vi":"Chủ đề bài Đọc hiểu Bài 47","note":"Bài đọc thú vị bàn về mối quan hệ giữa trang điểm, chăm sóc người khác và lý do phụ nữ thường sống thọ hơn nam giới."}
    ],
    quiz: [
      {"q":"Muốn nói 「Theo dự báo thời tiết, nghe nói ngày mai trời mưa」, ta dùng cấu trúc nào?","opts":["天気予報によると、雨が降るようです","天気予報によると、雨が降るそうです","天気予報について、雨が降るそうです","天気予報によって、雨が降るはずです"],"ans":1},
      {"q":"Khi cảm nhận 「từ nhà bếp có mùi thơm」, ta dùng động từ nào với trợ từ が?","opts":["においがあります","においがします","においが吹きます","においが燃えます"],"ans":1},
      {"q":"Từ 「婚約します（こんやくします）」 trong bài Hội thoại có nghĩa là gì?","opts":["Chia tay","Làm quen","Đính hôn","Chăm sóc"],"ans":2},
      {"q":"Cặp từ trái nghĩa của 「賛成（さんせい - Tán thành）」 là từ nào?","opts":["実験（じっけん）","反対（はんたい）","関係（かんけい）","理由（りゆう）"],"ans":1},
      {"q":"Từ 「救急車（きゅうきゅうしゃ）」 chỉ phương tiện nào?","opts":["Xe cảnh sát","Xe cứu hỏa","Xe cấp cứu","Xe buýt tốc hành"],"ans":2},
      {"q":"Từ 「長生き（ながいき）」 trong bài Đọc hiểu Bài 47 mang nghĩa nào?","opts":["Trang điểm","Sống lâu, trường thọ","Nghiêm khắc","Dân số"],"ans":1}
    ]
  },
  {
    num: 48,
    title_jp: "第48課・ことば",
    title_vi: "Bài 48: Thể Sai Khiến (～させます), Học Tập & Giáo Dục Trẻ Em",
    theme: {"accent":"#2563EB","accent2":"#F59E0B","bg":"#EFF6FF","soft":"#DBEAFE"},
    groups: [
      {
        name: "Động từ & Cảm xúc",
        icon: "📦",
        desc: "Cho xuống/hạ xuống, gửi đến/chuyển đến, chăm sóc, ghi âm, ngán/không thích",
        words: [
          {"jp":"おろします","kanji":"降ろします・下ろします","pos":"v","vi":"Cho xuống, hạ xuống","icon":"📦","img":"l48_g0_w0","ex_jp":"<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>降<rt>お</rt></ruby>ろしますので、しばらくここに<ruby>車<rt>くるま</rt></ruby>を<ruby>止<rt>と</rt></ruby>めさせていただけませんか。","ex_vi":"Vì tôi cần hạ hành lý xuống nên xin phép cho tôi đỗ xe ở đây một lát được không ạ?"},
          {"jp":"とどけます","kanji":"届けます","pos":"v","vi":"Gửi đến, chuyển đến","icon":"🎁","img":"l48_g0_w1","ex_jp":"<ruby>部長<rt>ぶちょう</rt></ruby>は<ruby>田中<rt>たなか</rt></ruby>さんに<ruby>書類<rt>しょるい</rt></ruby>を<ruby>届<rt>とど</rt></ruby>けさせました。","ex_vi":"Trưởng phòng đã bảo anh Tanaka chuyển tài liệu đến."},
          {"jp":"せわをします","kanji":"世話をします","pos":"v","vi":"Chăm sóc","icon":"🐶","img":"l48_g0_w2","ex_jp":"うちでは<ruby>小学生<rt>しょうがくせい</rt></ruby>の<ruby>息子<rt>むすこ</rt></ruby>に<ruby>犬<rt>いぬ</rt></ruby>の<ruby>世話<rt>せわ</rt></ruby>をさせています。","ex_vi":"Ở nhà tôi cho cậu con trai học tiểu học chăm sóc chú chó."},
          {"jp":"ろくおんします","kanji":"録音します","pos":"v","vi":"Ghi âm","icon":"🎙️","img":"l48_g0_w3","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>の<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>録音<rt>ろくおん</rt></ruby>させていただけませんか。","ex_vi":"Thầy/cô có thể cho phép em ghi âm tiếng Nhật của thầy/cô được không ạ?"},
          {"jp":"いや[な]","kanji":"嫌[な]","pos":"adj","vi":"Ngán, không thích, ghét","icon":"🙅","img":"l48_g0_w4","ex_jp":"<ruby>子<rt>こ</rt></ruby>どもが<ruby>嫌<rt>いや</rt></ruby>なことを<ruby>無理<rt>むり</rt></ruby>にさせてはいけません。","ex_vi":"Không nên ép trẻ làm những việc mà chúng không thích."}
        ]
      },
      {
        name: "Học tập, Tài liệu & Thời gian",
        icon: "🏫",
        desc: "Cơ sở học thêm, học sinh, kẹp tài liệu, tự do, trong ~ (khoảng thời gian)",
        words: [
          {"jp":"じゅく","kanji":"塾","pos":"n","vi":"Cơ sở học thêm, lớp học thêm","icon":"🏫","img":"l48_g1_w0","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>では<ruby>多<rt>おお</rt></ruby>くの<ruby>親<rt>おや</rt></ruby>が<ruby>子<rt>こ</rt></ruby>どもを<ruby>塾<rt>じゅく</rt></ruby>へ<ruby>通<rt>かよ</rt></ruby>わせています。","ex_vi":"Ở Nhật có nhiều bố mẹ cho con đi học thêm ở các cơ sở luyện thi."},
          {"jp":"せいと","kanji":"生徒","pos":"n","vi":"Học sinh, học trò","icon":"🎒","img":"l48_g1_w1","ex_jp":"あの<ruby>先生<rt>せんせい</rt></ruby>は<ruby>生徒<rt>せいと</rt></ruby>に<ruby>自由<rt>じゆう</rt></ruby>に<ruby>意見<rt>いけん</rt></ruby>を<ruby>言<rt>い</rt></ruby>わせます。","ex_vi":"Thầy giáo đó cho phép học sinh tự do phát biểu ý kiến."},
          {"jp":"ファイル","kanji":"","pos":"n","vi":"Kẹp tài liệu, file tài liệu","icon":"🗂️","img":"l48_g1_w2","ex_jp":"<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>資料<rt>しりょう</rt></ruby>は<ruby>全部<rt>ぜんぶ</rt></ruby>このファイルに<ruby>入<rt>い</rt></ruby>れてあります。","ex_vi":"Tài liệu cuộc họp đều đã được cho vào trong kẹp tài liệu này."},
          {"jp":"じゆうに","kanji":"自由に","pos":"adv","vi":"Tự do, thoải mái","icon":"🕊️","img":"l48_g1_w3","ex_jp":"<ruby>休日<rt>きゅうじつ</rt></ruby>は<ruby>子<rt>こ</rt></ruby>どもたちを<ruby>外<rt>そと</rt></ruby>で<ruby>自由<rt>じゆう</rt></ruby>に<ruby>遊<rt>あそ</rt></ruby>ばせます。","ex_vi":"Ngày nghỉ tôi để bọn trẻ chơi đùa tự do ở bên ngoài."},
          {"jp":"～かん","kanji":"～間","pos":"n","vi":"Trong ~ (chỉ khoảng thời gian)","icon":"⏳","img":"l48_g1_w4","ex_jp":"<ruby>夏休<rt>なつやす</rt></ruby>みに<ruby>1週間<rt>いっしゅうかん</rt></ruby><ruby>休<rt>やす</rt></ruby>ませていただけませんか。","ex_vi":"Vào kỳ nghỉ hè, anh/chị có thể cho tôi nghỉ trong 1 tuần được không ạ?"}
        ]
      },
      {
        name: "Hội thoại: Công việc & Tận hưởng",
        icon: "💼",
        desc: "Kinh doanh/bán hàng, trước thời điểm đó, vui thích/tận hưởng",
        words: [
          {"jp":"えいぎょう","kanji":"営業","pos":"n","vi":"Kinh doanh, bán hàng","icon":"💼","img":"l48_g2_w0","ex_jp":"わたしは<ruby>会社<rt>かいしゃ</rt></ruby>で<ruby>営業<rt>えいぎょう</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>をしています。","ex_vi":"Tôi làm công việc kinh doanh (bán hàng) ở công ty."},
          {"jp":"それまでに","kanji":"","pos":"adv","vi":"Trước thời điểm đó","icon":"📅","img":"l48_g2_w1","ex_jp":"<ruby>来週<rt>らいしゅう</rt></ruby>から<ruby>旅行<rt>りょこう</rt></ruby>ですので、それまでに<ruby>仕事<rt>しごと</rt></ruby>を<ruby>終<rt>お</rt></ruby>わらせます。","ex_vi":"Từ tuần sau tôi đi du lịch nên sẽ hoàn thành công việc trước thời điểm đó."},
          {"jp":"たのしみます","kanji":"楽しみます","pos":"v","vi":"Vui, vui thích, tận hưởng","icon":"🌸","img":"l48_g2_w2","ex_jp":"せっかくの<ruby>休<rt>やす</rt></ruby>みですから、ゆっくり<ruby>旅行<rt>りょこう</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しんできてください。","ex_vi":"Đã mất công có kỳ nghỉ nên hãy thong thả tận hưởng chuyến du lịch nhé."}
        ]
      },
      {
        name: "Đọc hiểu: Giáo dục & Trẻ em Nhật Bản",
        icon: "🖌️",
        desc: "Bố mẹ, học sinh tiểu học, ~ phần trăm, tiếp theo đó, học viết chữ bút lông, thông thường",
        words: [
          {"jp":"おや","kanji":"親","pos":"n","vi":"Bố mẹ, cha mẹ","icon":"👨‍👩‍👧","img":"l48_g3_w0","ex_jp":"<ruby>親<rt>おや</rt></ruby>は<ruby>子<rt>こ</rt></ruby>どもの<ruby>将来<rt>しょうらい</rt></ruby>をいつも<ruby>心配<rt>しんぱい</rt></ruby>しています。","ex_vi":"Bố mẹ luôn lo lắng cho tương lai của con cái."},
          {"jp":"しょうがくせい","kanji":"小学生","pos":"n","vi":"Học sinh tiểu học","icon":"🎒","img":"l48_g3_w1","ex_jp":"<ruby>最近<rt>さいきん</rt></ruby>の<ruby>小学生<rt>しょうがくせい</rt></ruby>は<ruby>毎日<rt>まいにち</rt></ruby>とても<ruby>忙<rt>いそが</rt></ruby>しいようです。","ex_vi":"Hình như học sinh tiểu học dạo này ngày nào cũng rất bận rộn."},
          {"jp":"～パーセント","kanji":"","pos":"n","vi":"～ phần trăm (%)","icon":"📊","img":"l48_g3_w2","ex_jp":"<ruby>調査<rt>ちょうさ</rt></ruby>によると、<ruby>小学生<rt>しょうがくせい</rt></ruby>の<ruby>約<rt>やく</rt></ruby>80パーセントが<ruby>習<rt>なら</rt></ruby>い<ruby>事<rt>ごと</rt></ruby>をしています。","ex_vi":"Theo khảo sát, khoảng 80 phần trăm học sinh tiểu học đang đi học năng khiếu."},
          {"jp":"そのつぎ","kanji":"その次","pos":"n","vi":"Tiếp theo đó, kế tiếp","icon":"➡️","img":"l48_g3_w3","ex_jp":"<ruby>一番<rt>いちばん</rt></ruby><ruby>人気<rt>にんき</rt></ruby>は<ruby>水泳<rt>すいえい</rt></ruby>で、その<ruby>次<rt>つぎ</rt></ruby>はピアノや<ruby>英語<rt>えいご</rt></ruby>です。","ex_vi":"Được yêu thích nhất là bơi lội, tiếp theo đó là piano và tiếng Anh."},
          {"jp":"しゅうじ","kanji":"習字","pos":"n","vi":"Học viết chữ bằng bút lông (thư pháp)","icon":"🖌️","img":"l48_g3_w4","ex_jp":"<ruby>娘<rt>むすめ</rt></ruby>は<ruby>毎週<rt>まいしゅう</rt></ruby><ruby>土曜日<rt>どようび</rt></ruby>に<ruby>習字<rt>しゅうじ</rt></ruby>を<ruby>習<rt>なら</rt></ruby>っています。","ex_vi":"Con gái tôi học viết chữ bằng bút lông vào thứ Bảy hàng tuần."},
          {"jp":"ふつうの","kanji":"普通の","pos":"adj","vi":"Thông thường, bình thường","icon":"👕","img":"l48_g3_w5","ex_jp":"<ruby>普通<rt>ふつう</rt></ruby>の<ruby>小学生<rt>しょうがくせい</rt></ruby>は<ruby>夕方<rt>ゆうがた</rt></ruby><ruby>5時<rt>ごじ</rt></ruby>ごろまで<ruby>外<rt>そと</rt></ruby>で<ruby>遊<rt>あそ</rt></ruby>びます。","ex_vi":"Học sinh tiểu học bình thường chơi ở ngoài đến khoảng 5 giờ chiều."}
        ]
      }
    ],
    expressions: [
      {"jp":"いいことですね。","vi":"Hay nhỉ. / Điều tốt đẹp quá nhỉ.","note":"Câu khen ngợi, bày tỏ sự tán đồng tích cực khi nghe ai đó kể về một thói quen tốt hoặc việc làm ý nghĩa."},
      {"jp":"お忙（いそが）しいですか。","vi":"Anh/chị có bận không ạ?","note":"Câu hỏi lịch sự (kính ngữ nhẹ với お) dùng khi nói chuyện với cấp trên hoặc người lớn tuổi trước khi nhờ vả hay xin phép."},
      {"jp":"かまいません。","vi":"Không sao đâu. / Không có vấn đề gì.","note":"Cách đồng ý lịch sự khi ai đó xin phép làm điều gì đó (ví dụ đáp lại mẫu ～させていただけませんか)."},
      {"jp":"V（さ）せます & V（さ）せていただけませんか","vi":"Trọng tâm ngữ pháp Bài 48 — Thể Sai Khiến","note":"N（người）を／に V（さ）せます diễn tả nghĩa bắt buộc hoặc cho phép ai làm gì; V（さ）せていただけませんか dùng để xin phép cực kỳ lịch sự (Xin hãy cho phép tôi làm...)."},
      {"jp":"「日本（にほん）の小学生（しょうがくせい）の習（なら）い事（ごと）」","vi":"Chủ đề bài Đọc hiểu Bài 48","note":"Bài đọc thống kê tỷ lệ phần trăm học sinh tiểu học Nhật Bản đi học thêm (塾) và học năng khiếu như bơi lội, đàn, viết chữ bút lông (習字)."}
    ],
    quiz: [
      {"q":"Muốn xin phép cực kỳ lịch sự 「Cho phép tôi nghỉ 5 ngày được không ạ?」, dùng mẫu câu nào?","opts":["5日間休んでください","5日間休ませていただけませんか","5日間休むつもりです","5日間休むそうです"],"ans":1},
      {"q":"Động từ 「降ろします（おろします）」 dùng trong tình huống nào sau đây?","opts":["Ghi âm bài giảng","Hạ hành lý từ trên xe xuống","Chăm sóc thú cưng","Tận hưởng kỳ nghỉ"],"ans":1},
      {"q":"Từ 「塾（じゅく）」 có nghĩa là gì?","opts":["Trường tiểu học","Học sinh","Cơ sở học thêm, lớp luyện thi","Lớp học viết chữ bút lông"],"ans":2},
      {"q":"Khi cấp trên nói 「かまいません」 để đáp lại lời xin nghỉ phép của bạn, câu đó nghĩa là gì?","opts":["Tôi đang rất bận","Không sao đâu, cứ làm đi","Phải xong trước lúc đó nhé","Thật là không thích chút nào"],"ans":1},
      {"q":"Từ 「習字（しゅうじ）」 trong bài Đọc hiểu Bài 48 chỉ hoạt động nào?","opts":["Kinh doanh, bán hàng","Ghi âm tiếng Nhật","Học viết chữ bằng bút lông","Sắp xếp kẹp tài liệu"],"ans":2},
      {"q":"Cụm từ 「それまでに」 trong hội thoại có nghĩa là gì?","opts":["Tiếp theo đó","Trong khoảng thời gian đó","Tự do, thoải mái","Trước thời điểm đó"],"ans":3}
    ]
  },
  {
    num: 49,
    title_jp: "第49課・ことば",
    title_vi: "Bài 49: Tôn Kính Ngữ (尊敬語), Giao Tiếp Trang Trọng & Nghiên Cứu Y Học",
    theme: {"accent":"#B45309","accent2":"#D97706","bg":"#FFFBEB","soft":"#FEF3C7"},
    groups: [
      {
        name: "Động từ Thường dùng (Hành động & Thời gian)",
        icon: "🏢",
        desc: "Sử dụng/tận dụng, làm việc ở công ty, ngồi vào ghế, trải qua thời gian",
        words: [
          {"jp":"りようします","kanji":"利用します","pos":"v","vi":"Sử dụng, tận dụng, dùng","icon":"🚇","img":"l49_g0_w0","ex_jp":"<ruby>毎日<rt>まいにち</rt></ruby>、<ruby>地下鉄<rt>ちかてつ</rt></ruby>を<ruby>利用<rt>りよう</rt></ruby>して<ruby>会社<rt>かいしゃ</rt></ruby>へ<ruby>通<rt>かよ</rt></ruby>っています。","ex_vi":"Mỗi ngày tôi đều sử dụng tàu điện ngầm để đi làm."},
          {"jp":"つとめます","kanji":"勤めます [会社に～]","pos":"v","vi":"Làm việc ở [công ty]","icon":"🏢","img":"l49_g0_w1","ex_jp":"<ruby>姉<rt>あね</rt></ruby>は<ruby>東京<rt>とうきょう</rt></ruby>の<ruby>銀行<rt>ぎんこう</rt></ruby>に<ruby>勤<rt>つと</rt></ruby>めています。","ex_vi":"Chị gái tôi đang làm việc ở một ngân hàng tại Tokyo."},
          {"jp":"かけます","kanji":"掛けます [いすに～]","pos":"v","vi":"Ngồi [vào ghế]","icon":"🪑","img":"l49_g0_w2","ex_jp":"どうぞ、こちらのいすにお<ruby>掛<rt>か</rt></ruby>けください。","ex_vi":"Xin mời quý khách ngồi vào chiếc ghế đằng này ạ."},
          {"jp":"すごします","kanji":"過ごします","pos":"v","vi":"Trải qua, tiêu (thời gian)","icon":"🍵","img":"l49_g0_w3","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>は<ruby>家族<rt>かぞく</rt></ruby>と<ruby>温泉<rt>おんせん</rt></ruby>でゆっくり<ruby>過<rt>す</rt></ruby>ごしました。","ex_vi":"Cuối tuần tôi đã trải qua thời gian thư thả cùng gia đình ở suối nước nóng."}
        ]
      },
      {
        name: "Động từ Tôn Kính Ngữ Đặc Biệt (尊敬語)",
        icon: "🙇",
        desc: "Ở/đi/đến, ăn/uống, nói, làm, xem/nhìn, biết (dạng tôn kính đặc biệt)",
        words: [
          {"jp":"いらっしゃいます","kanji":"","pos":"v","vi":"Ở, có, đi, đến (tôn kính của います・いきます・きます)","icon":"✨","img":"l49_g1_w0","ex_jp":"<ruby>社長<rt>しゃちょう</rt></ruby>は<ruby>今<rt>いま</rt></ruby>、<ruby>会議室<rt>かいぎしつ</rt></ruby>にいらっしゃいます。","ex_vi":"Giám đốc hiện đang ở trong phòng họp ạ."},
          {"jp":"めしあがります","kanji":"召し上がります","pos":"v","vi":"Ăn, uống (tôn kính của たべます・のみます)","icon":"🍱","img":"l49_g1_w1","ex_jp":"<ruby>部長<rt>ぶちょう</rt></ruby>、コーヒーをお<ruby>召<rt>め</rt></ruby>し<ruby>上<rt>あ</rt></ruby>がりになりますか。","ex_vi":"Trưởng phòng có dùng cà phê không ạ?"},
          {"jp":"おっしゃいます","kanji":"","pos":"v","vi":"Nói (tôn kính của いいます)","icon":"💬","img":"l49_g1_w2","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>は<ruby>明日<rt>あした</rt></ruby>テストがあるとおっしゃいました。","ex_vi":"Thầy giáo đã nói rằng ngày mai sẽ có bài kiểm tra."},
          {"jp":"なさいます","kanji":"","pos":"v","vi":"Làm (tôn kính của します)","icon":"⛳","img":"l49_g1_w3","ex_jp":"お<ruby>休<rt>やす</rt></ruby>みの<ruby>日<rt>ひ</rt></ruby>はいつも<ruby>何<rt>なに</rt></ruby>をなさいますか。","ex_vi":"Vào ngày nghỉ, ngài thường làm gì ạ?"},
          {"jp":"ごらんになります","kanji":"ご覧になります","pos":"v","vi":"Xem, nhìn (tôn kính của みます)","icon":"👀","img":"l49_g1_w4","ex_jp":"もうこの<ruby>資料<rt>しりょう</rt></ruby>をご<ruby>覧<rt>らん</rt></ruby>になりましたか。","ex_vi":"Ngài đã xem tập tài liệu này chưa ạ?"},
          {"jp":"ごぞんじです","kanji":"ご存じです","pos":"v","vi":"Biết (tôn kính của しっています)","icon":"💡","img":"l49_g1_w5","ex_jp":"ミラーさんの<ruby>住所<rt>じゅうしょ</rt></ruby>をご<ruby>存<rt>ぞん</rt></ruby>じですか。","ex_vi":"Ngài có biết địa chỉ của anh Miller không ạ?"}
        ]
      },
      {
        name: "Danh từ Giao tiếp, Địa điểm & Xưng hô",
        icon: "🏮",
        desc: "Chào hỏi, khách sạn kiểu Nhật, bến xe buýt, vợ người khác (kính ngữ), ngài/ông/bà",
        words: [
          {"jp":"あいさつ","kanji":"","pos":"n","vi":"Chào hỏi (～をします: chào hỏi)","icon":"🙇","img":"l49_g2_w0","ex_jp":"<ruby>朝<rt>あさ</rt></ruby>、<ruby>会社<rt>かいしゃ</rt></ruby>へ<ruby>来<rt>き</rt></ruby>たら<ruby>元気<rt>げんき</rt></ruby>にあいさつをします。","ex_vi":"Buổi sáng khi đến công ty, tôi chào hỏi thật vui vẻ."},
          {"jp":"りょかん","kanji":"旅館","pos":"n","vi":"Khách sạn kiểu Nhật (lữ quán)","icon":"🏮","img":"l49_g2_w1","ex_jp":"<ruby>京都<rt>きょうと</rt></ruby>の<ruby>古<rt>ふる</rt></ruby>い<ruby>旅館<rt>りょかん</rt></ruby>に<ruby>泊<rt>と</rt></ruby>まりました。","ex_vi":"Tôi đã nghỉ lại ở một lữ quán cổ kính tại Kyoto."},
          {"jp":"バスてい","kanji":"バス停","pos":"n","vi":"Bến xe buýt, điểm dừng xe buýt","icon":"🚏","img":"l49_g2_w2","ex_jp":"あのバス<ruby>停<rt>てい</rt></ruby>から<ruby>駅<rt>えき</rt></ruby>まで<ruby>10分<rt>じゅっぷん</rt></ruby>ぐらいかかります。","ex_vi":"Từ bến xe buýt kia đến nhà ga mất khoảng 10 phút."},
          {"jp":"おくさま","kanji":"奥様","pos":"n","vi":"Vợ người khác (kính ngữ của おくさん)","icon":"💐","img":"l49_g2_w3","ex_jp":"<ruby>部長<rt>ぶちょう</rt></ruby>の<ruby>奥様<rt>おくさま</rt></ruby>はお<ruby>元気<rt>げんき</rt></ruby>でいらっしゃいますか。","ex_vi":"Phu nhân của trưởng phòng có khỏe không ạ?"},
          {"jp":"～さま","kanji":"～様","pos":"n","vi":"Ngài ~, ông ~, bà ~ (tôn kính của ～さん)","icon":"👑","img":"l49_g2_w4","ex_jp":"<ruby>田中様<rt>たなかさま</rt></ruby>、お<ruby>待<rt>ま</rt></ruby>たせいたしました。","ex_vi":"Ngài Tanaka, thành thật xin lỗi vì đã để ngài phải đợi ạ."}
        ]
      },
      {
        name: "Phó từ, Cách nói & Hội thoại (会話)",
        icon: "📞",
        desc: "Thỉnh thoảng, vị nào cũng, tên là ~, lớp ~ khối ~, bị sốt",
        words: [
          {"jp":"たまに","kanji":"","pos":"adv","vi":"Thỉnh thoảng (ít hơn ときどき)","icon":"☕","img":"l49_g3_w0","ex_jp":"ふだんは<ruby>自炊<rt>じすい</rt></ruby>しますが、たまにレストランで<ruby>食<rt>た</rt></ruby>べます。","ex_vi":"Bình thường tôi tự nấu ăn, nhưng thỉnh thoảng cũng ăn ở nhà hàng."},
          {"jp":"どなたでも","kanji":"","pos":"n","vi":"Vị nào cũng, bất cứ ai (kính ngữ của だれでも)","icon":"🚪","img":"l49_g3_w1","ex_jp":"この<ruby>図書館<rt>としょかん</rt></ruby>はどなたでも<ruby>利用<rt>りよう</rt></ruby>できます。","ex_vi":"Thư viện này vị nào (bất cứ ai) cũng có thể sử dụng được ạ."},
          {"jp":"～といいます","kanji":"～と言います","pos":"v","vi":"Tên là ~, gọi là ~","icon":"🏷️","img":"l49_g3_w2","ex_jp":"はじめまして。わたしは<ruby>鈴木<rt>すずき</rt></ruby>と<ruby>言<rt>い</rt></ruby>います。","ex_vi":"Rất hân hạnh được gặp. Tôi tên là Suzuki."},
          {"jp":"～ねん～くみ","kanji":"～年～組","pos":"n","vi":"Lớp ~, khối ~ (ví dụ: 1年3組)","icon":"🏫","img":"l49_g3_w3","ex_jp":"<ruby>息子<rt>むすこ</rt></ruby>はひまわり<ruby>小学校<rt>しょうがっこう</rt></ruby>の<ruby>1年<rt>ねん</rt></ruby><ruby>3組<rt>くみ</rt></ruby>です。","ex_vi":"Con trai tôi học lớp 1-3 trường tiểu học Himawari."},
          {"jp":"だします","kanji":"出します [熱を～]","pos":"v","vi":"Bị [sốt], phát [sốt]","icon":"🤒","img":"l49_g3_w4","ex_jp":"ゆうべ<ruby>子<rt>こ</rt></ruby>どもが<ruby>熱<rt>ねつ</rt></ruby>を<ruby>出<rt>だ</rt></ruby>しまして、<ruby>今朝<rt>けさ</rt></ruby>も<ruby>下<rt>さ</rt></ruby>がらないんです。","ex_vi":"Tối qua con tôi bị sốt, sáng nay vẫn chưa hạ sốt ạ."}
        ]
      },
      {
        name: "Đọc hiểu: Học vấn & Nghiên cứu Y học (1)",
        icon: "🧬",
        desc: "Lý lịch, khoa y, hướng đến/muốn trở thành, học lên, tế bào iPS, phát triển",
        words: [
          {"jp":"けいれき","kanji":"経歴","pos":"n","vi":"Lý lịch, quá trình học tập & công tác","icon":"📄","img":"l49_g4_w0","ex_jp":"<ruby>講師<rt>こうし</rt></ruby>の<ruby>先生<rt>せんせい</rt></ruby>の<ruby>経歴<rt>けいれき</rt></ruby>を<ruby>紹介<rt>しょうかい</rt></ruby>いたします。","ex_vi":"Tôi xin phép giới thiệu lý lịch của vị giảng viên ạ."},
          {"jp":"いがくぶ","kanji":"医学部","pos":"n","vi":"Khoa y (trường đại học)","icon":"🩺","img":"l49_g4_w1","ex_jp":"<ruby>兄<rt>あに</rt></ruby>は<ruby>大学<rt>だいがく</rt></ruby>の<ruby>医学部<rt>いがくぶ</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>しています。","ex_vi":"Anh trai tôi đang theo học tại khoa Y của trường đại học."},
          {"jp":"めざします","kanji":"目指します","pos":"v","vi":"Hướng đến, đặt mục tiêu trở thành","icon":"🎯","img":"l49_g4_w2","ex_jp":"<ruby>彼女<rt>かのじょ</rt></ruby>は<ruby>医者<rt>いしゃ</rt></ruby>を<ruby>目指<rt>めざ</rt></ruby>して<ruby>毎日<rt>まいにち</rt></ruby><ruby>頑張<rt>がんば</rt></ruby>っています。","ex_vi":"Cô ấy đang cố gắng mỗi ngày để hướng đến mục tiêu trở thành bác sĩ."},
          {"jp":"すすみます","kanji":"進みます","pos":"v","vi":"Học lên, tiến lên","icon":"📈","img":"l49_g4_w3","ex_jp":"<ruby>大学<rt>だいがく</rt></ruby>を<ruby>卒業<rt>そつぎょう</rt></ruby>してから、<ruby>大学院<rt>だいがくいん</rt></ruby>へ<ruby>進<rt>すす</rt></ruby>みました。","ex_vi":"Sau khi tốt nghiệp đại học, tôi đã học lên cao học."},
          {"jp":"iPSさいぼう","kanji":"iPS細胞","pos":"n","vi":"Tế bào iPS (tế bào gốc vạn năng cảm ứng)","icon":"🧬","img":"l49_g4_w4","ex_jp":"<ruby>iPS細胞<rt>さいぼう</rt></ruby>は<ruby>新<rt>あたら</rt></ruby>しい<ruby>医療<rt>いりょう</rt></ruby>に<ruby>役立<rt>やくだ</rt></ruby>つと<ruby>期待<rt>きたい</rt></ruby>されています。","ex_vi":"Tế bào iPS được kỳ vọng sẽ hữu ích cho nền y học mới."},
          {"jp":"かいはつします","kanji":"開発します","pos":"v","vi":"Phát triển, nghiên cứu chế tạo","icon":"🔬","img":"l49_g4_w5","ex_jp":"その<ruby>研究所<rt>けんきゅうじょ</rt></ruby>は<ruby>新<rt>あたら</rt></ruby>しい<ruby>薬<rt>くすり</rt></ruby>を<ruby>開発<rt>かいはつ</rt></ruby>しました。","ex_vi":"Viện nghiên cứu đó đã phát triển thành công một loại thuốc mới."}
        ]
      },
      {
        name: "Đọc hiểu: Thí nghiệm & Giải thưởng (2)",
        icon: "🏅",
        desc: "Chuột thí nghiệm, con người (sinh học), nhận giải thưởng, buổi diễn thuyết, giải Nobel",
        words: [
          {"jp":"マウス","kanji":"","pos":"n","vi":"Chuột (thí nghiệm)","icon":"🐭","img":"l49_g5_w0","ex_jp":"<ruby>最初<rt>さいしょ</rt></ruby>にマウスを<ruby>使<rt>つか</rt></ruby>って<ruby>実験<rt>じっけん</rt></ruby>を<ruby>行<rt>おこな</rt></ruby>いました。","ex_vi":"Đầu tiên họ đã tiến hành thí nghiệm bằng cách sử dụng chuột."},
          {"jp":"ヒト","kanji":"","pos":"n","vi":"Con người, loài người (trong y học, sinh học)","icon":"🧍","img":"l49_g5_w1","ex_jp":"ヒトの<ruby>体<rt>からだ</rt></ruby>はたくさんの<ruby>細胞<rt>さいぼう</rt></ruby>でできています。","ex_vi":"Cơ thể con người được cấu tạo từ rất nhiều tế bào."},
          {"jp":"じゅしょうします","kanji":"受賞します","pos":"v","vi":"Nhận giải thưởng, được trao giải","icon":"🏆","img":"l49_g5_w2","ex_jp":"その<ruby>映画<rt>えいが</rt></ruby>は<ruby>国際<rt>こくさい</rt></ruby><ruby>映画祭<rt>えいがさい</rt></ruby>で<ruby>賞<rt>しょう</rt></ruby>を<ruby>受賞<rt>じゅしょう</rt></ruby>しました。","ex_vi":"Bộ phim đó đã nhận được giải thưởng tại liên hoan phim quốc tế."},
          {"jp":"こうえんかい","kanji":"講演会","pos":"n","vi":"Buổi nói chuyện chuyên đề, buổi diễn thuyết","icon":"🎤","img":"l49_g5_w3","ex_jp":"<ruby>来週<rt>らいしゅう</rt></ruby>、<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>先生<rt>せんせい</rt></ruby>の<ruby>講演会<rt>こうえんかい</rt></ruby>が<ruby>開<rt>ひら</rt></ruby>かれます。","ex_vi":"Tuần sau buổi diễn thuyết của vị giáo sư nổi tiếng sẽ được tổ chức."},
          {"jp":"ノーベルしょう","kanji":"ノーベル賞","pos":"n","vi":"Giải Nobel","icon":"🏅","img":"l49_g5_w4","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>は<ruby>2012年<rt>ねん</rt></ruby>にノーベル<ruby>賞<rt>しょう</rt></ruby>を<ruby>受賞<rt>じゅしょう</rt></ruby>されました。","ex_vi":"Giáo sư đã được trao giải Nobel vào năm 2012."}
        ]
      }
    ],
    expressions: [
      {"jp":"よろしくお伝（つた）えください。","vi":"Cho tôi gửi lời hỏi thăm.","note":"Câu nói lịch sự dùng khi nhờ ai đó chuyển lời hỏi thăm tới một người thứ ba (thường dùng cuối cuộc gọi hoặc khi chia tay)."},
      {"jp":"失礼（しつれい）いたします。","vi":"Xin phép tôi cúp máy ạ. / Tôi xin phép.","note":"Cách nói trang trọng (khiêm nhường ngữ của 失礼します) khi kết thúc cuộc gọi điện thoại hoặc rời phòng."},
      {"jp":"お＋Vます＋になります / V（ら）れます","vi":"Trọng tâm ngữ pháp Bài 49 — Tôn Kính Ngữ (尊敬語)","note":"Dùng để nâng cao hành động của người nghe hoặc người được nhắc đến (cấp trên, khách hàng, thầy cô). Lưu ý các động từ đặc biệt: いらっしゃいます, 召し上がります, おっしゃいます, なさいます, ご覧になります, ご存じです."},
      {"jp":"お＋Vます＋ください","vi":"Xin mời / Xin vui lòng ~ (Mời lịch sự)","note":"Dùng khi mời hoặc hướng dẫn khách một cách trang trọng, ví dụ: どうぞお掛けください (Xin mời ngồi), こちらをご覧ください (Xin mời xem ở đây)."},
      {"jp":"「山中伸弥（やまなかしんや）先生とiPS細胞」 & ひまわり小学校","vi":"Chủ đề Đọc hiểu & Hội thoại Bài 49","note":"Bài đọc hiểu giới thiệu lý lịch và thành tựu nhận giải Nobel Y học của GS. Yamanaka Shinya với tế bào iPS; bài Hội thoại là cuộc gọi xin phép nghỉ học cho con ở trường tiểu học giả định ひまわり小学校."}
    ],
    quiz: [
      {"q":"Động từ tôn kính ngữ 「いらっしゃいます」 tương ứng với những động từ thường nào?","opts":["食べます・飲みます","います・行きます・来ます","言います・します","見ます・知っています"],"ans":1},
      {"q":"Khi muốn hỏi sếp 「Trưởng phòng có dùng cà phê không ạ?」, dùng động từ tôn kính nào?","opts":["おっしゃいますか","なさいますか","召し上がりますか","ご覧になりますか"],"ans":2},
      {"q":"Từ 「ご存じです（ごぞんじです）」 là tôn kính ngữ của động từ nào?","opts":["知っています (biết)","見ます (xem)","言います (nói)","します (làm)"],"ans":0},
      {"q":"Câu nói lịch sự 「どうぞ、お掛けください」 có nghĩa là gì?","opts":["Xin mời dùng bữa ạ","Xin mời xem tài liệu ạ","Xin mời quý khách ngồi ạ","Cho tôi gửi lời hỏi thăm ạ"],"ans":2},
      {"q":"Trong bài Hội thoại điện thoại, câu 「失礼いたします」 dùng lúc kết thúc cuộc gọi có nghĩa là gì?","opts":["Xin lỗi vì đã để đợi","Xin phép tôi cúp máy ạ","Cho tôi gửi lời hỏi thăm","Vị nào cũng dùng được ạ"],"ans":1},
      {"q":"Trong bài Đọc hiểu Bài 49, động từ 「受賞します（じゅしょうします）」 có nghĩa là gì?","opts":["Học lên cao học","Phát triển công nghệ","Hướng đến mục tiêu","Nhận giải thưởng"],"ans":3}
    ]
  },
  {
    num: 50,
    title_jp: "第50課・ことば",
    title_vi: "Bài 50: Khiêm Nhường Ngữ (謙譲語), Lịch Trình & Lời Cảm Tạ",
    theme: {"accent":"#4F46E5","accent2":"#EC4899","bg":"#EEF2FF","soft":"#E0E7FF"},
    groups: [
      {
        name: "Động từ Khiêm Nhường Ngữ (謙譲語) — Phần 1",
        icon: "🙇",
        desc: "Đi/đến, ở/có, ăn/uống/nhận, nói, làm, xem/nhìn (dạng khiêm nhường đặc biệt)",
        words: [
          {"jp":"まいります","kanji":"参ります","pos":"v","vi":"Đi, đến (khiêm nhường của いきます・きます)","icon":"🚶","img":"l50_g0_w0","ex_jp":"<ruby>来月<rt>らいげつ</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>へ<ruby>参<rt>まい</rt></ruby>ります。","ex_vi":"Tháng sau tôi sẽ đến Nhật Bản ạ."},
          {"jp":"おります","kanji":"","pos":"v","vi":"Ở, có (khiêm nhường của います)","icon":"🏢","img":"l50_g0_w1","ex_jp":"<ruby>明日<rt>あした</rt></ruby>の<ruby>午後<rt>ごご</rt></ruby>は<ruby>会社<rt>かいしゃ</rt></ruby>におります。","ex_vi":"Chiều ngày mai tôi có mặt ở công ty ạ."},
          {"jp":"いただきます","kanji":"","pos":"v","vi":"Ăn, uống, nhận (khiêm nhường của たべます・のみます・もらいます)","icon":"🍵","img":"l50_g0_w2","ex_jp":"おいしいお<ruby>茶<rt>ちゃ</rt></ruby>をいただきまして、ありがとうございました。","ex_vi":"Xin cảm ơn ngài đã mời tôi chén trà ngon ạ."},
          {"jp":"もうします","kanji":"申します","pos":"v","vi":"Nói, tên là (khiêm nhường của いいます)","icon":"💬","img":"l50_g0_w3","ex_jp":"はじめまして。わたくしはミラーと<ruby>申<rt>もう</rt></ruby>します。","ex_vi":"Rất hân hạnh được gặp. Tôi tên là Miller ạ."},
          {"jp":"いたします","kanji":"","pos":"v","vi":"Làm (khiêm nhường của します)","icon":"💼","img":"l50_g0_w4","ex_jp":"<ruby>重<rt>おも</rt></ruby>い<ruby>荷物<rt>にもつ</rt></ruby>をお<ruby>持<rt>も</rt></ruby>ちいたします。","ex_vi":"Để tôi mang hành lý nặng giúp ngài ạ."},
          {"jp":"はいけんします","kanji":"拝見します","pos":"v","vi":"Xem, nhìn (khiêm nhường của みます)","icon":"👀","img":"l50_g0_w5","ex_jp":"<ruby>先<rt>さき</rt></ruby>ほどメールを<ruby>拝見<rt>はいけん</rt></ruby>いたしました。","ex_vi":"Lúc nãy tôi đã xem email rồi ạ."}
        ]
      },
      {
        name: "Động từ Khiêm Nhường & Lịch Sự (謙譲語・丁寧語) — Phần 2",
        icon: "✨",
        desc: "Biết, hỏi/nghe/đến thăm, gặp, có (lịch sự), là ~ (lịch sự)",
        words: [
          {"jp":"ぞんじます","kanji":"存じます","pos":"v","vi":"Biết (khiêm nhường của しります)","icon":"💡","img":"l50_g1_w0","ex_jp":"<ruby>田中<rt>たなか</rt></ruby><ruby>部長<rt>ぶちょう</rt></ruby>のことはよく<ruby>存<rt>ぞん</rt></ruby>じております。","ex_vi":"Tôi biết rất rõ về Trưởng phòng Tanaka ạ."},
          {"jp":"うかがいます","kanji":"伺います","pos":"v","vi":"Hỏi, nghe, đến thăm (khiêm nhường của ききます・いきます)","icon":"🏠","img":"l50_g1_w1","ex_jp":"<ruby>明日<rt>あした</rt></ruby>の<ruby>10時<rt>じゅうじ</rt></ruby>に<ruby>会社<rt>かいしゃ</rt></ruby>へ<ruby>伺<rt>うかが</rt></ruby>います。","ex_vi":"10 giờ ngày mai tôi xin phép đến thăm quý công ty ạ."},
          {"jp":"おめにかかります","kanji":"お目にかかります","pos":"v","vi":"Gặp (khiêm nhường của あいます)","icon":"🤝","img":"l50_g1_w2","ex_jp":"またお<ruby>目<rt>め</rt></ruby>にかかれるのを<ruby>楽<rt>たの</rt></ruby>しみにしております。","ex_vi":"Tôi rất mong được gặp lại ngài ạ."},
          {"jp":"ございます","kanji":"","pos":"v","vi":"Có (thể lịch sự của あります)","icon":"🛎️","img":"l50_g1_w3","ex_jp":"お<ruby>手洗<rt>てあら</rt></ruby>いは<ruby>階段<rt>かいだん</rt></ruby>の<ruby>横<rt>よこ</rt></ruby>にございます。","ex_vi":"Nhà vệ sinh ở ngay bên cạnh cầu thang ạ."},
          {"jp":"～でございます","kanji":"","pos":"v","vi":"Là ~ (thể lịch sự của ～です)","icon":"🎩","img":"l50_g1_w4","ex_jp":"はい、こちらはさくらホテルでございます。","ex_vi":"Vâng, đây là khách sạn Sakura ạ."}
        ]
      },
      {
        name: "Công việc, Lịch trình & Chuẩn bị",
        icon: "📅",
        desc: "Pha cà phê, chuẩn bị, tôi (khiêm nhường), hướng dẫn viên, địa chỉ email, lịch trình",
        words: [
          {"jp":"いれます","kanji":"入れます [コーヒーを～]","pos":"v","vi":"Pha [cà phê, trà]","icon":"☕","img":"l50_g2_w0","ex_jp":"<ruby>今<rt>いま</rt></ruby>、おいしいコーヒーを<ruby>入<rt>い</rt></ruby>れますから、<ruby>少々<rt>しょうしょう</rt></ruby>お<ruby>待<rt>ま</rt></ruby>ちください。","ex_vi":"Bây giờ tôi sẽ pha cà phê ngon, xin hãy đợi một chút ạ."},
          {"jp":"よういします","kanji":"用意します","pos":"v","vi":"Chuẩn bị","icon":"📋","img":"l50_g2_w1","ex_jp":"<ruby>会議<rt>かいぎ</rt></ruby>の<ruby>資料<rt>しりょう</rt></ruby>はもう<ruby>用意<rt>ようい</rt></ruby>いたしました。","ex_vi":"Tài liệu cuộc họp tôi đã chuẩn bị sẵn sàng rồi ạ."},
          {"jp":"わたくし","kanji":"私","pos":"n","vi":"Tôi (khiêm nhường của わたし)","icon":"🙇","img":"l50_g2_w2","ex_jp":"わたくしが<ruby>駅<rt>えき</rt></ruby>までご<ruby>案内<rt>あんない</rt></ruby>いたします。","ex_vi":"Tôi xin phép được hướng dẫn ngài ra đến nhà ga ạ."},
          {"jp":"ガイド","kanji":"","pos":"n","vi":"Người hướng dẫn, hướng dẫn viên","icon":"🚩","img":"l50_g2_w3","ex_jp":"ガイドが<ruby>博物館<rt>はくぶつかん</rt></ruby>の<ruby>中<rt>なか</rt></ruby>を<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>説明<rt>せつめい</rt></ruby>してくれました。","ex_vi":"Hướng dẫn viên đã giải thích rất tận tình bên trong bảo tàng."},
          {"jp":"メールアドレス","kanji":"","pos":"n","vi":"Địa chỉ email","icon":"📧","img":"l50_g2_w4","ex_jp":"よろしければ、メールアドレスを<ruby>伺<rt>うかが</rt></ruby>ってもよろしいでしょうか。","ex_vi":"Nếu tiện thì tôi có thể xin hỏi địa chỉ email của ngài được không ạ?"},
          {"jp":"スケジュール","kanji":"","pos":"n","vi":"Lịch trình, thời khóa biểu, lịch làm việc","icon":"🗓️","img":"l50_g2_w5","ex_jp":"<ruby>来週<rt>らいしゅう</rt></ruby>のスケジュールをメールでお<ruby>送<rt>おく</rt></ruby>りいたします。","ex_vi":"Tôi sẽ gửi lịch trình tuần tới qua email ạ."}
        ]
      },
      {
        name: "Thời gian Tương lai & Địa danh",
        icon: "🏛️",
        desc: "Tuần sau nữa, tháng sau nữa, năm sau nữa, đầu tiên/trước hết, Bảo tàng Edo-Tokyo",
        words: [
          {"jp":"さらいしゅう","kanji":"再来週","pos":"n","vi":"Tuần sau nữa","icon":"📆","img":"l50_g3_w0","ex_jp":"<ruby>再来週<rt>さらいしゅう</rt></ruby>の<ruby>火曜日<rt>かようび</rt></ruby>に<ruby>東京<rt>とうきょう</rt></ruby>へ<ruby>出張<rt>しゅっちょう</rt></ruby>いたします。","ex_vi":"Thứ Ba tuần sau nữa tôi sẽ đi công tác Tokyo ạ."},
          {"jp":"さらいげつ","kanji":"再来月","pos":"n","vi":"Tháng sau nữa","icon":"🗓️","img":"l50_g3_w1","ex_jp":"<ruby>再来月<rt>さらいげつ</rt></ruby>から<ruby>新<rt>あたら</rt></ruby>しいプロジェクトが<ruby>始<rt>はじ</rt></ruby>まります。","ex_vi":"Từ tháng sau nữa dự án mới sẽ bắt đầu."},
          {"jp":"さらいねん","kanji":"再来年","pos":"n","vi":"Năm sau nữa","icon":"🎆","img":"l50_g3_w2","ex_jp":"<ruby>再来年<rt>さらいねん</rt></ruby>の<ruby>春<rt>はる</rt></ruby>に<ruby>大学<rt>だいがく</rt></ruby>を<ruby>卒業<rt>そつぎょう</rt></ruby>する<ruby>予定<rt>よてい</rt></ruby>です。","ex_vi":"Tôi dự định sẽ tốt nghiệp đại học vào mùa xuân năm sau nữa."},
          {"jp":"はじめに","kanji":"初めに","pos":"adv","vi":"Đầu tiên, trước hết","icon":"1️⃣","img":"l50_g3_w3","ex_jp":"<ruby>初<rt>はじ</rt></ruby>めに、<ruby>本日<rt>ほんじつ</rt></ruby>のスケジュールをご<ruby>説明<rt>せつめい</rt></ruby>いたします。","ex_vi":"Đầu tiên, tôi xin phép giải thích lịch trình của ngày hôm nay ạ."},
          {"jp":"えどとうきょうはくぶつかん","kanji":"江戸東京博物館","pos":"n","vi":"Bảo tàng Edo-Tokyo","icon":"🏛️","img":"l50_g3_w4","ex_jp":"<ruby>週末<rt>しゅうまつ</rt></ruby>に<ruby>江戸<rt>えど</rt></ruby><ruby>東京<rt>とうきょう</rt></ruby><ruby>博物館<rt>はくぶつかん</rt></ruby>を<ruby>見学<rt>けんがく</rt></ruby>しました。","ex_vi":"Cuối tuần tôi đã đi tham quan Bảo tàng Edo-Tokyo."}
        ]
      },
      {
        name: "Hội thoại — Ước mơ & Cuộc thi (1)",
        icon: "🦒",
        desc: "Căng thẳng/hồi hộp, tiền thưởng, con hươu cao cổ, hồi/thời, ước mơ thành hiện thực, cổ vũ",
        words: [
          {"jp":"きんちょうします","kanji":"緊張します","pos":"v","vi":"Căng thẳng, hồi hộp","icon":"💓","img":"l50_g4_w0","ex_jp":"<ruby>大勢<rt>おおぜい</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>でスピーチをするので、とても<ruby>緊張<rt>きんちょう</rt></ruby>しています。","ex_vi":"Vì phát biểu trước rất nhiều người nên tôi đang rất hồi hộp."},
          {"jp":"しょうきん","kanji":"賞金","pos":"n","vi":"Tiền thưởng","icon":"🏆","img":"l50_g4_w1","ex_jp":"コンテストで<ruby>優勝<rt>ゆうしょう</rt></ruby>して、<ruby>賞金<rt>しょうきん</rt></ruby>をいただきました。","ex_vi":"Tôi đã vô địch cuộc thi và nhận được tiền thưởng."},
          {"jp":"きりん","kanji":"","pos":"n","vi":"Con hươu cao cổ","icon":"🦒","img":"l50_g4_w2","ex_jp":"アフリカで<ruby>野生<rt>やせい</rt></ruby>のきりんの<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>るのが<ruby>夢<rt>ゆめ</rt></ruby>です。","ex_vi":"Ước mơ của tôi là chụp ảnh hươu cao cổ hoang dã ở châu Phi."},
          {"jp":"ころ","kanji":"","pos":"n","vi":"Hồi, thời (khoảng thời gian)","icon":"🕰️","img":"l50_g4_w3","ex_jp":"<ruby>子<rt>こ</rt></ruby>どものころから、ずっと<ruby>動物<rt>どうぶつ</rt></ruby>が<ruby>大好<rt>だいす</rt></ruby>きでした。","ex_vi":"Từ hồi còn nhỏ tôi đã luôn rất thích động vật."},
          {"jp":"かないます","kanji":"かないます [夢が～]","pos":"v","vi":"Thành hiện thực, được thực hiện [mơ ước ~]","icon":"🌟","img":"l50_g4_w4","ex_jp":"<ruby>長年<rt>ながねん</rt></ruby>の<ruby>夢<rt>ゆめ</rt></ruby>がようやくかないました。","ex_vi":"Ước mơ bấy lâu nay cuối cùng cũng đã thành hiện thực."},
          {"jp":"おうえんします","kanji":"応援します","pos":"v","vi":"Cổ vũ, động viên, ủng hộ","icon":"📣","img":"l50_g4_w5","ex_jp":"いつも<ruby>応援<rt>おうえん</rt></ruby>してくださって、<ruby>本当<rt>ほんとう</rt></ruby>にありがとうございます。","ex_vi":"Thật sự cảm ơn mọi người đã luôn cổ vũ cho tôi ạ."}
        ]
      },
      {
        name: "Hội thoại & Đọc hiểu — Cảm tạ & Phát huy (2)",
        icon: "💐",
        desc: "Từ đáy lòng, cảm ơn/cảm tạ, lời cảm ơn, làm phiền, tận dụng/phát huy, thành phố Munich",
        words: [
          {"jp":"こころから","kanji":"心から","pos":"adv","vi":"Từ trái tim, từ đáy lòng","icon":"❤️","img":"l50_g5_w0","ex_jp":"<ruby>皆様<rt>みなさま</rt></ruby>に<ruby>心<rt>こころ</rt></ruby>から<ruby>感謝<rt>かんしゃ</rt></ruby>いたします。","ex_vi":"Tôi xin chân thành cảm tạ quý vị từ tận đáy lòng ạ."},
          {"jp":"かんしゃします","kanji":"感謝します","pos":"v","vi":"Cảm ơn, cảm tạ","icon":"🙏","img":"l50_g5_w1","ex_jp":"<ruby>先生<rt>せんせい</rt></ruby>のご<ruby>親切<rt>しんせつ</rt></ruby>に<ruby>深<rt>ふか</rt></ruby>く<ruby>感謝<rt>かんしゃ</rt></ruby>しております。","ex_vi":"Tôi vô cùng cảm tạ tấm lòng tốt bụng của thầy/cô ạ."},
          {"jp":"[お]れい","kanji":"[お]礼","pos":"n","vi":"Lời cảm ơn, sự cảm ơn","icon":"✉️","img":"l50_g5_w2","ex_jp":"お<ruby>世話<rt>せわ</rt></ruby>になった<ruby>先生<rt>せんせい</rt></ruby>にお<ruby>礼<rt>れい</rt></ruby>の<ruby>手紙<rt>てがみ</rt></ruby>を<ruby>書<rt>か</rt></ruby>きました。","ex_vi":"Tôi đã viết thư cảm ơn gửi đến người thầy đã giúp đỡ mình."},
          {"jp":"めいわくをかけます","kanji":"迷惑をかけます","pos":"v","vi":"Làm phiền, gây rắc rối","icon":"🙇‍♂️","img":"l50_g5_w3","ex_jp":"いろいろとご<ruby>迷惑<rt>めいわく</rt></ruby>をおかけしまして、<ruby>申<rt>もう</rt></ruby>し<ruby>訳<rt>わけ</rt></ruby>ございません。","ex_vi":"Thành thật xin lỗi vì đã làm phiền anh/chị rất nhiều ạ."},
          {"jp":"いかします","kanji":"生かします","pos":"v","vi":"Tận dụng, phát huy, áp dụng","icon":"🌱","img":"l50_g5_w4","ex_jp":"<ruby>日本<rt>にほん</rt></ruby>での<ruby>経験<rt>けいけん</rt></ruby>を<ruby>将来<rt>しょうらい</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>に<ruby>生<rt>い</rt></ruby>かしたいです。","ex_vi":"Tôi muốn phát huy những kinh nghiệm ở Nhật vào công việc tương lai."},
          {"jp":"ミュンヘン","kanji":"","pos":"n","vi":"Thành phố München / Munich (Đức)","icon":"🏰","img":"l50_g5_w5","ex_jp":"<ruby>来年<rt>らいねん</rt></ruby>からドイツのミュンヘンで<ruby>働<rt>はたら</rt></ruby>くことになりました。","ex_vi":"Từ năm sau tôi sẽ chuyển sang làm việc tại Munich, Đức."}
        ]
      }
    ],
    expressions: [
      {"jp":"お元気（げんき）でいらっしゃいますか。","vi":"Anh/chị (Thầy/cô) có khỏe không ạ?","note":"Tôn kính ngữ của お元気ですか, thường dùng mở đầu thư cảm ơn hoặc khi lâu ngày mới gặp lại cấp trên, thầy cô."},
      {"jp":"心（こころ）から感謝（かんしゃ）いたします。","vi":"Tôi xin chân thành cảm tạ từ tận đáy lòng ạ.","note":"Câu cảm ơn cực kỳ trang trọng trong phát biểu nhận giải thưởng (Hội thoại Bài 50) hoặc trong thư cảm ơn."},
      {"jp":"お＋Vます＋します ／ ご＋V(Nhóm III)＋します","vi":"Trọng tâm ngữ pháp Bài 50 — Khiêm Nhường Ngữ (謙譲語)","note":"Dùng để hạ thấp hành động của bản thân/nhóm mình nhằm thể hiện sự tôn trọng đối với người nghe (ví dụ: お持ちします, ご案内します)."},
      {"jp":"ございます ／ ～でございます","vi":"Thể Lịch Sự (丁寧語) của あります và ～です","note":"Cách nói lịch sự trang trọng, thường dùng trong tiếp khách, lễ tân, phát thanh hoặc thuyết trình (ví dụ: こちらは～でございます)."},
      {"jp":"Bài đọc hiểu cuối cùng: 「お礼（れい）の手紙（てがみ）」","vi":"Hoàn thành giáo trình Minna no Nihongo Sơ cấp I & II (50 Bài)!","note":"Bức thư cảm ơn gửi từ Munich (ミュンヘン) sau khi hoàn thành khóa học tại Nhật, bày tỏ mong muốn phát huy (生かします) kiến thức đã học."}
    ],
    quiz: [
      {"q":"Động từ khiêm nhường ngữ 「参ります（まいります）」 tương ứng với động từ thường nào?","opts":["います (ở)","行きます・来ます (đi, đến)","言います (nói)","見ます (xem)"],"ans":1},
      {"q":"Khi muốn nói lịch sự 「Tôi đã xem email của ngài rồi ạ」, dùng động từ khiêm nhường nào?","opts":["存じました","伺いました","拝見しました","申しました"],"ans":2},
      {"q":"Động từ khiêm nhường 「お目にかかります」 có nghĩa là gì?","opts":["Gặp (khiêm nhường của 会います)","Biết (khiêm nhường của 知ります)","Ăn uống (khiêm nhường của 食べます)","Hỏi thăm (khiêm nhường của 聞きます)"],"ans":0},
      {"q":"Cụm từ 「夢（ゆめ）がかないます」 trong bài Hội thoại Bài 50 nghĩa là gì?","opts":["Đang rất hồi hộp","Ước mơ thành hiện thực","Nhận được tiền thưởng","Cổ vũ từ đáy lòng"],"ans":1},
      {"q":"Từ 「再来月（さらいげつ）」 chỉ mốc thời gian nào?","opts":["Tuần sau nữa","Năm sau nữa","Tháng sau nữa","Đầu tiên, trước hết"],"ans":2},
      {"q":"Trong thư cảm ơn Bài 50, động từ 「生かします（いかします）」 mang nghĩa nào?","opts":["Làm phiền","Pha cà phê","Chuẩn bị","Tận dụng, phát huy"],"ans":3}
    ]
  }
];
