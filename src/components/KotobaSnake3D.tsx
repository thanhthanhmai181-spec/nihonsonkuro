import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Maximize2, Minimize2, RotateCcw, HelpCircle, Gamepad2, Compass, BookOpen } from "lucide-react";
import { playSound } from "../utils/audio";
import { UserProgress } from "../types";
import NativeGameStage from "./NativeGameStage";

interface KotobaSnake3DProps {
  onGoBack: () => void;
  progress?: UserProgress;
  updateProgress?: (updated: Partial<UserProgress>) => void;
}

const SNAKE_GAME_SRC = `${import.meta.env.BASE_URL}assets/aistudio/r_n_s_n_m_i_ti_ng_nh_t_3d__1__d5552ddc.html`;

export default function KotobaSnake3D({ onGoBack }: KotobaSnake3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && (event.data.type === "EXIT_SNAKE_GAME" || event.data.type === "EXIT_GAME")) {
        playSound.click();
        onGoBack();
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [onGoBack]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    playSound.click();
    if (!containerRef.current) return;

    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.warn("Fullscreen toggle failed:", err);
    }
  };

  const reloadGame = () => {
    playSound.click();
    setReloadKey((prev) => prev + 1);
  };

  const handleBack = () => {
    playSound.click();
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onGoBack();
  };

  return (
    <div
      ref={containerRef}
      className={`flex flex-col bg-[#120c07] text-white transition-all ${
        isFullscreen
          ? "fixed inset-0 z-50 p-0 overflow-hidden"
          : "w-full rounded-2xl border-2 sm:border-4 border-[#1A1A1A] shadow-[4px_4px_0px_#15803d] sm:shadow-[8px_8px_0px_#15803d] overflow-hidden"
      }`}
    >
      {/* Top Controls Header Bar */}
      <div className="flex items-center justify-between gap-2 sm:gap-3 px-2 sm:px-5 py-1.5 sm:py-2.5 bg-[#1b120b] border-b border-emerald-500/30 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/80 hover:bg-red-900 border border-red-500/50 text-red-100 text-xs sm:text-sm font-black transition-all hover:scale-105 active:scale-95 shadow-sm shrink-0 cursor-pointer"
            title="Quay lại danh mục Trò chơi"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Thoát</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xl sm:text-2xl shrink-0">🐍</span>
            <div className="min-w-0">
              <h1 className="text-xs sm:text-base font-black text-emerald-300 truncate tracking-wide">
                KOTOBA SNAKE 3D · RẮN SĂN MỒI TIẾNG NHẬT
              </h1>
              <p className="hidden md:block text-[11px] text-amber-200/75 font-medium">
                Khu Vườn Nhật Bản 3D · Ghép Hiragana tạo 5.000+ từ vựng có nghĩa (React Native DOM)
              </p>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playSound.click();
              setShowHelp((prev) => !prev);
            }}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              showHelp
                ? "bg-emerald-500 text-slate-950 border-emerald-300"
                : "bg-[#261a10] hover:bg-[#342316] text-emerald-200 border-emerald-500/30"
            }`}
            title="Hướng dẫn điều khiển và luật chơi"
          >
            <HelpCircle className={`w-4 h-4 ${showHelp ? "text-slate-950" : "text-emerald-300"}`} />
            <span className="hidden sm:inline">Hướng Dẫn</span>
          </button>

          <button
            type="button"
            onClick={reloadGame}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-[#261a10] hover:bg-[#342316] border border-amber-500/30 text-amber-100 text-xs font-bold transition-all hover:scale-105 cursor-pointer"
            title="Làm mới game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition-all hover:scale-105 active:scale-95 shadow-md cursor-pointer"
            title={isFullscreen ? "Thu nhỏ màn hình" : "Phóng to toàn màn hình"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{isFullscreen ? "Thu nhỏ" : "Toàn màn hình"}</span>
          </button>
        </div>
      </div>

      {/* Quick Help Banner */}
      {showHelp && (
        <div className="bg-[#18100a] border-b border-emerald-500/35 p-4 text-xs sm:text-sm text-amber-100 space-y-3">
          <div className="flex items-center justify-between font-black text-emerald-300 text-sm border-b border-amber-900/50 pb-2">
            <span className="flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-emerald-400" /> HƯỚNG DẪN CHƠI KOTOBA SNAKE 3D
            </span>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="text-amber-200/80 hover:text-white px-2 py-0.5 rounded-lg bg-[#2a1d13] cursor-pointer"
            >
              ✕ Đóng
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 bg-[#22160d] rounded-xl border border-amber-800/40 space-y-1.5">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" /> Điều khiển rắn
              </div>
              <ul className="list-disc list-inside space-y-1 text-amber-100/85 text-xs">
                <li><strong className="text-white">A / D</strong> hoặc <strong className="text-white">⬅️ / ➡️</strong>: Rẽ trái / Rẽ phải</li>
                <li><strong className="text-white">Space / W / ⬆️</strong>: Tăng tốc khi săn mồi</li>
                <li><strong className="text-white">Điện thoại</strong>: Dùng nút ◀ ▶ ⚡ hoặc chạm/vuốt trên màn hình</li>
              </ul>
            </div>

            <div className="p-3 bg-[#22160d] rounded-xl border border-amber-800/40 space-y-1.5">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Luật ghép từ Hiragana
              </div>
              <ul className="list-disc list-inside space-y-1 text-amber-100/85 text-xs">
                <li>Ghép chữ trên đầu rắn với chữ trên món Sushi/Ramen thành từ có nghĩa (+10 điểm).</li>
                <li>Sau khi đớp, chữ đầu tiên của miếng mồi trở thành chữ mới trên đầu rắn.</li>
                <li>Tránh đớp từ vô nghĩa và tránh tông tường đá (-1 ❤️).</li>
              </ul>
            </div>

            <div className="p-3 bg-[#22160d] rounded-xl border border-amber-800/40 space-y-1.5">
              <div className="font-bold text-sky-300 flex items-center gap-1.5">
                <Gamepad2 className="w-3.5 h-3.5" /> Giao diện &amp; Ôn tập
              </div>
              <ul className="list-disc list-inside space-y-1 text-amber-100/85 text-xs">
                <li>Chữ cái hiện tại hiển thị trực tiếp ngay trên đầu rắn 3D cùng phiên âm Romaji.</li>
                <li>Bảng tổng kết cuối ván liệt kê đầy đủ Kanji, Hiragana, Romaji và nghĩa các từ đã ghép.</li>
                <li>Dùng thanh trên để <strong className="text-white">Làm mới game</strong> hoặc mở <strong className="text-white">Toàn màn hình</strong>.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Main Native React 3D Stage (Zero <iframe>) */}
      <div
        className={`relative w-full overflow-hidden ${
          isFullscreen
            ? "flex-1 h-[calc(100dvh-42px)] sm:h-[calc(100dvh-54px)]"
            : "h-[70vh] sm:h-[78vh] min-h-[360px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[680px] max-h-[92dvh]"
        }`}
      >
        <NativeGameStage
          gameUrl={SNAKE_GAME_SRC}
          reloadKey={reloadKey}
          backgroundColor="#1a120b"
          onExitGame={onGoBack}
        />
      </div>
    </div>
  );
}
