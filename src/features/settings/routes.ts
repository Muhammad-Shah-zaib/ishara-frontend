import type { RouteRecordRaw } from 'vue-router'

export const settingsRoutes: RouteRecordRaw[] = [
  {
    path: 'settings',
    name: 'settings',
    meta: { requiresAuth: true },
    component: () => import('./views/SettingsView/SettingsView.vue'),
  },
]
