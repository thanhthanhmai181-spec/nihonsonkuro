import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Maximize2, Minimize2, RotateCcw, HelpCircle, Gamepad2, Swords, BookOpen, Keyboard } from "lucide-react";
import { playSound } from "../utils/audio";
import { UserProgress } from "../types";
import NativeGameStage from "./NativeGameStage";

interface ChaosRoomGameProps {
  onGoBack: () => void;
  progress?: UserProgress;
  updateProgress?: (updated: Partial<UserProgress>) => void;
}

const CHAOS_ROOM_SRC = `${import.meta.env.BASE_URL}assets/aistudio/c_n_ph_ng_h_n_lo_n_full_70_c_p_dcafa996.html`;

export default function ChaosRoomGame({ onGoBack }: ChaosRoomGameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && (event.data.type === "EXIT_CHAOS_ROOM" || event.data.type === "EXIT_GAME")) {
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
      className={`flex flex-col bg-[#181310] text-white transition-all ${
        isFullscreen
          ? "fixed inset-0 z-50 p-0 overflow-hidden"
          : "w-full rounded-2xl border-2 sm:border-4 border-[#1A1A1A] shadow-[4px_4px_0px_#ea580c] sm:shadow-[8px_8px_0px_#ea580c] overflow-hidden"
      }`}
    >
      {/* Top Controls Header Bar */}
      <div className="flex items-center justify-between gap-2 sm:gap-3 px-2 sm:px-5 py-1.5 sm:py-2.5 bg-[#1c1613] border-b border-orange-500/30 shrink-0">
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
            <span className="text-xl sm:text-2xl shrink-0">🥷</span>
            <div className="min-w-0">
              <h1 className="text-xs sm:text-base font-black text-orange-300 truncate tracking-wide">
                CĂN PHÒNG HỖN LOẠN · カオス・ルーム
              </h1>
              <p className="hidden md:block text-[11px] text-amber-200/75 font-medium truncate">
                70 cặp Tự động từ [が] &amp; Tha động từ [を] · Chém Kanji Boss &amp; Sổ tay 140 động từ (React Native DOM)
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
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              showHelp
                ? "bg-orange-400 text-stone-950 border-orange-200"
                : "bg-[#2a211c] hover:bg-[#362a23] text-orange-200 border-orange-500/30"
            }`}
            title="Hướng dẫn điều khiển và luật chơi"
          >
            <HelpCircle className={`w-4 h-4 ${showHelp ? "text-stone-950" : "text-orange-300"}`} />
            <span className="hidden sm:inline">Hướng Dẫn</span>
          </button>

          <button
            type="button"
            onClick={reloadGame}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-[#2a211c] hover:bg-[#362a23] border border-amber-500/30 text-amber-100 text-xs font-bold transition-all hover:scale-105 cursor-pointer shrink-0"
            title="Làm mới game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-orange-400 hover:bg-orange-300 text-stone-950 text-xs font-black transition-all hover:scale-105 active:scale-95 shadow-md cursor-pointer whitespace-nowrap shrink-0"
            title={isFullscreen ? "Thu nhỏ màn hình" : "Phóng to toàn màn hình"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{isFullscreen ? "Thu nhỏ" : "Toàn màn hình"}</span>
          </button>
        </div>
      </div>

      {/* Quick Help Banner */}
      {showHelp && (
        <div className="bg-[#211915] border-b border-orange-500/35 p-4 text-xs sm:text-sm text-stone-100 space-y-3">
          <div className="flex items-center justify-between font-black text-orange-300 text-sm border-b border-stone-700/80 pb-2">
            <span className="flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-orange-400" /> HƯỚNG DẪN CHƠI CĂN PHÒNG HỖN LOẠN
            </span>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="text-stone-200 hover:text-white px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 cursor-pointer text-xs"
            >
              ✕ Đóng
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 bg-[#2b201b] rounded-xl border border-orange-800/50 space-y-1.5">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <Keyboard className="w-3.5 h-3.5" /> Điều khiển &amp; Phản xạ
              </div>
              <ul className="list-disc list-inside space-y-1 text-stone-200 text-xs">
                <li><strong className="text-emerald-300">← / A / J / Z</strong>: Tung chiêu <strong className="text-white">[が] Tự động từ</strong> (trạng thái tự nhiên).</li>
                <li><strong className="text-orange-300">→ / D / K / X</strong>: Tung chiêu <strong className="text-white">[を] Tha động từ</strong> (tác động trực tiếp).</li>
                <li><strong className="text-white">iPad / Điện thoại</strong>: Chạm trực tiếp vào đồ vật/thẻ nhiệm vụ trên phòng hoặc bấm 2 nút <strong className="text-white">[が] / [を]</strong> ở đáy màn hình.</li>
              </ul>
            </div>

            <div className="p-3 bg-[#2b201b] rounded-xl border border-orange-800/50 space-y-1.5">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5" /> 7 Chặng, 2 Chế Độ &amp; Boss Kanji
              </div>
              <ul className="list-disc list-inside space-y-1 text-stone-200 text-xs">
                <li>Lựa chọn <strong className="text-white">7 chặng</strong> (mỗi chặng 10 cặp) hoặc chế độ <strong className="text-white">Tổng hợp 70 cặp</strong> (140 động từ).</li>
                <li><strong className="text-white">Chế độ Phản xạ</strong> (chọn trợ từ) &amp; <strong className="text-white">Chế độ Đuôi từ</strong> (chọn cả trợ từ lẫn động từ phím 1/2).</li>
                <li>Trả lời đúng <strong className="text-amber-300">8 câu</strong> kích hoạt <strong className="text-white">Boss Chém Kanji</strong>: vuốt trái [が] hoặc phải [を] trong 10 giây!</li>
              </ul>
            </div>

            <div className="p-3 bg-[#2b201b] rounded-xl border border-orange-800/50 space-y-1.5">
              <div className="font-bold text-orange-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Sổ Tay 70 Cặp &amp; Ôn Lỗi Sai
              </div>
              <ul className="list-disc list-inside space-y-1 text-stone-200 text-xs">
                <li>Mở <strong className="text-white">📖 70 Cặp</strong> để tìm kiếm, lọc theo chặng/từ đã thuộc/từ hay sai và nghe phát âm tiếng Nhật chuẩn.</li>
                <li>Bấm nút <strong className="text-white">あ Furigana</strong> ở góc trên để bật/tắt phiên âm Hiragana khi cần tự kiểm tra Kanji.</li>
                <li>Cuối mỗi ván có bảng tổng kết những cặp động từ vừa nhầm kèm cặp đối ứng để ghi nhớ ngay.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Main Native React Stage (Zero <iframe>) */}
      <div
        className={`relative w-full overflow-hidden ${
          isFullscreen
            ? "flex-1 h-[calc(100dvh-42px)] sm:h-[calc(100dvh-54px)]"
            : "h-[70vh] sm:h-[78vh] min-h-[360px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[680px] max-h-[92dvh]"
        }`}
      >
        <NativeGameStage
          gameUrl={CHAOS_ROOM_SRC}
          reloadKey={reloadKey}
          backgroundColor="#181310"
          onExitGame={onGoBack}
        />
      </div>
    </div>
  );
}
