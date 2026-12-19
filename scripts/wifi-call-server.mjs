#!/usr/bin/env node
/**
 * Starts Flatloop over local LAN HTTPS so your iPhone 12 Pro Max and Mac/second phone
 * can make live 2-device encrypted WebRTC Wi-Fi voice & video calls on the same Wi-Fi network.
 *
 * Usage: node scripts/wifi-call-server.mjs
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import https from 'node:https'
import os from 'node:os'
import { service } from '../server/api.mjs'

function detectLanIp() {
  const nets = os.networkInterfaces()
  for (const name of ['en0', 'en1', 'wlan0', 'eth0', ...Object.keys(nets)]) {
    for (const iface of nets[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) return iface.address
    }
  }
  return '127.0.0.1'
}

const lanIp = process.env.LAN_IP || detectLanIp()
const port = Number(process.env.HTTPS_PORT || 4443)
const dataDir = process.env.DATA_DIR || 'data'
mkdirSync(dataDir, { recursive: true })

const keyPath = `${dataDir}/lan-dev.key`
const certPath = `${dataDir}/lan-dev.pem`

if (!existsSync(keyPath) || !existsSync(certPath)) {
  execFileSync('openssl', [
    'req',
    '-x509',
    '-newkey',
    'rsa:2048',
    '-sha256',
    '-days',
    '30',
    '-nodes',
    '-keyout',
    keyPath,
    '-out',
    certPath,
    '-subj',
    `/CN=${lanIp}`,
    '-addext',
    `subjectAltName=IP:${lanIp},IP:127.0.0.1,DNS:localhost`,
  ])
}

const origin = `https://${lanIp}:${port}`
const { app, db, callHub } = service(`${dataDir}/flatloop.sqlite`, {
  ...process.env,
  NODE_ENV: 'development',
  LOCAL_OTP: '1',
  PUBLIC_ORIGIN: origin,
})

const server = https.createServer(
  { key: readFileSync(keyPath), cert: readFileSync(certPath) },
  app,
)

server.listen(port, '0.0.0.0', () => {
  console.log('')
  console.log('Flatloop LAN Wi-Fi Calling Server READY')
  console.log('---------------------------------------')
  console.log(`HTTPS URL (iPhone & Mac on same Wi-Fi): ${origin}`)
  console.log(`Health check:                           ${origin}/health`)
  console.log('')
  console.log('How to make a live 2-device Wi-Fi video/voice call:')
  console.log(`1. Open ${origin} on your Mac browser (accept the local self-signed certificate once).`)
  console.log('2. Sign in with any email (check this terminal for your 6-digit code).')
  console.log(`3. On your iPhone, open Hub -> Wi-Fi Calls -> Connect Server and enter: ${origin}`)
  console.log('   (Or start a call on Mac and open the generated /call/<token> link on your iPhone Safari!)')
  console.log('')
})

for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    callHub?.closeAll?.()
    server.close(() => {
      db.close()
      process.exit(0)
    })
    server.closeAllConnections?.()
  })
}
