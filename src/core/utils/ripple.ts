const RIPPLE_TARGETS = '.btn, .btn-icon'

/**
 * Adds a click ripple to every `.btn` and `.btn-icon`, through one delegated listener.
 * The ripple styles live in `assets/main.css` (`.ripple`). Returns a function that removes the listener.
 */
export function installRipple(root: Document | HTMLElement = document): () => void {
  const onPointerDown = (event: Event) => {
    const { target, clientX, clientY } = event as PointerEvent
    const button = (target as Element | null)?.closest?.<HTMLElement>(RIPPLE_TARGETS)
    if (!button || button.matches(':disabled, [aria-disabled="true"]')) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const rect = button.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 2
    const ripple = document.createElement('span')
    ripple.className = 'ripple'
    ripple.setAttribute('aria-hidden', 'true')
    ripple.style.width = ripple.style.height = `${size}px`
    ripple.style.left = `${clientX - rect.left - size / 2}px`
    ripple.style.top = `${clientY - rect.top - size / 2}px`
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
    button.appendChild(ripple)
  }

  root.addEventListener('pointerdown', onPointerDown)
  return () => root.removeEventListener('pointerdown', onPointerDown)
}
