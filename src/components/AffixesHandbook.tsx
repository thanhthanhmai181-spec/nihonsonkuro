import React, { useState, useMemo } from "react";
import {
  ChevronLeft,
  Search,
  Volume2,
  BookOpen,
  Sparkles,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Layers,
  ArrowRight,
  GitCompare,
  GraduationCap,
  Lightbulb
} from "lucide-react";
import {
  AFFIXES_DATA,
  AFFIX_COMPARISONS,
  AFFIX_QUIZ_DATA,
  JLPTLevel,
  AffixType
} from "../data/affixesData";
import { playSound } from "../utils/audio";

interface AffixesHandbookProps {
  onGoBack: () => void;
}

const LEVELS: Array<"ALL" | JLPTLevel> = ["ALL", "N5", "N4", "N3", "N2", "N1"];

const LEVEL_BADGE_STYLES: Record<JLPTLevel, string> = {
  N5: "bg-emerald-600 text-white border-emerald-700",
  N4: "bg-sky-600 text-white border-sky-700",
  N3: "bg-amber-600 text-white border-amber-700",
  N2: "bg-purple-600 text-white border-purple-700",
  N1: "bg-rose-700 text-white border-rose-800"
};

export default function AffixesHandbook({ onGoBack }: AffixesHandbookProps) {
  const [activeTab, setActiveTab] = useState<"handbook" | "compare" | "quiz">("handbook");
  const [selectedLevel, setSelectedLevel] = useState<"ALL" | JLPTLevel>("ALL");
  const [selectedType, setSelectedType] = useState<"ALL" | AffixType>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [showReading, setShowReading] = useState(true);

  // Quiz state
  const [quizLevelFilter, setQuizLevelFilter] = useState<"ALL" | JLPTLevel>("ALL");
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const speakJapanese = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const cleaned = text.replace(/〜/g, "").replace(/\/.*/g, "").trim();
    if (!cleaned) return;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = "ja-JP";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const filteredAffixes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AFFIXES_DATA.filter((item) => {
      const matchLevel = selectedLevel === "ALL" || item.level === selectedLevel;
      const matchType = selectedType === "ALL" || item.type === selectedType;
      if (!matchLevel || !matchType) return false;
      if (!q) return true;
      const inBasic =
        item.affix.toLowerCase().includes(q) ||
        item.reading.toLowerCase().includes(q) ||
        item.hanViet.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q);
      const inExamples = item.examples.some(
        (ex) =>
          ex.kanji.toLowerCase().includes(q) ||
          ex.reading.toLowerCase().includes(q) ||
          ex.meaning.toLowerCase().includes(q)
      );
      return inBasic || inExamples;
    });
  }, [selectedLevel, selectedType, searchQuery]);

  const levelCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: AFFIXES_DATA.length };
    (["N5", "N4", "N3", "N2", "N1"] as JLPTLevel[]).forEach((lvl) => {
      counts[lvl] = AFFIXES_DATA.filter((a) => a.level === lvl).length;
    });
    return counts;
  }, []);

  const filteredQuizList = useMemo(() => {
    if (quizLevelFilter === "ALL") return AFFIX_QUIZ_DATA;
    return AFFIX_QUIZ_DATA.filter((q) => q.level === quizLevelFilter);
  }, [quizLevelFilter]);

  const currentQuestion = filteredQuizList[quizIndex] || filteredQuizList[0];

  const handleSelectQuizLevel = (lvl: "ALL" | JLPTLevel) => {
    playSound.click();
    setQuizLevelFilter(lvl);
    setQuizIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const handleAnswerQuiz = (option: string) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === currentQuestion.correctAnswer) {
      setQuizScore((prev) => prev + 1);
      playSound.correct();
    } else {
      playSound.wrong();
    }
  };

  const handleNextQuestion = () => {
    playSound.click();
    if (quizIndex + 1 < filteredQuizList.length) {
      setQuizIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleResetQuiz = () => {
    playSound.click();
    setQuizIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setQuizScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Navigation & Header */}
      <div className="bg-[#FFFDF9] dark:bg-[#1A1622] border-2 border-[#D4C3A3] dark:border-[#4A3D58] rounded-3xl p-5 sm:p-7 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <button
              type="button"
              onClick={() => {
                playSound.click();
                onGoBack();
              }}
              className="p-2.5 rounded-xl border-2 border-[#D4C3A3] dark:border-[#4A3D58] bg-[#FBF6EC] dark:bg-[#251F30] text-[#2D241E] dark:text-[#FFF8EE] hover:bg-[#C5A059] hover:text-white transition cursor-pointer shrink-0"
              title="Quay lại mục Bổ ích"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 text-[11px] font-black uppercase tracking-widest rounded-full bg-[#8B261D] text-white">
                  TIỀN TỐ & HẬU TỐ TOÀN TẬP
                </span>
                <span className="text-xs font-bold text-[#8B6914] dark:text-amber-300">
                  接頭辞 (Settouji) · 接尾辞 (Setsubiji) · N5 → N1
                </span>
              </div>
              <h1
                className="text-2xl sm:text-3xl font-black text-[#2D241E] dark:text-[#FFF8EE]"
                style={{ fontFamily: "'Noto Serif JP', serif" }}
              >
                Sổ Tay Tiền Tố & Hậu Tố Tiếng Nhật (N5 – N1)
              </h1>
            </div>
          </div>

          {/* Main Mode Switcher */}
          <div className="flex flex-wrap gap-2 bg-[#F6EFE2] dark:bg-[#231D2D] p-1.5 rounded-2xl border border-[#E2D4B7] dark:border-[#3D334A]">
            <button
              type="button"
              onClick={() => {
                playSound.click();
                setActiveTab("handbook");
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                activeTab === "handbook"
                  ? "bg-[#8B261D] text-white shadow-sm"
                  : "text-[#4A3F35] dark:text-[#DFD5C5] hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Sổ Tay (N5 – N1)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSound.click();
                setActiveTab("compare");
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                activeTab === "compare"
                  ? "bg-[#8B261D] text-white shadow-sm"
                  : "text-[#4A3F35] dark:text-[#DFD5C5] hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <GitCompare className="w-4 h-4" />
              <span>Cặp Dễ Nhầm</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSound.click();
                setActiveTab("quiz");
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                activeTab === "quiz"
                  ? "bg-[#8B261D] text-white shadow-sm"
                  : "text-[#4A3F35] dark:text-[#DFD5C5] hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Trắc Nghiệm</span>
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: HANDBOOK N5-N1 */}
      {activeTab === "handbook" && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="bg-[#FFFDF9] dark:bg-[#1A1622] border-2 border-[#D4C3A3] dark:border-[#4A3D58] rounded-3xl p-5 space-y-4 shadow-sm">
            {/* Level Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {LEVELS.map((lvl) => {
                  const isActive = selectedLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        playSound.click();
                        setSelectedLevel(lvl);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black border transition cursor-pointer flex items-center gap-1.5 ${
                        isActive
                          ? "bg-[#8B261D] text-white border-[#8B261D] shadow-sm"
                          : "bg-[#FBF6EC] dark:bg-[#251F30] text-[#4A3F35] dark:text-[#DFD5C5] border-[#D4C3A3] dark:border-[#4A3D58] hover:border-[#8B261D]"
                      }`}
                    >
                      <span>{lvl === "ALL" ? "Tất cả Level" : `JLPT ${lvl}`}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-black/10 dark:bg-white/10 text-[#4A3F35] dark:text-[#DFD5C5]"
                        }`}
                      >
                        {levelCounts[lvl]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Type Filter: All / Prefix / Suffix */}
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "ALL", label: "Tất cả loại" },
                    { id: "prefix", label: "Tiền tố (Đứng trước)" },
                    { id: "suffix", label: "Hậu tố (Đứng sau)" }
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      playSound.click();
                      setSelectedType(t.id);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                      selectedType === t.id
                        ? "bg-[#9E7328] text-white border-[#9E7328]"
                        : "bg-[#FBF6EC] dark:bg-[#251F30] text-[#4A3F35] dark:text-[#DFD5C5] border-[#D4C3A3] dark:border-[#4A3D58]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Search & Reading Toggle */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8B6914] dark:text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tiền tố, hậu tố, âm Hán Việt, nghĩa hoặc từ ghép (VD: お〜, 的, 不便, 読み方...)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D4C3A3] dark:border-[#4A3D58] bg-[#FBF6EC] dark:bg-[#251F30] text-sm font-medium text-[#2D241E] dark:text-[#FFF8EE] focus:outline-none focus:border-[#8B261D]"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  playSound.click();
                  setShowReading(!showReading);
                }}
                className="px-4 py-2.5 rounded-xl border border-[#D4C3A3] dark:border-[#4A3D58] bg-[#FBF6EC] dark:bg-[#251F30] text-xs font-black text-[#4A3F35] dark:text-[#DFD5C5] hover:border-[#8B261D] transition cursor-pointer shrink-0"
              >
                {showReading ? "Ẩn phiên âm Hiragana" : "Hiện phiên âm Hiragana"}
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          {filteredAffixes.length === 0 ? (
            <div className="bg-[#FFFDF9] dark:bg-[#1A1622] border-2 border-[#D4C3A3] dark:border-[#4A3D58] rounded-3xl p-12 text-center space-y-3">
              <Layers className="w-10 h-10 text-[#9E7328] mx-auto" />
              <p className="text-lg font-black text-[#2D241E] dark:text-[#FFF8EE]">
                Không tìm thấy tiền tố / hậu tố phù hợp
              </p>
              <p className="text-sm text-[#6E5F51] dark:text-[#B8AC9B]">
                Thầy/bạn hãy thử đổi bộ lọc cấp độ N5–N1 hoặc từ khóa tìm kiếm khác nhé.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredAffixes.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#FFFDF9] dark:bg-[#1A1622] border-2 border-[#D4C3A3] dark:border-[#4A3D58] rounded-3xl p-6 flex flex-col justify-between space-y-5 shadow-sm hover:shadow-md transition"
                >
                  <div className="space-y-4">
                    {/* Top Row: Badges + Main Affix Title */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 text-xs font-black rounded-lg border ${
                              LEVEL_BADGE_STYLES[item.level]
                            }`}
                          >
                            {item.level}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 text-xs font-black rounded-lg border ${
                              item.type === "prefix"
                                ? "bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-800"
                                : "bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800"
                            }`}
                          >
                            {item.type === "prefix" ? "TIỀN TỐ (接頭辞)" : "HẬU TỐ (接尾辞)"}
                          </span>
                          {item.hanViet && (
                            <span className="px-2.5 py-0.5 text-xs font-black rounded-lg bg-[#8B261D]/10 dark:bg-amber-500/15 text-[#8B261D] dark:text-amber-300">
                              Hán Việt: {item.hanViet}
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline gap-3 pt-1">
                          <h2
                            className="text-3xl sm:text-4xl font-black text-[#8B261D] dark:text-amber-300"
                            style={{ fontFamily: "'Noto Serif JP', serif" }}
                          >
                            {item.affix}
                          </h2>
                          {showReading && (
                            <span className="text-sm sm:text-base font-bold text-[#6E5F51] dark:text-[#C7BBA8]">
                              ({item.reading})
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => speakJapanese(item.examples[0]?.kanji || item.affix, e)}
                        className="p-2.5 rounded-full border border-[#D4C3A3] dark:border-[#4A3D58] bg-[#FBF6EC] dark:bg-[#251F30] text-[#8B261D] dark:text-amber-300 hover:bg-[#8B261D] hover:text-white transition cursor-pointer shrink-0"
                        title="Nghe phát âm mẫu"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Meaning & Formation Rule */}
                    <div className="space-y-2">
                      <div className="text-base sm:text-lg font-black text-[#2D241E] dark:text-[#FFF8EE]">
                        {item.meaning}
                      </div>
                      <div className="inline-block text-xs font-black px-3 py-1.5 rounded-xl bg-[#F6EFE2] dark:bg-[#251F30] text-[#8B6914] dark:text-amber-300 border border-[#E2D4B7] dark:border-[#3D334A]">
                        Công thức: {item.formationRule}
                      </div>
                      <p className="text-sm text-[#4A3F35] dark:text-[#DFD5C5] leading-relaxed">
                        {item.explanation}
                      </p>
                    </div>

                    {/* Sensei Tip if present */}
                    {item.tip && (
                      <div className="flex items-start gap-2.5 bg-amber-50/90 dark:bg-amber-950/30 border border-amber-300/80 dark:border-amber-700/50 rounded-2xl p-3.5 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
                        <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div className="font-semibold leading-relaxed">{item.tip}</div>
                      </div>
                    )}

                    {/* Compound Word Examples Grid */}
                    <div className="space-y-2">
                      <div className="text-xs font-black uppercase tracking-wider text-[#6E5F51] dark:text-[#B8AC9B]">
                        Từ vựng ghép tiêu biểu ({item.examples.length} từ):
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {item.examples.map((ex, idx) => (
                          <div
                            key={idx}
                            onClick={(e) => speakJapanese(ex.kanji, e)}
                            className="flex items-center justify-between gap-2 bg-[#FBF6EC] dark:bg-[#231D2D] border border-[#E5D7BC] dark:border-[#3D334A] rounded-2xl px-3.5 py-2.5 hover:border-[#8B261D] dark:hover:border-amber-400 transition cursor-pointer group"
                          >
                            <div className="min-w-0">
                              <div className="flex items-baseline gap-2 flex-wrap">
                                <span
                                  className="text-base font-black text-[#2D241E] dark:text-[#FFF8EE]"
                                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                                >
                                  {ex.kanji}
                                </span>
                                {showReading && (
                                  <span className="text-xs font-bold text-[#8B6914] dark:text-amber-300">
                                    {ex.reading}
                                  </span>
                                )}
                              </div>
                              <div className="text-xs font-semibold text-[#5A4D41] dark:text-[#CFC4B4]">
                                {ex.meaning}
                              </div>
                            </div>
                            <Volume2 className="w-4 h-4 text-[#8B261D] dark:text-amber-300 opacity-70 group-hover:opacity-100 shrink-0" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sentence Example Footer */}
                  <div className="pt-3 border-t border-[#E6DAC4] dark:border-[#3D334A]">
                    <div className="flex items-start justify-between gap-3 bg-[#F6EFE2]/70 dark:bg-[#251F30] rounded-2xl p-3.5">
                      <div className="space-y-1">
                        <div
                          className="text-sm sm:text-base font-black text-[#2D241E] dark:text-[#FFF8EE]"
                          style={{ fontFamily: "'Noto Serif JP', serif" }}
                        >
                          {item.sentenceJa}
                        </div>
                        {showReading && (
                          <div className="text-xs font-medium text-[#6E5F51] dark:text-[#B8AC9B]">
                            {item.sentenceReading}
                          </div>
                        )}
                        <div className="text-xs sm:text-sm font-bold text-[#8B261D] dark:text-amber-300">
                          → {item.sentenceVi}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => speakJapanese(item.sentenceJa, e)}
                        className="p-2 rounded-full bg-white dark:bg-[#1A1622] border border-[#D4C3A3] dark:border-[#4A3D58] text-[#8B261D] dark:text-amber-300 hover:bg-[#8B261D] hover:text-white transition cursor-pointer shrink-0"
                        title="Nghe câu ví dụ"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CONFUSING PAIRS COMPARISON */}
      {activeTab === "compare" && (
        <div className="space-y-6">
          {AFFIX_COMPARISONS.map((group) => (
            <div
              key={group.id}
              className="bg-[#FFFDF9] dark:bg-[#1A1622] border-2 border-[#D4C3A3] dark:border-[#4A3D58] rounded-3xl p-6 sm:p-7 space-y-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DAC4] dark:border-[#3D334A] pb-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-[#8B261D] dark:text-amber-300">
                    CẤP ĐỘ {group.level}
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-black text-[#2D241E] dark:text-[#FFF8EE] mt-0.5"
                    style={{ fontFamily: "'Noto Serif JP', serif" }}
                  >
                    {group.title}
                  </h3>
                  <p className="text-sm text-[#5A4D41] dark:text-[#CFC4B4] mt-1">
                    {group.summary}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.items.map((col, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FBF6EC] dark:bg-[#231D2D] border border-[#E5D7BC] dark:border-[#3D334A] rounded-2xl p-4 space-y-2.5"
                  >
                    <div
                      className="text-xl font-black text-[#8B261D] dark:text-amber-300"
                      style={{ fontFamily: "'Noto Serif JP', serif" }}
                    >
                      {col.affix}
                    </div>
                    <div className="text-xs font-black px-2.5 py-1 rounded-lg bg-white dark:bg-[#1A1622] text-[#8B6914] dark:text-amber-300 inline-block border border-[#E2D4B7] dark:border-[#3D334A]">
                      Quy tắc: {col.rule}
                    </div>
                    <p className="text-sm font-medium text-[#2D241E] dark:text-[#FFF8EE] leading-relaxed">
                      {col.nuance}
                    </p>
                    <div className="text-xs sm:text-sm font-bold text-[#5A4D41] dark:text-[#CFC4B4] pt-1 border-t border-[#E5D7BC] dark:border-[#3D334A]">
                      VD: {col.example}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: INTERACTIVE QUIZ */}
      {activeTab === "quiz" && (
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Level Selector for Quiz */}
          <div className="bg-[#FFFDF9] dark:bg-[#1A1622] border-2 border-[#D4C3A3] dark:border-[#4A3D58] rounded-3xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-black text-[#2D241E] dark:text-[#FFF8EE] uppercase tracking-wider">
              Chọn cấp độ luyện tập:
            </div>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleSelectQuizLevel(lvl)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black border transition cursor-pointer ${
                    quizLevelFilter === lvl
                      ? "bg-[#8B261D] text-white border-[#8B261D]"
                      : "bg-[#FBF6EC] dark:bg-[#251F30] text-[#4A3F35] dark:text-[#DFD5C5] border-[#D4C3A3] dark:border-[#4A3D58]"
                  }`}
                >
                  {lvl === "ALL" ? "Tất cả (N5–N1)" : lvl}
                </button>
              ))}
            </div>
          </div>

          {quizFinished ? (
            <div className="bg-[#FFFDF9] dark:bg-[#1A1622] border-2 border-[#D4C3A3] dark:border-[#4A3D58] rounded-3xl p-8 text-center space-y-5 shadow-md">
              <Sparkles className="w-12 h-12 text-[#C5A059] mx-auto" />
              <h2
                className="text-2xl sm:text-3xl font-black text-[#2D241E] dark:text-[#FFF8EE]"
                style={{ fontFamily: "'Noto Serif JP', serif" }}
              >
                Hoàn Thành Bài Luyện Tập!
              </h2>
              <div className="text-4xl font-black text-[#8B261D] dark:text-amber-300">
                {quizScore} / {filteredQuizList.length} câu đúng
              </div>
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#8B261D] text-white font-black text-sm hover:bg-[#6E1D16] transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm Lại Bộ Đề Này</span>
              </button>
            </div>
          ) : (
            currentQuestion && (
              <div className="bg-[#FFFDF9] dark:bg-[#1A1622] border-2 border-[#D4C3A3] dark:border-[#4A3D58] rounded-3xl p-6 sm:p-8 space-y-6 shadow-md">
                <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-[#6E5F51] dark:text-[#B8AC9B]">
                  <span className={`px-2.5 py-1 rounded-lg ${LEVEL_BADGE_STYLES[currentQuestion.level]}`}>
                    JLPT {currentQuestion.level}
                  </span>
                  <span>
                    Câu {quizIndex + 1} / {filteredQuizList.length} · Điểm: {quizScore}
                  </span>
                </div>

                <div className="space-y-2">
                  <div
                    className="text-xl sm:text-2xl font-black text-[#2D241E] dark:text-[#FFF8EE] leading-relaxed"
                    style={{ fontFamily: "'Noto Serif JP', serif" }}
                  >
                    {currentQuestion.question}
                  </div>
                  <div className="text-sm font-bold text-[#6E5F51] dark:text-[#B8AC9B]">
                    Nghĩa: "{currentQuestion.sentenceVi}"
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQuestion.options.map((opt) => {
                    const isCorrect = opt === currentQuestion.correctAnswer;
                    const isSelected = opt === selectedOption;
                    let btnStyle =
                      "bg-[#FBF6EC] dark:bg-[#251F30] border-[#D4C3A3] dark:border-[#4A3D58] text-[#2D241E] dark:text-[#FFF8EE] hover:border-[#8B261D]";
                    if (isAnswered) {
                      if (isCorrect) {
                        btnStyle = "bg-emerald-600 border-emerald-700 text-white";
                      } else if (isSelected) {
                        btnStyle = "bg-rose-600 border-rose-700 text-white";
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleAnswerQuiz(opt)}
                        className={`p-4 rounded-2xl border-2 text-left font-black text-base transition flex items-center justify-between cursor-pointer ${btnStyle}`}
                      >
                        <span style={{ fontFamily: "'Noto Serif JP', serif" }}>{opt}</span>
                        {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                        {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="bg-[#F6EFE2] dark:bg-[#231D2D] border border-[#D4C3A3] dark:border-[#4A3D58] rounded-2xl p-4 space-y-3">
                    <div className="text-sm font-bold text-[#2D241E] dark:text-[#FFF8EE] leading-relaxed">
                      <span className="font-black text-[#8B261D] dark:text-amber-300">Giải thích: </span>
                      {currentQuestion.explanation}
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#8B261D] text-white text-xs sm:text-sm font-black hover:bg-[#6E1D16] transition cursor-pointer"
                      >
                        <span>{quizIndex + 1 < filteredQuizList.length ? "Câu Tiếp Theo" : "Xem Kết Quả"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
