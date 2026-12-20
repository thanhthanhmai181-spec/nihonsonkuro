import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef, useCallback } from 'react';
import { Play, StepForward, Hash } from 'lucide-react';

// Shared in-memory cache across component mounts
const kvgSvgCache: Record<string, string> = {};

export interface KanjiStrokePlayerHandle {
  play: () => void;
  step: () => void;
  toggleNumbers: () => void;
}

interface KanjiStrokePlayerProps {
  kanji: string;
  expectedStrokes: number;
  autoPlay?: boolean;
  compact?: boolean;
  showControls?: boolean;
  onToast?: (msg: string) => void;
}

const KanjiStrokePlayer = forwardRef<KanjiStrokePlayerHandle, KanjiStrokePlayerProps>(
  ({ kanji, expectedStrokes, autoPlay = true, compact = false, showControls = true, onToast }, ref) => {
    const hostRef = useRef<HTMLDivElement>(null);
    const pathsRef = useRef<SVGPathElement[]>([]);
    const numLayerRef = useRef<SVGGElement | null>(null);
    const timerRef = useRef<number | null>(null);
    const stepRef = useRef<number>(0);

    const [loading, setLoading] = useState(true);
    const [fallback, setFallback] = useState(false);
    const [showNums, setShowNums] = useState(true);
    const [stepLabel, setStepLabel] = useState(`${expectedStrokes} nét`);

    const stopAnim = useCallback(() => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }, []);

    const resetHidden = useCallback(() => {
      pathsRef.current.forEach((p) => {
        const len = p.getTotalLength();
        p.style.transition = 'none';
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
        p.classList.remove('kvg-current-stroke');
      });
    }, []);

    const animateSingle = useCallback((idx: number, durationMs = 420) => {
      const p = pathsRef.current[idx];
      if (!p) return;
      pathsRef.current.forEach((el) => el.classList.remove('kvg-current-stroke'));
      p.classList.add('kvg-current-stroke');
      const len = p.getTotalLength();
      p.style.transition = 'none';
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      void p.getBoundingClientRect();
      p.style.transition = `stroke-dashoffset ${durationMs}ms ease-in-out`;
      p.style.strokeDashoffset = '0';
      setStepLabel(`Nét ${idx + 1}/${pathsRef.current.length}`);
    }, []);

    const play = useCallback(() => {
      if (!pathsRef.current.length) return;
      stopAnim();
      resetHidden();
      stepRef.current = 0;

      const runNext = () => {
        if (stepRef.current >= pathsRef.current.length) {
          timerRef.current = window.setTimeout(() => {
            pathsRef.current.forEach((el) => el.classList.remove('kvg-current-stroke'));
          }, 300);
          return;
        }
        const dur = 400;
        animateSingle(stepRef.current, dur);
        stepRef.current += 1;
        timerRef.current = window.setTimeout(runNext, dur + 110);
      };

      timerRef.current = window.setTimeout(runNext, 60);
    }, [animateSingle, resetHidden, stopAnim]);

    const step = useCallback(() => {
      if (!pathsRef.current.length) return;
      stopAnim();
      if (stepRef.current >= pathsRef.current.length) {
        resetHidden();
        stepRef.current = 0;
      }
      animateSingle(stepRef.current, 360);
      stepRef.current += 1;
    }, [animateSingle, resetHidden, stopAnim]);

    const toggleNumbers = useCallback(() => {
      setShowNums((prev) => {
        const next = !prev;
        if (numLayerRef.current) {
          numLayerRef.current.style.display = next ? '' : 'none';
        }
        onToast?.(next ? 'Đã hiện số thứ tự nét' : 'Đã ẩn số thứ tự nét');
        return next;
      });
    }, [onToast]);

    useImperativeHandle(ref, () => ({ play, step, toggleNumbers }), [play, step, toggleNumbers]);

    useEffect(() => {
      if (numLayerRef.current) {
        numLayerRef.current.style.display = showNums ? '' : 'none';
      }
    }, [showNums]);

    useEffect(() => {
      let cancelled = false;
      stopAnim();
      setLoading(true);
      setFallback(false);
      pathsRef.current = [];
      numLayerRef.current = null;
      setStepLabel(`${expectedStrokes} nét`);

      const hex = (kanji.codePointAt(0) || 0).toString(16).padStart(5, '0');

      const load = async () => {
        let svgText = kvgSvgCache[hex];
        if (!svgText) {
          try {
            const resp = await fetch(`https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji/${hex}.svg`);
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            svgText = await resp.text();
            kvgSvgCache[hex] = svgText;
          } catch {
            if (!cancelled) {
              setLoading(false);
              setFallback(true);
              if (hostRef.current) hostRef.current.textContent = '';
            }
            return;
          }
        }

        if (cancelled || !hostRef.current) return;

        const parser = new DOMParser();
        const doc = parser.parseFromString(svgText, 'image/svg+xml');
        const paths = Array.from(doc.querySelectorAll('path[d]'));
        const numTexts = Array.from(doc.querySelectorAll('g[id*="StrokeNumbers"] text'));

        if (!paths.length) {
          setLoading(false);
          setFallback(true);
          hostRef.current.textContent = '';
          return;
        }

        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 109 109');

        const bgGroup = document.createElementNS(ns, 'g');
        const fgGroup = document.createElementNS(ns, 'g');
        const numGroup = document.createElementNS(ns, 'g');
        numGroup.style.display = showNums ? '' : 'none';

        const activePathEls: SVGPathElement[] = [];
        paths.forEach((p, idx) => {
          const d = p.getAttribute('d') || '';
          const bgP = document.createElementNS(ns, 'path');
          bgP.setAttribute('d', d);
          bgP.setAttribute('class', 'kvg-bg-stroke');
          bgGroup.appendChild(bgP);

          const fgP = document.createElementNS(ns, 'path');
          fgP.setAttribute('d', d);
          fgP.setAttribute('class', 'kvg-active-stroke');
          fgGroup.appendChild(fgP);
          activePathEls.push(fgP);

          if (numTexts[idx]) {
            const t = document.createElementNS(ns, 'text');
            const tf = numTexts[idx].getAttribute('transform');
            if (tf) t.setAttribute('transform', tf);
            t.setAttribute('class', 'kvg-num-label');
            t.textContent = String(idx + 1);
            numGroup.appendChild(t);
          }
        });

        svg.appendChild(bgGroup);
        svg.appendChild(fgGroup);
        svg.appendChild(numGroup);

        hostRef.current.textContent = '';
        hostRef.current.appendChild(svg);
        pathsRef.current = activePathEls;
        numLayerRef.current = numGroup;
        stepRef.current = activePathEls.length;
        setStepLabel(`Nét ${activePathEls.length}/${activePathEls.length}`);
        setLoading(false);
        setFallback(false);

        if (autoPlay) {
          play();
        }
      };

      load();

      return () => {
        cancelled = true;
        stopAnim();
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [kanji, expectedStrokes]);

    return (
      <div className="w-full flex flex-col gap-3">
        <div
          className={`relative aspect-square w-full ${
            compact ? 'max-w-[240px]' : 'max-w-[320px]'
          } mx-auto rounded-2xl border-2 border-[#d8ccb8] dark:border-[#3c354c] kanji-n5-grid overflow-hidden shadow-inner flex items-center justify-center p-4`}
        >
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400 font-medium animate-pulse">
              Đang tải nét viết...
            </div>
          )}
          <div ref={hostRef} className="kvg-host w-full h-full flex items-center justify-center" />
          {fallback && (
            <div className="absolute inset-0 flex items-center justify-center font-kanji text-[150px] sm:text-[170px] leading-none text-[#1e3a5f] dark:text-[#93c5fd] select-none">
              {kanji}
            </div>
          )}
          <span className="absolute bottom-2.5 right-3 text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/90 dark:bg-[#241e2d]/90 border border-[#e7dfd1] dark:border-[#3c354c] text-[#1e3a5f] dark:text-[#e2e8f0] tabular-nums">
            {stepLabel}
          </span>
        </div>

        {showControls && (
          <div className="flex items-center justify-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={play}
              className="px-3 py-1.5 rounded-xl bg-[#1e3a5f] hover:bg-[#162d4b] text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Chạy nét</span>
            </button>
            <button
              type="button"
              onClick={step}
              className="px-2.5 py-1.5 rounded-xl bg-[#f5efe4] hover:bg-[#ebe1d0] dark:bg-[#241e2d] dark:hover:bg-[#31293d] text-slate-800 dark:text-[#f5eedb] text-xs font-semibold flex items-center gap-1 transition whitespace-nowrap"
              title="Xem từng nét"
            >
              <StepForward className="w-3.5 h-3.5" />
              <span>Từng nét</span>
            </button>
            <button
              type="button"
              onClick={toggleNumbers}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 transition whitespace-nowrap ${
                showNums
                  ? 'bg-[#c84b31]/12 text-[#c84b31] border border-[#c84b31]/30'
                  : 'bg-[#f5efe4] hover:bg-[#ebe1d0] dark:bg-[#241e2d] text-slate-700 dark:text-[#f5eedb]'
              }`}
              title="Hiện/Ẩn số thứ tự nét"
            >
              <Hash className="w-3.5 h-3.5" />
              <span>Số nét</span>
            </button>
          </div>
        )}
      </div>
    );
  }
);

KanjiStrokePlayer.displayName = 'KanjiStrokePlayer';

export default KanjiStrokePlayer;
