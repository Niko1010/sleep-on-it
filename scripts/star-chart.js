'use strict'
// 从 GitHub 官方接口读取每日新增 Star，画成累计折线图（浅色、深色各一张）。
// 用法：GITHUB_TOKEN=可选 node scripts/star-chart.js 用户名/仓库名 输出目录
const { mkdirSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')

const DAY = 86400
const THEMES = {
  light: { line: '#2544e7', text: '#141414', mute: '#555a69', grid: '#d4d9e9', bg: '#ffffff' },
  dark: { line: '#8fa2ff', text: '#f0f3f6', mute: '#9aa4b2', grid: '#30363d', bg: '#0d1117' }
}

async function fetchWeeks(repo, token) {
  const weeks = []
  for (let page = 1; page <= 100; page++) {
    const res = await fetch(`https://api.github.com/repos/${repo}/stargazers/history?per_page=30&page=${page}`, {
      headers: {
        accept: 'application/vnd.github+json',
        'x-github-api-version': '2026-03-10',
        ...(token && { authorization: `Bearer ${token}` })
      }
    })
    if (!res.ok) throw new Error(`GitHub API ${res.status}: ${await res.text()}`)
    const batch = await res.json()
    weeks.push(...batch)
    if (batch.length < 30) break
  }
  return weeks
}

// 返回 [{ t, n }]：从第一颗星的前一天到今天，每天的累计数。
function toSeries(weeks, now) {
  const days = [...weeks].sort((a, b) => a.week - b.week)
    .flatMap(w => w.days.map((n, i) => ({ t: w.week + i * DAY, n })))
    .filter(d => d.t <= now)
  const first = days.findIndex(d => d.n > 0)
  if (first < 0) return []
  let sum = 0
  return [{ t: days[first].t - DAY, n: 0 }, ...days.slice(first).map(d => ({ t: d.t, n: (sum += d.n) }))]
}

function niceStep(max) {
  const raw = Math.max(max / 4, 1)
  const pow = 10 ** Math.floor(Math.log10(raw))
  return [1, 2, 5, 10].map(k => k * pow).find(s => s >= raw)
}

function render(series, c) {
  const W = 720, H = 320, L = 56, R = 64, T = 56, B = 40
  const last = series.at(-1), start = series[0].t
  const step = niceStep(last.n), top = Math.ceil(last.n / step) * step
  const x = t => +(L + (t - start) / (last.t - start) * (W - L - R)).toFixed(1)
  const y = n => +(H - B - n / top * (H - T - B)).toFixed(1)
  const span = (last.t - start) / DAY
  const label = t => new Date(t * 1000).toISOString().slice(...(span > 300 ? [0, 7] : [5, 10]))
  const count = span < 8 ? span : 5
  const ticks = Array.from({ length: count + 1 }, (_, i) => start + Math.round(i * span / count) * DAY)
  const path = series.map((p, i) => `${i ? 'L' : 'M'}${x(p.t)} ${y(p.n)}`).join('')
  const grid = []
  for (let n = 0; n <= top; n += step) {
    grid.push(`<path d="M${L} ${y(n)}H${W - R}" stroke="${c.grid}"/><text x="${L - 10}" y="${y(n) + 4}" text-anchor="end">${n}</text>`)
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="GitHub Stars: ${last.n}">
<rect width="${W}" height="${H}" rx="10" fill="${c.bg}"/>
<g font-family="Inter,Helvetica Neue,Arial,sans-serif" font-size="12" fill="${c.mute}">
<text x="${L}" y="32" font-size="16" font-weight="700" fill="${c.text}">GitHub Stars</text>
${grid.join('\n')}
${ticks.map(t => `<text x="${x(t)}" y="${H - 14}" text-anchor="middle">${label(t)}</text>`).join('\n')}
<path d="${path}L${x(last.t)} ${y(0)}L${L} ${y(0)}Z" fill="${c.line}" opacity=".1"/>
<path d="${path}" fill="none" stroke="${c.line}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="${x(last.t)}" cy="${y(last.n)}" r="4.5" fill="${c.line}"/>
<text x="${x(last.t) + 11}" y="${y(last.n) + 5}" font-size="15" font-weight="700" fill="${c.text}">${last.n}</text>
</g>
</svg>
`
}

async function main([repo, out]) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo || '') || !out) throw new Error('用法：node scripts/star-chart.js 用户名/仓库名 输出目录')
  const series = toSeries(await fetchWeeks(repo, process.env.GITHUB_TOKEN), Date.now() / 1000)
  if (!series.length) throw new Error('还没有 Star，没东西可画')
  mkdirSync(out, { recursive: true })
  for (const [name, colors] of Object.entries(THEMES)) writeFileSync(join(out, `stars-${name}.svg`), render(series, colors))
  console.log(`${series.at(-1).n} stars, ${series.length - 1} days`)
}

if (require.main === module) main(process.argv.slice(2)).catch(e => { console.error(e.message); process.exitCode = 1 })
module.exports = { toSeries, render, THEMES }
