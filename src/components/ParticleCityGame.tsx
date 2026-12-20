import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Maximize2, Minimize2, RotateCcw, HelpCircle, Gamepad2, Compass, BookOpen, Map } from "lucide-react";
import { playSound } from "../utils/audio";
import { UserProgress } from "../types";
import NativeGameStage from "./NativeGameStage";

interface ParticleCityGameProps {
  onGoBack: () => void;
  progress?: UserProgress;
  updateProgress?: (updated: Partial<UserProgress>) => void;
}

const PARTICLE_CITY_SRC = `${import.meta.env.BASE_URL}assets/aistudio/th_nh_ph_tr_t_game_th_gi_i_m_luy_n_tr_t_ti_ng_nh_t_dd758160.html`;

export default function ParticleCityGame({ onGoBack }: ParticleCityGameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && (event.data.type === "EXIT_PARTICLE_CITY" || event.data.type === "EXIT_GAME")) {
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
      className={`flex flex-col bg-[#0f172a] text-white transition-all ${
        isFullscreen
          ? "fixed inset-0 z-50 p-0 overflow-hidden"
          : "w-full rounded-2xl border-2 sm:border-4 border-[#1A1A1A] shadow-[4px_4px_0px_#0284c7] sm:shadow-[8px_8px_0px_#0284c7] overflow-hidden"
      }`}
    >
      {/* Top Controls Header Bar */}
      <div className="flex items-center justify-between gap-2 sm:gap-3 px-2 sm:px-5 py-1.5 sm:py-2.5 bg-[#0b1324] border-b border-sky-500/30 shrink-0">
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
            <span className="text-xl sm:text-2xl shrink-0">🏙️</span>
            <div className="min-w-0">
              <h1 className="text-xs sm:text-base font-black text-sky-300 truncate tracking-wide">
                THÀNH PHỐ TRỢ TỪ · 助詞シティ
              </h1>
              <p className="hidden md:block text-[11px] text-amber-200/75 font-medium truncate">
                Thế giới mở 2.5D · 20 khu vực &amp; 128 nhiệm vụ luyện 9 trợ từ tiếng Nhật (React Native DOM)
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
                ? "bg-sky-400 text-slate-950 border-sky-200"
                : "bg-[#17233a] hover:bg-[#1e2d4b] text-sky-200 border-sky-500/30"
            }`}
            title="Hướng dẫn điều khiển và luật chơi"
          >
            <HelpCircle className={`w-4 h-4 ${showHelp ? "text-slate-950" : "text-sky-300"}`} />
            <span className="hidden sm:inline">Hướng Dẫn</span>
          </button>

          <button
            type="button"
            onClick={reloadGame}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-[#17233a] hover:bg-[#1e2d4b] border border-amber-500/30 text-amber-100 text-xs font-bold transition-all hover:scale-105 cursor-pointer shrink-0"
            title="Làm mới game"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-black transition-all hover:scale-105 active:scale-95 shadow-md cursor-pointer whitespace-nowrap shrink-0"
            title={isFullscreen ? "Thu nhỏ màn hình" : "Phóng to toàn màn hình"}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{isFullscreen ? "Thu nhỏ" : "Toàn màn hình"}</span>
          </button>
        </div>
      </div>

      {/* Quick Help Banner */}
      {showHelp && (
        <div className="bg-[#0d1729] border-b border-sky-500/35 p-4 text-xs sm:text-sm text-slate-100 space-y-3">
          <div className="flex items-center justify-between font-black text-sky-300 text-sm border-b border-slate-700/80 pb-2">
            <span className="flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-sky-400" /> HƯỚNG DẪN CHƠI THÀNH PHỐ TRỢ TỪ
            </span>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="text-slate-200 hover:text-white px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 cursor-pointer text-xs"
            >
              ✕ Đóng
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 bg-[#132038] rounded-xl border border-sky-800/50 space-y-1.5">
              <div className="font-bold text-amber-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" /> Di chuyển &amp; Tương tác
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-200 text-xs">
                <li><strong className="text-white">W A S D</strong> hoặc <strong className="text-white">Mũi tên</strong>: Đi bộ / lái xe quanh thành phố</li>
                <li><strong className="text-white">Space / Enter</strong>: Tương tác tại cửa tòa nhà; <strong className="text-white">V</strong>: Lên/xuống Siêu Xe; <strong className="text-white">M</strong>: Bản đồ lớn</li>
                <li><strong className="text-white">iPad / Điện thoại</strong>: Dùng Joystick góc trái, chạm bản đồ để tự di chuyển, nhấn <strong className="text-white">A</strong> để làm nhiệm vụ</li>
              </ul>
            </div>

            <div className="p-3 bg-[#132038] rounded-xl border border-sky-800/50 space-y-1.5">
              <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Luật 9 Trợ Từ &amp; Thử Thách Bom
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-200 text-xs">
                <li>Chinh phục 128 nhiệm vụ tại 20 địa điểm để luyện <strong className="text-white">は, が, を, に, で, へ, と, から, まで</strong>.</li>
                <li>Có thể lọc riêng các cặp dễ nhầm như <strong className="text-white">に vs で</strong>, <strong className="text-white">は vs が</strong>, <strong className="text-white">に/へ/を</strong>.</li>
                <li>Chọn đúng nhận thưởng Yên (<strong className="text-amber-300">¥</strong>) + nghe đọc câu tiếng Nhật; chọn sai bị bom rơi kèm giải thích ngữ pháp &amp; nút hồi sinh.</li>
              </ul>
            </div>

            <div className="p-3 bg-[#132038] rounded-xl border border-sky-800/50 space-y-1.5">
              <div className="font-bold text-sky-300 flex items-center gap-1.5">
                <Map className="w-3.5 h-3.5" /> Góc nhìn &amp; Tiện ích Thành phố
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-200 text-xs">
                <li>Chuyển góc nhìn camera (<strong className="text-white">Toàn cảnh / Siêu rộng / Toàn TP / Cận cảnh</strong>) hoặc lăn chuột để thu phóng kèm đường dẫn GPS.</li>
                <li>Mở <strong className="text-white">Sổ tay</strong> để tra nhanh 9 trợ từ hoặc <strong className="text-white">128 NV</strong> để dịch chuyển tới bất kỳ địa điểm nào.</li>
                <li>Tùy chỉnh chu kỳ <strong className="text-white">Ngày / Hoàng hôn / Đêm</strong>, thời tiết (Hoa anh đào, Mưa giông) và chế độ <strong className="text-white">Toàn màn hình</strong>.</li>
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
          gameUrl={PARTICLE_CITY_SRC}
          reloadKey={reloadKey}
          backgroundColor="#0f172a"
          onExitGame={onGoBack}
        />
      </div>
    </div>
  );
}
