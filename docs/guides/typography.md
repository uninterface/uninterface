# Typography and font delivery

Start with the selected backend’s native font stack. **Import `font.css` first, then the backend’s `style.css`.** Every backend provides this stack using available system or installed fonts. The native entry adds no font assets or downloads. Font selection and delivery belong to application setup.

Use [uiTextStyle](../api/functions/uiTextStyle.md) to request a text size,
weight, muted foreground, or visual line limit on native HTML. For example,
use `uiTextStyle({ maxLines: 2 })` on the paragraph of a linked record preview.
Supply the preview text and let the browser fit it to the allotted width.

## Setup: select fonts, then load backend styles

| Choice | First import: fonts |
|---|---|
| **Backend native** (recommended) | `@uninterface/backend/font.css` |
| **Backend default · CDN** | `@uninterface/backend/font-cdn.css` |
| **Backend default · Bundled** | `@uninterface/backend/font-bundled.css` |
| **Uninterface default · Network** | `@uninterface/fonts/font.css` |
| **Uninterface default · Bundled** | `@uninterface/fonts/font-bundled.css` |

1. Follow the backend setup guide to install Core and the selected adapter.
   For either shared Uninterface font entry, run `npm install @uninterface/fonts`
   from the application directory.
2. Import **one font entry first**, then always import the same backend stylesheet:

   ```ts
   import '@uninterface/backend/font.css'
   import '@uninterface/backend/style.css'
   ```

   To select Uninterface default · Bundled, change only the first line:

   ```ts
   import '@uninterface/fonts/font-bundled.css'
   import '@uninterface/backend/style.css'
   ```

3. For either CDN/Network choice, permit `https://cdn.jsdelivr.net` in applicable CSP `style-src`, `style-src-elem` and `font-src` sources, alongside existing application sources. Font CSS and WOFF2 subsets are fetched from this third-party CDN using pinned Fontsource versions. The build emits no font binaries.
4. For either Bundled choice, build normally and deploy all generated CSS and font assets. Permit their asset origin in `font-src`. These entries make no CDN font requests. Fontsource dependencies provide the files; no separate font installation is required after the selected packages are installed.
5. Check actual font requests and rendered faces on ordinary content, controls and popup surfaces. For hosted fonts, test that controls remain usable when requests fail and the browser uses fallback fonts.

If upgrading a backend whose `font.css` previously loaded web fonts, change that
import to `@uninterface/backend/font-cdn.css` to keep CDN delivery.

Use the same order when composing an application stylesheet:

```css
@import '@uninterface/backend/font.css';
@import '@uninterface/backend/style.css';
```

Keep CSS imports before ordinary rules. Font entries select a stack and declare any assets used by that choice. The backend stylesheet maps the stack into its native font tokens. CDN and Bundled use identical families for the selected web font set. Importing multiple font entries is unsupported.

## System or application-owned fonts

For system fonts without downloads, omit the font entry:

```ts
import '@uninterface/backend/style.css'
```

The backend uses `system-ui, sans-serif` for ordinary interface text and controls. No selected font set, remote font stylesheet or bundled font binary is introduced by this import. Explicit code/monospace content retains its semantics.

For another provider or your own font files, load its CSS before the backend stylesheet and set an application override after the imports:

```css
/* Put your provider's font CSS import here if needed. */
@import '@uninterface/backend/style.css';

:root {
  --uninterface-font-family: 'Your Application Font', system-ui, sans-serif;
}

:lang(zh-Hant) {
  --uninterface-font-family: 'PingFang TC', 'Microsoft JhengHei', sans-serif;
}
```

List families in priority order and supply matching licensed faces if they need loading. The override takes precedence over the selected stack, including its language fallbacks. A CSS override inherits through nested language boundaries. For example, an English span inside a Traditional Chinese section inherits the section’s override until you give it another value. Set `--uninterface-font-monospace-family` for a manual monospace override. Make sure teleported surfaces carry the intended language. Omit CDN or bundled entries when supplying your own faces to avoid deploying or fetching unused fonts.

## Customize fonts with a profile

Use a profile when an application needs separate text and monospace stacks or wants each explicit language boundary to resolve from the application defaults. Create `app.typography.json`:

```json
{
  "text": ["Inter", "system-ui", "sans-serif"],
  "monospace": ["JetBrains Mono", "ui-monospace", "monospace"],
  "languages": {
    "zh-Hant": {
      "text": ["PingFang TC", "Microsoft JhengHei", "sans-serif"]
    }
  }
}
```

To see changes as you edit the JSON, register the typography plugin alongside the Vue plugin and any backend build hooks:

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createUiTypographyPlugin } from '@uninterface/uninterface/vite'

