import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  KANJI_N5_DATA,
  KANJI_N5_TOPICS,
  ALL_KANJI_N5_VOCAB,
  KanjiItem,
  FlattenedVocabItem,
} from '../../data/kanjiN5Data';
import { KanjiMnemonicIllustration } from '../../data/kanjiN5Svg';
import {
  Layers,
  BookOpen,
  Shuffle,
  RotateCcw,
  Volume2,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Presentation,
  Lightbulb,
  Filter,
  Sparkles,
} from 'lucide-react';

interface KanjiN5FlashcardViewProps {
  learnedIds: Set<number>;
  onToggleLearned: (id: number) => void;
  masteredVocabIds: Set<string>;
  onToggleMasteredVocab: (vocabId: string) => void;
  onOpenInSlide: (kanjiId: number) => void;
  speakJapanese: (text: string, rate?: number) => void;
}

type FlashMode = 'kanji' | 'vocab';

function shuffleList<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function KanjiN5FlashcardView({
  learnedIds,
  onToggleLearned,
  masteredVocabIds,
  onToggleMasteredVocab,
  onOpenInSlide,
  speakJapanese,
}: KanjiN5FlashcardViewProps) {
  const [mode, setMode] = useState<FlashMode>('kanji');
  const [topicId, setTopicId] = useState<number | 'all'>('all');
  const [onlyUnlearned, setOnlyUnlearned] = useState(false);
  const [showFuriganaFront, setShowFuriganaFront] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [isShuffled, setIsShuffled] = useState(false);

  // Build Kanji deck
  const kanjiDeck: KanjiItem[] = useMemo(() => {
    const filtered = KANJI_N5_DATA.filter((k) => {
      if (topicId !== 'all' && k.topicId !== topicId) return false;
      if (onlyUnlearned && learnedIds.has(k.id)) return false;
      return true;
    });
    return isShuffled ? shuffleList(filtered) : filtered;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, onlyUnlearned, isShuffled, shuffleSeed, learnedIds.size]);

  // Build Vocab deck
  const vocabDeck: FlattenedVocabItem[] = useMemo(() => {
    const filtered = ALL_KANJI_N5_VOCAB.filter((v) => {
      if (topicId !== 'all' && v.topicId !== topicId) return false;
      if (onlyUnlearned && masteredVocabIds.has(v.id)) return false;
      return true;
    });
    return isShuffled ? shuffleList(filtered) : filtered;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicId, onlyUnlearned, isShuffled, shuffleSeed, masteredVocabIds.size]);

  const activeDeckLength = mode === 'kanji' ? kanjiDeck.length : vocabDeck.length;
  const safeIdx = activeDeckLength > 0 ? Math.min(currentIndex, activeDeckLength - 1) : 0;

  const currentKanji = mode === 'kanji' ? kanjiDeck[safeIdx] : undefined;
  const currentVocab = mode === 'vocab' ? vocabDeck[safeIdx] : undefined;

  const handleModeSwitch = (nextMode: FlashMode) => {
    setMode(nextMode);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleTopicSwitch = (nextTopic: number | 'all') => {
    setTopicId(nextTopic);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handlePrev = useCallback(() => {
    if (activeDeckLength === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + activeDeckLength) % activeDeckLength);
  }, [activeDeckLength]);

  const handleNext = useCallback(() => {
    if (activeDeckLength === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % activeDeckLength);
  }, [activeDeckLength]);

  const handleSpeakCurrent = useCallback(() => {
    if (mode === 'kanji' && currentKanji) {
      const sample = currentKanji.vocabItems[0]?.word || currentKanji.kanji;
      speakJapanese(sample, 0.85);
    } else if (mode === 'vocab' && currentVocab) {
      speakJapanese(currentVocab.word, 0.85);
    }
  }, [mode, currentKanji, currentVocab, speakJapanese]);

  const handleMarkKnown = useCallback(
    (known: boolean) => {
      if (mode === 'kanji' && currentKanji) {
        const already = learnedIds.has(currentKanji.id);
        if (known && !already) onToggleLearned(currentKanji.id);
        if (!known && already) onToggleLearned(currentKanji.id);
      } else if (mode === 'vocab' && currentVocab) {
        const already = masteredVocabIds.has(currentVocab.id);
        if (known && !already) onToggleMasteredVocab(currentVocab.id);
        if (!known && already) onToggleMasteredVocab(currentVocab.id);
      }
      setIsFlipped(false);
      if (activeDeckLength > 1) {
        setCurrentIndex((prev) => (prev + 1) % activeDeckLength);
      }
    },
    [
      mode,
      currentKanji,
      currentVocab,
      learnedIds,
      masteredVocabIds,
      onToggleLearned,
      onToggleMasteredVocab,
      activeDeckLength,
    ]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSpeakCurrent();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, handleSpeakCurrent]);

  const topicMap = useMemo(() => {
    const m: Record<number, string> = {};
    KANJI_N5_TOPICS.forEach((t) => {
      m[t.id] = t.short;
    });
    return m;
  }, []);

  const currentIsKnown =
    mode === 'kanji' && currentKanji
      ? learnedIds.has(currentKanji.id)
      : mode === 'vocab' && currentVocab
      ? masteredVocabIds.has(currentVocab.id)
      : false;

  const progressPct =
    activeDeckLength > 0 ? Math.round(((safeIdx + 1) / activeDeckLength) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Control Panel */}
      <div className="bg-white dark:bg-[#1a1724] border border-[#e7dfd1] dark:border-[#362f44] rounded-2xl p-4 shadow-sm space-y-3">
        {/* Top Row: 2 Mode Switchers + Utility Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl bg-[#f5efe4] dark:bg-[#241f30] p-1 border border-[#e7dfd1] dark:border-[#362f44]">
            <button
              type="button"
              onClick={() => handleModeSwitch('kanji')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                mode === 'kanji'
                  ? 'bg-[#1e3a5f] text-white shadow-sm'
                  : 'text-[#1e3a5f] dark:text-[#d8d0c0] hover:bg-white/70 dark:hover:bg-[#2f283d]'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              Chế độ 1: Chữ Hán đơn (85)
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('vocab')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                mode === 'vocab'
                  ? 'bg-[#c84b31] text-white shadow-sm'
                  : 'text-[#1e3a5f] dark:text-[#d8d0c0] hover:bg-white/70 dark:hover:bg-[#2f283d]'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              Chế độ 2: Từ vựng ghép ({ALL_KANJI_N5_VOCAB.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'vocab' && (
              <button
                type="button"
                onClick={() => setShowFuriganaFront((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition cursor-pointer ${
                  showFuriganaFront
                    ? 'bg-[#fff7f5] dark:bg-[#c84b31]/20 border-[#f5d5cc] dark:border-[#c84b31]/50 text-[#c84b31] dark:text-[#fca5a5]'
                    : 'bg-[#fbf8f3] dark:bg-[#241f30] border-[#e7dfd1] dark:border-[#362f44] text-slate-700 dark:text-slate-300'
                }`}
              >
                {showFuriganaFront ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                {showFuriganaFront ? 'Đang hiện cách đọc' : 'Ẩn cách đọc mặt trước'}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setOnlyUnlearned((v) => !v);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap transition cursor-pointer ${
                onlyUnlearned
                  ? 'bg-[#fffbf2] dark:bg-amber-900/30 border-[#ecdcb8] dark:border-amber-700/60 text-[#b45309] dark:text-amber-300'
                  : 'bg-[#fbf8f3] dark:bg-[#241f30] border-[#e7dfd1] dark:border-[#362f44] text-slate-700 dark:text-slate-300'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              {onlyUnlearned ? 'Chỉ ôn chưa thuộc' : 'Tất cả thẻ'}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsShuffled(true);
                setShuffleSeed((s) => s + 1);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#fbf8f3] dark:bg-[#241f30] hover:bg-[#f3eadc] dark:hover:bg-[#2f283d] border border-[#e7dfd1] dark:border-[#362f44] text-[#1e3a5f] dark:text-[#f5eedb] whitespace-nowrap transition cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Xáo thẻ
            </button>

            {isShuffled && (
              <button
                type="button"
                onClick={() => {
                  setIsShuffled(false);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#fbf8f3] dark:bg-[#241f30] hover:bg-[#f3eadc] dark:hover:bg-[#2f283d] border border-[#e7dfd1] dark:border-[#362f44] text-slate-600 dark:text-slate-300 whitespace-nowrap transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Thứ tự gốc
              </button>
            )}
          </div>
        </div>

        {/* Topic Filter Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => handleTopicSwitch('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition cursor-pointer ${
              topicId === 'all'
                ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                : 'bg-[#fbf8f3] dark:bg-[#241f30] text-slate-700 dark:text-slate-300 border-[#e7dfd1] dark:border-[#362f44] hover:border-[#1e3a5f]/50'
            }`}
          >
            Tất cả 8 nhóm
          </button>
          {KANJI_N5_TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleTopicSwitch(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                topicId === t.id
                  ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                  : 'bg-[#fbf8f3] dark:bg-[#241f30] text-slate-700 dark:text-slate-300 border-[#e7dfd1] dark:border-[#362f44] hover:border-[#1e3a5f]/50'
              }`}
            >
              <span className="font-kanji mr-1">{t.badgeKanji}</span>
              {t.id}. {t.short}
            </button>
          ))}
        </div>
      </div>

      {/* Empty Deck State */}
      {activeDeckLength === 0 ? (
        <div className="bg-white dark:bg-[#1a1724] border border-[#e7dfd1] dark:border-[#362f44] rounded-2xl p-10 text-center space-y-3">
          <Sparkles className="w-10 h-10 mx-auto text-[#d97706]" />
          <h3 className="text-lg font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
            Tuyệt vời! Bạn đã thuộc hết bộ thẻ này.
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Tắt bộ lọc &ldquo;Chỉ ôn chưa thuộc&rdquo; hoặc chuyển sang nhóm khác để tiếp tục luyện tập.
          </p>
          <button
            type="button"
            onClick={() => {
              setOnlyUnlearned(false);
              setCurrentIndex(0);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-sm font-bold cursor-pointer transition"
          >
            <RotateCcw className="w-4 h-4" />
            Xem lại toàn bộ thẻ
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Progress Header */}
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 px-1">
            <span className="tabular-nums">
              Thẻ <strong className="text-[#1e3a5f] dark:text-[#f5eedb]">{safeIdx + 1}</strong> / {activeDeckLength}
              {' · '}
              {mode === 'kanji'
                ? `Đã thuộc ${learnedIds.size}/85 chữ`
                : `Đã thuộc ${masteredVocabIds.size}/${ALL_KANJI_N5_VOCAB.length} từ`}
            </span>
            <span className="hidden sm:inline text-[11px] text-slate-500 dark:text-slate-400">
              Space: Lật thẻ · ←/→: Chuyển thẻ · S: Nghe âm thanh
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-[#ebe3d4] dark:bg-[#2b2438] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                mode === 'kanji' ? 'bg-[#1e3a5f]' : 'bg-[#c84b31]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* 3D Flip Card Stage */}
          <div className="perspective-1000 w-full">
            <div
              onClick={() => setIsFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  setIsFlipped((f) => !f);
                }
              }}
              aria-label="Lật thẻ flashcard"
              className={`relative w-full min-h-[420px] sm:min-h-[440px] transform-style-3d transition-transform duration-500 cursor-pointer select-none ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* ================= FRONT FACE ================= */}
              <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-[#1a1724] border-2 border-[#e7dfd1] dark:border-[#3c344d] shadow-md flex flex-col justify-between p-5 sm:p-7">
                {mode === 'kanji' && currentKanji ? (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#1e3a5f] dark:text-sky-300">
                        #{String(currentKanji.id).padStart(2, '0')} · Nhóm {currentKanji.topicId}:{' '}
                        {topicMap[currentKanji.topicId]}
                      </span>
                      <div className="flex items-center gap-2">
                        {currentIsKnown && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-4 h-4" />
                            Đã thuộc
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSpeakCurrent();
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fff7f5] dark:bg-[#c84b31]/20 border border-[#f5d5cc] dark:border-[#c84b31]/50 text-[#c84b31] dark:text-[#fca5a5] text-xs font-bold hover:bg-[#feeae5] transition cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Nghe mẫu
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center my-auto py-4">
                      <div className="kanji-n5-grid w-48 h-48 sm:w-56 sm:h-56 rounded-2xl border-2 border-[#d8ccb8] dark:border-[#473d59] flex items-center justify-center shadow-inner">
                        <span className="font-kanji text-[128px] sm:text-[148px] leading-none text-[#1e3a5f] dark:text-[#f5eedb]">
                          {currentKanji.kanji}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span>{currentKanji.strokes} nét</span>
                        <span>·</span>
                        <span>Bộ {currentKanji.radical}</span>
                      </div>
                    </div>

                    <div className="text-center text-xs font-semibold text-slate-400 dark:text-slate-500">
                      Nhấn vào thẻ hoặc phím Space để xem Hán Việt, âm đọc và mẹo nhớ
                    </div>
                  </>
                ) : mode === 'vocab' && currentVocab ? (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#c84b31] dark:text-[#fca5a5]">
                        Chữ gốc: <span className="font-kanji text-sm">{currentVocab.parentKanji}</span> (
                        {currentVocab.parentHanviet}) · Nhóm {currentVocab.topicId}
                      </span>
                      <div className="flex items-center gap-2">
                        {currentIsKnown && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-4 h-4" />
                            Đã thuộc
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakJapanese(currentVocab.word, 0.85);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f3f7fc] dark:bg-sky-900/30 border border-[#d6e2f0] dark:border-sky-800 text-[#1e3a5f] dark:text-sky-300 text-xs font-bold hover:bg-[#e7eff9] transition cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Phát âm
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center my-auto py-8 text-center">
                      <div className="font-kanji text-5xl sm:text-7xl font-bold text-[#1e3a5f] dark:text-[#f5eedb] tracking-wide">
                        {currentVocab.word}
                      </div>
                      {showFuriganaFront && (
                        <div className="mt-3 text-lg sm:text-xl font-bold text-[#c84b31] dark:text-[#fca5a5]">
                          {currentVocab.reading}
                        </div>
                      )}
                    </div>

                    <div className="text-center text-xs font-semibold text-slate-400 dark:text-slate-500">
                      Nhấn vào thẻ hoặc phím Space để xem cách đọc, nghĩa và câu ví dụ
                    </div>
                  </>
                ) : null}
              </div>

              {/* ================= BACK FACE ================= */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-[#fffdf9] to-[#f8f2e6] dark:from-[#1f1b2b] dark:to-[#171321] border-2 border-[#1e3a5f]/35 dark:border-[#d97706]/50 shadow-lg flex flex-col justify-between p-5 sm:p-6 overflow-y-auto">
                {mode === 'kanji' && currentKanji ? (
                  <div className="space-y-3.5 my-auto">
                    {/* Header: Kanji + Hanko + Meaning + Open Slide */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#e7dfd1] dark:border-[#362f44]">
                      <div className="flex items-center gap-3">
                        <span className="font-kanji text-4xl font-bold text-[#1e3a5f] dark:text-[#f5eedb]">
                          {currentKanji.kanji}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="kanji-n5-hanko px-2 py-0.5 rounded text-xs font-extrabold tracking-wider">
                              {currentKanji.hanviet}
                            </span>
                            <span className="text-base sm:text-lg font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
                              {currentKanji.meaning}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {currentKanji.strokes} nét · Bộ {currentKanji.radical}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenInSlide(currentKanji.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-xs font-bold whitespace-nowrap transition cursor-pointer"
                      >
                        <Presentation className="w-3.5 h-3.5" />
                        Mở Slide
                      </button>
                    </div>

                    {/* Kun & On */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-xl bg-[#fff7f5] dark:bg-[#c84b31]/15 border border-[#f5d5cc] dark:border-[#c84b31]/40 px-3.5 py-2.5">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#c84b31] dark:text-[#fca5a5]">
                          Âm Kun (訓読み)
                        </div>
                        <div className="text-sm font-bold text-slate-800 dark:text-[#f5eedb] mt-0.5">
                          {currentKanji.kun}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#f3f7fc] dark:bg-sky-900/20 border border-[#d6e2f0] dark:border-sky-800/50 px-3.5 py-2.5">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-300">
                          Âm On (音読み)
                        </div>
                        <div className="text-sm font-bold text-slate-800 dark:text-[#f5eedb] mt-0.5">
                          {currentKanji.on}
                        </div>
                      </div>
                    </div>

                    {/* Mnemonic + Illustration */}
                    <div className="rounded-xl bg-gradient-to-r from-[#fffbf2] to-[#fbf4e4] dark:from-amber-950/35 dark:to-amber-900/20 border border-[#ecdcb8] dark:border-amber-700/40 p-3 flex items-center gap-3">
                      <div className="w-20 h-16 shrink-0 rounded-xl bg-white dark:bg-[#231d30] border border-[#ecdcb8] dark:border-amber-700/40 p-1 flex items-center justify-center overflow-hidden">
                        <KanjiMnemonicIllustration art={currentKanji.art} kanji={currentKanji.kanji} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#b45309] dark:text-amber-300">
                          <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                          Mẹo ghi nhớ
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-[#e8e0cf] leading-relaxed mt-0.5">
                          {currentKanji.mnemonic}
                        </p>
                      </div>
                    </div>

                    {/* 3 Sample Words */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {currentKanji.vocabItems.map((ex) => (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakJapanese(ex.word, 0.85);
                          }}
                          className="text-left rounded-xl bg-white dark:bg-[#241f30] border border-[#e7dfd1] dark:border-[#362f44] hover:border-[#c84b31] p-2.5 transition cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-kanji text-base font-bold text-[#1e3a5f] dark:text-[#f5eedb]">
                              {ex.word}
                            </span>
                            <Volume2 className="w-3.5 h-3.5 text-[#c84b31] shrink-0" />
                          </div>
                          <div className="text-xs font-semibold text-[#c84b31] dark:text-[#fca5a5]">
                            {ex.reading}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-300 truncate">
                            {ex.meaning}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : mode === 'vocab' && currentVocab ? (
                  <div className="space-y-4 my-auto">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e7dfd1] dark:border-[#362f44]">
                      <div>
                        <div className="font-kanji text-3xl sm:text-4xl font-bold text-[#1e3a5f] dark:text-[#f5eedb]">
                          {currentVocab.word}
                        </div>
                        <div className="text-base sm:text-lg font-extrabold text-[#c84b31] dark:text-[#fca5a5] mt-0.5">
                          {currentVocab.reading}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakJapanese(currentVocab.word, 0.85);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fff7f5] dark:bg-[#c84b31]/20 border border-[#f5d5cc] dark:border-[#c84b31]/50 text-[#c84b31] dark:text-[#fca5a5] text-xs font-bold cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Nghe từ
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenInSlide(currentVocab.parentKanjiId);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                        >
                          <Presentation className="w-3.5 h-3.5" />
                          Xem chữ {currentVocab.parentKanji}
                        </button>
                      </div>
                    </div>

                    {/* Meaning */}
                    <div className="rounded-xl bg-[#f3f7fc] dark:bg-sky-900/20 border border-[#d6e2f0] dark:border-sky-800/50 p-3.5">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-300">
                        Nghĩa tiếng Việt
                      </div>
                      <div className="text-lg font-extrabold text-[#1e3a5f] dark:text-[#f5eedb] mt-0.5">
                        {currentVocab.meaning}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                        Cấu tạo: <span className="font-semibold">{currentVocab.breakdown}</span>
                      </div>
                    </div>

                    {/* Bilingual Sentence */}
                    <div className="rounded-xl bg-gradient-to-r from-[#fffbf2] to-[#fbf4e4] dark:from-amber-950/35 dark:to-amber-900/20 border border-[#ecdcb8] dark:border-amber-700/40 p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#b45309] dark:text-amber-300">
                          Ví dụ ứng dụng N5
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakJapanese(currentVocab.sentenceJp, 0.85);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#b45309] dark:text-amber-300 hover:underline cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          Nghe câu
                        </button>
                      </div>
                      <p className="font-kanji text-base sm:text-lg font-bold text-[#1e3a5f] dark:text-[#f5eedb]">
                        {currentVocab.sentenceJp}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-[#e8e0cf]">
                        {currentVocab.sentenceVi}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white dark:bg-[#1a1724] hover:bg-[#f5efe4] dark:hover:bg-[#241f30] border border-[#e7dfd1] dark:border-[#362f44] text-[#1e3a5f] dark:text-[#f5eedb] text-sm font-bold whitespace-nowrap transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Thẻ trước
            </button>

            <button
              type="button"
              onClick={() => handleMarkKnown(false)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#fff7f5] dark:bg-[#c84b31]/20 hover:bg-[#feeae5] dark:hover:bg-[#c84b31]/30 border border-[#f5d5cc] dark:border-[#c84b31]/50 text-[#c84b31] dark:text-[#fca5a5] text-sm font-bold whitespace-nowrap transition cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
              Chưa nhớ
            </button>

            <button
              type="button"
              onClick={() => handleMarkKnown(true)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-sm font-bold whitespace-nowrap shadow-sm transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              {currentIsKnown ? 'Tiếp tục (Đã thuộc)' : 'Đã thuộc'}
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white dark:bg-[#1a1724] hover:bg-[#f5efe4] dark:hover:bg-[#241f30] border border-[#e7dfd1] dark:border-[#362f44] text-[#1e3a5f] dark:text-[#f5eedb] text-sm font-bold whitespace-nowrap transition cursor-pointer"
            >
              Thẻ sau
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
