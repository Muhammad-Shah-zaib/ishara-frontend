import type { RouteRecordRaw } from 'vue-router'

export const translateRoutes: RouteRecordRaw[] = [
  {
    path: 'translate',
    name: 'translate',
    meta: { requiresAuth: true },
    component: () => import('./views/TranslateView/TranslateView.vue'),
  },
]
