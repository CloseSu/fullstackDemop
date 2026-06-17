import { createI18n } from 'vue-i18n';
import { messages } from './messages';
import type { Locale } from '../stores/preferences';

export function createAppI18n(locale: Locale) {
  return createI18n({
    legacy: false,
    globalInjection: true,
    locale,
    fallbackLocale: 'en',
    messages
  });
}
