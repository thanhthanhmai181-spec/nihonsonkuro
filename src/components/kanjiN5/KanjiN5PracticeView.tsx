import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  KANJI_N5_DATA,
  KANJI_N5_TOPICS,
  ALL_KANJI_N5_VOCAB,
  CONFUSABLE_KANJI_CLUSTERS,
  KanjiItem,
} from '../../data/kanjiN5Data';
import KanjiStrokePlayer from './KanjiStrokePlayer';
import {
  HelpCircle,
  Grid2x2,
  PenTool,
  Volume2,
  CheckCircle2,
  XCircle,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  Undo2,
  Trash2,
  Eye,
  EyeOff,
  Award,
  Sparkles,
  Presentation,
  Trophy,
} from 'lucide-react';

interface KanjiN5PracticeViewProps {
  learnedIds: Set<number>;
  onToggleLearned: (id: number) => void;
  onOpenInSlide: (kanjiId: number) => void;
  speakJapanese: (text: string, rate?: number) => void;
  onRecordQuizResult: (isCorrect: boolean) => void;
}

type PracticeSubMode = 'quiz' | 'match' | 'write';
type QuizCategory = 'kanji' | 'vocab' | 'confusable' | 'sentence';
type MatchDeckMode = 'kanji-meaning' | 'vocab-reading';

interface QuizQuestion {
  id: string;
  promptLabel: string;
  promptMain: string;
  promptSub?: string;
  audioText?: string;
  options: { id: string; label: string; sub?: string }[];
  correctId: string;
  explanation: string;
  kanjiId?: number;
}

interface MatchPair {
  pairId: string;
  leftPrimary: string;
  leftSub?: string;
  rightPrimary: string;
  rightSub?: string;
  audioText: string;
}

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuizQuestions(
  category: QuizCategory,
  topicId: number | 'all',
  count = 10
): QuizQuestion[] {
  const poolKanji = KANJI_N5_DATA.filter((k) => topicId === 'all' || k.topicId === topicId);
  const poolVocab = ALL_KANJI_N5_VOCAB.filter((v) => topicId === 'all' || v.topicId === topicId);

  if (category === 'kanji') {
    const picked = shuffleArr(poolKanji).slice(0, Math.min(count, poolKanji.length));
    return picked.map((k, idx) => {
      const askKanjiFromMeaning = idx % 2 === 1;
      const distractors = shuffleArr(KANJI_N5_DATA.filter((d) => d.id !== k.id)).slice(0, 3);
      if (askKanjiFromMeaning) {
        const opts = shuffleArr([k, ...distractors]).map((o) => ({
          id: String(o.id),
          label: o.kanji,
        }));
        return {
          id: `q-k-${k.id}-${idx}`,
          promptLabel: 'Chọn đúng chữ Hán tương ứng',
          promptMain: `${k.hanviet} — ${k.meaning}`,
          promptSub: `Kun: ${k.kun} · On: ${k.on}`,
          audioText: k.vocabItems[0]?.word || k.kanji,
          options: opts,
          correctId: String(k.id),
          explanation: `${k.kanji} (${k.hanviet} – ${k.meaning}): ${k.mnemonic}`,
          kanjiId: k.id,
        };
      }
      const opts = shuffleArr([k, ...distractors]).map((o) => ({
        id: String(o.id),
        label: `${o.hanviet} — ${o.meaning}`,
        sub: o.kun !== '—' ? o.kun : o.on,
      }));
      return {
        id: `q-k-${k.id}-${idx}`,
        promptLabel: 'Chữ Hán này có âm Hán Việt & nghĩa là gì?',
        promptMain: k.kanji,
        promptSub: `${k.strokes} nét · Bộ ${k.radical}`,
        audioText: k.vocabItems[0]?.word || k.kanji,
        options: opts,
        correctId: String(k.id),
        explanation: `${k.kanji} (${k.hanviet} – ${k.meaning}) · Kun: ${k.kun} · On: ${k.on}`,
        kanjiId: k.id,
      };
    });
  }

  if (category === 'vocab') {
    const picked = shuffleArr(poolVocab).slice(0, Math.min(count, poolVocab.length));
    return picked.map((v, idx) => {
      const distractors = shuffleArr(
        ALL_KANJI_N5_VOCAB.filter((d) => d.id !== v.id && d.word !== v.word)
      ).slice(0, 3);
      const opts = shuffleArr([v, ...distractors]).map((o) => ({
        id: o.id,
        label: o.reading,
        sub: o.meaning,
      }));
      return {
        id: `q-v-${v.id}-${idx}`,
        promptLabel: 'Chọn đúng cách đọc & nghĩa của từ vựng',
        promptMain: v.word,
        promptSub: `Thuộc chữ ${v.parentKanji} (${v.parentHanviet})`,
        audioText: v.word,
        options: opts,
        correctId: v.id,
        explanation: `${v.word} (${v.reading}) = ${v.meaning}. VD: ${v.sentenceJp} (${v.sentenceVi})`,
        kanjiId: v.parentKanjiId,
      };
    });
  }

  if (category === 'confusable') {
    const clusters = shuffleArr(CONFUSABLE_KANJI_CLUSTERS);
    const questions: QuizQuestion[] = [];
    for (let i = 0; i < count; i++) {
      const cluster = clusters[i % clusters.length];
      const target = cluster.members[Math.floor(Math.random() * cluster.members.length)];
      const kanjiObj = KANJI_N5_DATA.find((k) => k.kanji === target.kanji);
      const opts = shuffleArr(cluster.members).slice(0, 4);
      if (!opts.some((o) => o.kanji === target.kanji)) {
        opts[0] = target;
      }
      const finalOpts = shuffleArr(opts).map((m) => ({
        id: m.kanji,
        label: m.kanji,
      }));
      questions.push({
        id: `q-c-${cluster.id}-${i}`,
        promptLabel: 'Soi cặp dễ nhầm — Chọn đúng chữ Hán',
        promptMain: `${target.hanviet} (${target.meaning})`,
        promptSub: `Gợi ý đặc điểm: ${target.keyFeature}`,
        audioText: target.sampleWord.split(' ')[0],
        options: finalOpts,
        correctId: target.kanji,
        explanation: `${target.kanji} (${target.hanviet} – ${target.meaning}). ${cluster.summaryTip}`,
        kanjiId: kanjiObj?.id,
      });
    }
    return questions;
  }

  // category === 'sentence'
  const sentencePool = poolVocab.filter((v) => v.sentenceJp.includes(v.word));
  const picked = shuffleArr(sentencePool.length >= 4 ? sentencePool : ALL_KANJI_N5_VOCAB.filter((v) => v.sentenceJp.includes(v.word))).slice(
    0,
    count
  );
  return picked.map((v, idx) => {
    const blanked = v.sentenceJp.replace(v.word, '（　　）');
    const distractors = shuffleArr(
      ALL_KANJI_N5_VOCAB.filter((d) => d.id !== v.id && d.word !== v.word)
    ).slice(0, 3);
    const opts = shuffleArr([v, ...distractors]).map((o) => ({
      id: o.id,
      label: o.word,
      sub: o.reading,
    }));
    return {
      id: `q-s-${v.id}-${idx}`,
      promptLabel: 'Điền từ Hán tự thích hợp vào chỗ trống',
      promptMain: blanked,
      promptSub: `Nghĩa câu: ${v.sentenceVi}`,
      audioText: v.sentenceJp,
      options: opts,
      correctId: v.id,
      explanation: `Đáp án đúng: ${v.word} (${v.reading} – ${v.meaning}). Câu hoàn chỉnh: ${v.sentenceJp}`,
      kanjiId: v.parentKanjiId,
    };
  });
}

