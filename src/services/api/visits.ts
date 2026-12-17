import { ENDPOINTS } from '@/constants/endpoint';
import {
  asSyncedVisit,
  type ServerVisit,
  type Visit,
} from '@/storage/visits';
import type { ApiResponse } from '@/types';
import { apiClient } from './axios';

export const getVisits = async (): Promise<Visit[]> => {
  const { data } = await apiClient.get<ApiResponse<ServerVisit[]>>(
    ENDPOINTS.visits,
  );
  if (!data.result || !Array.isArray(data.payload))
    throw new Error('Missing visits');
  return data.payload.map(asSyncedVisit);
};

export const createVisit = async ({
  id,
  shop,
  note,
  outcome,
  createdAt,
}: Visit) => {
  const { data } = await apiClient.post<ApiResponse<{ id: string }>>(
    ENDPOINTS.visits,
    { id, shop, note, outcome, createdAt },
    { headers: { 'Idempotency-Key': id } },
  );
  if (!data.result || data.payload?.id !== id)
    throw new Error('Missing visit acknowledgement');
  return data.payload;
};
