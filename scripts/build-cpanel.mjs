import { build } from 'esbuild'
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import config from '../src/config/siteConfig.js'

const root = fileURLToPath(new URL('../', import.meta.url))
process.chdir(root)
const buildId = process.env.GITHUB_SHA || new Date().toISOString()
const assets = (await readdir('src/assets', { recursive: true, withFileTypes: true }))
  .filter(item => item.isFile())
  .map(item => path.relative('src/assets', path.join(item.parentPath, item.name)).replaceAll('\\', '/'))
  .sort()
const imports = assets.map((file, i) => 'import a' + i + ' from ' + JSON.stringify('./' + file))
const names = assets.map((file, i) => JSON.stringify('../assets/' + file) + ':a' + i)
const plugin = {
  name: 'site-assets-and-config',
  setup(b) {
    b.onResolve({ filter: /^site-assets$/ }, () => ({ path: 'assets', namespace: 'catalog' }))
    b.onLoad({ filter: /.*/, namespace: 'catalog' }, () => ({
      resolveDir: path.resolve('src/assets'),
      contents: imports.join('\n') + '\nexport default {' + names.join(',') + '}',
    }))
    // Only the PHP-rendered public subset may reach the browser.
    b.onLoad({ filter: /[/\\]config[/\\]siteConfig\.js$/ }, () => ({
      contents: "export default JSON.parse(document.getElementById('site-data').textContent)",
    }))
  },
}
await rm('dist', { recursive: true, force: true })
await cp('public', 'dist', { recursive: true })
const result = await build({
  entryPoints: ['src/main.jsx'], outdir: 'dist', bundle: true, metafile: true,
  minify: true, format: 'esm', target: 'es2020', jsx: 'automatic', publicPath: '/',
  entryNames: 'assets/index-[hash]', assetNames: 'assets/[name]-[hash]',
  plugins: [plugin], loader: Object.fromEntries(assets.map(file => [path.extname(file), 'file'])),
  define: { __BUILD_ID__: JSON.stringify(buildId), __DEV__: String(process.env.SITE_DEV === '1') },
})
const [js, entry] = Object.entries(result.metafile.outputs).find(([,v]) => v.entryPoint === 'src/main.jsx')
const css = entry.cssBundle
if (!css || (config.fivem.serverIp && (await readFile(js, 'utf8')).includes(String(config.fivem.serverIp)))) throw Error('Unexpected client bundle')
const { general: g } = config
const meta = {
  THEME_COLOR: g.themeColor, META_DESCRIPTION: g.description, SITE_TITLE: g.title,
  OG_TITLE: g.openGraph.title, OG_DESCRIPTION: g.openGraph.description, OG_TYPE: g.openGraph.type,
  OG_IMAGE: g.openGraph.image, FAVICON: g.favicon,
}
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const html = (await readFile('index.html','utf8'))
  .replace(/__([A-Z_]+)__/g, (_, key) => {
    if (!(key in meta)) throw Error('Unknown metadata field ' + key)
    const value = meta[key]
    return escape(['OG_IMAGE','FAVICON'].includes(key) && !/^(https?:|\/)/i.test(value) ? '/' + value : value)
  })
  .replace('</head>', '<link rel="stylesheet" href="/' + path.relative('dist', css).replaceAll('\\','/') + '">\n  </head>')
  .replace('/src/main.jsx', '/' + path.relative('dist', js).replaceAll('\\','/'))
await writeFile('dist/index.html', html)
await writeFile('dist/version.json', JSON.stringify({version:buildId}))
await import('./package-fivem-status.mjs')
console.log('PHP homepage ready:', js, css)
