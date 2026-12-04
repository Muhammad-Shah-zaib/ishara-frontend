/**
 * The app's only logger. Silent unless VITE_ENABLE_LOGS=true, so production stays quiet.
 * Vite reads env variables at build time: change it in the environment and rebuild, no code changes.
 *
 *   const log = createLogger('translate')
 *   log.info('connected')   // → [translate] connected
 */

// No `debug`: Chrome hides console.debug unless the console's "Verbose" level is ticked.
type Level = 'info' | 'warn' | 'error'

const isEnabled = () => import.meta.env.VITE_ENABLE_LOGS === 'true'

export function createLogger(scope: string) {
  const write =
    (level: Level) =>
    (...args: unknown[]) => {
      if (isEnabled()) console[level](`[${scope}]`, ...args)
    }

  return { info: write('info'), warn: write('warn'), error: write('error') }
}
