import i18next from 'i18next';
import {initReactI18next} from 'react-i18next';

import {tr} from '@/i18n/tr';
import {en} from '@/i18n/en';
import {storage} from '@/lib/storage';

function getInitialLanguage(): string {
  try {
    const settingsRaw = storage.getString('settings-store');
    if (settingsRaw) {
      const parsed = JSON.parse(settingsRaw) as {
        state?: {settings?: {language?: string}};
      };
      const lang = parsed?.state?.settings?.language;
      if (lang === 'en' || lang === 'tr') {
        return lang;
      }
    }
  } catch {
    // fallback to default
  }
  return 'tr';
}

i18next.use(initReactI18next).init({
  resources: {
    tr: {translation: tr},
    en: {translation: en},
  },
  lng: getInitialLanguage(),
  fallbackLng: 'tr',
  interpolation: {
    escapeValue: false,
  },
  compatibilityJSON: 'v4',
});

export default i18next;
