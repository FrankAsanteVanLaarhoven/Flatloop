import { build } from 'esbuild'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
const read = (f) => readFileSync('app/' + f, 'utf8')
const site = process.env.API_ORIGIN || ''
const personalMode = process.env.PERSONAL_BUILD === '1' && existsSync('app/personal.local.js')
if (site && (new URL(site).origin !== site || !site.startsWith('https://')))
  throw Error('API_ORIGIN must be a bare HTTPS origin.')
mkdirSync('public', { recursive: true })
const html = read('index.html'),
  css = read('app.css')
for (const file of ['reply.html', 'reply.js', 'call.html', 'call-guest.js', 'meet.html', 'meet-guest.js', 'index.html', 'app.css', 'manifest.webmanifest'])
  writeFileSync('public/' + file, read(file))
for (const bin of ['apple-touch-icon.png', 'icon-512.png'])
  writeFileSync('public/' + bin, readFileSync('app/' + bin))
if (existsSync('node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs')) {
  writeFileSync('public/maplibre-gl-worker.mjs', readFileSync('node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs'))
}
const personalPlugin = {
  name: 'flatloop-personal-profile',
  setup(b) {
    b.onResolve({ filter: /personal\.default\.js$/ }, () => ({
      path: personalMode ? resolve('app/personal.local.js') : resolve('app/personal.default.js'),
    }))
  },
}
for (const standalone of [false, true]) {
  const code = (
    await build({
      entryPoints: ['app/main.js'],
      bundle: true,
      format: 'iife',
      target: ['es2022', 'safari16'],
      write: false,
      minify: true,
      legalComments: 'inline',
      plugins: [personalPlugin],
      define: {
        BUILD_SERVER: JSON.stringify(standalone ? '' : site),
        STANDALONE: String(standalone),
        PERSONAL_BUILD: String(personalMode),
      },
    })
  ).outputFiles[0].text
  if (!standalone) writeFileSync('public/app.js', code)
  else
    writeFileSync(
      'Flatloop-Demo.html',
      html
        .replace('<link rel="stylesheet" href="app.css" />', () => '<style>' + css + '</style>')
        .replace(
          '<script src="app.js"></script>',
          () => '<script>' + code.replaceAll('</script', '<\\/script') + '</script>',
        ),
    )
}
