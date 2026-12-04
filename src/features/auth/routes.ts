import type { RouteRecordRaw } from 'vue-router'

export const authRoutes: RouteRecordRaw[] = [
  {
    path: 'login',
    name: 'login',
    meta: { guestOnly: true },
    component: () => import('./views/LoginView.vue'),
  },
  {
    path: 'signup',
    name: 'signup',
    meta: { guestOnly: true },
    component: () => import('./views/SignupView.vue'),
  },
  {
    // The link in the verification email points here.
    path: 'verify-email',
    name: 'verify-email',
    component: () => import('./views/VerifyEmailView.vue'),
  },
]
