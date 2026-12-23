/**
 * Gera public/img/arcada-superior.webp e arcada-inferior.webp a partir do scan.
 * Uso: com `npm run dev` rodando,  node scripts/render-arch/render.mjs   (precisa do Chrome)
 */
import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'

const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const URL_ = process.env.URL ?? 'http://localhost:5173/scripts/render-arch/index.html'

const profile = mkdtempSync(join(tmpdir(), 'arcada-'))
const chrome = spawn(CHROME, [
  '--headless=new',
  '--remote-debugging-port=0',
  `--user-data-dir=${profile}`,
  '--window-size=1200,1800',
  '--ignore-gpu-blocklist',
  '--enable-unsafe-swiftshader',
  URL_,
])

/** Roda no navegador: recorta as duas imagens pela mesma caixa, para continuarem alinhadas. */
function exportImages() {
  const canvases = [...document.querySelectorAll('canvas')]
  if (canvases.length < 2) return null
  let x0 = Infinity, y0 = Infinity, x1 = 0, y1 = 0
  for (const c of canvases) {
    const copy = new OffscreenCanvas(c.width, c.height).getContext('2d')
    copy.drawImage(c, 0, 0)
    const { data } = copy.getImageData(0, 0, c.width, c.height)
    let painted = false
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 8) continue
      painted = true
      const x = ((i - 3) / 4) % c.width
      const y = Math.floor((i - 3) / 4 / c.width)
      x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1)
      y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1)
    }
    if (!painted) return null
  }
  const images = canvases.map((c) => {
    const out = document.createElement('canvas')
    out.width = x1 - x0
    out.height = y1 - y0
    out.getContext('2d').drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height)
    return out.toDataURL('image/webp', 0.84)
  })
  return { width: x1 - x0, height: y1 - y0, images }
}

try {
  let port
  for (let i = 0; i < 100 && !port; i++) {
    await sleep(200)
    try { port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0] } catch {}
  }
  if (!port) throw new Error('Chrome não abriu')
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page')
  const ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = fail })
  const evaluate = (expression) =>
    new Promise((ok) => {
      ws.onmessage = (e) => ok(JSON.parse(e.data).result?.result?.value)
      ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression, returnByValue: true } }))
    })

  let result
  for (let i = 0; i < 60 && !result; i++) {
    await sleep(1000)
    result = await evaluate(`(${exportImages})()`)
  }
  if (!result) throw new Error('a arcada não foi desenhada (o `npm run dev` está rodando?)')
  await sleep(1500) // ambiente de luz terminado
  result = await evaluate(`(${exportImages})()`)
  ws.close()

  for (const [i, name] of ['arcada-superior', 'arcada-inferior'].entries()) {
    const bytes = Buffer.from(result.images[i].split(',')[1], 'base64')
    writeFileSync(`public/img/${name}.webp`, bytes)
    console.log(`${name}.webp ${result.width}x${result.height} ${(bytes.length / 1024).toFixed(0)} KB`)
  }
} finally {
  chrome.kill()
}
