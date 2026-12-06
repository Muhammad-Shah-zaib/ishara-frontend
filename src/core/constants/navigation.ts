export interface NavLink {
  label: string
  to: string
}

/**
 * Footer links shown to everyone. Home is reached through the logo, and the header and footer
 * add Translate (logged in) or Log in (guest) themselves, based on the session.
 */
export const FOOTER_LINKS: NavLink[] = [
  { label: 'About us', to: '/about' },
  { label: 'FAQ', to: '/home#faq' },
]
