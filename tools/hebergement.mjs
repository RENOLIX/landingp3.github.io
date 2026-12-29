// Assemble dist/ et hebergement/ dans dist-hebergement/magigout.zip, à extraire dans public_html.
// Le zip est écrit ici plutôt qu'avec l'outil de Windows, qui laisse les dossiers en 0777 et les fichiers en 0666 sur le serveur.
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { crc32, deflateRawSync } from 'node:zlib'

const root = 'dist-hebergement'
const out = `${root}/magigout`
rmSync(root, { recursive: true, force: true })
cpSync('dist', out, { recursive: true, filter: (f) => !f.endsWith('.webp.json') }) // les notes d'origine des photos restent dans le dépôt
cpSync('hebergement', out, { recursive: true })

const now = new Date()
const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)
const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()

const names = ['magigout/', ...readdirSync(out, { recursive: true }).map((f) => {
  const name = `magigout/${f.replaceAll('\\', '/')}`
  return statSync(`${root}/${name}`).isDirectory() ? `${name}/` : name
}).sort()]

const parts = []
const central = []
let offset = 0
for (const name of names) {
  const dir = name.endsWith('/')
  const raw = dir ? Buffer.alloc(0) : readFileSync(`${root}/${name}`)
  const data = dir ? raw : deflateRawSync(raw)
  const id = Buffer.from(name)

  const common = Buffer.alloc(26) // champs communs aux deux en-têtes
  common.writeUInt16LE(20, 0)
  common.writeUInt16LE(0x0800, 2) // noms en UTF-8
  common.writeUInt16LE(dir ? 0 : 8, 4)
  common.writeUInt16LE(time, 6)
  common.writeUInt16LE(date, 8)
  common.writeUInt32LE(crc32(raw), 10)
  common.writeUInt32LE(data.length, 14)
  common.writeUInt32LE(raw.length, 18)
  common.writeUInt16LE(id.length, 22)

  const tail = Buffer.alloc(14)
  tail.writeUInt32LE((((dir ? 0o040755 : 0o100644) << 16) | (dir ? 0x10 : 0)) >>> 0, 6)
  tail.writeUInt32LE(offset, 10)

  parts.push(Buffer.from('PK\x03\x04', 'latin1'), common, id, data)
  central.push(Buffer.from('PK\x01\x02\x14\x03', 'latin1'), common, tail, id)
  offset += 4 + common.length + id.length + data.length
}
const directory = Buffer.concat(central)
const end = Buffer.alloc(22)
end.write('PK\x05\x06', 0, 'latin1')
end.writeUInt16LE(names.length, 8)
end.writeUInt16LE(names.length, 10)
end.writeUInt32LE(directory.length, 12)
end.writeUInt32LE(offset, 16)
writeFileSync(`${root}/magigout.zip`, Buffer.concat([...parts, directory, end]))
console.log(`${root}/magigout.zip prêt : ${names.length} éléments`)
