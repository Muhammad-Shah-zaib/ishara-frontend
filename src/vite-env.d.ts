/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** The backend, e.g. http://localhost:3500. */
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
