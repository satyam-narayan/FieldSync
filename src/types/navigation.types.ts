import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AppStackParamList = {
  Home: { savedId: string } | undefined;
  LogVisit: undefined;
};
export type AppStackScreenProps<Name extends keyof AppStackParamList> =
  NativeStackScreenProps<AppStackParamList, Name>;
