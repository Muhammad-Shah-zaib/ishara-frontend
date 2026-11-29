import type { RouteRecordRaw } from 'vue-router'

export const authRoutes: RouteRecordRaw[] = [
  {
    path: 'login',
    name: 'login',
    component: () => import('./views/LoginView.vue'),
  },
  {
    // The link in the verification email points here.
    path: 'verify-email',
    name: 'verify-email',
    component: () => import('./views/VerifyEmailView.vue'),
  },
]
