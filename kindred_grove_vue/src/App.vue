<template>
  <div v-cloak>
    <div v-if="auth.isLoggedIn" class="layout-container">
      <nav class="sidebar" :class="{ 'mobile-open': mobileNavOpen }">
        <div class="sidebar-header">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd-K7crc1M3aWGYZ_dfAJUJ6hM9x7mE1mply8mD8QPcI9_td2uUculePPgocwO65C5eRfvB3RFvJ2jL5Kg20UQuCueoIsl3_mGpro-HQlo17oARRBEFCdyX46jQDKZI3x3VMxicYaei-gyzJ9w0YWtMyGMtHuHadvuIqiA08eOQ_-N5XAC8CKSzhIWI4P9GeH33s7yDsDzZdZHV-7W5UbW-SakXZwgPc-FCOmTqegebudPGoK6AxZfx-sdg-dfscKWPRCM-ge7PqM"
            alt="Admin Logo"
            class="brand-logo"
          />
          <div class="brand-text">
            <h1>{{ $t('nav.title') }}</h1>
            <p>{{ $t('nav.subtitle') }}</p>
          </div>
        </div>

        <button class="btn-primary btn-new" @click="toggleLocale">
          <span class="material-symbols-outlined icon-sm">translate</span> {{ currentLangLabel }}
        </button>

        <div class="nav-links">
          <router-link v-if="['admin', 'staff'].includes(auth.role)" to="/" class="nav-item" active-class="active">
            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1">dashboard</span>
            <span>{{ $t('nav.dashboard') }}</span>
          </router-link>
          <router-link to="/registry" class="nav-item" active-class="active">
            <span class="material-symbols-outlined">pets</span>
            <span>{{ $t('nav.registry') }}</span>
          </router-link>
          <router-link v-if="auth.role !== 'guest'" to="/volunteer" class="nav-item" active-class="active">
            <span class="material-symbols-outlined">calendar_today</span>
            <span>{{ $t('nav.volunteer') }}</span>
          </router-link>
          <router-link to="/marketplace" class="nav-item" active-class="active">
            <span class="material-symbols-outlined">volunteer_activism</span>
            <span>{{ $t('nav.wishlist') }}</span>
          </router-link>
          <router-link v-if="auth.role !== 'volunteer'" to="/booking" class="nav-item" active-class="active">
            <span class="material-symbols-outlined">event_note</span>
            <span>{{ $t('nav.bookings') }}</span>
          </router-link>
        </div>

        <div class="nav-footer">
          <router-link v-if="auth.role === 'admin'" to="/settings" class="nav-item" active-class="active">
            <span class="material-symbols-outlined">settings</span>
            <span>{{ $t('nav.settings') }}</span>
          </router-link>
          <a href="#" class="nav-item" style="color: var(--tertiary)" @click.prevent="logout">
            <span class="material-symbols-outlined">logout</span>
            <span>{{ $t('nav.logout') }}</span>
          </a>
        </div>
      </nav>

      <header class="mobile-header">
        <h1>{{ $t('nav.title') }}</h1>
        <div class="flex items-center gap-2">
          <button class="menu-btn" style="margin-right: 8px" @click="toggleLocale">
            <span class="material-symbols-outlined">translate</span>
          </button>
          <button class="menu-btn" @click="mobileNavOpen = !mobileNavOpen">
            <span class="material-symbols-outlined">{{ mobileNavOpen ? 'close' : 'menu' }}</span>
          </button>
        </div>
      </header>

      <main class="main-content" @click="mobileNavOpen = false">
        <router-view />
      </main>

      <nav class="mobile-bottom-nav">
        <router-link
          v-if="['admin', 'staff'].includes(auth.role)"
          to="/"
          class="mobile-nav-item"
          :class="{ 'active-floating': route.path === '/' }"
        >
          <span
            class="material-symbols-outlined"
            :style="route.path === '/' ? `font-variation-settings: 'FILL' 1;` : ''"
          >
            dashboard
          </span>
        </router-link>
        <router-link to="/registry" class="mobile-nav-item">
          <span class="material-symbols-outlined">pets</span>
        </router-link>
        <router-link v-if="auth.role !== 'guest'" to="/volunteer" class="mobile-nav-item">
          <span class="material-symbols-outlined">event_note</span>
        </router-link>
        <router-link to="/marketplace" class="mobile-nav-item">
          <span class="material-symbols-outlined">volunteer_activism</span>
        </router-link>
      </nav>
    </div>

    <router-view v-else />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from './stores/auth';
import { usePreferencesStore } from './stores/preferences';

const auth = useAuthStore();
const preferences = usePreferencesStore();
const router = useRouter();
const route = useRoute();
const { locale } = useI18n();
const mobileNavOpen = ref(false);

const currentLangLabel = computed(() => (preferences.locale === 'en' ? '中文' : 'EN'));

function toggleLocale() {
  preferences.toggleLocale();
  locale.value = preferences.locale;
}

function login(username: 'admin' | 'staff' | 'volunteer' | 'guest') {
  auth.login(username);
  router.push(['admin', 'staff'].includes(auth.role) ? '/' : '/registry');
}

function logout() {
  auth.logout();
  router.push('/login');
}

watch(
  () => route.path,
  () => {
    mobileNavOpen.value = false;
    window.scrollTo(0, 0);
  }
);

defineExpose({ auth, currentLangLabel, login, logout, toggleLocale });
</script>