export default defineConfig({
  plugins: [vue(), createUiTypographyPlugin()],
})
```

In the application entry, import the profile alongside the backend’s CSS:

```ts
import '@uninterface/backend/font.css'
import '@uninterface/backend/style.css'
import './app.typography.json?ui-typography'
```

Vite updates the open page when the JSON changes and compiles the same import into CSS for production. Language changes in the application take effect when its `lang` attributes change. In this example, a Traditional Chinese passage uses the configured Traditional Chinese text stack, and an English passage nested inside it uses the default text stack. Technical content uses the monospace stack, including tagged passages within `code`, `pre`, `kbd`, and `samp`. Add language-specific `monospace` entries when code needs different fonts by language.

Omit a role to use the backend’s selection. You can also set a role only for selected languages. A more specific matching language range takes priority for each role. When a language-only monospace profile has no match, technical text uses the selected preset or the toolkit monospace stack in that region. Direct CSS overrides using `--uninterface-font-family` or `--uninterface-font-monospace-family` take precedence over the profile and keep their normal CSS inheritance. The profile selects font families. Load any web fonts the application needs separately.

For the JSON import in TypeScript, include `/// <reference types="@uninterface/uninterface/vite/client" />` in a declaration file. For a static workflow, call [createUiTypographyCss](../api/vite-plugins/createUiTypographyCss.md) from a build script and import the resulting stylesheet directly. Shipped backend stylesheets and pre-generated CSS need no typography plugin. [Vite plugin reference](../api/vite-plugins/createUiTypographyPlugin.md)

## Backend default families

The selected backend documents its native family order and its optional web font set. With the native stack, available faces and glyph fallback vary by browser and operating system. The shared Uninterface web font set uses Noto Sans on every backend. A missing weight does not necessarily select the next family. Backend component sizes and requested weights remain unchanged when switching stacks or delivery.

## Language, weights and loading

The native `font.css` tries installed Noto Sans CJK faces for explicit language
tags. Each backend keeps its ordinary Latin font preferences. Element Plus also
keeps its native Simplified Chinese choices ahead of Noto Sans CJK SC.

| Content language | Installed face tried |
|---|---|
| `zh-Hans`, `zh-CN`, `zh-SG` | Noto Sans CJK SC |
| `zh-Hant`, `zh-TW`, `zh-MO` | Noto Sans CJK TC |
| `zh-HK`, `zh-Hant-HK` | Noto Sans CJK HK |
| `ja`, including `ja-JP` | Noto Sans CJK JP |
| `ko`, including `ko-KR` | Noto Sans CJK KR |

Use a language tag that identifies the intended variant. A bare `zh` uses the
backend’s ordinary stack. When a named face is unavailable, the browser tries
the next family and can use platform glyph fallback. See the [Noto CJK project](https://github.com/notofonts/noto-cjk).

The optional web font sets supply Noto Sans SC/TC Variable upright faces. SC is the default Chinese fallback. Boundaries marked zh-Hant, zh-TW, zh-HK or zh-MO select TC. Set correct document and content `lang` attributes for every stack. Teleported content must carry its owning language when different from the document.

Latin normal/italic faces and Chinese upright faces cover weights 100–900. The CSS names include the `Variable` suffix. CJK italics may be synthesized. Fonts use `font-display: swap` and Unicode subsetting; browsers request subsets needed by visible characters. Text can change size after loading, so wait for relevant fonts before measuring layout or capturing screenshots.

The shared Uninterface set uses Noto Sans Variable, with Latin, Latin extensions, Greek, Cyrillic, Vietnamese and Devanagari subsets, plus SC/TC. The initial language acceptance target is English, Simplified Chinese and Traditional Chinese. Included subsets do not establish complete shaping/layout acceptance. Japanese/Korean regional selection and Arabic/Hebrew/Thai families are not yet supplied; unsupported scripts use platform fallback. This choice does not introduce a font-role strategy or serif set, and preserves code/monospace semantics.

Bundled delivery emits the selected font assets into the application build. Browsers request the subsets needed by the page. Network entries emit no font binaries. Fontsource packages remain installed dependencies of their owning backend/font package regardless of delivery; the shared font package is optional for applications choosing backend fonts. Cache deployed assets and retain licenses.

## Verification and responsibility

In network builds, check that remote imports stay before style rules and no
font binaries are emitted. In bundled builds, check that emitted WOFF2 assets
match the selected families, weights and styles. With the native entry or the
backend stylesheet alone, confirm zero emitted font assets and zero font requests
from those styles.
In a browser, check the loaded faces, language boundaries, ordinary content,
controls, popups, overrides, and fallback if font requests fail.

Font providers own family selection, delivery declarations and licenses. Backends map selection into native tokens and preserve component weight semantics. Applications choose a font entry, declare languages, configure CSP/caching, deploy local assets and test real content in their supported browsers. Computed weight alone does not establish that a font loaded; font loading alone does not establish accessibility conformance.


Arabic interface messages are available through `ar`; the supplied font entries do not yet bundle or download a dedicated Arabic family. Arabic glyphs use system fallback. Applications can supply an Arabic-capable font through their typography configuration; verify actual shaping and loaded fonts in the target browser.
