/**
 * Fetch wrapper for the Raabta AI API.
 *
 * Auth lives in httpOnly cookies the browser sends itself (`credentials: 'include'`), so no token
 * is ever handled here. When a request answers 401, the client refreshes once and retries it.
 */

export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:3500'

/** Error codes the backend sends in `detail.code`, plus `network_error` for no answer at all. */
export class ApiError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
}

// Routes where a 401 means "wrong input", not "access token expired".
const NO_REFRESH = ['/auth/login', '/auth/refresh', '/auth/logout']

// Shared, so several requests failing at once trigger a single refresh.
let refreshing: Promise<boolean> | null = null

function refreshSession(): Promise<boolean> {
  refreshing ??= send('/auth/refresh', { method: 'POST' })
    .then((response) => response.ok)
    .catch(() => false)
    .finally(() => {
      refreshing = null
    })
  return refreshing
}

function send(path: string, { method = 'GET', body }: RequestOptions): Promise<Response> {
  return fetch(`${API_URL}${path}`, {
    method,
    credentials: 'include',
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

async function toApiError(response: Response): Promise<ApiError> {
  const data = await response.json().catch(() => null)
  const detail = data?.detail
  if (detail && typeof detail === 'object' && 'code' in detail) {
    return new ApiError(response.status, detail.code, detail.message)
  }
  if (Array.isArray(detail)) {
    // FastAPI validation errors: a list of { loc, msg }.
    return new ApiError(response.status, 'validation_error', detail.map((e) => e.msg).join(' '))
  }
  return new ApiError(response.status, 'unknown_error', 'Something went wrong. Try again.')
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  let response: Response
  try {
    response = await send(path, options)
    if (response.status === 401 && !NO_REFRESH.includes(path) && (await refreshSession())) {
      response = await send(path, options)
    }
  } catch {
    throw new ApiError(0, 'network_error', 'Could not reach the server. Check your connection.')
  }

  if (!response.ok) throw await toApiError(response)
  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}
