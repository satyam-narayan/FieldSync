import { useCallback, useEffect, useState } from 'react';
import { useNetwork } from '@/context/NetworkContext';
import { getVisits } from '@/services/api/visits';
import {
  loadVisits,
  mergeServerVisits,
  subscribeVisits,
  type Visit,
} from '@/storage/visits';

export const useGetVisit = () => {
  const { isConnected, isHydrated } = useNetwork();
  const [visits, setVisits] = useState<Visit[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);
  const [isRefetching, setRefetching] = useState(false);

  const reload = useCallback(() => {
    try {
      setVisits(loadVisits());
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const refetch = useCallback(async () => {
    setRefetching(true);
    try {
      if (isConnected) mergeServerVisits(await getVisits());
      reload();
    } catch {
      reload();
      if (!loadVisits().length) setError(true);
    } finally {
      setRefetching(false);
    }
  }, [isConnected, reload]);

  useEffect(() => {
    reload();
    return subscribeVisits(reload);
  }, [reload]);

  useEffect(() => {
    if (isHydrated && isConnected) refetch();
  }, [isConnected, isHydrated, refetch]);

  return { data: visits, isLoading, isError, isRefetching, refetch, reload };
};
