import { useEffect, useState } from 'react';

export default function Toast({ message, onDismiss }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const t = setTimeout(() => {
        setVisible(false);
        setTimeout(() => onDismiss?.(), 300);
      }, 3700);
      return () => clearTimeout(t);
    } else {
      setVisible(false);
    }
  }, [message, onDismiss]);

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2
        bg-red-500/15 backdrop-blur-xl border border-red-500/30 rounded-full px-6 py-3
        transition-all duration-300 max-w-[90vw]
        ${visible ? 'translate-y-0 opacity-100' : 'translate-y-[120px] opacity-0'}`}
    >
      <span className="text-lg">⚠️</span>
      <span className="text-red-400 text-sm whitespace-nowrap overflow-hidden text-ellipsis">
        {message}
      </span>
    </div>
  );
}
