import type { Visit } from '@/storage/visits';

const formatters = new Map<string, Intl.DateTimeFormat>();

export const formatVisit = (time: number, locale: string, showDate: boolean) => {
  const key = locale + showDate;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      ...(showDate ? { month: 'short', day: 'numeric' } : {}),
      hour: 'numeric',
      minute: '2-digit',
    });
    formatters.set(key, formatter);
  }
  return formatter.format(time);
};

export const summarizeVisits = (
  visits: Visit[],
  from: number,
  until: number,
  outcome: string,
) => {
  const matches: Visit[] = [];
  let synced = 0;
  let failures = 0;
  for (const visit of visits) {
    if (visit.createdAt < from) break;
    if (visit.createdAt >= until || (outcome && visit.outcome !== outcome))
      continue;
    matches.push(visit);
    if (visit.synced) synced++;
    else if (visit.attempts) failures++;
  }
  return { matches, synced, failures };
};
