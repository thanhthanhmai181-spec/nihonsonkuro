import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  PanelLeft,
  Volume2,
  Eye,
  EyeOff,
  Languages,
  MessageSquare,
  Presentation,
  Search,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
  RotateCcw,
  Map as MapIcon,
  Trophy,
  Lightbulb,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react";
import {
  N5_VOCAB_SLIDE_LESSONS,
  type N5VocabSlideLesson,
  type N5VocabSlideGroup,
  type N5VocabSlideWord,
} from "../data/vocabN5SlideData";

interface VocabN5SlideViewProps {
  currentLesson: number;
  onLessonChange?: (lessonId: number) => void;
  lessons?: N5VocabSlideLesson[];
  levelLabel?: string;
}

type SlideDescriptor =
  | { type: "cover"; shortLabel: string; label: string }
  | { type: "overview"; shortLabel: string; label: string }
  | {
      type: "vocab";
      shortLabel: string;
      label: string;
      group: N5VocabSlideGroup;
      groupIdx: number;
    }
  | { type: "expressions"; shortLabel: string; label: string }
  | { type: "quiz"; shortLabel: string; label: string };

const POS_META: Record<
  string,
  { label: string; border: string; badgeText: string; legendBg: string; legendText: string }
> = {
  v: {
    label: "Động từ",
    border: "border-blue-200 dark:border-blue-900/70",
    badgeText: "text-blue-600 dark:text-blue-300",
    legendBg: "bg-blue-50 dark:bg-blue-950/60",
    legendText: "text-blue-600 dark:text-blue-300",
  },
  n: {
    label: "Danh từ",
    border: "border-emerald-200 dark:border-emerald-900/70",
    badgeText: "text-emerald-600 dark:text-emerald-300",
    legendBg: "bg-emerald-50 dark:bg-emerald-950/60",
    legendText: "text-emerald-600 dark:text-emerald-300",
  },
  adj: {
    label: "Tính từ",
    border: "border-orange-200 dark:border-orange-900/70",
    badgeText: "text-orange-600 dark:text-orange-300",
    legendBg: "bg-orange-50 dark:bg-orange-950/60",
    legendText: "text-orange-600 dark:text-orange-300",
  },
  adv: {
    label: "Trạng từ / Khác",
    border: "border-violet-200 dark:border-violet-900/70",
    badgeText: "text-violet-600 dark:text-violet-300",
    legendBg: "bg-violet-50 dark:bg-violet-950/60",
    legendText: "text-violet-600 dark:text-violet-300",
  },
  "adj-i": {
    label: "Tính từ -i",
    border: "border-orange-200 dark:border-orange-900/70",
    badgeText: "text-orange-600 dark:text-orange-300",
    legendBg: "bg-orange-50 dark:bg-orange-950/60",
    legendText: "text-orange-600 dark:text-orange-300",
  },
  i: {
    label: "Tính từ -i",
    border: "border-orange-200 dark:border-orange-900/70",
    badgeText: "text-orange-600 dark:text-orange-300",
    legendBg: "bg-orange-50 dark:bg-orange-950/60",
    legendText: "text-orange-600 dark:text-orange-300",
  },
  "adj-na": {
    label: "Tính từ -na",
    border: "border-amber-200 dark:border-amber-900/70",
    badgeText: "text-amber-700 dark:text-amber-300",
    legendBg: "bg-amber-50 dark:bg-amber-950/60",
    legendText: "text-amber-700 dark:text-amber-300",
  },
  na: {
    label: "Tính từ -na",
    border: "border-amber-200 dark:border-amber-900/70",
    badgeText: "text-amber-700 dark:text-amber-300",
    legendBg: "bg-amber-50 dark:bg-amber-950/60",
    legendText: "text-amber-700 dark:text-amber-300",
  },
  expr: {
    label: "Cụm từ",
    border: "border-pink-200 dark:border-pink-900/70",
    badgeText: "text-pink-600 dark:text-pink-300",
    legendBg: "bg-pink-50 dark:bg-pink-950/60",
    legendText: "text-pink-600 dark:text-pink-300",
  },
  suf: {
    label: "Hậu tố / Đếm",
    border: "border-teal-200 dark:border-teal-900/70",
    badgeText: "text-teal-700 dark:text-teal-300",
    legendBg: "bg-teal-50 dark:bg-teal-950/60",
    legendText: "text-teal-700 dark:text-teal-300",
  },
  conj: {
    label: "Liên từ",
    border: "border-indigo-200 dark:border-indigo-900/70",
    badgeText: "text-indigo-600 dark:text-indigo-300",
    legendBg: "bg-indigo-50 dark:bg-indigo-950/60",
    legendText: "text-indigo-600 dark:text-indigo-300",
  },
  time: {
    label: "Thời gian",
    border: "border-sky-200 dark:border-sky-900/70",
    badgeText: "text-sky-700 dark:text-sky-300",
    legendBg: "bg-sky-50 dark:bg-sky-950/60",
    legendText: "text-sky-700 dark:text-sky-300",
  },
};

const RUBY_TAG_REGEX = /<ruby>(.*?)<rt>(.*?)<\/rt><\/ruby>/g;

/**
 * Safely parses `<ruby>漢字<rt>かな</rt></ruby>` into React elements without dangerouslySetInnerHTML.
 */
