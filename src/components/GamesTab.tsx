import React from "react";
import { playSound } from "../utils/audio";
import { Play } from "lucide-react";

interface GamesTabProps {
  onNavigate: (tab: string) => void;
}

export default function GamesTab({ onNavigate }: GamesTabProps) {
  const handleBuiltInPlay = (tab: string) => {
    playSound.click();
    onNavigate(tab);
  };

  return (
    <div id="games-tab-container" className="space-y-16">
      {/* Immersive Editorial Header Card */}
      <section className="flex flex-col md:flex-row items-stretch gap-8 lg:gap-10 bg-[#FFFDF9] dark:bg-[#1A1622] p-7 md:p-10 border-2 border-[#D4C3A3] dark:border-[#4A3D58] relative shadow-md rounded-3xl">
        <div className="hidden sm:block absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#9E4244]/60 dark:border-amber-500/50 rounded-tl-md"></div>
        <div className="hidden sm:block absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#9E4244]/60 dark:border-amber-500/50 rounded-tr-md"></div>
        <div className="hidden sm:block absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#9E4244]/60 dark:border-amber-500/50 rounded-bl-md"></div>
        <div className="hidden sm:block absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#9E4244]/60 dark:border-amber-500/50 rounded-br-md"></div>

        {/* Vintage Styled Stamp Circle */}
        <div className="w-40 h-40 sm:w-44 sm:h-44 flex-shrink-0 overflow-hidden flex items-center justify-center relative border-3 border-[#8B261D] dark:border-amber-500/70 rounded-full bg-[#2A0909] mx-auto md:mx-0 shadow-md">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform scale-110">
            <circle cx="100" cy="100" r="100" fill="#2A0000" />
            <circle cx="100" cy="100" r="85" fill="#FF6B35" opacity="0.9" />
            <path d="M 50 80 Q 100 200 150 80 Q 100 50 50 80 Z" fill="#D32F2F" stroke="#000" strokeWidth="3" />
            <path d="M 60 70 Q 50 20 40 10 Q 70 30 75 60 Z" fill="#FFFDE7" stroke="#000" strokeWidth="2" />
            <path d="M 140 70 Q 150 20 160 10 Q 130 30 125 60 Z" fill="#FFFDE7" stroke="#000" strokeWidth="2" />
            <circle cx="80" cy="95" r="12" fill="#FFEB3B" stroke="#000" strokeWidth="2" />
            <circle cx="120" cy="95" r="12" fill="#FFEB3B" stroke="#000" strokeWidth="2" />
            <circle cx="80" cy="95" r="5" fill="#000" />
            <circle cx="120" cy="95" r="5" fill="#000" />
            <path d="M 70 125 Q 100 155 130 125" fill="none" stroke="#000" strokeWidth="4" />
            <text x="100" y="75" fontFamily="'Noto Serif JP', serif" fontSize="18" fill="#FFCC00" textAnchor="middle" fontWeight="900">GAME</text>
          </svg>
        </div>

        <div className="flex-1 flex flex-col justify-center text-center md:text-left space-y-4">
          <div className="hanko-seal px-3 py-1 text-xs font-black tracking-widest w-max mx-auto md:mx-0 bg-[#8B0000]/10">
            ĐẠO TRÀNG GIẢI TRÍ
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#2D241E] dark:text-[#FFF8EE] leading-tight" style={{ fontFamily: "'Noto Serif JP', serif" }}>
            Trò Chơi Học Tập
          </h1>
          <p className="text-sm sm:text-base text-[#4A3F35] dark:text-[#DFD5C5] italic bg-[#FBF6EC] dark:bg-[#231D2D] border border-[#E5D7BC] dark:border-[#3D334A] rounded-2xl px-5 py-3 leading-relaxed">
            "Ngươi nghĩ học tiếng Nhật chỉ có sách vở ư? Nhầm to rồi! Hãy thư giãn đầu óc với những trò chơi do chính tay ta thiết kế. Nhưng nhớ: chơi mà vẫn phải thuộc bài, không thì tối nay ở lại phụ đạo thêm với ta đấy!"
          </p>
        </div>

        {/* Vertical Japanese decorative element for desktop */}
        <div className="hidden lg:flex items-center border-l border-[#E0D2B8] dark:border-[#3A3142] pl-8 ml-2 select-none">
          <h2 className="tategaki text-3xl font-black text-[#8B261D] dark:text-amber-300 opacity-90" style={{ fontFamily: "'Noto Serif JP', serif" }}>
            遊びながら学べ
          </h2>
        </div>
      </section>

      {/* Grid of games */}
      <section className="max-w-5xl mx-auto space-y-12">
        <div className="text-center">
          <div className="inline-block border-y-2 border-[#C5A059]/70 dark:border-amber-500/45 py-2 px-8">
            <h2 className="text-2xl sm:text-3xl font-black text-[#2D241E] dark:text-[#FFF8EE] tracking-wider uppercase" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              DANH MỤC TRÒ CHƠI
            </h2>
          </div>
        </div>

        <div id="games-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* GAME 1: KIẾM THÁNH N5: THẾ GIỚI MỞ KYOTO 3D */}
          <div 
            onClick={() => handleBuiltInPlay("sword-kyoto-3d")}
            className="game-card-active group h-full flex flex-col relative overflow-hidden rounded-2xl cursor-pointer border-2 border-amber-500/70 shadow-md hover:border-amber-500 dark:hover:border-amber-400"
          >
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
              <span className="text-[10px] font-black text-slate-950 px-2.5 py-0.5 rounded-md bg-amber-400 uppercase tracking-wider shadow-sm">
                3D SIÊU PHẨM
              </span>
            </div>
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-amber-500/15 rounded-full blur-3xl group-hover:bg-amber-500/25 transition"></div>

            <div className="p-7 flex flex-col h-full relative z-10 justify-between">
              <div>
                <div className="w-16 h-16 border-2 border-amber-500 rounded-full flex items-center justify-center text-3xl mb-6 bg-[#FFF3D1] dark:bg-[#261D33] text-[#2D241E] dark:text-white group-hover:bg-amber-500 group-hover:text-slate-950 transition-all shadow-sm mx-auto lg:mx-0">
                  ⚔️
                </div>

                <h3 className="text-xl sm:text-2xl font-black mb-1 text-[#2D241E] dark:text-[#FFF8EE] game-title-glow tracking-tight">
                  KIẾM THÁNH N5: KYOTO 3D
                </h3>
                <p className="text-amber-700 dark:text-amber-400 text-xs font-bold tracking-widest mb-3 uppercase">
                  NHẬP VAI 3D · 25 BÀI MINNA I
                </p>

                <div className="h-0.5 w-12 bg-amber-500 dark:bg-amber-400 mb-5"></div>

                <p className="text-[#5A4D41] dark:text-[#D5C9B8] font-medium mb-6 text-sm leading-relaxed">
                  Phiêu lưu thế giới mở Kyoto 3D thời Edo: Chùa Chureito, Taiko-bashi, Rừng trúc Arashiyama. Vung kiếm Katana, bắn Cung Linh Hồn, diệt Yokai để thông thạo 500 từ vựng N5!
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-[#E6D5B8] dark:border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-amber-800 dark:text-amber-300/90 font-bold">
                  <span>🎯 25 BÀI MINNA I (500 TỪ)</span>
                  <span>⚔️ CHIẾN ĐẤU 3D</span>
                  <span>👥 THẾ GIỚI MỞ</span>
                </div>

                <button
                  type="button"
                  className="btn-play-now inline-flex items-center justify-center gap-1.5 px-6 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 font-black hover:brightness-105 transition-all w-full uppercase tracking-wider text-sm rounded-xl shadow-sm cursor-pointer"
                >
                  <span>▶ Vào Thế Giới Mở</span>
                  <Play className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>
          </div>

          {/* GAME 2: KOTOBA SNAKE 3D - RẮN SĂN MỒI TIẾNG NHẬT */}
          <div 
            onClick={() => handleBuiltInPlay("kotoba-snake-3d")}
            className="game-card-active group h-full flex flex-col relative overflow-hidden rounded-2xl cursor-pointer border-2 border-emerald-600/65 dark:border-emerald-500/60 shadow-md hover:border-emerald-600 dark:hover:border-emerald-400"
          >
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
              <span className="text-[10px] font-black text-white px-2.5 py-0.5 rounded-md bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 uppercase tracking-wider shadow-sm">
                3D MỚI
              </span>
            </div>
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-emerald-500/15 rounded-full blur-3xl group-hover:bg-emerald-500/25 transition"></div>

            <div className="p-7 flex flex-col h-full relative z-10 justify-between">
              <div>
                <div className="w-16 h-16 border-2 border-emerald-600 dark:border-emerald-500 rounded-full flex items-center justify-center text-3xl mb-6 bg-[#E6F6EC] dark:bg-[#172B24] text-[#2D241E] dark:text-white group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm mx-auto lg:mx-0">
                  🐍
                </div>

                <h3 className="text-xl sm:text-2xl font-black mb-1 text-[#2D241E] dark:text-[#FFF8EE] game-title-glow tracking-tight">
                  KOTOBA SNAKE 3D
                </h3>
                <p className="text-emerald-800 dark:text-emerald-400 text-xs font-bold tracking-widest mb-3 uppercase">
                  RẮN SĂN MỒI · GHÉP TỪ HIRAGANA
                </p>

                <div className="h-0.5 w-12 bg-emerald-600 dark:bg-emerald-400 mb-5"></div>

                <p className="text-[#5A4D41] dark:text-[#D5C9B8] font-medium mb-6 text-sm leading-relaxed">
                  Trườn lướt trong Khu Vườn Nhật Bản 3D đầy hoa anh đào và hồ cá Koi. Săn Sushi, Ramen để ghép chữ Hiragana thành 5.000+ từ vựng tiếng Nhật có nghĩa!
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-[#D6E6DC] dark:border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900 dark:text-emerald-300/90 font-bold">
                  <span>🍣 5.000+ TỪ VỰNG</span>
                  <span>🌸 VƯỜN NHẬT 3D</span>
                  <span>📝 ÔN TỪ CUỐI VÁN</span>
                </div>

                <button
                  type="button"
                  className="btn-play-now inline-flex items-center justify-center gap-1.5 px-6 py-3 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white font-black hover:brightness-110 transition-all w-full uppercase tracking-wider text-sm rounded-xl shadow-sm cursor-pointer"
                >
                  <span>▶ Vào Vườn Săn Mồi</span>
                  <Play className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>
          </div>

          {/* GAME 3: THÀNH PHỐ TRỢ TỪ (助詞シティ) */}
          <div 
            onClick={() => handleBuiltInPlay("particle-city")}
            className="game-card-active group h-full flex flex-col relative overflow-hidden rounded-2xl cursor-pointer border-2 border-sky-600/65 dark:border-sky-500/60 shadow-md hover:border-sky-600 dark:hover:border-sky-400"
          >
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
              <span className="text-[10px] font-black text-white px-2.5 py-0.5 rounded-md bg-sky-700 dark:bg-sky-500 dark:text-slate-950 uppercase tracking-wider shadow-sm">
                THẾ GIỚI MỞ 2.5D
              </span>
            </div>
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-sky-500/15 rounded-full blur-3xl group-hover:bg-sky-500/25 transition"></div>

            <div className="p-7 flex flex-col h-full relative z-10 justify-between">
              <div>
                <div className="w-16 h-16 border-2 border-sky-600 dark:border-sky-500 rounded-full flex items-center justify-center text-3xl mb-6 bg-[#E6F4FE] dark:bg-[#16263A] text-[#2D241E] dark:text-white group-hover:bg-sky-600 group-hover:text-white transition-all shadow-sm mx-auto lg:mx-0">
                  🏙️
                </div>

                <h3 className="text-xl sm:text-2xl font-black mb-1 text-[#2D241E] dark:text-[#FFF8EE] game-title-glow tracking-tight">
                  THÀNH PHỐ TRỢ TỪ (助詞シティ)
                </h3>
                <p className="text-sky-800 dark:text-sky-400 text-xs font-bold tracking-widest mb-3 uppercase">
                  PHIÊU LƯU THÀNH PHỐ · LUYỆN 9 TRỢ TỪ
                </p>

                <div className="h-0.5 w-12 bg-sky-600 dark:bg-sky-400 mb-5"></div>

                <p className="text-[#5A4D41] dark:text-[#D5C9B8] font-medium mb-6 text-sm leading-relaxed">
                  Tự do dạo bước hoặc lái Siêu Xe khám phá 20 khu vực Nhật Bản với tàu Shinkansen, ngày đêm và hoa anh đào. Hoàn thành 128 nhiệm vụ đời sống để làm chủ 9 trợ từ (は, が, を, に, で, へ, と, から, まで)!
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-[#D3E3F0] dark:border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sky-900 dark:text-sky-300/90 font-bold">
                  <span>🎯 9 TRỢ TỪ · 128 NV</span>
                  <span>🏙️ 20 KHU VỰC</span>
                  <span>🏎️ SIÊU XE & BOM NỔ</span>
                </div>

                <button
                  type="button"
                  className="btn-play-now inline-flex items-center justify-center gap-1.5 px-6 py-3 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white font-black hover:brightness-110 transition-all w-full uppercase tracking-wider text-sm rounded-xl shadow-sm cursor-pointer"
                >
                  <span>▶ Khám Phá Thành Phố</span>
                  <Play className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>
          </div>

          {/* GAME 4: CĂN PHÒNG HỖN LOẠN (カオス・ルーム) */}
          <div 
            onClick={() => handleBuiltInPlay("chaos-room")}
            className="game-card-active group h-full flex flex-col relative overflow-hidden rounded-2xl cursor-pointer border-2 border-orange-600/65 dark:border-orange-500/60 shadow-md hover:border-orange-600 dark:hover:border-orange-400"
          >
            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
              <span className="text-[10px] font-black text-white px-2.5 py-0.5 rounded-md bg-orange-700 dark:bg-orange-500 dark:text-slate-950 uppercase tracking-wider shadow-sm">
                70 CẶP · 2 CHẾ ĐỘ
              </span>
            </div>
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-orange-500/15 rounded-full blur-3xl group-hover:bg-orange-500/25 transition"></div>

            <div className="p-7 flex flex-col h-full relative z-10 justify-between">
              <div>
                <div className="w-16 h-16 border-2 border-orange-600 dark:border-orange-500 rounded-full flex items-center justify-center text-3xl mb-6 bg-[#FFF0E5] dark:bg-[#2E1B16] text-[#2D241E] dark:text-white group-hover:bg-orange-600 group-hover:text-white transition-all shadow-sm mx-auto lg:mx-0">
                  🥷
                </div>

                <h3 className="text-xl sm:text-2xl font-black mb-1 text-[#2D241E] dark:text-[#FFF8EE] game-title-glow tracking-tight">
                  CĂN PHÒNG HỖN LOẠN (カオス・ルーム)
                </h3>
                <p className="text-orange-800 dark:text-orange-400 text-xs font-bold tracking-widest mb-3 uppercase">
                  TỰ ĐỘNG TỪ [が] VS THA ĐỘNG TỪ [を]
                </p>

                <div className="h-0.5 w-12 bg-orange-600 dark:bg-orange-400 mb-5"></div>

                <p className="text-[#5A4D41] dark:text-[#D5C9B8] font-medium mb-6 text-sm leading-relaxed">
                  Vào vai Ninja dọn dẹp căn phòng với trọn bộ 70 cặp Tự động từ &amp; Tha động từ (140 động từ) qua 7 chặng thử thách. Chọn chuẩn [が]/[を], đấu Boss Chém Kanji và tra cứu Sổ tay có phát âm!
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-[#EAD8C8] dark:border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-orange-900 dark:text-orange-300/90 font-bold">
                  <span>⚡ 70 CẶP (140 ĐT)</span>
                  <span>⚔️ BOSS CHÉM KANJI</span>
                  <span>📖 SỔ TAY &amp; PHÁT ÂM</span>
                </div>

                <button
                  type="button"
                  className="btn-play-now inline-flex items-center justify-center gap-1.5 px-6 py-3 bg-gradient-to-r from-orange-600 via-rose-600 to-amber-600 text-white font-black hover:brightness-110 transition-all w-full uppercase tracking-wider text-sm rounded-xl shadow-sm cursor-pointer"
                >
                  <span>▶ Dọn Phòng Hỗn Loạn</span>
                  <Play className="w-4 h-4 fill-current" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* traditional footer note block */}
      <section className="max-w-3xl mx-auto bg-[#FFFDF9] dark:bg-[#1A1622] p-8 border-2 border-[#D4C3A3] dark:border-[#4A3D58] relative shadow-md rounded-3xl mt-12">
        <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-[#8B261D] dark:bg-[#9A3412] text-[#FFFDF7] px-6 py-1.5 font-black text-xs tracking-widest uppercase rounded-full shadow-sm" style={{ fontFamily: "'Noto Serif JP', serif" }}>
          LỜI NHẮN TỪ THẦY SƠN
        </div>
        
        <div className="pt-4 space-y-6">
          <p className="text-base sm:text-lg text-[#4A3F35] dark:text-[#E2D8C8] italic leading-relaxed text-center">
            "Không khoan nhượng với sự lười biếng. Kể cả trong lúc chơi game!"
          </p>
          
          <div className="flex items-center justify-end gap-3">
            <div className="text-right">
              <p className="font-black text-[#8B261D] dark:text-amber-300" style={{ fontFamily: "'Noto Serif JP', serif" }}>Thầy Sơn</p>
              <p className="text-xs text-[#6E5F51] dark:text-[#C7BBA8]">Giáo viên tiếng Nhật</p>
            </div>
            <div className="w-14 h-14 border-2 border-[#8B261D] dark:border-amber-500/70 rounded-full flex items-center justify-center bg-[#8B261D]/10 dark:bg-amber-500/15 text-[#8B261D] dark:text-amber-300 font-black text-lg">
              山
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
