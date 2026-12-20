import React, { useState, useMemo } from 'react';
import {
  KANJI_N5_DATA,
  KANJI_N5_TOPICS,
  KanjiItem,
} from '../../data/kanjiN5Data';
import { KanjiMnemonicIllustration } from '../../data/kanjiN5Svg';
import {
  Search,
  Volume2,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  Presentation,
  BookOpen,
  Lightbulb,
  X,
} from 'lucide-react';

interface KanjiN5TopicListViewProps {
  learnedIds: Set<number>;
  onToggleLearned: (id: number) => void;
  onOpenInSlide: (kanjiId: number) => void;
  speakJapanese: (text: string, rate?: number) => void;
}

export default function KanjiN5TopicListView({
  learnedIds,
  onToggleLearned,
  onOpenInSlide,
  speakJapanese,
}: KanjiN5TopicListViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unlearned' | 'learned'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hideReadings, setHideReadings] = useState(false);
  const [inspectedKanji, setInspectedKanji] = useState<KanjiItem | null>(null);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KANJI_N5_TOPICS.filter((t) => selectedTopicId === 'all' || t.id === selectedTopicId)
      .map((topic) => {
        const items = KANJI_N5_DATA.filter((k) => {
          if (k.topicId !== topic.id) return false;
          const isLearned = learnedIds.has(k.id);
          if (statusFilter === 'learned' && !isLearned) return false;
          if (statusFilter === 'unlearned' && isLearned) return false;
          if (!q) return true;
          return (
            k.kanji.includes(q) ||
            k.hanviet.toLowerCase().includes(q) ||
            k.meaning.toLowerCase().includes(q) ||
            k.kun.toLowerCase().includes(q) ||
            k.on.toLowerCase().includes(q) ||
            k.vocabItems.some((v) => v.word.includes(q) || v.reading.includes(q) || v.meaning.toLowerCase().includes(q))
          );
        });
        return { topic, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedTopicId, statusFilter, searchQuery, learnedIds]);

  const totalShown = filteredTopics.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="space-y-5">
      {/* Toolbar: Search, Status Filter, Reading Mask */}
      <div className="bg-white dark:bg-[#1a1622] rounded-2xl border border-[#e7dfd1] dark:border-[#3a3142] p-4 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
              Tổng hợp 85 Chữ Hán N5 theo 8 Chủ đề
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Hiển thị <span className="font-bold text-[#1e3a5f] dark:text-[#93c5fd] tabular-nums">{totalShown}</span> / 85 chữ · Đã đánh dấu thuộc{' '}
              <span className="font-bold text-[#c84b31] dark:text-[#fb923c] tabular-nums">{learnedIds.size}</span> / 85
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm chữ, Hán Việt, nghĩa, từ ghép..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#e7dfd1] dark:border-[#3a3142] bg-[#fbf8f3] dark:bg-[#16131c] text-xs font-medium focus:outline-none focus:border-[#1e3a5f]"
              />
            </div>

            <div className="inline-flex bg-[#f5efe4] dark:bg-[#241e2d] p-1 rounded-xl border border-[#e7dfd1] dark:border-[#3a3142]">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'unlearned', label: 'Chưa học' },
                  { id: 'learned', label: 'Đã học' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                    statusFilter === tab.id
                      ? 'bg-white dark:bg-[#1e3a5f] text-[#1e3a5f] dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setHideReadings((h) => !h)}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap ${
                hideReadings
                  ? 'bg-[#c84b31] text-white border-[#c84b31]'
                  : 'bg-[#fbf8f3] dark:bg-[#241e2d] text-[#1e3a5f] dark:text-[#f5eedb] border-[#e7dfd1] dark:border-[#3a3142] hover:bg-[#f3ece0]'
              }`}
            >
              {hideReadings ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{hideReadings ? 'Đang che âm đọc' : 'Che âm đọc'}</span>
            </button>
          </div>
        </div>

        {/* 8 Topic Filter Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedTopicId('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 ${
              selectedTopicId === 'all'
                ? 'bg-[#1e3a5f] text-white shadow-sm'
                : 'bg-[#fbf8f3] dark:bg-[#241e2d] text-slate-700 dark:text-slate-300 border border-[#e7dfd1] dark:border-[#3a3142] hover:bg-[#f3ece0]'
            }`}
          >
            Tất cả 8 chủ đề (85)
          </button>
          {KANJI_N5_TOPICS.map((t) => {
            const groupItems = KANJI_N5_DATA.filter((k) => k.topicId === t.id);
            const doneCount = groupItems.filter((k) => learnedIds.has(k.id)).length;
            const active = selectedTopicId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTopicId(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#c84b31] text-white shadow-sm'
                    : 'bg-[#fbf8f3] dark:bg-[#241e2d] text-slate-700 dark:text-slate-300 border border-[#e7dfd1] dark:border-[#3a3142] hover:bg-[#f3ece0]'
                }`}
              >
                <span className="font-kanji text-sm">{t.badgeKanji}</span>
                <span>{t.short}</span>
                <span className={`tabular-nums text-[11px] ${active ? 'text-amber-100' : 'text-slate-400'}`}>
                  {doneCount}/{groupItems.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Thematic Sections */}
      {filteredTopics.length === 0 ? (
        <div className="bg-white dark:bg-[#1a1622] rounded-2xl border border-[#e7dfd1] dark:border-[#3a3142] p-12 text-center">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Không có chữ Hán nào khớp bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTopicId('all');
              setStatusFilter('all');
              setSearchQuery('');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-[#1e3a5f] text-white text-xs font-bold hover:bg-[#162d4b]"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        filteredTopics.map(({ topic, items }) => {
          const allInTopic = KANJI_N5_DATA.filter((k) => k.topicId === topic.id);
          const learnedInTopic = allInTopic.filter((k) => learnedIds.has(k.id)).length;
          const pct = Math.round((learnedInTopic / allInTopic.length) * 100);

          return (
            <section
              key={topic.id}
              className="bg-white dark:bg-[#1a1622] rounded-3xl border border-[#e7dfd1] dark:border-[#3a3142] overflow-hidden shadow-sm"
            >
              {/* Topic Header */}
              <div className="px-5 py-4 bg-gradient-to-r from-[#fbf8f3] to-[#f5efe4] dark:from-[#241e2d] dark:to-[#1d1826] border-b border-[#e7dfd1] dark:border-[#3a3142] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#1e3a5f] text-white flex items-center justify-center font-kanji text-2xl shrink-0">
                    {topic.badgeKanji}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
                      {topic.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{topic.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold tabular-nums">
                  <span className="text-slate-600 dark:text-slate-300">
                    Tiến độ: <strong className="text-[#c84b31]">{learnedInTopic}/{allInTopic.length}</strong> ({pct}%)
                  </span>
                  <div className="w-24 h-2 rounded-full bg-[#e7dfd1] dark:bg-[#3a3142] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#1e3a5f] to-[#c84b31]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Kanji Grid */}
              <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {items.map((k) => {
                  const learned = learnedIds.has(k.id);
                  return (
                    <div
                      key={k.id}
                      onClick={() => setInspectedKanji(k)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setInspectedKanji(k);
                        }
                      }}
                      className={`group cursor-pointer rounded-2xl border p-3.5 transition hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between gap-3 ${
                        learned
                          ? 'bg-[#f8fcf9] dark:bg-[#18231e] border-emerald-300/80 dark:border-emerald-800/70'
                          : 'bg-[#fffdf9] dark:bg-[#221d2b] border-[#e7dfd1] dark:border-[#3a3142] hover:border-[#c84b31]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Mini Kanji Box */}
                        <div className="w-16 h-16 rounded-xl border border-[#d8ccb8] dark:border-[#3c354c] kanji-n5-grid flex items-center justify-center shrink-0">
                          <span className="font-kanji text-4xl text-[#1e3a5f] dark:text-[#93c5fd] leading-none">
                            {k.kanji}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-extrabold tracking-wider text-[#c84b31] dark:text-[#fb923c]">
                              {k.hanviet}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleLearned(k.id);
                              }}
                              className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition"
                              title={learned ? 'Bỏ đánh dấu đã học' : 'Đánh dấu đã học'}
                            >
                              {learned ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600" />
                              )}
                            </button>
                          </div>
                          <div className="text-sm font-bold text-[#1e3a5f] dark:text-[#f5eedb] truncate">
                            {k.meaning}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                            #{String(k.id).padStart(2, '0')} · {k.strokes} nét · Bộ {k.radical}
                          </div>
                        </div>
                      </div>

                      {/* Readings & Top Vocab */}
                      <div className="pt-2.5 border-t border-[#efe8dc] dark:border-[#342c40] space-y-1.5 text-xs">
                        {!hideReadings ? (
                          <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px]">
                            <span className="text-[#c84b31] dark:text-[#fb923c] font-semibold">
                              Kun: <span className="text-slate-700 dark:text-slate-200">{k.kun}</span>
                            </span>
                            <span className="text-[#1e3a5f] dark:text-[#93c5fd] font-semibold">
                              Ôn: <span className="text-slate-700 dark:text-slate-200">{k.on}</span>
                            </span>
                          </div>
                        ) : (
                          <div className="text-[11px] italic text-slate-400">
                            Đang che âm đọc — nhấn thẻ để kiểm tra
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <span className="text-xs text-slate-700 dark:text-slate-300 truncate">
                            <strong className="text-[#1e3a5f] dark:text-[#93c5fd]">{k.vocabItems[0]?.word}</strong>
                            {!hideReadings && (
                              <span className="text-slate-500 ml-1">({k.vocabItems[0]?.reading})</span>
                            )}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                const primary = k.kun !== '—' ? k.kun.split('、')[0] : k.on.split('、')[0];
                                speakJapanese(primary);
                              }}
                              className="p-1.5 rounded-lg bg-[#f5efe4] dark:bg-[#2e273a] hover:bg-[#1e3a5f] hover:text-white text-[#1e3a5f] dark:text-[#93c5fd] transition"
                              title="Nghe phát âm"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenInSlide(k.id);
                              }}
                              className="px-2 py-1 rounded-lg bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-[11px] font-semibold transition whitespace-nowrap"
                              title="Mở Slide chữ này"
                            >
                              Slide
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })
      )}

      {/* Detail Inspector Modal when clicking a Kanji Card */}
      {inspectedKanji && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInspectedKanji(null);
          }}
        >
          <div className="bg-white dark:bg-[#1a1622] rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-[#e7dfd1] dark:border-[#3a3142]">
            <div className="px-5 py-4 bg-gradient-to-r from-[#1e3a5f] to-[#264976] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-kanji text-3xl leading-none">{inspectedKanji.kanji}</span>
                <div>
                  <div className="text-sm font-extrabold tracking-wide text-amber-200">
                    CHỮ #{String(inspectedKanji.id).padStart(2, '0')} · {inspectedKanji.hanviet}
                  </div>
                  <div className="text-xs text-blue-100">{inspectedKanji.meaning}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInspectedKanji(null)}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-4 aspect-square max-w-[170px] mx-auto w-full rounded-2xl border-2 border-[#d8ccb8] dark:border-[#3c354c] kanji-n5-grid flex items-center justify-center">
                  <span className="font-kanji text-[100px] text-[#1e3a5f] dark:text-[#93c5fd] leading-none">
                    {inspectedKanji.kanji}
                  </span>
                </div>

                <div className="sm:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <span className="kanji-n5-hanko px-2.5 py-0.5 rounded font-extrabold text-sm">
                      {inspectedKanji.hanviet}
                    </span>
                    <span>{inspectedKanji.strokes} nét</span>
                    <span>·</span>
                    <span>Bộ {inspectedKanji.radical}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl bg-[#fff7f5] dark:bg-[#261b20] border border-[#f5d5cc] dark:border-[#5e312a] p-2.5">
                      <div className="text-[11px] font-bold text-[#c84b31]">Âm Kun</div>
                      <div className="text-sm font-bold text-slate-900 dark:text-[#f5eedb] mt-0.5">
                        {inspectedKanji.kun}
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#f3f7fc] dark:bg-[#192231] border border-[#cfe0f5] dark:border-[#2e4466] p-2.5">
                      <div className="text-[11px] font-bold text-[#1e3a5f] dark:text-[#93c5fd]">Âm Ôn</div>
                      <div className="text-sm font-bold text-slate-900 dark:text-[#f5eedb] mt-0.5">
                        {inspectedKanji.on}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 bg-[#fbf8f3] dark:bg-[#241e2d] rounded-xl px-3 py-2 border border-[#efe8dc] dark:border-[#3a3142]">
                    Hướng dẫn viết: {inspectedKanji.strokeTip}
                  </p>
                </div>
              </div>

              {/* Mnemonic */}
              <div className="rounded-2xl bg-gradient-to-r from-[#fffbf2] to-[#fbf4e4] dark:from-[#261f18] dark:to-[#1e1815] border border-[#ecdcb8] dark:border-[#52422a] p-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-32 h-24 rounded-xl bg-white dark:bg-[#1f1b2b] border border-[#ecdcb8] dark:border-[#52422a] p-2 shrink-0">
                  <KanjiMnemonicIllustration art={inspectedKanji.art} kanji={inspectedKanji.kanji} />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-[#d97706]" /> Hình ảnh gợi nhớ
                  </div>
                  <p className="text-sm text-slate-700 dark:text-[#f5eedb] leading-relaxed">
                    {inspectedKanji.mnemonic}
                  </p>
                </div>
              </div>

              {/* 3 Vocab Examples */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#1e3a5f]" /> Từ vựng đi kèm
                </div>
                {inspectedKanji.vocabItems.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#fbf8f3] dark:bg-[#241e2d] border border-[#e7dfd1] dark:border-[#3a3142]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-base font-bold text-[#1e3a5f] dark:text-[#93c5fd]">{v.word}</span>
                        <span className="text-xs font-medium text-[#c84b31]">（{v.reading}）</span>
                        <span className="text-xs text-slate-600 dark:text-slate-300">— {v.meaning}</span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {v.sentenceJp} ({v.sentenceVi})
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJapanese(v.reading)}
                      className="p-2 rounded-lg bg-white dark:bg-[#1a1622] hover:bg-[#1e3a5f] hover:text-white text-[#1e3a5f] dark:text-[#93c5fd] border border-[#e7dfd1] dark:border-[#3a3142] shrink-0 transition"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#efe8dc] dark:border-[#3a3142]">
                <button
                  type="button"
                  onClick={() => onToggleLearned(inspectedKanji.id)}
                  className={`px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
                    learnedIds.has(inspectedKanji.id)
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                      : 'bg-white dark:bg-[#241e2d] border-[#e7dfd1] text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{learnedIds.has(inspectedKanji.id) ? 'Đã đánh dấu thuộc' : 'Đánh dấu đã thuộc'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const targetId = inspectedKanji.id;
                    setInspectedKanji(null);
                    onOpenInSlide(targetId);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#c84b31] hover:bg-[#b23f27] text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm"
                >
                  <Presentation className="w-4 h-4" />
                  <span>Mở Slide học nét viết</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