function VocabRuby({
  html,
  showFurigana,
  accent,
}: {
  html: string;
  showFurigana: boolean;
  accent: string;
}) {
  const parts = useMemo(() => {
    if (!html) return [];
    const nodes: Array<
      { type: "text"; value: string } | { type: "ruby"; base: string; rt: string }
    > = [];
    const regex = new RegExp(RUBY_TAG_REGEX.source, "g");
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(html)) !== null) {
      if (match.index > lastIndex) {
        nodes.push({ type: "text", value: html.slice(lastIndex, match.index) });
      }
      nodes.push({ type: "ruby", base: match[1], rt: match[2] });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < html.length) {
      nodes.push({ type: "text", value: html.slice(lastIndex) });
    }
    return nodes;
  }, [html]);

  return (
    <>
      {parts.map((part, idx) =>
        part.type === "text" ? (
          <React.Fragment key={idx}>{part.value}</React.Fragment>
        ) : (
          <ruby key={idx} className="[ruby-position:over]">
            {part.base}
            {showFurigana && (
              <rt
                className="text-[0.62em] font-bold tracking-[0.2px] select-none"
                style={{ color: accent }}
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
 * Strips `<ruby>漢字<rt>かな</rt></ruby>` to plain kana for crisp Japanese TTS.
 */
function toSpokenJapanese(text: string): string {
  return String(text || "")
    .replace(new RegExp(RUBY_TAG_REGEX.source, "g"), "$2")
    .replace(/<[^>]+>/g, "")
    .replace(/[～〜（）()]/g, "")
    .trim();
}

function SlideImage({
  src,
  alt,
  className = "",
  onClick,
}: {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        onClick={onClick}
        className={`w-full h-full flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 p-3 text-center ${className}`}
      >
        <ImageIcon className="w-7 h-7 text-slate-400 mb-1" />
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 truncate max-w-full">
          {alt}
        </span>
      </div>
    );
  }

  const spriteMatch = src.match(/^(.*?)#sprite=(\d+),(\d+),(\d+)$/);
  if (spriteMatch) {
    const spriteUrl = spriteMatch[1];
    const cols = Number(spriteMatch[2]);
    const rows = Number(spriteMatch[3]);
    const idx = Number(spriteMatch[4]);
    const col = idx % cols;
    const row = Math.floor(idx / cols);

    return (
      <div
        onClick={onClick}
        className={`relative overflow-hidden ${className}`}
      >
        <img
          src={spriteUrl}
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
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      onClick={onClick}
      className={className}
    />
  );
}

function buildSlides(lesson: N5VocabSlideLesson): SlideDescriptor[] {
  const slides: SlideDescriptor[] = [
    { type: "cover", shortLabel: "Bìa", label: "Bìa bài học" },
    { type: "overview", shortLabel: "Tổng quan", label: "Bản đồ từ vựng" },
  ];
  lesson.groups.forEach((g, idx) => {
    slides.push({
      type: "vocab",
      shortLabel: `Nhóm ${idx + 1}`,
      label: g.name,
      group: g,
      groupIdx: idx,
    });
  });
  slides.push({ type: "expressions", shortLabel: "Giao tiếp", label: "Giao tiếp & Cụm từ" });
  slides.push({ type: "quiz", shortLabel: "Quiz", label: "Mini-Quiz ôn tập" });
  return slides;
}

export default function VocabN5SlideView({
  currentLesson,
  onLessonChange,
  lessons = N5_VOCAB_SLIDE_LESSONS,
  levelLabel = "N5",
}: VocabN5SlideViewProps) {
  const initialLessonIdx = Math.max(
    0,
    lessons.findIndex((l) => l.num === currentLesson)
  );

  const [lessonIdx, setLessonIdx] = useState<number>(initialLessonIdx);
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Classroom display toggles
  const [hideMeaning, setHideMeaning] = useState<boolean>(false);
  const [hideFurigana, setHideFurigana] = useState<boolean>(false);
  const [hideKanji, setHideKanji] = useState<boolean>(false);
  const [hideEx, setHideEx] = useState<boolean>(false);
  const [presentMode, setPresentMode] = useState<boolean>(false);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});

  // Quiz state
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);
  const [quizChoice, setQuizChoice] = useState<number>(-1);
  const [quizDone, setQuizDone] = useState<boolean>(false);

  // Lightbox state
  const [lightboxWord, setLightboxWord] = useState<N5VocabSlideWord | null>(null);

  // Toast state
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const stageScrollRef = useRef<HTMLDivElement | null>(null);
  const jpVoiceRef = useRef<SpeechSynthesisVoice | null>(null);

  // Sync external lesson selection
  useEffect(() => {
    const idx = lessons.findIndex((l) => l.num === currentLesson);
    if (idx !== -1 && idx !== lessonIdx) {
      setLessonIdx(idx);
      setSlideIdx(0);
      setRevealedCards({});
      setQuizIdx(0);
      setQuizScore(0);
      setQuizAnswered(false);
      setQuizChoice(-1);
      setQuizDone(false);
      setLightboxWord(null);
    }
  }, [currentLesson, lessons]);

  // Load best Japanese voice
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const pickVoice = () => {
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
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const speakJapanese = useCallback(
    (rawText: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        showToast("Trình duyệt không hỗ trợ phát âm tự động.");
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const clean = toSpokenJapanese(rawText);
        if (!clean) return;
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = "ja-JP";
        utter.rate = 0.88;
        if (jpVoiceRef.current) utter.voice = jpVoiceRef.current;
        window.speechSynthesis.speak(utter);
      } catch {
        showToast("Không thể phát âm thanh lúc này.");
      }
    },
    [showToast]
  );

  const lesson: N5VocabSlideLesson = lessons[lessonIdx] || lessons[0];
  const slides = useMemo(() => buildSlides(lesson), [lesson]);
  const safeSlideIdx = Math.max(0, Math.min(slideIdx, slides.length - 1));
  const activeSlide = slides[safeSlideIdx];

  const totalAllWords = useMemo(
    () =>
      lessons.reduce(
        (total, les) => total + les.groups.reduce((s, g) => s + g.words.length, 0),
        0
      ),
    [lessons]
  );

  const totalWordsInLesson = useMemo(
    () => lesson.groups.reduce((sum, g) => sum + g.words.length, 0),
    [lesson]
  );

  const lessonPosKeys = useMemo(() => {
    const set = new Set<string>();
    lesson.groups.forEach((g) => g.words.forEach((w) => set.add(w.pos || "n")));
    return ["v", "n", "adj", "adv"].filter((k) => set.has(k));
  }, [lesson]);

  const previewCoverWords = useMemo(() => {
    const list: N5VocabSlideWord[] = [];
    for (const g of lesson.groups) {
      for (const w of g.words) {
        if (list.length < 6) list.push(w);
      }
    }
    return list;
  }, [lesson]);

  const scrollTop = useCallback(() => {
    if (stageScrollRef.current) stageScrollRef.current.scrollTop = 0;
  }, []);

  const resetQuiz = useCallback(() => {
    setQuizIdx(0);
    setQuizScore(0);
    setQuizAnswered(false);
    setQuizChoice(-1);
    setQuizDone(false);
  }, []);

  const selectLesson = useCallback(
    (idx: number) => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setLessonIdx(idx);
      setSlideIdx(0);
      setRevealedCards({});
      resetQuiz();
      setLightboxWord(null);
      onLessonChange?.(lessons[idx].num);
      if (typeof window !== "undefined" && window.innerWidth < 1024) {
        setSidebarOpen(false);
      }
      scrollTop();
    },
    [lessons, onLessonChange, resetQuiz, scrollTop]
  );

  const jumpToSlide = useCallback(
    (idx: number) => {
      setSlideIdx(Math.max(0, Math.min(idx, slides.length - 1)));
      setRevealedCards({});
      scrollTop();
    },
    [scrollTop, slides.length]
  );

  const goNextSlide = useCallback(() => {
    if (safeSlideIdx < slides.length - 1) {
      jumpToSlide(safeSlideIdx + 1);
    } else if (lessonIdx < lessons.length - 1) {
      selectLesson(lessonIdx + 1);
    }
  }, [jumpToSlide, lessonIdx, lessons.length, safeSlideIdx, selectLesson, slides.length]);

  const goPrevSlide = useCallback(() => {
    if (safeSlideIdx > 0) {
      jumpToSlide(safeSlideIdx - 1);
    } else if (lessonIdx > 0) {
      const prevLesson = lessons[lessonIdx - 1];
      const prevSlides = buildSlides(prevLesson);
      setLessonIdx(lessonIdx - 1);
      setSlideIdx(prevSlides.length - 1);
      setRevealedCards({});
      resetQuiz();
      setLightboxWord(null);
      onLessonChange?.(prevLesson.num);
      scrollTop();
    }
  }, [jumpToSlide, lessonIdx, lessons, onLessonChange, resetQuiz, safeSlideIdx, scrollTop]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "Escape") {
        if (lightboxWord) {
          setLightboxWord(null);
        } else if (presentMode) {
          setPresentMode(false);
        }
        return;
      }
      if (lightboxWord) return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goNextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goPrevSlide();
      } else if (e.key.toLowerCase() === "m") {
        setHideMeaning((prev) => {
          const next = !prev;
          setRevealedCards({});
          showToast(next ? "Đã ẩn nghĩa tiếng Việt (bấm thẻ để mở)" : "Đã hiện tất cả nghĩa");
          return next;
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNextSlide, goPrevSlide, lightboxWord, presentMode, showToast]);

  // Sidebar search filter across lessons & words
  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons.map((les, idx) => {
      const wordCount = les.groups.reduce((s, g) => s + g.words.length, 0);
      return { les, idx, wordCount };
    }).filter(({ les }) => {
      if (!q) return true;
      return (
        `bài ${les.num}`.includes(q) ||
        String(les.num) === q ||
        les.title_vi.toLowerCase().includes(q) ||
        les.title_jp.toLowerCase().includes(q) ||
        les.groups.some(
          (g) =>
            g.name.toLowerCase().includes(q) ||
            g.words.some(
              (w) =>
                w.jp.toLowerCase().includes(q) ||
                (w.kanji && w.kanji.toLowerCase().includes(q)) ||
                w.vi.toLowerCase().includes(q)
            )
        )
      );
    });
  }, [lessons, searchQuery]);

  const showSide = sidebarOpen && !presentMode;
  const isFirstOverall = lessonIdx === 0 && safeSlideIdx === 0;
  const isLastOverall =
    lessonIdx === lessons.length - 1 && safeSlideIdx === slides.length - 1;

  const { accent, accent2, bg, soft } = lesson.theme;
  const gradientBg = `linear-gradient(135deg, ${accent} 0%, ${accent2} 100%)`;

  return (
    <div
      className={
        presentMode
          ? "fixed inset-0 z-50 flex flex-col bg-[#FFF8FA] dark:bg-[#14121b] text-slate-800 dark:text-[#F5EEDB] overflow-hidden"
          : "flex flex-col rounded-3xl border-2 border-[#1A1A1A] dark:border-[#3A3142] shadow-[4px_4px_0px_#1A1A1A] dark:shadow-none overflow-hidden min-h-[780px] lg:h-[calc(100vh-140px)] relative text-slate-800 dark:text-[#F5EEDB]"
      }
      style={{
        backgroundColor: bg,
        fontFamily:
          '"Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',
      }}
    >
      {/* Top Presentation Toolbar */}
      <header className="bg-white/95 dark:bg-[#1d1928]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#3A3142] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0 z-30">
        <div className="flex items-center gap-2 min-w-0 flex-wrap">
          <button
            type="button"
            onClick={() => {
              if (presentMode) setPresentMode(false);
              setSidebarOpen((v) => !v);
            }}
            title="Mở/Đóng danh sách 25 bài"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer shrink-0"
          >
            <PanelLeft className="w-5 h-5" />
          </button>

          <div
            className="text-white font-extrabold text-xs sm:text-[13px] px-3 py-1.5 rounded-full shadow-sm whitespace-nowrap shrink-0"
            style={{ background: gradientBg }}
          >
            Minna {levelLabel} • Bài {lesson.num} (Ảnh AI)
          </div>

          <nav className="flex items-center gap-1 overflow-x-auto max-w-full">
            {slides.map((s, idx) => {
              const active = idx === safeSlideIdx;
              return (
                <button
                  key={`${lesson.num}-${idx}`}
                  type="button"
                  onClick={() => jumpToSlide(idx)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer border ${
                    active
                      ? "text-white border-transparent shadow-sm"
                      : "bg-white dark:bg-[#252033] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-400"
                  }`}
                  style={active ? { background: gradientBg } : undefined}
                >
                  {s.shortLabel}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Classroom Display Toggles */}
        <div className="flex items-center gap-1.5 flex-wrap shrink-0">
          <button
            type="button"
            onClick={() => {
              setHideMeaning((v) => !v);
              setRevealedCards({});
            }}
            title="Ẩn/Hiện nghĩa tiếng Việt (Phím M)"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer whitespace-nowrap shrink-0 ${
              hideMeaning
                ? "bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-900 border-slate-900 dark:border-amber-400"
                : "bg-white dark:bg-[#252033] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-white/10"
            }`}
          >
            {hideMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{hideMeaning ? "Hiện nghĩa" : "Ẩn nghĩa"}</span>
          </button>

          <button
            type="button"
            onClick={() => setHideFurigana((v) => !v)}
            title="Ẩn/Hiện phiên âm Furigana câu ví dụ"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer whitespace-nowrap shrink-0 ${
              hideFurigana
                ? "bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-900 border-slate-900 dark:border-amber-400"
                : "bg-white dark:bg-[#252033] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-white/10"
            }`}
          >
            <span className="font-bold">あ</span>
            <span>{hideFurigana ? "Hiện Furigana" : "Ẩn Furigana"}</span>
          </button>

          <button
            type="button"
            onClick={() => setHideKanji((v) => !v)}
            title="Ẩn/Hiện chữ Hán (Kanji)"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer whitespace-nowrap shrink-0 ${
              hideKanji
                ? "bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-900 border-slate-900 dark:border-amber-400"
                : "bg-white dark:bg-[#252033] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-white/10"
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{hideKanji ? "Hiện Kanji" : "Ẩn Kanji"}</span>
          </button>

          <button
            type="button"
            onClick={() => setHideEx((v) => !v)}
            title="Ẩn/Hiện câu ví dụ"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer whitespace-nowrap shrink-0 ${
              hideEx
                ? "bg-slate-900 dark:bg-amber-400 text-white dark:text-slate-900 border-slate-900 dark:border-amber-400"
                : "bg-white dark:bg-[#252033] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-white/10"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{hideEx ? "Hiện ví dụ" : "Ẩn ví dụ"}</span>
          </button>

          <button
            type="button"
            onClick={() => setPresentMode((v) => !v)}
            title="Chế độ trình chiếu toàn màn hình"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition cursor-pointer whitespace-nowrap shrink-0"
          >
            {presentMode ? <X className="w-3.5 h-3.5" /> : <Presentation className="w-3.5 h-3.5" />}
            <span>{presentMode ? "Thoát trình chiếu" : "Trình chiếu"}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 min-h-0 relative overflow-hidden dark:bg-[#14121b]">
        {/* Mobile Backdrop */}
        {showSide && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="absolute inset-0 bg-slate-900/40 z-20 lg:hidden"
          />
        )}

        {/* Left Collapsible Sidebar: All 25 Lessons */}
        {showSide && (
          <aside className="w-72 bg-white dark:bg-[#1b1726] border-r border-slate-200 dark:border-[#3A3142] flex flex-col shrink-0 z-20 absolute lg:static inset-y-0 left-0 shadow-lg lg:shadow-none">
            <div className="p-3 border-b border-slate-100 dark:border-[#3A3142]">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm bài hoặc từ vựng..."
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-[#252033] border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400"
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1 tabular-nums">
                <span>
                  Trọn bộ <strong className="text-slate-700 dark:text-slate-200">{lessons.length} bài</strong> ·{" "}
                  <strong className="text-slate-700 dark:text-slate-200">{totalAllWords} thẻ AI</strong>
                </span>
                <span className="font-bold" style={{ color: accent }}>
                  Bài {lesson.num} ({lessonIdx + 1}/{lessons.length})
                </span>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto p-2 space-y-1">
              {filteredLessons.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-400">
                  Không tìm thấy bài hoặc từ vựng phù hợp.
                </div>
              ) : (
                filteredLessons.map(({ les, idx, wordCount }) => {
                  const active = idx === lessonIdx;
                  const lesGrad = `linear-gradient(135deg, ${les.theme.accent}, ${les.theme.accent2})`;
                  return (
                    <button
                      key={les.num}
                      type="button"
                      onClick={() => selectLesson(idx)}
                      className={`w-full text-left px-2.5 py-2 rounded-xl transition flex items-start gap-2.5 border cursor-pointer ${
                        active
                          ? "bg-slate-50 dark:bg-white/10 border-slate-300 dark:border-slate-600 shadow-sm"
                          : "bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-white/5"
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 text-white shadow-xs tabular-nums"
                        style={{ background: lesGrad }}
                      >
                        {les.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                          {les.title_jp}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {les.title_vi.replace(/^Bài\s+\d+:\s*/i, "")}
                        </div>
                        <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 tabular-nums">
                          {les.groups.length} chủ đề · {wordCount} thẻ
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
          <div
            ref={stageScrollRef}
            className="flex-1 overflow-y-auto p-3 sm:p-5 flex items-start justify-center"
          >
            <section
              key={`${lesson.num}-${safeSlideIdx}`}
              className="w-full max-w-[1260px] min-h-[580px] bg-white dark:bg-[#1e1a2a] rounded-[24px] shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-white/90 dark:border-[#3A3142] p-4 sm:p-6 flex flex-col relative overflow-hidden animate-in fade-in duration-200"
            >
              {/* ================= SLIDE 1: COVER ================= */}
              {activeSlide.type === "cover" && (
                <div
                  className="flex-1 rounded-[20px] text-white p-6 sm:p-9 flex flex-col justify-between relative overflow-hidden"
                  style={{ background: gradientBg }}
                >
                  {/* Decorative circles */}
                  <div
                    aria-hidden="true"
                    className="w-72 h-72 rounded-full bg-white/15 absolute -top-20 -right-14 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="w-52 h-52 rounded-full bg-white/15 absolute -bottom-16 -left-12 pointer-events-none"
                  />

                  <div className="flex items-center justify-between flex-wrap gap-2 relative z-10 text-xs sm:text-sm font-bold text-white/95">
                    <span>Minna no Nihongo {levelLabel} • Bài {lesson.num}</span>
                    <span>{totalWordsInLesson} thẻ riêng biệt • Ảnh AI sát nghĩa</span>
                  </div>

                  <div className="relative z-10 my-6">
                    <div className="text-3xl sm:text-5xl font-black tracking-wide leading-tight drop-shadow-sm">
                      {lesson.title_jp}
                    </div>
                    <div className="text-xl sm:text-2xl font-bold mt-2.5 text-white/95">
                      {lesson.title_vi}
                    </div>

                    {/* Interactive Topic Jump Chips */}
                    <div className="flex flex-wrap gap-2 mt-5">
                      {lesson.groups.map((g, gIdx) => (
                        <button
                          key={gIdx}
                          type="button"
                          onClick={() => jumpToSlide(gIdx + 2)}
                          className="bg-white/20 hover:bg-white/30 border border-white/35 px-3 py-1.5 rounded-xl text-xs sm:text-[13px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <span>{g.icon}</span>
                          <span>
                            {g.name} ({g.words.length})
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* 6 AI Illustration Previews */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 mt-5">
                      {previewCoverWords.map((w, wIdx) => (
                        <button
                          key={wIdx}
                          type="button"
                          onClick={() => setLightboxWord(w)}
                          title={`${w.jp} — ${w.vi}`}
                          className="rounded-xl overflow-hidden border-2 border-white/65 aspect-video shadow-md bg-white/20 hover:scale-[1.03] transition cursor-zoom-in"
                        >
                          <SlideImage
                            src={w.img}
                            alt={`${w.jp} - ${w.vi}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between flex-wrap gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => jumpToSlide(1)}
                      className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-extrabold text-sm sm:text-[15px] shadow-lg hover:-translate-y-0.5 transition cursor-pointer whitespace-nowrap"
                    >
                      Bắt đầu bài giảng →
                    </button>
                    <div className="text-xs sm:text-[13px] font-semibold text-white/95">
                      Phím ← → chuyển slide • Phím M ẩn/hiện nghĩa • Bấm vào ảnh để phóng to
                    </div>
                  </div>
                </div>
              )}

              {/* ================= SLIDE 2: OVERVIEW MAP ================= */}
              {activeSlide.type === "overview" && (
                <>
                  <div
                    className="flex items-center justify-between flex-wrap gap-3 mb-4 pb-3 border-b-2 border-dashed"
                    style={{ borderColor: soft }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-md shrink-0"
                        style={{ background: gradientBg }}
                      >
                        <MapIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <div
                          className="text-xs font-extrabold tracking-wide"
                          style={{ color: accent }}
                        >
                          {lesson.title_jp} • Tổng quan
                        </div>
                        <h3 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-[#F5EEDB] leading-tight">
                          Bản đồ từ vựng Bài {lesson.num} ({totalWordsInLesson} thẻ riêng biệt)
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Bấm vào từng chủ đề để nhảy nhanh đến slide giảng dạy tương ứng
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 flex-1 content-start">
                    {lesson.groups.map((g, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => jumpToSlide(idx + 2)}
                        className="rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md flex flex-col gap-2 cursor-pointer border-2 bg-white dark:bg-[#252033]"
                        style={{ borderColor: soft }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-2xl">{g.icon}</span>
                          <span
                            className="text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full tabular-nums"
                            style={{ background: gradientBg }}
                          >
                            {g.words.length} thẻ
                          </span>
                        </div>
                        <div className="text-[15px] font-extrabold text-slate-900 dark:text-[#F5EEDB]">
                          {g.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {g.desc}
                        </div>
                        <div className="flex flex-wrap gap-1 mt-auto pt-1 text-[11.5px] font-semibold text-slate-600 dark:text-slate-300">
                          {g.words.map((w, wi) => (
                            <span
                              key={wi}
                              className="bg-slate-50 dark:bg-[#1b1726] border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded-md"
                            >
                              {w.jp}
                            </span>
                          ))}
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {/* ================= SLIDES 3..N: VOCABULARY GROUP CARDS ================= */}
              {activeSlide.type === "vocab" && (
                <>
                  <div
                    className="flex items-center justify-between flex-wrap gap-3 mb-4 pb-3 border-b-2 border-dashed"
                    style={{ borderColor: soft }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl text-white flex items-center justify-center text-2xl shadow-md shrink-0"
                        style={{ background: gradientBg }}
                      >
                        {activeSlide.group.icon}
                      </div>
                      <div>
                        <div
                          className="text-xs font-extrabold tracking-wide tabular-nums"
                          style={{ color: accent }}
                        >
                          {lesson.title_jp} • Chủ đề {activeSlide.groupIdx + 1}/
                          {lesson.groups.length} ({activeSlide.group.words.length} thẻ)
                        </div>
                        <h3 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-[#F5EEDB] leading-tight">
                          {activeSlide.group.name}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {activeSlide.group.desc}
                        </p>
                      </div>
                    </div>

                    {/* POS Legend */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {lessonPosKeys.map((k) => {
                        const meta = POS_META[k] || POS_META.n;
                        return (
                          <span
                            key={k}
                            className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${meta.legendBg} ${meta.legendText}`}
                          >
                            {meta.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-1 content-start">
                    {activeSlide.group.words.map((w, wIdx) => {
                      const posMeta = POS_META[w.pos] || POS_META.n;
                      const cardKey = `${lesson.num}-${activeSlide.groupIdx}-${wIdx}`;
                      const isMeaningHidden = hideMeaning && !revealedCards[cardKey];

                      return (
                        <article
                          key={cardKey}
                          className={`bg-white dark:bg-[#252033] rounded-2xl border-2 overflow-hidden flex flex-col shadow-sm hover:shadow-md hover:-translate-y-0.5 transition group ${posMeta.border}`}
                        >
                          {/* Dedicated AI Illustration Banner */}
                          <div
                            className="w-full aspect-video relative overflow-hidden"
                            style={{ backgroundColor: soft }}
                          >
                            <SlideImage
                              src={w.img}
                              alt={`${w.jp} - ${w.vi}`}
                              onClick={() => setLightboxWord(w)}
                              className="w-full h-full object-cover cursor-zoom-in group-hover:scale-[1.04] transition-transform duration-300"
                            />
                            <div className="absolute top-2 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                              <span
                                className={`text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full bg-white/95 dark:bg-slate-900/90 shadow-sm ${posMeta.badgeText}`}
                              >
                                {posMeta.label}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speakJapanese(w.jp);
                                }}
                                title="Nghe phát âm tiếng Nhật"
                                className="pointer-events-auto w-8 h-8 rounded-xl bg-white/95 dark:bg-slate-900/90 shadow-md flex items-center justify-center hover:scale-105 transition cursor-pointer"
                                style={{ color: accent }}
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => setLightboxWord(w)}
                              className="absolute bottom-1.5 right-2 bg-slate-900/65 text-white text-[10.5px] font-bold px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition inline-flex items-center gap-1 cursor-pointer"
                            >
                              <ZoomIn className="w-3 h-3" />
                              <span>Phóng to</span>
                            </button>
                          </div>

                          {/* Card Content */}
                          <div className="p-3.5 flex flex-col gap-2 flex-1">
                            <div className="flex items-baseline justify-between flex-wrap gap-1.5">
                              <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-[#F5EEDB] leading-snug">
                                {w.jp}
                              </div>
                              {!hideKanji && w.kanji && (
                                <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                                  {w.kanji}
                                </span>
                              )}
                            </div>

                            {/* Meaning Box (click to reveal when masked) */}
                            <button
                              type="button"
                              onClick={() => {
                                if (!hideMeaning) return;
                                setRevealedCards((prev) => ({
                                  ...prev,
                                  [cardKey]: !prev[cardKey],
                                }));
                              }}
                              title={hideMeaning ? "Bấm để hiện/ẩn nghĩa" : undefined}
                              className={`text-left text-sm sm:text-[15px] font-extrabold px-2.5 py-1.5 rounded-lg transition ${
                                isMeaningHidden
                                  ? "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-center text-xs cursor-pointer"
                                  : "cursor-default"
                              }`}
                              style={
                                !isMeaningHidden
                                  ? {
                                      color: accent,
                                      backgroundColor: soft + "66",
                                    }
                                  : undefined
                              }
                            >
                              {isMeaningHidden ? "Bấm để hiện nghĩa" : w.vi}
                            </button>

                            {/* Example Sentence */}
                            {!hideEx && (
                              <div className="mt-auto pt-2 border-t border-dashed border-slate-200 dark:border-slate-700 flex items-start justify-between gap-2">
                                <div className="min-w-0 flex-1">
                                  <div className="text-[13px] font-bold text-slate-800 dark:text-slate-100 leading-[2.05]">
                                    <VocabRuby
                                      html={w.ex_jp}
                                      showFurigana={!hideFurigana}
                                      accent={accent}
                                    />
                                  </div>
                                  <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                                    {w.ex_vi}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakJapanese(w.ex_jp)}
                                  title="Nghe câu ví dụ"
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer shrink-0 mt-1"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </>
              )}

              {/* ================= SLIDE N+1: EXPRESSIONS ================= */}
              {activeSlide.type === "expressions" && (
                <>
                  <div
                    className="flex items-center justify-between flex-wrap gap-3 mb-4 pb-3 border-b-2 border-dashed"
                    style={{ borderColor: soft }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-md shrink-0"
                        style={{ background: gradientBg }}
                      >
                        <MessageSquare className="w-6 h-6" />
                      </div>
                      <div>
                        <div
                          className="text-xs font-extrabold tracking-wide"
                          style={{ color: accent }}
                        >
                          {lesson.title_jp} • Giao tiếp
                        </div>
                        <h3 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-[#F5EEDB] leading-tight">
                          Cụm từ giao tiếp & Mẫu câu quan trọng
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Các mẫu câu cố định giúp học viên giao tiếp tự nhiên ngay trên lớp
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 flex-1 content-start">
                    {lesson.expressions.map((expr, idx) => (
                      <article
                        key={idx}
                        className="rounded-2xl border-2 p-4 flex flex-col gap-2 bg-white dark:bg-[#252033] shadow-sm"
                        style={{ borderColor: soft }}
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="text-lg font-black text-slate-900 dark:text-[#F5EEDB] leading-snug">
                            {expr.jp}
                          </div>
                          <button
                            type="button"
                            onClick={() => speakJapanese(expr.jp)}
                            title="Nghe phát âm"
                            className="w-8 h-8 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:scale-105 transition cursor-pointer shrink-0"
                            style={{ color: accent }}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-[15px] font-extrabold" style={{ color: accent }}>
                          {expr.vi}
                        </div>
                        <div className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#1b1726] px-3 py-2 rounded-xl flex items-start gap-2 leading-relaxed">
                          <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <span>{expr.note}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {/* ================= SLIDE N+2: MINI-QUIZ ================= */}
              {activeSlide.type === "quiz" && (
                <>
                  <div
                    className="flex items-center justify-between flex-wrap gap-3 mb-4 pb-3 border-b-2 border-dashed"
                    style={{ borderColor: soft }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-md shrink-0"
                        style={{ background: gradientBg }}
                      >
                        <Trophy className="w-6 h-6" />
                      </div>
                      <div>
                        <div
                          className="text-xs font-extrabold tracking-wide"
                          style={{ color: accent }}
                        >
                          {lesson.title_jp} • Ôn tập nhanh
                        </div>
                        <h3 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-[#F5EEDB] leading-tight">
                          Mini-Quiz Kiểm tra cuối Bài {lesson.num}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Chọn đáp án đúng nhất để kiểm tra phản xạ từ vựng ngay trên lớp
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-center max-w-3xl w-full mx-auto gap-4">
                    {quizDone ? (
                      (() => {
                        const total = lesson.quiz.length;
                        const pct = total > 0 ? Math.round((quizScore / total) * 100) : 0;
                        const medalText =
                          pct >= 85
                            ? "Xuất sắc!"
                            : pct >= 60
                            ? "Khá tốt!"
                            : "Cố gắng thêm nhé!";
                        return (
                          <div
                            className="text-center rounded-2xl border-2 p-8 flex flex-col items-center gap-3.5 bg-white dark:bg-[#252033]"
                            style={{ borderColor: soft }}
                          >
                            <div
                              className="w-16 h-16 rounded-2xl text-white flex items-center justify-center shadow-md"
                              style={{ background: gradientBg }}
                            >
                              <CheckCircle2 className="w-9 h-9" />
                            </div>
                            <h4 className="text-2xl font-black text-slate-900 dark:text-[#F5EEDB]">
                              {medalText}
                            </h4>
                            <p
                              className="text-lg font-bold tabular-nums"
                              style={{ color: accent }}
                            >
                              Bạn trả lời đúng {quizScore} / {total} câu ({pct}%)
                            </p>
                            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-2">
                              <button
                                type="button"
                                onClick={resetQuiz}
                                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white font-extrabold text-sm shadow-md cursor-pointer hover:opacity-95 transition"
                                style={{ background: gradientBg }}
                              >
                                <RotateCcw className="w-4 h-4" />
                                <span>Làm lại bài quiz</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => jumpToSlide(1)}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1b1726] text-slate-700 dark:text-slate-200 font-bold text-sm hover:bg-slate-50 dark:hover:bg-white/10 cursor-pointer transition"
                              >
                                <MapIcon className="w-4 h-4" />
                                <span>Về bản đồ từ vựng</span>
                              </button>
                            </div>
                          </div>
                        );
                      })()
                    ) : (
                      (() => {
                        const qObj = lesson.quiz[quizIdx];
                        if (!qObj) return null;
                        const letters = ["A", "B", "C", "D"];
                        return (
                          <>
                            <div className="flex items-center justify-between text-sm font-extrabold text-slate-500 dark:text-slate-400 tabular-nums">
                              <span>
                                Câu hỏi {quizIdx + 1} / {lesson.quiz.length}
                              </span>
                              <span
                                className="text-white px-3.5 py-1 rounded-full text-xs font-extrabold"
                                style={{ background: gradientBg }}
                              >
                                Điểm: {quizScore}
                              </span>
                            </div>

                            <div
                              className="rounded-2xl border-2 p-6 text-center text-lg sm:text-2xl font-black text-slate-900 dark:text-[#F5EEDB] bg-slate-50/70 dark:bg-[#252033]"
                              style={{ borderColor: soft }}
                            >
                              {qObj.q}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {qObj.opts.map((opt, idx) => {
                                let optCls =
                                  "bg-white dark:bg-[#252033] border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-slate-400";
                                let letterCls =
                                  "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200";
                                if (quizAnswered) {
                                  if (idx === qObj.ans) {
                                    optCls =
                                      "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200";
                                    letterCls = "bg-emerald-500 text-white";
                                  } else if (idx === quizChoice) {
                                    optCls =
                                      "bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-900 dark:text-rose-200";
                                    letterCls = "bg-rose-500 text-white";
                                  }
                                }
                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    disabled={quizAnswered}
                                    onClick={() => {
                                      if (quizAnswered) return;
                                      setQuizAnswered(true);
                                      setQuizChoice(idx);
                                      if (idx === qObj.ans) {
                                        setQuizScore((s) => s + 1);
                                      }
                                    }}
                                    className={`border-2 rounded-2xl p-3.5 sm:p-4 text-left font-bold text-sm sm:text-base flex items-center gap-3 transition cursor-pointer disabled:cursor-default ${optCls}`}
                                  >
                                    <span
                                      className={`w-8 h-8 rounded-lg font-black text-xs flex items-center justify-center shrink-0 ${letterCls}`}
                                    >
                                      {letters[idx]}
                                    </span>
                                    <span>{opt}</span>
                                  </button>
                                );
                              })}
                            </div>

                            <div className="flex items-center justify-between flex-wrap gap-3 min-h-[44px]">
                              <div className="text-sm font-extrabold">
                                {quizAnswered &&
                                  (quizChoice === qObj.ans ? (
                                    <span className="text-emerald-600 dark:text-emerald-400">
                                      Chính xác!
                                    </span>
                                  ) : (
                                    <span className="text-rose-600 dark:text-rose-400">
                                      Chưa đúng. Đáp án đúng là: {letters[qObj.ans]} (
                                      {qObj.opts[qObj.ans]})
                                    </span>
                                  ))}
                              </div>

                              {quizAnswered && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (quizIdx < lesson.quiz.length - 1) {
                                      setQuizIdx((i) => i + 1);
                                      setQuizAnswered(false);
                                      setQuizChoice(-1);
                                    } else {
                                      setQuizDone(true);
                                    }
                                  }}
                                  className="px-5 py-2.5 rounded-xl text-white font-extrabold text-sm shadow-md cursor-pointer hover:opacity-95 transition whitespace-nowrap"
                                  style={{ background: gradientBg }}
                                >
                                  {quizIdx < lesson.quiz.length - 1
                                    ? "Câu tiếp theo →"
                                    : "Xem kết quả"}
                                </button>
                              )}
                            </div>
                          </>
                        );
                      })()
                    )}
                  </div>
                </>
              )}
            </section>
          </div>

          {/* Bottom Presentation Control Bar */}
          <footer className="bg-white/95 dark:bg-[#1d1928]/95 backdrop-blur-md border-t border-slate-200 dark:border-[#3A3142] px-3 sm:px-5 py-2.5 flex items-center justify-between flex-wrap gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isFirstOverall}
                onClick={goPrevSlide}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs sm:text-[13px] font-extrabold border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#252033] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-40 transition cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Slide trước</span>
              </button>
              <button
                type="button"
                disabled={isLastOverall}
                onClick={goNextSlide}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs sm:text-[13px] font-extrabold text-white shadow-sm disabled:opacity-40 transition cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                style={{ background: gradientBg }}
              >
                <span>Slide tiếp</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Slide Dots */}
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              {slides.map((s, idx) => {
                const active = idx === safeSlideIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => jumpToSlide(idx)}
                    title={`Slide ${idx + 1}: ${s.label}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      active ? "w-6" : "w-2.5 bg-slate-300 dark:bg-slate-600"
                    }`}
                    style={active ? { background: gradientBg } : undefined}
                  />
                );
              })}
            </div>

            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
              Slide {safeSlideIdx + 1} / {slides.length} • {activeSlide.label}
            </div>
          </footer>
        </main>
      </div>

      {/* Classroom Zoom Lightbox Modal */}
      {lightboxWord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Phóng to ảnh minh họa"
          onClick={() => setLightboxWord(null)}
          className="fixed inset-0 z-[70] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#1e1a2a] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 dark:border-[#3A3142] animate-in fade-in duration-150"
          >
            <div className="relative w-full aspect-video bg-slate-900">
              <SlideImage
                src={lightboxWord.img}
                alt={lightboxWord.jp}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxWord(null)}
                title="Đóng (ESC)"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/75 text-white flex items-center justify-center hover:bg-slate-900 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-[#F5EEDB]">
                    {lightboxWord.jp}
                  </span>
                  {!hideKanji && lightboxWord.kanji && (
                    <span className="text-base font-bold text-slate-500 dark:text-slate-400">
                      ({lightboxWord.kanji})
                    </span>
                  )}
                </div>
                <div className="text-lg font-extrabold mt-0.5" style={{ color: accent }}>
                  {hideMeaning ? "•••••• (Đang ẩn nghĩa)" : lightboxWord.vi}
                </div>
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(lightboxWord.jp)}
                title="Nghe phát âm"
                className="w-11 h-11 rounded-2xl text-white flex items-center justify-center shadow-md hover:scale-105 transition cursor-pointer shrink-0"
                style={{ background: gradientBg }}
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-16 right-5 z-[80] bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
