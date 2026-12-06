// The settings sidebar. Each section has its own path: /settings/<id>.

export type SettingsSection = 'account' | 'password'

export const SETTINGS_SECTIONS: { id: SettingsSection; label: string; icon: string }[] = [
  { id: 'account', label: 'Account details', icon: 'mdi:account-outline' },
  { id: 'password', label: 'Password', icon: 'mdi:lock-outline' },
]
