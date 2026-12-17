import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { preferences } from '@/storage/preferences';
import { resources } from './resources';

export type Language = 'en' | 'hi';

i18n.use(initReactI18next).init({
  resources,
  lng: preferences.getString('language') === 'hi' ? 'hi' : 'en',
  fallbackLng: 'en',
  supportedLngs: ['en', 'hi'],
  interpolation: { escapeValue: false },
});

export default i18n;
