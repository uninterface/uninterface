# Vite plugins

Import Core’s Vite plugin factories from `@uninterface/uninterface/vite` and register them in the application’s `vite.config.ts`. The factories use the `createUi…Plugin()` naming convention.

| Plugin | Use |
| --- | --- |
| [createUiIconPlugin](createUiIconPlugin.md) | Compile `.svg?ui-icon` imports for icon catalogues |
| [createUiTypographyPlugin](createUiTypographyPlugin.md) | Keep CSS in sync while editing a JSON typography profile in Vite |

[createUiTypographyCss](createUiTypographyCss.md) is the stylesheet generator used by typography build scripts. Call it directly when you need CSS text.

Some backends provide their own Vite hooks. Follow the selected backend’s setup guide to register them. [Backend assembly contract](../backend/assembly.md)

[All API categories](../README.md)
