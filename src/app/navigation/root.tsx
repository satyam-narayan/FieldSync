import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
} from '@react-navigation/native';
import { useAppTheme } from '@/context/ThemeContext';
import AppStack from './stacks/app.stack';

export const RootNavigator = () => {
  const { mode } = useAppTheme();
  return (
    <NavigationContainer theme={mode === 'dark' ? DarkTheme : DefaultTheme}>
      <AppStack />
    </NavigationContainer>
  );
};
