import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  PanelLeft,
  Volume2,
  Presentation,
  Search,
  BookOpen,
  Image as ImageIcon,
  CheckCircle2,
  ArrowUpDown,
  Languages,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Sparkles,
  Lightbulb,
  ArrowRight,
  Play,
  Square,
  Eye,
  EyeOff,
  RotateCcw,
  X,
} from "lucide-react";
import {
  N5_SLIDE_LESSONS,
  type N5SlideLesson,
  type N5SlidePattern,
} from "../data/grammar/n5SlideData";

interface GrammarN5SlideViewProps {
  currentLesson: number;
  onLessonChange?: (lessonId: number) => void;
  lessons?: N5SlideLesson[];
  levelBadge?: string;
  imageFolder?: string;
  imageExt?: string;
}

const SLIDE_TABS = [
  { id: 0, label: "1. Lý thuyết & Cách chia", icon: BookOpen },
  { id: 1, label: "2. 8 Ví dụ minh họa", icon: ImageIcon },
  { id: 2, label: "3. Trắc nghiệm (5)", icon: CheckCircle2 },
  { id: 3, label: "4. Sắp xếp câu (5)", icon: ArrowUpDown },
  { id: 4, label: "5. Dịch ngắn gọn (5)", icon: Languages },
] as const;

const RUBY_REGEX = /([一-龯々ヶ0-9０-９a-zA-Z]+)\[([^\]]+)\]/g;

/**
 * Safely renders Japanese text with Kanji-only Furigana (<ruby><rt>) from `漢字[ふりがな]` syntax.
 * Never injects raw HTML.
 */
function SlideRuby({
  text,
  showFurigana,
  onDark = false,
}: {
  text: string;
  showFurigana: boolean;
  onDark?: boolean;
}) {
  const parts = useMemo(() => {
    if (!text) return [];
    const nodes: Array<{ type: "text"; value: string } | { type: "ruby"; base: string; rt: string }> = [];
    let lastIndex = 0;
    const regex = new RegExp(RUBY_REGEX.source, "g");
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        nodes.push({ type: "text", value: text.slice(lastIndex, match.index) });
      }
      nodes.push({ type: "ruby", base: match[1], rt: match[2] });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      nodes.push({ type: "text", value: text.slice(lastIndex) });
    }
    return nodes;
  }, [text]);

  return (
    <>
      {parts.map((part, idx) =>
        part.type === "text" ? (
          <React.Fragment key={idx}>{part.value}</React.Fragment>
        ) : (
          <ruby key={idx} className="[ruby-align:center] [ruby-position:over]">
            {part.base}
            {showFurigana && (
              <rt
                className={`text-[0.56em] font-medium tracking-[0.02em] select-none ${
                  onDark
                    ? "text-indigo-200"
                    : "text-indigo-500 dark:text-indigo-300"
                }`}
              >
                {part.rt}
              </rt>
            )}
          </ruby>
        )
      )}
    </>
  );
}

/**
 * Converts `私[わたし]は 学生[がくせい]です。` into clean kana for accurate Japanese TTS.
 */
function toKanaSpeech(text: string): string {
  if (!text) return "";
  return String(text)
    .replace(new RegExp(RUBY_REGEX.source, "g"), "$2")
    .replace(/（　）/g, "、なに、")
    .replace(/＿＿＿/g, "、なに、")
    .replace(/\([^)]*\)/g, "")
    .replace(/→/g, "、");
}

/**
 * Deterministic shuffle for sentence-ordering tiles so order is stable across renders.
 */
