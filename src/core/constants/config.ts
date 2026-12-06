import type { ToasterProps } from 'vue-sonner'

/** App-wide settings in one place. Add new groups here as they come up. */
export const APP_CONFIG = {
  toast: {
    position: 'top-right',
    duration: 4000, // ms
  },
  button: {
    // BaseButton waits this long after a click before acting, so its ripple can be seen.
    clickDelay: 180, // ms
  },
} as const satisfies {
  toast: { position: ToasterProps['position']; duration: number }
  button: { clickDelay: number }
}
