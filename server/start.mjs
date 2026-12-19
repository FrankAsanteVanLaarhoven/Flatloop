import { mkdirSync } from 'node:fs'
import { service } from './api.mjs'
process.umask(0o077)
const dataDir = process.env.DATA_DIR || 'data'
mkdirSync(dataDir, { recursive: true })
const port = Number(process.env.PORT || 4040),
  host =
    process.env.LOCAL_OTP === '1' && process.env.CONTAINER_LOOPBACK_PORT !== '1'
      ? '127.0.0.1'
      : process.env.HOST || '127.0.0.1'
const { app, db, callHub } = service(`${dataDir}/flatloop.sqlite`, {
  ...process.env,
  PUBLIC_ORIGIN: process.env.PUBLIC_ORIGIN || 'http://127.0.0.1:' + port,
})
const server = app.listen(port, host, () => console.log('Flatloop listening on ' + host + ':' + port))
let running = false
async function tick() {
  if (running) return
  running = true
  try {
    await db.monitor()
  } catch {
    console.error('Follow-up scan failed')
  } finally {
    running = false
  }
}
const timer = setInterval(tick, 30000)
tick()
for (const sig of ['SIGTERM', 'SIGINT'])
  process.on(sig, () => {
    clearInterval(timer)
    callHub?.closeAll?.()
    server.close(() => {
      db.close()
      process.exit(0)
    })
    server.closeAllConnections?.()
  })
