import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { createAppI18n } from './i18n';
import { router } from './router';
import { localStoragePersist } from './stores/persist';
import { useAuthStore } from './stores/auth';
import { usePreferencesStore } from './stores/preferences';
import './style.css';

const pinia = createPinia();
pinia.use(localStoragePersist);

const app = createApp(App);

app.use(pinia);

const preferences = usePreferencesStore();
const auth = useAuthStore();
const i18n = createAppI18n(preferences.locale);

app.config.globalProperties.$auth = auth;
app.use(i18n);
app.use(router);
app.mount('#app');
