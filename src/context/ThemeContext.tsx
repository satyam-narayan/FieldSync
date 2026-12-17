import { dark, light } from '@/theme';
import { preferences } from '@/storage/preferences';
import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  ReactNode,
  useState,
} from 'react';
import { Appearance } from 'react-native';

type ThemeMode = 'light' | 'dark';
type ThemeContextValue = typeof light & {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};
const ThemeContext = createContext<ThemeContextValue | null>(null);

const initialMode = (): ThemeMode => {
  const saved = preferences.getString('appearance');
  if (saved === 'dark' || saved === 'light') return saved;
  return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, update] = useState(initialMode);
  const setMode = useCallback((next: ThemeMode) => {
    preferences.set('appearance', next);
    update(next);
  }, []);
  const value = useMemo(
    () => ({ ...(mode === 'dark' ? dark : light), mode, setMode }),
    [mode, setMode],
  );
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useAppTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('ThemeProvider is missing');
  return context;
};
