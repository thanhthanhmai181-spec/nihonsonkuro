import React, { useState, useMemo } from 'react';
import {
  ALL_KANJI_N5_VOCAB,
  KANJI_N5_DATA,
  KANJI_N5_TOPICS,
  FlattenedVocabItem,
} from '../../data/kanjiN5Data';
import {
  Puzzle,
  BookOpen,
  Eye,
  EyeOff,
  Volume2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Circle,
} from 'lucide-react';

interface KanjiN5VocabBuilderViewProps {
  masteredVocabIds: Set<string>;
  onToggleMasteredVocab: (vocabId: string) => void;
  speakJapanese: (text: string, rate?: number) => void;
}

type SubMode = 'assembly' | 'sentence' | 'blind-list';

// Helper: extract Kanji characters from a compound word
const isKanjiChar = (ch: string) => /[\u4e00-\u9faf]/.test(ch);

export default function KanjiN5VocabBuilderView({
  masteredVocabIds,
  onToggleMasteredVocab,
  speakJapanese,
}: KanjiN5VocabBuilderViewProps) {
  const [subMode, setSubMode] = useState<SubMode>('assembly');
  const [topicId, setTopicId] = useState<number | 'all'>('all');

  // Submode 1: Kanji Assembly (words with >= 2 chars)
  const [assemblyIdx, setAssemblyIdx] = useState(0);
  const [pickedTiles, setPickedTiles] = useState<{ char: string; idx: number }[]>([]);
  const [assemblyStatus, setAssemblyStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [assemblyScore, setAssemblyScore] = useState({ correct: 0, total: 0 });
  const [assemblySeed, setAssemblySeed] = useState(0);

  // Submode 2: Sentence Fill-in-the-blank
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [sentencePicked, setSentencePicked] = useState<string | null>(null);
  const [sentenceScore, setSentenceScore] = useState({ correct: 0, total: 0 });
  const [sentenceSeed, setSentenceSeed] = useState(0);

  // Submode 3: Blind Reading List
  const [hideFurigana, setHideFurigana] = useState(true);
  const [hideMeaning, setHideMeaning] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());

  // Unique vocab pool filtered by topic
  const topicVocabPool = useMemo(() => {
    const seen = new Set<string>();
    return ALL_KANJI_N5_VOCAB.filter((v) => {
      if (topicId !== 'all' && v.topicId !== topicId) return false;
      if (seen.has(v.word)) return false;
      seen.add(v.word);
      return true;
    });
  }, [topicId]);

  // Assembly pool: words with >= 2 Kanji characters (e.g. 日本, 毎日, 先生, 学校...)
  const assemblyPool = useMemo<FlattenedVocabItem[]>(() => {
    const multiKanji = topicVocabPool.filter(
      (v) => Array.from(v.word).filter(isKanjiChar).length >= 2
    );
    const base = multiKanji.length >= 4 ? multiKanji : topicVocabPool;
    return [...base].sort(() => Math.random() - 0.5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicVocabPool, assemblySeed]);

  const currentAssembly = assemblyPool[assemblyIdx % Math.max(1, assemblyPool.length)];

  const assemblyTiles = useMemo(() => {
    if (!currentAssembly) return [];
    const chars = Array.from(currentAssembly.word);
    const distractors = KANJI_N5_DATA.map((k) => k.kanji)
      .filter((c) => !chars.includes(c))
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.max(4, 8 - chars.length));
    return [...chars, ...distractors].sort(() => Math.random() - 0.5);
  }, [currentAssembly]);

  const handlePickTile = (char: string, tileIdx: number) => {
    if (assemblyStatus !== 'idle' || !currentAssembly) return;
    if (pickedTiles.some((t) => t.idx === tileIdx)) return;
    const next = [...pickedTiles, { char, idx: tileIdx }];
    setPickedTiles(next);

    const targetLen = Array.from(currentAssembly.word).length;
    if (next.length === targetLen) {
      const formed = next.map((t) => t.char).join('');
      const ok = formed === currentAssembly.word;
      setAssemblyStatus(ok ? 'correct' : 'wrong');
      setAssemblyScore((s) => ({
        correct: s.correct + (ok ? 1 : 0),
        total: s.total + 1,
      }));
      if (ok) speakJapanese(currentAssembly.reading);
    }
  };

  const handleRemovePicked = (pos: number) => {
    if (assemblyStatus !== 'idle') return;
    setPickedTiles((prev) => prev.filter((_, i) => i !== pos));
  };

  const nextAssembly = () => {
    setAssemblyIdx((i) => i + 1);
    setPickedTiles([]);
    setAssemblyStatus('idle');
  };

  // Sentence Fill Pool: only sentences that actually contain the target word
  const sentencePool = useMemo(() => {
    const valid = topicVocabPool.filter((v) => v.sentenceJp.includes(v.word));
    return [...valid].sort(() => Math.random() - 0.5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicVocabPool, sentenceSeed]);

  const currentSentence = sentencePool[sentenceIdx % Math.max(1, sentencePool.length)];

  const sentenceOptions = useMemo(() => {
    if (!currentSentence) return [];
    const distractors = ALL_KANJI_N5_VOCAB.filter(
      (v) => v.word !== currentSentence.word && v.reading !== currentSentence.reading
    )
      .filter((v, idx, arr) => arr.findIndex((x) => x.word === v.word) === idx)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [currentSentence, ...distractors].sort(() => Math.random() - 0.5);
  }, [currentSentence]);

  const handlePickSentence = (vocabId: string) => {
    if (sentencePicked || !currentSentence) return;
    setSentencePicked(vocabId);
    const ok = vocabId === currentSentence.id;
    setSentenceScore((s) => ({
      correct: s.correct + (ok ? 1 : 0),
      total: s.total + 1,
    }));
    if (ok) speakJapanese(currentSentence.sentenceJp);
  };

  const nextSentence = () => {
    setSentenceIdx((i) => i + 1);
    setSentencePicked(null);
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-5">
      {/* Header + Submode Switcher + Topic Filter */}
      <div className="bg-white dark:bg-[#1a1622] rounded-2xl border border-[#e7dfd1] dark:border-[#3a3142] p-4 shadow-sm space-y-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
              Ghép Từ & Điền Câu ({ALL_KANJI_N5_VOCAB.length} từ vựng từ 85 chữ N5)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Luyện ghép mặt chữ Hán thành từ ghép thực tế, điền ngữ cảnh câu và luyện đọc không Furigana.
            </p>
          </div>

          <div className="inline-flex bg-[#f5efe4] dark:bg-[#241e2d] p-1 rounded-xl border border-[#e7dfd1] dark:border-[#3a3142] flex-wrap">
            <button
              type="button"
              onClick={() => setSubMode('assembly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                subMode === 'assembly'
                  ? 'bg-[#1e3a5f] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Puzzle className="w-3.5 h-3.5" />
              <span>Ghép chữ thành từ</span>
            </button>
            <button
              type="button"
              onClick={() => setSubMode('sentence')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                subMode === 'sentence'
                  ? 'bg-[#c84b31] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Điền từ vào câu</span>
            </button>
            <button
              type="button"
              onClick={() => setSubMode('blind-list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                subMode === 'blind-list'
                  ? 'bg-[#d97706] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Luyện đọc che Furigana</span>
            </button>
          </div>
        </div>

        {/* Topic Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => {
              setTopicId('all');
              setAssemblyIdx(0);
              setPickedTiles([]);
              setAssemblyStatus('idle');
              setSentenceIdx(0);
              setSentencePicked(null);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              topicId === 'all'
                ? 'bg-[#1e3a5f] text-white'
                : 'bg-[#fbf8f3] dark:bg-[#241e2d] text-slate-600 dark:text-slate-300 border border-[#e7dfd1] dark:border-[#3a3142]'
            }`}
          >
            Tất cả 8 nhóm
          </button>
          {KANJI_N5_TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTopicId(t.id);
                setAssemblyIdx(0);
                setPickedTiles([]);
                setAssemblyStatus('idle');
                setSentenceIdx(0);
                setSentencePicked(null);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                topicId === t.id
                  ? 'bg-[#c84b31] text-white'
                  : 'bg-[#fbf8f3] dark:bg-[#241e2d] text-slate-600 dark:text-slate-300 border border-[#e7dfd1] dark:border-[#3a3142]'
              }`}
            >
              {t.short}
            </button>
          ))}
        </div>
      </div>

      {/* SUBMODE 1: KANJI ASSEMBLY */}
      {subMode === 'assembly' && currentAssembly && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-[#1a1622] rounded-3xl border border-[#e7dfd1] dark:border-[#3a3142] overflow-hidden shadow-md">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#1e3a5f] to-[#264976] text-white flex items-center justify-between text-xs font-bold">
            <span>Ghép chữ Hán thành từ đúng</span>
            <span className="tabular-nums text-amber-200">
              Đúng {assemblyScore.correct} / {assemblyScore.total}
            </span>
          </div>

          <div className="p-6 space-y-5">
            {/* Prompt */}
            <div className="rounded-2xl bg-[#fbf8f3] dark:bg-[#241e2d] border border-[#e7dfd1] dark:border-[#3a3142] p-5 text-center space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Chọn các chữ theo đúng thứ tự để ghép từ có cách đọc và nghĩa sau:
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#c84b31] dark:text-[#fb923c]">
                  {currentAssembly.reading}
                </span>
                <button
                  type="button"
                  onClick={() => speakJapanese(currentAssembly.reading)}
                  className="p-2 rounded-xl bg-white dark:bg-[#1a1622] border border-[#e7dfd1] text-[#1e3a5f] dark:text-[#93c5fd] hover:bg-[#1e3a5f] hover:text-white transition"
                  title="Nghe phát âm"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-lg font-bold text-[#1e3a5f] dark:text-[#f5eedb]">
                “{currentAssembly.meaning}”
              </div>
            </div>

            {/* Answer Slots */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {Array.from(currentAssembly.word).map((_, slotIdx) => {
                const filled = pickedTiles[slotIdx];
                return (
                  <button
                    key={slotIdx}
                    type="button"
                    disabled={!filled || assemblyStatus !== 'idle'}
                    onClick={() => handleRemovePicked(slotIdx)}
                    className={`w-20 h-20 rounded-2xl border-2 flex items-center justify-center font-kanji text-4xl transition ${
                      assemblyStatus === 'correct'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                        : assemblyStatus === 'wrong'
                        ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-800 dark:text-rose-200'
                        : filled
                        ? 'bg-white dark:bg-[#241e2d] border-[#1e3a5f] text-[#1e3a5f] dark:text-[#93c5fd] shadow-sm'
                        : 'kanji-n5-grid border-dashed border-[#c8b9a3] dark:border-[#4a3e54] text-slate-300'
                    }`}
                  >
                    {filled ? filled.char : '?'}
                  </button>
                );
              })}
            </div>

            {/* Candidate Tiles */}
            <div className="grid grid-cols-4 gap-2.5">
              {assemblyTiles.map((char, tileIdx) => {
                const used = pickedTiles.some((t) => t.idx === tileIdx);
                return (
                  <button
                    key={`${char}-${tileIdx}`}
                    type="button"
                    disabled={used || assemblyStatus !== 'idle'}
                    onClick={() => handlePickTile(char, tileIdx)}
                    className={`py-3.5 rounded-2xl border font-kanji text-3xl transition ${
                      used
                        ? 'bg-slate-100 dark:bg-[#16131c] border-transparent text-slate-300 dark:text-slate-600'
                        : 'bg-[#fbf8f3] dark:bg-[#241e2d] border-[#e7dfd1] dark:border-[#3a3142] text-[#1e3a5f] dark:text-[#f5eedb] hover:border-[#c84b31] hover:-translate-y-0.5 hover:shadow-sm'
                    }`}
                  >
                    {char}
                  </button>
                );
              })}
            </div>

            {/* Result / Controls */}
            {assemblyStatus !== 'idle' ? (
              <div className="rounded-2xl bg-[#fffbf2] dark:bg-[#261f18] border border-[#ecdcb8] dark:border-[#52422a] p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold">
                  {assemblyStatus === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700 dark:text-emerald-400">
                        Chính xác! {currentAssembly.word} ({currentAssembly.reading})
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-[#c84b31]" />
                      <span className="text-[#c84b31]">
                        Đáp án đúng là: {currentAssembly.word} ({currentAssembly.reading})
                      </span>
                    </>
                  )}
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300">
                  <strong>Chiết tự:</strong> {currentAssembly.breakdown}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Ví dụ: {currentAssembly.sentenceJp} — <em>{currentAssembly.sentenceVi}</em>
                </div>
                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setAssemblySeed((s) => s + 1)}
                    className="text-xs font-semibold text-slate-500 hover:text-[#1e3a5f] flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Trộn lại bộ từ
                  </button>
                  <button
                    type="button"
                    onClick={nextAssembly}
                    className="px-4 py-2 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <span>Từ tiếp theo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() => setPickedTiles([])}
                  disabled={pickedTiles.length === 0}
                  className="font-semibold hover:text-[#c84b31] disabled:opacity-40"
                >
                  Xóa lựa chọn
                </button>
                <button
                  type="button"
                  onClick={nextAssembly}
                  className="font-semibold hover:text-[#1e3a5f]"
                >
                  Bỏ qua từ này →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBMODE 2: SENTENCE FILL */}
      {subMode === 'sentence' && currentSentence && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-[#1a1622] rounded-3xl border border-[#e7dfd1] dark:border-[#3a3142] overflow-hidden shadow-md">
          <div className="px-5 py-3.5 bg-gradient-to-r from-[#c84b31] to-[#b23f27] text-white flex items-center justify-between text-xs font-bold">
            <span>Điền từ Hán tự vào câu ngữ cảnh N5</span>
            <span className="tabular-nums text-amber-100">
              Đúng {sentenceScore.correct} / {sentenceScore.total}
            </span>
          </div>

          <div className="p-6 space-y-5">
            <div className="rounded-2xl bg-[#fbf8f3] dark:bg-[#241e2d] border border-[#e7dfd1] dark:border-[#3a3142] p-5 text-center space-y-2.5">
              <div className="text-xl sm:text-2xl font-bold text-[#1e3a5f] dark:text-[#f5eedb] leading-relaxed">
                {sentencePicked
                  ? currentSentence.sentenceJp
                  : currentSentence.sentenceJp.replace(currentSentence.word, '（　　）')}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                {currentSentence.sentenceVi}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sentenceOptions.map((opt) => {
                const isCorrect = opt.id === currentSentence.id;
                const isPicked = opt.id === sentencePicked;
                let cls =
                  'bg-white dark:bg-[#241e2d] border-[#e7dfd1] dark:border-[#3a3142] hover:border-[#1e3a5f]';
                if (sentencePicked) {
                  if (isCorrect) {
                    cls = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500';
                  } else if (isPicked) {
                    cls = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500';
                  } else {
                    cls = 'opacity-55 border-[#e7dfd1]';
                  }
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={!!sentencePicked}
                    onClick={() => handlePickSentence(opt.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition flex items-center justify-between gap-2 ${cls}`}
                  >
                    <div>
                      <div className="font-kanji text-2xl font-bold text-[#1e3a5f] dark:text-[#93c5fd]">
                        {opt.word}
                      </div>
                      {sentencePicked && (
                        <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                          {opt.reading} · {opt.meaning}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {sentencePicked && (
              <div className="rounded-2xl bg-[#fffbf2] dark:bg-[#261f18] border border-[#ecdcb8] dark:border-[#52422a] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-sm font-bold text-[#1e3a5f] dark:text-[#f5eedb]">
                    {currentSentence.word}（{currentSentence.reading}）— {currentSentence.meaning}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {currentSentence.breakdown}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakJapanese(currentSentence.sentenceJp)}
                    className="p-2 rounded-xl bg-white dark:bg-[#1a1622] border border-[#e7dfd1] text-[#1e3a5f] hover:bg-[#1e3a5f] hover:text-white transition"
                    title="Nghe cả câu"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSentence}
                    className="px-4 py-2 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <span>Câu tiếp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBMODE 3: BLIND READING LIST (CHE FURIGANA) */}
      {subMode === 'blind-list' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#fbf8f3] dark:bg-[#241e2d] rounded-2xl border border-[#e7dfd1] dark:border-[#3a3142] px-4 py-3">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Nhấn vào từng thẻ để lật xem cách đọc Furigana — luyện phản xạ đọc mặt chữ Hán!
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setHideFurigana((h) => !h);
                  setRevealedIds(new Set());
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                  hideFurigana
                    ? 'bg-[#c84b31] text-white border-[#c84b31]'
                    : 'bg-white dark:bg-[#1a1622] text-slate-700 dark:text-slate-200 border-[#e7dfd1]'
                }`}
              >
                {hideFurigana ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>Che Furigana</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setHideMeaning((h) => !h);
                  setRevealedIds(new Set());
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
                  hideMeaning
                    ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                    : 'bg-white dark:bg-[#1a1622] text-slate-700 dark:text-slate-200 border-[#e7dfd1]'
                }`}
              >
                {hideMeaning ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>Che nghĩa</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {topicVocabPool.map((v) => {
              const isRevealed = revealedIds.has(v.id);
              const mastered = masteredVocabIds.has(v.id);
              return (
                <div
                  key={v.id}
                  onClick={() => toggleReveal(v.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleReveal(v.id);
                    }
                  }}
                  className={`cursor-pointer rounded-2xl border p-4 transition hover:shadow-md flex flex-col justify-between gap-2.5 ${
                    mastered
                      ? 'bg-[#f8fcf9] dark:bg-[#18231e] border-emerald-300 dark:border-emerald-800'
                      : 'bg-white dark:bg-[#1a1622] border-[#e7dfd1] dark:border-[#3a3142] hover:border-[#c84b31]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-kanji text-2xl font-bold text-[#1e3a5f] dark:text-[#93c5fd]">
                        {v.word}
                      </div>
                      <div className="text-xs font-bold mt-1 text-[#c84b31] dark:text-[#fb923c] min-h-[18px]">
                        {!hideFurigana || isRevealed ? v.reading : '••• (chạm để xem cách đọc)'}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakJapanese(v.reading);
                        }}
                        className="p-1.5 rounded-lg bg-[#f5efe4] dark:bg-[#241e2d] text-[#1e3a5f] dark:text-[#93c5fd] hover:bg-[#1e3a5f] hover:text-white transition"
                        title="Nghe phát âm"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleMasteredVocab(v.id);
                        }}
                        className="p-1.5 rounded-lg hover:bg-black/5 transition"
                        title={mastered ? 'Bỏ đánh dấu thuộc' : 'Đánh dấu đã thuộc'}
                      >
                        {mastered ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-300 font-medium pt-2 border-t border-[#efe8dc] dark:border-[#342c40]">
                    {!hideMeaning || isRevealed ? (
                      <>
                        <span>{v.meaning}</span>
                        <span className="text-slate-400 ml-1.5">· {v.breakdown}</span>
                      </>
                    ) : (
                      <span className="italic text-slate-400">Chạm để hiện nghĩa</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
