import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError, apiRequest } from '../client'

const json = (status: number, body: unknown) =>
  new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })

function mockFetch(...responses: Response[]) {
  const fetchMock = vi.fn()
  responses.forEach((response) => fetchMock.mockResolvedValueOnce(response))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('apiRequest', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('sends cookies and a JSON body', async () => {
    const fetchMock = mockFetch(json(200, { ok: true }))

    await apiRequest('/auth/login', { method: 'POST', body: { email: 'a@b.c' } })

    const [, init] = fetchMock.mock.calls[0]!
    expect(init.credentials).toBe('include')
    expect(init.body).toBe('{"email":"a@b.c"}')
  })

  it('refreshes once on a 401 and retries the request', async () => {
    const fetchMock = mockFetch(
      json(401, { detail: { code: 'not_authenticated', message: 'Log in.' } }),
      json(200, {}),
      json(200, { id: '1' }),
    )

    await expect(apiRequest('/auth/me')).resolves.toEqual({ id: '1' })
    expect(fetchMock.mock.calls.map(([url]) => new URL(url).pathname)).toEqual([
      '/auth/me',
      '/auth/refresh',
      '/auth/me',
    ])
  })

  it('does not refresh when login itself answers 401', async () => {
    const fetchMock = mockFetch(
      json(401, { detail: { code: 'invalid_credentials', message: 'Invalid email or password.' } }),
    )

    await expect(apiRequest('/auth/login', { method: 'POST', body: {} })).rejects.toMatchObject({
      status: 401,
      code: 'invalid_credentials',
      message: 'Invalid email or password.',
    })
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('turns a failed fetch into a network_error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))

    const request = apiRequest('/auth/me')

    await expect(request).rejects.toBeInstanceOf(ApiError)
    await expect(request).rejects.toMatchObject({ code: 'network_error' })
  })
})
