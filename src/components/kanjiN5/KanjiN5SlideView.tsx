import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  KANJI_N5_DATA,
  KANJI_N5_TOPICS,
  KanjiItem,
} from '../../data/kanjiN5Data';
import { KanjiMnemonicIllustration } from '../../data/kanjiN5Svg';
import KanjiStrokePlayer, { KanjiStrokePlayerHandle } from './KanjiStrokePlayer';
import {
  LayoutGrid,
  Sparkles,
  Wand2,
  Gauge,
  Volume2,
  CheckCircle2,
  Maximize2,
  SlidersHorizontal,
  BookOpen,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  Search,
  X,
  Award,
} from 'lucide-react';

interface KanjiN5SlideViewProps {
  currentIdx: number;
  onChangeIdx: (newIdx: number) => void;
  learnedIds: Set<number>;
  onToggleLearned: (id: number) => void;
  speakJapanese: (text: string, rate?: number, onEnd?: () => void) => void;
  voiceLabel: string;
}

type TransitionMode = 'slide' | 'fade' | 'zoom';

export default function KanjiN5SlideView({
  currentIdx,
  onChangeIdx,
  learnedIds,
  onToggleLearned,
  speakJapanese,
  voiceLabel,
}: KanjiN5SlideViewProps) {
  const [transitionMode, setTransitionMode] = useState<TransitionMode>('slide');
  const [speechRate, setSpeechRate] = useState<number>(0.85);
  const [autoAudio, setAutoAudio] = useState<boolean>(false);
  const [activeLeftTab, setActiveLeftTab] = useState<'stroke' | 'practice'>('stroke');
  const [showGhost, setShowGhost] = useState<boolean>(true);
  const [mobileToolsOpen, setMobileToolsOpen] = useState<boolean>(false);
  const [slideAnimClass, setSlideAnimClass] = useState<string>('');
  const [speakingTarget, setSpeakingTarget] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Grid Modal
  const [gridOpen, setGridOpen] = useState(false);
  const [gridGroupFilter, setGridGroupFilter] = useState<number>(0);
  const [gridSearch, setGridSearch] = useState('');

  // Quick Classroom Quiz Modal
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizItems, setQuizItems] = useState<KanjiItem[]>([]);
  const [quizPos, setQuizPos] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizLocked, setQuizLocked] = useState(false);
  const [quizSelectedId, setQuizSelectedId] = useState<number | null>(null);
  const [quizOptions, setQuizOptions] = useState<KanjiItem[]>([]);

  const stageWrapRef = useRef<HTMLDivElement>(null);
  const strokePlayerRef = useRef<KanjiStrokePlayerHandle>(null);
  const practiceCanvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const speakSeqCancelRef = useRef(false);

  const item = KANJI_N5_DATA[currentIdx] || KANJI_N5_DATA[0];
  const group = KANJI_N5_TOPICS.find((g) => g.id === item.topicId) || KANJI_N5_TOPICS[0];
  const isLearned = learnedIds.has(item.id);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const playSoftChime = useCallback((freq = 587.33) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      if (audioCtxRef.current.state === 'suspended') audioCtxRef.current.resume();
      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);
      gain.gain.setValueAtTime(0.035, audioCtxRef.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);
      osc.start();
      osc.stop(audioCtxRef.current.currentTime + 0.17);
    } catch {
      // Ignore Web Audio errors
    }
  }, []);

  // Practice canvas setup
  const resizePracticeCanvas = useCallback(() => {
    const canvas = practiceCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 10;
  }, []);

  const clearPracticeCanvas = useCallback(() => {
    const canvas = practiceCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    if (activeLeftTab === 'practice') {
      const t = window.setTimeout(resizePracticeCanvas, 20);
      return () => window.clearTimeout(t);
    }
  }, [activeLeftTab, currentIdx, resizePracticeCanvas]);

  useEffect(() => {
    const onResize = () => {
      if (activeLeftTab === 'practice') resizePracticeCanvas();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeLeftTab, resizePracticeCanvas]);

  // Smooth slide transition handler
  const goToSlide = useCallback(
    (newIdx: number, dir = 1) => {
      if (newIdx < 0 || newIdx >= KANJI_N5_DATA.length || newIdx === currentIdx) return;
      speakSeqCancelRef.current = true;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setSpeakingTarget(null);
      playSoftChime(dir > 0 ? 659.25 : 523.25);

      const outClass =
        transitionMode === 'fade'
          ? 'anim-fade-out'
          : transitionMode === 'zoom'
          ? 'anim-zoom-out'
          : dir > 0
          ? 'anim-slide-out-left'
          : 'anim-slide-out-right';

      const inClass =
        transitionMode === 'fade'
          ? 'anim-fade-out'
          : transitionMode === 'zoom'
          ? 'anim-zoom-in'
          : dir > 0
          ? 'anim-slide-in-right'
          : 'anim-slide-in-left';

      setSlideAnimClass(outClass);
      window.setTimeout(() => {
        onChangeIdx(newIdx);
        clearPracticeCanvas();
        setSlideAnimClass(inClass);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            setSlideAnimClass('');
          });
        });
      }, 170);
    },
    [currentIdx, transitionMode, onChangeIdx, playSoftChime, clearPracticeCanvas]
  );

  // Auto-audio on slide change
  useEffect(() => {
    if (!autoAudio) return;
    const t = window.setTimeout(() => {
      const primary =
        item.kun && item.kun !== '—' ? item.kun.split('、')[0] : item.on.split('、')[0];
      speakJapanese(primary, speechRate);
    }, 300);
    return () => window.clearTimeout(t);
  }, [currentIdx, autoAudio, item, speechRate, speakJapanese]);

  const handleSpeakTarget = useCallback(
    (text: string, targetKey: string) => {
      speakSeqCancelRef.current = true;
      setSpeakingTarget(targetKey);
      speakJapanese(text, speechRate, () => {
        setSpeakingTarget((curr) => (curr === targetKey ? null : curr));
      });
    },
    [speakJapanese, speechRate]
  );

  const speakWholeSlide = useCallback(() => {
    speakSeqCancelRef.current = false;
    const queue: { text: string; key: string }[] = [];
    if (item.kun && item.kun !== '—') queue.push({ text: item.kun, key: 'kun' });
    if (item.on && item.on !== '—') queue.push({ text: item.on, key: 'on' });
    item.vocabItems.forEach((ex, i) => {
      queue.push({ text: ex.reading.split('/')[0].trim(), key: `ex-${i}` });
    });

    let i = 0;
    const next = () => {
      if (speakSeqCancelRef.current || i >= queue.length) {
        setSpeakingTarget(null);
        return;
      }
      const step = queue[i++];
      setSpeakingTarget(step.key);
      speakJapanese(step.text, speechRate, () => {
        if (!speakSeqCancelRef.current) {
          window.setTimeout(next, 240);
        }
      });
    };
    next();
  }, [item, speechRate, speakJapanese]);

  // Quick Classroom Quiz
  const buildQuizOptions = useCallback((target: KanjiItem) => {
    const distractors = KANJI_N5_DATA.filter((k) => k.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [target, ...distractors].sort(() => Math.random() - 0.5);
  }, []);

  const startQuiz = useCallback(() => {
    let pool = KANJI_N5_DATA.filter((k) => k.topicId === item.topicId);
    if (pool.length < 5) pool = KANJI_N5_DATA;
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(5, pool.length));
    setQuizItems(shuffled);
    setQuizPos(0);
    setQuizScore(0);
    setQuizLocked(false);
    setQuizSelectedId(null);
    if (shuffled[0]) setQuizOptions(buildQuizOptions(shuffled[0]));
    setQuizOpen(true);
  }, [item.topicId, buildQuizOptions]);

  const handleQuizPick = (chosenId: number) => {
    if (quizLocked) return;
    const target = quizItems[quizPos];
    if (!target) return;
    setQuizLocked(true);
    setQuizSelectedId(chosenId);
    const isRight = chosenId === target.id;
    if (isRight) {
      setQuizScore((s) => s + 1);
      playSoftChime(783.99);
    } else {
      playSoftChime(329.63);
    }
    window.setTimeout(() => {
      const nextPos = quizPos + 1;
      setQuizPos(nextPos);
      setQuizLocked(false);
      setQuizSelectedId(null);
      if (nextPos < quizItems.length) {
        setQuizOptions(buildQuizOptions(quizItems[nextPos]));
      }
    }, 900);
  };

  // Toggle speed
  const toggleSpeed = () => {
    const next = speechRate === 0.85 ? 0.65 : speechRate === 0.65 ? 1.0 : 0.85;
    setSpeechRate(next);
    showToast(`Tốc độ đọc: ${next}x`);
  };

  const toggleAutoAudio = () => {
    setAutoAudio((prev) => {
      const next = !prev;
      showToast(next ? 'Bật tự động đọc khi chuyển slide' : 'Đã tắt tự động đọc');
      return next;
    });
  };

  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        (stageWrapRef.current || document.documentElement).requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    } catch {
      showToast('Nhấn F11 để trình chiếu toàn màn hình.');
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goToSlide(currentIdx + 1, 1);
      else if (e.key === 'ArrowLeft') goToSlide(currentIdx - 1, -1);
      else if (e.key === ' ') {
        e.preventDefault();
        strokePlayerRef.current?.play();
      } else if (e.key.toLowerCase() === 'a') speakWholeSlide();
      else if (e.key.toLowerCase() === 'g') setGridOpen(true);
      else if (e.key.toLowerCase() === 'w') {
        setActiveLeftTab((prev) => (prev === 'stroke' ? 'practice' : 'stroke'));
      } else if (e.key === 'Escape') {
        setGridOpen(false);
        setQuizOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIdx, goToSlide, speakWholeSlide]);

  // Practice pointer handlers
  const getCanvasPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    const pos = getCanvasPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    const pos = getCanvasPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  // Filtered items for Grid Modal
  const filteredGridItems = KANJI_N5_DATA.filter((k) => {
    if (gridGroupFilter !== 0 && k.topicId !== gridGroupFilter) return false;
    const q = gridSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      k.kanji.includes(q) ||
      k.hanviet.toLowerCase().includes(q) ||
      k.meaning.toLowerCase().includes(q) ||
      k.kun.toLowerCase().includes(q) ||
      k.on.toLowerCase().includes(q)
    );
  });

  return (
    <div ref={stageWrapRef} className="w-full space-y-4">
      {/* Classroom Control Bar */}
      <div className="bg-[#fbf8f3]/95 dark:bg-[#1a1622]/95 rounded-2xl border border-[#e7dfd1] dark:border-[#3a3142] overflow-hidden shadow-sm">
        <div className="px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2">
          {/* Group & Slide Counter */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#1e3a5f] text-white flex items-center justify-center font-kanji text-xl shrink-0 shadow-sm">
              漢
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#1e3a5f] dark:text-[#f5eedb] truncate leading-tight">
                Slide Giảng Dạy 85 Chữ Hán N5
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#c84b31] dark:text-[#fb923c] truncate">
                  {group.name}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-700 dark:text-slate-200 tabular-nums shrink-0">
                  {currentIdx + 1} / {KANJI_N5_DATA.length}
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Quick Controls */}
          <div className="hidden lg:flex items-center gap-1.5 bg-white/85 dark:bg-[#241e2d] border border-[#e7dfd1] dark:border-[#3a3142] rounded-xl p-1">
            <button
              type="button"
              onClick={() => setGridOpen(true)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#f3ece0] dark:hover:bg-[#31293d] flex items-center gap-1.5 transition whitespace-nowrap"
              title="Danh sách 85 chữ (Phím G)"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>85 Chữ</span>
            </button>
            <button
              type="button"
              onClick={startQuiz}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#f3ece0] dark:hover:bg-[#31293d] flex items-center gap-1.5 transition whitespace-nowrap"
              title="Kiểm tra nhanh nhóm hiện tại"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#d97706]" />
              <span>Kiểm tra</span>
            </button>
            <div className="w-px h-4 bg-[#e7dfd1] dark:bg-[#3a3142] mx-0.5" />
            <label className="flex items-center gap-1.5 px-2 text-xs text-slate-600 dark:text-slate-300" title="Hiệu ứng chuyển cảnh">
              <Wand2 className="w-3.5 h-3.5 text-[#1e3a5f] dark:text-[#93c5fd]" />
              <select
                value={transitionMode}
                onChange={(e) => setTransitionMode(e.target.value as TransitionMode)}
                className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="slide">Trượt mượt</option>
                <option value="fade">Mờ dần</option>
                <option value="zoom">3D Phóng thu</option>
              </select>
            </label>
            <div className="w-px h-4 bg-[#e7dfd1] dark:bg-[#3a3142] mx-0.5" />
            <button
              type="button"
              onClick={toggleSpeed}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-[#f3ece0] dark:hover:bg-[#31293d] flex items-center gap-1 transition whitespace-nowrap tabular-nums"
              title="Tốc độ đọc tiếng Nhật"
            >
              <Gauge className="w-3.5 h-3.5 text-[#c84b31]" />
              <span>{speechRate}x</span>
            </button>
            <button
              type="button"
              onClick={toggleAutoAudio}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition whitespace-nowrap ${
                autoAudio
                  ? 'bg-[#c84b31] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-[#f3ece0] dark:hover:bg-[#31293d]'
              }`}
              title="Tự động đọc khi chuyển slide"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Tự đọc</span>
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleLearned(item.id)}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap ${
                isLearned
                  ? 'border-emerald-300 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                  : 'border-[#e7dfd1] dark:border-[#3a3142] bg-white dark:bg-[#241e2d] hover:bg-emerald-50 text-slate-700 dark:text-slate-200'
              }`}
              title="Đánh dấu đã học"
            >
              <CheckCircle2 className={`w-4 h-4 ${isLearned ? 'text-emerald-600' : 'text-slate-400'}`} />
              <span className="hidden sm:inline">{isLearned ? 'Đã học' : 'Đánh dấu'}</span>
              <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                {learnedIds.size}/85
              </span>
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-2 rounded-xl border border-[#e7dfd1] dark:border-[#3a3142] bg-white dark:bg-[#241e2d] hover:bg-[#f3ece0] text-slate-700 dark:text-slate-200 transition"
              title="Toàn màn hình"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileToolsOpen((o) => !o)}
              className="lg:hidden p-2 rounded-xl border border-[#e7dfd1] dark:border-[#3a3142] bg-white dark:bg-[#241e2d] hover:bg-[#f3ece0] text-slate-700 dark:text-slate-200 transition"
              title="Menu công cụ"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Thin Progress Bar */}
        <div className="h-1 w-full bg-[#ede6d9] dark:bg-[#2a2334]">
          <div
            className="h-full bg-gradient-to-r from-[#1e3a5f] to-[#c84b31] transition-all duration-300"
            style={{ width: `${((currentIdx + 1) / KANJI_N5_DATA.length) * 100}%` }}
          />
        </div>

        {/* Mobile Tools Drawer */}
        {mobileToolsOpen && (
          <div className="lg:hidden px-3 py-2.5 bg-white dark:bg-[#1f1a29] border-t border-[#e7dfd1] dark:border-[#3a3142] flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setGridOpen(true)}
              className="px-2.5 py-1.5 rounded-lg bg-[#f6f1e8] dark:bg-[#2a2336] font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1"
            >
              <LayoutGrid className="w-3.5 h-3.5" /> 85 Chữ
            </button>
            <button
              type="button"
              onClick={startQuiz}
              className="px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" /> Kiểm tra
            </button>
            <select
              value={transitionMode}
              onChange={(e) => setTransitionMode(e.target.value as TransitionMode)}
              className="px-2 py-1.5 rounded-lg bg-[#f6f1e8] dark:bg-[#2a2336] font-semibold text-slate-700 dark:text-slate-200"
            >
              <option value="slide">Hiệu ứng: Trượt</option>
              <option value="fade">Hiệu ứng: Mờ dần</option>
              <option value="zoom">Hiệu ứng: 3D</option>
            </select>
            <button
              type="button"
              onClick={toggleSpeed}
              className="px-2.5 py-1.5 rounded-lg bg-[#f6f1e8] dark:bg-[#2a2336] font-semibold text-slate-700 dark:text-slate-200"
            >
              Tốc độ: {speechRate}x
            </button>
            <button
              type="button"
              onClick={toggleAutoAudio}
              className="px-2.5 py-1.5 rounded-lg bg-[#f6f1e8] dark:bg-[#2a2336] font-semibold text-slate-700 dark:text-slate-200"
            >
              Tự đọc: {autoAudio ? 'Bật' : 'Tắt'}
            </button>
          </div>
        )}
      </div>

      {/* Main Slide Card */}
      <div className="kanji-slide-stage w-full">
        <article
          className={`kanji-slide-card ${slideAnimClass} bg-white dark:bg-[#1a1622] rounded-3xl shadow-xl shadow-[#1e3a5f]/5 border border-[#e7dfd1] dark:border-[#3a3142] overflow-hidden`}
        >
          {/* Slide Top Accent Strip */}
          <div className="px-4 sm:px-7 py-3 bg-gradient-to-r from-[#1e3a5f] via-[#264976] to-[#1e3a5f] text-white flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <span className="font-extrabold tracking-wide text-amber-200 tabular-nums">
                CHỮ #{String(item.id).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-blue-200/60">·</span>
              <span className="font-medium text-blue-100">{group.name}</span>
            </div>
            <button
              type="button"
              onClick={speakWholeSlide}
              className="px-3.5 py-1.5 rounded-xl bg-[#c84b31] hover:bg-[#b23f27] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition whitespace-nowrap"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Đọc toàn bộ slide</span>
            </button>
          </div>

          {/* Slide Body: 12-Col Responsive Grid */}
          <div className="p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* LEFT COLUMN (4 cols): Animated Stroke Order & Practice Canvas */}
            <section className="lg:col-span-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="inline-flex bg-[#f5efe4] dark:bg-[#241e2d] p-1 rounded-xl border border-[#e7dfd1] dark:border-[#3a3142]">
                  <button
                    type="button"
                    onClick={() => setActiveLeftTab('stroke')}
                    className={`px-3 py-1 rounded-lg text-xs transition whitespace-nowrap ${
                      activeLeftTab === 'stroke'
                        ? 'font-bold bg-white dark:bg-[#1e3a5f] text-[#1e3a5f] dark:text-white shadow-sm'
                        : 'font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900'
                    }`}
                  >
                    Nét viết
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveLeftTab('practice')}
                    className={`px-3 py-1 rounded-lg text-xs transition whitespace-nowrap ${
                      activeLeftTab === 'practice'
                        ? 'font-bold bg-white dark:bg-[#1e3a5f] text-[#1e3a5f] dark:text-white shadow-sm'
                        : 'font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900'
                    }`}
                  >
                    Tập viết
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                  <span>{item.strokes} nét</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-amber-800 dark:text-amber-300">Bộ: {item.radical}</span>
                </div>
              </div>

              {activeLeftTab === 'stroke' ? (
                <KanjiStrokePlayer
                  ref={strokePlayerRef}
                  kanji={item.kanji}
                  expectedStrokes={item.strokes}
                  autoPlay={true}
                  onToast={showToast}
                />
              ) : (
                <div className="relative aspect-square w-full max-w-[320px] mx-auto rounded-2xl border-2 border-[#d8ccb8] dark:border-[#3c354c] kanji-n5-grid overflow-hidden shadow-inner">
                  <div
                    className={`absolute inset-0 flex items-center justify-center font-kanji text-[170px] sm:text-[180px] leading-none text-slate-300/60 dark:text-slate-600/40 select-none pointer-events-none transition-opacity ${
                      showGhost ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {item.kanji}
                  </div>
                  <canvas
                    ref={practiceCanvasRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
                  />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                    <button
                      type="button"
                      onClick={() => setShowGhost((g) => !g)}
                      className="pointer-events-auto px-2.5 py-1 rounded-lg bg-white/90 dark:bg-[#241e2d]/90 hover:bg-white border border-[#e7dfd1] dark:border-[#3a3142] text-[11px] font-semibold text-slate-700 dark:text-slate-200 shadow-sm"
                    >
                      {showGhost ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}
                    </button>
                    <button
                      type="button"
                      onClick={clearPracticeCanvas}
                      className="pointer-events-auto px-2.5 py-1 rounded-lg bg-white/90 dark:bg-[#241e2d]/90 hover:bg-rose-50 border border-[#e7dfd1] dark:border-[#3a3142] text-[11px] font-semibold text-[#c84b31] shadow-sm"
                    >
                      Xóa nét
                    </button>
                  </div>
                </div>
              )}

              <p className="text-xs text-center text-slate-600 dark:text-slate-300 bg-[#fbf8f3] dark:bg-[#241e2d] rounded-xl px-3 py-2 border border-[#efe8dc] dark:border-[#3a3142]">
                Hướng dẫn viết: {item.strokeTip}
              </p>
            </section>

            {/* MIDDLE COLUMN (5 cols): Hán Việt, Nghĩa, Kun/On, Ví dụ đi kèm */}
            <section className="lg:col-span-5 flex flex-col gap-4 justify-between">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#efe8dc] dark:border-[#3a3142]">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Âm Hán Việt
                    </span>
                    <span className="kanji-n5-hanko px-2.5 py-0.5 rounded-md text-sm sm:text-base font-extrabold tracking-wider">
                      {item.hanviet}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e3a5f] dark:text-[#f5eedb] leading-tight">
                    {item.meaning}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const primary =
                      item.kun && item.kun !== '—'
                        ? item.kun.split('、')[0]
                        : item.on.split('、')[0];
                    handleSpeakTarget(primary, 'main');
                  }}
                  className={`px-3 py-2 rounded-2xl bg-[#fff4f1] hover:bg-[#ffe4dd] dark:bg-[#2d1e22] text-[#c84b31] dark:text-[#fb923c] border border-[#f5c8bc] dark:border-[#7c3426] transition flex items-center gap-1.5 text-xs font-bold whitespace-nowrap ${
                    speakingTarget === 'main' ? 'speaking-pulse' : ''
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Nghe</span>
                </button>
              </div>

              {/* Onyomi & Kunyomi Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  className={`rounded-2xl bg-[#fff7f5] dark:bg-[#261b20] border border-[#f5d5cc] dark:border-[#5e312a] p-3.5 transition ${
                    speakingTarget === 'kun' ? 'speaking-pulse' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[#c84b31] dark:text-[#fb923c]">
                      Âm Kun (訓読み)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSpeakTarget(item.kun, 'kun')}
                      disabled={item.kun === '—'}
                      className="p-1.5 rounded-lg bg-white dark:bg-[#32242a] hover:bg-[#fde8e2] text-[#c84b31] border border-[#f5d5cc] dark:border-[#5e312a] transition disabled:opacity-40"
                      title="Đọc âm Kun"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-lg font-bold text-slate-900 dark:text-[#f5eedb] break-words">
                    {item.kun}
                  </div>
                </div>

                <div
                  className={`rounded-2xl bg-[#f3f7fc] dark:bg-[#192231] border border-[#cfe0f5] dark:border-[#2e4466] p-3.5 transition ${
                    speakingTarget === 'on' ? 'speaking-pulse' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-[#1e3a5f] dark:text-[#93c5fd]">
                      Âm Ôn (音読み)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSpeakTarget(item.on, 'on')}
                      disabled={item.on === '—'}
                      className="p-1.5 rounded-lg bg-white dark:bg-[#222f42] hover:bg-[#e1edf9] text-[#1e3a5f] dark:text-[#93c5fd] border border-[#cfe0f5] dark:border-[#2e4466] transition disabled:opacity-40"
                      title="Đọc âm Ôn"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-lg font-bold text-slate-900 dark:text-[#f5eedb] break-words">
                    {item.on}
                  </div>
                </div>
              </div>

              {/* Ví dụ đi kèm */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#1e3a5f] dark:text-[#93c5fd]" />
                    Ví dụ đi kèm (nhấn loa để nghe)
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  {item.vocabItems.map((ex, i) => (
                    <div
                      key={ex.id}
                      className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#fbf8f3] dark:bg-[#241e2d] hover:bg-[#f3ece0] dark:hover:bg-[#2f273b] border border-[#eae1d3] dark:border-[#3a3142] transition ${
                        speakingTarget === `ex-${i}` ? 'speaking-pulse' : ''
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-lg font-bold text-[#1e3a5f] dark:text-[#93c5fd]">
                            {ex.word}
                          </span>
                          <span className="text-xs font-medium text-[#c84b31] dark:text-[#fb923c]">
                            （{ex.reading}）
                          </span>
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                          {ex.meaning}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSpeakTarget(ex.reading.split('/')[0].trim(), `ex-${i}`)}
                        className="shrink-0 p-2 rounded-lg bg-white dark:bg-[#1a1622] hover:bg-[#1e3a5f] hover:text-white text-[#1e3a5f] dark:text-[#93c5fd] border border-[#e7dfd1] dark:border-[#3a3142] transition"
                        title="Nghe phát âm ví dụ"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* RIGHT COLUMN (3 cols): Hình ảnh gợi nhớ */}
            <section className="lg:col-span-3 flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#fffbf2] to-[#fbf4e4] dark:from-[#261f18] dark:to-[#1e1815] border border-[#ecdcb8] dark:border-[#52422a] p-4 gap-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-[#d97706]" />
                    Hình ảnh gợi nhớ
                  </span>
                  <span className="text-[11px] font-semibold text-amber-700/80 dark:text-amber-400/80">
                    Tượng hình
                  </span>
                </div>

                <div className="w-full aspect-[4/3] rounded-xl bg-white dark:bg-[#1f1b2b] border border-[#ecdcb8] dark:border-[#52422a] flex items-center justify-center p-3 shadow-sm overflow-hidden">
                  <KanjiMnemonicIllustration art={item.art} kanji={item.kanji} />
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-between gap-3">
                <p className="text-sm text-slate-700 dark:text-[#f5eedb] leading-relaxed font-medium">
                  {item.mnemonic}
                </p>

                <div className="pt-2.5 border-t border-[#ead9b4] dark:border-[#52422a] flex items-center justify-between text-[11px] text-amber-900/75 dark:text-amber-300/80 gap-2">
                  <span className="truncate">{voiceLabel}</span>
                  <span className="font-semibold shrink-0">Phím ← →</span>
                </div>
              </div>
            </section>
          </div>
        </article>
      </div>

      {/* Bottom Navigation Dock */}
      <nav className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => goToSlide(currentIdx - 1, -1)}
          className="px-4 py-2.5 rounded-2xl bg-white dark:bg-[#241e2d] hover:bg-[#f5efe4] border border-[#e7dfd1] dark:border-[#3a3142] text-sm font-bold text-[#1e3a5f] dark:text-[#f5eedb] flex items-center gap-2 shadow-sm transition disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Slide trước</span>
        </button>

        {/* Quick Group Jump Buttons */}
        <div className="hidden md:flex items-center gap-1.5 flex-wrap justify-center">
          {KANJI_N5_TOPICS.map((g) => {
            const active = g.id === item.topicId;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  const firstIdx = KANJI_N5_DATA.findIndex((k) => k.topicId === g.id);
                  if (firstIdx !== -1) goToSlide(firstIdx, firstIdx > currentIdx ? 1 : -1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap ${
                  active
                    ? 'bg-[#c84b31] text-white shadow-sm'
                    : 'bg-white/90 dark:bg-[#241e2d] hover:bg-[#f3ece0] text-slate-600 dark:text-slate-300 border border-[#e7dfd1] dark:border-[#3a3142]'
                }`}
              >
                {g.short}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={currentIdx === KANJI_N5_DATA.length - 1}
          onClick={() => goToSlide(currentIdx + 1, 1)}
          className="px-5 py-2.5 rounded-2xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-sm font-bold flex items-center gap-2 shadow-md transition disabled:opacity-40 whitespace-nowrap"
        >
          <span>Slide tiếp</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </nav>

      {/* Modal: 85 Kanji Overview Grid & Search */}
      {gridOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGridOpen(false);
          }}
        >
          <div className="bg-[#fbf8f3] dark:bg-[#1a1622] rounded-3xl w-full max-w-5xl max-h-[88vh] flex flex-col shadow-2xl border border-[#e7dfd1] dark:border-[#3a3142] overflow-hidden">
            <div className="px-5 py-4 bg-white dark:bg-[#241e2d] border-b border-[#e7dfd1] dark:border-[#3a3142] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
                  Mục lục 85 Chữ Hán N5 Cơ Bản
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Chọn bất kỳ chữ nào để nhảy nhanh tới slide giảng dạy
                </p>
              </div>
              <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={gridSearch}
                    onChange={(e) => setGridSearch(e.target.value)}
                    placeholder="Tìm chữ, Hán Việt, nghĩa..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#e7dfd1] dark:border-[#3a3142] bg-[#fbf8f3] dark:bg-[#16131c] text-xs font-medium focus:outline-none focus:border-[#1e3a5f]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setGridOpen(false)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-[#2f273b] hover:bg-slate-200 text-slate-700 dark:text-slate-200 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="px-5 py-2.5 bg-[#f7f2e8] dark:bg-[#1f1a29] border-b border-[#e7dfd1] dark:border-[#3a3142] flex items-center gap-1.5 overflow-x-auto">
              <button
                type="button"
                onClick={() => setGridGroupFilter(0)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  gridGroupFilter === 0
                    ? 'bg-[#1e3a5f] text-white'
                    : 'bg-white dark:bg-[#241e2d] text-slate-600 dark:text-slate-300 border border-[#e7dfd1] dark:border-[#3a3142]'
                }`}
              >
                Tất cả (85)
              </button>
              {KANJI_N5_TOPICS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGridGroupFilter(g.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                    gridGroupFilter === g.id
                      ? 'bg-[#1e3a5f] text-white'
                      : 'bg-white dark:bg-[#241e2d] text-slate-600 dark:text-slate-300 border border-[#e7dfd1] dark:border-[#3a3142]'
                  }`}
                >
                  {g.short}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-8 gap-2.5">
              {filteredGridItems.length === 0 ? (
                <div className="col-span-full text-center py-10 text-sm text-slate-500">
                  Không tìm thấy chữ Hán phù hợp với "{gridSearch}".
                </div>
              ) : (
                filteredGridItems.map((k) => {
                  const isCurrent = k.id === item.id;
                  const learned = learnedIds.has(k.id);
                  return (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => {
                        const targetIdx = KANJI_N5_DATA.findIndex((x) => x.id === k.id);
                        setGridOpen(false);
                        if (targetIdx !== -1) goToSlide(targetIdx, targetIdx > currentIdx ? 1 : -1);
                      }}
                      className={`relative p-2.5 rounded-2xl border text-center transition hover:-translate-y-0.5 hover:shadow-md ${
                        isCurrent
                          ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-md'
                          : 'bg-white dark:bg-[#241e2d] text-slate-800 dark:text-[#f5eedb] border-[#e7dfd1] dark:border-[#3a3142] hover:border-[#c84b31]'
                      }`}
                    >
                      <span
                        className={`absolute top-1.5 left-2 text-[10px] font-bold tabular-nums ${
                          isCurrent ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        {k.id}
                      </span>
                      {learned && (
                        <CheckCircle2
                          className={`absolute top-1.5 right-1.5 w-3.5 h-3.5 ${
                            isCurrent ? 'text-emerald-300' : 'text-emerald-600'
                          }`}
                        />
                      )}
                      <div className="font-kanji text-3xl leading-tight mt-1">{k.kanji}</div>
                      <div
                        className={`text-[11px] font-extrabold mt-0.5 ${
                          isCurrent ? 'text-amber-300' : 'text-[#c84b31] dark:text-[#fb923c]'
                        }`}
                      >
                        {k.hanviet}
                      </div>
                      <div
                        className={`text-[10px] truncate ${
                          isCurrent ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {k.meaning}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Quick Classroom Quiz */}
      {quizOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuizOpen(false);
          }}
        >
          <div className="bg-white dark:bg-[#1a1622] rounded-3xl w-full max-w-lg shadow-2xl border border-[#e7dfd1] dark:border-[#3a3142] overflow-hidden">
            <div className="px-5 py-4 bg-[#1e3a5f] text-white flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold">Kiểm tra nhanh trên lớp</h3>
                <p className="text-xs text-blue-100">
                  {group.name} ({quizItems.length} câu hỏi)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuizOpen(false)}
                className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {quizPos >= quizItems.length ? (
                <div className="text-center py-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center mb-3">
                    <Award className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-extrabold text-[#1e3a5f] dark:text-[#f5eedb]">
                    Hoàn thành kiểm tra!
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Kết quả đạt được:{' '}
                    <strong className="text-[#c84b31] text-lg tabular-nums">
                      {quizScore} / {quizItems.length}
                    </strong>{' '}
                    câu đúng
                  </p>
                  <div className="mt-5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={startQuiz}
                      className="px-4 py-2 rounded-xl bg-[#1e3a5f] text-white text-xs font-bold hover:bg-[#162d4b]"
                    >
                      Làm lại bộ mới
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuizOpen(false)}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-[#2a2336] text-slate-700 dark:text-slate-200 text-xs font-bold"
                    >
                      Quay lại slide
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-3 tabular-nums">
                    <span>
                      Câu {quizPos + 1} / {quizItems.length}
                    </span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      Điểm: {quizScore}
                    </span>
                  </div>
                  <div className="text-center py-4 rounded-2xl bg-[#fbf8f3] dark:bg-[#241e2d] border border-[#e7dfd1] dark:border-[#3a3142] mb-4">
                    <div className="font-kanji text-7xl text-[#1e3a5f] dark:text-[#f5eedb] leading-none">
                      {quizItems[quizPos].kanji}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                      Chọn Âm Hán Việt & Nghĩa đúng của chữ này:
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {quizOptions.map((opt) => {
                      const target = quizItems[quizPos];
                      const isCorrect = opt.id === target.id;
                      const isPicked = opt.id === quizSelectedId;
                      let stateClass =
                        'border-[#e7dfd1] dark:border-[#3a3142] bg-white dark:bg-[#241e2d] hover:bg-[#f5efe4]';
                      if (quizLocked) {
                        if (isCorrect) {
                          stateClass =
                            'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                        } else if (isPicked) {
                          stateClass =
                            'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleQuizPick(opt.id)}
                          className={`px-4 py-3 rounded-xl border text-left flex items-center justify-between transition ${stateClass}`}
                        >
                          <span className="text-sm font-bold text-[#1e3a5f] dark:text-[#f5eedb]">
                            {opt.hanviet} — {opt.meaning}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {opt.kun !== '—' ? opt.kun : opt.on}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-[#1e3a5f] text-white text-xs font-semibold shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
