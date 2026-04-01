// @ts-nocheck
export function createStub(label) {
  return new Proxy(
    function stub() {
      throw new Error(`[stub] ${label} is not implemented in this reconstructed checkout.`)
    },
    {
      get(_target, prop) {
        if (prop === '__esModule') return true
        if (prop === 'default') return createStub(label)
        if (prop === 'then') return undefined
        return createStub(`${label}.${String(prop)}`)
      },
      apply() {
        throw new Error(`[stub] ${label} is not implemented in this reconstructed checkout.`)
      },
      construct() {
        throw new Error(`[stub] ${label} is not implemented in this reconstructed checkout.`)
      }
    }
  )
}
