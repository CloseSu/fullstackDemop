import { createRouter, createWebHashHistory } from 'vue-router';
import AdminDashboard from '../components/AdminDashboard';
import AnimalDetails from '../components/AnimalDetails';
import AnimalNew from '../components/AnimalNew';
import AnimalRegistry from '../components/AnimalRegistry';
import DonationMarketplace from '../components/DonationMarketplace';
import InteractionBooking from '../components/InteractionBooking';
import Login from '../components/Login';
import SystemSettings from '../components/SystemSettings';
import VolunteerPortal from '../components/VolunteerPortal';
import { useAuthStore, type UserRole } from '../stores/auth';

declare module 'vue-router' {
  interface RouteMeta {
    public?: boolean;
    roles?: UserRole[];
  }
}

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', component: Login, meta: { public: true } },
    { path: '/', component: AdminDashboard, meta: { roles: ['admin', 'staff'] } },
    { path: '/registry', component: AnimalRegistry, meta: { roles: ['admin', 'staff', 'volunteer', 'guest'] } },
    { path: '/registry/new', component: AnimalNew, meta: { roles: ['admin'] } },
    { path: '/registry/:id', component: AnimalDetails, meta: { roles: ['admin', 'staff', 'volunteer', 'guest'] } },
    { path: '/volunteer', component: VolunteerPortal, meta: { roles: ['admin', 'staff', 'volunteer'] } },
    { path: '/marketplace', component: DonationMarketplace, meta: { roles: ['admin', 'staff', 'volunteer', 'guest'] } },
    { path: '/booking', component: InteractionBooking, meta: { roles: ['admin', 'staff', 'guest'] } },
    { path: '/settings', component: SystemSettings, meta: { roles: ['admin'] } }
  ]
});

router.beforeEach((to) => {
  const auth = useAuthStore();

  if (!to.meta.public && !auth.isLoggedIn) {
    return '/login';
  }

  if (to.path === '/login' && auth.isLoggedIn) {
    return ['admin', 'staff'].includes(auth.role) ? '/' : '/registry';
  }

  if (to.meta.roles && !to.meta.roles.includes(auth.role)) {
    return '/registry';
  }
});
