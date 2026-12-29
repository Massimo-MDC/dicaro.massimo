// Dopo la build scrive il contenuto di ogni pagina nel suo file HTML:
// si vede subito, lo leggono i motori di ricerca e resta visibile anche se JavaScript non parte
import { readFile, rm, writeFile } from 'node:fs/promises'
import { files, render } from '../.ssr/server.js'

const HOLE = '<div id="root"></div>'
for (const file of files) {
  const path = `dist/${file}`, html = await readFile(path, 'utf8')
  if (!html.includes(HOLE)) throw new Error(`${path}: manca ${HOLE}`)
  await writeFile(path, html.replace(HOLE, () => `<div id="root">${render(file)}</div>`))
  console.log('scritta', path)
}
await rm('.ssr', { recursive: true })
