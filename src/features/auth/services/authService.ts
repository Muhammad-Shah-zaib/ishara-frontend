import { apiRequest } from '@/core/api/client'

interface Message {
  message: string
}

/** Uses the token from the email link. Throws ApiError `invalid_email_token` if it is bad or used. */
export function verifyEmail(token: string) {
  return apiRequest<Message>('/auth/verify-email', { method: 'POST', body: { token } })
}

/** Sends a new verification link. Answers the same whether or not the account exists. */
export function resendVerification(email: string) {
  return apiRequest<Message>('/auth/resend-verification', { method: 'POST', body: { email } })
}
