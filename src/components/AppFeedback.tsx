import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Info, RefreshCw, X } from "lucide-react";

type ToastType = "info" | "success" | "warning" | "error";

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

interface ConfirmRequest {
  message: string;
  title?: string;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
  resolve: (accepted: boolean) => void;
}

const TOAST_EVENT = "app-feedback-toast";
const CONFIRM_EVENT = "app-feedback-confirm";

export function appToast(message: string, type: ToastType = "info") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, {
      detail: { message, type },
    })
  );
}

export function appConfirm(
  message: string,
  options?: {
    title?: string;
    confirmText?: string;
    cancelText?: string;
    destructive?: boolean;
  }
): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  return new Promise<boolean>((resolve) => {
    window.dispatchEvent(
      new CustomEvent(CONFIRM_EVENT, {
        detail: {
          message,
          title: options?.title,
          confirmText: options?.confirmText,
          cancelText: options?.cancelText,
          destructive: options?.destructive,
          resolve,
        },
      })
    );
  });
}

export function AppFeedbackHost() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [confirmQueue, setConfirmQueue] = useState<ConfirmRequest[]>([]);

  useEffect(() => {
    const handleToast = (e: Event) => {
      const custom = e as CustomEvent<{ message: string; type: ToastType }>;
      if (!custom.detail?.message) return;
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, message: custom.detail.message, type: custom.detail.type || "info" }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    };

    const handleConfirm = (e: Event) => {
      const custom = e as CustomEvent<ConfirmRequest>;
      if (!custom.detail?.message) return;
      setConfirmQueue((prev) => [...prev, custom.detail]);
    };

    window.addEventListener(TOAST_EVENT, handleToast);
    window.addEventListener(CONFIRM_EVENT, handleConfirm);
    return () => {
      window.removeEventListener(TOAST_EVENT, handleToast);
      window.removeEventListener(CONFIRM_EVENT, handleConfirm);
    };
  }, []);

  const activeConfirm = confirmQueue[0] || null;

  const closeConfirm = (result: boolean) => {
    if (!activeConfirm) return;
    activeConfirm.resolve(result);
    setConfirmQueue((prev) => prev.slice(1));
  };

  useEffect(() => {
    if (!activeConfirm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeConfirm(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeConfirm]);

  return (
    <>
      {/* Non-blocking Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[90] flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] pointer-events-none"
      >
        {toasts.map((toast) => {
          const styleMap: Record<ToastType, string> = {
            info: "bg-[#FFFDF9] dark:bg-[#1E1928] border-[#D8BA80] dark:border-amber-500/40 text-[#2D241E] dark:text-[#F5EEDB]",
            success: "bg-emerald-50 dark:bg-emerald-950/90 border-emerald-300 dark:border-emerald-500/40 text-emerald-950 dark:text-emerald-100",
            warning: "bg-amber-50 dark:bg-[#2A2013] border-amber-300 dark:border-amber-500/50 text-amber-950 dark:text-amber-100",
            error: "bg-rose-50 dark:bg-rose-950/90 border-rose-300 dark:border-rose-500/50 text-rose-950 dark:text-rose-100",
          };
          const Icon =
            toast.type === "success"
              ? CheckCircle2
              : toast.type === "warning" || toast.type === "error"
              ? AlertCircle
              : Info;
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-start gap-2.5 p-3.5 rounded-2xl border shadow-lg backdrop-blur-md text-xs sm:text-sm font-semibold animate-in fade-in slide-in-from-bottom-2 duration-200 ${styleMap[toast.type]}`}
            >
              <Icon className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
              <p className="flex-1 leading-snug">{toast.message}</p>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="p-0.5 rounded-lg opacity-65 hover:opacity-100 cursor-pointer"
                aria-label="Đóng thông báo"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Custom In-App Confirmation Modal */}
      {activeConfirm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          onClick={() => closeConfirm(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#FFFDF9] dark:bg-[#1A1622] border-2 border-[#E6DAC6] dark:border-[#3A3142] p-6 shadow-2xl space-y-4 text-[#2D241E] dark:text-[#F5EEDB]"
          >
            <div className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-black tracking-tight">
                {activeConfirm.title || "Xác nhận thao tác"}
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4E41] dark:text-[#C7BBA8] leading-relaxed font-medium">
                {activeConfirm.message}
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => closeConfirm(false)}
                className="px-4 py-2 rounded-xl border border-[#E6DAC6] dark:border-[#3A3142] bg-[#FAF4EA] dark:bg-[#241E2D] text-xs sm:text-sm font-bold text-[#4A3F35] dark:text-[#E5E1DA] hover:brightness-95 transition cursor-pointer"
              >
                {activeConfirm.cancelText || "Hủy bỏ"}
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => closeConfirm(true)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black shadow-sm transition cursor-pointer ${
                  activeConfirm.destructive
                    ? "bg-rose-600 hover:bg-rose-700 text-white"
                    : "bg-[#8B261D] hover:bg-[#751E16] dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950"
                }`}
              >
                {activeConfirm.confirmText || "Đồng ý"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function TabChunkFallback({ label = "Đang tải nội dung học tập..." }: { label?: string }) {
  return (
    <div className="w-full min-h-[340px] rounded-[32px] border border-natural-border bg-[#FFFDF9]/80 dark:bg-[#1A1622]/80 p-8 flex flex-col items-center justify-center gap-4 text-center shadow-sm">
      <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
        <RefreshCw className="w-6 h-6 text-[#8B261D] dark:text-amber-400 animate-spin" />
      </div>
      <div className="space-y-1">
        <p className="text-sm font-black text-natural-deep">{label}</p>
        <p className="text-xs text-natural-muted">Đang chuẩn bị học liệu tối ưu cho em...</p>
      </div>
    </div>
  );
}

interface ChunkErrorBoundaryProps {
  children: React.ReactNode;
  onReset?: () => void;
}

interface ChunkErrorBoundaryState {
  hasError: boolean;
}

export class ChunkErrorBoundary extends React.Component<
  ChunkErrorBoundaryProps,
  ChunkErrorBoundaryState
> {
  declare readonly props: Readonly<ChunkErrorBoundaryProps>;
  declare setState: (
    state:
      | ChunkErrorBoundaryState
      | ((prevState: Readonly<ChunkErrorBoundaryState>) => ChunkErrorBoundaryState)
  ) => void;

  state: ChunkErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ChunkErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Module load/render error:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full min-h-[280px] rounded-[32px] border border-rose-200 dark:border-rose-500/30 bg-[#FFFDF9] dark:bg-[#1A1622] p-8 flex flex-col items-center justify-center gap-4 text-center">
          <AlertCircle className="w-8 h-8 text-rose-500" />
          <div className="space-y-1 max-w-md">
            <h3 className="text-base font-black text-natural-deep">Không thể tải phần học liệu này</h3>
            <p className="text-xs text-natural-muted">
              Kết nối mạng vừa bị gián đoạn hoặc phiên bản mới vừa được cập nhật. Em bấm tải lại để tiếp tục nhé!
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                this.props.onReset?.();
              }}
              className="px-5 py-2.5 rounded-xl bg-[#8B261D] dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-black cursor-pointer"
            >
              Thử tải lại
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#241E2D] text-natural-deep text-xs font-bold cursor-pointer"
            >
              Làm mới trang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
