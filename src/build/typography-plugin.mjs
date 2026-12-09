import { createHash, randomUUID } from 'node:crypto'
import { existsSync, realpathSync } from 'node:fs'
import {
  mkdir,
  readFile,
  realpath,
  rename,
  rm,
  writeFile,
} from 'node:fs/promises'
import { dirname, resolve, sep } from 'node:path'
import { createUiTypographyCss } from './typography.mjs'

const query = '?ui-typography'
const prefix = '\0uninterface-typography:'
const suffix = '.css'
const cssId = (path) => `${prefix}${path}${suffix}`
const vitePath = (path) => path.split(sep).join('/')

async function readTypographyCss(path) {
  try {
    return createUiTypographyCss(JSON.parse(await readFile(path, 'utf8')))
  } catch (error) {
    throw new Error(`Typography profile ${path}: ${error.message}`, {
      cause: error,
    })
  }
}

async function writePresetCss(profile, stylesheet) {
  const css = await readTypographyCss(profile)
  const temporary = `${stylesheet}.${randomUUID()}.tmp`
  await mkdir(dirname(stylesheet), { recursive: true })
  try {
    await writeFile(temporary, css)
    await rename(temporary, stylesheet)
  } finally {
    await rm(temporary, { force: true })
  }
}

/** Load typography profiles as CSS and optionally regenerate a backend preset in dev. */
export function createUiTypographyPlugin({ livePreset } = {}) {
  let profile
  let stylesheet
  let stylesheetPaths
  let pending = Promise.resolve()

  return {
    name: 'uninterface-typography',
    enforce: 'pre',
    config({ root = '.', cacheDir = 'node_modules/.vite', server }, env) {
      if (!livePreset || env.command !== 'serve' || env.isPreview) return
      const candidate = resolve(
        dirname(resolve(root, livePreset.stylesheet)),
        'font.typography.json',
      )
      if (!existsSync(candidate)) return
      profile = vitePath(realpathSync(candidate))
      // CSS @import reads from disk. A stable alias path also preserves Vite's
      // dependency cache across restarts.
      const name = createHash('sha256').update(profile).digest('hex')
      stylesheet = vitePath(
        resolve(
          root,
          cacheDir,
          'uninterface-typography',
          name,
          String(server?.port ?? 5173),
          'font.css',
        ),
      )
      return {
        resolve: {
          alias: [{ find: livePreset.importId, replacement: stylesheet }],
        },
      }
    },
    async configureServer(server) {
      if (!profile) return
      await writePresetCss(profile, stylesheet)
      // The CSS import resolver may record the real path of a symlinked cache.
      stylesheetPaths = new Set([
        stylesheet,
        vitePath(await realpath(stylesheet)),
      ])
      server.watcher.add(profile)
    },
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
        return await readTypographyCss(path)
      } catch (error) {
        this.error(error)
      }
    },
    hotUpdate: {
      order: 'pre',
      async handler({ file, modules, server }) {
        const graph = this.environment.moduleGraph
        // Vite records direct profile imports under a virtual CSS ID.
        const virtual = graph.getModuleById(cssId(file))
        if (file !== profile && !virtual) return
        // A scanner such as Tailwind can request a full reload for an asset
        // placeholder. Forward actual imports and the CSS consumers instead.
        const consumers = new Set(modules.filter(({ id }) => id != null))
        if (virtual) consumers.add(virtual)
        if (file === profile && stylesheetPaths) {
          if (this.environment.name === 'client') {
            const update = pending.then(() =>
              writePresetCss(profile, stylesheet),
            )
            pending = update.catch(() => {})
            try {
              await update
            } catch (error) {
              // Keep the last valid CSS. Vite can reload after a first error overlay.
              server.config.logger.error(String(error))
              return [...consumers]
            }
          }
          for (const path of stylesheetPaths) {
            for (const style of graph.getModulesByFile(path) ?? []) {
              if (style.id != null) consumers.add(style)
              else
                for (const importer of style.importers) consumers.add(importer)
            }
          }
        }
        return [...consumers]
      },
    },
  }
}
