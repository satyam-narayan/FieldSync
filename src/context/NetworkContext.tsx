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
import NetInfo from '@react-native-community/netinfo';
import i18n from '@/i18n';
import { setOnline } from '@/services/network/online';
import { OfflineToast } from '@/services/toast';

type NetworkState = {
  isConnected: boolean;
  isOffline: boolean;
  isHydrated: boolean;
  setDevOnline: (online: boolean) => void;
};
const NetworkContext = createContext<NetworkState | null>(null);

const announceOffline = () => {
  OfflineToast({ message: i18n.t('network.unavailableMessage') });
};

export const NetworkProvider = ({ children }: { children: ReactNode }) => {
  const [connected, setConnected] = useState<boolean>();
  const [forced, setForced] = useState<boolean>();
  const forcedRef = useRef<boolean | undefined>(undefined);
  useEffect(() => {
    let previous: boolean | undefined;
    return NetInfo.addEventListener(state => {
      const online =
        state.isConnected === true && state.isInternetReachable !== false;
      if (previous === online) return;
      previous = online;
      setConnected(online);
      if (forcedRef.current !== undefined) return;
      setOnline(online);
      if (!online) announceOffline();
    });
  }, []);
  const setDevOnline = useCallback((online: boolean) => {
    if (!__DEV__) return;
    forcedRef.current = online;
    setForced(online);
    setOnline(online);
    if (!online) announceOffline();
  }, []);
  const value = useMemo(() => {
    const online =
      __DEV__ && forced !== undefined ? forced : connected === true;
    return {
      isConnected: online,
      isOffline: connected !== undefined && !online,
      isHydrated: connected !== undefined,
      setDevOnline,
    };
  }, [connected, forced, setDevOnline]);
  return (
    <NetworkContext.Provider value={value}>{children}</NetworkContext.Provider>
  );
};

export const useNetwork = () => {
  const context = useContext(NetworkContext);
  if (!context) throw new Error('NetworkProvider is missing');
  return context;
};
