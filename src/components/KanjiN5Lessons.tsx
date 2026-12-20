import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  KANJI_N5_DATA,
  ALL_KANJI_N5_VOCAB,
} from '../data/kanjiN5Data';
import KanjiN5SlideView from './kanjiN5/KanjiN5SlideView';
import KanjiN5TopicListView from './kanjiN5/KanjiN5TopicListView';
import KanjiN5ConfusablesView from './kanjiN5/KanjiN5ConfusablesView';
import KanjiN5VocabBuilderView from './kanjiN5/KanjiN5VocabBuilderView';
import KanjiN5FlashcardView from './kanjiN5/KanjiN5FlashcardView';
import KanjiN5PracticeView from './kanjiN5/KanjiN5PracticeView';
import {
  ArrowLeft,
  Presentation,
  ListTree,
  SplitSquareVertical,
  Puzzle,
  Layers,
  PenTool,
  Flame,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

type MainTab =
  | 'slide'
  | 'list'
  | 'confusables'
  | 'vocab-builder'
  | 'flashcard'
  | 'practice';

const STORAGE_KEY = 'kanji_n5_state';
const VALID_KANJI_IDS = new Set(KANJI_N5_DATA.map((k) => k.id));
const VALID_VOCAB_IDS = new Set(ALL_KANJI_N5_VOCAB.map((v) => v.id));

interface PersistedKanjiN5State {
  learnedIds: number[];
  masteredVocabIds: string[];
  currentSlideIdx: number;
  streak: number;
  lastStudyDate: string | null;
  quizCorrect: number;
  quizTotal: number;
}

const TABS: {
  id: MainTab;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'slide', label: 'Học tập (Slide)', shortLabel: 'Học tập', icon: Presentation },
  { id: 'list', label: 'Danh sách chủ đề', shortLabel: 'Danh sách', icon: ListTree },
  { id: 'confusables', label: 'Soi cặp dễ nhầm', shortLabel: 'Cặp dễ nhầm', icon: SplitSquareVertical },
  { id: 'vocab-builder', label: 'Ghép từ & Điền câu', shortLabel: 'Ghép từ', icon: Puzzle },
  { id: 'flashcard', label: 'Flashcard 2 chế độ', shortLabel: 'Flashcard', icon: Layers },
  { id: 'practice', label: 'Trắc nghiệm - Ghép thẻ - Viết', shortLabel: 'Luyện tập', icon: PenTool },
];

