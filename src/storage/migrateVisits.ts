import { createMMKVInstance } from '@/storage/mmkvAdapter';
import { seedMockVisits } from '@/services/api/mock/mockStore';
import {
  asSyncedVisit,
  getVisit,
  writeVisit,
  type ServerVisit,
  type Visit,
} from '@/storage/visits';

const queue = createMMKVInstance('field-visits-queue');
const legacy = createMMKVInstance('field-visits-v1');
const mock = createMMKVInstance('field-mock-visits');
const cache = createMMKVInstance('field-query-cache');

const readVisits = (storage: ReturnType<typeof createMMKVInstance>) =>
  storage.getAllKeys().flatMap(id => {
    try {
      const visit = JSON.parse(storage.getString(id) ?? 'null') as Visit | null;
      return visit?.id === id ? [visit] : [];
    } catch {
      return [];
    }
  });

const importVisit = (visit: Visit) => {
  if (!getVisit(visit.id)) writeVisit(visit);
};

export const migrateLegacyVisits = () => {
  readVisits(legacy).forEach(visit =>
    importVisit(visit.synced ? asSyncedVisit(visit) : visit),
  );
  readVisits(queue).forEach(importVisit);

  const mockRows = mock.getAllKeys().flatMap(id => {
    try {
      const visit = JSON.parse(mock.getString(id) ?? 'null') as ServerVisit | null;
      return visit?.id === id ? [visit] : [];
    } catch {
      return [];
    }
  });
  seedMockVisits(mockRows);
  seedMockVisits(
    readVisits(legacy)
      .filter(visit => visit.synced)
      .map(visit => ({
        id: visit.id,
        shop: visit.shop,
        outcome: visit.outcome,
        note: visit.note,
        createdAt: visit.createdAt,
      })),
  );

  legacy.getAllKeys().forEach(id => legacy.remove(id));
  queue.getAllKeys().forEach(id => queue.remove(id));
  mock.getAllKeys().forEach(id => mock.remove(id));
  cache.getAllKeys().forEach(id => cache.remove(id));
};
