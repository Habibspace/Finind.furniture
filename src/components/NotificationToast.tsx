import { useEffect } from 'react';
import { Check, X } from 'lucide-react';

interface NotificationToastProps {
  message: string | null;
  onClose: () => void;
}

export default function NotificationToast({
  message,
  onClose,
}: NotificationToastProps) {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-[#1A1A1A] text-white px-5 py-3.5 border-l-2 border-[#D31D21] shadow-2xl flex items-center gap-3">
        <div className="w-5 h-5 rounded-full bg-[#D31D21] text-white flex items-center justify-center shrink-0">
          <Check className="w-3 h-3 stroke-[2.5]" />
        </div>
        <div className="text-xs font-mono tracking-wider">{message}</div>
        <button
          onClick={onClose}
          className="ml-2 text-white/50 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
