export type ToastVariant = 'error' | 'info' | 'offline';

export type ToastConfig = {
  variant: ToastVariant;
  title?: string;
  message?: string;
  duration?: number;
};

export type ActiveToast = ToastConfig & { id: number; duration: number };

type Listener = (toast: ActiveToast | null) => void;

const DEFAULT_TOAST_DURATION = 4000;

let current: ActiveToast | null = null;
let nextId = 1;
const listeners = new Set<Listener>();

const emit = () => listeners.forEach(listener => listener(current));

/** Only one toast is shown at a time; a new one replaces the current one. */
export const showToast = (config: ToastConfig) => {
  current = {
    ...config,
    id: nextId++,
    duration: config.duration ?? DEFAULT_TOAST_DURATION,
  };
  emit();
};

/** Pass an id to hide only that toast (ignored if it was already replaced). */
export const hideToast = (id?: number) => {
  if (!current || (id !== undefined && current.id !== id)) {
    return;
  }
  current = null;
  emit();
};

export const subscribeToast = (listener: Listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const getCurrentToast = () => current;
