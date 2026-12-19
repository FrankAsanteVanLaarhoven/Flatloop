import { unzipSync, strFromU8 } from 'fflate'
import { readFileSync, statSync } from 'node:fs'
import { verify as signature } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import { verify, check, hash } from '../shared/core.mjs'
export function checkPack(events, seal, attachments, publicKey) {
  check(Array.isArray(events) && events.length > 0 && verify(events), 'Invalid event history.')
  for (const item of events)
    if (item.photo) {
      const copy = attachments['photo-' + item.seq + '.jpg']
      check(
        copy &&
          hash(copy) === item.sha256 &&
          hash(Buffer.from(item.photo.split(',')[1], 'base64')) === item.sha256,
        'JPEG mismatch.',
      )
    }
  if (!seal) {
    check(!publicKey, 'Signature missing.')
    return 'Unsigned sample. Internal checks passed.'
  }
  check(
    publicKey &&
      signature(null, Buffer.from(seal.payload), publicKey, Buffer.from(seal.signature, 'base64')),
    'A valid signature and independently trusted key are required.',
  )
  const head = JSON.parse(seal.payload)
  check(
    head.head === events.at(-1).hash && head.thread === events[0].thread && head.count === events.length,
    'Sealed event list mismatch.',
  )
  return 'Signed JSON event history and listed JPEGs verified. This does not verify the HTML or the truth of a statement.'
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [file, pem] = process.argv.slice(2)
  check(file && statSync(file).size < 30000000, 'Expected one case ZIP under 30 MB.')
  let total = 0
  const pack = unzipSync(readFileSync(file), {
    filter: (f) => {
      total += f.originalSize
      check(total < 52000000, 'Excessive archive size.')
      return /^(manifest\.json|photo-\d+\.jpg)$/.test(f.name)
    },
  })
  const { events, seal } = JSON.parse(strFromU8(pack['manifest.json']))
  console.log(checkPack(events, seal, pack, pem && readFileSync(pem)))
}