function getDeterministicShuffle(key: string, length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  let seed = 0;
  for (let i = 0; i < key.length; i++) {
    seed = (seed * 31 + key.charCodeAt(i)) % 9973;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (length > 1 && arr.every((v, idx) => v === idx)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

function SlideImage({
  imgKey,
  alt,
  imageFolder,
  imageExt,
  className = "",
}: {
  imgKey: string;
  alt: string;
  imageFolder: string;
  imageExt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imgKey, imageFolder, imageExt]);

  if (failed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-rose-50 dark:from-slate-800 dark:to-slate-900 p-4 text-center ${className}`}
      >
        <ImageIcon className="w-8 h-8 text-indigo-300 dark:text-slate-600 mb-1.5" />
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {alt}
        </span>
      </div>
    );
  }

  const spriteMatch = imgKey.match(/^l(\d+)_(\d+)_(\d+)$/);
  if (spriteMatch) {
    const lessonNum = Number(spriteMatch[1]);
    const row = Math.max(0, Number(spriteMatch[2]) - 1);
    const col = Math.max(0, Number(spriteMatch[3]) - 1);
    const cols = 8;
    const rows = 4;

    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={`${import.meta.env.BASE_URL}assets/${imageFolder}/lesson_${lessonNum}.webp`}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          style={{
            width: `${cols * 100}%`,
            height: `${rows * 100}%`,
            maxWidth: "none",
            maxHeight: "none",
            transform: `translate3d(-${(col / cols) * 100}%, -${(row / rows) * 100}%, 0)`,
          }}
          className="block object-fill select-none pointer-events-none"
        />
      </div>
    );
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/${imageFolder}/${imgKey}.${imageExt}`}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function GrammarN5SlideView({
  currentLesson,
  onLessonChange,
  lessons = N5_SLIDE_LESSONS,
  levelBadge = "N5",
  imageFolder = "n5-grammar-slides",
  imageExt = "jpg",
}: GrammarN5SlideViewProps) {
  const initialLessonIdx = Math.max(
    0,
    lessons.findIndex((l) => l.id === currentLesson)
  );

  const [lessonIdx, setLessonIdx] = useState<number>(initialLessonIdx);
  const [patternIdx, setPatternIdx] = useState<number>(0);
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [showFurigana, setShowFurigana] = useState<boolean>(true);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [exampleView, setExampleView] = useState<"grid" | "spotlight">("grid");
  const [spotlightIdx, setSpotlightIdx] = useState<number>(0);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const [presentMode, setPresentMode] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [playAllActive, setPlayAllActive] = useState<boolean>(false);

  // Exercise states
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [orderPicks, setOrderPicks] = useState<Record<string, number[]>>({});
  const [orderChecked, setOrderChecked] = useState<Record<string, boolean>>({});
  const [transHints, setTransHints] = useState<Record<string, boolean>>({});
  const [transAnswers, setTransAnswers] = useState<Record<string, boolean>>({});
  const [transInputs, setTransInputs] = useState<Record<string, string>>({});

  // Toast state
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Refs for TTS & scroll
  const jpVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const playAllActiveRef = useRef<boolean>(false);
  const playAllTimeoutRef = useRef<number | null>(null);
  const speechRateRef = useRef<number>(speechRate);
  const exampleViewRef = useRef<"grid" | "spotlight">(exampleView);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  speechRateRef.current = speechRate;
  exampleViewRef.current = exampleView;

  // Keep synced when parent lesson prop changes externally
  useEffect(() => {
    const idx = lessons.findIndex((l) => l.id === currentLesson);
    if (idx !== -1 && idx !== lessonIdx) {
      setLessonIdx(idx);
      setPatternIdx(0);
      setSlideIdx(0);
      setSpotlightIdx(0);
    }
  }, [currentLesson, lessons]);

  const currentSlideLesson: N5SlideLesson = lessons[lessonIdx] || lessons[0];
  const currentPattern: N5SlidePattern =
    currentSlideLesson.patterns[patternIdx] || currentSlideLesson.patterns[0];

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2400);
  }, []);

  // Load Japanese TTS voice
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      jpVoiceRef.current =
        voices.find(
          (v) =>
            v.lang === "ja-JP" &&
            /Google|Kyoko|O-Ren|Nanami|Haruka|Otoya|Keita/i.test(v.name)
        ) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ja")) ||
        null;
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
      if (playAllTimeoutRef.current) window.clearTimeout(playAllTimeoutRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const stopSpeech = useCallback(() => {
    playAllActiveRef.current = false;
    setPlayAllActive(false);
    setPlayingKey(null);
    if (playAllTimeoutRef.current) {
      window.clearTimeout(playAllTimeoutRef.current);
      playAllTimeoutRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakJapanese = useCallback(
    (rawText: string, key?: string | null, onDone?: () => void) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        showToast("Trình duyệt hiện tại không hỗ trợ đọc giọng nói tự động.");
        onDone?.();
        return;
      }
      window.speechSynthesis.cancel();
      const kana = toKanaSpeech(rawText);
      const utter = new SpeechSynthesisUtterance(kana);
      utter.lang = "ja-JP";
      utter.rate = speechRateRef.current;
      if (jpVoiceRef.current) utter.voice = jpVoiceRef.current;

      setPlayingKey(key || null);
      utter.onend = () => {
        setPlayingKey((prev) => (prev === key ? null : prev));
        onDone?.();
      };
      utter.onerror = () => {
        setPlayingKey(null);
        onDone?.();
      };
      window.speechSynthesis.speak(utter);
    },
    [showToast]
  );

  const handlePlayAllExamples = useCallback(() => {
    if (playAllActiveRef.current) {
      stopSpeech();
      return;
    }
    playAllActiveRef.current = true;
    setPlayAllActive(true);
    let idx = 0;
    const examples = currentPattern.examples;
    const pid = currentPattern.id;

    const next = () => {
      if (!playAllActiveRef.current || idx >= examples.length) {
        playAllActiveRef.current = false;
        setPlayAllActive(false);
        setPlayingKey(null);
        return;
      }
      if (exampleViewRef.current === "spotlight") {
        setSpotlightIdx(idx);
      }
      const ex = examples[idx];
      const key = `ex-${pid}-${idx}`;
      idx++;
      speakJapanese(ex[0], key, () => {
        if (playAllActiveRef.current) {
          playAllTimeoutRef.current = window.setTimeout(next, 450);
        }
      });
    };
    next();
  }, [currentPattern, speakJapanese, stopSpeech]);

  const scrollViewportTop = useCallback(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
    }
  }, []);

  const selectLesson = useCallback(
    (idx: number) => {
      stopSpeech();
      setLessonIdx(idx);
      setPatternIdx(0);
      setSlideIdx(0);
      setSpotlightIdx(0);
      onLessonChange?.(lessons[idx].id);
      if (typeof window !== "undefined" && window.innerWidth < 1024) {
        setSidebarOpen(false);
      }
      scrollViewportTop();
    },
    [lessons, onLessonChange, scrollViewportTop, stopSpeech]
  );

  const selectPattern = useCallback(
    (idx: number) => {
      stopSpeech();
      setPatternIdx(idx);
      setSlideIdx(0);
      setSpotlightIdx(0);
      scrollViewportTop();
    },
    [scrollViewportTop, stopSpeech]
  );

  const selectSlide = useCallback(
    (idx: number) => {
      stopSpeech();
      setSlideIdx(idx);
      scrollViewportTop();
    },
    [scrollViewportTop, stopSpeech]
  );

  const goNextSlide = useCallback(() => {
    stopSpeech();
    if (slideIdx < 4) {
      setSlideIdx((s) => s + 1);
    } else if (patternIdx < currentSlideLesson.patterns.length - 1) {
      setPatternIdx((p) => p + 1);
      setSlideIdx(0);
      setSpotlightIdx(0);
    } else if (lessonIdx < lessons.length - 1) {
      const nextIdx = lessonIdx + 1;
      setLessonIdx(nextIdx);
      setPatternIdx(0);
      setSlideIdx(0);
      setSpotlightIdx(0);
      onLessonChange?.(lessons[nextIdx].id);
    }
    scrollViewportTop();
  }, [currentSlideLesson.patterns.length, lessonIdx, lessons, onLessonChange, patternIdx, scrollViewportTop, slideIdx, stopSpeech]);

  const goPrevSlide = useCallback(() => {
    stopSpeech();
    if (slideIdx > 0) {
      setSlideIdx((s) => s - 1);
    } else if (patternIdx > 0) {
      setPatternIdx((p) => p - 1);
      setSlideIdx(4);
      setSpotlightIdx(0);
    } else if (lessonIdx > 0) {
      const prevIdx = lessonIdx - 1;
      setLessonIdx(prevIdx);
      setPatternIdx(lessons[prevIdx].patterns.length - 1);
      setSlideIdx(4);
      setSpotlightIdx(0);
      onLessonChange?.(lessons[prevIdx].id);
    }
    scrollViewportTop();
  }, [lessonIdx, lessons, onLessonChange, patternIdx, scrollViewportTop, slideIdx, stopSpeech]);

  // Keyboard navigation (ArrowLeft / ArrowRight / Escape for presentation mode)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrevSlide();
      } else if (e.key === "Escape" && presentMode) {
        setPresentMode(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNextSlide, goPrevSlide, presentMode]);

  // Filtered lessons for sidebar
  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons.map((les, idx) => ({ les, idx })).filter(({ les }) => {
      if (!q) return true;
      return (
        `bài ${les.id}`.includes(q) ||
        String(les.id) === q ||
        les.title.toLowerCase().includes(q) ||
        les.patterns.some(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.meaning.toLowerCase().includes(q)
        )
      );
    });
  }, [lessons, searchQuery]);

  // MCQ score for current pattern
  const mcqStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    currentPattern.mcq.forEach((q, idx) => {
      const k = `${currentPattern.id}-${idx}`;
      if (mcqAnswers[k] !== undefined) {
        answered++;
        if (mcqAnswers[k] === q[2]) correct++;
      }
    });
    return { answered, correct };
  }, [currentPattern, mcqAnswers]);

  const isFirst = lessonIdx === 0 && patternIdx === 0 && slideIdx === 0;
  const isLast =
    lessonIdx === lessons.length - 1 &&
    patternIdx === currentSlideLesson.patterns.length - 1 &&
    slideIdx === 4;

  const showSide = sidebarOpen && !presentMode;
  const allTransShown = currentPattern.translate.every(
    (_, idx) => !!transAnswers[`${currentPattern.id}-${idx}`]
  );

  return (
    <div
      className={
        presentMode
          ? "fixed inset-0 z-50 flex flex-col bg-[#faf8f5] dark:bg-[#14121b] text-slate-800 dark:text-[#F5EEDB] overflow-hidden"
          : "flex flex-col bg-[#faf8f5] dark:bg-[#14121b] text-slate-800 dark:text-[#F5EEDB] rounded-3xl border-2 border-[#1A1A1A] dark:border-[#3A3142] shadow-[4px_4px_0px_#1A1A1A] dark:shadow-none overflow-hidden min-h-[760px] lg:h-[calc(100vh-140px)] relative"
      }
      style={{
        fontFamily:
          '"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',
      }}
    >
      {/* Top Classroom Toolbar */}
      <header className="bg-white dark:bg-[#1d1928] border-b border-slate-200 dark:border-[#3A3142] px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 shrink-0 z-30 shadow-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (presentMode) setPresentMode(false);
              setSidebarOpen((v) => !v);
            }}
            title="Mở/Đóng danh sách 25 bài"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-indigo-700 transition cursor-pointer shrink-0"
          >
            <PanelLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1b254b] text-white font-bold text-sm shrink-0">
              {levelBadge}
            </span>
            <div className="min-w-0">
              <h2 className="font-bold text-[#1b254b] dark:text-[#F5EEDB] text-sm sm:text-base truncate leading-tight">
                <SlideRuby text={currentSlideLesson.jp} showFurigana={showFurigana} /> — Bài{" "}
                {currentSlideLesson.id}: {currentSlideLesson.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                Mẫu {patternIdx + 1}/{currentSlideLesson.patterns.length}:{" "}
                <SlideRuby text={currentPattern.name} showFurigana={showFurigana} />
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setShowFurigana((prev) => {
                const next = !prev;
                showToast(
                  next
                    ? "Đã BẬT hiển thị Furigana"
                    : "Đã TẮT Furigana (chế độ kiểm tra đọc Kanji)"
                );
                return next;
              });
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer whitespace-nowrap shrink-0 ${
              showFurigana
                ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-200 border-indigo-200 dark:border-indigo-700 hover:bg-indigo-100"
                : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-200"
            }`}
          >
            <span>ふりがな:</span>
            <span>{showFurigana ? "BẬT" : "TẮT"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSpeechRate((prev) => {
                const next = prev === 1.0 ? 0.75 : 1.0;
                showToast(
                  next === 1.0
                    ? "Tốc độ đọc: Bình thường (1.0x)"
                    : `Tốc độ đọc: Chậm cho ${levelBadge} (0.75x)`
                );
                return next;
              });
            }}
            title="Đổi tốc độ đọc tiếng Nhật"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#252033] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10 transition cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
          >
            <Volume2 className="w-3.5 h-3.5 text-rose-500" />
            <span>{speechRate === 1.0 ? "1.0x" : "0.75x (Chậm)"}</span>
          </button>

          <button
            type="button"
            onClick={() => setPresentMode((v) => !v)}
            title="Chế độ trình chiếu lớp học"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1b254b] text-white hover:bg-indigo-900 transition cursor-pointer whitespace-nowrap shrink-0"
          >
            {presentMode ? (
              <X className="w-3.5 h-3.5" />
            ) : (
              <Presentation className="w-3.5 h-3.5" />
            )}
            <span>{presentMode ? "Thoát trình chiếu" : "Trình chiếu"}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 min-h-0 relative overflow-hidden">
        {/* Mobile Sidebar Backdrop */}
        {showSide && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-slate-900/40 z-20 lg:hidden"
          />
        )}

        {/* Left Sidebar: 25 Lessons */}
        {showSide && (
          <aside className="w-72 bg-white dark:bg-[#1b1726] border-r border-slate-200 dark:border-[#3A3142] flex flex-col shrink-0 z-20 absolute lg:static inset-y-0 left-0 shadow-lg lg:shadow-none">
            <div className="p-3 border-b border-slate-100 dark:border-[#3A3142]">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm bài hoặc mẫu ngữ pháp..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-[#252033] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1 tabular-nums">
                <span>
                  Trọn bộ <strong className="text-slate-700 dark:text-slate-200">25 bài</strong> ·{" "}
                  <strong className="text-slate-700 dark:text-slate-200">100 mẫu</strong>
                </span>
                <span className="text-indigo-600 dark:text-indigo-300 font-semibold">
                  Bài {lessonIdx + 1}/25
                </span>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredLessons.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-400">
                  Không tìm thấy bài hoặc mẫu phù hợp.
                </div>
              ) : (
                filteredLessons.map(({ les, idx }) => {
                  const active = idx === lessonIdx;
                  return (
                    <button
                      key={les.id}
                      type="button"
                      onClick={() => selectLesson(idx)}
                      className={`w-full text-left px-2.5 py-2 rounded-xl transition flex items-start gap-2.5 border cursor-pointer ${
                        active
                          ? "bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-700 text-indigo-900 dark:text-indigo-100 shadow-sm"
                          : "bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums ${
                          active
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {les.id}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold truncate leading-relaxed">
                          <SlideRuby text={les.jp} showFurigana={showFurigana} /> · Bài {les.id}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {les.title}
                        </div>
                        <div className="text-[10px] text-indigo-500 dark:text-indigo-300 mt-0.5">
                          {les.patterns.length} mẫu ngữ pháp
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </nav>
          </aside>
        )}

        {/* Main Slide Stage */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Pattern Selector Bar + 5 Slide Tabs */}
          <div className="bg-white/95 dark:bg-[#1d1928]/95 backdrop-blur border-b border-slate-200 dark:border-[#3A3142] px-3 sm:px-6 pt-2.5 pb-2 shrink-0 space-y-2">
            {/* Patterns in current lesson */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {currentSlideLesson.patterns.map((p, idx) => {
                const active = idx === patternIdx;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectPattern(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition border cursor-pointer leading-relaxed ${
                      active
                        ? "bg-[#1b254b] text-white border-[#1b254b] shadow-sm"
                        : "bg-slate-50 dark:bg-[#252033] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-700 dark:hover:text-indigo-200"
                    }`}
                  >
                    <span className="opacity-75 mr-1">Mẫu {idx + 1}:</span>
                    <SlideRuby text={p.name} showFurigana={showFurigana} onDark={active} />
                  </button>
                );
              })}
            </div>

            {/* 5 Slide Tabs */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1 overflow-x-auto">
                {SLIDE_TABS.map((t) => {
                  const active = t.id === slideIdx;
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => selectSlide(t.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                        active
                          ? "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-200 ring-1 ring-rose-200 dark:ring-rose-800"
                          : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Slide {slideIdx + 1} / 5
                </span>
                <span className="text-slate-300 dark:text-slate-600">|</span>
                <span>
                  Phím{" "}
                  <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[10px]">
                    ←
                  </kbd>{" "}
                  <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[10px]">
                    →
                  </kbd>
                </span>
              </div>
            </div>
          </div>

          {/* Slide Content Scroll Area */}
          <div ref={viewportRef} className="flex-1 overflow-y-auto p-3 sm:p-6">
            <div
              key={`${currentPattern.id}-${slideIdx}`}
              className="max-w-5xl mx-auto animate-in fade-in duration-200"
            >
              {/* ================= SLIDE 1: THEORY & CONJUGATION ================= */}
              {slideIdx === 0 && (
                <div className="space-y-5">
                  {/* Hero Formula Slide Card */}
                  <div className="bg-gradient-to-br from-[#1b254b] via-[#26356b] to-[#314280] text-white rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden">
                    <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                      <span className="text-xs font-semibold tracking-wide text-indigo-100 leading-relaxed">
                        <SlideRuby
                          text={currentSlideLesson.jp}
                          showFurigana={showFurigana}
                          onDark
                        />{" "}
                        · Bài {currentSlideLesson.id} · Mẫu {patternIdx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          playAllActiveRef.current = false;
                          setPlayAllActive(false);
                          speakJapanese(currentPattern.name, `hero-${currentPattern.id}`);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold transition shadow cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Nghe mẫu câu</span>
                      </button>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-4 leading-[2.05]">
                      <SlideRuby
                        text={currentPattern.name}
                        showFurigana={showFurigana}
                        onDark
                      />
                    </h3>

                    <div className="bg-white/10 border border-white/20 rounded-xl p-4 backdrop-blur-sm">
                      <div className="text-[11px] uppercase tracking-wider text-indigo-200 font-semibold mb-1">
                        Công thức chuẩn
                      </div>
                      <div className="text-lg sm:text-xl font-bold text-amber-200 leading-[2.05]">
                        <SlideRuby
                          text={currentPattern.formula}
                          showFurigana={showFurigana}
                          onDark
                        />
                      </div>
                    </div>
                  </div>

                  {/* 3-Card Structured Breakdown */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Conjugation */}
                    <div className="lg:col-span-2 bg-white dark:bg-[#1e1a2a] rounded-2xl border border-slate-200 dark:border-[#3A3142] p-5 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
                          <GitBranch className="w-4 h-4" />
                        </span>
                        <h4 className="font-bold text-[#1b254b] dark:text-[#F5EEDB] text-base">
                          Cách chia mẫu chi tiết
                        </h4>
                      </div>
                      <ul className="space-y-2.5">
                        {currentPattern.conjugation.map((rule, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 leading-[1.9]"
                          >
                            <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-900/70 text-indigo-700 dark:text-indigo-200 font-bold text-xs flex items-center justify-center shrink-0 mt-1.5 tabular-nums">
                              {i + 1}
                            </span>
                            <span>
                              <SlideRuby text={rule} showFurigana={showFurigana} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Meaning & Usage */}
                    <div className="space-y-4">
                      <div className="bg-rose-50/70 dark:bg-rose-950/30 rounded-2xl border border-rose-200 dark:border-rose-900/60 p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                          <h4 className="font-bold text-rose-900 dark:text-rose-200 text-sm tracking-wide">
                            Ý nghĩa ngắn gọn
                          </h4>
                        </div>
                        <p className="text-base font-bold text-rose-950 dark:text-rose-100 leading-snug">
                          {currentPattern.meaning}
                        </p>
                      </div>

                      <div className="bg-amber-50/70 dark:bg-amber-950/30 rounded-2xl border border-amber-200 dark:border-amber-900/60 p-5 shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                          <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          <h4 className="font-bold text-amber-900 dark:text-amber-200 text-sm tracking-wide">
                            Cách sử dụng & Lưu ý
                          </h4>
                        </div>
                        <p className="text-sm text-amber-950 dark:text-amber-100 leading-[1.9]">
                          <SlideRuby
                            text={currentPattern.usage}
                            showFurigana={showFurigana}
                          />
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick CTA to Examples */}
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => selectSlide(1)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-sm transition cursor-pointer whitespace-nowrap"
                    >
                      <span>Chuyển sang 8 Câu ví dụ minh họa</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* ================= SLIDE 2: 8 ILLUSTRATED EXAMPLES ================= */}
              {slideIdx === 1 && (
                <div>
                  {/* Controls bar */}
                  <div className="flex items-center justify-between gap-2 flex-wrap mb-4 bg-white dark:bg-[#1e1a2a] p-3 rounded-xl border border-slate-200 dark:border-[#3A3142] shadow-sm">
                    <div>
                      <h3 className="font-bold text-[#1b254b] dark:text-[#F5EEDB] text-sm sm:text-base">
                        8 Câu ví dụ minh họa + Phát âm tiếng Nhật
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Bấm biểu tượng loa trên mỗi thẻ để nghe phát âm chuẩn có Furigana.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={handlePlayAllExamples}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                          playAllActive
                            ? "bg-rose-600 text-white hover:bg-rose-700"
                            : "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-200 border border-rose-200 dark:border-rose-800 hover:bg-rose-100"
                        }`}
                      >
                        {playAllActive ? (
                          <Square className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5" />
                        )}
                        <span>{playAllActive ? "Dừng đọc" : "Đọc cả 8 câu"}</span>
                      </button>

                      <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-50 dark:bg-[#252033]">
                        <button
                          type="button"
                          onClick={() => setExampleView("grid")}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                            exampleView === "grid"
                              ? "bg-white dark:bg-[#1b254b] text-indigo-700 dark:text-white shadow-sm"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          Lưới 8 thẻ
                        </button>
                        <button
                          type="button"
                          onClick={() => setExampleView("spotlight")}
                          className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                            exampleView === "spotlight"
                              ? "bg-white dark:bg-[#1b254b] text-indigo-700 dark:text-white shadow-sm"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          Chiếu từng câu
                        </button>
                      </div>
                    </div>
                  </div>

                  {exampleView === "spotlight" ? (
                    (() => {
                      const idx = Math.max(
                        0,
                        Math.min(spotlightIdx, currentPattern.examples.length - 1)
                      );
                      const ex = currentPattern.examples[idx];
                      const key = `ex-${currentPattern.id}-${idx}`;
                      const isSpeaking = playingKey === key;
                      return (
                        <div
                          className={`bg-white dark:bg-[#1e1a2a] rounded-2xl border-2 overflow-hidden shadow-md transition ${
                            isSpeaking
                              ? "border-[#e05a6d] ring-4 ring-[#e05a6d]/25"
                              : "border-slate-200 dark:border-[#3A3142]"
                          }`}
                        >
                          <div className="grid grid-cols-1 md:grid-cols-2">
                            <div className="relative bg-slate-100 dark:bg-slate-900 aspect-[4/3] overflow-hidden self-center w-full">
                              <SlideImage
                                imgKey={ex[2]}
                                alt={ex[3]}
                                imageFolder={imageFolder}
                                imageExt={imageExt}
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-white/95 dark:bg-slate-900/90 backdrop-blur text-xs font-bold text-[#1b254b] dark:text-slate-100 shadow tabular-nums">
                                Ví dụ {idx + 1} / {currentPattern.examples.length} · {ex[3]}
                              </span>
                            </div>

                            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                              <div className="space-y-4">
                                <div className="text-2xl sm:text-3xl font-bold text-[#1b254b] dark:text-[#F5EEDB] leading-[2.05]">
                                  <SlideRuby text={ex[0]} showFurigana={showFurigana} />
                                </div>
                                <div className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium pt-3 border-t border-slate-100 dark:border-slate-800">
                                  {ex[1]}
                                </div>
                              </div>

                              <div className="flex items-center justify-between gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                                <button
                                  type="button"
                                  onClick={() => {
                                    playAllActiveRef.current = false;
                                    setPlayAllActive(false);
                                    speakJapanese(ex[0], key);
                                  }}
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition shadow cursor-pointer whitespace-nowrap"
                                >
                                  <Volume2 className="w-4 h-4" />
                                  <span>Phát âm câu này</span>
                                </button>

                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    disabled={idx === 0}
                                    onClick={() => {
                                      stopSpeech();
                                      setSpotlightIdx((i) => Math.max(0, i - 1));
                                    }}
                                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                                  >
                                    <ChevronLeft className="w-4 h-4" />
                                  </button>
                                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 px-2 tabular-nums">
                                    {idx + 1}/{currentPattern.examples.length}
                                  </span>
                                  <button
                                    type="button"
                                    disabled={idx === currentPattern.examples.length - 1}
                                    onClick={() => {
                                      stopSpeech();
                                      setSpotlightIdx((i) =>
                                        Math.min(currentPattern.examples.length - 1, i + 1)
                                      );
                                    }}
                                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                                  >
                                    <ChevronRight className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                      {currentPattern.examples.map((ex, i) => {
                        const key = `ex-${currentPattern.id}-${i}`;
                        const isSpeaking = playingKey === key;
                        return (
                          <div
                            key={key}
                            className={`bg-white dark:bg-[#1e1a2a] rounded-2xl border overflow-hidden shadow-sm hover:shadow-md transition flex flex-col ${
                              isSpeaking
                                ? "border-[#e05a6d] ring-3 ring-[#e05a6d]/30"
                                : "border-slate-200 dark:border-[#3A3142]"
                            }`}
                          >
                            <div className="relative aspect-[4/3] bg-slate-100 dark:bg-slate-900 overflow-hidden">
                              <SlideImage
                                imgKey={ex[2]}
                                alt={ex[3]}
                                imageFolder={imageFolder}
                                imageExt={imageExt}
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-white/92 dark:bg-slate-900/90 text-[11px] font-bold text-[#1b254b] dark:text-slate-100 shadow-sm max-w-[calc(100%-1rem)] truncate">
                                {i + 1}. {ex[3]}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  playAllActiveRef.current = false;
                                  setPlayAllActive(false);
                                  speakJapanese(ex[0], key);
                                }}
                                title="Nghe phát âm"
                                className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-md transition cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                              <div className="text-sm sm:text-base font-bold text-[#1b254b] dark:text-[#F5EEDB] leading-[2.05]">
                                <SlideRuby text={ex[0]} showFurigana={showFurigana} />
                              </div>
                              <div className="text-xs text-slate-600 dark:text-slate-300 pt-1.5 border-t border-slate-100 dark:border-slate-800">
                                {ex[1]}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* ================= SLIDE 3: MCQ (5 QUESTIONS) ================= */}
              {slideIdx === 2 && (
                <div className="space-y-4">
                  <div className="bg-white dark:bg-[#1e1a2a] p-3.5 rounded-xl border border-slate-200 dark:border-[#3A3142] shadow-sm flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="font-bold text-[#1b254b] dark:text-[#F5EEDB] text-sm sm:text-base">
                        Bài tập Trắc nghiệm ({currentPattern.mcq.length} câu)
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        Chọn đáp án đúng nhất cho mẫu{" "}
                        <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                          <SlideRuby text={currentPattern.name} showFurigana={showFurigana} />
                        </span>
                        .
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          mcqStats.answered === currentPattern.mcq.length
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-indigo-700 dark:text-indigo-300"
                        }`}
                      >
                        Điểm: {mcqStats.correct} / {currentPattern.mcq.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setMcqAnswers((prev) => {
                            const next = { ...prev };
                            currentPattern.mcq.forEach(
                              (_, idx) => delete next[`${currentPattern.id}-${idx}`]
                            );
                            return next;
                          });
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Làm lại</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {currentPattern.mcq.map((q, qIdx) => {
                      const k = `${currentPattern.id}-${qIdx}`;
                      const picked = mcqAnswers[k];
                      const hasPicked = picked !== undefined;
                      const isRight = picked === q[2];
                      const labels = ["A", "B", "C", "D"];
                      return (
                        <div
                          key={k}
                          className="bg-white dark:bg-[#1e1a2a] rounded-2xl border border-slate-200 dark:border-[#3A3142] p-4 sm:p-5 shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="text-base font-bold text-[#1b254b] dark:text-[#F5EEDB] leading-[2.05]">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/70 text-indigo-700 dark:text-indigo-200 text-xs font-bold mr-2 tabular-nums">
                                {qIdx + 1}
                              </span>
                              <SlideRuby text={q[0]} showFurigana={showFurigana} />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q[1].map((opt, oIdx) => {
                              let cls =
                                "bg-slate-50 dark:bg-[#252033] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:border-indigo-300";
                              if (hasPicked) {
                                if (oIdx === q[2]) {
                                  cls =
                                    "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold";
                                } else if (oIdx === picked) {
                                  cls =
                                    "bg-rose-50 dark:bg-rose-950/50 border-rose-400 text-rose-900 dark:text-rose-200";
                                } else {
                                  cls =
                                    "bg-slate-50 dark:bg-[#221d2e] border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500";
                                }
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() =>
                                    setMcqAnswers((prev) => ({ ...prev, [k]: oIdx }))
                                  }
                                  className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center gap-2.5 cursor-pointer ${cls}`}
                                >
                                  <span className="w-6 h-6 rounded-md bg-white dark:bg-[#1b1726] border border-current/20 text-xs font-bold flex items-center justify-center shrink-0">
                                    {labels[oIdx]}
                                  </span>
                                  <span className="leading-[1.9]">
                                    <SlideRuby text={opt} showFurigana={showFurigana} />
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {hasPicked && (
                            <div
                              className={`mt-3 p-3 rounded-xl text-xs leading-relaxed border ${
                                isRight
                                  ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800"
                                  : "bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border-rose-200 dark:border-rose-800"
                              }`}
                            >
                              <strong>{isRight ? "Chính xác!" : "Chưa đúng."}</strong> {q[3]}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ================= SLIDE 4: SENTENCE ORDERING (5 QUESTIONS) ================= */}
              {slideIdx === 3 && (
                <div className="space-y-4">
                  <div className="bg-white dark:bg-[#1e1a2a] p-3.5 rounded-xl border border-slate-200 dark:border-[#3A3142] shadow-sm flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="font-bold text-[#1b254b] dark:text-[#F5EEDB] text-sm sm:text-base">
                        Bài tập Sắp xếp câu ({currentPattern.order.length} câu)
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Bấm lần lượt các mảnh từ để ghép thành câu tiếng Nhật đúng ngữ pháp.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderPicks((prev) => {
                          const next = { ...prev };
                          currentPattern.order.forEach((_, idx) => {
                            next[`${currentPattern.id}-${idx}`] = [];
                          });
                          return next;
                        });
                        setOrderChecked((prev) => {
                          const next = { ...prev };
                          currentPattern.order.forEach((_, idx) => {
                            next[`${currentPattern.id}-${idx}`] = false;
                          });
                          return next;
                        });
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Làm lại tất cả</span>
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {currentPattern.order.map((item, qIdx) => {
                      const k = `${currentPattern.id}-${qIdx}`;
                      const chunks = item[1];
                      const shuf = getDeterministicShuffle(k, chunks.length);
                      const picks = orderPicks[k] || [];
                      const checked = !!orderChecked[k];
                      const fullCorrect = chunks.join(" ");
                      const userBuilt = picks.map((idx) => chunks[idx]).join(" ");
                      const isExact =
                        picks.length === chunks.length && userBuilt === fullCorrect;

                      return (
                        <div
                          key={k}
                          className="bg-white dark:bg-[#1e1a2a] rounded-2xl border border-slate-200 dark:border-[#3A3142] p-4 sm:p-5 shadow-sm"
                        >
                          <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                            <div className="text-sm font-bold text-[#1b254b] dark:text-[#F5EEDB]">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 text-xs font-bold mr-2 tabular-nums">
                                {qIdx + 1}
                              </span>
                              {item[0]}
                            </div>
                            <button
                              type="button"
                              onClick={() => speakJapanese(fullCorrect, `order-${k}`)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 hover:text-rose-700 dark:hover:text-rose-300 text-xs font-semibold text-slate-600 dark:text-slate-300 transition cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Nghe đáp án</span>
                            </button>
                          </div>

                          {/* Answer Tray */}
                          <div
                            className={`min-h-[52px] p-2.5 rounded-xl border-2 border-dashed flex flex-wrap gap-2 items-center mb-3 ${
                              checked
                                ? isExact
                                  ? "border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30"
                                  : "border-rose-400 bg-rose-50/50 dark:bg-rose-950/30"
                                : "border-indigo-200 dark:border-indigo-800 bg-indigo-50/30 dark:bg-indigo-950/20"
                            }`}
                          >
                            {picks.length === 0 ? (
                              <span className="text-xs text-slate-400 px-1">
                                Bấm các mảnh từ bên dưới để xếp câu...
                              </span>
                            ) : (
                              picks.map((chunkIdx, pos) => (
                                <button
                                  key={`${chunkIdx}-${pos}`}
                                  type="button"
                                  onClick={() => {
                                    setOrderPicks((prev) => {
                                      const cur = [...(prev[k] || [])];
                                      cur.splice(pos, 1);
                                      return { ...prev, [k]: cur };
                                    });
                                    setOrderChecked((prev) => ({ ...prev, [k]: false }));
                                  }}
                                  className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-sm font-semibold shadow-sm hover:bg-indigo-700 transition cursor-pointer leading-[1.9]"
                                >
                                  <SlideRuby
                                    text={chunks[chunkIdx]}
                                    showFurigana={showFurigana}
                                    onDark
                                  />
                                </button>
                              ))
                            )}
                          </div>

                          {/* Source Tiles */}
                          <div className="flex flex-wrap gap-2 mb-3">
                            {shuf.map((chunkIdx) => {
                              const used = picks.includes(chunkIdx);
                              return (
                                <button
                                  key={chunkIdx}
                                  type="button"
                                  disabled={used}
                                  onClick={() => {
                                    setOrderPicks((prev) => {
                                      const cur = prev[k] || [];
                                      if (cur.includes(chunkIdx)) return prev;
                                      return { ...prev, [k]: [...cur, chunkIdx] };
                                    });
                                    setOrderChecked((prev) => ({ ...prev, [k]: false }));
                                  }}
                                  className={`px-3 py-1.5 rounded-lg border text-sm font-semibold transition leading-[1.9] ${
                                    used
                                      ? "bg-slate-100 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-600 cursor-not-allowed"
                                      : "bg-white dark:bg-[#252033] border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 shadow-sm cursor-pointer"
                                  }`}
                                >
                                  <SlideRuby
                                    text={chunks[chunkIdx]}
                                    showFurigana={showFurigana}
                                  />
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                disabled={picks.length < chunks.length}
                                onClick={() =>
                                  setOrderChecked((prev) => ({ ...prev, [k]: true }))
                                }
                                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#1b254b] text-white hover:bg-indigo-900 disabled:opacity-40 transition cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                              >
                                Kiểm tra
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOrderPicks((prev) => ({ ...prev, [k]: [] }));
                                  setOrderChecked((prev) => ({ ...prev, [k]: false }));
                                }}
                                className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 transition cursor-pointer whitespace-nowrap"
                              >
                                Xếp lại
                              </button>
                            </div>

                            {checked && (
                              <div
                                className={`text-xs font-semibold leading-relaxed ${
                                  isExact
                                    ? "text-emerald-700 dark:text-emerald-300"
                                    : "text-rose-700 dark:text-rose-300"
                                }`}
                              >
                                {isExact ? (
                                  "Chính xác tuyệt đối!"
                                ) : (
                                  <span>
                                    Đáp án đúng:{" "}
                                    <span className="text-[#1b254b] dark:text-[#F5EEDB] font-bold">
                                      <SlideRuby
                                        text={fullCorrect}
                                        showFurigana={showFurigana}
                                      />
                                    </span>
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ================= SLIDE 5: SHORT TRANSLATION (5 QUESTIONS) ================= */}
              {slideIdx === 4 && (
                <div className="space-y-4">
                  <div className="bg-white dark:bg-[#1e1a2a] p-3.5 rounded-xl border border-slate-200 dark:border-[#3A3142] shadow-sm flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="font-bold text-[#1b254b] dark:text-[#F5EEDB] text-sm sm:text-base">
                        Bài tập Dịch ngắn gọn Việt → Nhật ({currentPattern.translate.length} câu)
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Học viên tự dịch miệng hoặc gõ câu trả lời, sau đó bấm xem gợi ý / đáp án chuẩn kèm phát âm.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setTransAnswers((prev) => {
                          const next = { ...prev };
                          currentPattern.translate.forEach((_, idx) => {
                            next[`${currentPattern.id}-${idx}`] = !allTransShown;
                          });
                          return next;
                        });
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-700 hover:bg-indigo-100 transition cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {allTransShown ? "Ẩn tất cả đáp án" : "Hiện tất cả đáp án"}
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {currentPattern.translate.map((item, qIdx) => {
                      const k = `${currentPattern.id}-${qIdx}`;
                      const showHint = !!transHints[k];
                      const showAns = !!transAnswers[k];
                      const val = transInputs[k] || "";

                      return (
                        <div
                          key={k}
                          className="bg-white dark:bg-[#1e1a2a] rounded-2xl border border-slate-200 dark:border-[#3A3142] p-4 sm:p-5 shadow-sm space-y-3"
                        >
                          <div className="text-sm sm:text-base font-bold text-[#1b254b] dark:text-[#F5EEDB]">
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-200 text-xs font-bold mr-2 tabular-nums">
                              {qIdx + 1}
                            </span>
                            {item[0]}
                          </div>

                          <input
                            type="text"
                            value={val}
                            onChange={(e) =>
                              setTransInputs((prev) => ({
                                ...prev,
                                [k]: e.target.value,
                              }))
                            }
                            placeholder="Gõ câu dịch tiếng Nhật của bạn (tùy chọn)..."
                            className="w-full px-3.5 py-2 text-sm bg-slate-50 dark:bg-[#252033] border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                          />

                          <div className="flex items-center gap-2 flex-wrap">
                            <button
                              type="button"
                              onClick={() =>
                                setTransHints((prev) => ({
                                  ...prev,
                                  [k]: !prev[k],
                                }))
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 hover:bg-amber-100 transition cursor-pointer whitespace-nowrap"
                            >
                              <Lightbulb className="w-3.5 h-3.5" />
                              <span>{showHint ? "Ẩn gợi ý" : "Gợi ý từ vựng"}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setTransAnswers((prev) => ({
                                  ...prev,
                                  [k]: !prev[k],
                                }))
                              }
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1b254b] text-white hover:bg-indigo-900 transition cursor-pointer whitespace-nowrap"
                            >
                              {showAns ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5" />
                              )}
                              <span>{showAns ? "Ẩn đáp án" : "Hiện đáp án chuẩn"}</span>
                            </button>

                            {showAns && (
                              <button
                                type="button"
                                onClick={() => speakJapanese(item[1], `trans-${k}`)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 transition cursor-pointer whitespace-nowrap"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>Phát âm</span>
                              </button>
                            )}
                          </div>

                          {showHint && (
                            <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 leading-[1.9]">
                              <strong>Gợi ý:</strong>{" "}
                              <span className="font-semibold">
                                <SlideRuby text={item[2]} showFurigana={showFurigana} />
                              </span>
                            </div>
                          )}

                          {showAns && (
                            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                              <div className="text-[11px] font-bold tracking-wide text-emerald-700 dark:text-emerald-300 mb-0.5">
                                Đáp án chuẩn
                              </div>
                              <div className="text-base sm:text-lg font-bold text-emerald-950 dark:text-emerald-100 leading-[2.05]">
                                <SlideRuby text={item[1]} showFurigana={showFurigana} />
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Slide Deck Navigation Footer */}
          <footer className="bg-white dark:bg-[#1d1928] border-t border-slate-200 dark:border-[#3A3142] px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 shrink-0">
            <button
              type="button"
              disabled={isFirst}
              onClick={goPrevSlide}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-40 transition cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Slide trước</span>
            </button>

            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 text-center truncate tabular-nums">
                Bài {currentSlideLesson.id} · Mẫu {patternIdx + 1}/
                {currentSlideLesson.patterns.length} · Slide {slideIdx + 1}/5
              </span>
            </div>

            <button
              type="button"
              disabled={isLast}
              onClick={goNextSlide}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition shadow-sm cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <span>Slide tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </footer>
        </main>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-16 right-4 z-[60] bg-slate-900 text-white text-xs font-medium px-3.5 py-2 rounded-lg shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
