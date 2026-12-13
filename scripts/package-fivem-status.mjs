import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import siteConfig from '../src/config/siteConfig.js'

const projectRoot = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const templatePath = path.join(projectRoot, 'server', 'fivem-status.php')
const outputPath = path.join(projectRoot, 'dist', 'api', 'fivem-status.php')
const rawHost = String(siteConfig.fivem.serverIp || '').trim().replace(/^https?:\/\//i, '').replace(/\/$/, '')
const port = Number(siteConfig.fivem.serverPort)
const cfxJoinCode = String(siteConfig.fivem.cfxJoinCode || '').trim()
const cfxApiBaseUrl = String(siteConfig.fivem.cfxApiBaseUrl || '').trim()

if (!/^[a-z0-9.-]+$/i.test(rawHost)) {
  throw new Error('siteConfig.fivem.serverIp must be a hostname or IPv4 address without a path.')
}
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('siteConfig.fivem.serverPort must be an integer between 1 and 65535.')
}
if (cfxJoinCode && !/^[a-z0-9]{5,12}$/i.test(cfxJoinCode)) {
  throw new Error('siteConfig.fivem.cfxJoinCode must be the short alphanumeric code from the CFX join link.')
}
if (cfxJoinCode) {
  let apiUrl
  try {
    apiUrl = new URL(cfxApiBaseUrl)
  } catch {
    throw new Error('siteConfig.fivem.cfxApiBaseUrl must be a valid HTTPS URL.')
  }
  if (apiUrl.protocol !== 'https:' || apiUrl.username || apiUrl.password || apiUrl.search || apiUrl.hash || !apiUrl.pathname.endsWith('/')) {
    throw new Error('siteConfig.fivem.cfxApiBaseUrl must be an HTTPS base URL ending in / with no credentials, query, or fragment.')
  }
}

const phpString = (value) => "'" + value.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'"
const template = await readFile(templatePath, 'utf8')
const endpoint = template
  .replaceAll('__FIVEM_SERVER_HOST__', phpString(rawHost))
  .replaceAll('__FIVEM_SERVER_PORT__', String(port))
  .replaceAll('__FIVEM_CFX_JOIN_CODE__', phpString(cfxJoinCode))
  .replaceAll('__FIVEM_CFX_API_BASE_URL__', phpString(cfxApiBaseUrl))

if (endpoint.includes('__FIVEM_')) {
  throw new Error('A FiveM status setting was not replaced while packaging.')
}

await mkdir(path.dirname(outputPath), { recursive: true })
await writeFile(outputPath, endpoint, 'utf8')
console.log('Packaged cPanel FiveM status endpoint using src/config/siteConfig.js.')

// Build the server page separately so the author's configuration stays untouched.
const dist = path.join(projectRoot, 'dist')
const html = await readFile(path.join(dist, 'index.html'), 'utf8')
const page = await readFile(path.join(projectRoot, 'server/home.php'), 'utf8')
const { launch, fivem } = siteConfig
const publicSettings = {
  ...siteConfig,
  fivem: {
    statusApiEndpoint: fivem.statusApiEndpoint,
    cfxJoinCode, timeoutMs: fivem.timeoutMs,
    refreshIntervalMs: fivem.refreshIntervalMs,
    showPlayerCount: fivem.showPlayerCount,
  },
}
const deadline = ['timer', 'both'].includes(launch.mode) ? Date.parse(launch.launchAt) : 0
const data = Buffer.from(JSON.stringify(publicSettings)).toString('base64')
const root = `<script type="application/json" id="site-data"><?= json_encode($view, JSON_HEX_TAG | JSON_HEX_AMP | JSON_THROW_ON_ERROR) ?></script>
    <div id="root"><main style="padding:8vw;color:#faf8ef;background:#080c09;min-height:100vh"><h1><?= escapeText($title) ?></h1><p><?= escapeText($description) ?></p></main></div>`
if (!html.includes('<div id="root"></div>') || html.includes('<?')) throw new Error('Unexpected HTML template')
const document = html.replace('<head>\n    <meta charset="UTF-8" />', '<head><meta charset="utf-8">\n    ').replace('<div id="root"></div>', () => root)
const source = page.replace('__PUBLIC_SETTINGS__', data)
  .replace('__LAUNCH_MS__', String(deadline || 0)).replace('__DOCUMENT__', () => document)
await writeFile(path.join(dist, 'index.php'), source)
const { unlink } = await import('node:fs/promises')
await unlink(path.join(dist, 'index.html'))
