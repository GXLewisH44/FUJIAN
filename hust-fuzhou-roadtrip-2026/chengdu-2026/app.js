/* 所有修改都独立保存在成都页面，不写入国庆或通用计划器的数据。 */
(() => {
  'use strict';
  const DATA = window.CHENGDU_TRIP;
  const KEY = 'chengdu-public-transit-2026-v1';
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const clone = value => JSON.parse(JSON.stringify(value));
  const fresh = () => ({ version: 1, planRevision: DATA.revision || 1, starts: {}, stops: {}, checks: Object.fromEntries(DATA.bookings.filter(item => item.confirmed).map(item => [item.id, true])), ticket: 'adult' });
  const timeValid = value => /^([01]\d|2[0-3]):[0-5]\d$/.test(value || '');
  const minutes = value => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
  const hm = value => `${String(Math.floor((value % 1440) / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
  const duration = value => value >= 60 ? `${Math.floor(value / 60)}小时${value % 60 ? `${value % 60}分` : ''}` : `${value}分钟`;
  const departLabel = stop => stop.id === 'airport20' ? '21:50航班起飞（固定）' : `${hm(stop.depart)}离开${stop.depart >= 1440 ? '（跨日）' : ''}`;
  const icons = {
    rain: '<path d="M7 22H6a5 5 0 0 1-.6-10A8 8 0 0 1 21 10a6 6 0 0 1 4 11h-2M10 25l-2 5m9-5-2 5m9-5-2 5"/>',
    cloud: '<path d="M9 26H7a6 6 0 0 1-.8-12A9 9 0 0 1 23 12a7 7 0 0 1 3 14H9Z"/><path d="M24 5V2m7 6 2-2M15 7l-2-2"/>',
    sun: '<circle cx="18" cy="18" r="7"/><path d="M18 2v4m0 24v4M2 18h4m24 0h4M6.7 6.7l2.8 2.8m17 17 2.8 2.8m0-22.6-2.8 2.8m-17 17-2.8 2.8"/>'
  };
  let state = fresh();
  let storageOK = true;
  let editing = false;
  let startupMessage = '';

  function validate(raw) {
    if (!raw || typeof raw !== 'object' || raw.version !== 1) throw new Error('这不是当前成都攻略的有效备份。');
    const out = fresh();
    out.planRevision = Number.isInteger(raw.planRevision) ? raw.planRevision : 1;
    out.ticket = raw.ticket === 'student' ? 'student' : 'adult';
    DATA.days.forEach(day => {
      if (timeValid(raw.starts?.[day.id])) out.starts[day.id] = raw.starts[day.id];
      day.stops.forEach(stop => {
        const aliases = { temple19: 'temple20', jinli19: 'jinli20', wide20: 'wide19' };
        const edit = raw.stops?.[stop.id] || raw.stops?.[aliases[stop.id]];
        if (!edit || typeof edit !== 'object') return;
        const next = {};
        if (stop.optional && Object.hasOwn(edit, 'skip')) next.skip = edit.skip === true;
        ['travel', 'stay'].forEach(key => {
          if (Object.hasOwn(edit, key)) {
            if (!Number.isInteger(edit[key]) || edit[key] < 0 || edit[key] > 1440) throw new Error('路程与停留应为0—1440之间的整数分钟。');
            next[key] = edit[key];
          }
        });
        ['name', 'detail'].forEach(key => { if (typeof edit[key] === 'string') next[key] = edit[key].slice(0, key === 'name' ? 120 : 2000); });
        if (Object.hasOwn(edit, 'earliest')) {
          if (edit.earliest !== '' && !timeValid(edit.earliest)) throw new Error('最早开始时间格式不正确。');
          next.earliest = edit.earliest;
        }
        out.stops[stop.id] = next;
      });
    });
    DATA.bookings.forEach(item => { if (Object.hasOwn(raw.checks || {}, item.id)) out.checks[item.id] = raw.checks[item.id] === true; });
    return out;
  }

  try { const saved = localStorage.getItem(KEY); if (saved) state = validate(JSON.parse(saved)); }
  catch (_) { startupMessage = '未能读取之前的修改，已载入原始攻略。可尝试导入备份。'; }
  function upgradeState(incoming) {
    if (incoming.planRevision >= DATA.revision) return '';
    if (incoming.planRevision < 3) ['temple', 'water', 'rail'].forEach(id => { incoming.checks[id] = false; });
    if (incoming.planRevision < 4) DATA.bookings.filter(item => item.confirmed).forEach(item => { incoming.checks[item.id] = true; });
    if (incoming.planRevision < 7) incoming.checks['sxd-bus'] = false;
    if (incoming.planRevision < 8) { incoming.checks['djy-bus'] = false; incoming.checks.rail = false; }
    incoming.planRevision = DATA.revision;
    return '19日去程已改武侯祠直通车，旧的犀浦换乘与去程城际两站已替换；目标12:00集合、12:30发车、14:20入园，最终按车票核对。回程仍是离堆公园至犀浦城际＋地铁。都江堰交通两项需重新确认，门票与其他编辑保留；旧去程两站的自定义编辑不沿用到大巴。';
  }
  const upgradeMessage = upgradeState(state);
  if (upgradeMessage) startupMessage = upgradeMessage;

  function message(text, error = false) { $('message').textContent = text; $('message').hidden = !text; $('message').classList.toggle('error', error); }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); storageOK = true; }
    catch (_) { storageOK = false; message('当前浏览器无法保存，请导出备份保留修改。', true); }
    $('save-status').textContent = storageOK ? '修改已保存在当前浏览器' : '未保存 · 请导出备份';
  }
  function compute(day) {
    let cursor = minutes(state.starts[day.id] || day.start);
    let travel = 0;
    let stay = 0;
    let previousId = '';
    const stops = day.stops.map(original => {
      const stop = { ...original, ...state.stops[original.id] };
      if (stop.skip && original.optional) return { ...stop, arrival: cursor, begin: cursor, depart: cursor, wait: 0, travel: 0, stay: 0 };
      if (original.travelByOrigin?.[previousId] !== undefined && !Object.hasOwn(state.stops[original.id] || {}, 'travel')) stop.travel = original.travelByOrigin[previousId];
      travel += stop.travel;
      stay += stop.stay;
      const arrival = cursor + stop.travel;
      const begin = stop.earliest ? Math.max(arrival, minutes(stop.earliest)) : arrival;
      const depart = begin + stop.stay;
      cursor = depart;
      previousId = stop.id;
      return { ...stop, arrival, begin, depart, wait: begin - arrival };
    });
    return { stops, end: cursor, travel, stay };
  }
  function mapURL(stop) { return `https://uri.amap.com/search?keyword=${encodeURIComponent(stop.place || stop.name)}&city=${encodeURIComponent(stop.city || '成都')}&view=map&src=chengdu-trip`; }
  function stopHTML(stop, day) {
    const time = stop.skip ? '跳过' : hm(stop.arrival);
    const controls = stop.optional ? `<label class="skip-stop"><input type="checkbox" data-skip="${stop.id}" data-day="${day.id}" ${stop.skip ? 'checked' : ''}>跳过此站</label>` : '';
    const original = day.stops.find(item => item.id === stop.id);
    const saved = state.stops[stop.id] || {};
    return `<article class="stop ${stop.skip ? 'skipped' : ''}" data-stop-id="${esc(stop.id)}"><div class="time-col"><span data-arrival>${time}</span><small>${stop.skip ? '不计入时间' : `抵达${stop.arrival >= 1440 ? ` · 次${Math.floor(stop.arrival / 1440)}日` : ''}`}</small></div><div class="stop-body"><div class="stop-top"><h4 data-title>${esc(stop.name)}</h4>${stop.important ? '<span class="tag must">重点安排</span>' : stop.optional ? '<span class="tag">可缩短 / 可删</span>' : ''}</div><div class="stop-mode">${esc(stop.mode)} · 路程 <span data-travel>${stop.travel}</span> 分 · 停留 <span data-stay>${stop.stay}</span> 分 · <span data-depart>${hm(stop.depart)}离开${stop.depart >= 1440 ? '（跨日）' : ''}</span></div><p class="wait" data-wait ${stop.wait ? '' : 'hidden'}>到达后等到 ${esc(stop.earliest || '')} 开始，预留 ${stop.wait} 分钟。</p><p class="stop-detail" data-detail>${esc(stop.detail)}</p><div class="stop-bottom"><a href="${mapURL(stop)}" target="_blank" rel="noopener noreferrer">高德找地点</a><button class="copy-place" data-copy="${esc(stop.place)}">复制地点</button><span>${esc(stop.cost || '')}</span></div></div><div class="edit-fields">${controls}<label>路程分钟<input type="number" min="0" max="1440" step="1" data-edit="travel" data-day="${day.id}" data-stop="${stop.id}" value="${saved.travel ?? original.travel}"></label><label>停留分钟<input type="number" min="0" max="1440" step="1" data-edit="stay" data-day="${day.id}" data-stop="${stop.id}" value="${saved.stay ?? original.stay}"></label><label>最早开始时间<input type="time" data-edit="earliest" data-day="${day.id}" data-stop="${stop.id}" value="${esc(stop.earliest || '')}"></label><label class="wide">地点显示名称<input maxlength="120" data-edit="name" data-day="${day.id}" data-stop="${stop.id}" value="${esc(stop.name)}"></label><label class="wide">安排与备注<textarea rows="2" maxlength="2000" data-edit="detail" data-day="${day.id}" data-stop="${stop.id}">${esc(stop.detail)}</textarea></label></div></article>`;
  }
  function deadline(day, result) {
    const stop = result.stops.find(item => item.id === day.warningStop);
    const late = stop.arrival > day.deadline;
    if (day.id === 'd19') {
      const venue = result.stops.find(item => item.id === day.cutoffStop);
      const venueLate = venue.depart > day.cutoffAt;
      return { late: venueLate || stop.depart > day.deadline, text: `${venueLate ? '日间景区游览已偏晚，请缩短锦里、午饭或提前出发。' : ''}都江堰预计${hm(venue.depart)}结束，目标17:15前。${day.deadlineLabel}；当前返程模型${hm(stop.depart)}，并非已确认车次。若改更晚车，先核对犀浦末班地铁。` };
    }
    const checkout = result.stops.find(item => item.id === day.checkoutStop);
    const checkoutLate = checkout && checkout.depart > day.checkoutBy;
    const checkoutText = checkout ? `预计${hm(checkout.depart)}办完退房，最晚${hm(day.checkoutBy)}；${checkoutLate ? '请缩短回房休息或提前返回酒店。' : ''}` : '';
    const gate = result.stops.find(item => item.id === day.gateStop);
    const gateLate = gate && gate.arrival > day.gateBy;
    const gateText = gate ? `；预计${hm(gate.arrival)}到登机口，规划目标${hm(day.gateBy)}，实际登机截止按航司通知${gateLate ? '，请提前结束市区晚饭并缩短其他停留' : ''}。` : '';
    return { late: late || checkoutLate || gateLate, text: checkoutText + (late ? `当前计划${hm(stop.arrival)}抵达机场，超过${hm(day.deadline)}目标，请缩短前面停留或提早出发。${day.deadlineLabel}。` : day.deadlineLabel) + gateText };
  }
  function renderDays() {
    $('days').innerHTML = DATA.days.map(day => {
      const result = compute(day);
      const cut = deadline(day, result);
      return `<section class="day ${day.color}" id="${day.id}" aria-label="${day.date} ${day.short}"><header class="day-side"><div class="day-number">${day.date.slice(-2)}</div><div class="day-date">2026年12月 · ${day.weekday}</div><h3>${day.title}</h3><p>${day.subtitle}</p><div class="day-weather">${day.city} · ${day.weather} · ${day.temperature}</div><p>${day.note}</p><label class="start-field">当天出发<input aria-label="${day.short}当天出发时间" type="time" data-start="${day.id}" value="${state.starts[day.id] || day.start}"></label><div class="day-total">计划结束<strong data-end>${hm(result.end)}${result.end >= 1440 ? '（跨日）' : ''}</strong><div data-total>交通 ${duration(result.travel)} · 停留 ${duration(result.stay)}</div></div><div class="hard-cutoff ${cut.late ? 'late' : ''}" role="status" data-cutoff>${cut.text}</div></header><div class="timeline">${result.stops.map(stop => stopHTML(stop, day)).join('')}</div><div class="day-tips"><strong>这天记住</strong><ul>${day.tips.map(tip => `<li>${esc(tip)}</li>`).join('')}</ul></div></section>`;
    }).join('');
    document.body.classList.toggle('editing', editing);
    DATA.days.forEach(refreshDay);
  }
  function refreshDay(day) {
    const result = compute(day);
    const root = $(day.id);
    root.querySelector('[data-end]').textContent = `${hm(result.end)}${result.end >= 1440 ? '（跨日）' : ''}`;
    root.querySelector('[data-total]').textContent = `交通 ${duration(result.travel)} · 停留 ${duration(result.stay)}`;
    const cut = deadline(day, result);
    root.querySelector('[data-cutoff]').textContent = cut.text;
    root.querySelector('[data-cutoff]').classList.toggle('late', cut.late);
    result.stops.forEach(stop => {
      const article = root.querySelector(`[data-stop-id="${stop.id}"]`);
      article.querySelector('[data-arrival]').textContent = stop.skip ? '跳过' : hm(stop.arrival);
      article.querySelector('.time-col small').textContent = stop.skip ? '不计入时间' : `抵达${stop.arrival >= 1440 ? ` · 次${Math.floor(stop.arrival / 1440)}日` : ''}`;
      article.querySelector('[data-title]').textContent = stop.name;
      article.querySelector('[data-detail]').textContent = stop.detail;
      article.querySelector('[data-travel]').textContent = stop.travel;
      const routeInput = article.querySelector('[data-edit="travel"]');
      if (!stop.skip && !Object.hasOwn(state.stops[stop.id] || {}, 'travel') && document.activeElement !== routeInput) routeInput.value = stop.travel;
      article.querySelector('[data-stay]').textContent = stop.stay;
      article.querySelector('[data-depart]').textContent = departLabel(stop);
      const wait = article.querySelector('[data-wait]');
      wait.hidden = !stop.wait;
      wait.textContent = `到达后等到 ${stop.earliest || ''} 开始，预留 ${stop.wait} 分钟。`;
    });
    renderNightSummary();
    renderMeals();
  }
  function renderMeals() {
    const target = $('meal-cards');
    if (!target) return;
    target.innerHTML = DATA.days.map(day => `<article class="meal-day"><h3>12月${day.date.slice(-2)}日 · ${esc(day.short)}</h3>${compute(day).stops.filter(stop => stop.meal && !stop.skip).map(stop => {
      const meal = stop.meal;
      const price = meal.budget[0] === 0 && meal.budget[1] === 0 ? '酒店已含' : `预算${meal.budget[0]}—${meal.budget[1]}元`;
      return `<section class="meal-row"><div class="meal-meta"><strong>${esc(meal.type)}</strong><span>${hm(stop.begin)}—${hm(stop.depart)}</span></div><h4>${esc(meal.restaurant)}</h4><p>${esc(meal.order)}</p><p class="meal-price">${price}</p><p class="meal-note">${esc(meal.hours)}</p><details><summary>排队、停售时怎么换</summary><p>${esc(meal.backup)}</p></details><div class="meal-links"><a href="${mapURL(stop)}" target="_blank" rel="noopener noreferrer">高德找这家</a>${meal.source ? `<a href="${esc(meal.source)}" target="_blank" rel="noopener noreferrer">门店资料</a>` : ''}<a href="#${day.id}">当天时间表</a></div></section>`;
    }).join('')}</article>`).join('');
  }
  function renderNightSummary() {
    const target = $('night-cards');
    if (!target) return;
    const first = compute(DATA.days[0]);
    const second = compute(DATA.days[1]);
    const night18 = first.stops.find(stop => stop.id === 'night18');
    const night19 = second.stops.filter(stop => stop.id === 'bridge19' && !stop.skip);
    const range = stops => stops.length ? `${hm(stops[0].begin)}—${hm(stops.at(-1).depart)}` : '已全部跳过';
    const firstText = night18.skip ? '已跳过春熙路夜游，直接回酒店。' : '春熙路步行街、IFS与太古里在同一片区，返程直通车下来吃饭后步行串联，不用先回酒店再折返。';
    const secondText = night19.length ? '武侯祠直通车到都江堰后，顺路留下看南桥、天府源廊桥的江面光影，回程仍按已购城际车票衔接；不默认夜间有回武侯祠的大巴。若偏爱金色古桥，安顺廊桥也可作为18日晚替代路线。' : '已跳过南桥夜景，可以提前返成都；按已经购买的返程车次调整候车时间。';
    target.innerHTML = `<article class="night-card"><span class="small-label">12月18日 · 春熙路片区</span><h3>老街的热闹，太古里的灯。</h3><strong>${range(night18.skip ? [] : [night18])}</strong><p>${esc(firstText)}</p><a href="#d18">在时间表里调整这一晚</a></article><article class="night-card"><span class="small-label">12月19日 · 都江堰南桥</span><h3>晚饭后，留给一江蓝。</h3><strong>${range(night19)}</strong><p>${esc(secondText)}亮灯时间以当天为准，按已购车票至少提前45分钟离开江边；返城后不再追市区夜景。</p><a href="#d19">查看半日景区与夜游衔接</a></article>`;
  }
  function renderWeather() {
    $('weather-cards').innerHTML = DATA.days.map((day, index) => `<article class="weather-card"><p class="weather-date">12月${day.date.slice(-2)}日 · ${day.weekday} · ${day.city}</p><h3>${day.short}</h3><div class="weather-line"><svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">${icons[day.icon]}</svg><strong>${day.temperature}</strong><span>${day.weather}</span></div><a href="${DATA.sources[index][1]}" target="_blank" rel="noopener noreferrer">打开当地最新预报</a><p>${index === 0 ? '主要室内看展，小雨不必取消。' : index === 1 ? '上午武侯祠，下午水利工程，备雨具看夜景。' : '晴天慢逛巷子，返程日留在市区。'}</p></article>`).join('');
  }
  function renderTransport() {
    $('transport-cards').innerHTML = DATA.transport.map(group => `<article class="transport-group"><div class="transport-title"><h3>${group.title}</h3><span>${group.label}</span></div><p>${group.lead}</p><div class="transport-options">${group.choices.map(choice => `<section class="transport-option ${choice.recommended ? 'recommended' : ''}"><h4>${choice.name}</h4><div class="fare-time"><strong>${choice.fare}</strong><span>${choice.time}</span></div><div class="changes">${choice.changes}</div><p>${choice.detail}</p><a href="${choice.link}" target="_blank" rel="noopener noreferrer">查看线路与购票参考</a></section>`).join('')}</div></article>`).join('');
  }
  function renderBookings() {
    $('booking-list').innerHTML = DATA.bookings.map(item => `<article class="booking ${state.checks[item.id] ? 'done' : ''}"><input type="checkbox" id="check-${item.id}" data-check="${item.id}" ${state.checks[item.id] ? 'checked' : ''}><div>${item.badge ? `<span class="booking-badge">${esc(item.badge)}</span>` : ''}<label for="check-${item.id}">${item.title}</label><p>${item.detail}</p>${item.url ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer">打开官方或查询入口</a>` : ''}</div></article>`).join('');
    $('check-count').textContent = `${DATA.bookings.filter(item => state.checks[item.id]).length} / ${DATA.bookings.length} 项已确认`;
  }
  function renderBudget() {
    const low = 1328 + 130 + DATA.localTransportBudget.low + DATA.foodBudget.low + 40 + 30;
    const high = 1328 + 130 + DATA.localTransportBudget.high + DATA.foodBudget.high + 70 + 60;
    const rows = [['已订火车＋飞机', '793元'], ['已订酒店两晚 · 含早餐', '463元'], ['三星堆普通票 · 实付已确认', '72元'], ['都江堰成人票 · 已出票，实付待补充', '按80元估算'], ['武侯祠成人票 · 已出票，实付待补充', '按50元估算'], ['成都博物馆常设展 · 已预约', '免费'], ['当地交通，含武侯祠大巴、夜游及景内车余量', `${DATA.localTransportBudget.low}—${DATA.localTransportBudget.high}元`], ['六顿正餐、茶饮与小吃余量', `${DATA.foodBudget.low}—${DATA.foodBudget.high}元`], ['为你钟情咖啡、甜点 · 单独计', '40—70元'], ['讲解等弹性预算', '30—60元']];
    $('budget-content').innerHTML = `<div class="budget-box"><div class="budget-total"><span>一人全程预算 · 已含已订交通、酒店与门票</span><strong>¥${low.toLocaleString()}—${high.toLocaleString()}</strong><p>已知实付1328元（含三星堆72元）。<br>都江堰、武侯祠已出票，但截图未显示实付，暂按成人原价合计130元估算；总预算不等于待付款。</p></div><div class="budget-rows">${rows.map(row => `<div class="budget-row"><span>${row[0]}</span><strong>${row[1]}</strong></div>`).join('')}</div></div>`;
  }
  function render() { renderWeather(); renderDays(); renderTransport(); renderBookings(); renderBudget(); $('source-list').innerHTML = DATA.sources.map(item => `<li><a href="${item[1]}" target="_blank" rel="noopener noreferrer">${item[0]}</a></li>`).join(''); }

  document.addEventListener('input', event => {
    const input = event.target;
    if (input.dataset.start) {
      if (!timeValid(input.value)) return;
      state.starts[input.dataset.start] = input.value;
      refreshDay(DATA.days.find(day => day.id === input.dataset.start));
      persist();
    }
    if (input.dataset.edit) {
      const key = input.dataset.edit;
      let value = input.value;
      if (key === 'travel' || key === 'stay') {
        if (value === '' || !Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > 1440) { input.setCustomValidity('请输入0—1440之间的整数分钟。'); return; }
        value = Number(value);
      }
      if (key === 'earliest' && value !== '' && !timeValid(value)) return;
      input.setCustomValidity('');
      state.stops[input.dataset.stop] = { ...state.stops[input.dataset.stop], [key]: value };
      refreshDay(DATA.days.find(day => day.id === input.dataset.day));
      persist();
    }
  });
  document.addEventListener('change', event => {
    if (event.target.dataset.skip) {
      const id = event.target.dataset.skip;
      state.stops[id] = { ...state.stops[id], skip: event.target.checked };
      renderDays(); persist();
    }
    if (event.target.dataset.check) {
      state.checks[event.target.dataset.check] = event.target.checked;
      renderBookings(); persist();
    }
  });
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-copy]');
    if (!button) return;
    try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = '地点已复制'; }
    catch (_) { message(`请复制这个地点到地图：${button.dataset.copy}`); }
  });
  $('edit-toggle').addEventListener('click', () => {
    editing = !editing;
    document.body.classList.toggle('editing', editing);
    $('edit-toggle').setAttribute('aria-pressed', String(editing));
    $('edit-toggle').textContent = editing ? '完成编辑' : '编辑时间表';
  });
  $('print-plan').addEventListener('click', () => window.print());
  $('export-plan').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob); link.download = '成都三日-行程备份.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    message('已导出成都行程备份，包含修改和预约勾选记录。');
  });
  $('import-plan').addEventListener('click', () => $('import-file').click());
  $('import-file').addEventListener('change', async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error('备份文件超过1MB，请检查是否选对文件。');
      const incoming = validate(JSON.parse(await file.text()));
      if (!window.confirm('导入会替换当前成都攻略的本地修改，是否继续？')) return;
      const revisionNote = upgradeState(incoming);
      state = incoming; render(); persist(); message(revisionNote || '已导入备份。');
    } catch (error) { message(`导入失败：${error.message}`, true); }
    finally { event.target.value = ''; }
  });
  $('reset-plan').addEventListener('click', () => {
    if (!window.confirm('恢复成都初始计划及截图确认的四处入场状态？当前本地时间修改与其他勾选会被重置。需要保留请先导出备份。')) return;
    state = fresh(); render(); persist(); message('已恢复成都初始计划，国庆攻略不受影响。');
  });
  render();
  $('save-status').textContent = '当前浏览器自动保存 · 可导出备份';
  if (startupMessage) message(startupMessage, true);
  // 供本地验证调用；不涉及网络请求或订单操作。
  window.ChengduPlanner = { compute, validate, snapshot: () => clone(state), storageKey: KEY };
})();
