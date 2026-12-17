import { nanoid } from 'nanoid/non-secure';
import { getDb, queryRows } from './db';

export type VisitInput = { shop: string; outcome: string; note: string };
export type Visit = VisitInput & {
  id: string;
  createdAt: number;
  synced: boolean;
  attempts: number;
  retryAt: number;
};
export type ServerVisit = VisitInput & {
  id: string;
  createdAt: number;
};

type VisitRow = {
  id: string;
  shop: string;
  outcome: string;
  note: string;
  createdAt: number;
  synced: number;
  attempts: number;
  retryAt: number;
};

const listeners = new Set<() => void>();

const toVisit = (row: VisitRow): Visit => ({
  id: row.id,
  shop: row.shop,
  outcome: row.outcome,
  note: row.note,
  createdAt: row.createdAt,
  synced: row.synced === 1,
  attempts: row.attempts,
  retryAt: row.retryAt,
});

export const subscribeVisits = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const emitVisits = () => listeners.forEach(listener => listener());

export const loadVisits = (): Visit[] =>
  queryRows<VisitRow>(
    'SELECT id, shop, outcome, note, createdAt, synced, attempts, retryAt FROM visits ORDER BY createdAt DESC',
  ).map(toVisit);

export const getVisit = (id: string) => {
  const row = queryRows<VisitRow>(
    'SELECT id, shop, outcome, note, createdAt, synced, attempts, retryAt FROM visits WHERE id = ?',
    [id],
  )[0];
  return row ? toVisit(row) : undefined;
};

export const newVisit = (input: VisitInput): Visit => {
  const shop = input.shop.trim();
  if (!shop || !input.outcome) throw new Error('Missing visit details');
  return {
    shop,
    outcome: input.outcome,
    note: input.note.trim(),
    id: nanoid(),
    createdAt: Date.now(),
    synced: false,
    attempts: 0,
    retryAt: 0,
  };
};

export const writeVisit = (visit: Visit) => {
  getDb().execute(
    `INSERT INTO visits (id, shop, outcome, note, createdAt, synced, attempts, retryAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       shop = excluded.shop,
       outcome = excluded.outcome,
       note = excluded.note,
       createdAt = excluded.createdAt,
       synced = excluded.synced,
       attempts = excluded.attempts,
       retryAt = excluded.retryAt`,
    [
      visit.id,
      visit.shop,
      visit.outcome,
      visit.note,
      visit.createdAt,
      visit.synced ? 1 : 0,
      visit.attempts,
      visit.retryAt,
    ],
  );
  emitVisits();
};

export const saveVisit = (input: VisitInput) => {
  const visit = newVisit(input);
  writeVisit(visit);
  return visit;
};

export const mergeServerVisits = (rows: ServerVisit[]) => {
  rows.forEach(row => {
    const local = getVisit(row.id);
    if (local && !local.synced) return;
    writeVisit(asSyncedVisit(row));
  });
};

export const afterUpload = (visit: Visit, success: boolean): Visit => {
  if (success) return { ...visit, synced: true, retryAt: 0 };
  const delay = Math.min(300000, 4000 * 2 ** visit.attempts);
  return {
    ...visit,
    attempts: visit.attempts + 1,
    retryAt: Date.now() + delay,
  };
};

export const nextPending = (visits: Visit[]) => {
  let next: Visit | undefined;
  for (const visit of visits) {
    if (!visit.synced && (!next || visit.retryAt <= next.retryAt)) next = visit;
  }
  return next;
};

export const asSyncedVisit = (visit: ServerVisit): Visit => ({
  ...visit,
  synced: true,
  attempts: 0,
  retryAt: 0,
});
