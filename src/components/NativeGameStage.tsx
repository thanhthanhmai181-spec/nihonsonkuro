import React, { useEffect, useRef, useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";

interface NativeGameStageProps {
  gameUrl: string;
  reloadKey: number;
  backgroundColor?: string;
  onExitGame?: () => void;
}

interface ParsedGameBundle {
  styles: string[];
  bodyHtml: string;
  bodyClass: string;
  externalStyles: string[];
  externalScripts: string[];
  inlineScripts: string[];
}

const bundleCache = new Map<string, ParsedGameBundle>();
const externalScriptPromises = new Map<string, Promise<void>>();
const injectedStylesheets = new Set<string>();

function ensureExternalStylesheet(href: string): void {
  if (!href || injectedStylesheets.has(href)) return;
  if (document.querySelector(`link[href="${href}"]`)) {
    injectedStylesheets.add(href);
    return;
  }
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
  injectedStylesheets.add(href);
}

function loadExternalScriptOnce(src: string): Promise<void> {
  // Skip Tailwind CDN script because Tailwind v4 is already compiled natively via @source
  if (src.includes("cdn.tailwindcss.com")) {
    return Promise.resolve();
  }
  if (src.includes("three.min.js") && (window as any).THREE) {
    return Promise.resolve();
  }

  const existingPromise = externalScriptPromises.get(src);
  if (existingPromise) return existingPromise;

  const promise = new Promise<void>((resolve, reject) => {
    const existingTag = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
    if (existingTag && ((window as any).THREE || existingTag.dataset.loaded === "true")) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = (err) => {
      externalScriptPromises.delete(src);
      reject(err);
    };
    document.head.appendChild(script);
  });

  externalScriptPromises.set(src, promise);
  return promise;
}

function scopeGameCss(rawCss: string, scopeClass: string): string {
  return rawCss
    .replace(/\b(html\s*,\s*body|body\s*,\s*html)\b/gi, `.${scopeClass}`)
    .replace(/(^|\}|\media[^{]+\{)\s*body\s*\{/gi, `$1 .${scopeClass} {`)
    .replace(/\b100vw\b/g, "100%")
    .replace(/\b100dvh\b/g, "100%")
    .replace(/\b100vh\b/g, "100%");
}

function transformGameBodyHtml(rawBodyHtml: string): string {
  return rawBodyHtml
    .replace(/\bh-\[100dvh\]\b/g, "h-full")
    .replace(/\bw-screen\b/g, "w-full")
    .replace(/\bh-screen\b/g, "h-full")
    .replace(/\bmin-h-screen\b/g, "min-h-full")
    .replace(/window\.parent\s*&&\s*window\.parent\s*!==\s*window/g, "true");
}

function transformGameScript(rawScript: string): string {
  let code = rawScript;

  // Map viewport dimension reads to the native React stage container
  code = code
    .replace(/window\.innerWidth/g, "(__stageEl.clientWidth || window.innerWidth)")
    .replace(/window\.innerHeight/g, "(__stageEl.clientHeight || window.innerHeight)")
    .replace(/window\.parent\s*&&\s*window\.parent\s*!==\s*window/g, "true");

  // Fix canvas pointer offset in Particle City when stage is offset from viewport top-left
  code = code
    .replace(
      /const\s+worldX\s*=\s*\(e\.clientX\s*\/\s*camera\.zoom\)\s*\+\s*camera\.x\s*;/g,
      "const __cRectX = canvas.getBoundingClientRect(); const worldX = ((e.clientX - __cRectX.left) / camera.zoom) + camera.x;"
    )
    .replace(
      /const\s+worldY\s*=\s*\(e\.clientY\s*\/\s*camera\.zoom\)\s*\+\s*camera\.y\s*;/g,
      "const __cRectY = canvas.getBoundingClientRect(); const worldY = ((e.clientY - __cRectY.top) / camera.zoom) + camera.y;"
    );

  // Fix canvas pointer offset in Kotoba Snake 3D touch steering
  code = code.replace(
    /touchStartX\s*=\s*e\.clientX\s*;\s*const\s+halfW\s*=\s*\(__stageEl\.clientWidth\s*\|\|\s*window\.innerWidth\)\s*\/\s*2\s*;\s*if\s*\(e\.clientX\s*<\s*halfW\s*\*\s*0\.75\)/g,
    "const __sRect = canvasContainer.getBoundingClientRect(); const __relX = e.clientX - __sRect.left; touchStartX = e.clientX; const halfW = (__stageEl.clientWidth || window.innerWidth) / 2; if (__relX < halfW * 0.75)"
  );
  code = code.replace(
    /else\s+if\s*\(e\.clientX\s*>\s*halfW\s*\*\s*1\.25\)/g,
    "else if ((e.clientX - canvasContainer.getBoundingClientRect().left) > halfW * 1.25)"
  );

  // Export top-level helper identifiers used by inline onclick/onchange handlers in HTML
  const exportedGlobals = [
    "app",
    "sound",
    "selectChapter",
    "changeFilterMode",
    "closeParticleModal",
    "cycleTimeOfDay",
    "cycleWeather",
    "cycleZoomPreset",
    "resetSelectedSlots",
    "restartFullGame",
    "reviveAtSpot",
    "selectParticle",
    "selectQuestFromList",
    "skipCurrentQuest",
    "speakCurrentQuestion",
    "teleportToQuestTarget",
    "toggleFullScreen",
    "toggleHintBox",
    "toggleModal",
    "toggleVehicleQuick",
    "triggerLocationAction",
  ];

  const exportStatements = exportedGlobals
    .map(
      (name) =>
        `try { if (typeof ${name} !== "undefined") { window.${name} = ${name}; __registerGlobal("${name}", ${name}); } } catch (__e) {}`
    )
    .join("\n");

  return `${code}\n;\n${exportStatements}\n`;
}

async function fetchAndParseGameBundle(gameUrl: string): Promise<ParsedGameBundle> {
  const cleanUrl = gameUrl.split("?")[0];
  const cached = bundleCache.get(cleanUrl);
  if (cached) return cached;

  const response = await fetch(cleanUrl);
  if (!response.ok) {
    throw new Error(`Không thể tải mã nguồn trò chơi (${response.status})`);
  }
  const htmlText = await response.text();
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlText, "text/html");

  const externalStyles: string[] = [];
  doc.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
    const href = link.getAttribute("href");
    if (href) externalStyles.push(href);
  });

  const styles: string[] = [];
  doc.querySelectorAll("style").forEach((styleEl) => {
    if (styleEl.textContent) {
      styles.push(styleEl.textContent);
    }
  });

  const externalScripts: string[] = [];
  const inlineScripts: string[] = [];
  doc.querySelectorAll("script").forEach((scriptEl) => {
    const src = scriptEl.getAttribute("src");
    if (src) {
      externalScripts.push(src);
    } else if (scriptEl.textContent) {
      inlineScripts.push(scriptEl.textContent);
    }
  });
  // Remove script tags from body clone before extracting markup
  doc.body.querySelectorAll("script").forEach((s) => s.remove());

  const bundle: ParsedGameBundle = {
    styles,
    bodyHtml: transformGameBodyHtml(doc.body.innerHTML),
    bodyClass: transformGameBodyHtml(doc.body.className || ""),
    externalStyles,
    externalScripts,
    inlineScripts: inlineScripts.map(transformGameScript),
  };

  bundleCache.set(cleanUrl, bundle);
  return bundle;
}

