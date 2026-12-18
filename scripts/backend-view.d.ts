// Resolve views against the Core contract even when a parent workspace
// has installed a concrete backend with its own build-time imports.
declare const view: import('vue').Component
export default view
