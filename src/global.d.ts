declare const MACRO: {
  VERSION: string
  BUILD_TIME: string
  PACKAGE_URL: string
  FEEDBACK_CHANNEL: string
  ISSUES_EXPLAINER: string
  VERSION_CHANGELOG: string
}

declare module 'bun:bundle' {
  export function feature(name: string): boolean
}

declare module 'bun:ffi' {
  const ffi: any
  export = ffi
}

declare module 'react/compiler-runtime' {
  export const c: (...args: any[]) => any
}

declare module '*.md' {
  const content: string
  export default content
}
