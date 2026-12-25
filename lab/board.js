// 睡觉榜的数据。加一行就能更新，双击 index.html 也能显示。
// status 只有四种：睡醒了、还在睡、睡亏了、待复测。
const Board = [
  { task: 'ARC-AGI 图形推理', status: '睡醒了', slept: '5 年 1 个月', model: 'o3' },
  { task: 'MATH 数学竞赛题', status: '睡醒了', slept: '3 年 6 个月', model: 'o1' },
  { task: 'HumanEval 编程题', status: '睡醒了', slept: '2 年 10 个月', model: 'GPT-4o' },
  { task: 'MMLU 综合知识', status: '睡醒了', slept: '2 年 6 个月', model: 'GPT-4' },
  { task: 'BIG-Bench-Hard', status: '睡醒了', slept: '1 年 8 个月', model: 'Claude 3.5 Sonnet' },
  { task: '本项目的会议纪要题', status: '待复测', slept: '—', model: '—' }
]
if (typeof module !== 'undefined' && module.exports) module.exports = Board
