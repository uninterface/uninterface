import { readFile } from 'node:fs/promises'
import { createUiTypographyCss } from './typography.mjs'

const query = '?ui-typography'
const prefix = '\0uninterface-typography:'
const suffix = '.css'
const cssId = (path) => `${prefix}${path}${suffix}`

/** Load a JSON typography profile as a Vite CSS module. */
export function createUiTypographyPlugin() {
  return {
    name: 'uninterface-typography',
    enforce: 'pre',
    async resolveId(id, importer) {
      if (!id.endsWith(`.typography.json${query}`)) return
      const name = id.slice(0, -query.length)
      const resolved = await this.resolve(name, importer, { skipSelf: true })
      if (!resolved) this.error(`Cannot resolve typography profile ${name}.`)
      return cssId(resolved.id)
    },
    async load(id) {
      if (!id.startsWith(prefix)) return
      const path = id.slice(prefix.length, -suffix.length)
      this.addWatchFile(path)
      try {
        return createUiTypographyCss(JSON.parse(await readFile(path, 'utf8')))
      } catch (error) {
        this.error(`Typography profile ${path}: ${error.message}`)
      }
    },
    handleHotUpdate({ file, modules, server }) {
      // Vite associates the CSS module with its virtual ID, not its JSON source.
      const stylesheet = server.moduleGraph.getModuleById(cssId(file))
      if (stylesheet) return [...modules, stylesheet]
    },
  }
}
