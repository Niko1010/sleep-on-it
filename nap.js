#!/usr/bin/env node
'use strict'
const { readFileSync } = require('node:fs')
const { assess, examples, review } = require('./src/theory')
const { check, prompt } = require('./lab/meeting')

const help = `睡大觉理论 · Sleep on It
  node nap.js demo                      看三种示例
  node nap.js decide lab/plan.json       估算等待的收益，输出 JSON
  node nap.js review lab/plan.json 35 5  复盘，填实际人工分钟、延迟成本
  node nap.js prompt                    打印复测题原文
  node nap.js check lab/pass.json        检查模型的原始输出
文件名填 - 可从标准输入读取。check 通过返回 0，未通过返回 1，参数错误返回 2。`
const [command, file, minutes, cost] = process.argv.slice(2)
function read() {
  if (!file) throw Error('请指定文件名或 -')
  return readFileSync(file === '-' ? 0 : file, 'utf8')
}
function count(s) {
  if (!/^\d+$/.test(s)) throw Error('请指定两个非负整数')
  return Number(s)
}
try {
  switch (command) {
    case 'demo':
      for (const x of examples) {
        const r = assess(x)
        console.log(x.task + '  ｜  ' + r.title + '  ｜  ' +
          (x.blocked ? '有人在等或来不及补救' : '预期净收益 ' + r.saved + ' 分钟'))
      }
      break
    case 'decide':
      console.log(JSON.stringify(assess(JSON.parse(read())), null, 2))
      break
    case 'review':
      console.log(JSON.stringify({ savedVsEstimate: review(JSON.parse(read()), count(minutes), count(cost)) }))
      break
    case 'prompt': console.log(prompt); break
    case 'check': {
      const errors = check(read())
      console.log(JSON.stringify({ pass: !errors.length, errors }))
      process.exitCode = errors.length ? 1 : 0
      break
    }
    case undefined: case '-h': case '--help': console.log(help); break
    default: throw Error(help)
  }
} catch (e) {
  console.error(e.message)
  process.exitCode = 2
}
