import i18n from '@/i18n';
import { showToast, type ToastVariant } from './toastStore';

type BaseToastArgs = {
  title?: string;
  message?: string;
  duration?: number;
};

const show = (
  variant: ToastVariant,
  defaultTitle: string,
  { title, message, duration }: BaseToastArgs,
) => {
  const resolvedTitle = title ?? defaultTitle;

  if (!resolvedTitle && !message) {
    __DEV__ && console.warn('[Toast] title or message should be provided');
    return;
  }

  showToast({
    variant,
    title: resolvedTitle,
    message,
    duration,
  });
};

export const ErrorToast = (args: BaseToastArgs) =>
  show('error', i18n.t('common.error'), args);

export const InfoToast = (args: BaseToastArgs) =>
  show('info', i18n.t('common.info'), args);

/** "You're offline" toast with a wifi-off glyph. */
export const OfflineToast = (args: BaseToastArgs) =>
  show('offline', i18n.t('network.unavailableTitle'), args);
