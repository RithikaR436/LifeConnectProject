import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import type { ToastMessage } from '../../types/lifeconnect';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)]"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.tone === 'success'
            ? CheckCircle2
            : toast.tone === 'error'
            ? AlertCircle
            : Info;
        const iconColor =
          toast.tone === 'success'
            ? 'text-[#0369A1]'
            : toast.tone === 'error'
            ? 'text-[#C94534]'
            : 'text-[#5B3CE6]';

        return (
          <div
            key={toast.id}
            className="animate-toast-in flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm text-[#1B1633] shadow-[0_10px_30px_rgba(27,22,51,0.12)] border border-[#DFD8F2]"
          >
            <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} aria-hidden="true" />
            <span className="flex-1 leading-snug">{toast.text}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 text-[#70688B] hover:text-[#1B1633] transition-colors cursor-pointer shrink-0"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
