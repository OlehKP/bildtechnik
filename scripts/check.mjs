import { readFileSync } from 'node:fs'
import { Script } from 'node:vm'
import assert from 'node:assert/strict'

const html = readFileSync('index.html','utf8')
assert.ok(html.includes('<main id="stage">'))
assert.ok(html.includes('</html>'))
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)]
assert.equal(scripts.length,1)
new Script(scripts[0][1])
assert.ok(html.includes('const screens=') && html.includes('window.onhashchange'))
assert.ok(Buffer.byteLength(html) <= 24 * 1024 * 1024)
console.log('Presentation successfully built and parsed.')
