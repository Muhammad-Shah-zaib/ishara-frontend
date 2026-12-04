/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** The backend, e.g. http://localhost:3500. */
  readonly VITE_API_URL?: string
  /** "true" turns on console logs (core/utils/logger.ts). Leave unset in production. */
  readonly VITE_ENABLE_LOGS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
