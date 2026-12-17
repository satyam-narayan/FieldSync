import { getDb, queryRows } from '@/storage/db';
import type { ServerVisit } from '@/storage/visits';

type MockRow = ServerVisit;

export const readMockVisits = (): ServerVisit[] =>
  queryRows<MockRow>(
    'SELECT id, shop, outcome, note, createdAt FROM mock_visits ORDER BY createdAt DESC',
  );

export const upsertMockVisit = (visit: ServerVisit) => {
  getDb().execute(
    `INSERT INTO mock_visits (id, shop, outcome, note, createdAt)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       shop = excluded.shop,
       outcome = excluded.outcome,
       note = excluded.note,
       createdAt = excluded.createdAt`,
    [visit.id, visit.shop, visit.outcome, visit.note, visit.createdAt],
  );
};

export const seedMockVisits = (visits: ServerVisit[]) => {
  visits.forEach(visit => {
    const existing = queryRows<MockRow>(
      'SELECT id FROM mock_visits WHERE id = ?',
      [visit.id],
    );
    if (!existing.length) upsertMockVisit(visit);
  });
};
