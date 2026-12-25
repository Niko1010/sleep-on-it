'use strict'
;(() => {
  const $ = id => document.getElementById(id)
  const calc = $('calculator')
  const c = calc.elements
  const storage = 'sleep-on-it.v1'
  const fmt = n => String(Math.round(n * 100) / 100)
  let quick = 'later', detail = false, selected = 0, draft, editing, items = [], ephemeral = false
  const keys = ['now', 'success', 'retry', 'cost', 'chance']
  const plans = Nap.examples
  function show(id) {
    document.querySelector('dialog[open]')?.close()
    if (id === 'archive') render()
    $(id).showModal()
    $(id).scrollTop = 0
  }
  for (const d of document.querySelectorAll('dialog')) {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'close'
    b.textContent = '×'
    b.setAttribute('aria-label', '关闭')
    b.onclick = () => d.close()
    d.prepend(b)
    d.addEventListener('click', e => {
      if (e.target !== d) return
      const rect = d.getBoundingClientRect()
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) d.close()
    })
  }
  for (const el of document.querySelectorAll('[data-open]')) el.onclick = () => show(el.dataset.open)
  function read() {
    return { ...Object.fromEntries(keys.map(k => [k, c[k].valueAsNumber])), blocked: c.blocked.checked }
  }
  const day = iso => Number(iso.slice(5, 7)) + ' 月 ' + Number(iso.slice(8)) + ' 日'
  function calculate() {
    const card = document.querySelector('.receipt')
    $('start').hidden = !detail && quick === 'soon'
    if (!detail) {
      const n = Nap.naps[quick]
      card.dataset.mode = n.days ? 'sleep' : 'now'
      $('mark').textContent = n.days ? 'Zzz' : '!'
      $('verdict').textContent = n.title
      $('saving').textContent = n.days ? '最多睡到 ' + day(datePlus(n.days)) : '今晚就做'
      $('why').textContent = n.why
      $('start').disabled = false
      return
    }
    const x = read()
    c.chance.style.setProperty('--pct', x.chance + '%')
    $('percent').textContent = x.chance + '%'
    $('start').disabled = !calc.checkValidity()
    if ($('start').disabled) {
      $('verdict').textContent = '还差一点'
      $('saving').textContent = '请检查时间输入'
      $('why').textContent = '请填整数分钟，当前耗时最少 1 分钟，其他可以为 0。'
      $('equation').textContent = ''
      return
    }
    const r = Nap.assess(x)
    const chance = r.minChance === null ? '即使下次一定成功，也省不出时间。' :
      '把握至少要有 ' + r.minChance + '%，等待才划算。'
    card.dataset.mode = r.decision
    $('verdict').textContent = r.title
    $('mark').textContent = { now: '!', sleep: 'Zzz', blocked: '!!' }[r.decision]
    $('saving').textContent = x.blocked ? '这次别赌模型升级' : r.saved === 0 ? '两种做法刚好打平' :
      (r.saved > 0 ? '预计净省 ' : '等下去预计多花 ') + fmt(Math.abs(r.saved)) + ' 分钟'
    $('why').textContent = x.blocked ? '先处理会卡住别人的部分。剩下能独立完成的活，再单独算一次。' : chance + (r.saved > 0 ? '失败后得留出 ' + x.now + ' 分钟补救。' : '')
    $('equation').textContent = '按当前输入，' + x.chance + '% × (' + x.now + ' − ' + x.success + ') − ' + (100 - x.chance) +
      '% × ' + x.retry + ' − ' + x.cost + ' = ' + fmt(r.saved) + ' 分钟。最坏一条路径折合 ' + r.worst + ' 分钟。' +
      (x.blocked ? '当前有交付约束，收益不参与决策。' : '')
  }
  function preset(i) {
    selected = i
    for (const k of keys) c[k].value = plans[i][k]
    c.blocked.checked = plans[i].blocked
    Array.from($('presets').children).forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
    calculate()
  }
  plans.forEach((plan, i) => {
    const b = document.createElement('button')
    b.textContent = plan.task
    b.onclick = () => preset(i)
    $('presets').append(b)
  })
  for (const [key, n] of Object.entries(Nap.naps)) {
    const b = document.createElement('button')
    b.dataset.key = key
    node(b, 'span', n.label)
    node(b, 'small', n.hint)
    b.onclick = () => { quick = key; mode(false) }
    $('when').append(b)
  }
  function mode(on) {
    detail = on
    $('quick').hidden = on
    $('calculator').hidden = $('presets').hidden = $('how').hidden = !on
    $('mode').textContent = on ? '算了，太麻烦' : '我想细算'
    $('hint').textContent = on ? '示例数字仅供试算。时间包括检查和返工，等待本身不算人工。' : '两周和三个月是经验值，别当真。'
    for (const b of $('when').children) b.setAttribute('aria-pressed', String(b.dataset.key === quick))
    calculate()
  }
  $('mode').onclick = () => mode(!detail)
  for (const k of keys.slice(0, 4)) c[k].max = '1000000'
  calc.oninput = calculate
  calc.onsubmit = e => e.preventDefault()
  preset(0)
  mode(false)

  function datePlus(days) {
    const d = new Date()
    d.setDate(d.getDate() + days)
    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
  }
  const id = () => globalThis.crypto.randomUUID?.() ?? Date.now() + '-' + Math.random().toString(36).slice(2)
  const recordForm = $('recordForm')
  const reviewForm = $('reviewForm')
  function count() { $('count').textContent = items.length ? ' (' + items.length + ')' : '' }
  function persist() {
    try {
      localStorage.setItem(storage, JSON.stringify(items))
      ephemeral = false
    } catch { ephemeral = true }
    count()
    show('archive')
  }
  try {
    const raw = JSON.parse(localStorage.getItem(storage) ?? '[]')
    if (!Array.isArray(raw)) throw Error()
    for (const r of raw) {
      if (r.quick ? !Nap.naps[r.quick] : !Nap.assess(r.plan)) throw Error()
      if (![r.id, r.task, r.criterion, r.date, r.created].every(v => typeof v === 'string')) throw Error()
      if (r.review && !r.quick) Nap.review(r.plan, r.review.minutes, r.review.cost)
    }
    items = raw
  } catch { ephemeral = true }
  count()
  $('start').onclick = () => {
    const field = recordForm.elements
    field.criterion.required = detail
    $('criterionLabel').textContent = detail ? '怎么才算做完' : '怎么才算做完（可以不填）'
    if (!detail) {
      draft = null
      recordForm.reset()
      field.date.min = datePlus(0)
      field.date.value = datePlus(Nap.naps[quick].days)
      $('recap').textContent = '日期已经帮你填好了。保存后可以下载日历，到那天叫你起床。'
      show('record')
      field.task.focus()
      return
    }
    draft = read()
    const v = Nap.assess(draft)
    const f = recordForm.elements
    f.task.value = plans[selected].task
    f.criterion.value = plans[selected].criterion
    f.date.min = datePlus(0)
    f.date.value = datePlus(v.decision === 'sleep' ? 7 : 0)
    $('recap').textContent = '当前建议「' + v.title + '」。' + (draft.blocked ? '先处理交付，再回来记录结果。' : '现在做估计用 ' + draft.now + ' 分钟，等一等折合 ' + fmt(v.expected) + ' 分钟。')
    show('record')
    f.task.select()
  }
  function nonEmpty(field) {
    field.setCustomValidity(field.value.trim() ? '' : '请填点内容')
    return field.reportValidity()
  }
  for (const form of [recordForm,reviewForm]) form.oninput = e => e.target.setCustomValidity('')
  recordForm.onsubmit = e => {
    e.preventDefault()
    const f = recordForm.elements
    if (!nonEmpty(f.task) || (draft && !nonEmpty(f.criterion))) return
    items.unshift({ id: id(), task: f.task.value.trim(), criterion: f.criterion.value.trim(),
      created: datePlus(0), date: f.date.value, ...(draft ? { plan: draft } : { quick }) })
    persist()
  }
  function openReview(r) {
    editing = r
    reviewForm.reset()
    $('reviewInfo').textContent = [r.task, r.criterion].filter(Boolean).join(' · ')
    for (const el of reviewForm.querySelectorAll('[data-full]')) el.hidden = !!r.quick
    for (const k of ['minutes', 'cost']) reviewForm.elements[k].disabled = !!r.quick
    const f = reviewForm.elements
    if (!r.quick) f.cost.value = r.review?.cost ?? r.plan.cost
    if (r.review) {
      if (!r.quick) f.minutes.value = r.review.minutes
      f.model.value = r.review.model
      f.fallback.checked = r.review.fallback
    }
    show('review')
  }
  reviewForm.onsubmit = e => {
    e.preventDefault()
    const f = reviewForm.elements
    if (!nonEmpty(f.model)) return
    editing.review = { model: f.model.value.trim(), date: datePlus(0),
      ...(editing.quick ? {} : { minutes: f.minutes.valueAsNumber, cost: f.cost.valueAsNumber }), fallback: f.fallback.checked }
    persist()
  }
  function result(r) {
    if (!r.review) return ''
    const v = r.review
    if (r.quick) return v.fallback ? '睡亏了，没等来，最后用了老办法。' : '睡赢了，' + v.model + ' 搞定的。'
    const saved = Nap.review(r.plan, v.minutes, v.cost)
    return '与原估算相比，' + (saved === 0 ? '刚好打平' : (saved > 0 ? '省了 ' : '多花了 ') + Math.abs(saved) + ' 分钟') +
      '。' + v.model + (v.fallback ? '，最终回退到老办法。' : '。')
  }
  function node(parent, tag, value, cls = '') {
    const el = document.createElement(tag)
    el.className = cls
    el.textContent = value
    parent.append(el)
    return el
  }
  function render() {
    const area = $('entries')
    area.replaceChildren()
    $('storageHint').textContent = ephemeral ? '浏览器无法使用本地记录，请在关闭前导出 Markdown。' : '仅在当前浏览器保存。清除浏览数据前请导出。'
    $('export').disabled = !items.length
    if (!items.length) node(area,'p','这里还没有实验。先试算一件事，记下验收标准，等模型更新后再来。')
    for (const r of items) {
      const art = node(area, 'article', '')
      const plan = r.quick ? Nap.naps[r.quick] : Nap.assess(r.plan)
      node(art, 'h3', r.task)
      if (r.criterion) node(art, 'p', r.criterion)
      node(art, 'p', (r.quick ? '' : '原估 ' + r.plan.now + ' 分钟 · ') + plan.title + ' · ' + (r.review ? '复盘于 ' + r.review.date : '复测日 ' + r.date),'note')
      if (r.review) node(art,'p', result(r),'pull')
      const buttons = node(art, 'div', '', 'actions')
      node(buttons,'button',r.review ? '修改复盘' : '醒了，复盘').onclick = () => openReview(r)
      if (!r.review) node(buttons,'button','下载日历').onclick = () => calendar(r)
      const remove = node(buttons, 'button', '删除', 'delete')
      remove.onclick = () => {
        if (remove.textContent === '删除') {
          remove.textContent = '确认删除？'
          setTimeout(() => { remove.textContent = '删除' }, 3500)
          return
        }
        items = items.filter(x => x !== r)
        persist()
      }
    }
  }
  $('again').onclick = () => {
    $('archive').close()
    if (detail) c.now.select()
    else $('when').querySelector('[aria-pressed=true]').focus()
  }
  function download(text, type, name) {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([text], { type }))
    a.download = name
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
  }
  function calendar(r) {
    const stamp = new Date().toISOString().replace(/[-:]/g,'').split('.')[0] + 'Z'
    // Deliberately leave private task details out of synced calendars.
    const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Sleep on It//Nap 0.1//ZH','BEGIN:VEVENT',
      'UID:' + r.id + '@sleep-on-it.invalid','DTSTAMP:' + stamp,'DTSTART;VALUE=DATE:' + r.date.replaceAll('-',''),
      'SUMMARY:睡大觉理论 · 今天复测一次','END:VEVENT','END:VCALENDAR','']
    download(lines.join('\r\n'),'text/calendar;charset=utf-8','sleep-on-it-' + r.date + '.ics')
  }
  function md(s) {
    return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
      .replace(/[\\*`_[\]()!|#]/g, '\\$&').replace(/[\r\n]+/g, ' ')
  }
  $('export').onclick = () => {
    const doc = items.map(r => {
      const a = r.review
      if (r.quick) return ['## ' + md(r.task), '记录于 ' + r.created + '，最多睡到 ' + r.date,
        ...(r.criterion ? ['验收标准：' + md(r.criterion)] : []), '建议：' + Nap.naps[r.quick].title,
        a ? a.date + ' 复盘。' + md(result(r)) : '还在睡'].join('\n\n')
      const p = r.plan, v = Nap.assess(p)
      return ['## ' + md(r.task), '记录于 ' + r.created + '，计划复测 ' + r.date, '验收标准：' + md(r.criterion),
        '原估 ' + p.now + ' 分钟，成功需 ' + p.success + '，重试失败额外花 ' + p.retry + '，延迟代价 ' + p.cost + '。成功把握 ' + p.chance + '%。',
        '交付约束：' + (p.blocked ? '有' : '无') + '。建议：' + v.title + (p.blocked ? '' : '，预期净省 ' + v.saved + ' 分钟。'),
        a ? a.date + ' 复盘，人工 ' + a.minutes + ' 分钟，实际延迟代价 ' + a.cost + '。' + md(result(r)) : '待复测'].join('\n\n')
    })
    download('# 睡大觉实验记录\n\n' + doc.join('\n\n---\n\n') + '\n','text/markdown;charset=utf-8','sleep-on-it-' + datePlus(0) + '.md')
  }
  for (const r of Board) {
    const tr = node($('board'), 'tr', '')
    node(tr, 'th', r.task).scope = 'row'
    const cell = node(tr, 'td', '')
    node(cell, 'span', r.status, 'tag').dataset.status = r.status
    node(tr, 'td', r.slept).dataset.label = '睡了多久'
    node(tr, 'td', r.model).dataset.label = '叫醒它的模型'
  }
  $('prompt').value = Meeting.prompt
  $('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(Meeting.prompt)
      $('copy').textContent = '已复制'
    } catch {
      $('prompt').select()
      $('copy').textContent = '已选中，请手动复制'
    }
    setTimeout(() => { $('copy').textContent = '复制完整题目' }, 2500)
  }
  function grade() {
    const errors = Meeting.check($('answer').value)
    $('score').classList.toggle('error', !!errors.length)
    $('score').textContent = errors.length ? '未通过 · ' + errors.join('，') : '通过！三条行动项、日期和负责人均正确。'
  }
  $('check').onclick = grade
  $('answer').oninput = () => { $('score').textContent = '' }
  $('sample').onclick = () => {
    $('answer').value = '[{"id":"A","owner":"林禾","due":"2026-12-30"},{"id":"B","owner":"方川","due":"2026-12-31"},{"id":"E","owner":"林禾","due":"2027-01-01"}]'
    grade()
  }
  $('clear').onclick = () => { $('answer').value = ''; $('answer').oninput(); $('answer').focus() }
})()
