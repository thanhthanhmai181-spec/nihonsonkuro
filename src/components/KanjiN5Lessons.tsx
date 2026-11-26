import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  KANJI_N5_DATA,
  KANJI_N5_TOPICS,
  CONFUSABLE_KANJI_CLUSTERS,
  ALL_KANJI_N5_VOCAB,
  KanjiItem,
  ConfusableCluster,
} from '../data/kanjiN5Data';

type FlattenedVocabItem = (typeof ALL_KANJI_N5_VOCAB)[number];
import {
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  Circle,
  Search,
  Sparkles,
  Layers,
  Puzzle,
  HelpCircle,
  PenTool,
  RotateCcw,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Flame,
  BookOpen,
  SplitSquareVertical,
  Trophy,
  RefreshCw,
  Check,
  X,
  Lightbulb,
  Gamepad2,
} from 'lucide-react';

interface ReviewData {
  level: number;
  nextReview: number;
  interval: number;
}

type MainTab =
  | 'dashboard'
  | 'learn'
  | 'confusables'
  | 'vocab-builder'
  | 'flashcard'
  | 'practice';

type VocabBuilderSubMode = 'assembly' | 'sentence' | 'blind-list';
type PracticeSubMode = 'quiz' | 'match-game' | 'write';
type QuizModeType = 'single' | 'vocab' | 'confusable' | 'sentence';

interface QuizQuestionItem {
  id: string;
  mode: QuizModeType;
  badgeText: string;
  promptTitle: string;
  mainDisplay: string;
  subDisplay?: string;
  contextJp?: string;
  contextVi?: string;
  options: {
    id: string;
    label: string;
    subLabel?: string;
    detailOnReveal?: string;
  }[];
  correctOptionId: string;
  explanation: string;
  audioText?: string;
}

interface MatchCardItem {
  uid: string;
  pairId: string;
  type: 'kanji' | 'reading';
  primaryText: string;
  secondaryText: string;
  audioText: string;
}

