import type en from '@/i18n/locales/en.json';
import type { IconName } from '@/assets/icons';

// Keep the wire values stable so visits saved in earlier releases translate too.
export const outcomes: Record<
  string,
  { key: `outcomes.${keyof typeof en.outcomes}`; icon: IconName }
> = {
  'Order placed': { key: 'outcomes.order', icon: 'visitBag' },
  'Follow up': { key: 'outcomes.follow', icon: 'visitFollowUp' },
  'No order': { key: 'outcomes.none', icon: 'visitNoOrder' },
  'Shop closed': { key: 'outcomes.closed', icon: 'visitClosed' },
};
