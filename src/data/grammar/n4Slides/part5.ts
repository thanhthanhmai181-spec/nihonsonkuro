import type { N5SlideLesson } from "../n5SlideData";

export const N4_SLIDE_PART5: N5SlideLesson[] = [
  {
    id: 46,
    jp: "第[だい]46課[か]",
    title: "Thời điểm hành động & Suy đoán chắc chắn (ところ・ばかり・はず)",
    patterns: [
      {
        id: "46-1",
        name: "Vる / Vている / Vた ところです (Sắp / Đang đúng lúc / Vừa mới làm xong)",
        formula: "Vる ところです (sắp) / Vている ところです (đang đúng lúc) / Vた ところです (vừa mới xong).",
        conjugation: ["Động từ thể từ điển (Vる) + 「ところです」: sắp bắt đầu làm (thường đi với 「これから」「ちょうど 今[いま]」).","Động từ thể て + 「いる ところです」: đang đúng lúc thực hiện hành động (đi với 「今[いま]」).","Động từ thể た (Vた) + 「ところです」: vừa mới hoàn thành xong tức thì (thường đi với 「たった 今[いま]」)."],
        meaning: "Nhấn mạnh đúng thời điểm của hành động: sắp làm / đang đúng lúc làm / vừa mới làm xong ngay tức thì.",
        usage: "Dùng để báo cáo chính xác tiến độ hoặc thời điểm diễn ra hành động ngay lúc nói (trước khi bắt đầu, đang giữa chừng, hoặc vừa dứt xong vài giây/phút).",
        examples: [
          ["これから 昼[ひる]ごはんを 食[た]べる ところです。","Bây giờ tôi sắp ăn cơm trưa.","l46_1_1","🍱 Sắp ăn trưa"],
          ["ちょうど 今[いま]、家[いえ]を 出[で]る ところです。","Đúng lúc bây giờ tôi sắp ra khỏi nhà.","l46_1_2","🚪 Sắp ra khỏi nhà"],
          ["今[いま]、レポートを 書[か]いて いる ところです。","Bây giờ tôi đang đúng lúc viết báo cáo.","l46_1_3","💻 Đang viết báo cáo"],
          ["今[いま]、会議[かいぎ]の 準備[じゅんび]を して いる ところです。","Bây giờ chúng tôi đang chuẩn bị cho cuộc họp.","l46_1_4","📋 Đang chuẩn bị họp"],
          ["今[いま]、空港[くうこう]に 着[つ]いた ところです。","Bây giờ tôi vừa mới đến sân bay.","l46_1_5","✈️ Vừa mới đến sân bay"],
          ["たった 今[いま]、電車[でんしゃ]が 出[で]た ところです。","Vừa mới lúc nãy, tàu điện vừa mới rời ga.","l46_1_6","🚃 Tàu vừa chạy mất"],
          ["今[いま]、晩[ばん]ごはんを 食[た]べ 終[お]わった ところです。","Bây giờ tôi vừa mới ăn tối xong.","l46_1_7","🍵 Vừa ăn tối xong"],
          ["今[いま]、コピーが 終[お]わった ところです。","Bây giờ tôi vừa mới photo xong.","l46_1_8","🖨️ Vừa photo xong"]
        ],
        mcq: [
          ["これから 昼[ひる]ごはんを （　） ところです。",["食[た]べる","食[た]べて いる","食[た]べた","食[た]べます"],0,"Có 「これから」 (sắp sửa) → dùng Vる ところです."],
          ["たった 今[いま]、バスが （　） ところです。",["出[で]た","出[で]る","出[で]て いる","出[で]ます"],0,"Có 「たった 今」 (vừa mới tức thì) → dùng Vた ところです."],
          ["今[いま]、料理[りょうり]を （　） いる ところです。",["作[つく]って","作[つく]る","作[つく]った","作[つく]り"],0,"Đang đúng lúc làm → Vて いる ところです."],
          ["ちょうど 今[いま]、会社[かいしゃ]を （　） ところです。",["出[で]る","出[で]ます","出[で]て","出[で]ない"],0,"Trước 「ところです」 phải chia thể thông thường (Vる / Vている / Vた)."],
          ["今[いま]、空港[くうこう]に （　） ところです。",["着[つ]いた","着[つ]いて","着[つ]きます","着[つ]こう"],0,"Vừa mới đến nơi → 着いた ところです."]
        ],
        order: [
          ["Bây giờ tôi sắp ăn cơm trưa.",["これから","昼[ひる]ごはんを","食[た]べる ところです。"]],
          ["Đúng lúc bây giờ tôi sắp ra khỏi nhà.",["ちょうど 今[いま]、","家[いえ]を","出[で]る ところです。"]],
          ["Bây giờ tôi đang viết báo cáo.",["今[いま]、","レポートを","書[か]いて いる ところです。"]],
          ["Tàu điện vừa mới rời ga lúc nãy.",["たった 今[いま]、","電車[でんしゃ]が","出[で]た ところです。"]],
          ["Bây giờ tôi vừa mới đến sân bay.",["今[いま]、","空港[くうこう]に","着[つ]いた ところです。"]]
        ],
        translate: [
          ["Bây giờ tôi sắp đi ngủ.","これから 寝[ね]る ところです。","寝[ね]るところです"],
          ["Bây giờ tôi đang dọn dẹp phòng.","今[いま]、部屋[へや]を 掃除[そうじ]して いる ところです。","掃除[そうじ]しているところです"],
          ["Tôi vừa mới về đến nhà.","今[いま]、うちへ 帰[かえ]った ところです。","帰[かえ]ったところです"],
          ["Tôi vừa mới rửa tay xong.","たった 今[いま]、手[て]を 洗[あら]った ところです。","洗[あら]ったところです"],
          ["Bây giờ tôi sắp gọi điện thoại.","これから 電話[でんわ]を かける ところです。","かけるところです"]
        ]
      },
      {
        id: "46-2",
        name: "Vた ばかりです (Vừa mới làm — theo cảm giác người nói)",
        formula: "Vた + ばかりです / Vた + ばかりの + N",
        conjugation: ["Động từ chia sang thể quá khứ ngắn (Vた) + 「ばかりです」.","Khi bổ nghĩa cho danh từ phía sau: 「Vた ばかりの + N」 (ví dụ: 洗濯[せんたく]した ばかりの シャツ).","Khác với 「Vた ところです」 (chỉ vừa xảy ra vài giây/phút), 「Vた ばかりです」 dùng được cho cả tuần trước, tháng trước, năm ngoái nếu người nói cảm thấy mới mẻ."],
        meaning: "Vừa mới làm V (nhấn mạnh cảm giác chủ quan của người nói rằng thời gian trôi qua còn rất ngắn).",
        usage: "Dùng khi nói về một việc đã xảy ra cách đây không lâu theo cảm nhận của người nói (mới sang Nhật tháng trước, mới vào công ty, mới cưới năm ngoái, mới mua đã hỏng...).",
        examples: [
          ["先月[せんげつ]、日本[にほん]へ 来[き]た ばかりです。","Tôi vừa mới đến Nhật vào tháng trước.","l46_2_1","🗾 Mới sang Nhật"],
          ["この 会社[かいしゃ]に 入[はい]った ばかりです。","Tôi vừa mới vào công ty này.","l46_2_2","🏢 Mới vào công ty"],
          ["昨日[きのう]、この パソコンを 買[か]った ばかりなのに、もう 故障[こしょう]しました。","Mới mua máy tính này hôm qua mà đã hỏng rồi.","l46_2_3","💻 Mới mua đã hỏng"],
          ["さっき 昼[ひる]ごはんを 食[た]べた ばかりですから、おなかが いっぱいです。","Vì vừa mới ăn trưa lúc nãy nên tôi no rồi.","l46_2_4","😋 Vừa ăn xong no rồi"],
          ["先週[せんしゅう]、引[ひ]っ越[こ]した ばかりですから、部屋[へや]が まだ 片[かた]づいて いません。","Vì vừa mới chuyển nhà tuần trước nên phòng chưa dọn xong.","l46_2_5","📦 Mới chuyển nhà"],
          ["去年[きょねん]、結婚[けっこん]した ばかりです。","Chúng tôi vừa mới kết hôn năm ngoái.","l46_2_6","💍 Mới kết hôn"],
          ["日本語[にほんご]の 勉強[べんきょう]を 始[はじ]めた ばかりです。","Tôi vừa mới bắt đầu học tiếng Nhật.","l46_2_7","📖 Mới bắt đầu học"],
          ["今朝[けさ]、洗濯[せんたく]した ばかりの シャツです。","Đây là chiếc áo sơ mi vừa mới giặt sáng nay.","l46_2_8","👔 Áo vừa mới giặt"]
        ],
        mcq: [
          ["先月[せんげつ]、日本[にほん]へ 来[き]た （　）です。",["ばかり","ところ","はず","そう"],0,"Thời gian là 「先月」 (tháng trước) → phải dùng 「Vた ばかりです」, không dùng 「ところです」."],
          ["先週[せんしゅう] 買[か]った （　）の 靴[くつ]が 汚[よご]れました。",["ばかり","ところ","つもり","予定[よてい]"],0,"Bổ nghĩa danh từ với nghĩa 'vừa mới mua' → Vた ばかりの N."],
          ["さっき コーヒーを （　） ばかりです。",["飲[の]んだ","飲[の]む","飲[の]んで","飲[の]みます"],0,"Trước 「ばかりです」 phải dùng động từ thể た → 飲んだばかりです."],
          ["去年[きょねん]、この 会社[かいしゃ]に （　） ばかりです。",["入[はい]った","入[はい]る","入[はい]って","入[い]れた"],0,"Vào công ty (tự động từ 入[はい]ります) → 入ったばかりです."],
          ["昨日[きのう] 修理[しゅうり]した ばかり（　）、また 動[うご]かなく なりました。",["なのに","ので","から","ても"],0,"Mới sửa hôm qua thế mà lại hỏng → ばかり + なのに (chia như tính từ đuôi な)."]
        ],
        order: [
          ["Tôi vừa mới đến Nhật tháng trước.",["先月[せんげつ]、","日本[にほん]へ","来[き]た ばかりです。"]],
          ["Tôi vừa mới vào công ty này.",["この 会社[かいしゃ]に","入[はい]った","ばかりです。"]],
          ["Tôi vừa mới bắt đầu học tiếng Nhật.",["日本語[にほんご]の 勉強[べんきょう]を","始[はじ]めた","ばかりです。"]],
          ["Chúng tôi vừa mới kết hôn năm ngoái.",["去年[きょねん]、","結婚[けっこん]した","ばかりです。"]],
          ["Đây là chiếc áo sơ mi vừa mới giặt sáng nay.",["今朝[けさ]、","洗濯[せんたく]した ばかりの","シャツです。"]]
        ],
        translate: [
          ["Tôi vừa mới thức dậy.","今[いま]、起[お]きた ばかりです。","起[お]きたばかりです"],
          ["Tôi vừa mới tốt nghiệp đại học tháng trước.","先月[せんげつ]、大学[だいがく]を 卒業[そつぎょう]した ばかりです。","卒業[そつぎょう]したばかりです"],
          ["Cái điện thoại mới mua hôm qua.","昨日[きのう] 買[か]った ばかりの スマホ","買[か]ったばかりの"],
          ["Tôi vừa mới uống thuốc xong.","さっき 薬[くすり]を 飲[の]んだ ばかりです。","飲[の]んだばかりです"],
          ["Tôi vừa mới chuyển đến Tokyo tuần trước.","先週[せんしゅう]、東京[とうきょう]へ 引[ひ]っ越[こ]した ばかりです。","引[ひ]っ越[こ]したばかりです"]
        ]
      },
      {
        id: "46-3",
        name: "V / いA / なAな / Nの はずです (Chắc chắn là / Đáng lẽ là)",
        formula: "V(thể thông thường) / いA / なAな / Nの + はずです。",
        conjugation: ["Động từ thể thông thường (Vる・Vない・Vている・Vた) + 「はずです」.","Tính từ đuôi い giữ nguyên い + 「はずです」 (おいしい はずです).","Tính từ đuôi な giữ 「な」 + 「はずです」 (上手[じょうず]な はずです).","Danh từ + 「の」 + 「はずです」 (休[やす]みの はずです)."],
        meaning: "Chắc chắn là / Đáng lẽ ra là (suy đoán có căn cứ logic, lịch trình hoặc quy luật rõ ràng).",
        usage: "Dùng khi người nói có lý do, bằng chứng hoặc kinh nghiệm cụ thể để tin chắc một sự việc là đúng (nhưng chưa tận mắt xác nhận 100%).",
        examples: [
          ["ミラーさんは 日本[にほん]に 5年[ねん] 住[す]んで いますから、日本語[にほんご]が 上手[じょうず]な はずです。","Anh Miller sống ở Nhật 5 năm rồi nên chắc chắn tiếng Nhật giỏi.","l46_3_1","🗣️ Chắc chắn giỏi tiếng Nhật"],
          ["荷物[にもつ]は 明日[あした] 届[とど]く はずです。","Hành lý chắc chắn ngày mai sẽ giao tới.","l46_3_2","📦 Chắc chắn mai tới"],
          ["田中[たなか]さんは もう 会議室[かいぎしつ]に 来[き]て いる はずです。","Anh Tanaka chắc hẳn đã đến phòng họp rồi.","l46_3_3","🚪 Chắc đã ở phòng họp"],
          ["あの レストランは いつも 込[こ]んで いますから、おいしい はずです。","Nhà hàng kia lúc nào cũng đông nên chắc chắn là ngon.","l46_3_4","🍽️ Đông nên chắc chắn ngon"],
          ["今日[きょう]は 日曜日[にちようび]ですから、銀行[ぎんこう]は 休[やす]みの はずです。","Hôm nay Chủ nhật nên ngân hàng chắc chắn nghỉ.","l46_3_5","🏦 Chủ nhật chắc đóng cửa"],
          ["かぎは かばんの 中[なか]に ある はずです。","Chìa khóa chắc chắn là ở trong túi xách.","l46_3_6","🔑 Chắc chắn ở trong túi"],
          ["薬[くすり]を 飲[の]みましたから、すぐ よく なる はずです。","Vì đã uống thuốc rồi nên chắc chắn sẽ sớm khỏe lại.","l46_3_7","💊 Uống thuốc chắc sẽ khỏe"],
          ["駅[えき]から 歩[ある]いて 5分[ふん]ですから、すぐ 着[つ]く はずです。","Từ ga đi bộ 5 phút nên chắc chắn sẽ tới ngay.","l46_3_8","🚶 Chắc chắn tới ngay"]
        ],
        mcq: [
          ["ミラーさんは 日本語[にほんご]が （　） はずです。",["上手[じょうず]な","上手[じょうず]の","上手[じょうず]だ","上手[じょうず]"],0,"Tính từ đuôi な + 「な」 + はずです → 上手なはずです."],
          ["今日[きょう]は 日曜日[にちようび]ですから、銀行[ぎんこう]は （　） はずです。",["休[やす]みの","休[やす]みな","休[やす]みだ","休[やす]み"],0,"Danh từ + 「の」 + はずです → 休みのはずです."],
          ["荷物[にもつ]は 明日[あした] （　） はずです。",["届[とど]く","届[とど]きます","届[とど]いて","届[とど]こう"],0,"Động từ thể thông thường + はずです → 届くはずです."],
          ["あの 店[みせ]は いつも 人[ひと]が 多[おお]いですから、（　） はずです。",["おいしい","おいしいな","おいしいの","おいしいだ"],0,"Tính từ đuôi い giữ nguyên い + はずです → おいしいはずです."],
          ["かぎは 机[つくえ]の 上[うえ]に （　） はずです。",["ある","あります","あって","ないの"],0,"Thể thông thường của あります là ある → あるはずです."]
        ],
        order: [
          ["Hành lý chắc chắn ngày mai sẽ giao tới.",["荷物[にもつ]は","明日[あした]","届[とど]く はずです。"]],
          ["Chìa khóa chắc chắn là ở trong túi xách.",["かぎは","かばんの 中[なか]に","ある はずです。"]],
          ["Hôm nay là Chủ nhật nên ngân hàng chắc chắn nghỉ.",["今日[きょう]は 日曜日[にちようび]ですから、","銀行[ぎんこう]は","休[やす]みの はずです。"]],
          ["Anh Tanaka chắc hẳn đã đến phòng họp rồi.",["田中[たなか]さんは もう","会議室[かいぎしつ]に","来[き]て いる はずです。"]],
          ["Vì đã uống thuốc nên chắc chắn sẽ sớm khỏe lại.",["薬[くすり]を 飲[の]みましたから、","すぐ","よく なる はずです。"]]
        ],
        translate: [
          ["Cuộc họp chắc chắn bắt đầu lúc 3 giờ.","会議[かいぎ]は 3時[じ]に 始[はじ]まる はずです。","始[はじ]まるはずです"],
          ["Hôm nay anh Yamada chắc chắn nghỉ làm.","今日[きょう]、山田[やまだ]さんは 休[やす]みの はずです。","休[やす]みのはずです"],
          ["Bưu phẩm chắc chắn đã đến rồi.","荷物[にもつ]は もう 着[つ]いた はずです。","着[つ]いたはずです"],
          ["Bộ phim này chắc chắn rất hay.","この 映画[えいが]は とても おもしろい はずです。","おもしろいはずです"],
          ["Nhà ga chắc chắn ở gần đây.","駅[えき]は この 近[ちか]くに ある はずです。","あるはずです"]
        ]
      },
      {
        id: "46-4",
        name: "V / いA / なAな / Nの はずが ありません (Không thể nào có chuyện...)",
        formula: "V(thể thông thường) / いA / なAな / Nの + はずが ありません。",
        conjugation: ["Cách chia phía trước giống hệt mẫu 「はずです」: V(thông thường) / いA / なAな / Nの + 「はずが ありません」.","Dạng nói thân mật: 「〜はずが ない」 hoặc 「〜はずない」.","Chú ý sự khác biệt: 「Vない はずです」 (chắc chắn là không V) vs 「Vる はずが ありません」 (không thể nào có chuyện V)."],
        meaning: "Không thể nào có chuyện... (phủ định mạnh mẽ dựa trên căn cứ rõ ràng).",
        usage: "Dùng để bác bỏ hoàn toàn một khả năng nào đó vì thực tế hoặc lý lẽ cho thấy điều đó không thể xảy ra.",
        examples: [
          ["山田[やまだ]さんは 出張中[しゅっちょうちゅう]ですから、会社[かいしゃ]に いる はずが ありません。","Anh Yamada đang đi công tác nên không thể nào có mặt ở công ty được.","l46_4_1","💺 Không thể ở công ty"],
          ["あんなに 練習[れんしゅう]したんですから、試合[しあい]に 負[ま]ける はずが ありません。","Đã luyện tập nhiều thế thì không thể nào thua trận được.","l46_4_2","🏆 Không thể thua trận"],
          ["まだ 5月[がつ]ですから、雪[ゆき]が 降[ふ]る はずが ありません。","Mới là tháng 5 nên không thể nào có tuyết rơi được.","l46_4_3","🌸 Tháng 5 sao có tuyết"],
          ["まじめな 佐藤[さとう]さんが 遅刻[ちこく]する はずが ありません。","Anh Sato nghiêm túc thế thì không thể nào đi muộn được.","l46_4_4","⌚ Không thể đi muộn"],
          ["昨日[きのう] 修理[しゅうり]した ばかりですから、もう 壊[こわ]れる はずが ありません。","Vừa mới sửa hôm qua nên không thể nào hỏng ngay được.","l46_4_5","🔧 Mới sửa sao hỏng ngay"],
          ["こんな 簡単[かんたん]な 問題[もんだい]が わからない はずが ありません。","Bài đơn giản thế này thì không thể nào không hiểu được.","l46_4_6","✏️ Không thể không biết"],
          ["彼[かれ]は 泳[およ]げませんから、海[うみ]へ 行[い]く はずが ありません。","Anh ấy không biết bơi nên không thể nào đi biển được.","l46_4_7","🏊 Không thể đi biển"],
          ["こんな 遅[おそ]い 時間[じかん]に 店[みせ]が 開[あ]いて いる はずが ありません。","Giờ muộn thế này thì không thể nào cửa hàng còn mở được.","l46_4_8","🌙 Muộn rồi sao còn mở"]
        ],
        mcq: [
          ["山田[やまだ]さんは 出張中[しゅっちょうちゅう]ですから、今日[きょう] 会社[かいしゃ]に いる （　）。",["はずが ありません","はずです","ばかりです","ところです"],0,"Đang đi công tác → không thể nào có ở công ty → はずがありません."],
          ["まだ 5月[がつ]ですから、雪[ゆき]が （　） はずが ありません。",["降[ふ]る","降[ふ]ります","降[ふ]って","降[ふ]ろう"],0,"Trước 「はずがありません」 dùng động từ thể thông thường → 降るはずがありません."],
          ["昨日[きのう] 修理[しゅうり]した ばかりですから、もう 壊[こわ]れる はず（　） ありません。",["が","を","に","で"],0,"Cố định cụm phủ định mạnh: 「はずが ありません」."],
          ["まじめな 彼[かれ]が 嘘[うそ]を つく （　） ありません。",["はずが","ばかりが","ところが","つもりが"],0,"Không thể nào có chuyện anh ấy nói dối → はずがありません."],
          ["こんな 遅[おそ]い 時間[じかん]に 銀行[ぎんこう]が （　） はずが ありません。",["開[あ]いて いる","開[あ]けて いる","開[あ]いて います","開[あ]くの"],0,"Trạng thái đang mở (tự động từ 開[あ]く) chia thể thông thường → 開いているはずがありません."]
        ],
        order: [
          ["Mới tháng 5 nên không thể nào có tuyết rơi được.",["まだ 5月[がつ]ですから、","雪[ゆき]が","降[ふ]る はずが ありません。"]],
          ["Anh Yamada đang đi công tác nên không thể có ở công ty.",["山田[やまだ]さんは 出張中[しゅっちょうちゅう]ですから、","会社[かいしゃ]に いる","はずが ありません。"]],
          ["Anh Sato nghiêm túc thế không thể nào đi muộn được.",["まじめな 佐藤[さとう]さんが","遅刻[ちこく]する","はずが ありません。"]],
          ["Giờ muộn thế này cửa hàng không thể nào còn mở.",["こんな 遅[おそ]い 時間[じかん]に","店[みせ]が 開[あ]いて いる","はずが ありません。"]],
          ["Bài đơn giản thế này không thể nào không hiểu được.",["こんな 簡単[かんたん]な 問題[もんだい]が","わからない","はずが ありません。"]]
        ],
        translate: [
          ["Không thể nào có chuyện anh ấy quên.","彼[かれ]が 忘[わす]れる はずが ありません。","はずがありません"],
          ["Mới mua hôm qua nên không thể nào hỏng được.","昨日[きのう] 買[か]った ばかりですから、壊[こわ]れる はずが ありません。","壊[こわ]れるはずがありません"],
          ["Chuyện đó không thể nào là thật được.","そんな ことは 本当[ほんとう]の はずが ありません。","本当[ほんとう]のはずがありません"],
          ["Giờ này ngân hàng không thể nào còn mở.","今[いま]の 時間[じかん]に 銀行[ぎんこう]が 開[あ]いて いる はずが ありません。","開[あ]いているはずがありません"],
          ["Mùa hè thì không thể nào lạnh được.","夏[なつ]ですから、寒[さむ]い はずが ありません。","寒[さむ]いはずがありません"]
        ]
      }
    ]
  },
  {
    id: 47,
    jp: "第[だい]47課[か]",
    title: "Truyền đạt thông tin & Suy đoán qua giác quan (そうです・ようです)",
    patterns: [
      {
        id: "47-1",
        name: "Thể thông thường + そうです (Nghe nói là...)",
        formula: "V(thông thường) / いA / なAだ / Nだ + そうです。",
        conjugation: ["Động từ thể thông thường (Vる・Vない・Vた) + 「そうです」 (降[ふ]る そうです / あった そうです).","Tính từ đuôi い giữ nguyên い + 「そうです」 (寒[さむ]い そうです / おもしろい そうです).","Tính từ đuôi な và Danh từ phải có 「だ」 trước 「そうです」: きれいだ そうです / 雨[あめ]だ そうです.","Chú ý: KHÔNG có dạng phủ định 「そうではありません」; nếu phủ định thì chia phủ định ở vế trước (降[ふ]らない そうです)."],
        meaning: "Nghe nói là... (truyền đạt lại thông tin nghe được hoặc đọc được từ người khác, báo chí, TV...).",
        usage: "Dùng để kể lại thông tin mà bản thân không trực tiếp chứng kiến mà biết qua nguồn khác (dự báo thời tiết, bạn bè, tin tức). Khác với 「Vます + そうです」 (trông có vẻ sắp...).",
        examples: [
          ["明日[あした]は 雨[あめ]が 降[ふ]る そうです。","Nghe nói ngày mai trời sẽ mưa.","l47_1_1","☔ Nghe nói mai mưa"],
          ["あの 映画[えいが]は とても おもしろい そうです。","Nghe nói bộ phim kia hay lắm.","l47_1_2","🎬 Nghe nói phim hay"],
          ["北海道[ほっかいどう]は もう とても 寒[さむ]い そうです。","Nghe nói ở Hokkaido trời đã lạnh lắm rồi.","l47_1_3","❄️ Nghe nói rất lạnh"],
          ["来月[らいげつ]、駅[えき]の 前[まえ]に 新[あたら]しい スーパーが できる そうです。","Nghe nói tháng sau trước ga sẽ mở siêu thị mới.","l47_1_4","🛒 Sắp có siêu thị mới"],
          ["田中[たなか]さんは 来年[らいねん] 結婚[けっこん]する そうです。","Nghe nói năm sau anh Tanaka sẽ kết hôn.","l47_1_5","💒 Nghe nói sắp kết hôn"],
          ["京都[きょうと]の 紅葉[こうよう]は 今[いま] とても きれい だ そうです。","Nghe nói lá đỏ ở Kyoto bây giờ đẹp lắm.","l47_1_6","🍁 Nghe nói lá đỏ đẹp"],
          ["昨日[きのう]の 夜[よる]、大[おお]きい 地震[じしん]が あった そうです。","Nghe nói tối qua đã có trận động đất lớn.","l47_1_7","📰 Nghe nói có động đất"],
          ["ミラーさんは 今日[きょう] 会社[かいしゃ]を 休[やす]む そうです。","Nghe nói hôm nay anh Miller nghỉ làm.","l47_1_8","📞 Nghe nói hôm nay nghỉ"]
        ],
        mcq: [
          ["京都[きょうと]の 紅葉[こうよう]は 今[いま] とても （　） そうです。",["きれいだ","きれいな","きれい","きれいの"],0,"Truyền đạt thông tin với tính từ đuôi な → なA + だ + そうです."],
          ["明日[あした]は 雨[あめ]が （　） そうです。",["降[ふ]る","降[ふ]り","降[ふ]って","降[ふ]ります"],0,"Truyền đạt thông tin (nghe nói) dùng thể thông thường → 降るそうです."],
          ["北海道[ほっかいどう]は もう とても （　） そうです。",["寒[さむ]い","寒[さむ]く","寒[さむ]","寒[さむ]いだ"],0,"Tính từ đuôi い giữ nguyên い + そうです → 寒いそうです."],
          ["昨日[きのう]の 夜[よる]、大[おお]きい 地震[じしん]が （　） そうです。",["あった","あるの","あり","ありました"],0,"Sự việc tối qua (quá khứ thể thông thường) → あったそうです."],
          ["明日[あした]は 会議[かいぎ]が （　） そうです。",["ない","ありません","なく","ないだ"],0,"Phủ định chia ở thể thông thường vế trước → ないそうです."]
        ],
        order: [
          ["Nghe nói ngày mai trời sẽ mưa.",["明日[あした]は","雨[あめ]が","降[ふ]る そうです。"]],
          ["Nghe nói bộ phim kia hay lắm.",["あの 映画[えいが]は","とても","おもしろい そうです。"]],
          ["Nghe nói lá đỏ ở Kyoto bây giờ đẹp lắm.",["京都[きょうと]の 紅葉[こうよう]は","今[いま] とても","きれいだ そうです。"]],
          ["Nghe nói năm sau anh Tanaka sẽ kết hôn.",["田中[たなか]さんは","来年[らいねん]","結婚[けっこん]する そうです。"]],
          ["Nghe nói hôm nay anh Miller nghỉ làm.",["ミラーさんは","今日[きょう] 会社[かいしゃ]を","休[やす]む そうです。"]]
        ],
        translate: [
          ["Nghe nói món ăn của quán này ngon lắm.","この 店[みせ]の 料理[りょうり]は おいしい そうです。","おいしいそうです"],
          ["Nghe nói tuần sau có bài kiểm tra.","来週[らいしゅう]、試験[しけん]が ある そうです。","あるそうです"],
          ["Nghe nói hôm nay cô Sato không đến.","今日[きょう]、佐藤[さとう]さんは 来[こ]ない そうです。","来[こ]ないそうです"],
          ["Nghe nói căn phòng đó rất yên tĩnh.","その 部屋[へや]は とても 静[しず]かだ そうです。","静[しず]かだそうです"],
          ["Nghe nói hôm qua trời đã có tuyết rơi.","昨日[きのう]、雪[ゆき]が 降[ふ]った そうです。","降[ふ]ったそうです"]
        ]
      },
      {
        id: "47-2",
        name: "V / いA / なAな / Nの ようです (Hình như là / Có vẻ như là)",
        formula: "V(thông thường) / いA / なAな / Nの + ようです。",
        conjugation: ["Động từ thể thông thường (Vる・Vている・Vた・Vない) + 「ようです」.","Tính từ đuôi い giữ nguyên い + 「ようです」 (寒[さむ]い ようです).","Tính từ đuôi な + 「な」 + 「ようです」 (静[しず]かな ようです).","Danh từ + 「の」 + 「ようです」 (留守[るす]の ようです / 雨[あめ]の ようです)."],
        meaning: "Hình như là / Có vẻ như là (suy đoán chủ quan dựa trên điều mắt thấy, tai nghe hoặc tình huống thực tế).",
        usage: "Dùng khi người nói quan sát dấu hiệu thực tế xung quanh (thấy người đi đường che ô, thấy đèn trong phòng sáng, thấy ai đó đeo khẩu trang...) rồi tự suy đoán.",
        examples: [
          ["外[そと]は 雨[あめ]が 降[ふ]って いる ようです。","Bên ngoài hình như trời đang mưa.","l47_2_1","🌧️ Hình như đang mưa"],
          ["誰[だれ]か 部屋[へや]に いる ようです。","Hình như có ai đó đang ở trong phòng.","l47_2_2","💡 Hình như có người"],
          ["田中[たなか]さんは 風邪[かぜ]を 引[ひ]いた ようです。","Anh Tanaka hình như bị cảm rồi.","l47_2_3","😷 Hình như bị cảm"],
          ["この ケーキは とても おいしい ようです。","Cái bánh kem này có vẻ rất ngon.","l47_2_4","🍰 Có vẻ rất ngon"],
          ["外[そと]は とても 寒[さむ]い ようです。","Bên ngoài có vẻ rất lạnh.","l47_2_5","🧣 Bên ngoài có vẻ lạnh"],
          ["隣[となり]の 部屋[へや]は 留守[るす]の ようです。","Phòng bên cạnh hình như đi vắng rồi.","l47_2_6","🚪 Hình như đi vắng"],
          ["あの 人[ひと]は 日本人[にほんじん]では ない ようです。","Người kia hình như không phải người Nhật.","l47_2_7","🗺️ Hình như là khách du lịch"],
          ["道[みち]が 込[こ]んで いる ようです。","Đường hình như đang bị tắc.","l47_2_8","🚗 Hình như tắc đường"]
        ],
        mcq: [
          ["隣[となり]の 部屋[へや]は （　） ようです。",["留守[るす]の","留守[るす]だ","留守[るす]な","留守[るす]"],0,"Danh từ + 「の」 + ようです → 留守のようです."],
          ["外[そと]は 雨[あめ]が （　） いる ようです。",["降[ふ]って","降[ふ]る","降[ふ]った","降[ふ]り"],0,"Đang mưa → 降っている + ようです."],
          ["田中[たなか]さんは 風邪[かぜ]を （　） ようです。",["引[ひ]いた","引[ひ]いて","引[ひ]きます","引[ひ]くの"],0,"Hình như đã bị cảm → 引いたようです."],
          ["外[そと]は とても （　） ようです。",["寒[さむ]い","寒[さむ]いな","寒[さむ]いの","寒[さむ]いだ"],0,"Tính từ đuôi い giữ nguyên い + ようです → 寒いようです."],
          ["誰[だれ]か 部屋[へや]に （　） ようです。",["いる","います","いて","いるの"],0,"Động từ thể thông thường + ようです → いるようです."]
        ],
        order: [
          ["Bên ngoài hình như trời đang mưa.",["外[そと]は","雨[あめ]が","降[ふ]って いる ようです。"]],
          ["Hình như có ai đó đang ở trong phòng.",["誰[だれ]か","部屋[へや]に","いる ようです。"]],
          ["Anh Tanaka hình như bị cảm rồi.",["田中[たなか]さんは","風邪[かぜ]を","引[ひ]いた ようです。"]],
          ["Phòng bên cạnh hình như đi vắng rồi.",["隣[となり]の 部屋[へや]は","留守[るす]の","ようです。"]],
          ["Đường hình như đang bị tắc.",["道[みち]が","込[こ]んで いる","ようです。"]]
        ],
        translate: [
          ["Hình như trời sắp mưa rồi.","雨[あめ]が 降[ふ]る ようです。","降[ふ]るようです"],
          ["Anh ấy hình như đang bận.","彼[かれ]は 忙[いそが]しい ようです。","忙[いそが]しいようです"],
          ["Hình như máy tính bị hỏng rồi.","パソコンが 故障[こしょう]した ようです。","故障[こしょう]したようです"],
          ["Phòng bên cạnh có vẻ rất yên tĩnh.","隣[となり]の 部屋[へや]は 静[しず]かな ようです。","静[しず]かなようです"],
          ["Hình như mọi người đã về hết rồi.","みんな もう 帰[かえ]った ようです。","帰[かえ]ったようです"]
        ]
      },
      {
        id: "47-3",
        name: "Nの / A + におい・味・音・声 が します (Có mùi / vị / âm thanh / giọng nói)",
        formula: "Nの / いA / なAな + におい / 味[あじ] / 音[おと] / 声[こえ] が します。",
        conjugation: ["Cảm nhận bằng mũi (mùi): 「においが します」 (いい におい / 変[へん]な におい / にんにくの におい).","Cảm nhận bằng lưỡi (vị): 「味[あじ]が します」 (りんごの 味[あじ] / 抹茶[まっちゃ]の 味[あじ]).","Cảm nhận bằng tai: tiếng vật thể là 「音[おと]が します」 (ピアノの 音[おと] / 雷[かみなり]の 音[おと]); giọng người/động vật là 「声[こえ]が します」 (子供[こども]の 声[こえ])."],
        meaning: "Cảm thấy có mùi / có vị / có âm thanh / có tiếng nói vọng tới (qua các giác quan).",
        usage: "Dùng để diễn tả hiện tượng tự nhiên tác động vào giác quan của người nói (ngửi thấy mùi, nếm thấy vị, nghe thấy tiếng động hoặc giọng nói).",
        examples: [
          ["台所[だいどころ]から いい においが します。","Từ nhà bếp tỏa ra mùi thơm lắm.","l47_3_1","🍲 Mùi thơm từ bếp"],
          ["この ジュースは りんごの 味[あじ]が します。","Nước ép này có vị táo.","l47_3_2","🍎 Có vị táo"],
          ["変[へん]な においが します。","Có mùi lạ quá.","l47_3_3","🍞 Có mùi khét lạ"],
          ["隣[となり]の 部屋[へや]から ピアノの 音[おと]が します。","Từ phòng bên cạnh có tiếng đàn piano.","l47_3_4","🎹 Tiếng đàn piano"],
          ["外[そと]から 子供[こども]の 声[こえ]が します。","Từ bên ngoài có tiếng trẻ con vọng vào.","l47_3_5","👧 Tiếng trẻ con"],
          ["この 料理[りょうり]は にんにくの においが します。","Món ăn này có mùi tỏi.","l47_3_6","🧄 Có mùi tỏi"],
          ["外[そと]から 雷[かみなり]の 音[おと]が します。","Từ bên ngoài có tiếng sấm.","l47_3_7","⚡ Tiếng sấm ngoài trời"],
          ["この お菓子[かし]は 抹茶[まっちゃ]の 味[あじ]が します。","Bánh kẹo này có vị trà xanh matcha.","l47_3_8","🍵 Vị trà xanh matcha"]
        ],
        mcq: [
          ["台所[だいどころ]から いい におい（　） します。",["が","を","に","で"],0,"Cụm cố định chỉ cảm giác giác quan luôn dùng trợ từ 「が」: においがします."],
          ["外[そと]から 子供[こども]の （　）が します。",["声[こえ]","音[おと]","味[あじ]","におい"],0,"Tiếng nói/cười của người dùng 「声[こえ]」 (không dùng 音)."],
          ["隣[となり]の 部屋[へや]から ピアノの （　）が します。",["音[おと]","声[こえ]","におい","味[あじ]"],0,"Âm thanh phát ra từ nhạc cụ/vật thể dùng 「音[おと]」."],
          ["この ケーキは いちごの 味[あじ]が （　）。",["します","あります","なります","います"],0,"Có vị gì đó → 味[あじ]が します."],
          ["（　） においが します。何[なに]か 焦[こ]げて いませんか。",["変[へん]な","変[へん]の","変[へん]だ","変[へん]に"],0,"変[へん] (lạ) là tính từ đuôi な → 変な においがします."]
        ],
        order: [
          ["Từ nhà bếp tỏa ra mùi thơm lắm.",["台所[だいどころ]から","いい においが","します。"]],
          ["Nước ép này có vị táo.",["この ジュースは","りんごの 味[あじ]が","します。"]],
          ["Từ phòng bên cạnh có tiếng đàn piano.",["隣[となり]の 部屋[へや]から","ピアノの 音[おと]が","します。"]],
          ["Từ bên ngoài có tiếng trẻ con vọng vào.",["外[そと]から","子供[こども]の 声[こえ]が","します。"]],
          ["Bánh kẹo này có vị trà xanh matcha.",["この お菓子[かし]は","抹茶[まっちゃ]の 味[あじ]が","します。"]]
        ],
        translate: [
          ["Có mùi cà phê thơm lắm.","コーヒーの いい においが します。","においがします"],
          ["Món súp này có vị cay.","この スープは 辛[から]い 味[あじ]が します。","味[あじ]がします"],
          ["Bên ngoài có tiếng mưa rơi.","外[そと]から 雨[あめ]の 音[おと]が します。","音[おと]がします"],
          ["Từ hành lang có tiếng người nói chuyện.","廊下[ろうか]から 人[ひと]の 声[こえ]が します。","声[こえ]がします"],
          ["Có âm thanh lạ phát ra từ chiếc máy.","機械[きかい]から 変[へん]な 音[おと]が します。","変[へん]な音[おと]がします"]
        ]
      },
      {
        id: "47-4",
        name: "Nに よると、〜そうです (Theo như nguồn tin N thì nghe nói là...)",
        formula: "N(nguồn tin) + に よると、〜(thể thông thường) + そうです。",
        conjugation: ["Danh từ chỉ nguồn thông tin + 「に よると、」 đứng ở đầu câu.","Các nguồn tin hay gặp: 天気予報[てんきよほう] (dự báo thời tiết), 新聞[しんぶん] (báo), ニュース (bản tin), ガイドブック (sách hướng dẫn), 〜さんの 話[はなし] (lời kể của anh/chị...), インターネット (mạng).","Cuối câu kết thúc bằng 「〜そうです」 (nghe nói là) để khớp cấu trúc trích dẫn nguồn."],
        meaning: "Theo như [nguồn tin N] thì nghe nói là...",
        usage: "Dùng khi muốn nêu rõ xuất xứ của thông tin truyền đạt để tăng độ tin cậy và khách quan cho câu nói.",
        examples: [
          ["天気予報[てんきよほう]に よると、明日[あした]は 晴[は]れる そうです。","Theo dự báo thời tiết thì nghe nói ngày mai trời sẽ nắng.","l47_4_1","☀️ Theo dự báo trời nắng"],
          ["新聞[しんぶん]に よると、来月[らいげつ] 電気代[でんきだい]が 高[たか]く なる そうです。","Theo báo chí thì nghe nói tháng sau tiền điện sẽ tăng.","l47_4_2","📰 Theo báo tiền điện tăng"],
          ["ニュースに よると、昨日[きのう]の 火事[かじ]で けが人[にん]は なかった そうです。","Theo bản tin thì nghe nói vụ cháy hôm qua không có ai bị thương.","l47_4_3","📺 Theo bản tin TV"],
          ["田中[たなか]さんの 話[はなし]に よると、新[あたら]しい 部長[ぶちょう]は 優[やさ]しい 人[ひと] だ そうです。","Theo lời anh Tanaka thì nghe nói trưởng phòng mới rất hiền.","l47_4_4","💬 Theo lời anh Tanaka"],
          ["ガイドブックに よると、この お寺[てら]は 500年[ねん] 前[まえ]に 建[た]てられた そうです。","Theo sách hướng dẫn thì nghe nói ngôi chùa này xây từ 500 năm trước.","l47_4_5","⛩️ Theo sách hướng dẫn"],
          ["インターネットに よると、この 店[みせ]の ラーメンは とても 有名[ゆうめい] だ そうです。","Theo trên mạng thì nghe nói mì ramen quán này rất nổi tiếng.","l47_4_6","📱 Theo thông tin trên mạng"],
          ["医者[いしゃ]の 話[はなし]に よると、もうすぐ 退院[たいいん]できる そうです。","Theo lời bác sĩ thì nghe nói sắp được xuất viện rồi.","l47_4_7","🩺 Theo lời bác sĩ"],
          ["友達[ともだち]の メールに よると、来週[らいしゅう] 東京[とうきょう]へ 来[く]る そうです。","Theo email của bạn thì nghe nói tuần sau bạn ấy sẽ đến Tokyo.","l47_4_8","✉️ Theo email của bạn"]
        ],
        mcq: [
          ["天気予報[てんきよほう]（　）、明日[あした]は 晴[は]れる そうです。",["に よると","に ついて","に して","を とおして"],0,"Trích dẫn nguồn tin kết hợp với 「そうです」 dùng 「Nに よると」."],
          ["田中[たなか]さんの 話[はなし]に よると、新[あたら]しい 部長[ぶちょう]は 優[やさ]しい 人[ひと]（　） そうです。",["だ","な","の","で"],0,"Danh từ (人[ひと]) + だ + そうです."],
          ["新聞[しんぶん]に よると、来月[らいげつ] 電気代[でんきだい]が 高[たか]く なる （　）。",["そうです","はずです","ばかりです","ところです"],0,"Đi cặp chuẩn với 「Nに よると」 là 「〜そうです」."],
          ["インターネットに よると、あの 店[みせ]は とても （　） そうです。",["有名[ゆうめい]だ","有名[ゆうめい]な","有名[ゆうめい]","有名[ゆうめい]の"],0,"Tính từ đuôi な + だ + そうです → 有名だそうです."],
          ["医者[いしゃ]の 話[はなし]に よると、もうすぐ 退院[たいいん]（　） そうです。",["できる","できます","できて","でき"],0,"Động từ thể thông thường + そうです → できるそうです."]
        ],
        order: [
          ["Theo dự báo thời tiết thì nghe nói ngày mai trời sẽ nắng.",["天気予報[てんきよほう]に よると、","明日[あした]は","晴[は]れる そうです。"]],
          ["Theo báo chí thì nghe nói tháng sau tiền điện sẽ tăng.",["新聞[しんぶん]に よると、","来月[らいげつ] 電気代[でんきだい]が","高[たか]く なる そうです。"]],
          ["Theo lời bác sĩ thì nghe nói sắp được xuất viện rồi.",["医者[いしゃ]の 話[はなし]に よると、","もうすぐ","退院[たいいん]できる そうです。"]],
          ["Theo trên mạng thì nghe nói mì ramen quán này rất nổi tiếng.",["インターネットに よると、","この 店[みせ]の ラーメンは","とても 有名[ゆうめい]だ そうです。"]],
          ["Theo email của bạn thì tuần sau bạn ấy sẽ đến Tokyo.",["友達[ともだち]の メールに よると、","来週[らいしゅう]","東京[とうきょう]へ 来[く]る そうです。"]]
        ],
        translate: [
          ["Theo dự báo thời tiết, tối nay sẽ có tuyết rơi.","天気予報[てんきよほう]に よると、今晩[こんばん] 雪[ゆき]が 降[ふ]る そうです。","によると"],
          ["Theo báo chí, năm nay mùa hè sẽ rất nóng.","新聞[しんぶん]に よると、今年[ことし]の 夏[なつ]は とても 暑[あつ]い そうです。","暑[あつ]いそうです"],
          ["Theo bản tin, sáng nay đã có tai nạn.","ニュースに よると、今朝[けさ] 事故[じこ]が あった そうです。","あったそうです"],
          ["Theo lời bạn tôi, bộ phim đó rất hay.","友達[ともだち]の 話[はなし]に よると、その 映画[えいが]は とても おもしろい そうです。","話[はなし]によると"],
          ["Theo sách hướng dẫn, bảo tàng này đóng cửa thứ Hai.","ガイドブックに よると、この 美術館[びじゅつかん]は 月曜日[げつようび]が 休[やす]みだ そうです。","休[やす]みだそうです"]
        ]
      }
    ]
  },
  {
    id: 48,
    jp: "第[だい]48課[か]",
    title: "Thể sai khiến (Vさせます — Bắt / Cho phép)",
    patterns: [
      {
        id: "48-1",
        name: "Cách chia Thể sai khiến & Tự động từ (N1 は N2 を Vさせます)",
        formula: "N1 は + N2 を + V(tự động từ)させます。",
        conjugation: ["Nhóm I: Đổi âm cuối cột 「い」 sang cột 「あ」 + 「せます」 (行[い]きます → 行[い]かせます / 買[か]います → 買[か]わせます / 休[やす]みます → 休[やす]ませます).","Nhóm II: Bỏ 「ます」 + 「させます」 (寝[ね]ます → 寝[ね]させます / 食[た]べます → 食[た]べさせます).","Nhóm III: します → させます / 来[き]ます → 来[こ]させます (出張[しゅっちょう]します → 出張[しゅっちょう]させます).","Với tự động từ (không có tân ngữ 「を」), người thực hiện hành động (N2) đi với trợ từ 「を」."],
        meaning: "N1 bắt / yêu cầu / cho phép N2 làm hành động V.",
        usage: "Dùng khi người có vị trí cao hơn (sếp, thầy cô, bố mẹ, bác sĩ...) yêu cầu, cử đi hoặc cho phép cấp dưới/con cái làm một việc gì đó.",
        examples: [
          ["部長[ぶちょう]は 鈴木[すずき]さんを 大阪[おおさか]へ 出張[しゅっちょう]させます。","Trưởng phòng cử anh Suzuki đi công tác Osaka.","l48_1_1","💼 Cử đi công tác"],
          ["母[はは]は 弟[おとうと]を 早[はや]く 寝[ね]させます。","Mẹ bắt em trai đi ngủ sớm.","l48_1_2","🛏️ Bắt ngủ sớm"],
          ["先生[せんせい]は 学生[がくせい]を 立[た]たせます。","Thầy giáo bảo học sinh đứng dậy.","l48_1_3","🏫 Bảo đứng dậy"],
          ["父[ちち]は 娘[むすめ]を アメリカへ 留学[りゅうがく]させます。","Bố cho con gái đi du học Mỹ.","l48_1_4","✈️ Cho đi du học"],
          ["親[おや]は 子供[こども]を 公園[こうえん]で 遊[あそ]ばせます。","Bố mẹ cho con chơi ở công viên.","l48_1_5","🛝 Cho chơi công viên"],
          ["課長[かちょう]は 部下[ぶか]を 早[はや]く 帰[かえ]らせます。","Trưởng ban cho cấp dưới về sớm.","l48_1_6","🏢 Cho về sớm"],
          ["医者[いしゃ]は 患者[かんじゃ]を 1週間[いっしゅうかん] 休[やす]ませます。","Bác sĩ cho bệnh nhân nghỉ ngơi 1 tuần.","l48_1_7","🩺 Cho nghỉ 1 tuần"],
          ["両親[りょうしん]は 息子[むすこ]を 一人[ひとり]で 住[す]まわせます。","Bố mẹ để con trai sống một mình.","l48_1_8","🏠 Để sống tự lập"]
        ],
        mcq: [
          ["部長[ぶちょう]は 田中[たなか]さん（　） 東京[とうきょう]へ 出張[しゅっちょう]させました。",["を","に","で","へ"],0,"出張します là tự động từ → người nhận lệnh đi với trợ từ 「を」."],
          ["母[はは]は 弟[おとうと]を 9時[くじ]に （　）。",["寝[ね]させます","寝[ね]せます","寝[ね]られます","寝[ね]させますか"],0,"寝ます là động từ nhóm II → bỏ ます + させます = 寝させます."],
          ["課長[かちょう]は 部下[ぶか]を 早[はや]く （　）。",["帰[かえ]らせます","帰[かえ]させます","帰[かえ]れます","帰[かえ]ります"],0,"帰ります thuộc nhóm I (り → ら + せます) → 帰らせます."],
          ["医者[いしゃ]は 患者[かんじゃ]を 3日[みっか] （　）。",["休[やす]ませました","休[やす]させました","休[やす]まれました","休[やす]みました"],0,"休みます thuộc nhóm I (み → ま + せます) → 休ませました."],
          ["先生[せんせい]は 学生[がくせい]を 自由[じゆう]に （　）。",["遊[あそ]ばせます","遊[あそ]べます","遊[あそ]びさせます","遊[あそ]ばれます"],0,"遊びます thuộc nhóm I (び → ば + せます) → 遊ばせます."]
        ],
        order: [
          ["Trưởng phòng cử anh Suzuki đi công tác Osaka.",["部長[ぶちょう]は","鈴木[すずき]さんを","大阪[おおさか]へ","出張[しゅっちょう]させます。"]],
          ["Mẹ bắt em trai đi ngủ sớm.",["母[はは]は","弟[おとうと]を","早[はや]く","寝[ね]させます。"]],
          ["Bố cho con gái đi du học Mỹ.",["父[ちち]は","娘[むすめ]を","アメリカへ","留学[りゅうがく]させます。"]],
          ["Trưởng ban cho cấp dưới về sớm.",["課長[かちょう]は","部下[ぶか]を","早[はや]く","帰[かえ]らせます。"]],
          ["Bố mẹ cho con chơi ở công viên.",["親[おや]は","子供[こども]を","公園[こうえん]で","遊[あそ]ばせます。"]]
        ],
        translate: [
          ["Thầy giáo bảo học sinh đứng dậy.","先生[せんせい]は 学生[がくせい]を 立[た]たせます。","立[た]たせます"],
          ["Bác sĩ cho bệnh nhân nghỉ 1 tuần.","医者[いしゃ]は 患者[かんじゃ]を 1週間[いっしゅうかん] 休[やす]ませます。","休[やす]ませます"],
          ["Mẹ bắt con ngủ sớm.","母[はは]は 子供[こども]を 早[はや]く 寝[ね]させます。","寝[ね]させます"],
          ["Bố mẹ để con trai sống một mình.","両親[りょうしん]は 息子[むすこ]を 一人[ひとり]で 住[す]まわせます。","住[す]まわせます"],
          ["Trưởng phòng cử nhân viên đi Tokyo.","部長[ぶちょう]は 社員[しゃいん]を 東京[とうきょう]へ 行[い]かせます。","行[い]かせます"]
        ]
      },
      {
        id: "48-2",
        name: "Thể sai khiến với Tha động từ (N1 は N2 に N3 を Vさせます)",
        formula: "N1 は + N2 に + N3 を + V(tha động từ)させます。",
        conjugation: ["Khi động từ đã có tân ngữ đi kèm 「N3 を」, người thực hiện hành động (N2) BẮT BUỘC đổi sang trợ từ 「に」 để tránh lặp hai 「を」 trong cùng một câu.","Ví dụ: 野菜[やさい]を 食[た]べます → 母[はは]は 子供[こども]に 野菜[やさい]を 食[た]べさせます.","Động từ sai khiến chia xong hoạt động như động từ nhóm II (thể て: 食べさせて, thể た: 食べさせた)."],
        meaning: "N1 bắt / yêu cầu / cho phép N2 làm việc [N3 を V].",
        usage: "Rất hay dùng trong gia đình, trường học, công sở khi sai bảo hoặc tạo điều kiện cho ai làm việc có đối tượng cụ thể.",
        examples: [
          ["母[はは]は 子供[こども]に 野菜[やさい]を 食[た]べさせます。","Mẹ bắt con ăn rau.","l48_2_1","🥦 Bắt ăn rau"],
          ["先生[せんせい]は 学生[がくせい]に 漢字[かんじ]を 書[か]かせます。","Cô giáo cho học sinh viết chữ Hán.","l48_2_2","✍️ Cho viết Kanji"],
          ["父[ちち]は 妹[いもうと]に ピアノを 習[なら]わせます。","Bố cho em gái học đàn piano.","l48_2_3","🎹 Cho học piano"],
          ["部長[ぶちょう]は 社員[しゃいん]に レポートを 出[だ]させます。","Trưởng phòng yêu cầu nhân viên nộp báo cáo.","l48_2_4","📄 Yêu cầu nộp báo cáo"],
          ["母[はは]は 私[わたし]に 部屋[へや]を 掃除[そうじ]させます。","Mẹ bắt tôi dọn phòng.","l48_2_5","🧹 Bắt dọn phòng"],
          ["先生[せんせい]は 生徒[せいと]に 辞書[じしょ]を 調[しら]べさせます。","Thầy giáo bảo học sinh tra từ điển.","l48_2_6","📖 Bảo tra từ điển"],
          ["姉[あね]は 弟[おとうと]に 荷物[にもつ]を 持[も]たせます。","Chị gái bắt em trai xách đồ.","l48_2_7","🛍️ Bắt xách đồ"],
          ["両親[りょうしん]は 娘[むすめ]に 好[す]きな 仕事[しごと]を 選[えら]ばせます。","Bố mẹ để con gái tự chọn công việc yêu thích.","l48_2_8","🌟 Để tự chọn nghề"]
        ],
        mcq: [
          ["母[はは]は 子供[こども]（　） 野菜[やさい]を 食[た]べさせます。",["に","を","で","が"],0,"食べます là tha động từ có tân ngữ 「野菜を」 → người thực hiện dùng 「に」."],
          ["父[ちち]は 妹[いもうと]に ピアノを （　）。",["習[なら]わせます","習[なら]あせます","習[なら]させます","習[なら]われます"],0,"習います tận cùng bằng 「い」 → đổi thành 「わ」 + せます = 習わせます."],
          ["先生[せんせい]は 学生[がくせい]に 漢字[かんじ]を （　）。",["書[か]かせます","書[か]せます","書[か]させます","書[か]かれます"],0,"書きます thuộc nhóm I (き → か + せます) → 書かせます."],
          ["姉[あね]は 弟[おとうと]に 重[おも]い 荷物[にもつ]を （　）。",["持[も]たせました","持[も]ちさせました","持[も]てました","持[も]たれました"],0,"持ちます thuộc nhóm I (ち → た + せます) → 持たせました."],
          ["母[はは]は 私[わたし]に 部屋[へや]を （　）。",["掃除[そうじ]させます","掃除[そうじ]せます","掃除[そうじ]られます","掃除[そうじ]します"],0,"掃除します thuộc nhóm III → 掃除させます."]
        ],
        order: [
          ["Mẹ bắt con ăn rau.",["母[はは]は","子供[こども]に","野菜[やさい]を","食[た]べさせます。"]],
          ["Cô giáo cho học sinh viết chữ Hán.",["先生[せんせい]は","学生[がくせい]に","漢字[かんじ]を","書[か]かせます。"]],
          ["Bố cho em gái học đàn piano.",["父[ちち]は","妹[いもうと]に","ピアノを","習[なら]わせます。"]],
          ["Trưởng phòng yêu cầu nhân viên nộp báo cáo.",["部長[ぶちょう]は","社員[しゃいん]に","レポートを","出[だ]させます。"]],
          ["Chị gái bắt em trai xách đồ.",["姉[あね]は","弟[おとうと]に","荷物[にもつ]を","持[も]たせます。"]]
        ],
        translate: [
          ["Mẹ bắt tôi dọn phòng.","母[はは]は 私[わたし]に 部屋[へや]を 掃除[そうじ]させます。","掃除[そうじ]させます"],
          ["Thầy giáo bảo học sinh tra từ điển.","先生[せんせい]は 生徒[せいと]に 辞書[じしょ]を 調[しら]べさせます。","調[しら]べさせます"],
          ["Mẹ bắt con ăn rau.","母[はは]は 子供[こども]に 野菜[やさい]を 食[た]べさせます。","食[た]べさせます"],
          ["Bố cho em gái học piano.","父[ちち]は 妹[いもうと]に ピアノを 習[なら]わせます。","習[なら]わせます"],
          ["Bố mẹ để con gái tự chọn công việc.","両親[りょうしん]は 娘[むすめ]に 仕事[しごと]を 選[えら]ばせます。","選[えら]ばせます"]
        ]
      },
      {
        id: "48-3",
        name: "Xin phép lịch sự (Vさせて いただけませんか)",
        formula: "V(thể sai khiến bỏ ます)て + いただけませんか。",
        conjugation: ["Chia động từ sang thể sai khiến dạng て (Vさせて) + 「いただけませんか」.","Ví dụ: 休[やす]みます → 休[やす]ませて いただけませんか / 帰[かえ]ります → 帰[かえ]らせて いただけませんか.","Mức độ lịch sự cao hơn nhiều so với 「Vても いいですか」."],
        meaning: "Cho phép tôi làm V có được không ạ?",
        usage: "Dùng khi xin phép cấp trên, thầy cô, khách hàng hoặc người lạ làm một việc gì đó cho bản thân (nghỉ phép, về sớm, chụp ảnh, xem tài liệu...).",
        examples: [
          ["明日[あした]、会社[かいしゃ]を 休[やす]ませて いただけませんか。","Ngày mai cho phép tôi nghỉ làm được không ạ?","l48_3_1","📅 Xin nghỉ phép"],
          ["ちょっと 考[かんが]えさせて いただけませんか。","Cho phép tôi suy nghĩ một chút được không ạ?","l48_3_2","🤔 Xin thời gian suy nghĩ"],
          ["ここで 写真[しゃしん]を 撮[と]らせて いただけませんか。","Cho phép tôi chụp ảnh ở đây được không ạ?","l48_3_3","📷 Xin phép chụp ảnh"],
          ["少[すこ]し 早[はや]く 帰[かえ]らせて いただけませんか。","Cho phép tôi về sớm một chút được không ạ?","l48_3_4","🕓 Xin về sớm"],
          ["この 資料[しりょう]を コピーさせて いただけませんか。","Cho phép tôi photo tài liệu này được không ạ?","l48_3_5","🖨️ Xin photo tài liệu"],
          ["会議[かいぎ]に 出席[しゅっせき]させて いただけませんか。","Cho phép tôi tham dự cuộc họp được không ạ?","l48_3_6","🏢 Xin dự họp"],
          ["その 本[ほん]を 読[よ]ませて いただけませんか。","Cho phép tôi đọc cuốn sách đó được không ạ?","l48_3_7","📚 Xin mượn đọc sách"],
          ["もう一度[いちど] 説明[せつめい]させて いただけませんか。","Cho phép tôi giải thích lại một lần nữa được không ạ?","l48_3_8","📊 Xin giải thích lại"]
        ],
        mcq: [
          ["明日[あした]、会社[かいしゃ]を （　） いただけませんか。",["休[やす]ませて","休[やす]んで","休[やす]まれて","休[やす]みさせて"],0,"Xin phép lịch sự: thể sai khiến て + いただけませんか → 休ませて いただけませんか."],
          ["ここで 写真[しゃしん]を （　） いただけませんか。",["撮[と]らせて","撮[と]って","撮[と]られて","撮[と]りさせて"],0,"撮ります (nhóm I, り → ら + せて) → 撮らせて."],
          ["ちょっと 考[かんが]えさせて （　）。",["いただけませんか","あげませんか","くれませんか","くださいませんか"],0,"Cấu trúc xin phép lịch sự cố định: Vさせて いただけませんか."],
          ["その 本[ほん]を （　） いただけませんか。",["読[よ]ませて","読[よ]んで","読[よ]みさせて","読[よ]まれて"],0,"読みます (nhóm I, み → ま + せて) → 読ませて."],
          ["もう一度[いちど] 説明[せつめい]（　） いただけませんか。",["させて","して","されて","できて"],0,"説明します (nhóm III) → 説明させて."]
        ],
        order: [
          ["Ngày mai cho phép tôi nghỉ làm được không ạ?",["明日[あした]、","会社[かいしゃ]を","休[やす]ませて","いただけませんか。"]],
          ["Cho phép tôi chụp ảnh ở đây được không ạ?",["ここで","写真[しゃしん]を","撮[と]らせて","いただけませんか。"]],
          ["Cho phép tôi về sớm một chút được không ạ?",["少[すこ]し 早[はや]く","帰[かえ]らせて","いただけませんか。"]],
          ["Cho phép tôi photo tài liệu này được không ạ?",["この 資料[しりょう]を","コピーさせて","いただけませんか。"]],
          ["Cho phép tôi giải thích lại một lần nữa được không ạ?",["もう一度[いちど]","説明[せつめい]させて","いただけませんか。"]]
        ],
        translate: [
          ["Cho phép tôi suy nghĩ một chút được không ạ?","ちょっと 考[かんが]えさせて いただけませんか。","考[かんが]えさせて"],
          ["Cho phép tôi nghỉ làm ngày mai được không ạ?","明日[あした]、会社[かいしゃ]を 休[やす]ませて いただけませんか。","休[やす]ませて"],
          ["Cho phép tôi về sớm một chút được không ạ?","少[すこ]し 早[はや]く 帰[かえ]らせて いただけませんか。","帰[かえ]らせて"],
          ["Cho phép tôi tham dự cuộc họp được không ạ?","会議[かいぎ]に 出席[しゅっせき]させて いただけませんか。","出席[しゅっせき]させて"],
          ["Cho phép tôi đọc cuốn sách đó được không ạ?","その 本[ほん]を 読[よ]ませて いただけませんか。","読[よ]ませて"]
        ]
      },
      {
        id: "48-4",
        name: "Xin phép trực tiếp (Vさせて ください) & Sai khiến gây cảm xúc",
        formula: "Vさせて ください。 / N を [安心[あんしん]・心配[しんぱい]・喜[よろこ]ば・笑[わら]わ・待[ま]た]させます。",
        conjugation: ["Xin phép trực tiếp/tha thiết hơn: Vさせて ください (Hãy cho tôi làm V).","Sai khiến cảm xúc dùng với người làm tân ngữ 「を」: 心配[しんぱい]させます (làm lo lắng), 安心[あんしん]させます (làm yên tâm), 喜[よろこ]ばせます (làm vui), 笑[わら]わせます (làm cười), 待[ま]たせます (để phải chờ)."],
        meaning: "Hãy cho tôi làm V / Làm cho ai đó cảm thấy [lo lắng, vui mừng, yên tâm, buồn cười...].",
        usage: "「Vさせて ください」 dùng khi nhiệt tình nhận việc hoặc đề nghị được làm; thể sai khiến cảm xúc diễn tả tác động tinh thần lên người khác.",
        examples: [
          ["私[わたし]に その 仕事[しごと]を やらせて ください。","Hãy giao công việc đó cho tôi làm.","l48_4_1","🙋 Xin nhận việc"],
          ["少[すこ]し 休[やす]ませて ください。","Hãy cho tôi nghỉ một chút.","l48_4_2","😮‍💨 Cho nghỉ chút"],
          ["この 車[くるま]を 運転[うんてん]させて ください。","Hãy cho tôi lái thử chiếc xe này.","l48_4_3","🚗 Xin lái thử xe"],
          ["遅[おそ]く なって、母[はは]を 心配[しんぱい]させました。","Vì về muộn nên tôi đã làm mẹ lo lắng.","l48_4_4","😟 Làm mẹ lo lắng"],
          ["試験[しけん]に 合格[ごうかく]して、両親[りょうしん]を 喜[よろこ]ばせました。","Tôi đã đỗ kỳ thi và làm bố mẹ vui mừng.","l48_4_5","🎉 Làm bố mẹ vui"],
          ["電話[でんわ]を かけて、家族[かぞく]を 安心[あんしん]させました。","Tôi đã gọi điện để làm gia đình yên tâm.","l48_4_6","📞 Làm gia đình yên tâm"],
          ["面白[おもしろ]い 話[はなし]で、みんなを 笑[わら]わせました。","Bằng câu chuyện thú vị, anh ấy đã làm mọi người cười.","l48_4_7","😄 Làm mọi người cười"],
          ["約束[やくそく]の 時間[じかん]に 遅[おそ]れて、友達[ともだち]を 待[ま]たせました。","Vì trễ giờ hẹn nên tôi đã để bạn phải chờ.","l48_4_8","⏰ Để bạn phải chờ"]
        ],
        mcq: [
          ["私[わたし]に その 仕事[しごと]を （　） ください。",["やらせて","やって","やられて","やりさせて"],0,"やります (nhóm I, り → ら + せて) + ください = やらせてください."],
          ["遅[おそ]く なって、母[はは]を （　）。",["心配[しんぱい]させました","心配[しんぱい]しました","心配[しんぱい]されました","心配[しんぱい]できました"],0,"Làm mẹ lo lắng → 心配させます."],
          ["試験[しけん]に 合格[ごうかく]して、両親[りょうしん]を （　）。",["喜[よろこ]ばせました","喜[よろこ]びました","喜[よろこ]ばれました","喜[よろこ]べます"],0,"喜びます (nhóm I, び → ば + せました) = 喜ばせました."],
          ["面白[おもしろ]い 話[はなし]で みんなを （　）。",["笑[わら]わせました","笑[わら]あせました","笑[わら]いました","笑[わら]われました"],0,"笑います (nhóm I, い → わ + せました) = 笑わせました."],
          ["約束[やくそく]に 遅[おそ]れて、友達[ともだち]を （　）。",["待[ま]たせました","待[ま]ちました","待[ま]たれました","待[ま]てました"],0,"待ちます (nhóm I, ち → た + せました) = 待たせました."]
        ],
        order: [
          ["Hãy giao công việc đó cho tôi làm.",["私[わたし]に","その 仕事[しごと]を","やらせて","ください。"]],
          ["Vì về muộn nên tôi đã làm mẹ lo lắng.",["遅[おそ]く なって、","母[はは]を","心配[しんぱい]させました。"]],
          ["Tôi đã đỗ kỳ thi và làm bố mẹ vui mừng.",["試験[しけん]に 合格[ごうかく]して、","両親[りょうしん]を","喜[よろこ]ばせました。"]],
          ["Tôi đã gọi điện để làm gia đình yên tâm.",["電話[でんわ]を かけて、","家族[かぞく]を","安心[あんしん]させました。"]],
          ["Vì trễ giờ hẹn nên tôi đã để bạn phải chờ.",["約束[やくそく]の 時間[じかん]に 遅[おそ]れて、","友達[ともだち]を","待[ま]たせました。"]]
        ],
        translate: [
          ["Hãy cho tôi nghỉ một chút.","少[すこ]し 休[やす]ませて ください。","休[やす]ませて"],
          ["Hãy cho tôi lái chiếc xe này.","この 車[くるま]を 運転[うんてん]させて ください。","運転[うんてん]させて"],
          ["Tôi đã làm mẹ lo lắng.","母[はは]を 心配[しんぱい]させました。","心配[しんぱい]させました"],
          ["Tôi đã làm bố mẹ vui mừng.","両親[りょうしん]を 喜[よろこ]ばせました。","喜[よろこ]ばせました"],
          ["Xin lỗi vì đã để bạn phải chờ.","待[ま]たせて すみませんでした。","待[ま]たせて"]
        ]
      }
    ]
  },
  {
    id: 49,
    jp: "第[だい]49課[か]",
    title: "Tôn kính ngữ (尊敬語 — Đề cao đối phương)",
    patterns: [
      {
        id: "49-1",
        name: "Tôn kính ngữ dạng bị động (Vれます / Vられます)",
        formula: "Chủ ngữ (người trên) は + V(chia giống thể bị động)ます。",
        conjugation: ["Cách chia giống hệt thể bị động (Bài 37):","Nhóm I: Cột 「い」 → Cột 「あ」 + 「れます」 (帰[かえ]ります → 帰[かえ]られます / 行[い]きます → 行[い]かれます / 読[よ]みます → 読[よ]まれます).","Nhóm II: Bỏ 「ます」 + 「られます」 (始[はじ]めます → 始[はじ]められます).","Nhóm III: します → されます / 来[き]ます → 来[こ]られます (出張[しゅっちょう]します → 出張[しゅっちょう]されます)."],
        meaning: "Diễn tả hành động của người trên một cách kính trọng, lịch sự.",
        usage: "Là dạng tôn kính ngữ dễ chia và dùng phổ biến nhất trong công sở, trường học. Không bao giờ dùng cho hành động của bản thân hoặc người nhà mình khi nói với người ngoài.",
        examples: [
          ["部長[ぶちょう]は もう 帰[かえ]られました。","Trưởng phòng đã về rồi ạ.","l49_1_1","🏢 Trưởng phòng đã về"],
          ["社長[しゃちょう]は 明日[あした] 東京[とうきょう]へ 行[い]かれます。","Giám đốc ngày mai sẽ đi Tokyo ạ.","l49_1_2","🚄 Giám đốc đi Tokyo"],
          ["先生[せんせい]は 毎朝[まいあさ] 新聞[しんぶん]を 読[よ]まれます。","Thầy giáo mỗi sáng đều đọc báo ạ.","l49_1_3","📰 Thầy đọc báo sáng"],
          ["課長[かちょう]は 会議室[かいぎしつ]で 待[ま]たれて います。","Trưởng ban đang đợi ở phòng họp ạ.","l49_1_4","🕒 Đợi ở phòng họp"],
          ["先生[せんせい]は 大学[だいがく]の 講義[こうぎ]を 始[はじ]められました。","Thầy giáo đã bắt đầu bài giảng đại học ạ.","l49_1_5","🎓 Bắt đầu bài giảng"],
          ["社長[しゃちょう]は 飛行機[ひこうき]で 出張[しゅっちょう]されます。","Giám đốc đi công tác bằng máy bay ạ.","l49_1_6","✈️ Đi công tác máy bay"],
          ["お客様[きゃくさま]は もう 着[つ]かれましたか。","Quý khách đã đến nơi chưa ạ?","l49_1_7","🤝 Quý khách đã đến"],
          ["先生[せんせい]は ここで 写真[しゃしん]を 撮[と]られました。","Cô giáo đã chụp ảnh ở đây ạ.","l49_1_8","🌸 Cô chụp ảnh ở đây"]
        ],
        mcq: [
          ["部長[ぶちょう]は もう （　）。",["帰[かえ]られました","帰[かえ]らせました","帰[かえ]しました","帰[かえ]りましたか"],0,"帰ります chia tôn kính dạng bị động: り → ら + れます = 帰られました."],
          ["社長[しゃちょう]は 飛行機[ひこうき]で （　）。",["出張[しゅっちょう]されます","出張[しゅっちょう]させます","出張[しゅっちょう]します","出張[しゅっちょう]られます"],0,"Động từ nhóm III 「〜します」 → 「〜されます」 = 出張されます."],
          ["先生[せんせい]は 毎朝[まいあさ] 新聞[しんぶん]を （　）。",["読[よ]まれます","読[よ]ませます","読[よ]めます","読[よ]みられます"],0,"読みます (nhóm I, み → ま + れます) = 読まれます."],
          ["課長[かちょう]は 会議室[かいぎしつ]で （　） います。",["待[ま]たれて","待[ま]たせて","待[ま]って","待[ま]ちられて"],0,"待ちます (nhóm I, ち → た + れて) = 待たれて います."],
          ["先生[せんせい]は 講義[こうぎ]を （　）。",["始[はじ]められました","始[はじ]めさせました","始[はじ]まりました","始[はじ]めれました"],0,"始めます (nhóm II) → bỏ ます + られます = 始められました."]
        ],
        order: [
          ["Trưởng phòng đã về rồi ạ.",["部長[ぶちょう]は","もう","帰[かえ]られました。"]],
          ["Giám đốc ngày mai sẽ đi Tokyo ạ.",["社長[しゃちょう]は","明日[あした]","東京[とうきょう]へ","行[い]かれます。"]],
          ["Thầy giáo mỗi sáng đều đọc báo ạ.",["先生[せんせい]は","毎朝[まいあさ]","新聞[しんぶん]を","読[よ]まれます。"]],
          ["Trưởng ban đang đợi ở phòng họp ạ.",["課長[かちょう]は","会議室[かいぎしつ]で","待[ま]たれて います。"]],
          ["Giám đốc đi công tác bằng máy bay ạ.",["社長[しゃちょう]は","飛行機[ひこうき]で","出張[しゅっちょう]されます。"]]
        ],
        translate: [
          ["Trưởng phòng đã về rồi ạ.","部長[ぶちょう]は もう 帰[かえ]られました。","帰[かえ]られました"],
          ["Quý khách đã đến nơi chưa ạ?","お客様[きゃくさま]は もう 着[つ]かれましたか。","着[つ]かれましたか"],
          ["Giám đốc ngày mai đi Tokyo ạ.","社長[しゃちょう]は 明日[あした] 東京[とうきょう]へ 行[い]かれます。","行[い]かれます"],
          ["Cô giáo đã chụp ảnh ở đây ạ.","先生[せんせい]は ここで 写真[しゃしん]を 撮[と]られました。","撮[と]られました"],
          ["Thầy giáo mỗi sáng đều đọc báo ạ.","先生[せんせい]は 毎朝[まいあさ] 新聞[しんぶん]を 読[よ]まれます。","読[よ]まれます"]
        ]
      },
      {
        id: "49-2",
        name: "Tôn kính ngữ mẫu 「お + Vます bỏ ます + に なります」",
        formula: "お + V(bỏ ます) + に なります。",
        conjugation: ["Bỏ 「ます」 của động từ, thêm 「お」 phía trước và 「に なります」 phía sau.","Ví dụ: 帰[かえ]ります → お帰[かえ]りに なります / 読[よ]みます → お読[よ]みに なります / 待[ま]ちます → お待[ま]ちに なります.","Lưu ý: Không dùng mẫu này với động từ nhóm III (します・来[き]ます) và động từ nhóm II chỉ có 1 âm tiết trước ます (見[み]ます・寝[ね]ます・居[い]ます)."],
        meaning: "Ngài làm V (mức độ tôn kính trang trọng hơn 「Vられます」).",
        usage: "Dùng khi nói chuyện trực tiếp với khách hàng, cấp trên, thầy cô hoặc nhắc tới hành động của họ trong bối cảnh lịch sự, trang trọng.",
        examples: [
          ["社長[しゃちょう]は もう お帰[かえ]りに なりました。","Giám đốc đã về rồi ạ.","l49_2_1","🚗 Giám đốc ra về"],
          ["先生[せんせい]は この 本[ほん]を お読[よ]みに なりましたか。","Thầy đã đọc cuốn sách này chưa ạ?","l49_2_2","📘 Thầy đã đọc chưa"],
          ["部長[ぶちょう]は 会議室[かいぎしつ]で お待[ま]ちに なって います。","Trưởng phòng đang đợi ở phòng họp ạ.","l49_2_3","🍵 Đang đợi phòng họp"],
          ["お客様[きゃくさま]は もう お着[つ]きに なりました。","Quý khách đã đến rồi ạ.","l49_2_4","🛋️ Quý khách đã tới"],
          ["先生[せんせい]は 名前[なまえ]を お書[か]きに なりました。","Thầy giáo đã viết tên ạ.","l49_2_5","✒️ Thầy viết tên"],
          ["社長[しゃちょう]は コーヒーを お飲[の]みに なりますか。","Giám đốc có dùng cà phê không ạ?","l49_2_6","☕ Mời giám đốc cà phê"],
          ["部長[ぶちょう]は 休[やす]みの 日[ひ]に ゴルフを お楽[たの]しみに なります。","Ngày nghỉ trưởng phòng thường chơi golf ạ.","l49_2_7","⛳ Thư giãn chơi golf"],
          ["先生[せんせい]は もう お休[やす]みに なりました。","Thầy đã đi nghỉ rồi ạ.","l49_2_8","🌙 Thầy đã đi nghỉ"]
        ],
        mcq: [
          ["社長[しゃちょう]は もう （　） なりました。",["お帰[かえ]りに","ご帰[かえ]りに","お帰[かえ]り","お帰[かえ]れて"],0,"Cấu trúc chuẩn: お + V(bỏ ます) + に なります → お帰りに なりました."],
          ["先生[せんせい]は この 本[ほん]を お読[よ]みに （　）か。",["なりました","しました","いました","ありました"],0,"Mẫu tôn kính ngữ luôn kết thúc bằng 「に なります」."],
          ["部長[ぶちょう]は 会議室[かいぎしつ]で （　） なって います。",["お待[ま]ちに","お待[ま]たに","ご待[ま]ちに","お待[ま]ってに"],0,"待ちます bỏ ます = 待ち → お待ちに なって います."],
          ["社長[しゃちょう]は コーヒーを （　） なりますか。",["お飲[の]みに","お飲[の]むに","お飲[の]んでに","ご飲[の]みに"],0,"飲みます bỏ ます = 飲み → お飲みに なりますか."],
          ["お客様[きゃくさま]は もう （　） なりました。",["お着[つ]きに","お着[つ]くに","お着[つ]いてに","ご着[つ]きに"],0,"着きます bỏ ます = 着き → お着きに なりました."]
        ],
        order: [
          ["Giám đốc đã về rồi ạ.",["社長[しゃちょう]は","もう","お帰[かえ]りに","なりました。"]],
          ["Thầy đã đọc cuốn sách này chưa ạ?",["先生[せんせい]は","この 本[ほん]を","お読[よ]みに","なりましたか。"]],
          ["Trưởng phòng đang đợi ở phòng họp ạ.",["部長[ぶちょう]は","会議室[かいぎしつ]で","お待[ま]ちに","なって います。"]],
          ["Giám đốc có dùng cà phê không ạ?",["社長[しゃちょう]は","コーヒーを","お飲[の]みに","なりますか。"]],
          ["Thầy đã đi nghỉ rồi ạ.",["先生[せんせい]は","もう","お休[やす]みに","なりました。"]]
        ],
        translate: [
          ["Giám đốc đã về rồi ạ.","社長[しゃちょう]は もう お帰[かえ]りに なりました。","お帰[かえ]りに"],
          ["Quý khách đã đến rồi ạ.","お客様[きゃくさま]は もう お着[つ]きに なりました。","お着[つ]きに"],
          ["Thầy giáo đã viết tên ạ.","先生[せんせい]は 名前[なまえ]を お書[か]きに なりました。","お書[か]きに"],
          ["Giám đốc có uống cà phê không ạ?","社長[しゃちょう]は コーヒーを お飲[の]みに なりますか。","お飲[の]みに"],
          ["Thầy đã đi nghỉ rồi ạ.","先生[せんせい]は もう お休[やす]みに なりました。","お休[やす]みに"]
        ]
      },
      {
        id: "49-3",
        name: "Động từ Tôn kính ngữ đặc biệt (いらっしゃいます・召し上がります...)",
        formula: "Chủ ngữ (người trên) は + [Động từ tôn kính đặc biệt].",
        conjugation: ["行[い]きます・来[き]ます・います → いらっしゃいます (thể て: いらっしゃって).","食[た]べます・飲[の]みます → 召[め]し上[あ]がります.","言[い]います → おっしゃいます / します → なさいます / 見[み]ます → ご覧[らん]に なります.","知[し]って います → ご存[ぞん]じです / くれます → くださいます."],
        meaning: "Các động từ tôn kính đặc biệt thể hiện sự kính trọng cao nhất.",
        usage: "Bắt buộc thuộc lòng bảng chuyển đổi này vì đây là các động từ tần suất cao nhất trong JLPT N4 và giao tiếp công sở Nhật Bản.",
        examples: [
          ["社長[しゃちょう]は 社長室[しゃちょうしつ]に いらっしゃいます。","Giám đốc đang ở trong phòng giám đốc ạ.","l49_3_1","🏛️ Ở phòng giám đốc"],
          ["どうぞ ケーキを 召[め]し上[あ]がって ください。","Xin mời quý khách dùng bánh ngọt ạ.","l49_3_2","🍰 Mời dùng bánh"],
          ["先生[せんせい]は 明日[あした] 試験[しけん]が あると おっしゃいました。","Thầy giáo đã nói rằng ngày mai có bài kiểm tra ạ.","l49_3_3","📝 Thầy bảo mai thi"],
          ["部長[ぶちょう]は 週末[しゅうまつ] 何[なに]を なさいますか。","Cuối tuần trưởng phòng định làm gì ạ?","l49_3_4","☕ Hỏi kế hoạch cuối tuần"],
          ["こちらの 資料[しりょう]を ご覧[らん]に なって ください。","Xin mời ngài xem tài liệu này ạ.","l49_3_5","📊 Mời xem tài liệu"],
          ["先生[せんせい]は 田中[たなか]さんを ご存[ぞん]じですか。","Thầy có biết anh Tanaka không ạ?","l49_3_6","🤝 Hỏi thầy có biết không"],
          ["お客様[きゃくさま]が 会社[かいしゃ]へ いらっしゃいました。","Quý khách đã đến công ty ạ.","l49_3_7","🏢 Quý khách đến công ty"],
          ["社長[しゃちょう]が お土産[みやげ]を くださいました。","Giám đốc đã tặng quà lưu niệm cho tôi ạ.","l49_3_8","🎁 Giám đốc tặng quà"]
        ],
        mcq: [
          ["社長[しゃちょう]は 社長室[しゃちょうしつ]に （　）。",["いらっしゃいます","おります","まいります","いたします"],0,"Tôn kính ngữ của 「います」 là 「いらっしゃいます」."],
          ["どうぞ ケーキを （　） ください。",["召[め]し上[あ]がって","いただいて","お食[た]べに なって","食[た]べられて"],0,"Tôn kính ngữ của 「食べます・飲みます」 là 「召し上がります」."],
          ["先生[せんせい]は 明日[あした] 試験[しけん]が あると （　）。",["おっしゃいました","申[もう]しました","話[はな]しました","言[い]いました"],0,"Tôn kính ngữ của 「言います」 là 「おっしゃいます」."],
          ["こちらの 資料[しりょう]を （　） ください。",["ご覧[らん]に なって","拝見[はいけん]して","お見[み]に なって","見[み]て"],0,"Tôn kính ngữ của 「見ます」 là 「ご覧になります」."],
          ["先生[せんせい]は 田中[たなか]さんを （　）か。",["ご存[ぞん]じです","存[ぞん]じて います","お知[し]りに なります","知[し]ります"],0,"Tôn kính ngữ của 「知っています」 là 「ご存じです」."]
        ],
        order: [
          ["Giám đốc đang ở trong phòng giám đốc ạ.",["社長[しゃちょう]は","社長室[しゃちょうしつ]に","いらっしゃいます。"]],
          ["Xin mời quý khách dùng bánh ngọt ạ.",["どうぞ","ケーキを","召[め]し上[あ]がって","ください。"]],
          ["Cuối tuần trưởng phòng định làm gì ạ?",["部長[ぶちょう]は","週末[しゅうまつ]","何[なに]を","なさいますか。"]],
          ["Xin mời ngài xem tài liệu này ạ.",["こちらの 資料[しりょう]を","ご覧[らん]に なって","ください。"]],
          ["Giám đốc đã tặng quà lưu niệm cho tôi ạ.",["社長[しゃちょう]が","お土産[みやげ]を","くださいました。"]]
        ],
        translate: [
          ["Giám đốc đang ở trong phòng ạ.","社長[しゃちょう]は 部屋[へや]に いらっしゃいます。","いらっしゃいます"],
          ["Xin mời dùng bánh ngọt ạ.","どうぞ ケーキを 召[め]し上[あ]がって ください。","召[め]し上[あ]がって"],
          ["Thầy có biết anh Tanaka không ạ?","先生[せんせい]は 田中[たなか]さんを ご存[ぞん]じですか。","ご存[ぞん]じですか"],
          ["Quý khách đã đến công ty ạ.","お客様[きゃくさま]が 会社[かいしゃ]へ いらっしゃいました。","いらっしゃいました"],
          ["Cuối tuần trưởng phòng làm gì ạ?","部長[ぶちょう]は 週末[しゅうまつ] 何[なに]を なさいますか。","なさいますか"]
        ]
      },
      {
        id: "49-4",
        name: "Yêu cầu lịch sự (お + Vます bỏ ます + ください / ご + N + ください)",
        formula: "お + V(nhóm I, II bỏ ます) + ください。 / ご + N(danh động từ Hán tự nhóm III) + ください。",
        conjugation: ["Động từ nhóm I & II: お + V(bỏ ます) + ください (座[すわ]ります → お座[すわ]り ください / 待[ま]ちます → お待[ま]ち ください).","Động từ nhóm III (Hán tự + します): ご + Danh từ + ください (注意[ちゅうい]します → ご注意[ちゅうい] ください / 利用[りよう]します → ご利用[りよう] ください)."],
        meaning: "Xin mời / Xin vui lòng làm V ạ.",
        usage: "Lịch sự hơn rất nhiều so với 「Vて ください」. Dùng rộng rãi khi đón khách, viết biển báo, thông báo trên tàu điện, bệnh viện, khách sạn.",
        examples: [
          ["どうぞ こちらに お座[すわ]り ください。","Xin mời quý khách ngồi ở đây ạ.","l49_4_1","🛋️ Mời ngồi đây"],
          ["少々[しょうしょう] お待[ま]ち ください。","Xin vui lòng đợi một chút ạ.","l49_4_2","⏳ Vui lòng đợi chút"],
          ["どうぞ お入[はい]り ください。","Xin mời vào ạ.","l49_4_3","🚪 Xin mời vào"],
          ["忘[わす]れ物[もの]に ご注意[ちゅうい] ください。","Xin quý khách lưu ý đồ để quên ạ.","l49_4_4","☂️ Lưu ý đồ để quên"],
          ["この 紙[かみ]に お名前[なまえ]を お書[か]き ください。","Xin vui lòng viết tên vào tờ giấy này ạ.","l49_4_5","📝 Vui lòng ghi tên"],
          ["階段[かいだん]を ご利用[りよう] ください。","Xin vui lòng sử dụng cầu thang bộ ạ.","l49_4_6","🪜 Dùng cầu thang bộ"],
          ["どうぞ 自由[じゆう]に お取[と]り ください。","Xin mời quý khách cứ tự nhiên lấy ạ.","l49_4_7","🗞️ Tự nhiên lấy tài liệu"],
          ["お帰[かえ]りの 際[さい]は 切符[きっぷ]を お出[だ]し ください。","Khi ra về xin vui lòng xuất trình vé ạ.","l49_4_8","🎫 Xuất trình vé"]
        ],
        mcq: [
          ["どうぞ こちらに （　） ください。",["お座[すわ]り","ご座[すわ]り","お座[すわ]って","座[すわ]り"],0,"座ります là động từ nhóm I → お + 座り + ください."],
          ["忘[わす]れ物[もの]に （　） ください。",["ご注意[ちゅうい]","お注意[ちゅうい]","注意[ちゅうい]して","ご注意[ちゅうい]し"],0,"注意します là danh động từ Hán tự nhóm III → ご注意 ください."],
          ["階段[かいだん]を （　） ください。",["ご利用[りよう]","お利用[りよう]","利用[りよう]して","ご利用[りよう]し"],0,"利用します (Hán tự nhóm III) → ご利用 ください."],
          ["この 紙[かみ]に お名前[なまえ]を （　） ください。",["お書[か]き","ご書[か]き","お書[か]いて","書[か]き"],0,"書きます (nhóm I) → お書き ください."],
          ["少々[しょうしょう] （　） ください。",["お待[ま]ち","ご待[ま]ち","お待[ま]って","お待[ま]た"],0,"待ちます (nhóm I) → お待ち ください."]
        ],
        order: [
          ["Xin mời quý khách ngồi ở đây ạ.",["どうぞ","こちらに","お座[すわ]り","ください。"]],
          ["Xin quý khách lưu ý đồ để quên ạ.",["忘[わす]れ物[もの]に","ご注意[ちゅうい]","ください。"]],
          ["Xin vui lòng viết tên vào tờ giấy này ạ.",["この 紙[かみ]に","お名前[なまえ]を","お書[か]き","ください。"]],
          ["Xin vui lòng sử dụng cầu thang bộ ạ.",["階段[かいだん]を","ご利用[りよう]","ください。"]],
          ["Xin mời quý khách cứ tự nhiên lấy ạ.",["どうぞ","自由[じゆう]に","お取[と]り","ください。"]]
        ],
        translate: [
          ["Xin vui lòng đợi một chút ạ.","少々[しょうしょう] お待[ま]ち ください。","お待[ま]ち"],
          ["Xin mời vào ạ.","どうぞ お入[はい]り ください。","お入[はい]り"],
          ["Xin quý khách lưu ý đồ để quên ạ.","忘[わす]れ物[もの]に ご注意[ちゅうい] ください。","ご注意[ちゅうい]"],
          ["Xin mời ngồi ở đây ạ.","どうぞ こちらに お座[すわ]り ください。","お座[すわ]り"],
          ["Xin vui lòng dùng cầu thang bộ ạ.","階段[かいだん]を ご利用[りよう] ください。","ご利用[りよう]"]
        ]
      }
    ]
  },
  {
    id: 50,
    jp: "第[だい]50課[か]",
    title: "Khiêm nhường ngữ (謙譲語) & Thể lịch sự trang trọng",
    patterns: [
      {
        id: "50-1",
        name: "Khiêm nhường ngữ mẫu 「お + Vます bỏ ます + します / ご + N + します」",
        formula: "お + V(nhóm I, II bỏ ます) + します。 / ご + N(Hán tự nhóm III) + します。",
        conjugation: ["Động từ nhóm I & II: お + V(bỏ ます) + します (持[も]ちます → お持[も]ち します / 送[おく]ります → お送[おく]り します).","Động từ nhóm III (Hán tự + します): ご + Danh từ + します (案内[あんない]します → ご案内[あんない] します / 連絡[れんらく]します → ご連絡[れんらく] します).","Thay 「します」 bằng 「いたします」 để tăng độ trang trọng hơn nữa."],
        meaning: "Tôi xin phép làm V (cho ngài / hướng tới ngài).",
        usage: "Dùng để hạ thấp hành động của CHÍNH MÌNH khi hành động đó có liên quan trực tiếp đến người trên (xách đồ giúp, đưa tiễn, hướng dẫn, liên lạc, gửi thư...).",
        examples: [
          ["お荷物[にもつ]を お持[も]ち しましょうか。","Để tôi xách hành lý giúp ngài nhé?","l50_1_1","🧳 Xách hành lý giúp"],
          ["駅[えき]まで 車[くるま]で お送[おく]り します。","Tôi xin phép lái xe đưa ngài ra ga ạ.","l50_1_2","🚘 Lái xe đưa ra ga"],
          ["会議室[かいぎしつ]へ ご案内[あんない] します。","Tôi xin phép dẫn ngài đến phòng họp ạ.","l50_1_3","🚪 Dẫn đến phòng họp"],
          ["後[あと]で 部長[ぶちょう]に ご連絡[れんらく] します。","Lát nữa tôi sẽ liên lạc lại với trưởng phòng ạ.","l50_1_4","☎️ Liên lạc trưởng phòng"],
          ["すぐ 資料[しりょう]を お届[とど]け します。","Tôi sẽ mang tài liệu đến ngay ạ.","l50_1_5","✉️ Giao tài liệu ngay"],
          ["先生[せんせい]に 手紙[てがみ]を お書[か]き しました。","Tôi đã viết thư gửi thầy ạ.","l50_1_6","🖋️ Viết thư gửi thầy"],
          ["詳[くわ]しい 内容[ないよう]を ご説明[せつめい] します。","Tôi xin phép giải thích nội dung chi tiết ạ.","l50_1_7","📋 Giải thích chi tiết"],
          ["空港[くうこう]まで お迎[むか]えに まいります。","Tôi xin phép ra sân bay đón ngài ạ.","l50_1_8","✈️ Ra sân bay đón"]
        ],
        mcq: [
          ["お荷物[にもつ]を （　） しましょうか。",["お持[も]ち","ご持[も]ち","お持[も]って","持[も]ち"],0,"持ちます (nhóm I) → お + 持ち + します."],
          ["会議室[かいぎしつ]へ （　） します。",["ご案内[あんない]","お案内[あんない]","案内[あんない]に","ご案内[あんない]に"],0,"案内します là danh động từ Hán tự nhóm III → ご案内 します."],
          ["後[あと]で 部長[ぶちょう]に （　） します。",["ご連絡[れんらく]","お連絡[れんらく]","連絡[れんらく]に","ご連絡[れんらく]に"],0,"連絡します (Hán tự nhóm III) → ご連絡 します."],
          ["駅[えき]まで 車[くるま]で （　） します。",["お送[おく]り","ご送[おく]り","お送[おく]りに","お送[おく]って"],0,"送ります (nhóm I) → お送り します (không dùng 「に」 vì đây là khiêm nhường ngữ)."],
          ["詳[くわ]しい 内容[ないよう]を （　） します。",["ご説明[せつめい]","お説明[せつめい]","説明[せつめい]に","ご説明[せつめい]に"],0,"説明します (Hán tự nhóm III) → ご説明 します."]
        ],
        order: [
          ["Để tôi xách hành lý giúp ngài nhé?",["お荷物[にもつ]を","お持[も]ち","しましょうか。"]],
          ["Tôi xin phép lái xe đưa ngài ra ga ạ.",["駅[えき]まで","車[くるま]で","お送[おく]り します。"]],
          ["Tôi xin phép dẫn ngài đến phòng họp ạ.",["会議室[かいぎしつ]へ","ご案内[あんない]","します。"]],
          ["Lát nữa tôi sẽ liên lạc lại với trưởng phòng ạ.",["後[あと]で","部長[ぶちょう]に","ご連絡[れんらく] します。"]],
          ["Tôi xin phép giải thích nội dung chi tiết ạ.",["詳[くわ]しい 内容[ないよう]を","ご説明[せつめい]","します。"]]
        ],
        translate: [
          ["Để tôi xách hành lý giúp ngài nhé?","お荷物[にもつ]を お持[も]ち しましょうか。","お持[も]ち"],
          ["Tôi xin phép dẫn ngài đến phòng họp ạ.","会議室[かいぎしつ]へ ご案内[あんない] します。","ご案内[あんない]"],
          ["Tôi sẽ mang tài liệu đến ngay ạ.","すぐ 資料[しりょう]を お届[とど]け します。","お届[とど]け"],
          ["Tôi đã viết thư gửi thầy ạ.","先生[せんせい]に 手紙[てがみ]を お書[か]き しました。","お書[か]き"],
          ["Tôi xin phép ra sân bay đón ngài ạ.","空港[くうこう]まで お迎[むか]えに まいります。","お迎[むか]えに"]
        ]
      },
      {
        id: "50-2",
        name: "Động từ Khiêm nhường ngữ đặc biệt — Nhóm 1 (まいります・おります・いただきます...)",
        formula: "Chủ ngữ (bản thân / bên mình) は + [Động từ khiêm nhường đặc biệt].",
        conjugation: ["行[い]きます・来[き]ます → まいります.","います → おります (Vて います → Vて おります).","食[た]べます・飲[の]みます・もらいます → いただきます.","言[い]います → 申[もう]します / します → いたします."],
        meaning: "Hạ thấp các hành động cơ bản (đi, đến, ở, ăn, nhận, nói, làm) của bản thân để tỏ lòng tôn kính.",
        usage: "Dùng thường xuyên khi tự giới thiệu (〜と申します), xin phép về trước (失礼いたします), báo lịch hẹn đến thăm hoặc cảm ơn khi nhận quà.",
        examples: [
          ["明日[あした] 10時[じゅうじ]に そちらへ まいります。","Ngày mai 10 giờ tôi sẽ đến chỗ ngài ạ.","l50_2_1","🕙 Mai 10 giờ sẽ đến"],
          ["私[わたし]は 東京[とうきょう]に 住[す]んで おります。","Tôi hiện đang sống ở Tokyo ạ.","l50_2_2","🗼 Đang sống ở Tokyo"],
          ["おいしい お茶[ちゃ]を いただきました。","Tôi đã được thưởng thức trà rất ngon ạ.","l50_2_3","🍵 Thưởng thức trà ngon"],
          ["初[はじ]めまして、鈴木[すずき]と 申[もう]します。","Xin chào lần đầu gặp mặt, tôi tên là Suzuki ạ.","l50_2_4","🪪 Tự giới thiệu tên"],
          ["この 仕事[しごと]は 私[わたし]が いたします。","Công việc này để tôi xin phép làm ạ.","l50_2_5","📁 Xin nhận việc này"],
          ["先生[せんせい]から 辞書[じしょ]を いただきました。","Tôi đã được thầy tặng cuốn từ điển ạ.","l50_2_6","📘 Nhận từ điển thầy tặng"],
          ["社長[しゃちょう]、そろそろ 失礼[しつれい] いたします。","Thưa giám đốc, tôi xin phép về trước ạ.","l50_2_7","🙇 Xin phép về trước"],
          ["毎日[まいにち] 8時[はちじ]まで 会社[かいしゃ]に おります。","Mỗi ngày tôi đều có mặt ở công ty đến 8 giờ ạ.","l50_2_8","🕗 Ở công ty đến 8 giờ"]
        ],
        mcq: [
          ["初[はじ]めまして、鈴木[すずき]と （　）。",["申[もう]します","おっしゃいます","話[はな]します","言[い]われます"],0,"Khiêm nhường ngữ của 「言います」 khi tự giới thiệu tên là 「申します」."],
          ["明日[あした] 10時[じゅうじ]に そちらへ （　）。",["まいります","いらっしゃいます","行[い]かれます","お行[い]きします"],0,"Khiêm nhường ngữ của 「行きます・来ます」 là 「まいります」."],
          ["私[わたし]は 東京[とうきょう]に 住[す]んで （　）。",["おります","いらっしゃいます","ございます","まいります"],0,"Khiêm nhường ngữ của 「います」 là 「おります」 → 住んで おります."],
          ["先生[せんせい]から 辞書[じしょ]を （　）。",["いただきました","くださいました","召[め]し上[あ]がりました","あげました"],0,"Khiêm nhường ngữ của 「もらいます」 là 「いただきます」."],
          ["この 仕事[しごと]は 私[わたし]が （　）。",["いたします","なさいます","されます","おります"],0,"Khiêm nhường ngữ của 「します」 là 「いたします」."]
        ],
        order: [
          ["Ngày mai 10 giờ tôi sẽ đến chỗ ngài ạ.",["明日[あした]","10時[じゅうじ]に","そちらへ","まいります。"]],
          ["Tôi hiện đang sống ở Tokyo ạ.",["私[わたし]は","東京[とうきょう]に","住[す]んで","おります。"]],
          ["Xin chào lần đầu gặp mặt, tôi tên là Suzuki ạ.",["初[はじ]めまして、","鈴木[すずき]と","申[もう]します。"]],
          ["Công việc này để tôi xin phép làm ạ.",["この 仕事[しごと]は","私[わたし]が","いたします。"]],
          ["Tôi đã được thầy tặng cuốn từ điển ạ.",["先生[せんせい]から","辞書[じしょ]を","いただきました。"]]
        ],
        translate: [
          ["Tôi tên là Suzuki ạ.","鈴木[すずき]と 申[もう]します。","申[もう]します"],
          ["Tôi hiện đang sống ở Tokyo ạ.","私[わたし]は 東京[とうきょう]に 住[す]んで おります。","住[す]んで おります"],
          ["Ngày mai 10 giờ tôi sẽ đến ạ.","明日[あした] 10時[じゅうじ]に まいります。","まいります"],
          ["Thưa giám đốc, tôi xin phép về trước ạ.","社長[しゃちょう]、そろそろ 失礼[しつれい] いたします。","失礼[しつれい] いたします"],
          ["Tôi đã nhận được trà rất ngon ạ.","おいしい お茶[ちゃ]を いただきました。","いただきました"]
        ]
      },
      {
        id: "50-3",
        name: "Động từ Khiêm nhường ngữ đặc biệt — Nhóm 2 (拝見します・存じます・伺います・お目に かかります)",
        formula: "Chủ ngữ (bản thân) は + [拝見[はいけん]します・存[ぞん]じて おります・伺[うかが]います・お目[め]に かかります].",
        conjugation: ["見[み]ます (xem đồ của người trên) → 拝見[はいけん]します.","知[し]って います → 存[ぞん]じて おります / 知[し]りません → 存[ぞん]じません.","聞[き]きます (hỏi) / 行[い]きます (đến thăm nhà/công ty người trên) → 伺[うかが]います.","会[あ]います (gặp người trên) → お目[め]に かかります."],
        meaning: "Xem kính cẩn (拝見します), biết (存じます), hỏi/ghé thăm (伺います), diện kiến/gặp (お目にかかります).",
        usage: "Rất hay xuất hiện trong đề thi JLPT N4 để phân biệt cặp Tôn kính ngữ vs Khiêm nhường ngữ (ご覧になります ↔ 拝見します, ご存じです ↔ 存じております).",
        examples: [
          ["先生[せんせい]の 本[ほん]を 拝見[はいけん]しました。","Tôi đã đọc qua cuốn sách của thầy ạ.","l50_3_1","📖 Đọc sách của thầy"],
          ["部長[ぶちょう]の 住所[じゅうしょ]を 存[ぞん]じて おります。","Tôi có biết địa chỉ của trưởng phòng ạ.","l50_3_2","📒 Có biết địa chỉ"],
          ["明日[あした] お宅[たく]へ 伺[うかが]います。","Ngày mai tôi xin phép đến thăm nhà ngài ạ.","l50_3_3","🏡 Đến thăm nhà ngài"],
          ["先生[せんせい]に お目[め]に かかれて うれしいです。","Tôi rất vui khi được gặp thầy ạ.","l50_3_4","🌸 Vui mừng gặp lại thầy"],
          ["ちょっと お名前[なまえ]を 伺[うかが]っても よろしいですか。","Xin phép cho tôi hỏi quý danh của ngài được không ạ?","l50_3_5","✍️ Xin phép hỏi tên"],
          ["いただいた 写真[しゃしん]を 拝見[はいけん]しました。","Tôi đã xem những bức ảnh ngài gửi ạ.","l50_3_6","🖼️ Xem ảnh ngài gửi"],
          ["その 件[けん]は 存[ぞん]じません。","Về việc đó tôi không biết ạ.","l50_3_7","🙇 Xin lỗi tôi không rõ"],
          ["また 来週[らいしゅう] お目[め]に かかりましょう。","Hẹn tuần sau lại được gặp ngài ạ.","l50_3_8","🤝 Hẹn tuần sau gặp lại"]
        ],
        mcq: [
          ["先生[せんせい]の 本[ほん]を （　）。",["拝見[はいけん]しました","ご覧[らん]に なりました","お見[み]しました","見[み]られました"],0,"Khiêm nhường ngữ của 「見ます」 là 「拝見します」."],
          ["部長[ぶちょう]の 住所[じゅうしょ]を （　）。",["存[ぞん]じて おります","ご存[ぞん]じです","知[し]られました","お知[し]りします"],0,"Khiêm nhường ngữ của 「知っています」 là 「存じて おります」."],
          ["明日[あした] お宅[たく]へ （　）。",["伺[うかが]います","いらっしゃいます","行[い]かれます","お行[い]きします"],0,"Đến thăm nhà/công ty của người trên dùng 「伺います」."],
          ["先生[せんせい]に （　） うれしいです。",["お目[め]に かかれて","お会[あ]いに なって","会[あ]われて","拝見[はいけん]して"],0,"Khiêm nhường ngữ của 「会います」 là 「お目に かかります」 (thể khả năng: お目に かかれて)."],
          ["ちょっと お名前[なまえ]を （　） よろしいですか。",["伺[うかが]っても","聞[き]かれても","お聞[き]きに なっても","申[もう]しても"],0,"Khiêm nhường ngữ của 「聞きます」 (hỏi) là 「伺います」."]
        ],
        order: [
          ["Tôi đã đọc qua cuốn sách của thầy ạ.",["先生[せんせい]の 本[ほん]を","拝見[はいけん]しました。"]],
          ["Tôi có biết địa chỉ của trưởng phòng ạ.",["部長[ぶちょう]の 住所[じゅうしょ]を","存[ぞん]じて","おります。"]],
          ["Ngày mai tôi xin phép đến thăm nhà ngài ạ.",["明日[あした]","お宅[たく]へ","伺[うかが]います。"]],
          ["Tôi rất vui khi được gặp thầy ạ.",["先生[せんせい]に","お目[め]に かかれて","うれしいです。"]],
          ["Hẹn tuần sau lại được gặp ngài ạ.",["また 来週[らいしゅう]","お目[め]に","かかりましょう。"]]
        ],
        translate: [
          ["Tôi đã xem ảnh ngài gửi ạ.","いただいた 写真[しゃしん]を 拝見[はいけん]しました。","拝見[はいけん]しました"],
          ["Về việc đó tôi không biết ạ.","その 件[けん]は 存[ぞん]じません。","存[ぞん]じません"],
          ["Ngày mai tôi xin phép đến thăm nhà ngài ạ.","明日[あした] お宅[たく]へ 伺[うかが]います。","伺[うかが]います"],
          ["Cho tôi hỏi quý danh được không ạ?","お名前[なまえ]を 伺[うかが]っても よろしいですか。","伺[うかが]っても"],
          ["Hẹn tuần sau lại được gặp ngài ạ.","また 来週[らいしゅう] お目[め]に かかりましょう。","お目[め]に かかりましょう"]
        ]
      },
      {
        id: "50-4",
        name: "Thể lịch sự trang trọng (ございます & で ございます)",
        formula: "N が ございます (あります) / N で ございます (です).",
        conjugation: ["「あります」 (có / ở) → 「ございます」 (phủ định: ございません).","「です」 (là) → 「で ございます」 (phủ định: では ございません).","Thuộc nhóm 丁寧語 (Lịch sự ngữ cấp cao), dùng để nâng cao sự trang nhã của toàn câu nói."],
        meaning: "Có... ạ (ございます) / Là... ạ (でございます).",
        usage: "Cực kỳ phổ biến trong nhà hàng, khách sạn, cửa hàng bách hóa, quầy lễ tân, thuyết trình và bản tin dự báo thời tiết.",
        examples: [
          ["トイレは あちらに ございます。","Nhà vệ sinh ở phía đằng kia ạ.","l50_4_1","🚻 Chỉ lối nhà vệ sinh"],
          ["こちらは 受付[うけつけ]で ございます。","Đây là quầy lễ tân ạ.","l50_4_2","💁 Quầy lễ tân"],
          ["ご質問[しつもん]は ございますか。","Quý vị có câu hỏi nào không ạ?","l50_4_3","🎤 Hỏi đáp hội thảo"],
          ["私[わたし]は さくら銀行[ぎんこう]の 田中[たなか]と 申[もう]します。こちらが 名刺[めいし]で ございます。","Tôi là Tanaka của ngân hàng Sakura. Đây là danh thiếp của tôi ạ.","l50_4_4","💳 Trao danh thiếp"],
          ["お待[ま]たせ いたしました。ご注文[ちゅうもん]の コーヒーで ございます。","Xin lỗi đã để quý khách chờ. Đây là cà phê quý khách đã gọi ạ.","l50_4_5","☕ Phục vụ cà phê"],
          ["出口[でぐち]は 1階[いっかい]に ございます。","Lối ra nằm ở tầng 1 ạ.","l50_4_6","🚪 Lối ra ở tầng 1"],
          ["本日[ほんじつ]は 晴天[せいてん]で ございます。","Hôm nay thời tiết trời quang mây tạnh ạ.","l50_4_7","☀️ Dự báo trời nắng"],
          ["お会計[かいけい]は 3,000円[さんぜんえん]で ございます。","Hóa đơn của quý khách hết 3.000 yên ạ.","l50_4_8","💴 Thanh toán 3.000 yên"]
        ],
        mcq: [
          ["トイレは あちらに （　）。",["ございます","で ございます","おります","いたします"],0,"Thay cho 「あります」 dùng 「ございます」."],
          ["こちらは 受付[うけつけ]（　）。",["で ございます","に ございます","ございます","で おります"],0,"Thay cho 「です」 dùng 「で ございます」."],
          ["ご質問[しつもん]は （　）か。",["ございます","で ございます","いらっしゃいます","まいります"],0,"Thay cho 「質問は ありますか」 → 「ご質問は ございますか」."],
          ["お会計[かいけい]は 3,000円[さんぜんえん]（　）。",["で ございます","に ございます","ございます","を ございます"],0,"Thay cho 「3,000円です」 → 「3,000円で ございます」."],
          ["出口[でぐち]は 1階[いっかい]に （　）。",["ございます","で ございます","いたします","申[もう]します"],0,"Chỉ vị trí tồn tại của sự vật (あります) → 「ございます」."]
        ],
        order: [
          ["Nhà vệ sinh ở phía đằng kia ạ.",["トイレは","あちらに","ございます。"]],
          ["Đây là quầy lễ tân ạ.",["こちらは","受付[うけつけ]で","ございます。"]],
          ["Quý vị có câu hỏi nào không ạ?",["ご質問[しつもん]は","ございますか。"]],
          ["Lối ra nằm ở tầng 1 ạ.",["出口[でぐち]は","1階[いっかい]に","ございます。"]],
          ["Hóa đơn của quý khách hết 3.000 yên ạ.",["お会計[かいけい]は","3,000円[さんぜんえん]で","ございます。"]]
        ],
        translate: [
          ["Nhà vệ sinh ở phía đằng kia ạ.","トイレは あちらに ございます。","ございます"],
          ["Đây là quầy lễ tân ạ.","こちらは 受付[うけつけ]で ございます。","で ございます"],
          ["Quý vị có câu hỏi nào không ạ?","ご質問[しつもん]は ございますか。","ございますか"],
          ["Hôm nay thời tiết trời quang mây tạnh ạ.","本日[ほんじつ]は 晴天[せいてん]で ございます。","で ございます"],
          ["Hóa đơn hết 3.000 yên ạ.","お会計[かいけい]は 3,000円[さんぜんえん]で ございます。","で ございます"]
        ]
      }
    ]
  }
];
