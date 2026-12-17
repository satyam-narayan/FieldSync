import { LanguageProvider } from '@/context/LanguageContext';
import { NetworkProvider } from '@/context/NetworkContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { VisitSyncProvider } from '@/hooks/app';
import { migrateLegacyVisits } from '@/storage/migrateVisits';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import React, { ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

migrateLegacyVisits();

export const AppProviders = ({ children }: { children: ReactNode }) => (
  <SafeAreaProvider>
    <ThemeProvider>
      <LanguageProvider>
        <NetworkProvider>
          <VisitSyncProvider>
            <BottomSheetModalProvider>{children}</BottomSheetModalProvider>
          </VisitSyncProvider>
        </NetworkProvider>
      </LanguageProvider>
    </ThemeProvider>
  </SafeAreaProvider>
);
