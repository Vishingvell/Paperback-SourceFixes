import { readFile, writeFile, copyFile, readdir, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { execFileSync } from 'node:child_process'

const upstream = resolve(process.argv[2] ?? 'upstream')
const head = execFileSync('git', ['-C', upstream, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
if (head !== '25d5ae95f7da714223e593afd4d46a29a38c1bf7') throw new Error('Unexpected upstream revision: ' + head)
const root = new URL('../', import.meta.url)
await copyFile(new URL('compat/package.json', root), resolve(upstream, 'package.json'))
for (const path of ['McReader.ts', 'McReaderParser.ts']) {
    await copyFile(new URL('compat/src/McReader/' + path, root), resolve(upstream, 'src/McReader', path))
}
const versions = {
    "MangaDemon": "1.1.3",
    "MangaFox": "3.0.6",
    "MangaHasu": "2.0.7",
    "MangaHere": "3.0.5",
    "MangaKatana": "3.0.3",
    "Mangahub": "3.1.4",
    "McReader": "2.0.12",
    "ReadAllComics": "1.0.0",
    "ReadComicsOnline": "2.0.4"
}
// Only build explicitly retained sources; keep shared helper folders.
for (const dir of await readdir(resolve(upstream, 'src'), { withFileTypes: true })) {
    const id = dir.name
    if (dir.isDirectory() && !Object.hasOwn(versions, id) &&
        existsSync(resolve(upstream, 'src', id, id + '.ts'))) {
        await rm(resolve(upstream, 'src', id), { recursive: true })
    }
}
for (const [id, previous] of Object.entries(versions)) {
    if (id === 'McReader') continue // TypeScript source already bumped to 2.0.14
    const path = resolve(upstream, 'src', id, id + '.ts')
    const source = await readFile(path, 'utf8')
    const next = previous.replace(/\d+$/, part => String(Number(part) + 1))
    const pattern = new RegExp("version:\\s*(['\"])" + previous.replace(/\./g, '\\.') + "\\1")
    if (!pattern.test(source)) throw new Error('Unexpected version in ' + id)
    await writeFile(path, source.replace(pattern, "version: '" + next + "'"))
}
console.log('Prepared source-level changes for the nine retained extensions.')
