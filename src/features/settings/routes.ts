import type { RouteRecordRaw } from 'vue-router'

export const settingsRoutes: RouteRecordRaw[] = [
  { path: 'settings', redirect: '/settings/account' },
  {
    // Each section has its own path, so the back button steps between them.
    path: 'settings/:section(account|password)',
    name: 'settings',
    meta: { requiresAuth: true },
    component: () => import('./views/SettingsView/SettingsView.vue'),
  },
]
