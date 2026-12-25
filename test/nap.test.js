const test = require('node:test')
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { join } = require('node:path')
const { readFileSync } = require('node:fs')
const { assess, review, examples, naps } = require('../src/theory')
const { prompt, check } = require('../lab/meeting')
const plan = require('../lab/plan.json')
const good = require('../lab/pass.json')
const bad = require('../lab/fail.json')
const calc = override => assess({ ...plan, ...override })
const cli = (args, input) => spawnSync(process.execPath, ['nap.js', ...args],
  { cwd: join(__dirname, '..'), encoding: 'utf8', input })

test('三组场景产生三种不同建议', () => {
  assert.deepEqual(examples.map(x => assess(x).decision), ['sleep', 'now', 'blocked'])
  assert.deepEqual(assess(examples[0]), calc())
})
test('文档中的收支示例与最坏成本', () => {
  assert.deepEqual(calc(), {decision:'sleep', title:'先睡大觉', saved:60, expected:60, worst:150, minChance:26})
})
test('恰好打平时不等，过线才等', () => {
  assert.equal(calc({chance:25}).saved, 0)
  assert.equal(calc({chance:25}).decision, 'now')
  assert.equal(calc({chance:26}).decision, 'sleep')
})
test('有人依赖时，正收益也不能等', () => {
  assert.equal(calc({chance:100, blocked:true}).decision, 'blocked')
})
test('失败一定会回到原方案，成功需核算延迟', () => {
  assert.equal(calc({chance:0}).saved, -30)
  assert.equal(calc({chance:100}).saved, 90)
})
test('无法盈利和零成本的边界', () => {
  assert.equal(calc({success:110}).minChance, null)
  assert.equal(calc({success:121, retry:0, cost:0}).minChance, null)
  assert.equal(calc({success:120, retry:0, cost:0}).minChance, null)
  assert.equal(calc({success:0, retry:0, cost:0}).minChance, 1)
})
test('最低百分比与逐一枚举的结果一致', () => {
  for (const now of [1,17,120,1000000]) for (const success of [0,1,15,320]) {
    for (const retry of [0,9,300]) for (const cost of [0,1,19]) {
      const scenario = {now,success,retry,cost}
      const min = calc(scenario).minChance
      for (let chance = 0; chance <= 100; chance++) {
        const v = calc({...scenario, chance})
        assert.equal(v.decision === 'sleep', min !== null && chance >= min)
        assert.equal(v.expected, (chance*success+(100-chance)*(now+retry)+100*cost)/100)
      }
    }
  }
})
test('拦截无效数字和未确认的交付条件', () => {
  for (const value of [-1, null, NaN, Infinity, 2.7, '10', 1000001]) assert.throws(() => calc({retry:value}))
  for (const value of [null, undefined, 'false', 0]) assert.throws(() => calc({blocked:value}))
  assert.throws(() => calc({chance:101}))
  assert.throws(() => calc({now:0}))
  assert.throws(() => review(plan, 0, -1))
})
test('一键版的截止日期留得出补救时间', () => {
  assert.equal(naps.soon.days, 0)
  assert.ok(naps.month.days > 0 && naps.month.days <= 15)
  assert.ok(naps.later.days > naps.month.days)
})
test('按实际总人工复盘，不重复扣重试时间', () => {
  assert.equal(review(plan,140,10), -30)
  assert.equal(review(plan,20,10), 90)
})
test('标准答案通过，构造错答未过', () => {
  assert.deepEqual(check(JSON.stringify(good)), [])
  assert.equal(check(JSON.stringify(bad)).length, 4)
})
test('拒绝伪 JSON、缺项、多余字段和顺序颠倒', () => {
  for (const raw of ['not json','null','{}','[null]',JSON.stringify(good.slice(1)),
    JSON.stringify([...good].reverse()), JSON.stringify(good.map(x => ({...x, extra:false})))]) {
    assert.ok(check(raw).length)
  }
})
test('只改变对象键顺序和空白仍通过', () => {
  assert.deepEqual(check(JSON.stringify(good.map(({id,owner,due}) => ({owner,due,id})),null,4)), [])
})
test('命令行与页面共用题面及计算逻辑', () => {
  assert.equal(cli(['prompt']).stdout.trim(),prompt)
  assert.deepEqual(JSON.parse(cli(['decide','-'],JSON.stringify(plan)).stdout),calc())
  assert.equal(JSON.parse(cli(['review','lab/plan.json','140','10']).stdout).savedVsEstimate,-30)
})
test('命令行区分通过、判题失败和参数错误', () => {
  assert.equal(cli(['check','lab/pass.json']).status,0)
  assert.equal(cli(['check','-'],JSON.stringify(bad)).status,1)
  assert.equal(cli(['decide','-'],'{}').status,2)
  assert.equal(cli(['review','lab/plan.json','9']).status,2)
})
test('睡觉榜状态合法，并与中文 README 一致', () => {
  const board = require('../lab/board')
  const readme = readFileSync(join(__dirname,'..','README.md'),'utf8')
  for (const r of board) {
    assert.ok(['睡醒了','还在睡','睡亏了','待复测'].includes(r.status))
    assert.ok(readme.includes(`| ${r.task} | ${r.status} | ${r.slept} | ${r.model} |`), r.task)
  }
})
test('离线页面只引用包内资源', () => {
  const html = readFileSync(join(__dirname,'..','index.html'),'utf8')
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1])
  assert.equal(new Set(ids).size, ids.length)
  // 普通外链可以有，图片、脚本和样式必须在包内。
  const local = html.replace(/<a\b[^>]*href="https:[^>]*>/g, '')
  for (const [,src] of local.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (src.startsWith('#')) assert.ok(ids.includes(src.slice(1)))
    else assert.ok(readFileSync(join(__dirname,'..',src.split('?')[0])).length > 0)
  }
  for(const [,id] of html.matchAll(/data-open="([^"]+)"/g)) assert.ok(ids.includes(id))
})
