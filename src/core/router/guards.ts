import type { RouteLocationNormalized, RouteLocationRaw } from 'vue-router'
import { useSessionStore } from '@/core/stores/sessionStore'

declare module 'vue-router' {
  interface RouteMeta {
    /** Only logged-in users may open this page; guests are sent to /login. */
    requiresAuth?: boolean
    /** Only guests may open this page (e.g. /login); logged-in users are sent to /translate. */
    guestOnly?: boolean
  }
}

/**
 * Runs before every navigation. Waits for the first session check, so a logged-in user who
 * reloads /translate is not bounced to /login while `/auth/me` is still in flight.
 */
export async function authGuard(to: RouteLocationNormalized): Promise<RouteLocationRaw | true> {
  const session = useSessionStore()
  await session.init()

  if (to.meta.requiresAuth && !session.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && session.isAuthenticated) {
    return { name: 'translate' }
  }
  return true
}
