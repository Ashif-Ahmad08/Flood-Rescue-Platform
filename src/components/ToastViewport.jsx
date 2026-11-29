// Toast feedback is shared across routes and cleaned up when it expires.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const nextId = useRef(0);

  const showToast = useCallback((message) => {
    setToast({ id: ++nextId.current, message });
  }, []);

  const dismissToast = useCallback((toastId) => {
    setToast((current) => current?.id === toastId ? null : current);
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastMessage toast={toast} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}

// useEffect owns the timer so replacing a toast cancels the previous timeout.
function ToastMessage({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timeoutId = window.setTimeout(() => onDismiss(toast.id), 4200);
    return () => window.clearTimeout(timeoutId);
  }, [toast, onDismiss]);

  if (!toast) return null;
  return <div className="toast-region" role="status" aria-live="polite">{toast.message}</div>;
}

// Consumers get a helpful error if feedback is used outside the provider.
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider.");
  return context;
}
