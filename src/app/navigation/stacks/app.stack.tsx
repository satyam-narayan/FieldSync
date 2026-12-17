import { useTranslation } from 'react-i18next';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppTheme } from '@/context/ThemeContext';
import Home from '@/screens/home';
import LogVisit from '@/screens/logvisit';
import { AppStackParamList } from '@/types';
import { FontFamily } from '@/theme';

const Stack = createNativeStackNavigator<AppStackParamList>();
const hidden = { headerShown: false, statusBarStyle: 'light' } as const;

const AppStack = () => {
  const { color, mode } = useAppTheme();
  const { t } = useTranslation();
  const form = {
    title: t('form.title'),
    headerBackButtonDisplayMode: 'minimal' as const,
    statusBarStyle: mode === 'dark' ? ('light' as const) : ('dark' as const),
  };
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: color.background_muted },
        headerStyle: { backgroundColor: color.background_primary },
        headerTitleStyle: { fontFamily: FontFamily.InterTightSemiBold },
        headerTintColor: color.text_heading,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="Home" component={Home} options={hidden} />
      <Stack.Screen name="LogVisit" component={LogVisit} options={form} />
    </Stack.Navigator>
  );
};

export default AppStack;