export default function KanjiN5Lessons({ onGoBack }: { onGoBack: () => void }) {
  // Navigation & Filters
  const [activeTab, setActiveTab] = useState<MainTab>('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState<number | 'all'>('all');
  const [learnStatusFilter, setLearnStatusFilter] = useState<'all' | 'learned' | 'unlearned'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hideFurigana, setHideFurigana] = useState<boolean>(false);
  const [hideMeaningInBlind, setHideMeaningInBlind] = useState<boolean>(false);
  const [revealedVocabIds, setRevealedVocabIds] = useState<Set<string>>(new Set());

  // Selected Kanji for Deep Inspector
  const [selectedKanji, setSelectedKanji] = useState<KanjiItem>(KANJI_N5_DATA[0]);

  // Persistent Progress State
  const [learnedIds, setLearnedIds] = useState<Set<number>>(new Set());
  const [masteredVocabIds, setMasteredVocabIds] = useState<Set<string>>(new Set());
  const [streak, setStreak] = useState(1);
  const [lastStudyDate, setLastStudyDate] = useState<string | null>(null);
  const [reviews, setReviews] = useState<Record<number, ReviewData>>({});
  const [quizStats, setQuizStats] = useState({ correct: 0, total: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  // Flashcard State (2 Modes: Single Kanji vs Compound Vocab)
  const [fcMode, setFcMode] = useState<'kanji' | 'vocab'>('kanji');
  const [fcTopicId, setFcTopicId] = useState<number | 'all'>('all');
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcOnlyUnmastered, setFcOnlyUnmastered] = useState(false);

  // Vocab Builder State
  const [vbSubMode, setVbSubMode] = useState<VocabBuilderSubMode>('assembly');
  const [vbTopicId, setVbTopicId] = useState<number | 'all'>('all');
  const [assemblyIndex, setAssemblyIndex] = useState(0);
  const [pickedTiles, setPickedTiles] = useState<{ char: string; tileIdx: number }[]>([]);
  const [assemblyResult, setAssemblyResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [assemblyScore, setAssemblyScore] = useState({ correct: 0, total: 0 });

  // Sentence Drill State (inside Vocab Builder)
  const [sentenceDrillIdx, setSentenceDrillIdx] = useState(0);
  const [sentencePickedId, setSentencePickedId] = useState<string | null>(null);
  const [sentenceScore, setSentenceScore] = useState({ correct: 0, total: 0 });

  // Practice Arena (Quiz, Match Game, Handwriting)
  const [practiceSubMode, setPracticeSubMode] = useState<PracticeSubMode>('quiz');
  const [quizMode, setQuizMode] = useState<QuizModeType>('vocab');
  const [quizTopicId, setQuizTopicId] = useState<number | 'all'>('all');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestionItem[]>([]);
  const [quizCurrentIdx, setQuizCurrentIdx] = useState(0);
  const [quizAnsweredId, setQuizAnsweredId] = useState<string | null>(null);
  const [quizSessionScore, setQuizSessionScore] = useState({ correct: 0, total: 0 });

  // Match Game State
  const [matchCards, setMatchCards] = useState<MatchCardItem[]>([]);
  const [matchSelectedCard, setMatchSelectedCard] = useState<MatchCardItem | null>(null);
  const [matchSolvedPairIds, setMatchSolvedPairIds] = useState<Set<string>>(new Set());
  const [matchWrongIds, setMatchWrongIds] = useState<Set<string>>(new Set());
  const [matchCombo, setMatchCombo] = useState(0);
  const [matchMoves, setMatchMoves] = useState(0);
  const [matchModeType, setMatchModeType] = useState<'vocab' | 'kanji'>('vocab');

  // Handwriting Canvas State
  const [writeKanjiIdx, setWriteKanjiIdx] = useState(0);
  const [showWriteTemplate, setShowWriteTemplate] = useState(true);
  const [strokeColor, setStrokeColor] = useState('#1e293b');
  const [strokeWidth, setStrokeWidth] = useState(12);
  const [writeEvalScore, setWriteEvalScore] = useState<number | null>(null);
  const [writeHistory, setWriteHistory] = useState<ImageData[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  // Japanese Text-To-Speech Helper
  const speakJapanese = useCallback((text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/\[|\]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.9;
      const voices = window.speechSynthesis.getVoices();
      const jaVoice = voices.find((v) => v.lang.includes('ja') || v.lang.includes('JP'));
      if (jaVoice) utterance.voice = jaVoice;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore TTS errors in unsupported environments
    }
  }, []);

  // Load saved state from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('kanji_n5_state');
      if (saved) {
        const data = JSON.parse(saved);
        if (Array.isArray(data.learnedIds)) setLearnedIds(new Set(data.learnedIds));
        if (Array.isArray(data.masteredVocabIds)) setMasteredVocabIds(new Set(data.masteredVocabIds));
        if (typeof data.hideFurigana === 'boolean') setHideFurigana(data.hideFurigana);
        if (typeof data.streak === 'number') setStreak(data.streak);
        if (data.lastStudyDate) setLastStudyDate(data.lastStudyDate);
        if (data.reviews) setReviews(data.reviews);
        setQuizStats({
          correct: data.quizCorrect || 0,
          total: data.quizTotal || 0,
        });

        const today = new Date().toDateString();
        if (data.lastStudyDate !== today) {
          const yesterday = new Date(Date.now() - 86400000).toDateString();
          if (data.lastStudyDate === yesterday) {
            setStreak((prev) => prev + 1);
          } else if (data.lastStudyDate) {
            setStreak(1);
          }
          setLastStudyDate(today);
        }
      } else {
        setLastStudyDate(new Date().toDateString());
      }
    } catch {
      setLastStudyDate(new Date().toDateString());
    }
    setIsLoaded(true);
  }, []);

  // Persist state to localStorage & notify Dashboard
  useEffect(() => {
    if (!isLoaded) return;
    const data = {
      learnedIds: Array.from(learnedIds),
      masteredVocabIds: Array.from(masteredVocabIds),
      hideFurigana,
      streak,
      lastStudyDate,
      reviews,
      quizCorrect: quizStats.correct,
      quizTotal: quizStats.total,
    };
    localStorage.setItem('kanji_n5_state', JSON.stringify(data));
    window.dispatchEvent(
      new CustomEvent('local-storage-changed', { detail: { key: 'kanji_n5_state' } })
    );
  }, [learnedIds, masteredVocabIds, hideFurigana, streak, lastStudyDate, reviews, quizStats, isLoaded]);

  // Toggle learned status for a single Kanji
  const toggleLearnedKanji = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const next = new Set(learnedIds);
    const nextReviews = { ...reviews };
    if (next.has(id)) {
      next.delete(id);
      delete nextReviews[id];
    } else {
      next.add(id);
      nextReviews[id] = {
        level: 1,
        nextReview: Date.now() + 86400000,
        interval: 1,
      };
    }
    setLearnedIds(next);
    setReviews(nextReviews);
  };

  // Toggle mastered status for a compound vocabulary word
  const toggleMasteredVocab = (vocabId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const next = new Set(masteredVocabIds);
    if (next.has(vocabId)) {
      next.delete(vocabId);
    } else {
      next.add(vocabId);
    }
    setMasteredVocabIds(next);
  };

  // Toggle temporary Furigana reveal for a single vocab item
  const toggleRevealSingleVocab = (vocabId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const next = new Set(revealedVocabIds);
    if (next.has(vocabId)) next.delete(vocabId);
    else next.add(vocabId);
    setRevealedVocabIds(next);
  };

  // Filtered Kanji List for Learn Tab
  const filteredKanjiList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KANJI_N5_DATA.filter((k) => {
      const matchTopic = selectedTopicId === 'all' || k.topicId === selectedTopicId;
      const matchStatus =
        learnStatusFilter === 'all' ||
        (learnStatusFilter === 'learned' && learnedIds.has(k.id)) ||
        (learnStatusFilter === 'unlearned' && !learnedIds.has(k.id));
      const matchQuery =
        !q ||
        k.kanji.includes(q) ||
        k.hanviet.toLowerCase().includes(q) ||
        k.meaning.toLowerCase().includes(q) ||
        k.on.toLowerCase().includes(q) ||
        k.kun.toLowerCase().includes(q) ||
        k.vocabItems.some(
          (v) =>
            v.word.includes(q) ||
            v.reading.includes(q) ||
            v.meaning.toLowerCase().includes(q) ||
            v.hanvietCompound.toLowerCase().includes(q)
        );
      return matchTopic && matchStatus && matchQuery;
    });
  }, [selectedTopicId, learnStatusFilter, searchQuery, learnedIds]);

  // Filtered Vocab List for Vocab Builder Tab
  const filteredVocabForBuilder = useMemo(() => {
    const pool =
      vbTopicId === 'all'
        ? ALL_KANJI_N5_VOCAB
        : ALL_KANJI_N5_VOCAB.filter((v) => v.topicId === vbTopicId);
    return pool.length > 0 ? pool : ALL_KANJI_N5_VOCAB;
  }, [vbTopicId]);

  // Current Word Assembly Target & Tile Tray
  const currentAssemblyVocab: FlattenedVocabItem = useMemo(() => {
    const safeIdx = assemblyIndex % filteredVocabForBuilder.length;
    return filteredVocabForBuilder[safeIdx] || ALL_KANJI_N5_VOCAB[0];
  }, [filteredVocabForBuilder, assemblyIndex]);

  const assemblyTrayTiles = useMemo(() => {
    const targetChars = Array.from(currentAssemblyVocab.word);
    const parent = KANJI_N5_DATA.find((k) => k.id === currentAssemblyVocab.parentKanjiId);
    const distractors: string[] = [];

    // 1. Add confusable look-alike Kanji from parent first!
    if (parent) {
      parent.confusables.forEach((c) => {
        if (!targetChars.includes(c.kanji) && !distractors.includes(c.kanji)) {
          distractors.push(c.kanji);
        }
      });
    }

    // 2. Add characters from other words in the same topic
    const sameTopicKanji = KANJI_N5_DATA.filter(
      (k) => k.topicId === currentAssemblyVocab.topicId
    ).map((k) => k.kanji);
    for (const ch of sameTopicKanji) {
      if (distractors.length >= 6) break;
      if (!targetChars.includes(ch) && !distractors.includes(ch)) {
        distractors.push(ch);
      }
    }

    // 3. Fallback common N5 characters if needed
    const fallbackChars = ['日', '本', '人', '大', '学', '生', '先', '見', '行', '来', '時', '間'];
    for (const ch of fallbackChars) {
      if (distractors.length >= Math.max(5, 8 - targetChars.length)) break;
      if (!targetChars.includes(ch) && !distractors.includes(ch)) {
        distractors.push(ch);
      }
    }

    const combined = [...targetChars, ...distractors.slice(0, Math.max(4, 8 - targetChars.length))];
    // Deterministic shuffle based on vocab ID and assemblyIndex
    return combined
      .map((char: string, idx: number) => ({
        char,
        idx,
        sortKey:
          ((char.charCodeAt(0) * 31 + idx * 17 + assemblyIndex * 13) % 101),
      }))
      .sort((a, b) => a.sortKey - b.sortKey);
  }, [currentAssemblyVocab, assemblyIndex]);

  const handlePickAssemblyTile = (char: string, tileIdx: number) => {
    if (assemblyResult === 'correct') return;
    if (pickedTiles.some((t) => t.tileIdx === tileIdx)) return;
    const targetChars = Array.from(currentAssemblyVocab.word);
    const nextPicked = [...pickedTiles, { char, tileIdx }];
    setPickedTiles(nextPicked);

    if (nextPicked.length === targetChars.length) {
      const builtWord = nextPicked.map((t) => t.char).join('');
      if (builtWord === currentAssemblyVocab.word) {
        setAssemblyResult('correct');
        setAssemblyScore((s) => ({ correct: s.correct + 1, total: s.total + 1 }));
        speakJapanese(currentAssemblyVocab.word);
      } else {
        setAssemblyResult('wrong');
        setAssemblyScore((s) => ({ ...s, total: s.total + 1 }));
      }
    } else {
      setAssemblyResult('idle');
    }
  };

  const handleRemovePickedTile = (positionIdx: number) => {
    if (assemblyResult === 'correct') return;
    const next = pickedTiles.filter((_, i) => i !== positionIdx);
    setPickedTiles(next);
    setAssemblyResult('idle');
  };

  const nextAssemblyWord = () => {
    setPickedTiles([]);
    setAssemblyResult('idle');
    setAssemblyIndex((prev) => (prev + 1) % filteredVocabForBuilder.length);
  };

  // Sentence Context Drill Question Generator (inside Vocab Builder)
  const currentSentenceDrill = useMemo(() => {
    const safeIdx = sentenceDrillIdx % filteredVocabForBuilder.length;
    const target = filteredVocabForBuilder[safeIdx] || ALL_KANJI_N5_VOCAB[0];

    // Pick 3 visually or topically similar compound vocabulary distractors
    const sameTopicPool = ALL_KANJI_N5_VOCAB.filter(
      (v) => v.id !== target.id && (v.topicId === target.topicId || v.word.length === target.word.length)
    );
    const distractors: FlattenedVocabItem[] = [];
    const step = Math.max(1, Math.floor(sameTopicPool.length / 4));
    for (let i = 0; i < sameTopicPool.length && distractors.length < 3; i += step) {
      const candidate = sameTopicPool[(i + safeIdx * 3) % sameTopicPool.length];
      if (
        candidate &&
        candidate.word !== target.word &&
        !distractors.some((d) => d.word === candidate.word)
      ) {
        distractors.push(candidate);
      }
    }

    const options = [target, ...distractors].sort(
      (a, b) =>
        ((a.word.charCodeAt(0) * 19 + safeIdx * 7) % 53) -
        ((b.word.charCodeAt(0) * 19 + safeIdx * 7) % 53)
    );

    const maskedSentence = target.sentenceJp.includes(target.word)
      ? target.sentenceJp.replace(target.word, ' [ ＿＿＿ ] ')
      : `[ ＿＿＿ ] · ${target.sentenceJp}`;

    return {
      target,
      maskedSentence,
      options,
    };
  }, [filteredVocabForBuilder, sentenceDrillIdx]);

  // Flashcard Deck Computation
  const flashcardDeck = useMemo(() => {
    if (fcMode === 'kanji') {
      return KANJI_N5_DATA.filter((k) => {
        const matchTopic = fcTopicId === 'all' || k.topicId === fcTopicId;
        const matchMastery = !fcOnlyUnmastered || !learnedIds.has(k.id);
        return matchTopic && matchMastery;
      });
    } else {
      return ALL_KANJI_N5_VOCAB.filter((v) => {
        const matchTopic = fcTopicId === 'all' || v.topicId === fcTopicId;
        const matchMastery = !fcOnlyUnmastered || !masteredVocabIds.has(v.id);
        return matchTopic && matchMastery;
      });
    }
  }, [fcMode, fcTopicId, fcOnlyUnmastered, learnedIds, masteredVocabIds]);

  // Build Multi-Dimensional Quiz Questions
  const generateMultiQuiz = useCallback(
    (mode: QuizModeType, topicFilter: number | 'all') => {
      const kanjiPool =
        topicFilter === 'all'
          ? KANJI_N5_DATA
          : KANJI_N5_DATA.filter((k) => k.topicId === topicFilter);
      const vocabPool =
        topicFilter === 'all'
          ? ALL_KANJI_N5_VOCAB
          : ALL_KANJI_N5_VOCAB.filter((v) => v.topicId === topicFilter);

      const questions: QuizQuestionItem[] = [];

      if (mode === 'single') {
        const shuffled = [...kanjiPool].sort(() => Math.random() - 0.5).slice(0, 10);
        shuffled.forEach((k, idx) => {
          const wrongPool = KANJI_N5_DATA.filter((item) => item.id !== k.id)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
          const opts = [k, ...wrongPool]
            .sort(() => Math.random() - 0.5)
            .map((item) => ({
              id: String(item.id),
              label: `${item.hanviet} — ${item.meaning}`,
              subLabel: `On: ${item.on} · Kun: ${item.kun}`,
              detailOnReveal: `Chữ ${item.kanji} (${item.hanviet}): ${item.mnemonic}`,
            }));
          questions.push({
            id: `single-${k.id}-${idx}`,
            mode: 'single',
            badgeText: 'MẶT CHỮ HÁN ĐƠN',
            promptTitle: 'Chữ Hán dưới đây có âm Hán Việt và ý nghĩa là gì?',
            mainDisplay: k.kanji,
            subDisplay: `${k.strokes} nét · Bộ ${k.radical}`,
            options: opts,
            correctOptionId: String(k.id),
            explanation: `${k.kanji} (${k.hanviet} - ${k.meaning}): ${k.visualCue}. ${k.mnemonic}`,
            audioText: k.vocabItems[0]?.word || k.kanji,
          });
        });
      } else if (mode === 'vocab') {
        const shuffled = [...vocabPool].sort(() => Math.random() - 0.5).slice(0, 10);
        shuffled.forEach((v, idx) => {
          const wrongPool = ALL_KANJI_N5_VOCAB.filter((item) => item.word !== v.word)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
          const opts = [v, ...wrongPool]
            .sort(() => Math.random() - 0.5)
            .map((item) => ({
              id: item.id,
              label: `${item.reading} — ${item.meaning}`,
              subLabel: `Hán Việt: ${item.hanvietCompound}`,
              detailOnReveal: `${item.word} = ${item.breakdown}`,
            }));
          questions.push({
            id: `vocab-${v.id}-${idx}`,
            mode: 'vocab',
            badgeText: 'ĐỌC MẶT CHỮ TỪ VỰNG GHÉP',
            promptTitle: 'Hãy chọn cách đọc Hiragana và nghĩa đúng của từ vựng chữ Hán này:',
            mainDisplay: v.word,
            subDisplay: `Gợi ý cấu tạo: Thuộc nhóm chữ ${v.parentKanji} (${v.parentHanviet})`,
            contextJp: v.sentenceJp,
            contextVi: v.sentenceVi,
            options: opts,
            correctOptionId: v.id,
            explanation: `${v.word} đọc là 「${v.reading}」 (${v.hanvietCompound} - ${v.meaning}). Chiết tự: ${v.breakdown}.`,
            audioText: v.word,
          });
        });
      } else if (mode === 'confusable') {
        const shuffled = [...kanjiPool].sort(() => Math.random() - 0.5).slice(0, 10);
        shuffled.forEach((k, idx) => {
          // Use the kanji's own confusable pairs as primary distractors!
          const confusableChars = k.confusables.map((c) => ({
            id: `conf-${c.kanji}`,
            label: c.kanji,
            subLabel: 'Cẩn thận nét dễ nhầm!',
            detailOnReveal: `${c.kanji} (${c.hanviet} - ${c.meaning}): ${c.diffTip}`,
          }));
          const extraExtras = KANJI_N5_DATA.filter(
            (x) => x.kanji !== k.kanji && !k.confusables.some((c) => c.kanji === x.kanji)
          )
            .sort(() => Math.random() - 0.5)
            .slice(0, Math.max(0, 3 - confusableChars.length))
            .map((x) => ({
              id: `extra-${x.kanji}`,
              label: x.kanji,
              subLabel: 'Phân biệt nét chữ',
              detailOnReveal: `${x.kanji} (${x.hanviet} - ${x.meaning})`,
            }));

          const correctOpt = {
            id: `correct-${k.kanji}`,
            label: k.kanji,
            subLabel: 'Chọn mặt chữ đúng',
            detailOnReveal: `Đúng! ${k.kanji} (${k.hanviet} - ${k.meaning}): ${k.visualCue}`,
          };

          const opts = [correctOpt, ...confusableChars.slice(0, 3), ...extraExtras]
            .slice(0, 4)
            .sort(() => Math.random() - 0.5);

          questions.push({
            id: `confusable-${k.id}-${idx}`,
            mode: 'confusable',
            badgeText: 'SOI CẶP CHỮ DỄ NHẦM MẶT CHỮ',
            promptTitle: `Đâu là mặt chữ Hán của chữ 「${k.hanviet}」 có nghĩa là "${k.meaning}"?`,
            mainDisplay: `${k.hanviet} · ${k.meaning}`,
            subDisplay: `Gợi ý nét: ${k.visualCue}`,
            options: opts,
            correctOptionId: correctOpt.id,
            explanation: `Chữ ${k.kanji} (${k.hanviet} - ${k.meaning}). So sánh: ${
              k.confusables[0]?.diffTip || k.mnemonic
            }`,
            audioText: k.kanji,
          });
        });
      } else {
        // Sentence fill-in mode
        const shuffled = [...vocabPool].sort(() => Math.random() - 0.5).slice(0, 10);
        shuffled.forEach((v, idx) => {
          const masked = v.sentenceJp.includes(v.word)
            ? v.sentenceJp.replace(v.word, ' [ ＿＿＿ ] ')
            : `[ ＿＿＿ ] (${v.sentenceJp})`;
          const wrongPool = ALL_KANJI_N5_VOCAB.filter((item) => item.word !== v.word)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
          const opts = [v, ...wrongPool]
            .sort(() => Math.random() - 0.5)
            .map((item) => ({
              id: item.id,
              label: item.word,
              subLabel: 'Chọn mặt chữ từ vựng',
              detailOnReveal: `${item.word} (${item.reading}) = ${item.meaning} [${item.breakdown}]`,
            }));

          questions.push({
            id: `sentence-${v.id}-${idx}`,
            mode: 'sentence',
            badgeText: 'ĐIỀN TỪ VỰNG CHỮ HÁN VÀO CÂU',
            promptTitle: 'Chọn từ vựng chữ Hán thích hợp nhất để điền vào chỗ trống:',
            mainDisplay: masked,
            subDisplay: `Nghĩa câu: "${v.sentenceVi}" (Cần từ mang nghĩa: ${v.meaning})`,
            options: opts,
            correctOptionId: v.id,
            explanation: `Đáp án là 「${v.word}」 (${v.reading} - ${v.meaning}). Câu hoàn chỉnh: ${v.sentenceJp}`,
            audioText: v.sentenceJp,
          });
        });
      }

      setQuizQuestions(questions);
      setQuizCurrentIdx(0);
      setQuizAnsweredId(null);
      setQuizSessionScore({ correct: 0, total: 0 });
    },
    []
  );

  // Initialize quiz when entering Practice tab or changing mode/topic
  useEffect(() => {
    generateMultiQuiz(quizMode, quizTopicId);
  }, [quizMode, quizTopicId, generateMultiQuiz]);

  const handleSelectQuizOption = (optionId: string) => {
    if (quizAnsweredId) return;
    const currentQ = quizQuestions[quizCurrentIdx];
    if (!currentQ) return;
    setQuizAnsweredId(optionId);
    const isCorrect = optionId === currentQ.correctOptionId;
    setQuizSessionScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
    setQuizStats((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
    if (currentQ.audioText) {
      speakJapanese(currentQ.audioText);
    }
  };

  // Initialize 12-Card Memory Match Arena
  const initMatchGame = useCallback(
    (type: 'vocab' | 'kanji', topicFilter: number | 'all') => {
      const cards: MatchCardItem[] = [];
      if (type === 'vocab') {
        const pool =
          topicFilter === 'all'
            ? ALL_KANJI_N5_VOCAB
            : ALL_KANJI_N5_VOCAB.filter((v) => v.topicId === topicFilter);
        const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, 6);
        picked.forEach((v) => {
          cards.push({
            uid: `kanji-${v.id}`,
            pairId: v.id,
            type: 'kanji',
            primaryText: v.word,
            secondaryText: `Chữ Hán ghép`,
            audioText: v.word,
          });
          cards.push({
            uid: `read-${v.id}`,
            pairId: v.id,
            type: 'reading',
            primaryText: v.reading,
            secondaryText: `${v.meaning} (${v.hanvietCompound})`,
            audioText: v.word,
          });
        });
      } else {
        const pool =
          topicFilter === 'all'
            ? KANJI_N5_DATA
            : KANJI_N5_DATA.filter((k) => k.topicId === topicFilter);
        const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, 6);
        picked.forEach((k) => {
          cards.push({
            uid: `kanji-${k.id}`,
            pairId: String(k.id),
            type: 'kanji',
            primaryText: k.kanji,
            secondaryText: `${k.strokes} nét · Bộ ${k.radical}`,
            audioText: k.kanji,
          });
          cards.push({
            uid: `read-${k.id}`,
            pairId: String(k.id),
            type: 'reading',
            primaryText: `${k.hanviet} — ${k.meaning}`,
            secondaryText: `${k.on !== '-' ? k.on : k.kun}`,
            audioText: k.kanji,
          });
        });
      }

      setMatchCards(cards.sort(() => Math.random() - 0.5));
      setMatchSelectedCard(null);
      setMatchSolvedPairIds(new Set());
      setMatchWrongIds(new Set());
      setMatchCombo(0);
      setMatchMoves(0);
    },
    []
  );

  useEffect(() => {
    if (practiceSubMode === 'match-game') {
      initMatchGame(matchModeType, quizTopicId);
    }
  }, [practiceSubMode, matchModeType, quizTopicId, initMatchGame]);

  const handleMatchCardClick = (card: MatchCardItem) => {
    if (matchSolvedPairIds.has(card.pairId)) return;
    if (matchWrongIds.size > 0) return;
    if (matchSelectedCard?.uid === card.uid) {
      setMatchSelectedCard(null);
      return;
    }

    if (!matchSelectedCard) {
      setMatchSelectedCard(card);
      if (card.type === 'kanji') speakJapanese(card.audioText);
      return;
    }

    setMatchMoves((m) => m + 1);
    if (matchSelectedCard.pairId === card.pairId && matchSelectedCard.uid !== card.uid) {
      // Match success!
      const nextSolved = new Set(matchSolvedPairIds);
      nextSolved.add(card.pairId);
      setMatchSolvedPairIds(nextSolved);
      setMatchSelectedCard(null);
      setMatchCombo((c) => c + 1);
      speakJapanese(card.audioText);
    } else {
      // Mismatch
      const wrongSet = new Set([matchSelectedCard.uid, card.uid]);
      setMatchWrongIds(wrongSet);
      setMatchCombo(0);
      setTimeout(() => {
        setMatchWrongIds(new Set());
        setMatchSelectedCard(null);
      }, 650);
    }
  };

  // Handwriting Canvas Lifecycle
  const clearWriteCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setWriteEvalScore(null);
    setWriteHistory([]);
  }, []);

  useEffect(() => {
    if (activeTab === 'practice' && practiceSubMode === 'write') {
      clearWriteCanvas();
    }
  }, [activeTab, practiceSubMode, writeKanjiIdx, clearWriteCanvas]);

  const getCanvasCoordinates = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;
    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const startCanvasDrawing = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setWriteHistory((prev) => [...prev.slice(-15), snapshot]);
    }
    isDrawingRef.current = true;
    lastPosRef.current = getCanvasCoordinates(e);
  };

  const drawOnCanvas = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pos = getCanvasCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    lastPosRef.current = pos;
  };

  const stopCanvasDrawing = () => {
    isDrawingRef.current = false;
  };

  const undoWriteStroke = () => {
    if (writeHistory.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const prev = writeHistory[writeHistory.length - 1];
    ctx.putImageData(prev, 0, 0);
    setWriteHistory((h) => h.slice(0, -1));
  };

  const evaluateHandwriting = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const userImg = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let userPixels = 0;
    for (let i = 3; i < userImg.length; i += 4) {
      if (userImg[i] > 50) userPixels++;
    }
    if (userPixels < 300) {
      setWriteEvalScore(15);
      return;
    }

    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tCtx = tempCanvas.getContext('2d');
    if (!tCtx) return;

    const targetKanji = KANJI_N5_DATA[writeKanjiIdx]?.kanji || '一';
    tCtx.font = '210px "Noto Serif JP", serif';
    tCtx.textAlign = 'center';
    tCtx.textBaseline = 'middle';
    tCtx.fillStyle = '#000';
    tCtx.fillText(targetKanji, canvas.width / 2, canvas.height / 2 + 12);

    const targetImg = tCtx.getImageData(0, 0, canvas.width, canvas.height).data;
    let overlap = 0;
    let targetPixels = 0;
    for (let i = 3; i < targetImg.length; i += 4) {
      const isTarget = targetImg[i] > 50;
      const isUser = userImg[i] > 50;
      if (isTarget) targetPixels++;
      if (isTarget && isUser) overlap++;
    }
    const coverage = overlap / Math.max(1, targetPixels);
    const penalty = Math.max(0, (userPixels - targetPixels * 1.45) / (targetPixels * 2));
    const raw = Math.min(99, Math.max(45, Math.round((coverage * 1.55 - penalty) * 100)));
    setWriteEvalScore(raw);
  };

  // Summary metrics
  const totalKanjiCount = KANJI_N5_DATA.length; // 103
  const totalVocabCount = ALL_KANJI_N5_VOCAB.length;
  const dueReviewsCount = useMemo(() => {
    const now = Date.now();
    return Object.entries(reviews).filter(
      ([id, r]) => learnedIds.has(Number(id)) && (r as ReviewData).nextReview <= now
    ).length;
  }, [reviews, learnedIds]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 pb-16">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onGoBack}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Hán Tự N5 Toàn Diện · 103 Chữ & Từ Vựng Đi Kèm
                </h1>
              </div>
              <p className="text-xs text-slate-500 font-medium tabular-nums">
                Đã thuộc <strong className="text-indigo-600">{learnedIds.size}/{totalKanjiCount}</strong> chữ Hán đơn · Nhớ mặt chữ <strong className="text-emerald-600">{masteredVocabIds.size}/{totalVocabCount}</strong> từ vựng ghép · Chuỗi <strong className="text-amber-600">{streak} ngày</strong>
              </p>
            </div>
          </div>

          {/* Global Blind Reading Mode Toggle (Che Furigana để nhớ mặt chữ từ vựng) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setHideFurigana((prev) => !prev);
                setRevealedVocabIds(new Set());
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer border ${
                hideFurigana
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
              title="Che cách đọc Hiragana để ép não nhìn và nhớ mặt chữ Hán của từ vựng đi kèm"
            >
              {hideFurigana ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>Che Furigana Từ Vựng: {hideFurigana ? 'ĐANG BẬT' : 'TẮT'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto no-scrollbar border-t border-slate-100">
          <nav className="flex items-center gap-1 py-1.5 min-w-max">
            {[
              { id: 'dashboard', label: '10 Chủ Đề & Lộ Trình', icon: Layers },
              { id: 'learn', label: 'Học Chiết Tự & Từ Vựng', icon: BookOpen },
              { id: 'confusables', label: 'Soi Cặp Chữ Dễ Nhầm', icon: SplitSquareVertical },
              { id: 'vocab-builder', label: 'Xưởng Ghép Từ & Điền Câu', icon: Puzzle },
              { id: 'flashcard', label: 'Flashcard 2 Chế Độ', icon: Sparkles },
              { id: 'practice', label: 'Trắc Nghiệm · Ghép Thẻ · Viết', icon: Gamepad2 },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as MainTab)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        {/* =====================================================================
            TAB 1: DASHBOARD & 10 THEMATIC CHAPTERS
        ===================================================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Top Method Banner explaining the 2-pillar mastery system */}
            <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Phương Pháp Nhớ Sâu Hán Tự N5 Mới
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                    Nhớ Mặt Chữ Hán Đơn + Nhớ Mặt Chữ Từ Vựng Đi Kèm
                  </h2>
                  <p className="text-sm text-indigo-100/90 leading-relaxed">
                    Thay vì học vẹt từng chữ rời rạc, lộ trình chia <strong>103 chữ Hán N5 thành 10 chủ đề</strong> kết hợp <strong>Chiết tự tượng hình</strong>, <strong>Bảng soi 10 cặp chữ dễ nhầm nét</strong> và <strong>Xưởng lắp ghép từ vựng & chế độ che Furigana</strong> giúp học viên đọc thông viết thạo cả chữ đơn lẫn từ ghép trong câu.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2.5">
                    <button
                      onClick={() => setActiveTab('learn')}
                      className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm transition-colors cursor-pointer"
                    >
                      Bắt đầu học Chiết tự & Từ vựng →
                    </button>
                    <button
                      onClick={() => setActiveTab('vocab-builder')}
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors cursor-pointer border border-white/20"
                    >
                      Luyện Xưởng Ghép Từ Vựng
                    </button>
                    <button
                      onClick={() => setActiveTab('confusables')}
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors cursor-pointer border border-white/20"
                    >
                      Soi 10 Nhóm Chữ Dễ Nhầm
                    </button>
                  </div>
                </div>

                {/* 4 KPI Metrics */}
                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-4">
                    <div className="text-xs text-indigo-200 font-medium">Chữ Hán Đơn Đã Thuộc</div>
                    <div className="text-2xl sm:text-3xl font-black tabular-nums mt-1">
                      {learnedIds.size} <span className="text-base font-normal text-indigo-200">/ {totalKanjiCount}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden mt-2">
                      <div
                        className="h-full bg-amber-400 transition-all"
                        style={{ width: `${Math.round((learnedIds.size / totalKanjiCount) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-4">
                    <div className="text-xs text-indigo-200 font-medium">Từ Vựng Ghép Đã Nhớ Mặt Chữ</div>
                    <div className="text-2xl sm:text-3xl font-black tabular-nums mt-1 text-emerald-300">
                      {masteredVocabIds.size} <span className="text-base font-normal text-indigo-200">/ {totalVocabCount}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden mt-2">
                      <div
                        className="h-full bg-emerald-400 transition-all"
                        style={{ width: `${Math.round((masteredVocabIds.size / totalVocabCount) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-4">
                    <div className="text-xs text-indigo-200 font-medium">Độ Chính Xác Trắc Nghiệm</div>
                    <div className="text-2xl font-black tabular-nums mt-1">
                      {quizStats.total > 0
                        ? `${Math.round((quizStats.correct / quizStats.total) * 100)}%`
                        : '—'}
                    </div>
                    <div className="text-xs text-indigo-200 mt-1 tabular-nums">
                      Đúng {quizStats.correct}/{quizStats.total} câu
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-4">
                    <div className="text-xs text-indigo-200 font-medium">Cần Ôn Tập SRS Hôm Nay</div>
                    <div className="text-2xl font-black tabular-nums mt-1 text-amber-300">
                      {dueReviewsCount} chữ
                    </div>
                    <div className="text-xs text-indigo-200 mt-1 flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-amber-400" /> Chuỗi {streak} ngày liên tiếp
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 10 Thematic Topics Grid */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Lộ Trình 10 Chủ Đề Hán Tự N5 (Đủ 103 Chữ Chuẩn JLPT)
                  </h3>
                  <p className="text-sm text-slate-500">
                    Chọn từng chủ đề nhỏ (9–12 chữ) để học chiết tự, nhớ mặt chữ từ vựng đi kèm và làm bài tập lắp ghép từ.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {KANJI_N5_TOPICS.map((topic) => {
                  const topicKanji = KANJI_N5_DATA.filter((k) => k.topicId === topic.id);
                  const learnedInTopic = topicKanji.filter((k) => learnedIds.has(k.id)).length;
                  const topicVocab = ALL_KANJI_N5_VOCAB.filter((v) => v.topicId === topic.id);
                  const masteredVocabInTopic = topicVocab.filter((v) =>
                    masteredVocabIds.has(v.id)
                  ).length;
                  const pct =
                    topicKanji.length > 0
                      ? Math.round((learnedInTopic / topicKanji.length) * 100)
                      : 0;

                  return (
                    <div
                      key={topic.id}
                      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 font-serif font-bold text-xl flex items-center justify-center shrink-0">
                              {topic.badgeKanji}
                            </span>
                            <div>
                              <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                                Chủ đề {topic.id} · {topicKanji.length} chữ · {topicVocab.length} từ ghép
                              </div>
                              <h4 className="text-base font-extrabold text-slate-900">
                                {topic.title.replace(/^Chủ đề \d+\s*·\s*/, '')}
                              </h4>
                            </div>
                          </div>
                          <span className="text-xs font-extrabold tabular-nums text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                            {learnedInTopic}/{topicKanji.length}
                          </span>
                        </div>

                        <p className="text-xs text-slate-500 mt-2">{topic.description}</p>

                        {/* Kanji Character Strip Preview */}
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {topicKanji.map((k) => {
                            const isDone = learnedIds.has(k.id);
                            return (
                              <button
                                key={k.id}
                                onClick={() => {
                                  setSelectedTopicId(topic.id);
                                  setSelectedKanji(k);
                                  setActiveTab('learn');
                                }}
                                title={`${k.kanji} (${k.hanviet} - ${k.meaning})`}
                                className={`w-8 h-8 rounded-lg font-serif text-base font-bold flex items-center justify-center transition-all cursor-pointer border ${
                                  isDone
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-indigo-400 hover:bg-indigo-50'
                                }`}
                              >
                                {k.kanji}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5 tabular-nums">
                          <span>Tiến độ chữ đơn: {pct}%</span>
                          <span>Từ ghép thuộc: {masteredVocabInTopic}/{topicVocab.length}</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                          <div
                            className="h-full bg-indigo-600 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="grid grid-cols-3 gap-1.5">
                          <button
                            onClick={() => {
                              setSelectedTopicId(topic.id);
                              if (topicKanji[0]) setSelectedKanji(topicKanji[0]);
                              setActiveTab('learn');
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs transition-colors cursor-pointer text-center"
                          >
                            Học Chiết Tự
                          </button>
                          <button
                            onClick={() => {
                              setVbTopicId(topic.id);
                              setAssemblyIndex(0);
                              setSentenceDrillIdx(0);
                              setActiveTab('vocab-builder');
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs transition-colors cursor-pointer text-center"
                          >
                            Ghép Từ Vựng
                          </button>
                          <button
                            onClick={() => {
                              setQuizTopicId(topic.id);
                              setPracticeSubMode('quiz');
                              setActiveTab('practice');
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs transition-colors cursor-pointer text-center"
                          >
                            Kiểm Tra
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            TAB 2: LEARN KANJI DECOMPOSITION & COMPOUND VOCABULARY
        ===================================================================== */}
        {activeTab === 'learn' && (
          <div className="space-y-5">
            {/* Filter Controls Bar */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Search Input */}
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm chữ Hán, âm Hán Việt (NHẬT, HỌC...), nghĩa hoặc từ vựng đi kèm..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Status Filter */}
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                  {[
                    { id: 'all', label: `Tất cả (${KANJI_N5_DATA.length})` },
                    { id: 'unlearned', label: `Chưa thuộc (${KANJI_N5_DATA.length - learnedIds.size})` },
                    { id: 'learned', label: `Đã thuộc (${learnedIds.size})` },
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setLearnStatusFilter(st.id as 'all' | 'learned' | 'unlearned')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        learnStatusFilter === st.id
                          ? 'bg-white text-indigo-700 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Topic Selector Bar */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <button
                  onClick={() => setSelectedTopicId('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedTopicId === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Tất cả 10 chủ đề (103 chữ)
                </button>
                {KANJI_N5_TOPICS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setSelectedTopicId(t.id);
                      const firstInTopic = KANJI_N5_DATA.find((k) => k.topicId === t.id);
                      if (firstInTopic) setSelectedKanji(firstInTopic);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      selectedTopicId === t.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    【{t.badgeKanji}】 {t.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Two-Zone Split View: Left Kanji Grid (with Compound Vocab Preview) + Right Deep Inspector */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Kanji Cards Grid (5 cols on lg) */}
              <div className="lg:col-span-5 space-y-3 max-h-[82vh] overflow-y-auto pr-1">
                {filteredKanjiList.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500">
                    Không tìm thấy chữ Hán phù hợp với bộ lọc.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
                    {filteredKanjiList.map((k) => {
                      const isSelected = selectedKanji.id === k.id;
                      const isLearned = learnedIds.has(k.id);
                      return (
                        <div
                          key={k.id}
                          onClick={() => setSelectedKanji(k)}
                          className={`rounded-2xl border p-3.5 transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'bg-indigo-50/70 border-indigo-600 ring-2 ring-indigo-600/20 shadow-sm'
                              : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-xs'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-4xl font-serif font-bold text-slate-900 leading-none">
                                {k.kanji}
                              </span>
                              <button
                                onClick={(e) => toggleLearnedKanji(k.id, e)}
                                title={isLearned ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc chữ này'}
                                className={`p-1 rounded-lg transition-colors cursor-pointer ${
                                  isLearned
                                    ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                                    : 'text-slate-300 hover:text-slate-500 hover:bg-slate-100'
                                }`}
                              >
                                <CheckCircle2 className="w-5 h-5" />
                              </button>
                            </div>

                            {/* Unboxed clean metadata line (No pill sandwich!) */}
                            <div className="mt-2">
                              <div className="text-xs font-black tracking-wide text-indigo-700 uppercase">
                                {k.hanviet} · {k.meaning}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                                {k.strokes} nét · Bộ {k.radical}
                              </div>
                            </div>
                          </div>

                          {/* Preview of top 2 compound vocabulary words directly on the card */}
                          <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1">
                            {k.vocabItems.slice(0, 2).map((v) => (
                              <div
                                key={v.id}
                                className="flex items-center justify-between text-xs gap-1"
                              >
                                <span className="font-serif font-bold text-slate-900">
                                  {v.word}
                                </span>
                                <span className="text-[11px] text-slate-500 truncate">
                                  {hideFurigana ? (
                                    <span className="text-amber-700 font-semibold">{v.meaning}</span>
                                  ) : (
                                    `${v.reading} (${v.meaning})`
                                  )}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right Column: Deep Kanji & Compound Vocab Inspector (7 cols on lg) */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden sticky top-28">
                {/* Top Hero Header of Selected Kanji */}
                <div className="p-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-5">
                      <div className="w-24 h-24 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-6xl font-serif font-bold text-white shadow-inner select-all">
                        {selectedKanji.kanji}
                      </div>
                      <div className="space-y-1.5">
                        <div className="text-xs font-bold uppercase tracking-widest text-amber-300">
                          Chữ số #{selectedKanji.id} · {selectedKanji.strokes} nét · Bộ {selectedKanji.radical}
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                          {selectedKanji.hanviet} — {selectedKanji.meaning}
                        </h2>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-indigo-100">
                          <span>
                            <strong className="text-amber-300">Onyomi (Âm Hán):</strong> {selectedKanji.on}
                          </span>
                          <span>
                            <strong className="text-emerald-300">Kunyomi (Âm Nhật):</strong> {selectedKanji.kun}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => speakJapanese(selectedKanji.kanji)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Nghe âm</span>
                      </button>
                      <button
                        onClick={() => {
                          const idx = KANJI_N5_DATA.findIndex((k) => k.id === selectedKanji.id);
                          if (idx >= 0) setWriteKanjiIdx(idx);
                          setPracticeSubMode('write');
                          setActiveTab('practice');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <PenTool className="w-4 h-4" />
                        <span>Tập viết</span>
                      </button>
                      <button
                        onClick={() => toggleLearnedKanji(selectedKanji.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                          learnedIds.has(selectedKanji.id)
                            ? 'bg-emerald-500 text-white'
                            : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {learnedIds.has(selectedKanji.id) ? 'Đã thuộc chữ này' : 'Đánh dấu Đã thuộc'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* SECTION 1: Pictographic & Radical Decomposition (Chiết tự & Tượng hình) */}
                  <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
                      <Lightbulb className="w-4 h-4 text-amber-600" />
                      <span>1. Chiết Tự Bộ Thủ & Minh Họa Tượng Hình (Nhớ mặt chữ Hán đơn)</span>
                    </div>

                    {/* Visual formula blocks */}
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedKanji.decomposition.map((part, idx) => (
                        <React.Fragment key={idx}>
                          <div className="inline-flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-amber-200 shadow-2xs">
                            <span className="text-xl font-serif font-bold text-indigo-950">
                              {part.part}
                            </span>
                            <span className="text-xs font-bold text-slate-700">{part.label}</span>
                          </div>
                          {idx < selectedKanji.decomposition.length - 1 && (
                            <span className="text-amber-700 font-black">+</span>
                          )}
                        </React.Fragment>
                      ))}
                      <span className="text-amber-700 font-black">=</span>
                      <div className="inline-flex items-center gap-2 bg-indigo-950 text-white px-3.5 py-2 rounded-xl font-bold text-sm">
                        <span className="text-xl font-serif">{selectedKanji.kanji}</span>
                        <span>({selectedKanji.hanviet})</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                      <div className="bg-white/90 rounded-xl p-3 border border-amber-100">
                        <div className="text-[11px] font-bold uppercase text-amber-700">
                          Đặc điểm nhận diện mặt chữ
                        </div>
                        <p className="text-slate-800 font-medium mt-0.5">{selectedKanji.visualCue}</p>
                      </div>
                      <div className="bg-white/90 rounded-xl p-3 border border-amber-100">
                        <div className="text-[11px] font-bold uppercase text-indigo-700">
                          Câu chuyện ghi nhớ nhanh
                        </div>
                        <p className="text-slate-800 font-medium mt-0.5">{selectedKanji.mnemonic}</p>
                      </div>
                    </div>
                  </div>

                  {/* SECTION 2: Look-alike Kanji Comparison (Phân biệt cặp chữ dễ nhầm mặt chữ) */}
                  {selectedKanji.confusables.length > 0 && (
                    <div className="bg-rose-50/60 border border-rose-200/80 rounded-2xl p-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-rose-900 font-extrabold text-sm">
                          <SplitSquareVertical className="w-4 h-4 text-rose-600" />
                          <span>2. Cẩn Thận Nhầm Mặt Chữ Với Chữ Giống Nét</span>
                        </div>
                        <button
                          onClick={() => setActiveTab('confusables')}
                          className="text-xs font-bold text-rose-700 hover:underline cursor-pointer"
                        >
                          Xem bảng 10 nhóm chữ dễ nhầm →
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {selectedKanji.confusables.map((conf, idx) => {
                          const targetInN5 = KANJI_N5_DATA.find((x) => x.kanji === conf.kanji);
                          return (
                            <div
                              key={idx}
                              onClick={() => {
                                if (targetInN5) setSelectedKanji(targetInN5);
                              }}
                              className={`bg-white rounded-xl p-3 border border-rose-200/80 flex items-start gap-3 ${
                                targetInN5 ? 'cursor-pointer hover:border-rose-400' : ''
                              }`}
                            >
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-900 font-serif font-bold text-2xl flex items-center justify-center border border-indigo-200">
                                  {selectedKanji.kanji}
                                </span>
                                <span className="text-xs font-bold text-slate-400">≠</span>
                                <span className="w-10 h-10 rounded-lg bg-rose-50 text-rose-900 font-serif font-bold text-2xl flex items-center justify-center border border-rose-200">
                                  {conf.kanji}
                                </span>
                              </div>
                              <div className="text-xs">
                                <div className="font-extrabold text-slate-900">
                                  Khác với {conf.kanji} ({conf.hanviet} - {conf.meaning})
                                </div>
                                <p className="text-slate-600 mt-0.5 leading-snug">{conf.diffTip}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* SECTION 3: Compound Vocabulary Anatomy (Từ vựng đi kèm & Giải phẫu chữ ghép) */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900">
                          3. Từ Vựng Đi Kèm & Giải Phẫu Mặt Chữ Ghép ({selectedKanji.vocabItems.length} từ trọng tâm)
                        </h3>
                        <p className="text-xs text-slate-500">
                          {hideFurigana
                            ? 'Chế độ Che Furigana đang BẬT: Hãy nhìn mặt chữ Hán đoán cách đọc, bấm vào từng từ để lật xem đáp án!'
                            : 'Hiểu rõ từng chữ Hán thành phần giúp bạn nhớ ngay mặt chữ của từ vựng ghép.'}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setVbTopicId(selectedKanji.topicId);
                          setActiveTab('vocab-builder');
                        }}
                        className="text-xs font-extrabold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-xl cursor-pointer"
                      >
                        Luyện ghép từ chủ đề này →
                      </button>
                    </div>

                    <div className="space-y-3">
                      {selectedKanji.vocabItems.map((vocab) => {
                        const isVocabMastered = masteredVocabIds.has(vocab.id);
                        const isRevealed = !hideFurigana || revealedVocabIds.has(vocab.id);

                        return (
                          <div
                            key={vocab.id}
                            onClick={() => {
                              if (hideFurigana) toggleRevealSingleVocab(vocab.id);
                            }}
                            className={`rounded-2xl border p-4 transition-all ${
                              isVocabMastered
                                ? 'bg-emerald-50/40 border-emerald-300'
                                : 'bg-slate-50/70 border-slate-200 hover:border-indigo-300'
                            } ${hideFurigana ? 'cursor-pointer' : ''}`}
                          >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              {/* Compound Word & Component Anatomy */}
                              <div className="flex items-start gap-4">
                                <button
                                  onClick={(e) => speakJapanese(vocab.word, e)}
                                  title="Nghe phát âm từ vựng"
                                  className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs hover:border-indigo-400 flex items-center gap-2 cursor-pointer group"
                                >
                                  <span className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-wide">
                                    {vocab.word}
                                  </span>
                                  <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-indigo-600" />
                                </button>

                                <div className="space-y-1">
                                  {/* Reading & Meaning (Respects Blind Reading Mode!) */}
                                  {isRevealed ? (
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="text-base font-extrabold text-indigo-700">
                                        {vocab.reading}
                                      </span>
                                      <span className="text-xs font-bold text-slate-400">·</span>
                                      <span className="text-xs font-black uppercase tracking-wider text-slate-600">
                                        {vocab.hanvietCompound}
                                      </span>
                                      <span className="text-xs font-bold text-slate-400">·</span>
                                      <span className="text-sm font-extrabold text-slate-900">
                                        {vocab.meaning}
                                      </span>
                                    </div>
                                  ) : (
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-100/80 text-amber-900 text-xs font-bold">
                                      <Eye className="w-3.5 h-3.5" />
                                      <span>Bấm để hiện cách đọc Hiragana ({vocab.meaning})</span>
                                    </div>
                                  )}

                                  {/* Character-by-character formula breakdown */}
                                  <div className="text-xs text-slate-600 font-medium">
                                    <strong className="text-slate-800">Cấu tạo mặt chữ:</strong>{' '}
                                    <span className="text-indigo-900 font-semibold">{vocab.breakdown}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Mastered Vocab Checkbox */}
                              <button
                                onClick={(e) => toggleMasteredVocab(vocab.id, e)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                                  isVocabMastered
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-400 hover:text-emerald-700'
                                }`}
                              >
                                {isVocabMastered ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Đã nhớ từ này</span>
                                  </>
                                ) : (
                                  <>
                                    <Circle className="w-3.5 h-3.5" />
                                    <span>Đánh dấu nhớ từ</span>
                                  </>
                                )}
                              </button>
                            </div>

                            {/* Context Sentence */}
                            <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between gap-2 text-xs">
                              <div className="text-slate-700">
                                <span className="font-semibold text-slate-900">Ví dụ: </span>
                                <span className="font-serif text-sm">{vocab.sentenceJp}</span>
                                <span className="text-slate-500 ml-2">— {vocab.sentenceVi}</span>
                              </div>
                              <button
                                onClick={(e) => speakJapanese(vocab.sentenceJp, e)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-white cursor-pointer shrink-0"
                                title="Nghe câu ví dụ"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            TAB 3: SOI 10 NHÓM CHỮ HÁN DỄ NHẦM MẶT CHỮ (CONFUSABLES MATRIX)
        ===================================================================== */}
        {activeTab === 'confusables' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-rose-600">
                  Chuyên Đề Trị Nhầm Lẫn Mặt Chữ
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
                  Bảng So Sánh 10 Nhóm Chữ Hán N5 Dễ Nhầm Nét Nhất
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Đặt các chữ Hán có hình dáng tương tự cạnh nhau, chỉ rõ đúng 1 nét khác biệt cốt lõi và từ vựng đại diện để không bao giờ chọn nhầm trong phòng thi.
                </p>
              </div>
              <button
                onClick={() => {
                  setQuizMode('confusable');
                  setPracticeSubMode('quiz');
                  setActiveTab('practice');
                }}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm transition-colors cursor-pointer shadow-xs"
              >
                Làm Bài Kiểm Tra Phân Biệt Cặp Dễ Nhầm →
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {CONFUSABLE_KANJI_CLUSTERS.map((cluster: ConfusableCluster) => (
                <div
                  key={cluster.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="p-4 bg-slate-900 text-white flex items-center justify-between gap-2">
                      <h3 className="font-extrabold text-base">{cluster.title}</h3>
                      <span className="text-xs font-bold text-amber-300 bg-white/10 px-2.5 py-1 rounded-lg">
                        {cluster.members.length} chữ dễ nhầm
                      </span>
                    </div>

                    {/* Golden Rule Summary Tip */}
                    <div className="px-4 py-3 bg-amber-50 border-b border-amber-200/70 text-xs sm:text-sm text-amber-950 font-medium">
                      <strong className="font-extrabold text-amber-900">Mẹo phân biệt nhanh: </strong>
                      {cluster.summaryTip}
                    </div>

                    {/* Side-by-Side Comparison Cards */}
                    <div
                      className={`p-4 grid gap-3 ${
                        cluster.members.length === 2
                          ? 'grid-cols-2'
                          : cluster.members.length === 3
                          ? 'grid-cols-1 sm:grid-cols-3'
                          : 'grid-cols-2 sm:grid-cols-4'
                      }`}
                    >
                      {cluster.members.map((item, idx) => {
                        const foundKanji = KANJI_N5_DATA.find((k) => k.kanji === item.kanji);
                        return (
                          <div
                            key={idx}
                            onClick={() => {
                              if (foundKanji) {
                                setSelectedKanji(foundKanji);
                                setActiveTab('learn');
                              }
                            }}
                            className="rounded-xl border border-slate-200 p-3 bg-slate-50/60 hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="text-4xl font-serif font-bold text-slate-900">
                                  {item.kanji}
                                </span>
                                <button
                                  onClick={(e) => speakJapanese(item.kanji, e)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-white cursor-pointer"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              </div>
                              <div className="mt-1.5 text-xs font-black text-indigo-700 uppercase">
                                {item.hanviet} · {item.meaning}
                              </div>
                              <p className="text-xs text-slate-600 mt-1 leading-snug">
                                {item.keyFeature}
                              </p>
                            </div>

                            <div className="mt-3 pt-2 border-t border-slate-200/80 text-[11px] font-bold text-slate-800">
                              Từ mẫu: <span className="text-indigo-700 font-serif">{item.sampleWord}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =====================================================================
            TAB 4: XƯỞNG GHÉP TỪ VỰNG & ĐIỀN CÂU (COMPOUND VOCABULARY BUILDER)
        ===================================================================== */}
        {activeTab === 'vocab-builder' && (
          <div className="space-y-6">
            {/* Header & Sub-Mode Switcher */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                    Đặc Trị Nhớ Mặt Chữ Hán Của Từ Vựng Đi Kèm
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                    Xưởng Lắp Ghép Chữ Hán Thành Từ Vựng & Điền Vào Câu
                  </h2>
                </div>

                {/* 3 Sub-mode tabs */}
                <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl">
                  {[
                    { id: 'assembly', label: '1. Lắp Ghép Chữ Tạo Từ' },
                    { id: 'sentence', label: '2. Điền Mặt Chữ Vào Câu' },
                    { id: 'blind-list', label: `3. Bảng ${filteredVocabForBuilder.length} Từ Ghép (Luyện Đọc)` },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setVbSubMode(m.id as VocabBuilderSubMode)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        vbSubMode === m.id
                          ? 'bg-white text-indigo-700 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Topic Filter Strip */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
                <button
                  onClick={() => {
                    setVbTopicId('all');
                    setAssemblyIndex(0);
                    setSentenceDrillIdx(0);
                    setPickedTiles([]);
                    setAssemblyResult('idle');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                    vbTopicId === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Tất cả ({ALL_KANJI_N5_VOCAB.length} từ vựng)
                </button>
                {KANJI_N5_TOPICS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setVbTopicId(t.id);
                      setAssemblyIndex(0);
                      setSentenceDrillIdx(0);
                      setPickedTiles([]);
                      setAssemblyResult('idle');
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                      vbTopicId === t.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    【{t.badgeKanji}】 {t.title}
                  </button>
                ))}
              </div>
            </div>

            {/* SUB-MODE 1: WORD ASSEMBLY (Lắp ghép chữ Hán thành từ vựng) */}
            {vbSubMode === 'assembly' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 tabular-nums">
                  <span>
                    Từ vựng {(assemblyIndex % filteredVocabForBuilder.length) + 1} /{' '}
                    {filteredVocabForBuilder.length}
                  </span>
                  <span className="text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg">
                    Đã ghép đúng: {assemblyScore.correct}/{assemblyScore.total}
                  </span>
                </div>

                {/* Target Meaning & Breakdown Hint */}
                <div className="text-center space-y-2 py-2">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                    Hãy chọn các chữ Hán / Kana bên dưới để ghép thành từ có nghĩa:
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                    “{currentAssemblyVocab.meaning}”
                  </h3>
                  <div className="text-sm font-bold text-slate-600">
                    Âm Hán Việt gợi ý:{' '}
                    <span className="text-indigo-700">{currentAssemblyVocab.hanvietCompound}</span>
                    {!hideFurigana && (
                      <span className="ml-2 text-slate-500">
                        · Cách đọc: <strong>{currentAssemblyVocab.reading}</strong>
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 italic">
                    Câu ngữ cảnh: {currentAssemblyVocab.sentenceVi}
                  </div>
                </div>

                {/* Assembly Slots */}
                <div className="flex items-center justify-center gap-3 py-2">
                  {Array.from(currentAssemblyVocab.word).map((_, slotIdx) => {
                    const picked = pickedTiles[slotIdx];
                    return (
                      <button
                        key={slotIdx}
                        onClick={() => picked && handleRemovePickedTile(slotIdx)}
                        className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 font-serif text-4xl sm:text-5xl font-bold flex items-center justify-center transition-all cursor-pointer ${
                          picked
                            ? assemblyResult === 'correct'
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-sm'
                              : assemblyResult === 'wrong'
                              ? 'bg-rose-50 border-rose-500 text-rose-900'
                              : 'bg-indigo-50 border-indigo-500 text-indigo-950'
                            : 'bg-slate-50 border-dashed border-slate-300 text-slate-300'
                        }`}
                      >
                        {picked ? picked.char : '?'}
                      </button>
                    );
                  })}
                </div>

                {/* Feedback Banner when complete */}
                {assemblyResult !== 'idle' && (
                  <div
                    className={`rounded-2xl p-4 border flex flex-wrap items-center justify-between gap-3 ${
                      assemblyResult === 'correct'
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-rose-50 border-rose-300 text-rose-950'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="font-extrabold text-sm flex items-center gap-2">
                        {assemblyResult === 'correct' ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            <span>
                              Chính xác! {currentAssemblyVocab.word} ({currentAssemblyVocab.reading}) ={' '}
                              {currentAssemblyVocab.meaning}
                            </span>
                          </>
                        ) : (
                          <>
                            <X className="w-5 h-5 text-rose-600" />
                            <span>
                              Chưa đúng mặt chữ! Hãy bấm vào ô chữ để xếp lại hoặc xem gợi ý chiết tự:
                            </span>
                          </>
                        )}
                      </div>
                      <div className="text-xs font-medium">
                        <strong>Giải phẫu mặt chữ:</strong> {currentAssemblyVocab.breakdown} · Câu mẫu:{' '}
                        <span className="font-serif">{currentAssemblyVocab.sentenceJp}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => speakJapanese(currentAssemblyVocab.word)}
                        className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" /> Nghe
                      </button>
                      {assemblyResult === 'correct' ? (
                        <button
                          onClick={nextAssemblyWord}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                        >
                          Từ tiếp theo →
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setPickedTiles([]);
                            setAssemblyResult('idle');
                          }}
                          className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer"
                        >
                          Thử xếp lại
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Character Tile Tray (Includes Look-alike Kanji distractors!) */}
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center mb-3">
                    Khay chữ Hán & Kana (Chú ý các chữ Hán có nét gần giống nhau!)
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {assemblyTrayTiles.map((tile) => {
                      const isUsed = pickedTiles.some((t) => t.tileIdx === tile.idx);
                      return (
                        <button
                          key={tile.idx}
                          disabled={isUsed}
                          onClick={() => handlePickAssemblyTile(tile.char, tile.idx)}
                          className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl font-serif text-2xl sm:text-3xl font-bold border transition-all cursor-pointer ${
                            isUsed
                              ? 'bg-slate-100 border-slate-200 text-slate-300 scale-95 cursor-not-allowed'
                              : 'bg-white border-slate-300 text-slate-900 hover:border-indigo-500 hover:bg-indigo-50 shadow-2xs'
                          }`}
                        >
                          {tile.char}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Navigation */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setPickedTiles([]);
                      setAssemblyResult('idle');
                      setAssemblyIndex((prev) =>
                        prev > 0 ? prev - 1 : filteredVocabForBuilder.length - 1
                      );
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    ← Từ trước
                  </button>
                  <button
                    onClick={() => toggleMasteredVocab(currentAssemblyVocab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                      masteredVocabIds.has(currentAssemblyVocab.id)
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {masteredVocabIds.has(currentAssemblyVocab.id)
                      ? '✓ Đã đánh dấu nhớ từ này'
                      : 'Đánh dấu đã nhớ từ này'}
                  </button>
                  <button
                    onClick={nextAssemblyWord}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                  >
                    Bỏ qua / Tiếp theo →
                  </button>
                </div>
              </div>
            )}

            {/* SUB-MODE 2: SENTENCE CONTEXT DRILL (Điền mặt chữ từ vựng vào câu) */}
            {vbSubMode === 'sentence' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 tabular-nums">
                  <span>
                    Câu số {(sentenceDrillIdx % filteredVocabForBuilder.length) + 1} /{' '}
                    {filteredVocabForBuilder.length}
                  </span>
                  <span className="text-indigo-700 bg-indigo-50 px-3 py-1 rounded-lg">
                    Điểm phiên này: {sentenceScore.correct}/{sentenceScore.total}
                  </span>
                </div>

                <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-3 text-center">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Chọn từ vựng chữ Hán đúng để hoàn thành câu sau
                  </div>
                  <div className="text-2xl sm:text-3xl font-serif font-bold tracking-wide leading-relaxed">
                    {currentSentenceDrill.maskedSentence}
                  </div>
                  <div className="text-sm text-indigo-200 font-medium">
                    Nghĩa tiếng Việt: “{currentSentenceDrill.target.sentenceVi}”
                  </div>
                  <div className="text-xs text-amber-300 font-bold">
                    Từ cần điền mang nghĩa: “{currentSentenceDrill.target.meaning}” (Hán Việt:{' '}
                    {currentSentenceDrill.target.hanvietCompound})
                  </div>
                </div>

                {/* 4 Compound Kanji Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentSentenceDrill.options.map((opt) => {
                    const isPicked = sentencePickedId === opt.id;
                    const isCorrect = opt.id === currentSentenceDrill.target.id;
                    const showState = sentencePickedId !== null;

                    return (
                      <button
                        key={opt.id}
                        onClick={() => {
                          if (sentencePickedId) return;
                          setSentencePickedId(opt.id);
                          setSentenceScore((s) => ({
                            correct: s.correct + (isCorrect ? 1 : 0),
                            total: s.total + 1,
                          }));
                          speakJapanese(currentSentenceDrill.target.sentenceJp);
                        }}
                        className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                          !showState
                            ? 'bg-white border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/40'
                            : isCorrect
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                            : isPicked
                            ? 'bg-rose-50 border-rose-500 text-rose-950'
                            : 'bg-slate-50 border-slate-200 opacity-60'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
                            {opt.word}
                          </span>
                          {showState && (
                            <span className="text-xs font-extrabold px-2 py-0.5 rounded-md bg-white/80">
                              {opt.reading}
                            </span>
                          )}
                        </div>

                        {showState && (
                          <div className="mt-2 pt-2 border-t border-slate-200/60 text-xs space-y-0.5">
                            <div className="font-extrabold">
                              {opt.hanvietCompound} — {opt.meaning}
                            </div>
                            <div className="text-slate-600">{opt.breakdown}</div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {sentencePickedId && (
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => speakJapanese(currentSentenceDrill.target.sentenceJp)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Nghe lại cả câu
                    </button>
                    <button
                      onClick={() => {
                        setSentencePickedId(null);
                        setSentenceDrillIdx((prev) => prev + 1);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer"
                    >
                      Câu tiếp theo →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* SUB-MODE 3: COMPLETE COMPOUND VOCABULARY TABLE WITH BLIND READING DRILL */}
            {vbSubMode === 'blind-list' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-extrabold text-base text-slate-900">
                      Danh Sách {filteredVocabForBuilder.length} Từ Vựng Chữ Hán Đi Kèm
                    </h3>
                    <p className="text-xs text-slate-500">
                      Bật chế độ che Furigana hoặc che Nghĩa rồi tự đọc to mặt chữ Hán, sau đó bấm vào từng dòng để kiểm tra.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => {
                        setHideFurigana((p) => !p);
                        setRevealedVocabIds(new Set());
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border ${
                        hideFurigana
                          ? 'bg-amber-500 text-white border-amber-600'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {hideFurigana ? 'Đang che Hiragana (Bấm để hiện)' : 'Che Hiragana'}
                    </button>
                    <button
                      onClick={() => {
                        setHideMeaningInBlind((p) => !p);
                        setRevealedVocabIds(new Set());
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border ${
                        hideMeaningInBlind
                          ? 'bg-indigo-600 text-white border-indigo-700'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {hideMeaningInBlind ? 'Đang che Nghĩa Việt' : 'Che Nghĩa Việt'}
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 max-h-[70vh] overflow-y-auto">
                  {filteredVocabForBuilder.map((v) => {
                    const isRevealed = revealedVocabIds.has(v.id);
                    const showReading = !hideFurigana || isRevealed;
                    const showMeaning = !hideMeaningInBlind || isRevealed;
                    const isMastered = masteredVocabIds.has(v.id);

                    return (
                      <div
                        key={v.id}
                        onClick={() => toggleRevealSingleVocab(v.id)}
                        className="p-4 hover:bg-slate-50 transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <button
                            onClick={(e) => speakJapanese(v.word, e)}
                            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-700 flex items-center justify-center shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <div className="min-w-[110px]">
                            <div className="text-2xl font-serif font-bold text-slate-900">
                              {v.word}
                            </div>
                            <div className="text-[11px] text-slate-400 font-bold">
                              Chữ gốc: {v.parentKanji} ({v.parentHanviet})
                            </div>
                          </div>

                          <div className="space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              {showReading ? (
                                <span className="text-sm font-extrabold text-indigo-700">
                                  {v.reading}
                                </span>
                              ) : (
                                <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-md">
                                  [Bấm để xem Hiragana]
                                </span>
                              )}

                              <span className="text-xs text-slate-400">·</span>

                              {showMeaning ? (
                                <span className="text-sm font-bold text-slate-900">
                                  {v.meaning} ({v.hanvietCompound})
                                </span>
                              ) : (
                                <span className="text-xs font-bold bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-md">
                                  [Bấm để xem Nghĩa]
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-500">
                              Chiết tự: <strong className="text-slate-700">{v.breakdown}</strong> ·{' '}
                              <span className="font-serif">{v.sentenceJp}</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={(e) => toggleMasteredVocab(v.id, e)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                            isMastered
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {isMastered ? '✓ Đã nhớ' : 'Đánh dấu nhớ'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =====================================================================
            TAB 5: FLASHCARD 2 CHẾ ĐỘ (CHỮ HÁN ĐƠN & TỪ VỰNG ĐI KÈM)
        ===================================================================== */}
        {activeTab === 'flashcard' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Mode & Topic Controls */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => {
                    setFcMode('kanji');
                    setFcIndex(0);
                    setFcFlipped(false);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                    fcMode === 'kanji'
                      ? 'bg-white text-indigo-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Chế độ 1: Thẻ Chữ Hán Đơn (103 chữ)
                </button>
                <button
                  onClick={() => {
                    setFcMode('vocab');
                    setFcIndex(0);
                    setFcFlipped(false);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                    fcMode === 'vocab'
                      ? 'bg-white text-emerald-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Chế độ 2: Thẻ Từ Vựng Đi Kèm ({ALL_KANJI_N5_VOCAB.length} từ)
                </button>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={fcTopicId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFcTopicId(val === 'all' ? 'all' : Number(val));
                    setFcIndex(0);
                    setFcFlipped(false);
                  }}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="all">Tất cả 10 chủ đề</option>
                  {KANJI_N5_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => {
                    setFcOnlyUnmastered((p) => !p);
                    setFcIndex(0);
                    setFcFlipped(false);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    fcOnlyUnmastered
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  {fcOnlyUnmastered ? 'Chỉ thẻ chưa thuộc' : 'Tất cả thẻ'}
                </button>
              </div>
            </div>

            {flashcardDeck.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
                <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
                <h3 className="text-lg font-extrabold text-slate-900">
                  Tuyệt vời! Bạn đã thuộc hết toàn bộ thẻ trong nhóm này!
                </h3>
                <button
                  onClick={() => setFcOnlyUnmastered(false)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                >
                  Xem lại toàn bộ thẻ
                </button>
              </div>
            ) : (
              (() => {
                const safeIdx = fcIndex % flashcardDeck.length;
                const currentCard = flashcardDeck[safeIdx];

                if (fcMode === 'kanji') {
                  const k = currentCard as KanjiItem;
                  return (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500 tabular-nums px-1">
                        <span>
                          Thẻ Chữ Đơn {safeIdx + 1} / {flashcardDeck.length}
                        </span>
                        <span>Bấm vào thẻ để lật mặt sau</span>
                      </div>

                      <div
                        onClick={() => setFcFlipped((f) => !f)}
                        className="bg-white rounded-3xl border-2 border-slate-200 hover:border-indigo-400 shadow-sm min-h-[360px] p-8 flex flex-col justify-between cursor-pointer transition-all select-none"
                      >
                        {!fcFlipped ? (
                          <div className="my-auto text-center space-y-4">
                            <div className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">
                              Nhìn Mặt Chữ Hán Đơn — Đoán Âm Hán Việt & Từ Vựng
                            </div>
                            <div className="text-8xl sm:text-9xl font-serif font-bold text-slate-900 py-4">
                              {k.kanji}
                            </div>
                            <div className="text-xs text-slate-400 font-semibold">
                              {k.strokes} nét · Bộ {k.radical} · Bấm để lật xem chiết tự & từ ghép
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-5 my-auto">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                              <div className="flex items-center gap-4">
                                <span className="text-5xl font-serif font-bold text-indigo-950">
                                  {k.kanji}
                                </span>
                                <div>
                                  <h3 className="text-2xl font-black text-slate-900">
                                    {k.hanviet} — {k.meaning}
                                  </h3>
                                  <div className="text-xs text-slate-500 font-semibold">
                                    On: {k.on} · Kun: {k.kun}
                                  </div>
                                </div>
                              </div>
                              <button
                                onClick={(e) => speakJapanese(k.kanji, e)}
                                className="p-2.5 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                              >
                                <Volume2 className="w-5 h-5" />
                              </button>
                            </div>

                            <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3.5 text-xs sm:text-sm space-y-1">
                              <div className="font-extrabold text-amber-900">
                                Chiết tự: {k.decomposition.map((d) => `${d.part} (${d.label})`).join(' + ')}
                              </div>
                              <p className="text-slate-700">{k.mnemonic}</p>
                            </div>

                            <div className="space-y-2">
                              <div className="text-xs font-extrabold uppercase text-slate-400">
                                Từ vựng đi kèm trọng tâm:
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                {k.vocabItems.map((v) => (
                                  <div
                                    key={v.id}
                                    onClick={(e) => speakJapanese(v.word, e)}
                                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-300"
                                  >
                                    <div className="text-lg font-serif font-bold text-slate-900">
                                      {v.word}
                                    </div>
                                    <div className="text-xs font-bold text-indigo-700">
                                      {v.reading}
                                    </div>
                                    <div className="text-xs text-slate-600">{v.meaning}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Navigation & Mastery Rating */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => {
                            setFcFlipped(false);
                            setFcIndex((i) => (i > 0 ? i - 1 : flashcardDeck.length - 1));
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" /> Thẻ trước
                        </button>

                        <button
                          onClick={() => toggleLearnedKanji(k.id)}
                          className={`px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm cursor-pointer ${
                            learnedIds.has(k.id)
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                          }`}
                        >
                          {learnedIds.has(k.id) ? '✓ Đã thuộc chữ này' : 'Đánh dấu Đã thuộc chữ này'}
                        </button>

                        <button
                          onClick={() => {
                            setFcFlipped(false);
                            setFcIndex((i) => (i + 1) % flashcardDeck.length);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs cursor-pointer"
                        >
                          Thẻ tiếp <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                } else {
                  const v = currentCard as FlattenedVocabItem;
                  return (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500 tabular-nums px-1">
                        <span>
                          Thẻ Từ Vựng Ghép {safeIdx + 1} / {flashcardDeck.length}
                        </span>
                        <span>Luyện phản xạ đọc mặt chữ từ vựng không cần Furigana</span>
                      </div>

                      <div
                        onClick={() => setFcFlipped((f) => !f)}
                        className="bg-white rounded-3xl border-2 border-slate-200 hover:border-emerald-400 shadow-sm min-h-[360px] p-8 flex flex-col justify-between cursor-pointer transition-all select-none"
                      >
                        {!fcFlipped ? (
                          <div className="my-auto text-center space-y-4">
                            <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                              Hãy Đọc To Mặt Chữ Từ Vựng Này & Đoán Nghĩa
                            </div>
                            <div className="text-6xl sm:text-7xl font-serif font-bold text-slate-900 py-4">
                              {v.word}
                            </div>
                            <div className="text-sm font-serif text-slate-600 bg-slate-50 px-4 py-2.5 rounded-xl inline-block border border-slate-200">
                              Ngữ cảnh: {v.sentenceJp}
                            </div>
                            <div className="text-xs text-slate-400">
                              Bấm vào thẻ để xem Hiragana, giải phẫu từng chữ Hán & nghe phát âm
                            </div>
                          </div>
                        ) : (
                          <div className="my-auto space-y-5">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                              <div>
                                <div className="text-4xl font-serif font-bold text-slate-900">
                                  {v.word}
                                </div>
                                <div className="text-xl font-black text-indigo-700 mt-1">
                                  {v.reading} — {v.meaning}
                                </div>
                                <div className="text-xs font-bold text-slate-500 uppercase">
                                  Âm Hán Việt: {v.hanvietCompound}
                                </div>
                              </div>
                              <button
                                onClick={(e) => speakJapanese(v.word, e)}
                                className="p-3 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                              >
                                <Volume2 className="w-6 h-6" />
                              </button>
                            </div>

                            <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 space-y-1">
                              <div className="text-xs font-extrabold uppercase text-indigo-700">
                                Giải phẫu mặt chữ Hán thành phần
                              </div>
                              <div className="text-sm font-bold text-slate-900">{v.breakdown}</div>
                            </div>

                            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                              <div className="text-xs sm:text-sm">
                                <div className="font-serif font-bold text-slate-900">
                                  {v.sentenceJp}
                                </div>
                                <div className="text-slate-600 mt-0.5">{v.sentenceVi}</div>
                              </div>
                              <button
                                onClick={(e) => speakJapanese(v.sentenceJp, e)}
                                className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => {
                            setFcFlipped(false);
                            setFcIndex((i) => (i > 0 ? i - 1 : flashcardDeck.length - 1));
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" /> Từ trước
                        </button>

                        <button
                          onClick={() => toggleMasteredVocab(v.id)}
                          className={`px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm cursor-pointer ${
                            masteredVocabIds.has(v.id)
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                          }`}
                        >
                          {masteredVocabIds.has(v.id)
                            ? '✓ Đã nhớ mặt chữ từ này'
                            : 'Đánh dấu Đã nhớ từ này'}
                        </button>

                        <button
                          onClick={() => {
                            setFcFlipped(false);
                            setFcIndex((i) => (i + 1) % flashcardDeck.length);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs cursor-pointer"
                        >
                          Từ tiếp <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                }
              })()
            )}
          </div>
        )}

        {/* =====================================================================
            TAB 6: TRẮC NGHIỆM ĐA CHIỀU · MINI-GAME GHÉP THẺ · LUYỆN VIẾT
        ===================================================================== */}
        {activeTab === 'practice' && (
          <div className="space-y-6">
            {/* Top Arena Mode Selector */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl">
                {[
                  { id: 'quiz', label: '1. Trắc Nghiệm Đa Chiều (4 Chế Độ)', icon: HelpCircle },
                  { id: 'match-game', label: '2. Mini-Game Ghép Thẻ Hán Tự & Từ Vựng', icon: Gamepad2 },
                  { id: 'write', label: '3. Tập Viết Từng Nét Chữ Hán', icon: PenTool },
                ].map((sub) => {
                  const Icon = sub.icon;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setPracticeSubMode(sub.id as PracticeSubMode)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                        practiceSubMode === sub.id
                          ? 'bg-white text-indigo-700 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{sub.label}</span>
                    </button>
                  );
                })}
              </div>

              {practiceSubMode !== 'write' && (
                <select
                  value={quizTopicId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuizTopicId(val === 'all' ? 'all' : Number(val));
                  }}
                  className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="all">Tất cả 10 chủ đề (103 chữ)</option>
                  {KANJI_N5_TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* -----------------------------------------------------------------
                PRACTICE SUB-MODE A: 4-DIMENSION QUIZ
            ----------------------------------------------------------------- */}
            {practiceSubMode === 'quiz' && (
              <div className="max-w-3xl mx-auto space-y-5">
                {/* 4 Quiz Dimension Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'vocab', title: 'Mặt Chữ Từ Vựng Ghép', desc: 'Nhìn từ ghép đoán cách đọc & nghĩa' },
                    { id: 'confusable', title: 'Cặp Chữ Dễ Nhầm', desc: 'Phân biệt các chữ Hán giống nét' },
                    { id: 'sentence', title: 'Điền Từ Vào Câu', desc: 'Chọn từ chữ Hán đúng ngữ cảnh' },
                    { id: 'single', title: 'Mặt Chữ Hán Đơn', desc: 'Kiểm tra âm Hán Việt & ý nghĩa' },
                  ].map((qm) => (
                    <button
                      key={qm.id}
                      onClick={() => setQuizMode(qm.id as QuizModeType)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        quizMode === qm.id
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      <div className="text-xs font-extrabold">{qm.title}</div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          quizMode === qm.id ? 'text-indigo-100' : 'text-slate-500'
                        }`}
                      >
                        {qm.desc}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Active Quiz Card */}
                {quizQuestions.length > 0 && quizCurrentIdx < quizQuestions.length ? (
                  (() => {
                    const q = quizQuestions[quizCurrentIdx];
                    return (
                      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-500 tabular-nums">
                          <span className="text-indigo-600 uppercase tracking-wider font-extrabold">
                            {q.badgeText} · Câu {quizCurrentIdx + 1}/{quizQuestions.length}
                          </span>
                          <span>
                            Điểm: <strong className="text-emerald-600">{quizSessionScore.correct}</strong>/{quizSessionScore.total}
                          </span>
                        </div>

                        <div className="text-center space-y-2 py-2">
                          <div className="text-sm font-bold text-slate-600">{q.promptTitle}</div>
                          <div className="text-4xl sm:text-6xl font-serif font-bold text-slate-900 py-2">
                            {q.mainDisplay}
                          </div>
                          {q.subDisplay && (
                            <div className="text-xs font-semibold text-slate-500">{q.subDisplay}</div>
                          )}
                          {q.contextJp && (
                            <div className="text-xs text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg inline-block border border-slate-200 mt-1">
                              Câu mẫu: <span className="font-serif font-bold">{q.contextJp}</span>
                            </div>
                          )}
                        </div>

                        {/* 4 Options */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {q.options.map((opt) => {
                            const isPicked = quizAnsweredId === opt.id;
                            const isCorrect = opt.id === q.correctOptionId;
                            const showResult = quizAnsweredId !== null;

                            return (
                              <button
                                key={opt.id}
                                onClick={() => handleSelectQuizOption(opt.id)}
                                className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                                  !showResult
                                    ? 'bg-white border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/30'
                                    : isCorrect
                                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                                    : isPicked
                                    ? 'bg-rose-50 border-rose-500 text-rose-950'
                                    : 'bg-slate-50 border-slate-200 opacity-60'
                                }`}
                              >
                                <div className="text-lg sm:text-xl font-bold text-slate-900 font-serif">
                                  {opt.label}
                                </div>
                                {opt.subLabel && !showResult && (
                                  <div className="text-xs text-slate-500 mt-0.5">{opt.subLabel}</div>
                                )}
                                {showResult && opt.detailOnReveal && (
                                  <div className="text-xs text-slate-700 mt-1.5 pt-1.5 border-t border-slate-200/70 font-medium">
                                    {opt.detailOnReveal}
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation & Next Button */}
                        {quizAnsweredId && (
                          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="text-xs sm:text-sm text-slate-700 flex-1">
                              <strong className="text-slate-900">Giải thích chi tiết: </strong>
                              {q.explanation}
                            </div>
                            <button
                              onClick={() => {
                                setQuizAnsweredId(null);
                                setQuizCurrentIdx((i) => i + 1);
                              }}
                              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold cursor-pointer shrink-0"
                            >
                              {quizCurrentIdx + 1 < quizQuestions.length
                                ? 'Câu tiếp theo →'
                                : 'Xem kết quả'}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })()
                ) : (
                  <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
                    <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
                    <h3 className="text-2xl font-black text-slate-900">
                      Hoàn Thành Đợt Trắc Nghiệm!
                    </h3>
                    <p className="text-sm text-slate-600 tabular-nums">
                      Bạn trả lời đúng{' '}
                      <strong className="text-emerald-600">
                        {quizSessionScore.correct}/{quizSessionScore.total}
                      </strong>{' '}
                      câu hỏi.
                    </p>
                    <button
                      onClick={() => generateMultiQuiz(quizMode, quizTopicId)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" /> Làm Đề Mới (10 Câu Khác)
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* -----------------------------------------------------------------
                PRACTICE SUB-MODE B: 12-CARD MEMORY MATCH MINI-GAME
            ----------------------------------------------------------------- */}
            {practiceSubMode === 'match-game' && (
              <div className="max-w-4xl mx-auto space-y-5">
                <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setMatchModeType('vocab')}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                        matchModeType === 'vocab'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      Ghép Từ Vựng Chữ Hán ↔ Cách Đọc
                    </button>
                    <button
                      onClick={() => setMatchModeType('kanji')}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                        matchModeType === 'kanji'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      Ghép Chữ Hán Đơn ↔ Hán Việt & Nghĩa
                    </button>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-bold tabular-nums">
                    <span className="text-amber-600">Combo: {matchCombo}x</span>
                    <span className="text-slate-600">Số lượt lật: {matchMoves}</span>
                    <span className="text-emerald-600">
                      Đã ghép: {matchSolvedPairIds.size}/6 cặp
                    </span>
                    <button
                      onClick={() => initMatchGame(matchModeType, quizTopicId)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 text-white cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Ván mới
                    </button>
                  </div>
                </div>

                {matchSolvedPairIds.size === 6 ? (
                  <div className="bg-white rounded-2xl border border-emerald-300 p-10 text-center space-y-4">
                    <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
                    <h3 className="text-2xl font-black text-slate-900">
                      Xuất Sắc! Bạn Đã Ghép Đúng Toàn Bộ 6 Cặp Thẻ!
                    </h3>
                    <p className="text-sm text-slate-600">
                      Hoàn thành sau {matchMoves} lượt chọn. Tiếp tục chơi ván mới để phản xạ mặt chữ nhanh hơn!
                    </p>
                    <button
                      onClick={() => initMatchGame(matchModeType, quizTopicId)}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm cursor-pointer"
                    >
                      Chơi Ván Tiếp Theo →
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                    {matchCards.map((card) => {
                      const isSolved = matchSolvedPairIds.has(card.pairId);
                      const isSelected = matchSelectedCard?.uid === card.uid;
                      const isWrong = matchWrongIds.has(card.uid);

                      return (
                        <button
                          key={card.uid}
                          disabled={isSolved}
                          onClick={() => handleMatchCardClick(card)}
                          className={`min-h-[120px] p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center text-center cursor-pointer ${
                            isSolved
                              ? 'bg-emerald-50/50 border-emerald-200 text-emerald-700 opacity-45 cursor-default'
                              : isWrong
                              ? 'bg-rose-50 border-rose-500 text-rose-900 animate-pulse'
                              : isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-md scale-[1.02]'
                              : 'bg-white border-slate-200 hover:border-indigo-400 text-slate-900 shadow-2xs'
                          }`}
                        >
                          <div
                            className={`${
                              card.type === 'kanji'
                                ? 'text-2xl sm:text-3xl font-serif font-bold'
                                : 'text-sm sm:text-base font-extrabold'
                            }`}
                          >
                            {card.primaryText}
                          </div>
                          <div
                            className={`text-[11px] mt-1.5 ${
                              isSelected ? 'text-indigo-100' : 'text-slate-500'
                            }`}
                          >
                            {card.secondaryText}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* -----------------------------------------------------------------
                PRACTICE SUB-MODE C: HANDWRITING CANVAS
            ----------------------------------------------------------------- */}
            {practiceSubMode === 'write' && (
              <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Left Kanji Selector & Guide */}
                <div className="md:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase text-indigo-600">
                      Chữ số #{writeKanjiIdx + 1} / {KANJI_N5_DATA.length}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() =>
                          setWriteKanjiIdx((i) => (i > 0 ? i - 1 : KANJI_N5_DATA.length - 1))
                        }
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          setWriteKanjiIdx((i) => (i + 1) % KANJI_N5_DATA.length)
                        }
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {(() => {
                    const wk = KANJI_N5_DATA[writeKanjiIdx] || KANJI_N5_DATA[0];
                    return (
                      <div className="space-y-3">
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-20 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-5xl font-serif font-bold text-indigo-950">
                            {wk.kanji}
                          </div>
                          <div>
                            <h3 className="text-xl font-black text-slate-900">
                              {wk.hanviet} — {wk.meaning}
                            </h3>
                            <p className="text-xs text-slate-500">
                              {wk.strokes} nét · Bộ {wk.radical}
                            </p>
                            <p className="text-xs text-indigo-700 font-semibold mt-1">
                              On: {wk.on} · Kun: {wk.kun}
                            </p>
                          </div>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs space-y-1">
                          <div className="font-extrabold text-amber-900">Cấu trúc nét & bộ thủ:</div>
                          <div>
                            {wk.decomposition.map((d) => `${d.part} (${d.label})`).join(' + ')}
                          </div>
                          <div className="text-slate-600">{wk.visualCue}</div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="text-xs font-bold text-slate-500">
                            Chọn nhanh chữ Hán để tập viết:
                          </div>
                          <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto p-1">
                            {KANJI_N5_DATA.map((item, idx) => (
                              <button
                                key={item.id}
                                onClick={() => setWriteKanjiIdx(idx)}
                                className={`w-8 h-8 rounded-lg font-serif text-sm font-bold cursor-pointer border ${
                                  idx === writeKanjiIdx
                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300'
                                }`}
                              >
                                {item.kanji}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Right Canvas Area */}
                <div className="md:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col items-center space-y-4">
                  <div className="w-full flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowWriteTemplate((p) => !p)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                          showWriteTemplate
                            ? 'bg-indigo-50 border-indigo-300 text-indigo-800'
                            : 'bg-slate-100 border-slate-200 text-slate-600'
                        }`}
                      >
                        {showWriteTemplate ? 'Đang hiện chữ mẫu mờ' : 'Ẩn chữ mẫu'}
                      </button>
                      <button
                        onClick={undoWriteStroke}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                      >
                        Hoàn tác nét
                      </button>
                      <button
                        onClick={clearWriteCanvas}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Xóa bảng
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {['#1e293b', '#4f46e5', '#059669', '#e11d48'].map((c) => (
                        <button
                          key={c}
                          onClick={() => setStrokeColor(c)}
                          className={`w-6 h-6 rounded-full cursor-pointer border-2 ${
                            strokeColor === c ? 'border-slate-900 scale-110' : 'border-transparent'
                          }`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Drawing Canvas Box */}
                  <div className="relative w-[300px] h-[300px] rounded-2xl border-2 border-slate-300 bg-[#fffdf9] overflow-hidden shadow-inner select-none">
                    {/* Crosshair Grid Lines */}
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                      <div className="w-full border-t border-dashed border-slate-300/80" />
                    </div>
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                      <div className="h-full border-l border-dashed border-slate-300/80" />
                    </div>

                    {/* Ghost Kanji Template */}
                    {showWriteTemplate && (
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-[210px] font-serif text-slate-200/75 select-none leading-none">
                        {KANJI_N5_DATA[writeKanjiIdx]?.kanji}
                      </div>
                    )}

                    <canvas
                      ref={canvasRef}
                      width={300}
                      height={300}
                      onMouseDown={startCanvasDrawing}
                      onMouseMove={drawOnCanvas}
                      onMouseUp={stopCanvasDrawing}
                      onMouseLeave={stopCanvasDrawing}
                      onTouchStart={startCanvasDrawing}
                      onTouchMove={drawOnCanvas}
                      onTouchEnd={stopCanvasDrawing}
                      className="relative z-10 w-full h-full touch-none cursor-crosshair"
                    />
                  </div>

                  <div className="w-full flex items-center justify-between gap-3">
                    <button
                      onClick={evaluateHandwriting}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs sm:text-sm cursor-pointer"
                    >
                      Chấm Điểm Nét Chữ
                    </button>

                    {writeEvalScore !== null && (
                      <div className="text-sm font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl tabular-nums">
                        Độ khớp mặt chữ: {writeEvalScore}%
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
