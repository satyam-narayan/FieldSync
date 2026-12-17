import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { AppState } from 'react-native';
import { useNetwork } from '@/context/NetworkContext';
import { createVisit } from '@/services/api/visits';
import { ErrorToast } from '@/services/toast';
import i18n from '@/i18n';
import {
  afterUpload,
  loadVisits,
  nextPending,
  subscribeVisits,
  writeVisit,
  type Visit,
} from '@/storage/visits';

type SyncState = {
  pending: number;
  sending?: string;
  retry: () => void;
  retryVisit: (id: string) => void;
};

const VisitSyncContext = createContext<SyncState | null>(null);

const useSyncEngine = (): SyncState => {
  const { isConnected, isHydrated } = useNetwork();
  const [blocked, setBlocked] = useState(false);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [sending, setSending] = useState<string>();
  const uploading = useRef(false);

  const reload = useCallback(() => {
    setVisits(loadVisits());
  }, []);

  useEffect(() => {
    reload();
    return subscribeVisits(reload);
  }, [reload]);

  const makeEligible = useCallback(
    (id?: string) => {
      setBlocked(false);
      loadVisits().forEach(row => {
        if (!row.synced && row.retryAt && (id === undefined || row.id === id)) {
          writeVisit({ ...row, retryAt: 0 });
        }
      });
    },
    [],
  );

  const retry = useCallback(() => makeEligible(), [makeEligible]);
  const retryVisit = useCallback(
    (id: string) => makeEligible(id),
    [makeEligible],
  );
  const enabled = isHydrated && isConnected;
  const previouslyEnabled = useRef<boolean | undefined>(undefined);

  useEffect(() => {
    if (!isHydrated) return;
    if (enabled && previouslyEnabled.current === false) retry();
    previouslyEnabled.current = enabled;
  }, [enabled, isHydrated, retry]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active' && enabled) retry();
    });
    return () => subscription.remove();
  }, [enabled, retry]);

  const upload = useCallback(async (visit: Visit) => {
    if (uploading.current) return;
    uploading.current = true;
    setSending(visit.id);
    try {
      await createVisit(visit);
      writeVisit(afterUpload(visit, true));
    } catch {
      try {
        writeVisit(afterUpload(visit, false));
      } catch {
        setBlocked(true);
        ErrorToast({ message: i18n.t('sync.error') });
      }
    } finally {
      uploading.current = false;
      setSending(undefined);
    }
  }, []);

  const next = useMemo(() => nextPending(visits), [visits]);

  useEffect(() => {
    if (!enabled || blocked || sending || !next) return;
    const timer = setTimeout(
      () => upload(next),
      Math.max(0, next.retryAt - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [blocked, enabled, next, sending, upload]);

  const pending = useMemo(
    () => visits.filter(visit => !visit.synced).length,
    [visits],
  );

  return {
    pending,
    sending,
    retry,
    retryVisit,
  };
};

export const VisitSyncProvider = ({ children }: { children: ReactNode }) => {
  const value = useSyncEngine();
  return (
    <VisitSyncContext.Provider value={value}>{children}</VisitSyncContext.Provider>
  );
};

export const useSyncVisits = () => {
  const context = useContext(VisitSyncContext);
  if (!context) throw new Error('VisitSyncProvider is missing');
  return context;
};
