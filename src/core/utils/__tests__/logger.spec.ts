import { afterEach, describe, expect, it, vi } from 'vitest'
import { createLogger } from '../logger'

describe('createLogger', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it('logs with the scope as a prefix when VITE_ENABLE_LOGS is true', () => {
    vi.stubEnv('VITE_ENABLE_LOGS', 'true')
    const info = vi.spyOn(console, 'info').mockImplementation(() => {})

    createLogger('camera').info('started', 30)

    expect(info).toHaveBeenCalledWith('[camera]', 'started', 30)
  })

  it('stays silent otherwise', () => {
    vi.stubEnv('VITE_ENABLE_LOGS', 'false')
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})

    createLogger('camera').error('failed')

    expect(error).not.toHaveBeenCalled()
  })
})
