import { useEffect, useState } from 'react';

const TOAST_EVENT = 'sp:toast';

interface ToastPayload {
  message: string;
  tone?: 'info' | 'success' | 'error';
}

export function showToast(message: string, tone: ToastPayload['tone'] = 'success') {
  window.dispatchEvent(new CustomEvent<ToastPayload>(TOAST_EVENT, { detail: { message, tone } }));
}

export function Toaster() {
  const [toast, setToast] = useState<(ToastPayload & { id: number }) | null>(null);

  useEffect(() => {
    let timer: number | undefined;
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<ToastPayload>).detail;
      setToast({ ...detail, id: Date.now() });
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setToast(null), 3600);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      window.clearTimeout(timer);
    };
  }, []);

  if (!toast) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-5 z-[70] flex justify-center px-4 sm:bottom-7"
      aria-live="polite"
      role="status"
    >
      <div
        key={toast.id}
        className={
          'pointer-events-auto flex max-w-md items-center gap-3 rounded-md px-4 py-3 text-[13px] font-medium shadow-[0_12px_36px_rgba(41,50,65,0.22)] ' +
          (toast.tone === 'error'
            ? 'bg-[#7f2b20] text-white'
            : toast.tone === 'info'
              ? 'bg-gunmetal text-white'
              : 'bg-yinmn text-white')
        }
      >
        <span aria-hidden="true" className="text-[15px] leading-none">
          {toast.tone === 'error' ? '!' : '✓'}
        </span>
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
