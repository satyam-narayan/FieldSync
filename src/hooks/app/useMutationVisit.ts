import { useCallback } from 'react';
import { saveVisit, type VisitInput } from '@/storage/visits';

export const useMutationVisit = () => {
  const mutate = useCallback((input: VisitInput) => saveVisit(input), []);
  return { mutate };
};
