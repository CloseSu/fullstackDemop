import { defineStore } from 'pinia';

export type Locale = 'en' | 'zh-TW';

export const usePreferencesStore = defineStore('preferences', {
  state: () => ({
    locale: 'en' as Locale
  }),
  actions: {
    toggleLocale() {
      this.locale = this.locale === 'en' ? 'zh-TW' : 'en';
    }
  }
});