export default function KanjiN5PracticeView({
  learnedIds,
  onToggleLearned,
  onOpenInSlide,
  speakJapanese,
  onRecordQuizResult,
}: KanjiN5PracticeViewProps) {
  const [subMode, setSubMode] = useState<PracticeSubMode>('quiz');
  const [topicId, setTopicId] = useState<number | 'all'>('all');

  // ==================== 1. QUIZ STATE ====================
  const [quizCategory, setQuizCategory] = useState<QuizCategory>('kanji');
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizResults, setQuizResults] = useState<{ q: QuizQuestion; picked: string; ok: boolean }[]>([]);

  const quizQuestions = useMemo(
    () => buildQuizQuestions(quizCategory, topicId, 10),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quizCategory, topicId, quizSeed]
  );

  const quizFinished = quizIdx >= quizQuestions.length && quizQuestions.length > 0;
  const activeQuizQ = !quizFinished ? quizQuestions[quizIdx] : undefined;

  const resetQuiz = useCallback((nextCategory?: QuizCategory, nextTopic?: number | 'all') => {
    if (nextCategory) setQuizCategory(nextCategory);
    if (nextTopic !== undefined) setTopicId(nextTopic);
    setQuizIdx(0);
    setQuizPicked(null);
    setQuizResults([]);
    setQuizSeed((s) => s + 1);
  }, []);

  const handleAnswerQuiz = (optId: string) => {
    if (!activeQuizQ || quizPicked !== null) return;
    const ok = optId === activeQuizQ.correctId;
    setQuizPicked(optId);
    setQuizResults((prev) => [...prev, { q: activeQuizQ, picked: optId, ok }]);
    onRecordQuizResult(ok);
    if (activeQuizQ.audioText) {
      speakJapanese(activeQuizQ.audioText, 0.85);
    }
  };

  // ==================== 2. MATCH GAME STATE ====================
  const [matchDeckMode, setMatchDeckMode] = useState<MatchDeckMode>('kanji-meaning');
  const [matchSeed, setMatchSeed] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [wrongFlash, setWrongFlash] = useState<{ left: string; right: string } | null>(null);
  const [matchMoves, setMatchMoves] = useState(0);
  const [matchCombo, setMatchCombo] = useState(0);

  const matchData = useMemo(() => {
    let pairs: MatchPair[] = [];
    if (matchDeckMode === 'kanji-meaning') {
      const pool = KANJI_N5_DATA.filter((k) => topicId === 'all' || k.topicId === topicId);
      const chosen = shuffleArr(pool.length >= 6 ? pool : KANJI_N5_DATA).slice(0, 6);
      pairs = chosen.map((k) => ({
        pairId: `k-${k.id}`,
        leftPrimary: k.kanji,
        leftSub: `${k.strokes} nét`,
        rightPrimary: k.hanviet,
        rightSub: k.meaning,
        audioText: k.vocabItems[0]?.word || k.kanji,
      }));
    } else {
      const pool = ALL_KANJI_N5_VOCAB.filter((v) => topicId === 'all' || v.topicId === topicId);
      const uniqueByWord: typeof pool = [];
      const seenWords = new Set<string>();
      for (const item of shuffleArr(pool.length >= 6 ? pool : ALL_KANJI_N5_VOCAB)) {
        if (!seenWords.has(item.word)) {
          seenWords.add(item.word);
          uniqueByWord.push(item);
        }
        if (uniqueByWord.length >= 6) break;
      }
      pairs = uniqueByWord.map((v) => ({
        pairId: v.id,
        leftPrimary: v.word,
        rightPrimary: v.reading,
        rightSub: v.meaning,
        audioText: v.word,
      }));
    }
    return {
      leftCards: shuffleArr(pairs),
      rightCards: shuffleArr(pairs),
      total: pairs.length,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchDeckMode, topicId, matchSeed]);

  const resetMatchGame = useCallback((nextMode?: MatchDeckMode, nextTopic?: number | 'all') => {
    if (nextMode) setMatchDeckMode(nextMode);
    if (nextTopic !== undefined) setTopicId(nextTopic);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds(new Set());
    setWrongFlash(null);
    setMatchMoves(0);
    setMatchCombo(0);
    setMatchSeed((s) => s + 1);
  }, []);

  const attemptMatch = useCallback(
    (leftId: string, rightId: string, audioText?: string) => {
      setMatchMoves((m) => m + 1);
      if (leftId === rightId) {
        setMatchedIds((prev) => {
          const next = new Set(prev);
          next.add(leftId);
          return next;
        });
        setMatchCombo((c) => c + 1);
        setSelectedLeft(null);
        setSelectedRight(null);
        if (audioText) speakJapanese(audioText, 0.9);
      } else {
        setMatchCombo(0);
        setWrongFlash({ left: leftId, right: rightId });
        window.setTimeout(() => {
          setWrongFlash(null);
          setSelectedLeft(null);
          setSelectedRight(null);
        }, 420);
      }
    },
    [speakJapanese]
  );

  const handlePickLeft = (pair: MatchPair) => {
    if (matchedIds.has(pair.pairId) || wrongFlash) return;
    speakJapanese(pair.audioText, 0.85);
    if (selectedRight) {
      attemptMatch(pair.pairId, selectedRight, pair.audioText);
    } else {
      setSelectedLeft(pair.pairId === selectedLeft ? null : pair.pairId);
    }
  };

  const handlePickRight = (pair: MatchPair) => {
    if (matchedIds.has(pair.pairId) || wrongFlash) return;
    if (selectedLeft) {
      const leftPair = matchData.leftCards.find((p) => p.pairId === selectedLeft);
      attemptMatch(selectedLeft, pair.pairId, leftPair?.audioText);
    } else {
      setSelectedRight(pair.pairId === selectedRight ? null : pair.pairId);
    }
  };

  const matchWon = matchData.total > 0 && matchedIds.size === matchData.total;

  // ==================== 3. WRITING STUDIO STATE ====================
  const writeList: KanjiItem[] = useMemo(
    () => KANJI_N5_DATA.filter((k) => topicId === 'all' || k.topicId === topicId),
    [topicId]
  );
  const [writeIdx, setWriteIdx] = useState(0);
  const safeWriteIdx = writeList.length > 0 ? Math.min(writeIdx, writeList.length - 1) : 0;
  const activeWriteKanji = writeList[safeWriteIdx] || KANJI_N5_DATA[0];

  const [showWriteGhost, setShowWriteGhost] = useState(true);
  const [inkColor, setInkColor] = useState<string>('#1e3a5f');
  const [brushSize, setBrushSize] = useState<number>(10);
  const [drawnStrokes, setDrawnStrokes] = useState<{ color: string; size: number; pts: { x: number; y: number }[] }[]>([]);
  const [writeFeedback, setWriteFeedback] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const activeStrokeRef = useRef<{ color: string; size: number; pts: { x: number; y: number }[] } | null>(null);

  const redrawCanvas = useCallback(
    (strokes: { color: string; size: number; pts: { x: number; y: number }[] }[]) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      strokes.forEach((s) => {
        if (s.pts.length === 0) return;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(s.pts[0].x, s.pts[0].y);
        for (let i = 1; i < s.pts.length; i++) {
          ctx.lineTo(s.pts[i].x, s.pts[i].y);
        }
        if (s.pts.length === 1) {
          ctx.lineTo(s.pts[0].x + 0.1, s.pts[0].y + 0.1);
        }
        ctx.stroke();
      });
    },
    []
  );

  // Reset canvas when Kanji changes
  useEffect(() => {
    setDrawnStrokes([]);
    setWriteFeedback(null);
    redrawCanvas([]);
  }, [activeWriteKanji.id, redrawCanvas]);

  useEffect(() => {
    redrawCanvas(drawnStrokes);
  }, [drawnStrokes, redrawCanvas]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    setWriteFeedback(null);
    const pt = getCanvasPoint(e);
    activeStrokeRef.current = { color: inkColor, size: brushSize, pts: [pt] };
    redrawCanvas([...drawnStrokes, activeStrokeRef.current]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    const pt = getCanvasPoint(e);
    activeStrokeRef.current.pts.push(pt);
    redrawCanvas([...drawnStrokes, activeStrokeRef.current]);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    isDrawingRef.current = false;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    setDrawnStrokes((prev) => [...prev, finished]);
  };

  const handleUndoStroke = () => {
    setWriteFeedback(null);
    setDrawnStrokes((prev) => prev.slice(0, -1));
  };

  const handleClearCanvas = () => {
    setWriteFeedback(null);
    setDrawnStrokes([]);
  };

  const handleEvaluateWriting = () => {
    const drawnCount = drawnStrokes.length;
    const target = activeWriteKanji.strokes;
    if (drawnCount === 0) {
      setWriteFeedback('Bạn chưa vẽ nét nào trên khung giấy. Hãy thử viết theo thứ tự nét bên cạnh!');
      return;
    }
    const diff = Math.abs(drawnCount - target);
    if (diff === 0) {
      setWriteFeedback(
        `Chuẩn xác ${drawnCount}/${target} nét! Bố cục cân đối trong ô điền tự. Bạn có thể bấm "Đánh dấu đã thuộc" hoặc chuyển chữ tiếp theo.`
      );
      speakJapanese(activeWriteKanji.vocabItems[0]?.word || activeWriteKanji.kanji, 0.85);
    } else if (diff === 1) {
      setWriteFeedback(
        `Khá tốt! Bạn đã vẽ ${drawnCount} nét (chữ ${activeWriteKanji.kanji} có ${target} nét). Hãy xem lại khung thứ tự nét bên trái để tách/nối nét chuẩn nhé.`
      );
    } else {
      setWriteFeedback(
        `Bạn vẽ ${drawnCount} nét trong khi chữ ${activeWriteKanji.kanji} gồm ${target} nét. Nhấn nút "Từng nét" ở khung mẫu để tập theo từng bước.`
      );
    }
  };

  return (
    <div className="space-y-4">
      {/* Sub-mode Navigation + Topic Filter */}
      <div className="bg-white dark:bg-[#1a1724] border border-[#e7dfd1] dark:border-[#362f44] rounded-2xl p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap rounded-xl bg-[#f5efe4] dark:bg-[#241f30] p-1 border border-[#e7dfd1] dark:border-[#362f44] gap-1">
            <button
              type="button"
              onClick={() => setSubMode('quiz')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
                subMode === 'quiz'
                  ? 'bg-[#1e3a5f] text-white shadow-sm'
                  : 'text-[#1e3a5f] dark:text-[#d8d0c0] hover:bg-white/70 dark:hover:bg-[#2f283d]'
              }`}
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              Trắc nghiệm
            </button>
            <button
              type="button"
              onClick={() => setSubMode('match')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
                subMode === 'match'
                  ? 'bg-[#c84b31] text-white shadow-sm'
                  : 'text-[#1e3a5f] dark:text-[#d8d0c0] hover:bg-white/70 dark:hover:bg-[#2f283d]'
              }`}
            >
              <Grid2x2 className="w-4 h-4 shrink-0" />
              Ghép thẻ
            </button>
            <button
              type="button"
              onClick={() => setSubMode('write')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
                subMode === 'write'
                  ? 'bg-[#d97706] text-white shadow-sm'
                  : 'text-[#1e3a5f] dark:text-[#d8d0c0] hover:bg-white/70 dark:hover:bg-[#2f283d]'
              }`}
            >
              <PenTool className="w-4 h-4 shrink-0" />
              Luyện viết (Canvas)
            </button>
          </div>

          {subMode === 'quiz' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'kanji', label: 'Mặt chữ đơn' },
                  { id: 'vocab', label: 'Từ vựng ghép' },
                  { id: 'confusable', label: 'Cặp dễ nhầm' },
                  { id: 'sentence', label: 'Điền câu N5' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => resetQuiz(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border whitespace-nowrap transition cursor-pointer ${
                    quizCategory === c.id
                      ? 'bg-[#fff7f5] dark:bg-[#c84b31]/25 border-[#c84b31] text-[#c84b31] dark:text-[#fca5a5]'
                      : 'bg-[#fbf8f3] dark:bg-[#241f30] border-[#e7dfd1] dark:border-[#362f44] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}

          {subMode === 'match' && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => resetMatchGame('kanji-meaning')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border whitespace-nowrap transition cursor-pointer ${
                  matchDeckMode === 'kanji-meaning'
                    ? 'bg-[#fff7f5] dark:bg-[#c84b31]/25 border-[#c84b31] text-[#c84b31] dark:text-[#fca5a5]'
                    : 'bg-[#fbf8f3] dark:bg-[#241f30] border-[#e7dfd1] dark:border-[#362f44] text-slate-600 dark:text-slate-300'
                }`}
              >
                Chữ Hán ↔ Nghĩa
              </button>
              <button
                type="button"
                onClick={() => resetMatchGame('vocab-reading')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border whitespace-nowrap transition cursor-pointer ${
                  matchDeckMode === 'vocab-reading'
                    ? 'bg-[#fff7f5] dark:bg-[#c84b31]/25 border-[#c84b31] text-[#c84b31] dark:text-[#fca5a5]'
                    : 'bg-[#fbf8f3] dark:bg-[#241f30] border-[#e7dfd1] dark:border-[#362f44] text-slate-600 dark:text-slate-300'
                }`}
              >
                Từ vựng ↔ Cách đọc
              </button>
            </div>
          )}
        </div>

        {/* Topic Strip (shared across all 3 sub-modes, except confusable quiz) */}
        {!(subMode === 'quiz' && quizCategory === 'confusable') && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                setTopicId('all');
                setWriteIdx(0);
                if (subMode === 'quiz') resetQuiz(undefined, 'all');
                if (subMode === 'match') resetMatchGame(undefined, 'all');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                topicId === 'all'
                  ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                  : 'bg-[#fbf8f3] dark:bg-[#241f30] text-slate-700 dark:text-slate-300 border-[#e7dfd1] dark:border-[#362f44]'
              }`}
            >
              Tất cả 85 chữ
            </button>
            {KANJI_N5_TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTopicId(t.id);
                  setWriteIdx(0);
                  if (subMode === 'quiz') resetQuiz(undefined, t.id);
                  if (subMode === 'match') resetMatchGame(undefined, t.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 border transition cursor-pointer ${
                  topicId === t.id
                    ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                    : 'bg-[#fbf8f3] dark:bg-[#241f30] text-slate-700 dark:text-slate-300 border-[#e7dfd1] dark:border-[#362f44]'
                }`}
              >
                <span className="font-kanji mr-1">{t.badgeKanji}</span>
                {t.id}. {t.short}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* SUB-MODE 1: MULTI-DIMENSIONAL QUIZ                                    */}
      {/* ===================================================================== */}
      {subMode === 'quiz' && (
        <div className="max-w-3xl mx-auto">
          {quizFinished ? (
            <div className="bg-white dark:bg-[#1a1724] border-2 border-[#e7dfd1] dark:border-[#3c344d] rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
              <div className="text-center space-y-2">
                <Trophy className="w-12 h-12 mx-auto text-[#d97706]" />
                <h3 className="text-2xl font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
                  Hoàn thành bài trắc nghiệm!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                  Đúng{' '}
                  <strong className="text-[#c84b31] text-lg">
                    {quizResults.filter((r) => r.ok).length}/{quizResults.length}
                  </strong>{' '}
                  câu ({Math.round((quizResults.filter((r) => r.ok).length / Math.max(1, quizResults.length)) * 100)}%)
                </p>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {quizResults.map((r, i) => (
                  <div
                    key={`${r.q.id}-${i}`}
                    className={`rounded-xl p-3 border text-xs sm:text-sm flex items-start justify-between gap-3 ${
                      r.ok
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/50'
                        : 'bg-[#fff7f5] dark:bg-[#c84b31]/15 border-[#f5d5cc] dark:border-[#c84b31]/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[#1e3a5f] dark:text-[#f5eedb]">
                        Câu {i + 1}: <span className="font-kanji">{r.q.promptMain}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{r.q.explanation}</p>
                    </div>
                    <div className="shrink-0 flex items-center gap-1.5">
                      {r.ok ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#c84b31]" />
                      )}
                      {r.q.kanjiId && (
                        <button
                          type="button"
                          onClick={() => onOpenInSlide(r.q.kanjiId!)}
                          className="text-xs font-bold text-[#1e3a5f] dark:text-sky-300 hover:underline cursor-pointer"
                        >
                          Slide
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => resetQuiz()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-sm font-bold shadow-sm cursor-pointer transition"
                >
                  <RefreshCw className="w-4 h-4" />
                  Làm đề 10 câu mới
                </button>
              </div>
            </div>
          ) : activeQuizQ ? (
            <div className="bg-white dark:bg-[#1a1724] border-2 border-[#e7dfd1] dark:border-[#3c344d] rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
              {/* Top status */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                <span className="tabular-nums">
                  Câu <strong className="text-[#1e3a5f] dark:text-[#f5eedb]">{quizIdx + 1}</strong> / {quizQuestions.length}
                </span>
                <span className="tabular-nums text-emerald-700 dark:text-emerald-400">
                  Đúng: {quizResults.filter((r) => r.ok).length}
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-[#ebe3d4] dark:bg-[#2b2438] overflow-hidden">
                <div
                  className="h-full bg-[#1e3a5f] rounded-full transition-all duration-300"
                  style={{ width: `${((quizIdx + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>

              {/* Prompt Card */}
              <div className="rounded-2xl bg-[#fbf8f3] dark:bg-[#241f30] border border-[#e7dfd1] dark:border-[#362f44] p-5 text-center space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#c84b31] dark:text-[#fca5a5]">
                  {activeQuizQ.promptLabel}
                </div>
                <div
                  className={`font-kanji font-bold text-[#1e3a5f] dark:text-[#f5eedb] ${
                    activeQuizQ.promptMain.length <= 2
                      ? 'text-7xl sm:text-8xl py-2'
                      : activeQuizQ.promptMain.length <= 8
                      ? 'text-4xl sm:text-5xl py-1'
                      : 'text-xl sm:text-2xl leading-relaxed'
                  }`}
                >
                  {activeQuizQ.promptMain}
                </div>
                {activeQuizQ.promptSub && (
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {activeQuizQ.promptSub}
                  </p>
                )}
              </div>

              {/* 4 Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeQuizQ.options.map((opt) => {
                  const isPicked = quizPicked === opt.id;
                  const isRight = opt.id === activeQuizQ.correctId;
                  let btnStyle =
                    'bg-white dark:bg-[#201b2b] border-[#e7dfd1] dark:border-[#3c344d] hover:border-[#1e3a5f] text-[#1e3a5f] dark:text-[#f5eedb]';
                  if (quizPicked !== null) {
                    if (isRight) {
                      btnStyle =
                        'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-500/30';
                    } else if (isPicked) {
                      btnStyle =
                        'bg-[#fff7f5] dark:bg-[#c84b31]/25 border-[#c84b31] text-[#c84b31] dark:text-[#fca5a5]';
                    } else {
                      btnStyle =
                        'bg-white/60 dark:bg-[#1a1724] border-[#e7dfd1] dark:border-[#362f44] opacity-55 text-slate-500';
                    }
                  }

                  const isSingleChar = opt.label.length <= 2;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={quizPicked !== null}
                      onClick={() => handleAnswerQuiz(opt.id)}
                      className={`rounded-2xl border-2 p-4 text-left transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${btnStyle}`}
                    >
                      <div className={isSingleChar ? 'w-full text-center' : 'min-w-0'}>
                        <div className={`${isSingleChar ? 'font-kanji text-4xl' : 'font-kanji text-base sm:text-lg'} font-bold`}>
                          {opt.label}
                        </div>
                        {opt.sub && (
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {opt.sub}
                          </div>
                        )}
                      </div>
                      {quizPicked !== null && isRight && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {quizPicked !== null && isPicked && !isRight && (
                        <XCircle className="w-5 h-5 text-[#c84b31] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Next */}
              {quizPicked !== null && (
                <div className="rounded-2xl bg-gradient-to-r from-[#fffbf2] to-[#fbf4e4] dark:from-amber-950/35 dark:to-amber-900/20 border border-[#ecdcb8] dark:border-amber-700/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-[#e8e0cf]">
                    <div className="font-extrabold text-[#1e3a5f] dark:text-amber-300">
                      {quizPicked === activeQuizQ.correctId ? 'Chính xác!' : 'Chưa đúng, cùng ghi nhớ nhé:'}
                    </div>
                    <p>{activeQuizQ.explanation}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {activeQuizQ.audioText && (
                      <button
                        type="button"
                        onClick={() => speakJapanese(activeQuizQ.audioText!, 0.85)}
                        className="p-2.5 rounded-xl bg-white dark:bg-[#241f30] border border-[#ecdcb8] dark:border-amber-700/40 text-[#c84b31] cursor-pointer"
                        title="Nghe lại"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setQuizIdx((i) => i + 1);
                        setQuizPicked(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-sm font-bold whitespace-nowrap cursor-pointer transition"
                    >
                      {quizIdx + 1 >= quizQuestions.length ? 'Xem tổng kết' : 'Câu tiếp'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-MODE 2: MATCHING CARD GAME (GHÉP THẺ)                             */}
      {/* ===================================================================== */}
      {subMode === 'match' && (
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#1a1724] border border-[#e7dfd1] dark:border-[#362f44] rounded-2xl px-4 py-3">
            <div className="flex items-center gap-4 text-xs sm:text-sm font-bold tabular-nums">
              <span className="text-[#1e3a5f] dark:text-[#f5eedb]">
                Đã ghép: <strong className="text-[#c84b31]">{matchedIds.size}</strong>/{matchData.total} cặp
              </span>
              <span className="text-slate-500 dark:text-slate-400">Số lượt: {matchMoves}</span>
              <span className="text-[#b45309] dark:text-amber-300">Combo: ×{matchCombo}</span>
            </div>
            <button
              type="button"
              onClick={() => resetMatchGame()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-xs font-bold whitespace-nowrap cursor-pointer transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Đổi 6 cặp mới
            </button>
          </div>

          {matchWon ? (
            <div className="bg-white dark:bg-[#1a1724] border-2 border-[#ecdcb8] dark:border-amber-700/50 rounded-3xl p-8 text-center space-y-3 shadow-sm">
              <Award className="w-12 h-12 mx-auto text-[#d97706]" />
              <h3 className="text-2xl font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
                Xuất sắc! Hoàn thành ván ghép thẻ
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                Bạn ghép đúng cả {matchData.total} cặp chỉ trong <strong>{matchMoves}</strong> lượt.
              </p>
              <button
                type="button"
                onClick={() => resetMatchGame()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#c84b31] hover:bg-[#b23f27] text-white text-sm font-bold cursor-pointer transition"
              >
                <Sparkles className="w-4 h-4" />
                Chơi ván mới
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left column: Japanese Kanji / Vocab */}
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#1e3a5f] dark:text-sky-300 px-1">
                  Cột A · {matchDeckMode === 'kanji-meaning' ? 'Chữ Hán N5' : 'Từ vựng tiếng Nhật'}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2.5">
                  {matchData.leftCards.map((pair) => {
                    const isMatched = matchedIds.has(pair.pairId);
                    const isSelected = selectedLeft === pair.pairId;
                    const isWrong = wrongFlash?.left === pair.pairId;

                    return (
                      <button
                        key={`L-${pair.pairId}`}
                        type="button"
                        disabled={isMatched}
                        onClick={() => handlePickLeft(pair)}
                        className={`min-h-[84px] rounded-2xl border-2 p-3 flex flex-col items-center justify-center text-center transition cursor-pointer ${
                          isMatched
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-400/60 opacity-45 cursor-default'
                            : isWrong
                            ? 'bg-[#fff7f5] border-[#c84b31] animate-shake'
                            : isSelected
                            ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-md scale-[1.02]'
                            : 'bg-white dark:bg-[#1a1724] border-[#e7dfd1] dark:border-[#362f44] hover:border-[#1e3a5f] text-[#1e3a5f] dark:text-[#f5eedb]'
                        }`}
                      >
                        <span
                          className={`font-kanji font-bold ${
                            matchDeckMode === 'kanji-meaning' ? 'text-4xl' : 'text-2xl'
                          }`}
                        >
                          {pair.leftPrimary}
                        </span>
                        {pair.leftSub && (
                          <span
                            className={`text-[11px] mt-0.5 ${
                              isSelected ? 'text-sky-200' : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {pair.leftSub}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right column: Meaning / Reading */}
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#c84b31] dark:text-[#fca5a5] px-1">
                  Cột B · {matchDeckMode === 'kanji-meaning' ? 'Hán Việt & Nghĩa' : 'Cách đọc & Nghĩa'}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-2.5">
                  {matchData.rightCards.map((pair) => {
                    const isMatched = matchedIds.has(pair.pairId);
                    const isSelected = selectedRight === pair.pairId;
                    const isWrong = wrongFlash?.right === pair.pairId;

                    return (
                      <button
                        key={`R-${pair.pairId}`}
                        type="button"
                        disabled={isMatched}
                        onClick={() => handlePickRight(pair)}
                        className={`min-h-[84px] rounded-2xl border-2 p-3 flex flex-col items-center justify-center text-center transition cursor-pointer ${
                          isMatched
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-400/60 opacity-45 cursor-default'
                            : isWrong
                            ? 'bg-[#fff7f5] border-[#c84b31] animate-shake'
                            : isSelected
                            ? 'bg-[#c84b31] text-white border-[#c84b31] shadow-md scale-[1.02]'
                            : 'bg-[#fffdf8] dark:bg-[#1e1a29] border-[#ecdcb8] dark:border-[#3c344d] hover:border-[#c84b31] text-[#1e3a5f] dark:text-[#f5eedb]'
                        }`}
                      >
                        <span className="text-sm sm:text-base font-extrabold leading-snug">
                          {pair.rightPrimary}
                        </span>
                        {pair.rightSub && (
                          <span
                            className={`text-xs mt-0.5 line-clamp-2 ${
                              isSelected ? 'text-orange-100' : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {pair.rightSub}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* SUB-MODE 3: HANDWRITING STUDIO (LUYỆN VIẾT CANVAS + KANJIVG)          */}
      {/* ===================================================================== */}
      {subMode === 'write' && (
        <div className="space-y-4">
          {/* Quick Kanji Selector Strip */}
          <div className="bg-white dark:bg-[#1a1724] border border-[#e7dfd1] dark:border-[#362f44] rounded-2xl p-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setWriteIdx((i) => (i - 1 + writeList.length) % writeList.length)}
              className="p-2 rounded-xl bg-[#fbf8f3] dark:bg-[#241f30] border border-[#e7dfd1] dark:border-[#362f44] text-[#1e3a5f] dark:text-[#f5eedb] hover:border-[#1e3a5f] shrink-0 cursor-pointer"
              title="Chữ trước"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 flex-1">
              {writeList.map((k, idx) => {
                const isActive = idx === safeWriteIdx;
                const isDone = learnedIds.has(k.id);
                return (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setWriteIdx(idx)}
                    className={`w-10 h-10 rounded-xl font-kanji text-xl font-bold shrink-0 border transition relative cursor-pointer ${
                      isActive
                        ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-sm'
                        : isDone
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700/50 text-[#1e3a5f] dark:text-emerald-300'
                        : 'bg-[#fbf8f3] dark:bg-[#241f30] border-[#e7dfd1] dark:border-[#362f44] text-[#1e3a5f] dark:text-[#f5eedb] hover:border-[#1e3a5f]'
                    }`}
                  >
                    {k.kanji}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setWriteIdx((i) => (i + 1) % writeList.length)}
              className="p-2 rounded-xl bg-[#fbf8f3] dark:bg-[#241f30] border border-[#e7dfd1] dark:border-[#362f44] text-[#1e3a5f] dark:text-[#f5eedb] hover:border-[#1e3a5f] shrink-0 cursor-pointer"
              title="Chữ sau"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Main 2-Column Writing Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Stroke Order Reference + Character Info */}
            <div className="lg:col-span-5 bg-white dark:bg-[#1a1724] border border-[#e7dfd1] dark:border-[#362f44] rounded-3xl p-5 shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="kanji-n5-hanko px-2 py-0.5 rounded text-xs font-extrabold">
                      {activeWriteKanji.hanviet}
                    </span>
                    <span className="text-lg font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
                      {activeWriteKanji.meaning}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    #{String(activeWriteKanji.id).padStart(2, '0')} · {activeWriteKanji.strokes} nét · Bộ{' '}
                    {activeWriteKanji.radical}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      speakJapanese(activeWriteKanji.vocabItems[0]?.word || activeWriteKanji.kanji, 0.85)
                    }
                    className="p-2 rounded-xl bg-[#fff7f5] dark:bg-[#c84b31]/20 border border-[#f5d5cc] dark:border-[#c84b31]/40 text-[#c84b31] cursor-pointer"
                    title="Nghe phát âm"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInSlide(activeWriteKanji.id)}
                    className="p-2 rounded-xl bg-[#f3f7fc] dark:bg-sky-900/30 border border-[#d6e2f0] dark:border-sky-800 text-[#1e3a5f] dark:text-sky-300 cursor-pointer"
                    title="Mở trong Slide"
                  >
                    <Presentation className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* KanjiVG Animated Stroke Reference */}
              <KanjiStrokePlayer
                kanji={activeWriteKanji.kanji}
                expectedStrokes={activeWriteKanji.strokes}
                autoPlay
              />

              {/* Stroke Tip */}
              <div className="rounded-xl bg-[#fffbf2] dark:bg-amber-950/30 border border-[#ecdcb8] dark:border-amber-700/40 p-3 text-xs text-slate-700 dark:text-[#e8e0cf] leading-relaxed">
                <strong className="text-[#b45309] dark:text-amber-300">Mẹo thứ tự nét: </strong>
                {activeWriteKanji.strokeTip}
              </div>
            </div>

            {/* Right: Interactive Genkouyoushi Drawing Board */}
            <div className="lg:col-span-7 bg-white dark:bg-[#1a1724] border border-[#e7dfd1] dark:border-[#362f44] rounded-3xl p-5 shadow-sm flex flex-col justify-between space-y-4">
              {/* Top Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1e3a5f] dark:text-[#f5eedb]">
                  <span>Bảng luyện viết ô điền tự</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#f5efe4] dark:bg-[#241f30] border border-[#e7dfd1] dark:border-[#362f44] tabular-nums">
                    Đã vẽ: {drawnStrokes.length} / {activeWriteKanji.strokes} nét
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowWriteGhost((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold border whitespace-nowrap cursor-pointer ${
                      showWriteGhost
                        ? 'bg-[#fff7f5] dark:bg-[#c84b31]/20 border-[#f5d5cc] text-[#c84b31] dark:text-[#fca5a5]'
                        : 'bg-[#fbf8f3] dark:bg-[#241f30] border-[#e7dfd1] text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {showWriteGhost ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    Chữ mờ
                  </button>
                  <button
                    type="button"
                    onClick={handleUndoStroke}
                    disabled={drawnStrokes.length === 0}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#fbf8f3] dark:bg-[#241f30] border border-[#e7dfd1] dark:border-[#362f44] text-slate-700 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    Hoàn tác
                  </button>
                  <button
                    type="button"
                    onClick={handleClearCanvas}
                    disabled={drawnStrokes.length === 0}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-[#fbf8f3] dark:bg-[#241f30] border border-[#e7dfd1] dark:border-[#362f44] text-[#c84b31] disabled:opacity-40 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Xóa
                  </button>
                </div>
              </div>

              {/* Canvas Area */}
              <div className="flex justify-center">
                <div className="relative w-full max-w-[340px] aspect-square kanji-n5-grid rounded-2xl border-2 border-[#d8ccb8] dark:border-[#473d59] overflow-hidden shadow-inner select-none">
                  {showWriteGhost && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center pointer-events-none font-kanji text-[230px] leading-none text-[#1e3a5f]/12 dark:text-white/10"
                    >
                      {activeWriteKanji.kanji}
                    </div>
                  )}
                  <canvas
                    ref={canvasRef}
                    width={360}
                    height={360}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className="relative z-10 w-full h-full touch-none cursor-crosshair"
                  />
                </div>
              </div>

              {/* Brush Controls & Check Button */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Ink Colors */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Mực:</span>
                    {[
                      { hex: '#1e3a5f', label: 'Chàm' },
                      { hex: '#c84b31', label: 'Son' },
                      { hex: '#1f2937', label: 'Đen' },
                    ].map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setInkColor(c.hex)}
                        className={`w-7 h-7 rounded-full border-2 transition cursor-pointer ${
                          inkColor === c.hex ? 'ring-2 ring-offset-2 ring-[#d97706] scale-110' : 'border-white shadow-sm'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.label}
                      />
                    ))}
                  </div>

                  {/* Brush Size */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Nét bút:</span>
                    {[
                      { size: 6, label: 'Mảnh' },
                      { size: 10, label: 'Vừa' },
                      { size: 15, label: 'Đậm' },
                    ].map((b) => (
                      <button
                        key={b.size}
                        type="button"
                        onClick={() => setBrushSize(b.size)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                          brushSize === b.size
                            ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                            : 'bg-[#fbf8f3] dark:bg-[#241f30] text-slate-600 dark:text-slate-300 border-[#e7dfd1] dark:border-[#362f44]'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                {writeFeedback && (
                  <div className="rounded-xl bg-[#f3f7fc] dark:bg-sky-900/25 border border-[#d6e2f0] dark:border-sky-800/50 px-3.5 py-2.5 text-xs sm:text-sm text-[#1e3a5f] dark:text-sky-200 font-medium">
                    {writeFeedback}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleEvaluateWriting}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#c84b31] hover:bg-[#b23f27] text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Kiểm tra số nét
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleLearned(activeWriteKanji.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border whitespace-nowrap cursor-pointer transition ${
                        learnedIds.has(activeWriteKanji.id)
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white dark:bg-[#241f30] text-[#1e3a5f] dark:text-[#f5eedb] border-[#e7dfd1] dark:border-[#362f44] hover:border-emerald-600'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {learnedIds.has(activeWriteKanji.id) ? 'Đã thuộc chữ này' : 'Đánh dấu đã thuộc'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setWriteIdx((i) => (i + 1) % writeList.length)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition"
                    >
                      Chữ tiếp
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
