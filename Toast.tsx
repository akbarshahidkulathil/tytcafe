import { ArrowRight, Check } from "lucide-react";

export type ToastData = {
  id: number;
  message: string;
};

type ToastProps = {
  toast: ToastData | null;
  onView: () => void;
};

export default function Toast({ toast, onView }: ToastProps) {
  return (
    <div
      className="pointer-events-none fixed bottom-[calc(5.2rem+env(safe-area-inset-bottom))] left-1/2 z-[60] w-[calc(100%-2.5rem)] max-w-[380px] -translate-x-1/2 lg:bottom-5"
      aria-live="polite"
      role="status"
    >
      {toast && (
        <div
          key={toast.id}
          className="animate-toast pointer-events-auto flex items-center gap-3 rounded-full border border-cream-50/15 bg-cocoa-950 py-2 pl-2 pr-2.5 text-cream-50 shadow-2xl"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-400 text-cocoa-950">
            <Check size={15} strokeWidth={3} />
          </span>
          <p className="min-w-0 flex-1 truncate text-[11px] font-medium">{toast.message}</p>
          <button
            type="button"
            onClick={onView}
            className="flex shrink-0 items-center gap-1 rounded-full bg-cream-50/10 px-3 py-2 text-[10px] font-semibold transition-colors hover:bg-cream-50 hover:text-cocoa-950"
          >
            View tray
            <ArrowRight size={11} />
          </button>
        </div>
      )}
    </div>
  );
}
