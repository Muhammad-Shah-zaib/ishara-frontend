import { apiRequest } from '@/core/api/client'
import type { User } from '@/core/types/user'

interface Message {
  message: string
}

/** Creates an account. Throws ApiError `email_taken`, or `signup_disabled` if sign-up is closed. */
export function signup(displayName: string, email: string, password: string) {
  return apiRequest<User>('/auth/signup', {
    method: 'POST',
    body: { display_name: displayName, email, password },
  })
}

/** Uses the token from the email link. Throws ApiError `invalid_email_token` if it is bad or used. */
export function verifyEmail(token: string) {
  return apiRequest<Message>('/auth/verify-email', { method: 'POST', body: { token } })
}

/** Sends a new verification link. Answers the same whether or not the account exists. */
export function resendVerification(email: string) {
  return apiRequest<Message>('/auth/resend-verification', { method: 'POST', body: { email } })
}
