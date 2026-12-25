// One implementation, shared by the offline page and the CLI. All time inputs
// are whole minutes. Arithmetic stays in hundredths until presentation.
const Nap = (() => {
  const examples = [
    { task: '整理访谈录音', criterion: '列出每个已确认的行动项、负责人和截止日期，逐条核对原文。', now: 120, success: 20, retry: 20, cost: 10, chance: 75, blocked: false },
    { task: '调一个提示词', criterion: '用固定的 10 个输入回放，至少 9 条符合格式，不得漏掉关键字段。', now: 40, success: 15, retry: 30, cost: 10, chance: 30, blocked: false },
    { task: '明早交方案', criterion: '按约定交付，经同事复核所有数字和来源。', now: 90, success: 25, retry: 15, cost: 0, chance: 85, blocked: true }
  ]
  // Rules of thumb, not predictions. Half a month leaves time to do it by hand.
  const naps = {
    soon: { label: '明天就要', hint: '有人在等也算', days: 0, title: '别睡了，干活', why: '来不及等新模型了。能交给现在的 AI 就交，剩下的自己来。' },
    month: { label: '一个月内', hint: '还有点余地', days: 15, title: '先睡两周', why: '到时候让 AI 再试一次。还不行就自己干，剩下的时间来得及。' },
    later: { label: '不急', hint: '做不做都行的那种', days: 90, title: '先睡三个月', why: '中间出了新模型，就起来试一次，不行接着睡。睡到这天还没等来，就自己干。' }
  }
  function integer(value, key, max = 1000000, min = 0) {
    if (!Number.isSafeInteger(value) || value < min || value > max) {
      throw new RangeError(key + ' 应为 ' + min + ' 至 ' + max + ' 的整数')
    }
  }
  function assess(input) {
    const { now, success, retry, cost, chance, blocked } = input
    integer(now, 'now', 1000000, 1)
    for (const [key, value] of Object.entries({ success, retry, cost })) integer(value, key)
    integer(chance, 'chance', 100)
    if (typeof blocked !== 'boolean') throw new TypeError('blocked 必须明确填写 true 或 false')
    // Successful retry includes all human checks. Failed retry is EXTRA work
    // before reverting to the current best method. Delay cost applies either way.
    const gain = now - success
    const margin = chance * gain - (100 - chance) * retry - 100 * cost
    const threshold = gain > cost ? Math.floor(100 * (retry + cost) / (gain + retry)) + 1 : null
    const decision = blocked ? 'blocked' : margin > 0 ? 'sleep' : 'now'
    return {
      decision,
      title: { sleep: '先睡大觉', now: '现在就做', blocked: '先保交付' }[decision],
      saved: margin / 100,
      expected: (100 * now - margin) / 100,
      worst: Math.max(success, now + retry) + cost,
      minChance: threshold
    }
  }
  function review(input, minutes, cost) {
    assess(input)
    integer(minutes, 'minutes')
    integer(cost, 'cost')
    return input.now - minutes - cost
  }
  return { assess, review, examples, naps }
})()
if (typeof module !== 'undefined' && module.exports) module.exports = Nap