export default function KanjiN5Lessons({ onGoBack }: { onGoBack: () => void }) {
  const [activeTab, setActiveTab] = useState<MainTab>('slide');
  const [currentSlideIdx, setCurrentSlideIdx] = useState<number>(0);
  const [learnedIds, setLearnedIds] = useState<Set<number>>(new Set());
  const [masteredVocabIds, setMasteredVocabIds] = useState<Set<string>>(new Set());
  const [streak, setStreak] = useState<number>(1);
  const [lastStudyDate, setLastStudyDate] = useState<string | null>(null);
  const [quizStats, setQuizStats] = useState<{ correct: number; total: number }>({
    correct: 0,
    total: 0,
  });
  const [isHydrated, setIsHydrated] = useState(false);

  // Japanese TTS Voice Detection
  const jpVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const [voiceLabel, setVoiceLabel] = useState<string>('TTS Nhật');

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceLabel('Không hỗ trợ âm thanh');
      return;
    }

    const pickBestJapaneseVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const jpVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
      if (jpVoices.length === 0) return;

      const preferred =
        jpVoices.find((v) => /google|kyoko|otoya|haruka|nanami|keita|ayumi|ichiro/i.test(v.name)) ||
        jpVoices[0];

      jpVoiceRef.current = preferred;
      setVoiceLabel(preferred.name.replace(/Microsoft |Google |Online \(Natural\) /gi, '').slice(0, 22));
    };

    pickBestJapaneseVoice();
    window.speechSynthesis.onvoiceschanged = pickBestJapaneseVoice;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, []);

  const speakJapanese = useCallback(
    (text: string, rate = 0.85, onEnd?: () => void) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        onEnd?.();
        return;
      }
      const cleaned = text.replace(/（[^）]*）|\([^)]*\)/g, '').trim();
      if (!cleaned) {
        onEnd?.();
        return;
      }

      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'ja-JP';
      utter.rate = rate;
      if (jpVoiceRef.current) {
        utter.voice = jpVoiceRef.current;
      }
      utter.onend = () => onEnd?.();
      utter.onerror = () => onEnd?.();
      window.speechSynthesis.speak(utter);
    },
    []
  );

  // Hydrate persisted state from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedKanjiN5State>;
        if (Array.isArray(parsed.learnedIds)) {
          const valid = parsed.learnedIds
            .map((id) => Number(id))
            .filter((id) => VALID_KANJI_IDS.has(id));
          setLearnedIds(new Set(valid));
        }
        if (Array.isArray(parsed.masteredVocabIds)) {
          const validVocab = parsed.masteredVocabIds.filter((id) => VALID_VOCAB_IDS.has(id));
          setMasteredVocabIds(new Set(validVocab));
        }
        if (typeof parsed.currentSlideIdx === 'number') {
          const clamped = Math.max(0, Math.min(KANJI_N5_DATA.length - 1, parsed.currentSlideIdx));
          setCurrentSlideIdx(clamped);
        }
        if (typeof parsed.streak === 'number' && parsed.streak >= 1) {
          setStreak(parsed.streak);
        }
        if (typeof parsed.lastStudyDate === 'string') {
          setLastStudyDate(parsed.lastStudyDate);
        }
        if (typeof parsed.quizCorrect === 'number' && typeof parsed.quizTotal === 'number') {
          setQuizStats({ correct: parsed.quizCorrect, total: parsed.quizTotal });
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save state & notify Dashboard / Firebase sync
  useEffect(() => {
    if (!isHydrated) return;
    const payload: PersistedKanjiN5State = {
      learnedIds: Array.from<number>(learnedIds).sort((a, b) => a - b),
      masteredVocabIds: Array.from<string>(masteredVocabIds),
      currentSlideIdx,
      streak,
      lastStudyDate,
      quizCorrect: quizStats.correct,
      quizTotal: quizStats.total,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      window.dispatchEvent(
        new CustomEvent('local-storage-changed', { detail: { key: STORAGE_KEY } })
      );
    } catch {
      // Ignore quota errors
    }
  }, [
    isHydrated,
    learnedIds,
    masteredVocabIds,
    currentSlideIdx,
    streak,
    lastStudyDate,
    quizStats,
  ]);

  const touchStudyStreak = useCallback(() => {
    const today = new Date().toISOString().slice(0, 10);
    setLastStudyDate((prevDate) => {
      if (prevDate === today) return prevDate;
      if (prevDate) {
        const prevMs = new Date(prevDate).getTime();
        const todayMs = new Date(today).getTime();
        const diffDays = Math.round((todayMs - prevMs) / 86400000);
        if (diffDays === 1) {
          setStreak((s) => s + 1);
        } else if (diffDays > 1) {
          setStreak(1);
        }
      }
      return today;
    });
  }, []);

  const handleToggleLearned = useCallback(
    (id: number) => {
      if (!VALID_KANJI_IDS.has(id)) return;
      setLearnedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
      touchStudyStreak();
    },
    [touchStudyStreak]
  );

  const handleToggleMasteredVocab = useCallback(
    (vocabId: string) => {
      if (!VALID_VOCAB_IDS.has(vocabId)) return;
      setMasteredVocabIds((prev) => {
        const next = new Set(prev);
        if (next.has(vocabId)) next.delete(vocabId);
        else next.add(vocabId);
        return next;
      });
      touchStudyStreak();
    },
    [touchStudyStreak]
  );

  const handleRecordQuizResult = useCallback(
    (isCorrect: boolean) => {
      setQuizStats((prev) => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        total: prev.total + 1,
      }));
      touchStudyStreak();
    },
    [touchStudyStreak]
  );

  const handleOpenInSlide = useCallback((kanjiId: number) => {
    const idx = KANJI_N5_DATA.findIndex((k) => k.id === kanjiId);
    if (idx !== -1) {
      setCurrentSlideIdx(idx);
      setActiveTab('slide');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const learnedPercent = Math.round((learnedIds.size / KANJI_N5_DATA.length) * 100);

  return (
    <div className="kanji-n5-washi-bg min-h-screen pb-14">
      {/* ===================================================================== */}
      {/* INDIGO HEADER BANNER + 6-SECTION NAVIGATION BAR                       */}
      {/* ===================================================================== */}
      <header className="sticky top-0 z-30 shadow-md">
        {/* Top Indigo Ink Bar matching the 85-Kanji HTML slide palette */}
        <div
          className="border-b border-white/15"
          style={{
            background: 'linear-gradient(120deg, #1e3a5f 0%, #264976 50%, #1e3a5f 100%)',
          }}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onGoBack}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold border border-white/15 whitespace-nowrap shrink-0 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại
              </button>

              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#c84b31] text-white font-kanji text-xl font-bold flex items-center justify-center shadow-sm shrink-0 border border-white/20">
                  漢
                </div>
                <div className="min-w-0">
                  <h1 className="text-sm sm:text-base md:text-lg font-extrabold text-white truncate">
                    85 Chữ Hán N5 Cơ Bản
                  </h1>
                  <p className="text-[11px] sm:text-xs text-sky-100/85 truncate">
                    8 chủ đề cốt lõi · Slide tương tác · Luyện đọc, ghép thẻ &amp; viết nét chuẩn
                  </p>
                </div>
              </div>
            </div>

            {/* Clean inline progress metadata (no bulky pills) */}
            <div className="flex items-center gap-3 sm:gap-4 text-xs font-bold text-white/95 tabular-nums">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>
                  {learnedIds.size}/85 chữ ({learnedPercent}%)
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-sky-100">
                <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
                <span>
                  {masteredVocabIds.size}/{ALL_KANJI_N5_VOCAB.length} từ
                </span>
              </div>
              <div className="flex items-center gap-1 text-amber-300">
                <Flame className="w-4 h-4 shrink-0" />
                <span>{streak} ngày</span>
              </div>
            </div>
          </div>

          {/* Subtle progress track along bottom of indigo bar */}
          <div className="h-1 w-full bg-black/20">
            <div
              className="h-full bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#c84b31] transition-all duration-500"
              style={{ width: `${learnedPercent}%` }}
            />
          </div>
        </div>

        {/* 6-Section Navigation Strip on Washi surface */}
        <nav
          aria-label="Chuyên mục Hán tự N5"
          className="bg-[#fbf8f3]/95 dark:bg-[#171420]/95 backdrop-blur-md border-b border-[#e7dfd1] dark:border-[#362f44]"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2 flex items-center gap-1.5 overflow-x-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition cursor-pointer border ${
                    isActive
                      ? 'bg-[#c84b31] text-white border-[#c84b31] shadow-sm'
                      : 'bg-white dark:bg-[#221d2e] text-[#1e3a5f] dark:text-[#e7dfd1] border-[#e7dfd1] dark:border-[#362f44] hover:border-[#1e3a5f] dark:hover:border-amber-500/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="hidden md:inline">{tab.label}</span>
                  <span className="md:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* ===================================================================== */}
      {/* ACTIVE SECTION CONTENT                                                */}
      {/* ===================================================================== */}
      <main className="max-w-7xl mx-auto px-3 sm:px-5 pt-5">
        {activeTab === 'slide' && (
          <KanjiN5SlideView
            currentIdx={currentSlideIdx}
            onChangeIdx={setCurrentSlideIdx}
            learnedIds={learnedIds}
            onToggleLearned={handleToggleLearned}
            speakJapanese={speakJapanese}
            voiceLabel={voiceLabel}
          />
        )}

        {activeTab === 'list' && (
          <KanjiN5TopicListView
            learnedIds={learnedIds}
            onToggleLearned={handleToggleLearned}
            onOpenInSlide={handleOpenInSlide}
            speakJapanese={speakJapanese}
          />
        )}

        {activeTab === 'confusables' && (
          <KanjiN5ConfusablesView
            onOpenInSlide={handleOpenInSlide}
            speakJapanese={speakJapanese}
          />
        )}

        {activeTab === 'vocab-builder' && (
          <KanjiN5VocabBuilderView
            masteredVocabIds={masteredVocabIds}
            onToggleMasteredVocab={handleToggleMasteredVocab}
            speakJapanese={speakJapanese}
          />
        )}

        {activeTab === 'flashcard' && (
          <KanjiN5FlashcardView
            learnedIds={learnedIds}
            onToggleLearned={handleToggleLearned}
            masteredVocabIds={masteredVocabIds}
            onToggleMasteredVocab={handleToggleMasteredVocab}
            onOpenInSlide={handleOpenInSlide}
            speakJapanese={speakJapanese}
          />
        )}

        {activeTab === 'practice' && (
          <KanjiN5PracticeView
            learnedIds={learnedIds}
            onToggleLearned={handleToggleLearned}
            onOpenInSlide={handleOpenInSlide}
            speakJapanese={speakJapanese}
            onRecordQuizResult={handleRecordQuizResult}
          />
        )}
      </main>
    </div>
  );
}
