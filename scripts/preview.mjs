import { spawn } from 'node:child_process'
import { watch } from 'node:fs'
import { once } from 'node:events'
const dev = process.argv.includes('--watch')
async function compile() {
  const child = spawn(process.execPath, ['scripts/build-cpanel.mjs'], {
    stdio: 'inherit', env: {...process.env, SITE_DEV: dev ? '1' : '0'},
  })
  const [status] = await once(child, 'exit')
  return status === 0
}
if (!await compile()) process.exit(1)
const server = spawn(process.env.PHP_BINARY || 'php', ['-S','127.0.0.1:5173','-t','dist'], {stdio:'inherit'})
server.on('error', () => { console.error('Provide a PHP CLI executable via PHP_BINARY or PATH.'); process.exit(1) })
server.on('exit', code => process.exit(code || 0))
if (dev) {
  let timer, building = false, queued = false
  async function update() {
    if (building) { queued = true; return }
    building = true
    do {
      queued = false
      if (await compile()) console.log('Build complete. Refresh your browser.')
    } while (queued)
    building = false
  }
  for (const file of ['src','public','index.html','server','scripts']) {
    watch(file, {recursive:file !== 'index.html'}, () => {
      clearTimeout(timer)
      timer = setTimeout(update,200)
    })
  }
}
