export const periods = ['all', 'today', 'date', 'week', 'month'] as const;
export type Period = (typeof periods)[number];

// Calendar arithmetic keeps half-open local ranges correct across DST and year changes.
export const bounds = (period: Period, anchor: Date) => {
  if (period === 'all') {
    return {
      start: new Date(-8640000000000000),
      end: new Date(8640000000000000),
    };
  }
  const start = new Date(anchor);
  start.setHours(0, 0, 0, 0);
  if (period === 'week')
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  if (period === 'month') start.setDate(1);
  const end = new Date(start);
  if (period === 'month') end.setMonth(end.getMonth() + 1);
  else end.setDate(end.getDate() + (period === 'week' ? 7 : 1));
  return { start, end };
};

export const shift = (period: Period, anchor: Date, direction: 1 | -1) => {
  const { start, end } = bounds(period, anchor);
  return direction === 1 ? end : new Date(+start - 1);
};

export const periodLabel = (period: Period, anchor: Date, locale: string) => {
  const { start, end } = bounds(period, anchor);
  if (period === 'week') {
    const last = new Date(+end - 1);
    const format = new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    return format.format(start) + ' – ' + format.format(last);
  }
  return new Intl.DateTimeFormat(
    locale,
    period === 'month'
      ? { month: 'long', year: 'numeric' }
      : { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' },
  ).format(start);
};
