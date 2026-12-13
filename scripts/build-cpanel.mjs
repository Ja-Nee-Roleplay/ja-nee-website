import { build } from 'vite'

process.env.CPANEL_RENDER = '1'
await build()
await import('./package-fivem-status.mjs')
