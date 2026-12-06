import { describe, expect, it } from 'vitest'

// Convention: every component lives in its own folder, next to its spec: Name/Name.vue + Name/Name.spec.ts.
const components = Object.keys(import.meta.glob('./**/*.vue')).filter((path) => !path.endsWith('/App.vue'))
const specs = new Set(Object.keys(import.meta.glob('./**/*.spec.ts')))

describe('component structure', () => {
  it.each(components)('%s sits in its own folder with a spec', (path) => {
    const name = path.split('/').pop()!.replace('.vue', '')

    expect(path.endsWith(`/${name}/${name}.vue`)).toBe(true)
    expect(specs.has(path.replace('.vue', '.spec.ts'))).toBe(true)
  })
})
