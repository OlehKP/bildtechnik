import { readFileSync } from 'node:fs'
import { createHash, sign } from 'node:crypto'
import { setTimeout as wait } from 'node:timers/promises'

const site = 'https://bildweg-pixelstudio-2612.falke-4518.chatgpt.site'
const { GITHUB_REPOSITORY: repo, GITHUB_REF: branch, GITHUB_SHA: sha,
  GITHUB_RUN_NUMBER: run, SITE_DEPLOY_SIGNING_KEY: key } = process.env
if (repo !== 'OlehKP/bildtechnik' || branch !== 'refs/heads/main' || !key || !run || !sha)
  throw new Error('Publishing is restricted to main in the original repository.')

const html = readFileSync('index.html')
const hash = createHash('sha256').update(html).digest('hex')
const payload = [repo, run, sha, hash].join('\n')
const signature = sign('RSA-SHA256', Buffer.from(payload), key).toString('base64')
const headers = { 'content-type': 'application/octet-stream', 'x-revision': sha,
  'x-build': run, 'x-digest': hash, 'x-signature': signature }
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    const response = await fetch(site + '/publish', {
      method: 'POST', headers, body: html, redirect: 'error', signal: AbortSignal.timeout(60000)
    })
    if (!response.ok || (await response.text()).trim() !== sha)
      throw new Error('Upload failed with HTTP ' + response.status)
    const result = await fetch(site + '/revision?build=' + run, { redirect: 'error', signal: AbortSignal.timeout(15000) })
    if (!result.ok || (await result.text()).trim() !== sha)
      throw new Error('Live version does not match ' + sha)
    console.log('Published ' + sha + ' to ' + site)
    break
  } catch (error) {
    if (attempt === 3) throw error
    console.log(error.message)
    await wait(4000 * attempt)
  }
}
