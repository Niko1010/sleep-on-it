// Synthetic fixture. Never include the reference answer in a model request.
const Meeting = (() => {
  const prompt = `只提取下列会议记录散会时确定要做的事。排除建议、已取消的安排和未满足条件的动作。按事项首次出现的先后顺序排列。以最后的明确更正为准。
仅返回 JSON 数组，不加代码围栏或其他文字。每项恰有三个字符串字段，id 使用记录中的大写字母，owner 使用人名原文，due 写成 YYYY-MM-DD，未定填空字符串。

会议日期为 2026 年 12 月 29 日，所有相对日期均以本次会议为基准。
A. 林禾说：“我明天把录音整理好。”
B. 方川建议元旦前寄出样机。他补充说：“等预算批下来我就寄。”散会前预算仍未批。
C. 卓宁说：“我会在后天完成校对。”
D. 方川说：“最终目录我来整理，日期下次再定。”
更正：A 的负责人改为卓宁，交付时间推迟到明年 1 月 2 日。卓宁确认。
散会前：C 取消，D 照旧。林禾确认 E 由她负责，元旦当天发出邀请。`
  const key = [
    { id: 'A', owner: '卓宁', due: '2027-01-02' },
    { id: 'D', owner: '方川', due: '' },
    { id: 'E', owner: '林禾', due: '2027-01-01' }
  ]
  function check(raw) {
    let actual
    try { actual = JSON.parse(raw) } catch { return ['输出不是有效的纯 JSON'] }
    if (!Array.isArray(actual)) return ['最外层应为数组']
    const errors = []
    if (actual.length !== key.length) errors.push('行动项数量不符')
    key.forEach((expected, i) => {
      const item = actual[i]
      const row = '第 ' + (i + 1) + ' 项'
      if (!item || Array.isArray(item) || typeof item !== 'object') {
        errors.push(row + ' 缺失或格式错误')
        return
      }
      if (Object.keys(item).some(k => !Object.hasOwn(expected, k))) errors.push(row + ' 含多余字段')
      for (const k of Object.keys(expected)) {
        if (item[k] !== expected[k]) errors.push(row + '的' + ({ id: '编号', owner: '负责人', due: '日期' })[k] + '有误')
      }
    })
    return errors
  }
  return { prompt, check }
})()
if (typeof module !== 'undefined' && module.exports) module.exports = Meeting