export default function NativeGameStage({
  gameUrl,
  reloadKey,
  backgroundColor = "#0f172a",
}: NativeGameStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Temporarily suspend root `.dark` class while native game stage is mounted so global
  // lesson dark-mode `!important` overrides in src/index.css never mutate game HUD colors.
  useEffect(() => {
    const rootEl = document.documentElement;
    const hadDarkClass = rootEl.classList.contains("dark");
    if (hadDarkClass) {
      rootEl.classList.remove("dark");
    }
    return () => {
      if (hadDarkClass || rootEl.getAttribute("data-theme") === "dark") {
        rootEl.classList.add("dark");
      }
    };
  }, []);

  useEffect(() => {
    let isDisposed = false;
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const cleanups: Array<() => void> = [];
    const activeRafIds = new Set<number>();
    const activeIntervals = new Set<number>();
    const activeTimeouts = new Set<number>();
    const activeAudioContexts = new Set<AudioContext>();
    const registeredGlobalKeys = new Set<string>();
    const domReadyCallbacks: Array<() => void> = [];
    const resizeListeners = new Set<EventListenerOrEventListenerObject>();

    setLoading(true);
    setError(null);

    const mountNativeGame = async () => {
      try {
        const bundle = await fetchAndParseGameBundle(gameUrl);
        if (isDisposed || !stageRef.current) return;

        // 1. Ensure external fonts & icons (e.g. FontAwesome, Google Fonts)
        bundle.externalStyles.forEach(ensureExternalStylesheet);

        // 2. Load external JS libraries (e.g. Three.js r128)
        for (const scriptSrc of bundle.externalScripts) {
          await loadExternalScriptOnce(scriptSrc);
        }
        if (isDisposed || !stageRef.current) return;

        // 3. Inject scoped <style> tags into head for this game instance
        const scopeClass = "native-game-stage-root";
        bundle.styles.forEach((rawCss) => {
          const styleTag = document.createElement("style");
          styleTag.dataset.nativeGameStyle = "true";
          styleTag.textContent = scopeGameCss(rawCss, scopeClass);
          document.head.appendChild(styleTag);
          cleanups.push(() => styleTag.remove());
        });

        // 4. Mount game DOM directly inside React stage container (Zero <iframe>)
        stageEl.className = `${scopeClass} relative w-full h-full overflow-hidden select-none ${bundle.bodyClass}`;
        stageEl.innerHTML = bundle.bodyHtml;

        // 5. Build controlled native window/document proxies for clean lifecycle teardown
        const realWindow = window as any;
        const realDocument = document;

        const registerGlobal = (key: string, val: any) => {
          realWindow[key] = val;
          registeredGlobalKeys.add(key);
        };

        const scopedRequestAnimationFrame = (cb: FrameRequestCallback): number => {
          if (isDisposed) return 0;
          const id = realWindow.requestAnimationFrame((time: number) => {
            activeRafIds.delete(id);
            if (!isDisposed) {
              try {
                cb(time);
              } catch (err) {
                console.warn("Game loop frame error:", err);
              }
            }
          });
          activeRafIds.add(id);
          return id;
        };

        const scopedCancelAnimationFrame = (id: number) => {
          activeRafIds.delete(id);
          realWindow.cancelAnimationFrame(id);
        };

        const scopedSetInterval = (handler: TimerHandler, timeout?: number, ...args: any[]): number => {
          if (isDisposed) return 0;
          const id = realWindow.setInterval(handler, timeout, ...args);
          activeIntervals.add(id);
          return id;
        };

        const scopedClearInterval = (id?: number) => {
          if (id !== undefined) activeIntervals.delete(id);
          realWindow.clearInterval(id);
        };

        const scopedSetTimeout = (handler: TimerHandler, timeout?: number, ...args: any[]): number => {
          if (isDisposed) return 0;
          const id = realWindow.setTimeout((...cbArgs: any[]) => {
            activeTimeouts.delete(id);
            if (!isDisposed && typeof handler === "function") {
              handler(...cbArgs);
            }
          }, timeout, ...args);
          activeTimeouts.add(id);
          return id;
        };

        const scopedClearTimeout = (id?: number) => {
          if (id !== undefined) activeTimeouts.delete(id);
          realWindow.clearTimeout(id);
        };

        const NativeAudioCtx = realWindow.AudioContext || realWindow.webkitAudioContext;
        const ScopedAudioContext = NativeAudioCtx
          ? function (this: any, ...args: any[]) {
              const ctx: AudioContext = new NativeAudioCtx(...args);
              activeAudioContexts.add(ctx);
              return ctx;
            }
          : undefined;

        const scopedDocument = new Proxy(realDocument, {
          get(target, prop: string | symbol) {
            if (prop === "body") {
              return stageEl;
            }
            if (prop === "documentElement") {
              return stageEl;
            }
            if (prop === "getElementById") {
              return (id: string) => {
                if (!id) return null;
                try {
                  const escaped = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(id) : id;
                  const foundInStage = stageEl.querySelector(`#${escaped}`);
                  if (foundInStage) return foundInStage;
                } catch {}
                return target.getElementById(id);
              };
            }
            if (prop === "querySelector") {
              return (selector: string) => stageEl.querySelector(selector) || target.querySelector(selector);
            }
            if (prop === "querySelectorAll") {
              return (selector: string) => {
                const inStage = stageEl.querySelectorAll(selector);
                return inStage.length > 0 ? inStage : target.querySelectorAll(selector);
              };
            }
            if (prop === "addEventListener") {
              return (type: string, listener: EventListenerOrEventListenerObject, options?: any) => {
                if (type === "DOMContentLoaded") {
                  if (typeof listener === "function") {
                    domReadyCallbacks.push(() => listener(new Event("DOMContentLoaded")));
                  }
                  return;
                }
                target.addEventListener(type, listener, options);
                cleanups.push(() => target.removeEventListener(type, listener, options));
              };
            }
            const value = (target as any)[prop];
            return typeof value === "function" ? value.bind(target) : value;
          },
        });

        let onloadHandler: (() => void) | null = null;

        const scopedWindow: any = new Proxy(realWindow, {
          get(target, prop: string | symbol) {
            if (prop === "innerWidth") return stageEl.clientWidth || target.innerWidth;
            if (prop === "innerHeight") return stageEl.clientHeight || target.innerHeight;
            if (prop === "document") return scopedDocument;
            if (prop === "requestAnimationFrame") return scopedRequestAnimationFrame;
            if (prop === "cancelAnimationFrame") return scopedCancelAnimationFrame;
            if (prop === "setInterval") return scopedSetInterval;
            if (prop === "clearInterval") return scopedClearInterval;
            if (prop === "setTimeout") return scopedSetTimeout;
            if (prop === "clearTimeout") return scopedClearTimeout;
            if (prop === "AudioContext" || prop === "webkitAudioContext") return ScopedAudioContext;
            if (prop === "addEventListener") {
              return (type: string, listener: EventListenerOrEventListenerObject, options?: any) => {
                if (type === "DOMContentLoaded" || type === "load") {
                  if (typeof listener === "function") {
                    domReadyCallbacks.push(() => listener(new Event(type)));
                  }
                  return;
                }
                if (type === "resize") {
                  resizeListeners.add(listener);
                }
                target.addEventListener(type, listener, options);
                cleanups.push(() => {
                  resizeListeners.delete(listener);
                  target.removeEventListener(type, listener, options);
                });
              };
            }
            const value = target[prop];
            return typeof value === "function" ? value.bind(target) : value;
          },
          set(target, prop: string | symbol, value: any) {
            if (prop === "onload" && typeof value === "function") {
              onloadHandler = value;
              return true;
            }
            target[prop] = value;
            if (typeof prop === "string") {
              registeredGlobalKeys.add(prop);
            }
            return true;
          },
        });

        // 6. Execute game inline scripts inside the controlled native React stage scope
        for (const scriptCode of bundle.inlineScripts) {
          const runner = new Function(
            "window",
            "document",
            "__stageEl",
            "__registerGlobal",
            "requestAnimationFrame",
            "cancelAnimationFrame",
            "setInterval",
            "clearInterval",
            "setTimeout",
            "clearTimeout",
            "AudioContext",
            scriptCode
          );

          runner(
            scopedWindow,
            scopedDocument,
            stageEl,
            registerGlobal,
            scopedRequestAnimationFrame,
            scopedCancelAnimationFrame,
            scopedSetInterval,
            scopedClearInterval,
            scopedSetTimeout,
            scopedClearTimeout,
            ScopedAudioContext
          );
        }

        // 7. Trigger DOMContentLoaded and window.onload handlers immediately
        domReadyCallbacks.forEach((cb) => {
          try {
            cb();
          } catch (err) {
            console.warn("Game DOMContentLoaded callback error:", err);
          }
        });

        if (onloadHandler) {
          try {
            (onloadHandler as () => void)();
          } catch (err) {
            console.warn("Game onload callback error:", err);
          }
        }

        // 8. Observe stage container resize so Canvas/Three.js always fits 100% of stage
        if (typeof ResizeObserver !== "undefined") {
          const resizeObserver = new ResizeObserver(() => {
            if (isDisposed) return;
            const evt = new Event("resize");
            resizeListeners.forEach((listener) => {
              try {
                if (typeof listener === "function") {
                  listener(evt);
                } else if (listener && typeof listener.handleEvent === "function") {
                  listener.handleEvent(evt);
                }
              } catch {}
            });
          });
          resizeObserver.observe(stageEl);
          cleanups.push(() => resizeObserver.disconnect());
        }

        setLoading(false);
      } catch (err: any) {
        if (!isDisposed) {
          setError(err?.message || "Đã xảy ra lỗi khi khởi tạo trò chơi.");
          setLoading(false);
        }
      }
    };

    mountNativeGame();

    return () => {
      isDisposed = true;

      // Cancel all animation frames
      activeRafIds.forEach((id) => window.cancelAnimationFrame(id));
      activeRafIds.clear();

      // Clear all intervals & timeouts
      activeIntervals.forEach((id) => window.clearInterval(id));
      activeIntervals.clear();
      activeTimeouts.forEach((id) => window.clearTimeout(id));
      activeTimeouts.clear();

      // Stop any ongoing speech synthesis or WebAudio contexts
      try {
        window.speechSynthesis?.cancel();
      } catch {}

      activeAudioContexts.forEach((ctx) => {
        try {
          if (ctx.state !== "closed") {
            ctx.close().catch(() => {});
          }
        } catch {}
      });
      activeAudioContexts.clear();

      // Remove all registered event listeners & scoped style tags
      cleanups.forEach((fn) => {
        try {
          fn();
        } catch {}
      });

      // Clean up temporary global bindings on window
      registeredGlobalKeys.forEach((key) => {
        try {
          delete (window as any)[key];
        } catch {}
      });
      registeredGlobalKeys.clear();

      // Clear stage DOM
      if (stageEl) {
        stageEl.innerHTML = "";
      }
    };
  }, [gameUrl, reloadKey]);

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        backgroundColor,
        // Establish containing block for all position:fixed elements inside the game
        transform: "translateZ(0)",
      }}
    >
      {/* Native React DOM Stage Container (No <iframe>) */}
      <div ref={stageRef} className="native-game-stage-root relative w-full h-full overflow-hidden" />

      {/* Loading Overlay */}
      {loading && (
        <div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-3 text-amber-200"
          style={{ backgroundColor }}
        >
          <Loader2 className="w-9 h-9 animate-spin text-amber-400" />
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase">
            Đang khởi tạo trò chơi trực tiếp...
          </p>
        </div>
      )}

      {/* Error Fallback */}
      {error && (
        <div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-4 p-6 text-center"
          style={{ backgroundColor }}
        >
          <p className="text-sm sm:text-base font-bold text-rose-300">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-black text-xs uppercase cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Tải lại
          </button>
        </div>
      )}
    </div>
  );
}
