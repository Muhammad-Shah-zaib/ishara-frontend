import { apiRequest } from '@/core/api/client'
import type { User } from '@/core/types/user'

/** Renames the logged-in user and returns the updated user. */
export function updateName(displayName: string) {
  return apiRequest<User>('/users/me', { method: 'PATCH', body: { display_name: displayName } })
}

/**
 * Changes the password. Throws ApiError `wrong_password` if the current one is wrong.
 * Other devices are logged out; this one stays logged in.
 */
export function changePassword(currentPassword: string, newPassword: string) {
  return apiRequest<void>('/users/me/password', {
    method: 'POST',
    body: { current_password: currentPassword, new_password: newPassword },
  })
}
