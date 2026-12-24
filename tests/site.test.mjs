import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const base = '/portfolio-ci-cd/' // must match vite.config.js
const output = path.resolve('dist')
const html = readFileSync(path.join(output, 'index.html'), 'utf8')

test('production page has useful metadata', () => {
  assert.match(html, /<title>\s*[^<]+<\/title>/i)
  assert.match(html, /name=["']viewport["']/i)
  assert.match(html, /name=["']description["']/i)
  assert.match(html, /id=["']root["']/i)
})

// React creates the sections in the browser, so they are not in dist/index.html.
// Render the App component to HTML here and check that instead.
test('portfolio sections remain available', async () => {
  const vite = await createServer({
    configFile: false,
    esbuild: { jsx: 'automatic' },
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
  })
  try {
    const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
    const page = renderToStaticMarkup(createElement(App))
    for (const id of ['about', 'skills', 'projects', 'contact']) {
      assert.ok(page.includes(`id="${id}"`), `Missing section: ${id}`)
    }
  } finally {
    await vite.close()
  }
})

test('referenced local files exist in the build', () => {
  const refs = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/gi)].map(m => m[1])
  let checked = 0
  for (const ref of refs) {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(ref)) continue
    let clean = ref.split(/[?#]/)[0]
    if (!clean) continue
    if (clean.startsWith('/')) {
      assert.ok(clean.startsWith(base), `Wrong base: ${ref}`)
      clean = clean.slice(base.length)
    }
    const target = path.resolve(output, decodeURIComponent(clean))
    assert.ok(target.startsWith(output + path.sep))
    assert.ok(existsSync(target), `Missing asset: ${ref}`)
    checked++
  }
  assert.ok(checked > 0, 'No local asset references checked')
})
