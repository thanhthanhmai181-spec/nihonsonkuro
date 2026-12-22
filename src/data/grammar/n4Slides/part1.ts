import type { N5SlideLesson } from "../n5SlideData";

export const N4_SLIDE_PART1: N5SlideLesson[] = [
  {
    id: 26,
    jp: "第[だい]26課[か]",
    title: "Giải thích lý do, Nhờ vả lịch sự & Xin lời khuyên",
    patterns: [
      {
        id: "26-1",
        name: "Thể thông thường + んです (Giải thích lý do & Hỏi xác nhận)",
        formula: "V(thông thường) / Aい / Aな + な / N + な + んです。",
        conjugation: ["Động từ & Tính từ い: Chia sang thể thông thường (Vる・Vない・Vた・Vなかった / Aい・Aくない・Aかった) + んです.","Tính từ な & Danh từ (hiện tại khẳng định): Bỏ 「だ」 thêm 「な」 + んです (暇[ひま]なんです, テストなんです).","Tính từ な & Danh từ (phủ định / quá khứ): Chia thể thông thường (～じゃない / ～だった / ～じゃなかった) + んです."],
        meaning: "Là vì... / Đấy ạ / Thế à? (nhấn mạnh giải thích nguyên nhân, tình huống hoặc hỏi xác nhận điều mình vừa nhìn/nghe thấy).",
        usage: "Dùng trong hội thoại để hỏi rõ lý do/tình huống trước mắt (どう したんですか), hoặc để giải thích hoàn cảnh của bản thân một cách tự nhiên, mềm mại hơn. Trong văn viết trang trọng dùng 「のです」.",
        examples: [
          ["どう したんですか。","Có chuyện gì thế ạ?","l26_1_1","❓ Hỏi tình huống"],
          ["頭[あたま]が 痛[いた]いんです。","Tôi bị đau đầu ạ.","l26_1_2","🤕 Giải thích lý do"],
          ["バスが 来[こ]なかったんです。","Tại vì xe buýt đã không đến ạ.","l26_1_3","🚌 Lý do quá khứ"],
          ["今日[きょう]は 暇[ひま]なんです。","Hôm nay tôi rảnh mà.","l26_1_4","☕ Aな + なんです"],
          ["明日[あした]は テストなんです。","Ngày mai có bài kiểm tra mà.","l26_1_5","📝 N + なんです"],
          ["どこで その 靴[くつ]を 買[か]ったんですか。","Bạn đã mua đôi giày đó ở đâu thế?","l26_1_6","👟 Hỏi thêm thông tin"],
          ["天気[てんき]が 悪[わる]かったんです。","Tại vì thời tiết đã xấu ạ.","l26_1_7","🌧️ Aい quá khứ"],
          ["もう 宿題[しゅくだい]を 終[お]わったんですか。","Bạn đã làm xong bài tập rồi sao?","l26_1_8","😮 Hỏi xác nhận"]
        ],
        mcq: [
          ["明日[あした]は 休[やす]み（　）です。",["なん","だん","ん","のん"],0,"Danh từ ở hiện tại khẳng định: bỏ だ thêm な + んです → 休みなんです."],
          ["おなかが 痛[いた]い（　）です。",["ん","なん","だん","で"],0,"Tính từ đuôi い giữ nguyên + んです → 痛いんです."],
          ["どうして 遅[おく]れたんですか。— 電車[でんしゃ]が （　）んです。",["来[こ]なかった","来[き]ませんでした","来[こ]ない","来[く]る"],0,"Trước んです dùng thể thông thường (quá khứ phủ định: 来なかった)."],
          ["その カメラ、素敵[すてき]ですね。どこで （　）んですか。",["買[か]った","買[か]いました","買[か]う","買[か]って"],0,"Hỏi về việc đã mua dùng thể た + んですか."],
          ["今日[きょう]は 暇[ひま]（　）ですか。",["なん","ん","だん","く"],0,"Tính từ đuôi な hiện tại khẳng định + なんです → 暇なんですか."]
        ],
        order: [
          ["Tôi bị đau đầu ạ.",["頭[あたま]が","痛[いた]い","んです。"]],
          ["Tại vì xe buýt đã không đến ạ.",["バスが","来[こ]なかった","んです。"]],
          ["Ngày mai có bài kiểm tra mà.",["明日[あした]は","テスト","なんです。"]],
          ["Bạn đã mua đôi giày đó ở đâu thế?",["どこで","その 靴[くつ]を","買[か]ったんですか。"]],
          ["Hôm nay tôi rảnh mà.",["今日[きょう]は","暇[ひま]","なんです。"]]
        ],
        translate: [
          ["Có chuyện gì thế?","どう したんですか。","どう したんですか"],
          ["Tại vì tôi bị ốm ạ.","病気[びょうき]なんです。","病気[びょうき]なんです"],
          ["Vì hôm qua mưa đã rơi ạ.","昨日[きのう] 雨[あめ]が 降[ふ]ったんです。","降[ふ]ったんです"],
          ["Bạn đã học tiếng Nhật ở đâu thế?","どこで 日本語[にほんご]を 勉強[べんきょう]したんですか。","勉強[べんきょう]したんですか"],
          ["Tại vì trời lạnh quá ạ.","寒[さむ]いんです。","寒[さむ]いんです"]
        ]
      },
      {
        id: "26-2",
        name: "～んですが、Vて いただけませんか (Mào đầu & Nhờ vả lịch sự)",
        formula: "Thể thông thường + んですが、Vて いただけませんか。",
        conjugation: ["Vế 1 (Mào đầu hoàn cảnh): Thể thông thường (Aな/N thêm な) + 「んですが、」.","Vế 2 (Nhờ vả rất lịch sự): Động từ chia thể て + 「いただけませんか」.","Mức độ lịch sự: 「Vて いただけませんか」 lịch sự hơn 「Vて ください」 và 「Vて もらえませんか」."],
        meaning: "Tôi đang..., anh/chị có thể làm giúp tôi V được không ạ?",
        usage: "Dùng khi nhờ người trên, người lạ hoặc đồng nghiệp giúp đỡ. Vế 「～んですが、」 giúp nêu rõ hoàn cảnh trước khi nhờ vả, làm câu nói rất lịch sự và tự nhiên.",
        examples: [
          ["漢字[かんじ]が 読[よ]めないんですが、教[おし]えて いただけませんか。","Tôi không đọc được chữ Hán, anh/chị chỉ giúp tôi được không ạ?","l26_2_1","📖 Nhờ chỉ chữ Hán"],
          ["日本語[にほんご]で 手紙[てがみ]を 書[か]いたんですが、見[み]て いただけませんか。","Tôi đã viết thư bằng tiếng Nhật, cô xem giúp tôi được không ạ?","l26_2_2","✉️ Nhờ sửa thư"],
          ["すみません、駅[えき]へ 行[い]きたいんですが、道[みち]を 教[おし]えて いただけませんか。","Xin lỗi, tôi muốn đến ga, chú chỉ đường giúp tôi được không ạ?","l26_2_3","🗺️ Hỏi đường lịch sự"],
          ["荷物[にもつ]が 重[おも]いんですが、手伝[てつだ]って いただけませんか。","Hành lý nặng quá, bạn phụ giúp tôi một tay được không?","l26_2_4","📦 Nhờ phụ khuân đồ"],
          ["コピー機[き]が 動[うご]かないんですが、ちょっと 見[み]て いただけませんか。","Máy photo không chạy, anh xem qua giúp tôi một chút được không ạ?","l26_2_5","🖨️ Nhờ xem máy"],
          ["よく 聞[き]こえないんですが、もう少し[すこし] 大[おお]きい 声[こえ]で 話[はな]して いただけませんか。","Tôi nghe không rõ lắm, thầy nói to hơn một chút được không ạ?","l26_2_6","🔊 Nhờ nói to hơn"],
          ["写真[しゃしん]を 撮[と]りたいんですが、シャッターを 押[お]して いただけませんか。","Chúng tôi muốn chụp ảnh, bạn bấm máy giúp được không ạ?","l26_2_7","📷 Nhờ chụp ảnh"],
          ["ちょっと 暑[あつ]いんですが、窓[まど]を 開[あ]けて いただけませんか。","Hơi nóng một chút, bạn mở cửa sổ giúp tôi được không ạ?","l26_2_8","🪟 Nhờ mở cửa sổ"]
        ],
        mcq: [
          ["すみません、ちょっと （　） いただけませんか。",["手伝[てつだ]って","手伝[てつだ]い","手伝[てつだ]う","手伝[てつだ]った"],0,"Mẫu nhờ vả lịch sự: 「Vて いただけませんか」."],
          ["道[みち]が わからない（　）、教[おし]えて いただけませんか。",["んですが","んですから","んで","んのに"],0,"Mào đầu tình huống trước khi nhờ vả dùng 「～んですが、」."],
          ["Trong các cách nhờ vả sau, cách nào lịch sự nhất?",["教[おし]えて いただけませんか","教[おし]えて ください","教[おし]えて","教[おし]えますか"],0,"「Vて いただけませんか」 là cách nhờ vả rất lịch sự."],
          ["日本語[にほんご]で レポートを 書[か]いたんですが、チェックして （　）。",["いただけませんか","くださいませんか","あげませんか","くれませんか"],0,"「Vて いただけませんか」 = có thể làm giúp tôi không ạ."],
          ["駅[えき]へ 行[い]きたいんですが、地図[ちず]を （　） いただけませんか。",["書[か]いて","書[か]って","書[か]き","書[か]いた"],0,"書きます → thể て là 書いて."]
        ],
        order: [
          ["Bạn chỉ giúp tôi được không ạ?",["教[おし]えて","いただけ","ませんか。"]],
          ["Tôi không hiểu chữ Hán, cô dạy giúp tôi được không ạ?",["漢字[かんじ]が わからないんですが、","教[おし]えて","いただけませんか。"]],
          ["Hành lý nặng quá, bạn giúp tôi được không?",["荷物[にもつ]が 重[おも]いんですが、","手伝[てつだ]って","いただけませんか。"]],
          ["Bạn xem giúp tôi bức thư này được không ạ?",["この 手紙[てがみ]を","見[み]て","いただけませんか。"]],
          ["Hơi nóng, bạn mở cửa sổ giúp tôi được không?",["ちょっと 暑[あつ]いんですが、","窓[まど]を 開[あ]けて","いただけませんか。"]]
        ],
        translate: [
          ["Bạn chụp ảnh giúp tôi được không ạ?","写真[しゃしん]を 撮[と]って いただけませんか。","撮[と]って いただけませんか"],
          ["Tôi muốn đi nhà ga, bạn chỉ đường giúp tôi được không?","駅[えき]へ 行[い]きたいんですが、道[みち]を 教[おし]えて いただけませんか。","教[おし]えて いただけませんか"],
          ["Bạn nói chậm hơn một chút được không ạ?","もう少し[すこし] ゆっくり 話[はな]して いただけませんか。","ゆっくり 話[はな]して"],
          ["Tôi không đọc được, bạn đọc giúp tôi được không ạ?","読[よ]めないんですが、読[よ]んで いただけませんか。","読[よ]んで いただけませんか"],
          ["Bạn chờ một chút được không ạ?","ちょっと 待[ま]って いただけませんか。","待[ま]って いただけませんか"]
        ]
      },
      {
        id: "26-3",
        name: "Từ để hỏi + Vたら いいですか (Xin lời khuyên / Hỏi cách làm)",
        formula: "Từ để hỏi (どこで・何を・どうやって...) + Vたら いいですか。",
        conjugation: ["Động từ chia sang thể quá khứ thông thường (Vた) + 「ら」 + 「いいですか」.","Ví dụ: 買[か]います → 買[か]った → 買[か]ったら いいですか; 行[い]きます → 行[い]ったら いいですか.","Thường kết hợp với vế mào đầu 「～んですが、」 ở phía trước."],
        meaning: "Tôi nên làm V (ở đâu / cái gì / như thế nào) thì tốt ạ?",
        usage: "Dùng để xin lời khuyên, hỏi ý kiến hoặc cách giải quyết từ người khác. Khi trả lời có thể dùng 「～たら いいですよ」 hoặc 「～て ください」.",
        examples: [
          ["安[やす]い カメラを 買[か]いたいんですが、どこで 買[か]ったら いいですか。","Tôi muốn mua máy ảnh rẻ, nên mua ở đâu thì tốt ạ?","l26_3_1","📷 Nên mua ở đâu?"],
          ["ゴミを 捨[す]てたいんですが、いつ 出[だ]したら いいですか。","Tôi muốn vứt rác, nên mang ra khi nào thì được ạ?","l26_3_2","🗑️ Nên vứt khi nào?"],
          ["日本語[にほんご]が 上手[じょうず]に なりたいんですが、どう したら いいですか。","Tôi muốn giỏi tiếng Nhật, tôi nên làm thế nào thì tốt ạ?","l26_3_3","📚 Nên làm thế nào?"],
          ["友達[ともだち]の 誕生日[たんじょうび]なんですが、何[なに]を あげたら いいですか。","Sắp sinh nhật bạn tôi, nên tặng gì thì hay nhỉ?","l26_3_4","🎁 Nên tặng gì?"],
          ["熱[ねつ]が あるんですが、どの 病院[びょういん]へ 行[い]ったら いいですか。","Tôi bị sốt, nên đi bệnh viện nào thì tốt ạ?","l26_3_5","🏥 Đi bệnh viện nào?"],
          ["空港[くうこう]へ 行[い]きたいんですが、何番[なんばん]の バスに 乗[の]ったら いいですか。","Tôi muốn ra sân bay, nên lên xe buýt số mấy ạ?","l26_3_6","🚌 Lên xe số mấy?"],
          ["この 機械[きかい]を 使[つか]いたいんですが、どうやって 使[つか]ったら いいですか。","Tôi muốn dùng máy này, nên dùng như thế nào ạ?","l26_3_7","⚙️ Dùng thế nào?"],
          ["道[みち]に 迷[まよ]ったんですが、だれに 聞[き]いたら いいですか。","Tôi bị lạc đường rồi, nên hỏi ai bây giờ nhỉ?","l26_3_8","🧭 Nên hỏi ai?"]
        ],
        mcq: [
          ["安[やす]い パソコンを 買[か]いたいんですが、どこで （　） いいですか。",["買[か]ったら","買[か]うたら","買[か]いたら","買[か]ってら"],0,"買います → 買った + ら → 買ったら いいですか."],
          ["ゴミは いつ （　） いいですか。",["出[だ]したら","出[だ]ったら","出[だ]いたら","出[だ]した"],0,"出します → 出した + ら → 出したら いいですか."],
          ["友達[ともだち]に 何[なに]を （　） いいですか。",["あげたら","あげったら","あげるたら","あげてら"],0,"あげます (nhóm II) → あげた + ら → あげたら."],
          ["Cách chia 「行[い]きます」 sang thể たら là gì?",["行[い]ったら","行[い]いたら","行[い]きたら","行[い]んだら"],0,"行きます là ngoại lệ nhóm I: 行った → 行ったら."],
          ["Câu nào có nghĩa 'Tôi nên làm thế nào thì tốt ạ?'",["どう したら いいですか。","どう して いいですか。","どう しますか。","どう しても いいですか。"],0,"「どう したら いいですか」 = nên làm thế nào thì tốt ạ."]
        ],
        order: [
          ["Tôi nên mua ở đâu thì tốt ạ?",["どこで","買[か]ったら","いいですか。"]],
          ["Tôi nên tặng gì thì tốt nhỉ?",["何[なに]を","あげたら","いいですか。"]],
          ["Tôi nên đi bệnh viện nào thì tốt ạ?",["どの 病院[びょういん]へ","行[い]ったら","いいですか。"]],
          ["Tôi nên làm thế nào thì tốt ạ?",["どう","したら","いいですか。"]],
          ["Tôi nên mang rác ra khi nào ạ?",["いつ","ゴミを 出[だ]したら","いいですか。"]]
        ],
        translate: [
          ["Tôi nên làm gì thì tốt ạ?","何[なに]を したら いいですか。","したら いいですか"],
          ["Nên mua quà lưu niệm ở đâu thì tốt ạ?","どこで お土産[みやげ]を 買[か]ったら いいですか。","買[か]ったら いいですか"],
          ["Nên viết bằng bút nào thì tốt ạ?","どの ペンで 書[か]いたら いいですか。","書[か]いたら いいですか"],
          ["Nên hỏi ai thì tốt ạ?","だれに 聞[き]いたら いいですか。","聞[き]いたら いいですか"],
          ["Nên lên tàu điện số mấy ạ?","何番[なんばん]の 電車[でんしゃ]に 乗[の]ったら いいですか。","乗[の]ったら いいですか"]
        ]
      },
      {
        id: "26-4",
        name: "N（đối tượng）は 好きです / 上手です / あります (Nhấn mạnh đối tượng bằng は)",
        formula: "N（đối tượng）は + 好[す]きです / 嫌[きら]いです / 上手[じょうず]です / 下手[へた]です / あります。",
        conjugation: ["Thông thường: 「私[わたし]は Nが 好[す]きです」 (tân ngữ đi với trợ từ 「が」).","Khi muốn đưa đối tượng N lên làm chủ đề của câu: Thay 「が」 bằng 「は」 → 「Nは ～」.","Thường dùng để hỏi hoặc trả lời tập trung vào một đối tượng cụ thể (còn N đó thì sao?)."],
        meaning: "Còn N thì... (thích / ghét / giỏi / kém / có hay không).",
        usage: "Giúp đưa đối tượng cần nói tới lên đầu câu làm chủ đề, rất tự nhiên trong hội thoại khi nhắc lại hoặc chuyển sang nói về một thứ cụ thể.",
        examples: [
          ["納豆[なっとう]は 好[す]きですか。","Món Natto thì bạn có thích không?","l26_4_1","🫘 Hỏi về món ăn"],
          ["スポーツは 何[なに]が 好[す]きですか。","Về thể thao thì bạn thích môn nào?","l26_4_2","⚽ Hỏi về thể thao"],
          ["ピアノは 上手[じょうず]ですが、歌[うた]は 下手[へた]です。","Piano thì tôi chơi giỏi, nhưng hát thì dở.","l26_4_3","🎹 So sánh 2 năng khiếu"],
          ["時間[じかん]は ありますが、お金[かね]は ありません。","Thời gian thì tôi có, nhưng tiền thì không có.","l26_4_4","⏰ Có A nhưng không B"],
          ["車[くるま]は ありませんが、自転車[じてんしゃ]は あります。","Ô tô thì tôi không có, nhưng xe đạp thì có.","l26_4_5","🚲 Đối chiếu phương tiện"],
          ["辛[から]い 料理[りょうり]は あまり 好[す]きじゃ ありません。","Đồ ăn cay thì tôi không thích lắm.","l26_4_6","🌶️ Không thích lắm"],
          ["漢字[かんじ]は まだ よく わかりません。","Chữ Hán thì tôi vẫn chưa hiểu rõ lắm.","l26_4_7","🈷️ Nói về chữ Hán"],
          ["英語[えいご]は わかりますが、フランス語[ご]は わかりません。","Tiếng Anh thì tôi hiểu, nhưng tiếng Pháp thì không.","l26_4_8","🌍 So sánh ngoại ngữ"]
        ],
        mcq: [
          ["時間[じかん]（　） ありますが、お金[かね]は ありません。",["は","を","に","で"],0,"Đưa đối tượng lên làm chủ đề đối chiếu dùng trợ từ 「は」."],
          ["辛[から]い 料理[りょうり]（　） あまり 好[す]きじゃ ありません。",["は","を","に","へ"],0,"Trong câu phủ định đưa đối tượng lên đầu thường thay 「が」 bằng 「は」."],
          ["ピアノは 上手[じょうず]ですが、ギター（　） 下手[へた]です。",["は","を","で","に"],0,"Dùng 「は」 ở cả hai vế để đối chiếu sự tương phản."],
          ["スポーツ（　） サッカーが 一番[いちばん] 好[す]きです。",["は","を","に","と"],0,"Đặt phạm vi chủ đề 'Về thể thao thì...' dùng 「スポーツは」."],
          ["車[くるま]は ありませんが、バイクは （　）。",["あります","います","します","なります"],0,"Xe máy là đồ vật nên dùng 「あります」."]
        ],
        order: [
          ["Thời gian thì có, nhưng tiền thì không có.",["時間[じかん]は ありますが、","お金[かね]は","ありません。"]],
          ["Đồ ăn cay thì tôi không thích lắm.",["辛[から]い 料理[りょうり]は","あまり","好[す]きじゃ ありません。"]],
          ["Tiếng Anh thì hiểu, nhưng tiếng Pháp thì không.",["英語[えいご]は わかりますが、","フランス語[ご]は","わかりません。"]],
          ["Món Natto thì bạn có thích không?",["納豆[なっとう]は","好[す]き","ですか。"]],
          ["Ô tô thì không có, nhưng xe đạp thì có.",["車[くるま]は ありませんが、","自転車[じてんしゃ]は","あります。"]]
        ],
        translate: [
          ["Món sushi thì tôi rất thích.","すしは とても 好[す]きです。","すしは"],
          ["Tiền thì không có, nhưng thời gian thì có.","お金[かね]は ありませんが、時間[じかん]は あります。","お金[かね]は"],
          ["Bơi lội thì tôi giỏi.","水泳[すいえい]は 上手[じょうず]です。","水泳[すいえい]は"],
          ["Chữ Hán thì tôi chưa hiểu rõ.","漢字[かんじ]は よく わかりません。","漢字[かんじ]は"],
          ["Đồ ngọt thì tôi không thích lắm.","甘[あま]い 物[もの]は あまり 好[す]きじゃ ありません。","甘[あま]い 物[もの]は"]
        ]
      }
    ]
  },
  {
    id: 27,
    jp: "第[だい]27課[か]",
    title: "Thể khả năng, Tự nhiên thấy/nghe & So sánh",
    patterns: [
      {
        id: "27-1",
        name: "Thể khả năng (可能形) — Nが V（khả năng）",
        formula: "Nhóm I: cột い→え+ます | Nhóm II: bỏ ます+られます | Nhóm III: 来[こ]られます・できます",
        conjugation: ["Nhóm I: Đổi âm cuối trước ます từ cột 「い」 sang cột 「え」 + ます (書[か]きます→書[か]けます, 泳[およ]ぎます→泳[およ]げます, 話[はな]します→話[はな]せます).","Nhóm II: Bỏ 「ます」 thêm 「られます」 (食[た]べます→食[た]べられます, 見[み]ます→見[み]られます).","Nhóm III: 来[き]ます → 来[こ]られます; します → できます. Tất cả động từ sau khi chia khả năng đều thành động từ Nhóm II và đổi trợ từ tân ngữ 「を」 thành 「が」."],
        meaning: "Có thể làm V (diễn tả năng lực bản thân hoặc điều kiện cho phép làm gì).",
        usage: "Ngắn gọn, tự nhiên hơn 「Vる ことが できます」 (Bài 18). Đặc biệt lưu ý đổi trợ từ 「を」 thành 「が」 khi dùng thể khả năng.",
        examples: [
          ["私[わたし]は 日本語[にほんご]が 少[すこ]し 話[はな]せます。","Tôi có thể nói một chút tiếng Nhật.","l27_1_1","🗣️ Nhóm I (話せます)"],
          ["漢字[かんじ]が 100字[ひゃくじ]ぐらい 書[か]けます。","Tôi có thể viết khoảng 100 chữ Hán.","l27_1_2","✍️ Nhóm I (書けます)"],
          ["私[わたし]は 50メートル 泳[およ]げます。","Tôi có thể bơi 50 mét.","l27_1_3","🏊 Nhóm I (泳げます)"],
          ["箸[はし]で ごはんが 食[た]べられます。","Tôi có thể ăn cơm bằng đũa.","l27_1_4","🥢 Nhóm II (食べられます)"],
          ["この 図書館[としょかん]で 本[ほん]が 借[か]りられます。","Ở thư viện này có thể mượn sách.","l27_1_5","📚 Nhóm II (借りられます)"],
          ["明日[あした]の パーティーに 来[こ]られますか。","Ngày mai bạn có thể đến bữa tiệc không?","l27_1_6","🎉 Nhóm III (来られます)"],
          ["カードで 払[はら]えますか。","Có thể thanh toán bằng thẻ không ạ?","l27_1_7","💳 Điều kiện (払えます)"],
          ["納豆[なっとう]が 食[た]べられません。","Tôi không thể ăn được món Natto.","l27_1_8","🙅 Phủ định khả năng"]
        ],
        mcq: [
          ["私[わたし]は 日本語[にほんご]（　） 話[はな]せます。",["が","を","に","で"],0,"Động từ thể khả năng đổi trợ từ tân ngữ 「を」 thành 「が」."],
          ["Thể khả năng của 「泳[およ]ぎます」 (bơi) là gì?",["泳[およ]げます","泳[およ]ぎられます","泳[およ]がます","泳[およ]ごます"],0,"Nhóm I đổi cột い→え: ぎ → げ → 泳げます."],
          ["Thể khả năng của 「食[た]べます」 (ăn) là gì?",["食[た]べられます","食[た]べます","食[た]べけます","食[た]べれます"],0,"Nhóm II bỏ ます thêm られます → 食べられます."],
          ["Thể khả năng của 「来[き]ます」 (đến) là gì?",["来[こ]られます","来[き]られます","来[く]られます","来[き]けます"],0,"Nhóm III bất quy tắc: 来ます → 来られます (こられます)."],
          ["Thể khả năng của 「運転[うんてん]します」 (lái xe) là gì?",["運転[うんてん]できます","運転[うんてん]せます","運転[うんてん]しられます","運転[うんてん]します"],0,"Danh từ + します → Danh từ + できます."]
        ],
        order: [
          ["Tôi có thể nói một chút tiếng Nhật.",["私[わたし]は","日本語[にほんご]が 少[すこ]し","話[はな]せます。"]],
          ["Tôi có thể ăn cơm bằng đũa.",["箸[はし]で","ごはんが","食[た]べられます。"]],
          ["Có thể thanh toán bằng thẻ không ạ?",["カードで","払[はら]え","ますか。"]],
          ["Ngày mai bạn có thể đến không?",["明日[あした]","来[こ]られ","ますか。"]],
          ["Ở đây có thể mượn sách.",["ここで","本[ほん]が","借[か]りられます。"]]
        ],
        translate: [
          ["Tôi có thể đọc chữ Hiragana.","ひらがなが 読[よ]めます。","読[よ]めます"],
          ["Anh ấy có thể chơi đàn piano.","彼[かれ]は ピアノが 弾[ひ]けます。","弾[ひ]けます"],
          ["Tôi không thể uống rượu.","お酒[さけ]が 飲[の]めません。","飲[の]めません"],
          ["Bạn có thể ăn đồ cay không?","辛[から]い 料理[りょうり]が 食[た]べられますか。","食[た]べられますか"],
          ["Tôi có thể lái ô tô.","車[くるま]が 運転[うんてん]できます。","運転[うんてん]できます"]
        ]
      },
      {
        id: "27-2",
        name: "Nが 見[み]えます / 聞[き]こえます (Tự nhiên nhìn thấy / nghe thấy)",
        formula: "Địa điểm から Nが 見[み]えます / 聞[き]こえます。",
        conjugation: ["見[み]えます (nhóm II): Tự nhiên lọt vào tầm mắt, nhìn thấy được (khác với 見[み]られます = có thể xem một cách chủ động).","聞[き]こえます (nhóm II): Tự nhiên lọt vào tai, nghe thấy được (khác với 聞[き]けます = có thể nghe một cách chủ động).","Đối tượng nhìn thấy/nghe thấy luôn đi với trợ từ 「が」."],
        meaning: "Nhìn thấy N / Nghe thấy N (một cách tự nhiên, không cần chủ đích).",
        usage: "Dùng cho cảnh vật lọt vào mắt (núi, biển, sao) hoặc âm thanh tự vọng vào tai (tiếng chim, tiếng sóng, giọng nói). Nơi đứng nhìn/nghe dùng 「から」.",
        examples: [
          ["部屋[へや]の 窓[まど]から 富士山[ふじさん]が 見[み]えます。","Từ cửa sổ phòng có thể nhìn thấy núi Phú Sĩ.","l27_2_1","🗻 Nhìn thấy núi"],
          ["天気[てんき]が いい 日[ひ]は 海[うみ]が 見[み]えます。","Vào ngày đẹp trời thì nhìn thấy biển.","l27_2_2","🌊 Nhìn thấy biển"],
          ["夜[よる]、空[そら]に 星[ほし]が たくさん 見[み]えます。","Buổi tối nhìn thấy rất nhiều sao trên bầu trời.","l27_2_3","✨ Nhìn thấy sao"],
          ["眼鏡[めがね]が ないと、よく 見[み]えません。","Nếu không có kính thì tôi nhìn không rõ.","l27_2_4","👓 Nhìn không rõ"],
          ["公園[こうえん]から 鳥[とり]の 声[こえ]が 聞[き]こえます。","Từ công viên vọng lại tiếng chim hót.","l27_2_5","🐦 Nghe thấy tiếng chim"],
          ["隣[となり]の 部屋[へや]から ピアノの 音[おと]が 聞[き]こえます。","Từ phòng bên cạnh nghe thấy tiếng đàn piano.","l27_2_6","🎹 Nghe thấy tiếng đàn"],
          ["波[なみ]の 音[おと]が 聞[き]こえます。","Nghe thấy tiếng sóng biển.","l27_2_7","🌊 Tiếng sóng vỗ"],
          ["すみません、声[こえ]が よく 聞[き]こえません。","Xin lỗi, tôi nghe giọng nói không rõ ạ.","l27_2_8","📞 Nghe không rõ"]
        ],
        mcq: [
          ["窓[まど]から きれいな 山[やま]が （　）。",["見[み]えます","見[み]られます","見[み]ます","見[み]せます"],0,"Cảnh vật tự nhiên lọt vào tầm mắt dùng 「見えます」."],
          ["外[そと]から 鳥[とり]の 声[こえ]が （　）。",["聞[き]こえます","聞[き]けます","聞[き]きます","聞[き]かせます"],0,"Âm thanh tự nhiên lọt vào tai dùng 「聞こえます」."],
          ["この 映画館[えいがかん]で 日本[にほん]の 映画[えいが]が （　）。",["見[み]られます","見[み]えます","聞[き]こえます","見[み]せます"],0,"Xem phim ở rạp là hành động có chủ đích → dùng 「見られます」."],
          ["部屋[へや]の 窓[まど]（　） 海[うみ]が 見[み]えます。",["から","を","に","へ"],0,"Từ điểm nhìn nào hướng ra dùng trợ từ 「から」."],
          ["電話[でんわ]の 声[こえ]が 遠[とお]くて、よく （　）。",["聞[き]こえません","聞[き]けません","見[み]えません","話[はな]せません"],0,"Âm thanh nghe không rõ qua tai dùng 「聞こえません」."]
        ],
        order: [
          ["Từ cửa sổ phòng nhìn thấy núi Phú Sĩ.",["部屋[へや]の 窓[まど]から","富士山[ふじさん]が","見[み]えます。"]],
          ["Nghe thấy tiếng chim hót.",["鳥[とり]の","声[こえ]が","聞[き]こえます。"]],
          ["Từ phòng bên cạnh nghe thấy tiếng đàn piano.",["隣[となり]の 部屋[へや]から","ピアノの 音[おと]が","聞[き]こえます。"]],
          ["Buổi tối nhìn thấy rất nhiều sao.",["夜[よる]、","星[ほし]が たくさん","見[み]えます。"]],
          ["Xin lỗi, tôi nghe không rõ giọng nói.",["すみません、","声[こえ]が よく","聞[き]こえません。"]]
        ],
        translate: [
          ["Từ đây có thể nhìn thấy biển.","ここから 海[うみ]が 見[み]えます。","見[み]えます"],
          ["Nghe thấy tiếng mưa rơi.","雨[あめ]の 音[おと]が 聞[き]こえます。","聞[き]こえます"],
          ["Không có kính thì nhìn không thấy.","眼鏡[めがね]が ないと、見[み]えません。","見[み]えません"],
          ["Từ công viên nghe thấy giọng trẻ con.","公園[こうえん]から 子[こ]どもの 声[こえ]が 聞[き]こえます。","声[こえ]が 聞[き]こえます"],
          ["Trên trời nhìn thấy mặt trăng đẹp.","空[そら]に きれいな 月[つき]が 見[み]えます。","月[つき]が 見[み]えます"]
        ]
      },
      {
        id: "27-3",
        name: "Nが できます (Hoàn thành / Được xây xong / Có sẵn)",
        formula: "Địa điểm に Nが できました / できます。",
        conjugation: ["できます (nhóm II): Ngoài nghĩa 'có thể', còn mang nghĩa 'được xây xong, hình thành, hoàn thành, sẵn sàng'.","Chủ thể hoàn thành/mới xuất hiện đi với trợ từ 「が」.","Địa điểm nơi công trình mới xuất hiện đi với trợ từ 「に」."],
        meaning: "N đã hoàn thành / được xây xong / mới có / đã xong rồi.",
        usage: "Dùng cho công trình xây dựng mới (siêu thị, ga tàu, công viên), món ăn vừa nấu xong, bài tập/hồ sơ đã làm xong, hoặc mới có bạn mới/người yêu.",
        examples: [
          ["駅[えき]の 前[まえ]に 大[おお]きい スーパーが できました。","Trước nhà ga mới xây xong một siêu thị lớn.","l27_3_1","🏬 Siêu thị mới xây"],
          ["晩[ばん]ごはんが できましたよ。","Cơm tối xong rồi đấy!","l27_3_2","🍛 Cơm đã nấu xong"],
          ["いつ 時計[とけい]の 修理[しゅうり]が できますか。","Khi nào thì sửa xong đồng hồ ạ?","l27_3_3","⌚ Sửa xong đồ"],
          ["来年[らいねん]、この 町[まち]に 新[あたら]しい 公園[こうえん]が できます。","Năm sau thị trấn này sẽ có công viên mới.","l27_3_4","🌳 Công viên mới"],
          ["やっと レポートが できました。","Cuối cùng thì báo cáo cũng làm xong rồi.","l27_3_5","📄 Xong báo cáo"],
          ["日本[にほん]で 友達[ともだち]が たくさん できました。","Ở Nhật tôi đã kết thêm được rất nhiều bạn.","l27_3_6","🤝 Có nhiều bạn mới"],
          ["この 橋[はし]は 去年[きょねん] できました。","Cây cầu này được xây xong vào năm ngoái.","l27_3_7","🌉 Cầu xây xong"],
          ["写真[しゃしん]は 明日[あした] できます。","Ảnh thì ngày mai sẽ lấy được (rửa xong).","l27_3_8","🖼️ Ảnh làm xong"]
        ],
        mcq: [
          ["駅[えき]の 前[まえ]（　） 新[あたら]しい ビルが できました。",["に","で","を","へ"],0,"Địa điểm nơi công trình mới xuất hiện dùng 「に」."],
          ["お待[ま]たせしました。料理[りょうり]が （　）よ。",["できました","なりました","見[み]えました","聞[き]こえました"],0,"Món ăn nấu xong dùng 「料理が できました」."],
          ["日本[にほん]へ 来[き]て から、友達[ともだち]が たくさん （　）。",["できました","ありました","しました","なりました"],0,"Có thêm bạn mới dùng 「友達が できました」."],
          ["この レポートは 明日[あした]までに （　）か。",["できます","します","見[み]えます","なります"],0,"Hỏi báo cáo có hoàn thành kịp không dùng 「できますか」."],
          ["Câu 「うちの前[まえ]に コンビニが できました」 có nghĩa là gì?",["Trước nhà tôi mới xây một cửa hàng tiện lợi.","Trước nhà tôi có thể làm cửa hàng tiện lợi.","Cửa hàng tiện lợi trước nhà đã đóng cửa.","Tôi có thể đi cửa hàng tiện lợi."],0,"「Nが できました」 với công trình nghĩa là 'mới xây xong / mới mở'."]
        ],
        order: [
          ["Trước nhà ga mới xây một siêu thị lớn.",["駅[えき]の 前[まえ]に","大[おお]きい スーパーが","できました。"]],
          ["Cơm tối đã nấu xong rồi đấy.",["晩[ばん]ごはん","が","できましたよ。"]],
          ["Khi nào thì sửa xong đồng hồ ạ?",["いつ","時計[とけい]の 修理[しゅうり]が","できますか。"]],
          ["Ở Nhật tôi đã có rất nhiều bạn mới.",["日本[にほん]で","友達[ともだち]が たくさん","できました。"]],
          ["Cuối cùng thì báo cáo cũng xong rồi.",["やっと","レポートが","できました。"]]
        ],
        translate: [
          ["Bữa sáng xong rồi đấy!","朝[あさ]ごはんが できましたよ。","できましたよ"],
          ["Gần nhà tôi mới có một công viên mới.","うちの 近[ちか]くに 新[あたら]しい 公園[こうえん]が できました。","公園[こうえん]が できました"],
          ["Tôi đã có bạn người Nhật.","日本人[にほんじん]の 友達[ともだち]が できました。","友達[ともだち]が できました"],
          ["Khi nào thì báo cáo làm xong?","いつ レポートが できますか。","できますか"],
          ["Cây cầu mới đã hoàn thành.","新[あたら]しい 橋[はし]が できました。","橋[はし]が できました"]
        ]
      },
      {
        id: "27-4",
        name: "Nしか ～ません (Chỉ có N) & N₁は ～ますが、N₂は ～ません (Đối chiếu)",
        formula: "N + しか + Vません (luôn phủ định) | N₁は ～ますが、N₂は ～ません。",
        conjugation: ["「Nしか」 LUÔN đi với động từ thể phủ định 「～ません / ～ない」.","Thay thế trực tiếp 「が・を」 bằng 「しか」; còn với 「に・で・へ」 thì đặt sau (「にしか・でしか」).","Khác với 「だけ」 (trung tính): 「しか～ません」 mang sắc thái chê ít, không đủ như mong đợi."],
        meaning: "Chỉ có N thôi (ít quá) / N₁ thì có làm, nhưng N₂ thì không.",
        usage: "Dùng 「しか～ません」 khi muốn nhấn mạnh số lượng/mức độ ít ỏi. Dùng hai trợ từ 「は」 để so sánh tương phản rõ ràng hai đối tượng.",
        examples: [
          ["財布[さいふ]の 中[なか]に 100円[ひゃくえん]しか ありません。","Trong ví chỉ còn đúng 100 yên thôi.","l27_4_1","🪙 Chỉ còn 100 yên"],
          ["ひらがなしか 書[か]けません。","Tôi chỉ viết được mỗi Hiragana thôi.","l27_4_2","✏️ Chỉ viết được Hiragana"],
          ["今日[きょう]は パンしか 食[た]べませんでした。","Hôm nay tôi chỉ ăn mỗi bánh mì thôi.","l27_4_3","🍞 Chỉ ăn bánh mì"],
          ["時間[じかん]が 10分[じゅっぷん]しか ありません。","Chỉ còn có 10 phút nữa thôi.","l27_4_4","⏱️ Chỉ còn 10 phút"],
          ["日曜日[にちようび]しか 休[やす]みが ありません。","Tôi chỉ được nghỉ mỗi Chủ nhật thôi.","l27_4_5","📅 Chỉ nghỉ Chủ nhật"],
          ["ビールは 飲[の]みますが、ワインは 飲[の]みません。","Bia thì tôi uống, nhưng rượu vang thì không.","l27_4_6","🍺 Uống bia, không rượu"],
          ["京都[きょうと]へは 行[い]きましたが、大阪[おおさか]へは 行[い]きませんでした。","Kyoto thì tôi đã đi rồi, nhưng Osaka thì chưa đi.","l27_4_7","⛩️ Đi Kyoto, chưa Osaka"],
          ["肉[にく]は 食[た]べますが、魚[さかな]は 食[た]べません。","Thịt thì tôi ăn, nhưng cá thì tôi không ăn.","l27_4_8","🥩 Ăn thịt, không ăn cá"]
        ],
        mcq: [
          ["お金[かね]が 500円[ごひゃくえん]（　） ありません。",["しか","だけ","ばかり","も"],0,"Đi với thể phủ định 「ありません」 để nhấn mạnh ít ỏi dùng 「しか」."],
          ["私[わたし]は ひらがなしか （　）。",["読[よ]めません","読[よ]めます","読[よ]みます","読[よ]みました"],0,"「しか」 bắt buộc đi cùng dạng phủ định → 読めません."],
          ["ビールは 飲[の]みますが、日本酒[にほんしゅ]（　） 飲[の]みません。",["は","を","が","しか"],0,"Đối chiếu 2 đối tượng trong câu có 「が」 dùng 「は」 ở cả 2 vế."],
          ["Câu nào đúng ngữ pháp với nghĩa 'Chỉ có 3 người đến thôi'?",["3人[さんにん]しか 来[き]ませんでした。","3人[さんにん]しか 来[き]ました。","3人[さんにん]だけ 来[き]ませんでした。","3人[さんにん]は 来[き]ませんでした。"],0,"「しか」 + thể phủ định (来ませんでした)."],
          ["今日[きょう]は 水[みず]（　） 飲[の]みませんでした。",["しか","だけ","を","が"],0,"「水しか 飲みませんでした」 = chỉ uống mỗi nước thôi."]
        ],
        order: [
          ["Trong ví chỉ có 100 yên thôi.",["財布[さいふ]の 中[なか]に","100円[ひゃくえん]しか","ありません。"]],
          ["Tôi chỉ viết được mỗi Hiragana thôi.",["ひらがな","しか","書[か]けません。"]],
          ["Chỉ còn 10 phút thời gian thôi.",["時間[じかん]が","10分[じゅっぷん]しか","ありません。"]],
          ["Bia thì uống, nhưng rượu vang thì không.",["ビールは 飲[の]みますが、","ワインは","飲[の]みません。"]],
          ["Hôm nay tôi chỉ ăn mỗi bánh mì.",["今日[きょう]は","パンしか","食[た]べませんでした。"]]
        ],
        translate: [
          ["Tôi chỉ biết một chút tiếng Nhật thôi.","日本語[にほんご]が 少[すこ]ししか わかりません。","少[すこ]ししか"],
          ["Chỉ còn có 5 phút thôi.","あと 5分[ごふん]しか ありません。","5分[ごふん]しか"],
          ["Tôi chỉ ngủ có 4 tiếng thôi.","4時間[よじかん]しか 寝[ね]ませんでした。","4時間[よじかん]しか"],
          ["Cà phê thì tôi uống, nhưng trà xanh thì không.","コーヒーは 飲[の]みますが、お茶[ちゃ]は 飲[の]みません。","お茶[ちゃ]は"],
          ["Tôi chỉ có một chiếc xe đạp thôi.","自転車[じてんしゃ]が 1台[いちだい]しか ありません。","1台[いちだい]しか"]
        ]
      }
    ]
  },
  {
    id: 28,
    jp: "第[だい]28課[か]",
    title: "Hành động song song, Thói quen & Liệt kê nhiều lý do",
    patterns: [
      {
        id: "28-1",
        name: "V1ますながら V2 (Vừa làm V1 vừa làm V2)",
        formula: "V1(bỏ ます) + ながら、V2ます。",
        conjugation: ["Động từ V1 chia về thể ます, bỏ 「ます」 rồi cộng trực tiếp 「ながら」.","Ví dụ: 聞[き]きます → 聞[き]きながら; 食[た]べます → 食[た]べながら; します → しながら; 来[き]ます → 来[き]ながら.","Hành động chính luôn nằm ở V2 (vế sau), còn V1 là hành động phụ đi kèm trong cùng một thời điểm."],
        meaning: "Vừa làm V1 vừa làm V2 (hai hành động diễn ra đồng thời bởi cùng một chủ ngữ).",
        usage: "Dùng khi một người thực hiện cùng lúc hai hành động, hoặc hai công việc song song trong một giai đoạn dài (như vừa đi làm thêm vừa học đại học). Lưu ý: Không dùng khi chủ ngữ của hai vế khác nhau.",
        examples: [
          ["音楽[おんがく]を 聞[き]きながら、食事[しょくじ]します。","Tôi vừa nghe nhạc vừa ăn cơm.","l28_1_1","🎵 Vừa nghe vừa ăn"],
          ["テレビを 見[み]ながら、宿題[しゅくだい]を します。","Tôi vừa xem TV vừa làm bài tập.","l28_1_2","📺 Vừa xem TV vừa học"],
          ["コーヒーを 飲[の]みながら、友達[ともだち]と 話[はな]します。","Tôi vừa uống cà phê vừa nói chuyện với bạn.","l28_1_3","☕ Vừa uống vừa trò chuyện"],
          ["アルバイトを しながら、大学[だいがく]で 勉強[べんきょう]して います。","Tôi vừa làm thêm vừa học đại học.","l28_1_4","🎓 Song song dài hạn"],
          ["スマホを 見[み]ながら、歩[ある]かないで ください。","Xin đừng vừa nhìn điện thoại vừa đi bộ.","l28_1_5","📱 Cảnh báo an toàn"],
          ["メモを 取[と]りながら、先生[せんせい]の 話[はなし]を 聞[き]きます。","Tôi vừa ghi chép vừa nghe thầy giáo giảng.","l28_1_6","📝 Vừa ghi vừa nghe"],
          ["歌[うた]を 歌[うた]いながら、料理[りょうり]を 作[つく]ります。","Tôi vừa hát vừa nấu ăn.","l28_1_7","🍳 Vừa hát vừa nấu"],
          ["働[はたら]きながら、日本語[にほんご]を 勉強[べんきょう]して います。","Tôi vừa đi làm vừa học tiếng Nhật.","l28_1_8","💼 Vừa làm vừa học"]
        ],
        mcq: [
          ["音楽[おんがく]を （　）ながら、勉強[べんきょう]します。",["聞[き]き","聞[き]いて","聞[き]く","聞[き]いた"],0,"Trước 「ながら」 dùng động từ thể ます bỏ ます: 聞きます → 聞きながら."],
          ["テレビを （　）ながら、晩[ばん]ごはんを 食[た]べます。",["見[み]","見[み]る","見[み]て","見[み]た"],0,"見ます (nhóm II) bỏ ます → 見ながら."],
          ["Trong câu 「アルバイトを しながら、大学[だいがく]へ 通[かよ]って います」, hành động chính là gì?",["大学[だいがく]へ 通[かよ]う","アルバイトを する","Cả hai bằng nhau","Không rõ"],0,"Trong mẫu V1ながらV2, hành động chính luôn nằm ở vế sau (V2)."],
          ["コーヒーを （　）ながら、新聞[しんぶん]を 読[よ]みます。",["飲[の]み","飲[の]んで","飲[の]む","飲[の]んだ"],0,"飲みます → bỏ ます thành 飲みながら."],
          ["運転[うんてん]（　）ながら、電話[でんわ]を して は いけません。",["し","して","する","した"],0,"運転します (nhóm III) bỏ ます → 運転しながら."]
        ],
        order: [
          ["Tôi vừa nghe nhạc vừa ăn cơm.",["音楽[おんがく]を","聞[き]きながら、","食事[しょくじ]します。"]],
          ["Tôi vừa uống cà phê vừa nói chuyện với bạn.",["コーヒーを","飲[の]みながら、","友達[ともだち]と 話[はな]します。"]],
          ["Xin đừng vừa nhìn điện thoại vừa đi bộ.",["スマホを","見[み]ながら、","歩[ある]かないで ください。"]],
          ["Tôi vừa ghi chép vừa nghe thầy giảng.",["メモを","取[と]りながら、","先生[せんせい]の 話[はなし]を 聞[き]きます。"]],
          ["Tôi vừa đi làm vừa học tiếng Nhật.",["働[はたら]きながら、","日本語[にほんご]を","勉強[べんきょう]して います。"]]
        ],
        translate: [
          ["Tôi vừa xem TV vừa ăn cơm.","テレビを 見[み]ながら、ごはんを 食[た]べます。","見[み]ながら"],
          ["Tôi vừa hát vừa nấu ăn.","歌[うた]を 歌[うた]いながら、料理[りょうり]を 作[つく]ります。","歌[うた]いながら"],
          ["Tôi vừa làm thêm vừa học đại học.","アルバイトを しながら、大学[だいがく]で 勉強[べんきょう]して います。","しながら"],
          ["Xin đừng vừa ăn vừa nói chuyện.","食[た]べながら、話[はな]さないで ください。","食[た]べながら"],
          ["Tôi vừa uống trà vừa đọc sách.","お茶[ちゃ]を 飲[の]みながら、本[ほん]を 読[よ]みます。","飲[の]みながら"]
        ]
      },
      {
        id: "28-2",
        name: "Vています (Thói quen lặp đi lặp lại trong hiện tại)",
        formula: "Từ chỉ tần suất (毎日・毎朝・毎週...) + Vて います。",
        conjugation: ["Động từ chia sang thể て + 「います」 (thể phủ định: Vて いません).","Ví dụ: 書[か]きます → 書[か]いて います; ジョギングします → ジョギングして います; 食[た]べます → 食[た]べて います.","Quá khứ (thói quen trước đây từng duy trì): Vて いました."],
        meaning: "Thường hay làm V / Vẫn đang duy trì thói quen làm V.",
        usage: "Bên cạnh nghĩa hành động đang diễn ra ngay lúc nói (Bài 14), 「Vて います」 ở Bài 28 dùng để diễn tả thói quen, hành động lặp đi lặp lại đều đặn trong thời gian gần đây (thường đi với 毎日, 毎朝, 毎週, 毎年...).",
        examples: [
          ["毎朝[まいあさ]、公園[こうえん]を ジョギングして います。","Mỗi sáng tôi đều chạy bộ ở công viên.","l28_2_1","🏃 Thói quen buổi sáng"],
          ["毎日[まいにち]、日記[にっき]を 書[か]いて います。","Hằng ngày tôi đều viết nhật ký.","l28_2_2","📔 Viết nhật ký mỗi ngày"],
          ["毎週[まいしゅう] 日曜日[にちようび]、テニスを して います。","Chủ nhật hằng tuần tôi đều chơi quần vợt.","l28_2_3","🎾 Thể thao cuối tuần"],
          ["寝[ね]る 前[まえ]に、本[ほん]を 読[よ]んで います。","Trước khi ngủ tôi thường đọc sách.","l28_2_4","📖 Thói quen trước khi ngủ"],
          ["健康[けんこう]のために、野菜[やさい]を たくさん 食[た]べて います。","Vì sức khỏe nên tôi ăn rất nhiều rau.","l28_2_5","🥗 Thói quen ăn uống"],
          ["毎晩[まいばん]、日本語[にほんご]の ニュースを 見[み]て います。","Mỗi tối tôi đều xem tin tức tiếng Nhật.","l28_2_6","📺 Thói quen luyện nghe"],
          ["夏休[なつやす]みは 毎年[まいとし]、海[うみ]へ 行[い]って います。","Kỳ nghỉ hè năm nào tôi cũng đi biển.","l28_2_7","🏖️ Lặp lại hằng năm"],
          ["休[やす]みの 日[ひ]に、ケーキを 作[つく]って います。","Vào ngày nghỉ tôi thường làm bánh ngọt.","l28_2_8","🍰 Sở thích đều đặn"]
        ],
        mcq: [
          ["毎朝[まいあさ]、6時[ろくじ]に 起[お]きて、散歩[さんぽ]して （　）。",["います","あります","します","なります"],0,"Diễn tả thói quen lặp lại đều đặn dùng 「Vて います」."],
          ["毎日[まいにち]、日本語[にほんご]で 日記[にっき]を （　） います。",["書[か]いて","書[か]って","書[か]いで","書[か]き"],0,"書きます (nhóm I đuôi き) → thể て là 書いて."],
          ["Trong câu 「毎週[まいしゅう] 水泳[すいえい]を して います」, 「ています」 mang ý nghĩa nào?",["Thói quen lặp đi lặp lại","Đang bơi ngay lúc này","Trạng thái tự nhiên","Kinh nghiệm quá khứ"],0,"Đi kèm 「毎週」 (hằng tuần) nên 「ています」 chỉ thói quen đều đặn."],
          ["健康[けんこう]のために、毎朝[まいあさ] 牛乳[ぎゅうにゅう]を （　） います。",["飲[の]んで","飲[の]みて","飲[の]むて","飲[の]って"],0,"飲みます (nhóm I đuôi み) → thể て là 飲んで."],
          ["休[やす]みの 日[ひ]に、よく 図書館[としょかん]へ （　） います。",["行[い]って","行[い]いて","行[い]きて","行[い]んで"],0,"行きます là động từ bất quy tắc nhóm I → thể て là 行って."]
        ],
        order: [
          ["Mỗi sáng tôi đều chạy bộ ở công viên.",["毎朝[まいあさ]、","公園[こうえん]を","ジョギングして います。"]],
          ["Hằng ngày tôi đều viết nhật ký.",["毎日[まいにち]、","日記[にっき]を","書[か]いて います。"]],
          ["Chủ nhật hằng tuần tôi đều chơi tennis.",["毎週[まいしゅう] 日曜日[にちようび]、","テニスを","して います。"]],
          ["Mỗi tối tôi đều xem tin tức tiếng Nhật.",["毎晩[まいばん]、","日本語[にほんご]の ニュースを","見[み]て います。"]],
          ["Trước khi ngủ tôi thường đọc sách.",["寝[ね]る 前[まえ]に、","本[ほん]を","読[よ]んで います。"]]
        ],
        translate: [
          ["Mỗi ngày tôi đều học tiếng Nhật.","毎日[まいにち]、日本語[にほんご]を 勉強[べんきょう]して います。","勉強[べんきょう]して います"],
          ["Mỗi sáng tôi đều chạy bộ.","毎朝[まいあさ]、ジョギングして います。","ジョギングして います"],
          ["Mỗi tối tôi đều viết nhật ký.","毎晩[まいばん]、日記[にっき]を 書[か]いて います。","書[か]いて います"],
          ["Cuối tuần tôi thường xem phim.","週末[しゅうまつ]、映画[えいが]を 見[み]て います。","見[み]て います"],
          ["Vì sức khỏe nên tôi ăn nhiều rau.","健康[けんこう]のために、野菜[やさい]を たくさん 食[た]べて います。","食[た]べて います"]
        ]
      },
      {
        id: "28-3",
        name: "～し、～し、（それに）～ (Liệt kê nhiều đặc điểm, ưu/nhược điểm)",
        formula: "Thể thông thường + し、Thể thông thường + し、（それに）～。",
        conjugation: ["Động từ & Tính từ い: Chia thể thông thường + 「し」 (おいしいし、話[はな]せるし).","Tính từ な & Danh từ: Hiện tại khẳng định thêm 「だ」 + 「し」 (親切[しんせつ]だし、丈夫[じょうぶ]だし).","Thường đổi trợ từ 「が」「を」 thành 「も」 để nhấn mạnh nghĩa 'cũng... cũng...', và thêm 「それに」 (hơn nữa) trước ý cuối."],
        meaning: "Vừa..., vừa..., (hơn nữa lại)...",
        usage: "Dùng để liệt kê các tính chất, đặc điểm, ưu điểm hoặc nhược điểm cùng chiều (cùng tốt hoặc cùng xấu) của người, sự vật hay địa điểm. Ngụ ý ngoài các điểm nêu ra vẫn còn những điểm tương tự khác.",
        examples: [
          ["山田[やまだ]さんは 親切[しんせつ]だし、頭[あたま]も いいし、ハンサムです。","Anh Yamada vừa tốt bụng, vừa thông minh lại đẹp trai.","l28_3_1","🌟 Khen nhiều ưu điểm"],
          ["この レストランは 料理[りょうり]も おいしいし、値段[ねだん]も 安[やす]いです。","Nhà hàng này món ăn vừa ngon mà giá cũng rẻ.","l28_3_2","🍽️ Đổi が thành も"],
          ["この 部屋[へや]は 広[ひろ]いし、明[あか]るいし、それに 静[しず]かです。","Căn phòng này vừa rộng, vừa sáng, hơn nữa lại yên tĩnh.","l28_3_3","🏠 Kết hợp それに"],
          ["あの 先生[せんせい]は 優[やさ]しいし、教[おし]え方[かた]も 上手[じょうず]です。","Cô giáo kia vừa hiền lại dạy rất giỏi.","l28_3_4","👩‍🏫 Nhận xét giáo viên"],
          ["この 町[まち]は 緑[みどり]も 多[おお]いし、空気[くうき]も きれいです。","Thị trấn này vừa nhiều cây xanh, không khí cũng trong lành.","l28_3_5","🌳 Giới thiệu nơi ở"],
          ["兄[あに]は 英語[えいご]も 話[はな]せるし、料理[りょうり]も できます。","Anh trai tôi vừa nói được tiếng Anh, vừa biết nấu ăn.","l28_3_6","👨‍🍳 Liệt kê khả năng"],
          ["この かばんは 軽[かる]いし、丈夫[じょうぶ]だし、それに 色[いろ]も 素敵[すてき]です。","Chiếc cặp này vừa nhẹ, vừa bền, hơn nữa màu sắc cũng đẹp.","l28_3_7","🎒 Khen sản phẩm"],
          ["彼[かれ]は 歌[うた]も 上手[じょうず]だし、ギターも 弾[ひ]けます。","Anh ấy vừa hát hay lại vừa biết chơi ghi-ta.","l28_3_8","🎸 Tài lẻ đa dạng"]
        ],
        mcq: [
          ["この 店[みせ]は 料理[りょうり]も おいしい（　）、サービスも いいです。",["し","て","で","から"],0,"Mẫu liệt kê song song nhiều ưu điểm dùng 「～し、～です」."],
          ["ミラーさんは 親切[しんせつ]（　）、仕事[しごと]も 速[はや]いです。",["だし","し","なし","でし"],0,"Tính từ đuôi な trước 「し」 phải thêm 「だ」: 親切だし."],
          ["この アパートは 広[ひろ]いし、きれいだし、（　） 駅[えき]から 近[ちか]いです。",["それに","それで","しかし","でも"],0,"Thêm ý bổ sung cùng chiều dùng liên từ 「それに」 (hơn nữa)."],
          ["彼女[かのじょ]は 日本語[にほんご]（　） 話[はな]せるし、英語[えいご]（　） 話[はな]せます。",["も / も","を / が","が / に","は / で"],0,"Đổi 「が/を」 thành 「も」 để nhấn mạnh sự liệt kê song song."],
          ["この 靴[くつ]は 軽[かる]いし、デザインも （　）し、とても 人気[にんき]です。",["素敵[すてき]だ","素敵[すてき]な","素敵[すてき]","素敵[すてき]で"],0,"Trước 「し」, tính từ đuôi な dùng thể thông thường có 「だ」 → 素敵だし."]
        ],
        order: [
          ["Nhà hàng này món ăn vừa ngon mà giá cũng rẻ.",["この レストランは","料理[りょうり]も おいしいし、","値段[ねだん]も 安[やす]いです。"]],
          ["Căn phòng này vừa rộng, vừa sáng, hơn nữa lại yên tĩnh.",["この 部屋[へや]は","広[ひろ]いし、明[あか]るいし、","それに 静[しず]かです。"]],
          ["Anh ấy vừa hát hay lại vừa chơi được ghi-ta.",["彼[かれ]は","歌[うた]も 上手[じょうず]だし、","ギターも 弾[ひ]けます。"]],
          ["Thị trấn này vừa nhiều cây xanh, không khí cũng trong lành.",["この 町[まち]は","緑[みどり]も 多[おお]いし、","空気[くうき]も きれいです。"]],
          ["Anh trai tôi vừa nói được tiếng Anh vừa biết nấu ăn.",["兄[あに]は","英語[えいご]も 話[はな]せるし、","料理[りょうり]も できます。"]]
        ],
        translate: [
          ["Quán này vừa rẻ vừa ngon.","この 店[みせ]は 安[やす]いし、おいしいです。","安[やす]いし"],
          ["Anh Yamada vừa tốt bụng vừa thông minh.","山田[やまだ]さんは 親切[しんせつ]だし、頭[あたま]も いいです。","親切[しんせつ]だし"],
          ["Căn phòng này vừa rộng, vừa sáng, hơn nữa lại đẹp.","この 部屋[へや]は 広[ひろ]いし、明[あか]るいし、それに きれいです。","それに"],
          ["Cô giáo kia vừa hiền vừa dạy giỏi.","あの 先生[せんせい]は 優[やさ]しいし、教[おし]え方[かた]も 上手[じょうず]です。","優[やさ]しいし"],
          ["Chiếc cặp này vừa nhẹ vừa bền.","この かばんは 軽[かる]いし、丈夫[じょうぶ]です。","軽[かる]いし"]
        ]
      },
      {
        id: "28-4",
        name: "～し、～し、（それで / ～から） (Liệt kê nhiều nguyên nhân – kết quả)",
        formula: "Lý do 1 (thông thường) + し、Lý do 2 (thông thường) + し、（それで）Kết quả。",
        conjugation: ["Mỗi vế nguyên nhân đều chia về thể thông thường + 「し」 (Aな/N thêm だし).","Có thể thêm 「それで」 (vì thế nên) trước mệnh đề kết quả để nhấn mạnh mối quan hệ nhân quả.","Cũng có thể kết thúc chuỗi lý do bằng 「～から」 khi trả lời câu hỏi 「どうして～んですか」."],
        meaning: "Vì vừa..., lại vừa..., (vì thế nên)...",
        usage: "Dùng khi muốn đưa ra từ hai lý do trở lên để giải thích cho một quyết định, hành động hoặc tình huống. Rất tự nhiên khi từ chối lời mời hoặc giải thích lý do lựa chọn.",
        examples: [
          ["駅[えき]から 近[ちか]いし、家賃[やちん]も 安[やす]いし、それで この アパートに 決[き]めました。","Vì vừa gần ga vừa tiền nhà rẻ nên tôi đã chọn căn hộ này.","l28_4_1","🔑 Lý do chọn nhà"],
          ["雨[あめ]も 降[ふ]って いるし、風[かぜ]も 強[つよ]いし、今日[きょう]は 出[で]かけません。","Vì trời vừa mưa vừa gió to nên hôm nay tôi không ra ngoài.","l28_4_2","🌧️ Lý do ở nhà"],
          ["時間[じかん]も ないし、お金[かね]も ないし、旅行[りょこう]に 行[い]けません。","Vì vừa không có thời gian vừa không có tiền nên tôi không đi du lịch được.","l28_4_3","💸 Hai lý do phủ định"],
          ["熱[ねつ]も あるし、のども 痛[いた]いし、今日[きょう]は 会社[かいしゃ]を 休[やす]みます。","Vì vừa bị sốt vừa đau họng nên hôm nay tôi nghỉ làm.","l28_4_4","🤒 Lý do xin nghỉ"],
          ["景色[けしき]も きれいだし、温泉[おんせん]も あるし、それで この ホテルが 人気[にんき]です。","Vì vừa có cảnh đẹp vừa có suối nước nóng nên khách sạn này rất nổi tiếng.","l28_4_5","♨️ Nguyên nhân nổi tiếng"],
          ["テストも 終[お]わったし、天気[てんき]も いいし、みんなと 遊[あそ]びに 行[い]きます。","Vì kỳ thi cũng xong rồi mà thời tiết lại đẹp nên tôi đi chơi với mọi người.","l28_4_6","🎉 Lý do đi chơi"],
          ["仕事[しごと]も 忙[いそが]しいし、うちも 遠[とお]いから、毎日[まいにち] 大変[たいへん]です。","Vì công việc vừa bận mà nhà lại xa nên ngày nào cũng vất vả.","l28_4_7","🚃 Kết hợp ～し～から"],
          ["味[あじ]も いいし、サービスも 親切[しんせつ]だし、よく この 店[みせ]へ 来[き]ます。","Vì hương vị ngon mà phục vụ cũng chu đáo nên tôi hay đến quán này.","l28_4_8","🍜 Lý do hay ghé quán"]
        ],
        mcq: [
          ["駅[えき]から 近[ちか]いし、家賃[やちん]も 安[やす]いし、（　） この 部屋[へや]に しました。",["それで","それに","しかし","ところが"],0,"「それで」 (vì thế nên) nối các nguyên nhân liệt kê bằng 「し」 với kết quả."],
          ["雨[あめ]も 降[ふ]って いるし、風[かぜ]も （　）し、試合[しあい]は 中止[ちゅうし]です。",["強[つよ]い","強[つよ]いだ","強[つよ]く","強[つよ]くて"],0,"Tính từ đuôi い giữ nguyên + し → 強いし."],
          ["どうして 旅行[りょこう]に 行[い]かないんですか。— 時間[じかん]も ないし、お金[かね]も （　）からです。",["ない","ありません","なかった","なくて"],0,"Trước 「からです」 dùng thể thông thường (ないからです)."],
          ["熱[ねつ]も （　）し、頭[あたま]も 痛[いた]いし、早[はや]く 帰[かえ]ります。",["ある","あります","あって","あった"],0,"Trước 「し」 dùng thể thông thường: あります → あるし."],
          ["便利[べんり]（　）、安[やす]いし、それで いつも ここで 買[か]います。",["だし","し","なし","でし"],0,"便利 (tính từ đuôi な) → thể thông thường 便利だ + し."]
        ],
        order: [
          ["Vì vừa gần ga vừa tiền nhà rẻ nên tôi chọn căn hộ này.",["駅[えき]から 近[ちか]いし、","家賃[やちん]も 安[やす]いし、","それで この アパートに 決[き]めました。"]],
          ["Vì vừa mưa vừa gió to nên hôm nay tôi không ra ngoài.",["雨[あめ]も 降[ふ]って いるし、","風[かぜ]も 強[つよ]いし、","今日[きょう]は 出[で]かけません。"]],
          ["Vì vừa không có thời gian vừa không có tiền nên không đi du lịch được.",["時間[じかん]も ないし、","お金[かね]も ないし、","旅行[りょこう]に 行[い]けません。"]],
          ["Vì vừa sốt vừa đau họng nên hôm nay tôi nghỉ làm.",["熱[ねつ]も あるし、","のども 痛[いた]いし、","今日[きょう]は 会社[かいしゃ]を 休[やす]みます。"]],
          ["Vì kỳ thi xong rồi mà trời lại đẹp nên đi chơi.",["テストも 終[お]わったし、","天気[てんき]も いいし、","遊[あそ]びに 行[い]きます。"]]
        ],
        translate: [
          ["Vì vừa mưa vừa lạnh nên tôi không đi ra ngoài.","雨[あめ]も 降[ふ]って いるし、寒[さむ]いし、出[で]かけません。","降[ふ]って いるし"],
          ["Vì vừa không có thời gian vừa không có tiền.","時間[じかん]も ないし、お金[かね]も ないし。","ないし"],
          ["Vì vừa gần ga vừa rẻ nên tôi đã chọn căn hộ này.","駅[えき]から 近[ちか]いし、安[やす]いし、それで この アパートに 決[き]めました。","それで"],
          ["Vì vừa sốt vừa đau đầu nên hôm nay tôi nghỉ.","熱[ねつ]も あるし、頭[あたま]も 痛[いた]いし、今日[きょう]は 休[やす]みます。","あるし"],
          ["Vì công việc bận mà nhà lại xa nên rất vất vả.","仕事[しごと]も 忙[いそが]しいし、うちも 遠[とお]いから、大変[たいへん]です。","遠[とお]いから"]
        ]
      }
    ]
  },
  {
    id: 29,
    jp: "第[だい]29課[か]",
    title: "Tự động từ – Tha động từ, Trạng thái & Hoàn thành / Lỡ làm",
    patterns: [
      {
        id: "29-1",
        name: "Tự động từ (自動詞) & Tha động từ (他動詞)",
        formula: "Tự động từ: Nが V(自)ます  |  Tha động từ: (Người は) Nを V(他)ます",
        conjugation: ["Các cặp cơ bản Bài 29: 開[あ]く / 開[あ]ける (mở), 閉[し]まる / 閉[し]める (đóng), つく / つける (bật), 消[き]える / 消[け]す (tắt).","Cặp hư hỏng & rơi: 壊[こわ]れる / 壊[こわ]す (hỏng/làm hỏng), 割[わ]れる / 割[わ]る (vỡ/làm vỡ), 破[やぶ]れる / 破[やぶ]る (rách/xé), 汚[よご]れる / 汚[よご]す (bẩn/làm bẩn).","Cặp khác: 落[お]ちる / 落[お]とす (rơi/đánh rơi), 外[はず]れる / 外[はず]す (tuột/tháo), かぎが かかる / かける (khóa)."],
        meaning: "Tự động từ diễn tả hiện tượng tự nhiên/không nhấn mạnh người làm (đi với が); Tha động từ diễn tả hành động có chủ đích của người tác động lên vật (đi với を).",
        usage: "Khi nói về sự vật tự thay đổi hoặc chỉ tập trung vào kết quả xảy ra với sự vật, dùng 「Nが + Tự động từ」. Khi muốn nói ai đó chủ động thực hiện hành động lên sự vật, dùng 「Nを + Tha động từ」.",
        examples: [
          ["ドアが 開[あ]きました。","Cánh cửa đã tự mở ra.","l29_1_1","🚪 Tự động từ (が)"],
          ["私[わたし]は ドアを 開[あ]けました。","Tôi đã mở cánh cửa.","l29_1_2","🖐️ Tha động từ (を)"],
          ["電気[でんき]が つきました。","Đèn đã bật sáng.","l29_1_3","💡 Tự động từ つく"],
          ["私[わたし]は 電気[でんき]を つけました。","Tôi đã bật đèn lên.","l29_1_4","🔘 Tha động từ つける"],
          ["コップが 割[わ]れました。","Chiếc cốc đã bị vỡ.","l29_1_5","🥛 Tự động từ 割れる"],
          ["窓[まど]が 閉[し]まりました。","Cửa sổ đã đóng lại.","l29_1_6","🪟 Tự động từ 閉まる"],
          ["ボタンが 外[はず]れました。","Cúc áo đã bị tuột ra.","l29_1_7","👔 Tự động từ 外れる"],
          ["ポケットから 財布[さいふ]が 落[お]ちました。","Chiếc ví đã rơi từ túi quần ra.","l29_1_8","👛 Tự động từ 落ちる"]
        ],
        mcq: [
          ["風[かぜ]で 窓[まど]が （　）。",["閉[し]まりました","閉[し]めました","閉[し]みました","閉[し]まりましたか"],0,"Có trợ từ 「が」 (cửa sổ tự đóng do gió) → dùng tự động từ 閉まりました."],
          ["暗[くら]いですから、電気[でんき]を （　）。",["つけます","つきます","消[き]えます","開[あ]きます"],0,"Có trợ từ 「を」 (hành động chủ động bật đèn) → dùng tha động từ つけます."],
          ["シャツの ボタンが （　）。",["外[はず]れました","外[はず]しました","割[わ]りました","破[やぶ]りました"],0,"Đi với 「が」 diễn tả cúc áo tự tuột ra → tự động từ 外れました."],
          ["テーブルから コップが （　）、割[わ]れました。",["落[お]ちて","落[お]として","落[お]ちって","落[お]ちいで"],0,"Đi với 「が」 (chiếc cốc tự rơi) → tự động từ 落ちます → 落ちて."],
          ["部屋[へや]を 出[で]る とき、エアコンを （　）。",["消[け]します","消[き]えます","閉[し]まります","つきます"],0,"Đi với 「を」 (chủ động tắt điều hòa) → tha động từ 消します."]
        ],
        order: [
          ["Cánh cửa đã tự mở ra.",["ドアが","開[あ]き","ました。"]],
          ["Tôi đã bật đèn lên.",["私[わたし]は","電気[でんき]を","つけました。"]],
          ["Chiếc cốc đã bị vỡ.",["コップが","割[わ]れ","ました。"]],
          ["Cúc áo đã bị tuột ra.",["ボタンが","外[はず]れ","ました。"]],
          ["Chiếc ví đã rơi từ túi ra.",["ポケットから","財布[さいふ]が","落[お]ちました。"]]
        ],
        translate: [
          ["Đèn đã bật sáng.","電気[でんき]が つきました。","つきました"],
          ["Tôi đã đóng cửa sổ.","私[わたし]は 窓[まど]を 閉[し]めました。","閉[し]めました"],
          ["Chiếc cốc đã vỡ rồi.","コップが 割[わ]れました。","割[わ]れました"],
          ["Cửa đã tự mở ra.","ドアが 開[あ]きました。","開[あ]きました"],
          ["Tôi đã tắt đèn.","電気[でんき]を 消[け]しました。","消[け]しました"]
        ]
      },
      {
        id: "29-2",
        name: "Nが / Nは V(自)ています (Trạng thái hiện tại của sự vật)",
        formula: "Nが V(自)て います。  |  Nは V(自)て います。",
        conjugation: ["Dùng Tự động từ chia thể て + 「います」 (開[あ]いて います, ついて います, 壊[こわ]れて います, 汚[よご]れて います, 破[やぶ]れて います, 割[わ]れて います, かかって います).","Trợ từ 「が」: Mô tả khách quan hiện tượng, trạng thái người nói vừa nhìn thấy trước mắt.","Trợ từ 「は」: Đưa sự vật N lên làm chủ đề (cái N này / cái N đó) để giải thích trạng thái của nó."],
        meaning: "N đang ở trạng thái... (đang mở, đang sáng, đang bị hỏng, bị bẩn, bị vỡ...).",
        usage: "Dùng để miêu tả trạng thái kết quả còn đang tồn tại ngay trước mắt sau khi một biến đổi đã xảy ra. Tuyệt đối dùng Tự động từ (không dùng Tha động từ với mẫu này).",
        examples: [
          ["窓[まど]が 開[あ]いて います。","Cửa sổ đang mở.","l29_2_1","🪟 Trạng thái đang mở"],
          ["部屋[へや]の 電気[でんき]が ついて います。","Đèn trong phòng đang bật.","l29_2_2","💡 Đèn đang sáng"],
          ["いすが 壊[こわ]れて います。","Chiếc ghế đang bị hỏng.","l29_2_3","🪑 Ghế bị hỏng"],
          ["シャツが 汚[よご]れて います。","Chiếc áo sơ mi đang bị bẩn.","l29_2_4","👔 Áo bị bẩn"],
          ["袋[ふくろ]が 破[やぶ]れて います。","Chiếc túi đang bị rách.","l29_2_5","🛍️ Túi bị rách"],
          ["道[みち]が 込[こ]んで います。","Đường phố đang bị tắc nghẽn.","l29_2_6","🚗 Đường đang đông"],
          ["この 皿[さら]は 割[わ]れて います。","Cái đĩa này bị vỡ rồi.","l29_2_7","🍽️ Nhấn mạnh với は"],
          ["玄関[げんかん]の かぎが かかって います。","Cửa ra vào đang khóa.","l29_2_8","🔒 Cửa đang khóa"]
        ],
        mcq: [
          ["あっ、窓[まど]が （　） いますよ。",["開[あ]いて","開[あ]けて","開[あ]く","開[あ]け"],0,"Diễn tả trạng thái cửa sổ đang mở: Tự động từ 開きます → 開いて います."],
          ["この コピー機[き]は （　） いますから、使[つか]えません。",["壊[こわ]れて","壊[こわ]して","壊[こわ]れる","壊[こわ]す"],0,"Trạng thái bị hỏng dùng Tự động từ 壊れます → 壊れて います."],
          ["袋[ふくろ]が （　） いますから、新[あたら]しいのを ください。",["破[やぶ]れて","破[やぶ]って","割[わ]れて","折[お]れて"],0,"Túi giấy/túi nilon bị rách dùng Tự động từ 破れます → 破れて います."],
          ["夕方[ゆうがた]は いつも 道[みち]が （　） います。",["込[こ]んで","込[こ]みて","込[こ]って","込[こ]いで"],0,"込みます (tắc đường, đông đúc) → thể て là 込んで います."],
          ["だれも いませんね。かぎが （　） います。",["かかって","かけて","閉[し]めて","開[あ]けて"],0,"Trạng thái cửa đang khóa dùng Tự động từ かかります → かかって います."]
        ],
        order: [
          ["Cửa sổ đang mở.",["窓[まど]が","開[あ]いて","います。"]],
          ["Đèn trong phòng đang bật.",["部屋[へや]の 電気[でんき]が","ついて","います。"]],
          ["Chiếc ghế đang bị hỏng.",["いすが","壊[こわ]れて","います。"]],
          ["Cái đĩa này bị vỡ rồi.",["この 皿[さら]は","割[わ]れて","います。"]],
          ["Đường phố đang bị tắc nghẽn.",["道[みち]が","込[こ]んで","います。"]]
        ],
        translate: [
          ["Cửa đang đóng.","ドアが 閉[し]まって います。","閉[し]まって います"],
          ["Áo sơ mi đang bị bẩn.","シャツが 汚[よご]れて います。","汚[よご]れて います"],
          ["Chiếc túi đang bị rách.","袋[ふくろ]が 破[やぶ]れて います。","破[やぶ]れて います"],
          ["Cửa ra vào đang khóa.","玄関[げんかん]の かぎが かかって います。","かかって います"],
          ["Đèn phòng đang bật sáng.","部屋[へや]の 電気[でんき]が ついて います。","ついて います"]
        ]
      },
      {
        id: "29-3",
        name: "Vて しまいます / Vて しまいました (Hoàn thành dứt điểm toàn bộ)",
        formula: "Vて しまいます (sẽ làm xong)  |  Vて しまいました (đã làm xong hết)",
        conjugation: ["Động từ chia sang thể て + 「しまいます」 (hoàn thành trong tương lai) hoặc 「しまいました」 (đã hoàn thành xong).","Ví dụ: 読[よ]みます → 読[よ]んで しまいました; 書[か]きます → 書[か]いて しまいます; 食[た]べます → 食[た]べて しまいました.","Thường đi kèm các phó từ nhấn mạnh sự hoàn tất như 「もう」 (đã rồi), 「全部[ぜんぶ]」 (tất cả), 「～までに」 (trước mốc thời gian)."],
        meaning: "Làm xong hết / Hoàn thành dứt điểm toàn bộ hành động V.",
        usage: "Dùng để nhấn mạnh một công việc đã được hoàn tất 100% không còn sót lại gì, hoặc thể hiện quyết tâm làm cho xong hẳn trước một mốc thời gian nào đó.",
        examples: [
          ["この 本[ほん]を もう 全部[ぜんぶ] 読[よ]んで しまいました。","Tôi đã đọc hết sạch cuốn sách này rồi.","l29_3_1","📚 Đọc xong hết"],
          ["宿題[しゅくだい]を もう やって しまいました。","Tôi đã làm xong hết bài tập rồi.","l29_3_2","✅ Xong sạch bài tập"],
          ["ケーキを 全部[ぜんぶ] 食[た]べて しまいました。","Tôi đã ăn hết sạch bánh kem rồi.","l29_3_3","🍰 Ăn hết sạch"],
          ["昼[ひる]までに レポートを 書[か]いて しまいます。","Tôi sẽ viết xong báo cáo trước buổi trưa.","l29_3_4","💻 Quyết tâm làm xong"],
          ["部屋[へや]の 掃除[そうじ]を もう 終[お]わって しまいました。","Tôi đã dọn dẹp xong hết căn phòng rồi.","l29_3_5","✨ Dọn xong hoàn toàn"],
          ["漢字[かんじ]の プリントを 全部[ぜんぶ] 覚[おぼ]えて しまいました。","Tôi đã thuộc hết toàn bộ tờ bài chữ Hán rồi.","l29_3_6","🧠 Thuộc hết toàn bộ"],
          ["今日中[きょうじゅう]に この 仕事[しごと]を して しまいます。","Tôi sẽ làm dứt điểm công việc này trong hôm nay.","l29_3_7","📋 Xong trong hôm nay"],
          ["お土産[みやげ]の お菓子[かし]を みんなで 食[た]べて しまいました。","Mọi người đã ăn hết sạch bánh kẹo quà tặng rồi.","l29_3_8","🍪 Ăn hết cùng nhau"]
        ],
        mcq: [
          ["この 本[ほん]は もう 全部[ぜんぶ] （　） しまいました。",["読[よ]んで","読[よ]みて","読[よ]む","読[よ]んだ"],0,"Mẫu hoàn thành: Vて しまいました. 読みます → 読んで しまいました."],
          ["昼[ひる]までに レポートを 書[か]いて （　）。",["しまいます","しまいました","います","あります"],0,"Hành động sẽ hoàn thành trước buổi trưa (tương lai) dùng 「Vて しまいます」."],
          ["宿題[しゅくだい]は もう やって （　）から、遊[あそ]びに 行[い]きます。",["しまいました","しまいます","いました","ありました"],0,"Đã làm xong hết bài tập rồi → quá khứ 「やって しまいました」."],
          ["冷蔵庫[れいぞうこ]の ケーキを 全部[ぜんぶ] （　） しまいました。",["食[た]べて","食[た]べって","食[た]べる","食[た]べた"],0,"食べます (nhóm II) → 食べて しまいました."],
          ["Trong câu 「今日中[きょうじゅう]に 仕事[しごと]を して しまいます」, 「てしまいます」 biểu thị điều gì?",["Hoàn thành dứt điểm trước hạn","Sự hối tiếc, lỡ làm","Thói quen hằng ngày","Sự xin phép"],0,"Đi với 「今日中に」 ở thì hiện tại/tương lai biểu thị ý chí làm cho xong dứt điểm."]
        ],
        order: [
          ["Tôi đã đọc hết sạch cuốn sách này rồi.",["この 本[ほん]を","もう 全部[ぜんぶ]","読[よ]んで しまいました。"]],
          ["Tôi đã làm xong hết bài tập rồi.",["宿題[しゅくだい]を","もう","やって しまいました。"]],
          ["Tôi sẽ viết xong báo cáo trước buổi trưa.",["昼[ひる]までに","レポートを","書[か]いて しまいます。"]],
          ["Tôi đã ăn hết sạch bánh kem rồi.",["ケーキを","全部[ぜんぶ]","食[た]べて しまいました。"]],
          ["Tôi sẽ làm xong việc này trong hôm nay.",["今日中[きょうじゅう]に","この 仕事[しごと]を","して しまいます。"]]
        ],
        translate: [
          ["Tôi đã đọc hết cuốn sách này rồi.","この 本[ほん]を 全部[ぜんぶ] 読[よ]んで しまいました。","読[よ]んで しまいました"],
          ["Tôi đã làm xong bài tập rồi.","もう 宿題[しゅくだい]を やって しまいました。","やって しまいました"],
          ["Tôi sẽ viết xong báo cáo trước 5 giờ.","5時[ごじ]までに レポートを 書[か]いて しまいます。","書[か]いて しまいます"],
          ["Tôi đã ăn hết bánh rồi.","ケーキを 全部[ぜんぶ] 食[た]べて しまいました。","食[た]べて しまいました"],
          ["Tôi đã nhớ hết chữ Hán rồi.","漢字[かんじ]を 全部[ぜんぶ] 覚[おぼ]えて しまいました。","覚[おぼ]えて しまいました"]
        ]
      },
      {
        id: "29-4",
        name: "Vて しまいました (Lỡ làm gì đó — Bối rối, hối tiếc)",
        formula: "Vて しまいました。",
        conjugation: ["Động từ chia sang thể て + 「しまいました」.","Thường dùng với các động từ mang sắc thái sự cố/ngoài ý muốn: 忘[わす]れる (quên), なくす (làm mất), 間違[まちが]える (nhầm), 割[わ]る (làm vỡ), 壊[こわ]れる/故障[こしょう]する (hỏng), 遅[おく]れる (trễ), 落[お]とす (làm rơi), こぼす (làm đổ).","Văn nói thân mật thường rút gọn thành 「～ちゃった / ～じゃった」 (N4 nắm chuẩn 「～て しまいました」)."],
        meaning: "Lỡ làm V mất rồi / Bị V mất rồi (thể hiện sự bối rối, tiếc nuối, ăn năn về việc ngoài ý muốn).",
        usage: "Dùng khi một sự việc đáng tiếc hoặc sai sót không mong muốn đã xảy ra. Rất phổ biến trong giao tiếp hằng ngày khi xin lỗi, báo sự cố hoặc than thở.",
        examples: [
          ["電車[でんしゃ]に 傘[かさ]を 忘[わす]れて しまいました。","Tôi lỡ để quên ô trên tàu điện mất rồi.","l29_4_1","☂️ Lỡ để quên đồ"],
          ["パスポートを なくして しまいました。","Tôi lỡ làm mất hộ chiếu mất rồi.","l29_4_2","🛂 Mất giấy tờ quan trọng"],
          ["道[みち]を 間違[まちが]えて しまいました。","Tôi lỡ đi nhầm đường mất rồi.","l29_4_3","🗺️ Lỡ đi nhầm đường"],
          ["大切[たいせつ]な カップを 割[わ]って しまいました。","Tôi lỡ làm vỡ chiếc cốc quý mất rồi.","l29_4_4","☕ Lỡ làm vỡ cốc"],
          ["パソコンが 故障[こしょう]して しまいました。","Máy tính bị hỏng mất rồi.","l29_4_5","💻 Sự cố hỏng máy"],
          ["寝坊[ねぼう]して、電車[でんしゃ]に 遅[おく]れて しまいました。","Tôi ngủ quên nên bị trễ tàu mất rồi.","l29_4_6","⏰ Ngủ quên trễ tàu"],
          ["携帯電話[けいたいでんわ]を 落[お]として しまいました。","Tôi lỡ làm rơi điện thoại mất rồi.","l29_4_7","📱 Lỡ đánh rơi"],
          ["シャツに コーヒーを こぼして しまいました。","Tôi lỡ làm đổ cà phê lên áo sơ mi mất rồi.","l29_4_8","👔 Lỡ làm đổ nước"]
        ],
        mcq: [
          ["電車[でんしゃ]の 中[なか]に かばんを （　） しまいました。",["忘[わす]れて","忘[わす]れって","忘[わす]れる","忘[わす]れた"],0,"忘れます (nhóm II) → 忘れて しまいました (lỡ để quên mất rồi)."],
          ["すみません、大切[たいせつ]な 皿[さら]を （　） しまいました。",["割[わ]って","割[わ]れて","割[わ]りて","割[わ]る"],0,"Chủ thể lỡ làm vỡ (có 「を」) dùng tha động từ 割ります → 割って しまいました."],
          ["財布[さいふ]を （　） しまいました。どう しましょう。",["なくして","なくなって","なくす","なくした"],0,"Làm mất ví (có 「を」) dùng なくします → なくして しまいました."],
          ["バスに （　） しまいましたから、会議[かいぎ]に 遅[おく]れました。",["乗[の]り遅[おく]れて","乗[の]って","降[お]りて","待[ま]って"],0,"乗り遅れます (lỡ chuyến) → 乗り遅れて しまいました."],
          ["道[みち]を （　） しまいました。",["間違[まちが]えて","間違[まちが]って","間違[まちが]える","間違[まちが]えた"],0,"Đi với trợ từ 「を」 dùng 間違えます (nhóm II) → 間違えて しまいました."]
        ],
        order: [
          ["Tôi lỡ để quên ô trên tàu điện mất rồi.",["電車[でんしゃ]に","傘[かさ]を","忘[わす]れて しまいました。"]],
          ["Tôi lỡ làm mất hộ chiếu mất rồi.",["パスポートを","なくして","しまいました。"]],
          ["Tôi lỡ làm vỡ chiếc cốc quý mất rồi.",["大切[たいせつ]な カップを","割[わ]って","しまいました。"]],
          ["Tôi ngủ quên nên bị trễ tàu mất rồi.",["寝坊[ねぼう]して、","電車[でんしゃ]に","遅[おく]れて しまいました。"]],
          ["Tôi lỡ đi nhầm đường mất rồi.",["道[みち]を","間違[まちが]えて","しまいました。"]]
        ],
        translate: [
          ["Tôi lỡ để quên ô trên tàu mất rồi.","電車[でんしゃ]に 傘[かさ]を 忘[わす]れて しまいました。","忘[わす]れて しまいました"],
          ["Tôi lỡ làm mất ví mất rồi.","財布[さいふ]を なくして しまいました。","なくして しまいました"],
          ["Tôi lỡ đi nhầm đường mất rồi.","道[みち]を 間違[まちが]えて しまいました。","間違[まちが]えて しまいました"],
          ["Máy tính bị hỏng mất rồi.","パソコンが 故障[こしょう]して しまいました。","故障[こしょう]して しまいました"],
          ["Tôi lỡ làm rơi điện thoại mất rồi.","携帯電話[けいたいでんわ]を 落[お]として しまいました。","落[お]として しまいました"]
        ]
      }
    ]
  },
  {
    id: 30,
    jp: "第[だい]30課[か]",
    title: "Trạng thái chuẩn bị sẵn (Vてあります・Vておきます)",
    patterns: [
      {
        id: "30-1",
        name: "Địa điểm に N が Vて あります (Có sẵn N trong trạng thái V)",
        formula: "Địa điểm に + N が + V(tha động từ)て あります。",
        conjugation: ["Dùng với tha động từ (động từ tác động lên tân ngữ) chia sang thể て + 「あります」.","Trợ từ 「を」 của tha động từ chuyển thành 「が」: 絵[え]を 掛[か]けます → 壁[かべ]に 絵[え]が 掛[か]けて あります.","Phân biệt với 「V(tự động từ)て います」 (miêu tả trạng thái tự nhiên không nhấn mạnh tác nhân con người)."],
        meaning: "Ở [địa điểm] có [N] đang ở trong trạng thái đã được ai đó làm sẵn vì một mục đích.",
        usage: "Dùng để miêu tả kết quả của hành động có chủ đích của ai đó vẫn đang tồn tại trước mắt (treo lịch, cắm hoa, viết bảng, ướp lạnh bia...).",
        examples: [
          ["壁[かべ]に カレンダーが 掛[か]けて あります。","Trên tường có treo sẵn một tờ lịch.","l30_1_1","📅 Treo sẵn lịch"],
          ["机[つくえ]の 上[うえ]に 花[はな]が 飾[かざ]って あります。","Trên bàn có cắm sẵn hoa.","l30_1_2","💐 Cắm sẵn hoa"],
          ["黒板[こくばん]に 予定[よてい]が 書[か]いて あります。","Trên bảng đen có viết sẵn lịch trình.","l30_1_3","📝 Viết sẵn lên bảng"],
          ["冷蔵庫[れいぞうこ]に ビールが 冷[ひ]やして あります。","Trong tủ lạnh có ướp lạnh sẵn bia.","l30_1_4","🍺 Ướp lạnh sẵn"],
          ["玄関[げんかん]に 靴[くつ]が 並[なら]べて あります。","Ở lối vào có xếp sẵn giày dép ngay ngắn.","l30_1_5","👟 Xếp sẵn giày"],
          ["テーブルの 上[うえ]に 料理[りょうり]が 置[お]いて あります。","Trên bàn có bày sẵn đồ ăn.","l30_1_6","🍽️ Bày sẵn món ăn"],
          ["窓[まど]が 開[あ]けて あります。","Cửa sổ được mở sẵn rồi.","l30_1_7","🪟 Mở sẵn cửa sổ"],
          ["部屋[へや]の 電気[でんき]が つけて あります。","Đèn trong phòng được bật sẵn rồi.","l30_1_8","💡 Bật sẵn đèn"]
        ],
        mcq: [
          ["壁[かべ]に きれいな 絵[え]（　） 掛[か]けて あります。",["が","を","に","で"],0,"Trong mẫu 「Vて あります」, tân ngữ đi với trợ từ 「が」."],
          ["机[つくえ]の 上[うえ]に メモが （　） あります。",["置[お]いて","置[お]く","置[お]きます","置[お]いた"],0,"Tha động từ chia sang thể て + あります → 置いてあります."],
          ["冷蔵庫[れいぞうこ]に ジュースが 冷[ひ]やして （　）。",["あります","います","します","なります"],0,"冷やす (làm lạnh) là tha động từ → 冷やしてあります."],
          ["黒板[こくばん]（　） 漢字[かんじ]が 書[か]いて あります。",["に","で","を","へ"],0,"Địa điểm tồn tại của trạng thái dùng trợ từ 「に」."],
          ["部屋[へや]に 花[はな]が （　） あります。",["飾[かざ]って","飾[かざ]て","飾[かざ]んで","飾[かざ]いて"],0,"飾ります (nhóm I, り) → 飾って + あります."]
        ],
        order: [
          ["Trên tường có treo sẵn lịch.",["壁[かべ]に","カレンダーが","掛[か]けて あります。"]],
          ["Trên bàn có cắm sẵn hoa.",["机[つくえ]の 上[うえ]に","花[はな]が","飾[かざ]って あります。"]],
          ["Trên bảng đen có viết sẵn lịch trình.",["黒板[こくばん]に","予定[よてい]が","書[か]いて あります。"]],
          ["Trong tủ lạnh có ướp lạnh sẵn bia.",["冷蔵庫[れいぞうこ]に","ビールが","冷[ひ]やして あります。"]],
          ["Đèn trong phòng được bật sẵn rồi.",["部屋[へや]の 電気[でんき]が","つけて","あります。"]]
        ],
        translate: [
          ["Trên tường có treo ảnh.","壁[かべ]に 写真[しゃしん]が 掛[か]けて あります。","掛[か]けてあります"],
          ["Trên bàn có đặt sẵn chìa khóa.","テーブルの 上[うえ]に かぎが 置[お]いて あります。","置[お]いてあります"],
          ["Cửa sổ được mở sẵn rồi.","窓[まど]が 開[あ]けて あります。","開[あ]けてあります"],
          ["Trong tủ lạnh có ướp lạnh sẵn nước ép.","冷蔵庫[れいぞうこ]に ジュースが 冷[ひ]やして あります。","冷[ひ]やしてあります"],
          ["Trên bảng có viết sẵn tên.","黒板[こくばん]に 名前[なまえ]が 書[か]いて あります。","書[か]いてあります"]
        ]
      },
      {
        id: "30-2",
        name: "N は Địa điểm に Vて あります (N đã được để sẵn / chuẩn bị sẵn)",
        formula: "N は + (Địa điểm に / もう) + Vて あります。",
        conjugation: ["Đưa danh từ N đã biết lên làm chủ đề câu với trợ từ 「は」.","Thường kết hợp với 「もう」 để nhấn mạnh việc chuẩn bị đã hoàn tất sẵn rồi (もう 予約[よやく]して あります)."],
        meaning: "Còn N thì đã được để sẵn ở [địa điểm] / đã được chuẩn bị xong xuôi rồi.",
        usage: "Dùng khi người nghe đã biết vật N và muốn hỏi hoặc thông báo vị trí cất giữ, hoặc xác nhận công việc chuẩn bị (đặt phòng, mua vé) đã làm sẵn.",
        examples: [
          ["はさみは 引[ひ]き出[だ]しに しまって あります。","Cái kéo được cất sẵn trong ngăn kéo rồi.","l30_2_1","✂️ Cất sẵn trong ngăn"],
          ["パスポートは かばんの 中[なか]に 入[い]れて あります。","Hộ chiếu được để sẵn trong túi xách rồi.","l30_2_2","🛂 Để sẵn trong túi"],
          ["会議[かいぎ]の 資料[しりょう]は 机[つくえ]の 上[うえ]に 置[お]いて あります。","Tài liệu cuộc họp được đặt sẵn trên bàn rồi.","l30_2_3","📄 Đặt sẵn tài liệu"],
          ["ホテルは もう 予約[よやく]して あります。","Khách sạn đã được đặt trước rồi.","l30_2_4","🏨 Đã đặt sẵn phòng"],
          ["切符[きっぷ]は もう 買[か]って あります。","Vé tàu đã được mua sẵn rồi.","l30_2_5","🎫 Đã mua sẵn vé"],
          ["地図[ちず]は 壁[かべ]に 貼[は]って あります。","Bản đồ được dán sẵn trên tường rồi.","l30_2_6","🗺️ Dán sẵn bản đồ"],
          ["お茶[ちゃ]は ポットに 入[い]れて あります。","Trà đã được pha sẵn trong bình giữ nhiệt rồi.","l30_2_7","🍵 Pha sẵn trong bình"],
          ["薬[くすり]は 棚[たな]の 上[うえ]に 並[なら]べて あります。","Thuốc được xếp sẵn trên kệ rồi.","l30_2_8","💊 Xếp sẵn trên kệ"]
        ],
        mcq: [
          ["はさみ（　） 引[ひ]き出[だ]しに しまって あります。",["は","を","に","で"],0,"Đưa vật đã biết lên làm chủ đề dùng 「は」."],
          ["ホテルは もう （　） あります。",["予約[よやく]して","予約[よやく]します","予約[よやく]した","予約[よやく]する"],0,"Đã được đặt sẵn → 予約してあります."],
          ["切符[きっぷ]は もう （　） ありますから、安心[あんしん]して ください。",["買[か]って","買[か]いて","買[か]んで","買[か]います"],0,"買います → 買って + あります."],
          ["地図[ちず]は 壁[かべ]に （　） あります。",["貼[は]って","貼[は]いて","貼[は]んで","貼[は]て"],0,"貼ります (dán, nhóm I) → 貼って + あります."],
          ["パスポートは かばんの 中[なか]に （　） あります。",["入[い]れて","入[はい]って","入[い]る","入[い]れます"],0,"Phải dùng tha động từ 入[い]れます (cho vào) → 入れてあります."]
        ],
        order: [
          ["Cái kéo được cất sẵn trong ngăn kéo rồi.",["はさみは","引[ひ]き出[だ]しに","しまって あります。"]],
          ["Khách sạn đã được đặt trước rồi.",["ホテルは","もう","予約[よやく]して あります。"]],
          ["Vé tàu đã được mua sẵn rồi.",["切符[きっぷ]は","もう","買[か]って あります。"]],
          ["Tài liệu được đặt sẵn trên bàn rồi.",["資料[しりょう]は","机[つくえ]の 上[うえ]に","置[お]いて あります。"]],
          ["Bản đồ được dán sẵn trên tường rồi.",["地図[ちず]は","壁[かべ]に","貼[は]って あります。"]]
        ],
        translate: [
          ["Hộ chiếu được để sẵn trong túi rồi.","パスポートは かばんに 入[い]れて あります。","入[い]れてあります"],
          ["Khách sạn đã được đặt sẵn rồi.","ホテルは もう 予約[よやく]して あります。","予約[よやく]してあります"],
          ["Cái kéo được cất trong ngăn kéo rồi.","はさみは 引[ひ]き出[だ]しに しまって あります。","しまってあります"],
          ["Vé máy bay đã mua sẵn rồi.","飛行機[ひこうき]の 切符[きっぷ]は もう 買[か]って あります。","買[か]ってあります"],
          ["Trà đã được pha sẵn trong bình rồi.","お茶[ちゃ]は ポットに 入[い]れて あります。","ポットに入[い]れる"]
        ]
      },
      {
        id: "30-3",
        name: "Vて おきます (Làm sẵn trước / Dọn cất / Giữ nguyên trạng thái)",
        formula: "Vて + おきます / Vて おいて ください。",
        conjugation: ["Động từ chia thể て + 「おきます」 (nhóm I: おきます / おいて / おきました).","Nhờ ai làm sẵn hoặc giữ nguyên trạng thái: 「Vて おいて ください」.","Lưu ý: Trong văn nói thân mật, 「～ておく」 thường rút gọn thành 「～とく」."],
        meaning: "(1) Làm sẵn để chuẩn bị trước; (2) Dọn dẹp, cất lại sau khi dùng; (3) Cứ để nguyên trạng thái như vậy.",
        usage: "Rất thông dụng trong đời sống và công việc khi nói về khâu chuẩn bị trước sự kiện (mua vé trước, photo tài liệu trước) hoặc giữ nguyên hiện trạng.",
        examples: [
          ["旅行[りょこう]の 前[まえ]に、切符[きっぷ]を 買[か]って おきます。","Trước chuyến du lịch, tôi mua sẵn vé.","l30_3_1","🎫 Mua sẵn trước"],
          ["会議[かいぎ]の 前[まえ]に、資料[しりょう]を コピーして おきます。","Trước cuộc họp, tôi photo sẵn tài liệu.","l30_3_2","🖨️ Photo sẵn tài liệu"],
          ["パーティーの 前[まえ]に、部屋[へや]を 掃除[そうじ]して おきます。","Trước bữa tiệc, tôi dọn sẵn phòng.","l30_3_3","🧹 Dọn phòng trước"],
          ["使[つか]ったら、はさみを 元[もと]の 所[ところ]に 戻[もど]して おいて ください。","Dùng xong thì hãy cất kéo lại chỗ cũ nhé.","l30_3_4","📦 Cất lại chỗ cũ"],
          ["寒[さむ]いですから、窓[まど]を 閉[し]めて おいて ください。","Vì trời lạnh nên hãy cứ đóng cửa sổ lại nhé.","l30_3_5","🪟 Giữ đóng cửa"],
          ["明日[あした] 会議[かいぎ]が ありますから、いすは そのままに して おいて ください。","Mai có cuộc họp nên cứ để nguyên ghế như vậy nhé.","l30_3_6","🪑 Giữ nguyên ghế"],
          ["試験[しけん]の 前[まえ]に、新[あたら]しい 言葉[ことば]を 覚[おぼ]えて おきます。","Trước kỳ thi, tôi học thuộc sẵn từ mới.","l30_3_7","📚 Học sẵn từ mới"],
          ["友達[ともだち]が 来[く]る 前[まえ]に、ケーキを 作[つく]って おきました。","Trước khi bạn đến, tôi đã làm sẵn bánh kem rồi.","l30_3_8","🍰 Làm sẵn bánh"]
        ],
        mcq: [
          ["旅行[りょこう]の 前[まえ]に、ホテルを 予約[よやく]して （　）。",["おきます","あります","います","みます"],0,"Làm sẵn để chuẩn bị trước → Vて おきます."],
          ["寒[さむ]いですから、窓[まど]を 閉[し]めて （　） ください。",["おいて","あって","いて","して"],0,"Nhờ giữ nguyên trạng thái đóng cửa → 閉めておいてください."],
          ["使[つか]ったら、道具[どうぐ]を （　） おいて ください。",["片付[かたづ]けて","片付[かたづ]ける","片付[かたづ]けた","片付[かたづ]けます"],0,"Dọn cất sau khi dùng xong → 片付けておいてください."],
          ["会議[かいぎ]の 前[まえ]に、資料[しりょう]を （　） おきました。",["読[よ]んで","読[よ]む","読[よ]みます","読[よ]んだ"],0,"読みます → 読んで + おきました (đã đọc sẵn trước)."],
          ["いすは そのままに （　） おいて ください。",["して","なって","あって","いて"],0,"そのままにします (để nguyên như vậy) → そのままにしておいてください."]
        ],
        order: [
          ["Trước chuyến du lịch, tôi mua sẵn vé.",["旅行[りょこう]の 前[まえ]に、","切符[きっぷ]を","買[か]って おきます。"]],
          ["Trước cuộc họp, tôi photo sẵn tài liệu.",["会議[かいぎ]の 前[まえ]に、","資料[しりょう]を","コピーして おきます。"]],
          ["Vì trời lạnh nên hãy đóng cửa sổ lại nhé.",["寒[さむ]いですから、","窓[まど]を","閉[し]めて おいて ください。"]],
          ["Hãy cứ để nguyên ghế như vậy nhé.",["いすは","そのままに","して おいて ください。"]],
          ["Trước khi bạn đến, tôi đã làm sẵn bánh.",["友達[ともだち]が 来[く]る 前[まえ]に、","ケーキを","作[つく]って おきました。"]]
        ],
        translate: [
          ["Trước bữa tiệc, tôi dọn sẵn phòng.","パーティーの 前[まえ]に、部屋[へや]を 掃除[そうじ]して おきます。","掃除[そうじ]しておきます"],
          ["Trước kỳ thi, tôi ôn tập sẵn.","試験[しけん]の 前[まえ]に、復習[ふくしゅう]して おきます。","復習[ふくしゅう]しておきます"],
          ["Hãy để nguyên cửa sổ mở nhé.","窓[まど]を 開[あ]けて おいて ください。","開[あ]けておいてください"],
          ["Trước khi đi Nhật, tôi đã học sẵn tiếng Nhật.","日本[にほん]へ 行[い]く 前[まえ]に、日本語[にほんご]を 勉強[べんきょう]して おきました。","勉強[べんきょう]しておきました"],
          ["Dùng xong hãy cất lại chỗ cũ nhé.","使[つか]ったら、元[もと]の 所[ところ]に 戻[もど]して おいて ください。","戻[もど]しておいてください"]
        ]
      },
      {
        id: "30-4",
        name: "まだ Vて います (Vẫn đang) & それは いいですね (Hay quá nhỉ)",
        formula: "まだ + Vて います。 | まだ + Vて いません。 | それは いいですね。",
        conjugation: ["「まだ + Vて います」: Hành động hoặc trạng thái vẫn đang tiếp diễn chưa kết thúc.","「まだ + Vて いません」: Vẫn chưa thực hiện xong (phủ định).","「それは いいですね」: Câu cảm thán bày tỏ sự đồng tình, hào hứng với kế hoạch hay ý tưởng của đối phương."],
        meaning: "Vẫn đang V / Vẫn chưa V / Nghe hay quá nhỉ!",
        usage: "Chú ý phân biệt sắc thái khẳng định (まだ 降っています = vẫn đang mưa) và phủ định (まだ 食べていません = vẫn chưa ăn).",
        examples: [
          ["雨[あめ]が まだ 降[ふ]って います。","Trời vẫn đang mưa.","l30_4_1","🌧️ Vẫn đang mưa"],
          ["部屋[へや]の 電気[でんき]が まだ ついて います。","Đèn trong phòng vẫn đang bật.","l30_4_2","💡 Đèn vẫn bật"],
          ["弟[おとうと]は まだ 寝[ね]て います。","Em trai vẫn đang ngủ.","l30_4_3","😴 Vẫn đang ngủ"],
          ["会議[かいぎ]は まだ 続[つづ]いて います。","Cuộc họp vẫn đang tiếp tục.","l30_4_4","🗣️ Vẫn đang họp"],
          ["桜[さくら]の 花[はな]は まだ 咲[さ]いて います。","Hoa anh đào vẫn đang nở.","l30_4_5","🌸 Hoa vẫn nở"],
          ["昼[ひる]ごはんは まだ 食[た]べて いません。","Bữa trưa tôi vẫn chưa ăn.","l30_4_6","🍱 Vẫn chưa ăn"],
          ["夏休[なつやす]みに 海[うみ]へ 行[い]きます。— それは いいですね。","Nghỉ hè tôi đi biển. — Hay quá nhỉ!","l30_4_7","🏖️ Hay quá nhỉ!"],
          ["今度[こんど]の 日曜日[にちようび]、みんなで バーベキューを します。— それは いいですね。","Chủ nhật tới mọi người nướng BBQ. — Tuyệt quá nhỉ!","l30_4_8","🍖 Tuyệt quá nhỉ!"]
        ],
        mcq: [
          ["雨[あめ]は もう やみましたか。— いいえ、（　） 降[ふ]って います。",["まだ","もう","すぐ","もうすぐ"],0,"Vẫn đang tiếp diễn dùng phó từ 「まだ」."],
          ["昼[ひる]ごはんを もう 食[た]べましたか。— いいえ、まだ （　）。",["食[た]べて いません","食[た]べて います","食[た]べました","食[た]べません"],0,"Trả lời phủ định cho câu hỏi 「もう Vましたか」 dùng 「まだ Vて いません」."],
          ["桜[さくら]の 花[はな]は まだ （　） います。",["咲[さ]いて","咲[さ]って","咲[さ]んで","咲[さ]く"],0,"咲きます (nở, き) → 咲いて + います."],
          ["部屋[へや]の 電気[でんき]が まだ （　） います。",["ついて","つけて","つく","つける"],0,"Tự động từ chỉ trạng thái đèn đang sáng là 「ついて います」."],
          ["来月[らいげつ]、京都[きょうと]へ 旅行[りょこう]に 行[い]きます。— （　）。",["それは いいですね","それは まだです","どういたしまして","お先[さき]に 失礼[しつれい]します"],0,"Đáp lại kế hoạch thú vị của bạn bè dùng 「それは いいですね」."]
        ],
        order: [
          ["Trời vẫn đang mưa.",["雨[あめ]が","まだ","降[ふ]って います。"]],
          ["Em trai vẫn đang ngủ.",["弟[おとうと]は","まだ","寝[ね]て います。"]],
          ["Cuộc họp vẫn đang tiếp tục.",["会議[かいぎ]は","まだ","続[つづ]いて います。"]],
          ["Hoa anh đào vẫn đang nở.",["桜[さくら]の 花[はな]は","まだ","咲[さ]いて います。"]],
          ["Bữa trưa tôi vẫn chưa ăn.",["昼[ひる]ごはんは","まだ","食[た]べて いません。"]]
        ],
        translate: [
          ["Trời vẫn đang mưa.","雨[あめ]が まだ 降[ふ]って います。","まだ降[ふ]っています"],
          ["Đèn phòng vẫn đang bật.","部屋[へや]の 電気[でんき]が まだ ついて います。","ついています"],
          ["Tôi vẫn chưa ăn tối.","晩[ばん]ごはんは まだ 食[た]べて いません。","まだ食[た]べていません"],
          ["Hoa anh đào vẫn đang nở.","桜[さくら]の 花[はな]は まだ 咲[さ]いて います。","咲[さ]いています"],
          ["Nghe hay quá nhỉ!","それは いいですね。","それはいいですね"]
        ]
      }
    ]
  }
];
