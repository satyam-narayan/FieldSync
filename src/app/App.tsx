import { memo } from 'react';
import { StyleSheet } from 'react-native';
import { AppProviders } from './providers';
import { RootNavigator } from './navigation/root';
import '@/i18n';
import { ToastHost } from '@/services/toast';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const App = () => (
  <GestureHandlerRootView style={styles.root}>
    <AppProviders>
      <RootNavigator />
      <ToastHost />
    </AppProviders>
  </GestureHandlerRootView>
);

const styles = StyleSheet.create({
  root: { flex: 1 },
});

export default memo(App);
