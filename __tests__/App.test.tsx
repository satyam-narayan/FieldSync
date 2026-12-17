import {
  afterUpload,
  loadVisits,
  newVisit,
  nextPending,
  saveVisit,
  writeVisit,
} from '../src/storage/visits';
import { createVisit, getVisits } from '../src/services/api/visits';
import { simulateVisitFailure } from '../src/services/api/mock/mockAdapter';
import { apiClient } from '../src/services/api/axios';
import { setOnline } from '../src/services/network/online';
import { resetDb } from '../src/storage/db';
import { resetAllDatabases } from 'react-native-nitro-sqlite/mock';

jest.mock('react-native-nitro-sqlite', () =>
  jest.requireActual('react-native-nitro-sqlite/mock'),
);
jest.mock('../src/storage/mmkvAdapter', () => ({
  createMMKVInstance: () => {
    const data = new Map<string, string>();
    return {
      set: (key: string, value: string) => data.set(key, value),
      getString: (key: string) => data.get(key),
      getAllKeys: () => Array.from(data.keys()),
      remove: (key: string) => data.delete(key),
    };
  },
}));
jest.mock('../src/services/api/axios', () =>
  jest.requireActual('../src/services/api/axios/axios.instance'),
);

const input = {
  shop: '  Maple Market ',
  outcome: 'Order placed',
  note: 'Friday',
};

beforeEach(() => {
  setOnline(true);
});

afterEach(() => {
  resetDb();
  resetAllDatabases();
  jest.restoreAllMocks();
});

test('local writes survive reloading the phone store and reject blank shops', () => {
  const visit = saveVisit(input);
  expect(loadVisits()).toContainEqual({
    ...visit,
    shop: 'Maple Market',
    synced: false,
  });
  expect(() => newVisit({ ...input, shop: ' ' })).toThrow();
});

test('retry state survives a restart and does not block fresh work', () => {
  jest.spyOn(Date, 'now').mockReturnValue(1000);
  const visit = newVisit(input);
  const failed = afterUpload(visit, false);
  writeVisit(failed);
  const restored = loadVisits().find(row => row.id === visit.id)!;
  expect(restored.retryAt).toBe(5000);
  expect(afterUpload(restored, false).retryAt).toBe(9000);
  expect(afterUpload({ ...restored, attempts: 10 }, false).retryAt).toBe(
    301000,
  );
  const fresh = newVisit(input);
  expect(nextPending([fresh, restored])).toBe(fresh);
  expect(nextPending([afterUpload(restored, true)])).toBeUndefined();
});

test('a failed mock upload can be retried with the same idempotency key', async () => {
  const post = jest.spyOn(apiClient, 'post');
  const visit = newVisit(input);
  simulateVisitFailure();
  await expect(createVisit(visit)).rejects.toThrow('Simulated timeout');
  await expect(createVisit(afterUpload(visit, false))).resolves.toEqual({
    id: visit.id,
  });
  expect(post.mock.calls[0]).toEqual(post.mock.calls[1]);
  expect(post.mock.calls[0][2]?.headers?.['Idempotency-Key']).toBe(visit.id);
  await expect(getVisits()).resolves.toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        id: visit.id,
        shop: 'Maple Market',
        synced: true,
      }),
    ]),
  );
});

test('a different receipt never marks a visit synced', async () => {
  jest.spyOn(apiClient, 'post').mockResolvedValueOnce({
    data: { result: true, payload: { id: 'other' } },
  });
  await expect(createVisit(newVisit(input))).rejects.toThrow('acknowledgement');
});
