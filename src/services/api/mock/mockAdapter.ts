import { AxiosError, type AxiosAdapter } from 'axios';
import { ENDPOINTS } from '@/constants/endpoint';
import { readMockVisits, upsertMockVisit } from './mockStore';

let failNextVisit = false;
export const simulateVisitFailure = () => {
  if (__DEV__) failNextVisit = true;
};

const readBody = (data: unknown) =>
  typeof data === 'string' ? JSON.parse(data) : data;

const wait = () => new Promise<void>(resolve => setTimeout(resolve, 600));

export const mockAdapter: AxiosAdapter = async config => {
  const method = config.method?.toLowerCase();
  if (config.url !== ENDPOINTS.visits) {
    throw new AxiosError('Unknown mock endpoint', AxiosError.ERR_BAD_REQUEST);
  }

  if (method === 'get') {
    await wait();
    return {
      data: { result: true, payload: readMockVisits() },
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    };
  }

  if (method !== 'post') {
    throw new AxiosError('Unknown mock endpoint', AxiosError.ERR_BAD_REQUEST);
  }

  const shouldFail = __DEV__ && failNextVisit;
  failNextVisit = false;
  await wait();
  if (shouldFail) {
    throw new AxiosError('Simulated timeout', AxiosError.ETIMEDOUT);
  }

  const body = readBody(config.data) as {
    id?: string;
    shop?: string;
    note?: string;
    outcome?: string;
    createdAt?: number;
  };
  if (
    !body?.id ||
    !body.shop ||
    !body.outcome ||
    !Number.isFinite(body.createdAt)
  ) {
    throw new AxiosError('Missing visit details', AxiosError.ERR_BAD_REQUEST);
  }

  upsertMockVisit({
    id: body.id,
    shop: body.shop,
    note: body.note ?? '',
    outcome: body.outcome,
    createdAt: body.createdAt as number,
  });

  return {
    data: { result: true, payload: { id: body.id } },
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  };
};
