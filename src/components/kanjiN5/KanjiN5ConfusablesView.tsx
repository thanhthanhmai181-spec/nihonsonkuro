import React, { useState, useMemo } from 'react';
import {
  CONFUSABLE_KANJI_CLUSTERS,
  KANJI_N5_DATA,
  ConfusableCluster,
} from '../../data/kanjiN5Data';
import {
  Search,
  Volume2,
  Presentation,
  Sparkles,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Lightbulb,
} from 'lucide-react';

interface KanjiN5ConfusablesViewProps {
  onOpenInSlide: (kanjiId: number) => void;
  speakJapanese: (text: string, rate?: number) => void;
}

interface DrillQuestion {
  cluster: ConfusableCluster;
  target: ConfusableCluster['members'][number];
  options: ConfusableCluster['members'];
}

export default function KanjiN5ConfusablesView({
  onOpenInSlide,
  speakJapanese,
}: KanjiN5ConfusablesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState<'compare' | 'drill'>('compare');

  // Drill state
  const [drillIdx, setDrillIdx] = useState(0);
  const [pickedKanji, setPickedKanji] = useState<string | null>(null);
  const [drillScore, setDrillScore] = useState({ correct: 0, total: 0 });
  const [drillSeed, setDrillSeed] = useState(0);

  const kanjiIdByChar = useMemo(() => {
    const map: Record<string, number> = {};
    KANJI_N5_DATA.forEach((k) => {
      map[k.kanji] = k.id;
    });
    return map;
  }, []);

  const filteredClusters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CONFUSABLE_KANJI_CLUSTERS;
    return CONFUSABLE_KANJI_CLUSTERS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.summaryTip.toLowerCase().includes(q) ||
        c.members.some(
          (m) =>
            m.kanji.includes(q) ||
            m.hanviet.toLowerCase().includes(q) ||
            m.meaning.toLowerCase().includes(q)
        )
    );
  }, [searchQuery]);

  const drillQuestions = useMemo<DrillQuestion[]>(() => {
    const all: DrillQuestion[] = [];
    CONFUSABLE_KANJI_CLUSTERS.forEach((cluster) => {
      cluster.members.forEach((member) => {
        all.push({
          cluster,
          target: member,
          options: [...cluster.members].sort(() => Math.random() - 0.5),
        });
      });
    });
    return all.sort(() => Math.random() - 0.5).slice(0, 12);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drillSeed]);

  const currentDrill = drillQuestions[drillIdx];

  const handleDrillPick = (kanjiChar: string) => {
    if (pickedKanji || !currentDrill) return;
    setPickedKanji(kanjiChar);
    const ok = kanjiChar === currentDrill.target.kanji;
    setDrillScore((prev) => ({
      correct: prev.correct + (ok ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const nextDrill = () => {
    if (drillIdx + 1 < drillQuestions.length) {
      setDrillIdx((i) => i + 1);
      setPickedKanji(null);
    } else {
      setDrillSeed((s) => s + 1);
      setDrillIdx(0);
      setPickedKanji(null);
      setDrillScore({ correct: 0, total: 0 });
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Mode Switch */}
      <div className="bg-white dark:bg-[#1a1622] rounded-2xl border border-[#e7dfd1] dark:border-[#3a3142] p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
            Soi 15 Nhóm Chữ Hán Dễ Nhầm (trong bộ 85 chữ N5)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Đặt cạnh nhau các chữ Hán giống nét để nhớ rõ điểm khác biệt chỉ trong 5 giây.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex bg-[#f5efe4] dark:bg-[#241e2d] p-1 rounded-xl border border-[#e7dfd1] dark:border-[#3a3142]">
            <button
              type="button"
              onClick={() => setMode('compare')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                mode === 'compare'
                  ? 'bg-[#1e3a5f] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              Bảng so sánh ({CONFUSABLE_KANJI_CLUSTERS.length})
            </button>
            <button
              type="button"
              onClick={() => setMode('drill')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                mode === 'drill'
                  ? 'bg-[#c84b31] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Luyện soi nhanh</span>
            </button>
          </div>

          {mode === 'compare' && (
            <div className="relative sm:w-56">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm chữ dễ nhầm..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#e7dfd1] dark:border-[#3a3142] bg-[#fbf8f3] dark:bg-[#16131c] text-xs font-medium focus:outline-none focus:border-[#1e3a5f]"
              />
            </div>
          )}
        </div>
      </div>

      {mode === 'compare' ? (
        <div className="space-y-4">
          {filteredClusters.map((cluster) => (
            <section
              key={cluster.id}
              className="bg-white dark:bg-[#1a1622] rounded-3xl border border-[#e7dfd1] dark:border-[#3a3142] overflow-hidden shadow-sm"
            >
              <div className="px-5 py-3.5 bg-gradient-to-r from-[#1e3a5f] to-[#264976] text-white flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm sm:text-base font-extrabold">{cluster.title}</h3>
                <span className="text-xs text-amber-200 font-semibold tabular-nums">
                  {cluster.members.length} chữ dễ nhầm
                </span>
              </div>

              <div className="p-4 sm:p-5 space-y-4">
                {/* Summary Tip */}
                <div className="rounded-xl bg-[#fffbf2] dark:bg-[#261f18] border border-[#ecdcb8] dark:border-[#52422a] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
                  <Lightbulb className="w-4 h-4 text-[#d97706] shrink-0 mt-0.5" />
                  <p className="font-medium leading-relaxed">{cluster.summaryTip}</p>
                </div>

                {/* Members Side-by-Side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {cluster.members.map((m) => {
                    const kanjiId = kanjiIdByChar[m.kanji];
                    const readingMatch = m.sampleWord.match(/\(([^)]+)\)/);
                    const audioWord = readingMatch ? readingMatch[1] : m.kanji;

                    return (
                      <div
                        key={m.kanji}
                        className="rounded-2xl bg-[#fbf8f3] dark:bg-[#241e2d] border border-[#e7dfd1] dark:border-[#3a3142] p-3.5 flex flex-col justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-16 rounded-xl border-2 border-[#d8ccb8] dark:border-[#3c354c] kanji-n5-grid flex items-center justify-center shrink-0">
                            <span className="font-kanji text-4xl text-[#1e3a5f] dark:text-[#93c5fd] leading-none">
                              {m.kanji}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <span className="kanji-n5-hanko px-2 py-0.5 rounded text-xs font-extrabold tracking-wider">
                              {m.hanviet}
                            </span>
                            <div className="text-sm font-bold text-[#1e3a5f] dark:text-[#f5eedb] mt-1">
                              {m.meaning}
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          <strong className="text-[#c84b31] dark:text-[#fb923c]">Điểm soi:</strong>{' '}
                          {m.keyFeature}
                        </p>

                        <div className="pt-2.5 border-t border-[#e7dfd1] dark:border-[#3a3142] flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 truncate">
                            {m.sampleWord}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakJapanese(audioWord)}
                              className="p-1.5 rounded-lg bg-white dark:bg-[#1a1622] border border-[#e7dfd1] dark:border-[#3a3142] text-[#1e3a5f] dark:text-[#93c5fd] hover:bg-[#1e3a5f] hover:text-white transition"
                              title="Nghe từ mẫu"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            {kanjiId && (
                              <button
                                type="button"
                                onClick={() => onOpenInSlide(kanjiId)}
                                className="p-1.5 rounded-lg bg-[#1e3a5f] text-white hover:bg-[#162d4b] transition"
                                title="Mở Slide chữ này"
                              >
                                <Presentation className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Interactive Confusables Speed Drill */
        currentDrill && (
          <div className="max-w-2xl mx-auto bg-white dark:bg-[#1a1622] rounded-3xl border border-[#e7dfd1] dark:border-[#3a3142] overflow-hidden shadow-md">
            <div className="px-5 py-3.5 bg-[#1e3a5f] text-white flex items-center justify-between text-xs font-bold">
              <span>{currentDrill.cluster.title}</span>
              <span className="tabular-nums text-amber-200">
                Câu {drillIdx + 1}/{drillQuestions.length} · Đúng {drillScore.correct}/{drillScore.total}
              </span>
            </div>

            <div className="p-6 space-y-5">
              <div className="text-center space-y-2 py-4 rounded-2xl bg-[#fbf8f3] dark:bg-[#241e2d] border border-[#e7dfd1] dark:border-[#3a3142]">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Hãy chọn đúng chữ Hán mang nghĩa & Hán Việt sau:
                </div>
                <div className="inline-block kanji-n5-hanko px-3 py-0.5 rounded-md text-base font-extrabold tracking-wider">
                  {currentDrill.target.hanviet}
                </div>
                <div className="text-2xl font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
                  {currentDrill.target.meaning}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Gợi ý từ mẫu: {currentDrill.target.sampleWord.replace(currentDrill.target.kanji, '□')}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {currentDrill.options.map((opt) => {
                  const isCorrect = opt.kanji === currentDrill.target.kanji;
                  const isPicked = opt.kanji === pickedKanji;
                  let cls =
                    'bg-white dark:bg-[#241e2d] border-[#e7dfd1] dark:border-[#3a3142] hover:border-[#c84b31] hover:-translate-y-0.5';
                  if (pickedKanji) {
                    if (isCorrect) {
                      cls = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 ring-2 ring-emerald-500/30';
                    } else if (isPicked) {
                      cls = 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 ring-2 ring-rose-500/30';
                    } else {
                      cls = 'bg-slate-50 dark:bg-[#1c1826] border-[#e7dfd1] opacity-60';
                    }
                  }
                  return (
                    <button
                      key={opt.kanji}
                      type="button"
                      disabled={!!pickedKanji}
                      onClick={() => handleDrillPick(opt.kanji)}
                      className={`rounded-2xl border-2 p-4 flex flex-col items-center gap-1.5 transition ${cls}`}
                    >
                      <span className="font-kanji text-5xl text-[#1e3a5f] dark:text-[#93c5fd] leading-none">
                        {opt.kanji}
                      </span>
                      {pickedKanji && (
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300 mt-1">
                          {opt.hanviet} · {opt.meaning}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {pickedKanji && (
                <div className="rounded-2xl bg-[#fffbf2] dark:bg-[#261f18] border border-[#ecdcb8] dark:border-[#52422a] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {pickedKanji === currentDrill.target.kanji ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span className="text-emerald-700 dark:text-emerald-400">Chính xác! Bạn không bị đánh lừa!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-[#c84b31]" />
                        <span className="text-[#c84b31]">
                          Chưa đúng! Đáp án là {currentDrill.target.kanji} ({currentDrill.target.hanviet})
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Điểm nhận diện:</strong> {currentDrill.target.keyFeature}. ({currentDrill.cluster.summaryTip})
                  </p>
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={nextDrill}
                      className="px-4 py-2 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-xs font-bold flex items-center gap-1.5 transition"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{drillIdx + 1 < drillQuestions.length ? 'Câu tiếp theo' : 'Làm bộ mới'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      )}
    </div>
  );
}
