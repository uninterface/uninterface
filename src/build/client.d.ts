declare module '*.svg?ui-icon' {
  import type { Component } from 'vue'
  const icon: Component
  export default icon
}

declare module '*.typography.json?ui-typography' {}
