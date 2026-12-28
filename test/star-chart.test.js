const test = require('node:test')
const assert = require('node:assert/strict')
const { toSeries, render, THEMES } = require('../scripts/star-chart.js')

const DAY = 86400, w = 1797724800
const weeks = [
  { week: w + 7 * DAY, total: 25, days: [25, 0, 0, 0, 0, 0, 0] },
  { week: w, total: 93, days: [0, 0, 0, 1, 7, 56, 29] }
]

test('Star 按天累计，不画还没到的日子', () => {
  const s = toSeries(weeks, w + 8 * DAY + 60)
  assert.deepEqual(s.map(p => p.n), [0, 1, 8, 64, 93, 118, 118])
  assert.deepEqual(toSeries([{ week: w, total: 0, days: [0, 0, 0, 0, 0, 0, 0] }], w + 8 * DAY), [])
})

test('折线图在只有一天和很多星时都没有坏坐标', () => {
  const one = toSeries(weeks, w + 3 * DAY)
  const many = Array.from({ length: 900 }, (_, i) => ({ t: w + i * DAY, n: i * 50 }))
  for (const s of [one, many]) assert.doesNotMatch(render(s, THEMES.light), /NaN|undefined|Infinity/)
})
