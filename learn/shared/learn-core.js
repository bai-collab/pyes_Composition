// 互動學習單的純邏輯：不碰畫面，瀏覽器和 Node 共用。
(function (root) {
  'use strict';

  const DRAFT_VERSION = 1;
  const LIMITS = { cell: 40, line: 120, startLines: 3, verseLines: 6, maxLines: 8 };
  const VIEWS = ['intro', 'play', 'question', 'sheet'];
  // 手寫筆跡：寬度當作 1000 單位，高度照比例（格子 4:1、句子 3:1，句子可以寫兩行）。
  // 一格的筆跡＝[[x1,y1,x2,y2,…], …]，一筆一個陣列，座標都是整數。
  const INK = { width: 1000, cell: 250, line: 333, maxPoints: 6000, minStep: 4 };
  const DRAFT_MAX = 4000000; // 13 格加 32 句全部寫滿大約 250 萬字

  const esc = (s) => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  // 字幕只認得 <b>，其他一律當一般文字
  function parseCap(cap) {
    const out = [];
    let bold = false;
    for (const part of String(cap).split(/(<\/?b>)/)) {
      if (part === '<b>') bold = true;
      else if (part === '</b>') bold = false;
      else if (part) out.push({ bold, text: part });
    }
    return out;
  }

  // 和動畫同一套算法：第一個還沒結束的段
  function segIndex(segs, t) {
    for (let i = 0; i < segs.length; i++) if (t < segs[i].b) return i;
    return segs.length - 1;
  }

  // 第 afterSeg 段的停頓時間（段尾前 0.4 秒）；最後一段播到總長
  function stopTime(timing, afterSeg) {
    if (afterSeg >= timing.segs.length) return timing.duration;
    return Math.round((timing.segs[afterSeg - 1].b - 0.4) * 1000) / 1000;
  }

  const stopList = (lesson, timing) => lesson.stops
    .map((s) => ({ id: s.id, afterSeg: s.afterSeg, time: stopTime(timing, s.afterSeg) }))
    .sort((a, b) => a.time - b.time);

  // 想走到 target：遇到最早一個還沒完成的停頓點就停在那裡
  function gate(list, target, isDone) {
    for (const s of list) {
      if (s.time <= target && !isDone(s.id)) return { t: s.time, stop: s.id };
    }
    return { t: target, stop: null };
  }

  // 進度條：往回拉不限制；往前拉最多到第一個還沒完成的停頓點。
  // pending 是重看中、還要回去停的那一題；已經做完又拉到它後面，就不用再停。
  function seekGate(lesson, list, answers, target, pending, duration) {
    const done = (id) => isDone(lesson.stops.find((s) => s.id === id), answers.stops[id]);
    const t = Math.max(0, Math.min(duration, target));
    const point = list.find((s) => s.id === pending);
    const keep = point && !(t > point.time && done(pending)) ? pending : null;
    return { ...gate(list, t, (id) => id !== keep && done(id)), pending: keep };
  }

  const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

  const inkCount = (strokes) => strokes.reduce((n, s) => n + s.length / 2, 0);

  // 草稿讀進來的筆跡會放進網頁，所以一定要是範圍內的整數
  function validInk(strokes, height) {
    if (!Array.isArray(strokes)) return false;
    let points = 0;
    for (const s of strokes) {
      if (!Array.isArray(s) || !s.length || s.length % 2) return false;
      points += s.length / 2;
      if (points > INK.maxPoints) return false;
      for (let i = 0; i < s.length; i++) {
        if (!Number.isInteger(s[i]) || s[i] < 0 || s[i] > (i % 2 ? height : INK.width)) return false;
      }
    }
    return true;
  }

  // 在 stroke（strokes 裡的某一筆）後面記一個點：回傳 added、near（太近不記）、full（寫滿了）
  function addInkPoint(strokes, stroke, x, y, height) {
    const px = Math.round(Math.max(0, Math.min(INK.width, x)));
    const py = Math.round(Math.max(0, Math.min(height, y)));
    const n = stroke.length;
    if (n && Math.hypot(px - stroke[n - 2], py - stroke[n - 1]) < INK.minStep) return 'near';
    if (inkCount(strokes) >= INK.maxPoints) return 'full';
    stroke.push(px, py);
    return 'added';
  }

  // 清掉的筆跡只留在記憶體，「收回一筆」可以一次救回來（手寫區和黑板畫筆共用）
  const cleared = new WeakMap();
  function inkClear(strokes) {
    if (!strokes.length) return;
    if (!cleared.has(strokes)) cleared.set(strokes, []);
    cleared.get(strokes).push(strokes.splice(0));
  }
  function inkUndo(strokes) {
    if (strokes.length) { strokes.pop(); return; }
    const back = cleared.get(strokes)?.pop();
    if (back) strokes.push(...back);
  }

  // 筆跡轉成內嵌 SVG（黑線）：列印、下載、關鍵詞小圖共用
  function inkSVG(strokes, height, label) {
    const d = strokes.map((s) => `M${s[0]} ${s[1]}${s.length > 2 ? `L${s.slice(2).join(' ')}` : 'h0.1'}`).join('');
    const pad = 8; // 貼著邊寫的線不能被切掉
    return `<svg class="ps-ink" viewBox="${-pad} ${-pad} ${INK.width + pad * 2} ${height + pad * 2}" role="img" aria-label="${esc(label)}">`
      + `<path d="${d}" fill="none" stroke="#000" stroke-width="${height === INK.cell ? 8 : 6}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  // 由上到下的位次沒有變小，就是排對；位次相同的卡可以互換
  const rankOf = (stop, id) => stop.items.find((it) => it.id === id).rank;
  const inRankOrder = (stop, order) => order.every((id, i) => !i || rankOf(stop, order[i - 1]) <= rankOf(stop, id));
  // 位次相同的保留原本的先後（陣列的 sort 是穩定排序）
  const sortByRank = (stop, order) => order.slice().sort((x, y) => rankOf(stop, x) - rankOf(stop, y));

  function initStop(stop) {
    if (stop.type === 'order-label') {
      return { order: stop.start.slice(), labels: {}, wrong: 0, kinds: {}, solved: false, revealed: false, fb: null };
    }
    if (stop.type === 'order') {
      return { order: stop.start.slice(), wrong: 0, kinds: {}, solved: false, revealed: false, fb: null };
    }
    if (stop.type === 'bins') {
      return { place: {}, wrong: 0, kinds: {}, solved: false, revealed: false, fb: null, pick: null };
    }
    return { choice: null };
  }

  function initAnswers(lesson) {
    const stops = {};
    for (const s of lesson.stops) stops[s.id] = initStop(s);
    return { stops, block: null, cells: {}, hand: {}, lines: {} };
  }

  const blankLines = () => Array.from({ length: LIMITS.startLines }, () => ({ text: '', label: '' }));

  function isDone(stop, s) {
    if (stop.type === 'choice') return s.choice !== null;
    if (stop.type === 'bins') return s.solved && (!stop.pick || s.pick !== null);
    return s.solved;
  }

  // 回傳 incomplete（還沒做完）、wrong（附類型）、correct
  function judge(stop, s) {
    if (stop.type === 'order-label') {
      const missing = stop.items.filter((it) => !s.labels[it.id]).length;
      if (missing) return { status: 'incomplete', missing };
      if (stop.items.some((it) => s.labels[it.id] !== it.label)) return { status: 'wrong', kind: 'label' };
    }
    if (stop.type === 'order-label' || stop.type === 'order') {
      return inRankOrder(stop, s.order) ? { status: 'correct' } : { status: 'wrong', kind: 'order' };
    }
    const missing = stop.items.filter((it) => !s.place[it.id]).length;
    if (missing) return { status: 'incomplete', missing };
    if (stop.items.some((it) => s.place[it.id] !== it.bin)) return { status: 'wrong', kind: 'bin' };
    return { status: 'correct' };
  }

  // 按「對答案」後的新狀態
  function check(stop, s) {
    const r = judge(stop, s);
    if (r.status === 'incomplete') return { ...s, fb: { type: 'missing', n: r.missing } };
    if (r.status === 'wrong') {
      const nth = ((s.kinds && s.kinds[r.kind]) || 0) + 1;
      return { ...s, wrong: s.wrong + 1, kinds: { ...s.kinds, [r.kind]: nth }, fb: { type: 'hint', kind: r.kind } };
    }
    return { ...s, solved: true, fb: null };
  }

  // 按「看解答」後的正確狀態
  function solve(stop, s) {
    const out = { ...s, solved: true, revealed: true, fb: null };
    if (stop.type === 'bins') {
      out.place = {};
      for (const it of stop.items) out.place[it.id] = it.bin;
      return out;
    }
    if (stop.type === 'order-label') {
      out.labels = {};
      for (const it of stop.items) out.labels[it.id] = it.label;
    }
    out.order = sortByRank(stop, s.order);
    return out;
  }

  // 同一類第 1 次用第一個提示，第 2 次起用第二個（標籤改對後換成順序不對，要先從輕的提示給起）。
  // 畫線與看解答看這一題的總次數（wrong >= 2），由畫面判斷。
  function hintFor(stop, s) {
    const list = stop.hints[s.fb.kind], nth = (s.kinds && s.kinds[s.fb.kind]) || 1;
    return list[Math.min(nth, list.length) - 1];
  }

  // 還沒做完就按「對答案」的提醒；題目沒寫 missing 時用中性的句子
  const MISSING = {
    'order-label': '還有 {n} 句沒標，標好再對答案。',
    bins: '還有 {n} 句沒放進框裡，放好再對答案。',
  };
  const missingText = (stop, n) => (stop.missing || MISSING[stop.type]).replace('{n}', n);

  function feedbackText(stop, s) {
    if (stop.type === 'choice') return '';
    if (s.solved) return s.revealed ? stop.reveal : stop.success;
    if (!s.fb) return '';
    return s.fb.type === 'hint' ? hintFor(stop, s) : missingText(stop, s.fb.n);
  }

  // 猜一猜的回應：從 echo.afterSeg 的停頓時間開始，到下一段播完或下一個停頓點，看哪個先到。
  // atStop 是畫面正停在哪一題（沒停在題目上是 null）；停在別的題目時一定不顯示。
  function echoText(lesson, timing, answers, t, atStop) {
    for (const stop of lesson.stops) {
      if (!stop.echo || (atStop && atStop !== stop.id)) continue;
      const choice = answers.stops[stop.id].choice;
      const from = stopTime(timing, stop.echo.afterSeg);
      const next = timing.segs[stop.echo.afterSeg]; // 下一段
      const to = Math.min(next ? next.b : Infinity, ...stopList(lesson, timing).map((p) => p.time).filter((x) => x > from));
      if (choice && t >= from && t < to) return choice === stop.answer ? stop.echo.right : stop.echo.wrong;
    }
    return '';
  }

  // 標示的小圖示：a 圓珠、b 蝴蝶結、none 不顯示；沒寫時只有 id 是 a、b 的用自己的圖示
  function labelIcon(label) {
    const icon = label.icon ?? label.id;
    return icon === 'a' || icon === 'b' ? icon : null;
  }

  // 把要畫起來的字切出來
  function splitByClues(text, clues) {
    let parts = [{ mark: false, text }];
    for (const clue of clues || []) {
      if (!clue) continue;
      parts = parts.flatMap((p) => {
        if (p.mark) return [p];
        const bits = p.text.split(clue);
        return bits.flatMap((bit, i) => (i ? [{ mark: true, text: clue }, { mark: false, text: bit }] : [{ mark: false, text: bit }]));
      });
    }
    return parts.filter((p) => p.text);
  }

  // 把 id 搬到第 index 個位置（搬完後的位置）
  function moveTo(order, id, index) {
    const rest = order.filter((x) => x !== id);
    rest.splice(Math.max(0, Math.min(rest.length, index)), 0, id);
    return rest;
  }

  const hasEndPunct = (text) => /[。！？][」』）]*$/.test(String(text).trim());

  const cellKey = (block, cell) => `${block}.${cell}`;

  // 學習單的標示只看 worksheet.labels；沒寫就是不標示
  const sheetLabels = (lesson) => lesson.worksheet.labels || [];
  const sheetLabel = (lesson, kind) => sheetLabels(lesson).find((l) => l.id === kind);
  // compose: false 的塊只填關鍵詞，不出現在「挑一段」
  const composeBlocks = (lesson) => lesson.worksheet.blocks.filter((b) => b.compose !== false);

  // 寫詩（worksheet.verse）的集數，一行一行算，不叫「句」
  const lineUnit = (lesson) => (lesson.worksheet.verse ? '行' : '句');

  // 下載檔名：「學習單題目-集名-學習單.html」；檔名不能用的半形符號換成全形
  const FULL_WIDTH = { '\\': '＼', '/': '／', ':': '：', '*': '＊', '?': '？', '"': '＂', '<': '＜', '>': '＞', '|': '｜' };
  const downloadName = (lesson) => `${lesson.worksheet.title}-${lesson.title}-學習單.html`.replace(/[\\/:*?"<>|]/g, (c) => FULL_WIDTH[c]);

  // 打字和手寫兩邊各自保留，只看目前選的那一種
  const cellInk = (answers, key) => (answers.hand[key]?.mode === 'ink' ? answers.hand[key].ink : null);
  const cellFilled = (answers, key) => {
    const ink = cellInk(answers, key);
    return ink ? ink.length > 0 : Boolean((answers.cells[key] || '').trim());
  };
  const lineFilled = (l) => (l.mode === 'ink' ? Boolean(l.ink?.length) : Boolean(l.text.trim()));

  function checkSheet(lesson, answers) {
    const msg = lesson.worksheet.checks;
    const out = [];
    const add = (key, n) => out.push({ key, text: msg[key].replace('{n}', n) });
    let empty = 0;
    for (const b of lesson.worksheet.blocks) {
      for (const c of b.cells) if (!cellFilled(answers, cellKey(b.id, c.id))) empty++;
    }
    if (empty) add('empty', empty);
    // 句號和 a、b 看目前選的那一段；第幾句就是畫面上的第幾行
    const lines = (answers.block && answers.lines[answers.block]) || [];
    const filled = lines.map((l, i) => ({ ...l, n: i + 1 })).filter(lineFilled);
    if (!filled.length) add('noText');
    if (!lesson.worksheet.verse) { // 詩行不看句號
      for (const l of filled) if (l.mode !== 'ink' && !hasEndPunct(l.text)) add('noStop', l.n);
      for (const l of filled) if (l.mode === 'ink') add('ink', l.n);
    }
    if (sheetLabels(lesson).length) {
      for (const l of filled) if (!l.label) add('noLabel', l.n);
      if (filled.length && filled[filled.length - 1].label === 'a') add('lastNotB');
    }
    if (!out.length) add('fine');
    add('human');
    return out;
  }

  // 讀草稿：任何一處格式不對就整份不要；格式對、但做完的題目答案不對，只把那一題改回還沒做完
  function parseDraft(raw, lesson, duration) {
    const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
    const need = (ok) => { if (!ok) throw new Error('草稿格式不符'); };
    try {
      need(typeof raw === 'string' && raw.length < DRAFT_MAX);
      const d = JSON.parse(raw);
      need(isObj(d) && d.v === DRAFT_VERSION);
      need(Number.isFinite(d.savedAt) && d.savedAt > 0);
      need(Number.isFinite(d.t) && d.t >= 0 && d.t <= duration);
      need(VIEWS.includes(d.view) && ['intro', 'play', 'question'].includes(d.watch));
      const stopIds = lesson.stops.map((s) => s.id);
      need(d.stop === null || stopIds.includes(d.stop));
      need(isObj(d.stops));
      const answers = initAnswers(lesson);
      for (const stop of lesson.stops) {
        const s = d.stops[stop.id];
        need(isObj(s));
        const itemIds = (stop.items || []).map((it) => it.id);
        const permutation = (order) => {
          need(Array.isArray(order) && order.length === itemIds.length && itemIds.every((id) => order.includes(id)));
          return order.slice();
        };
        if (stop.type === 'choice') {
          need(s.choice === null || stop.options.some((o) => o.id === s.choice));
          answers.stops[stop.id] = { choice: s.choice };
          continue;
        }
        need(Number.isInteger(s.wrong) && s.wrong >= 0 && s.wrong < 10000);
        need(typeof s.solved === 'boolean' && typeof s.revealed === 'boolean');
        let fb = null;
        if (s.fb !== null) {
          need(isObj(s.fb));
          if (s.fb.type === 'missing') {
            need(stop.type !== 'order'); // 排順序沒有「還沒做完」
            need(Number.isInteger(s.fb.n) && s.fb.n > 0 && s.fb.n <= itemIds.length);
            fb = { type: 'missing', n: s.fb.n };
          } else {
            need(s.fb.type === 'hint' && Object.prototype.hasOwnProperty.call(stop.hints, s.fb.kind));
            fb = { type: 'hint', kind: s.fb.kind };
          }
        }
        const kinds = {};
        if (s.kinds !== undefined) {
          need(isObj(s.kinds));
          for (const [k, n] of Object.entries(s.kinds)) {
            need(Object.prototype.hasOwnProperty.call(stop.hints, k) && Number.isInteger(n) && n > 0 && n < 10000);
            kinds[k] = n;
          }
        }
        const base = { wrong: s.wrong, kinds, solved: s.solved, revealed: s.revealed, fb };
        const map = (obj, allowed) => {
          need(isObj(obj));
          const out = {};
          for (const [k, v] of Object.entries(obj)) {
            need(itemIds.includes(k) && allowed.includes(v));
            out[k] = v;
          }
          return out;
        };
        if (stop.type === 'order-label') {
          answers.stops[stop.id] = { ...base, order: permutation(s.order), labels: map(s.labels, stop.labels.map((l) => l.id)) };
        } else if (stop.type === 'order') {
          answers.stops[stop.id] = { ...base, order: permutation(s.order) };
        } else {
          const binIds = stop.bins.map((b) => b.id);
          need(s.pick === null || binIds.includes(s.pick));
          answers.stops[stop.id] = { ...base, place: map(s.place, binIds), pick: s.pick };
        }
        // 說做完了、答案卻不對（例如題目後來改過）：只有這一題重做，其他作答和寫的字都留著
        const now = answers.stops[stop.id];
        if (now.solved && judge(stop, now).status !== 'correct') Object.assign(now, { solved: false, revealed: false, fb: null });
      }
      const blocks = lesson.worksheet.blocks;
      const composable = composeBlocks(lesson);
      const lineLabels = ['', ...sheetLabels(lesson).map((l) => l.id)]; // 不標示的集數只能是空字串
      need(d.block === null || composable.some((b) => b.id === d.block));
      answers.block = d.block;
      need(isObj(d.cells) && isObj(d.lines));
      const keys = blocks.flatMap((b) => b.cells.map((c) => cellKey(b.id, c.id)));
      for (const [k, v] of Object.entries(d.cells)) {
        need(keys.includes(k) && typeof v === 'string' && v.length <= LIMITS.cell);
        answers.cells[k] = v;
      }
      if (d.hand !== undefined) { // 舊草稿沒有手寫
        need(isObj(d.hand));
        for (const [k, v] of Object.entries(d.hand)) {
          need(keys.includes(k) && isObj(v) && ['type', 'ink'].includes(v.mode) && validInk(v.ink, INK.cell));
          answers.hand[k] = { mode: v.mode, ink: v.ink };
        }
      }
      for (const [k, v] of Object.entries(d.lines)) {
        need(composable.some((b) => b.id === k) && Array.isArray(v) && v.length >= 1 && v.length <= LIMITS.maxLines);
        answers.lines[k] = v.map((l) => {
          need(isObj(l) && typeof l.text === 'string' && l.text.length <= LIMITS.line && lineLabels.includes(l.label));
          const line = { text: l.text, label: l.label };
          if (l.mode !== undefined) { need(['type', 'ink'].includes(l.mode)); line.mode = l.mode; }
          if (l.ink !== undefined) { need(validInk(l.ink, INK.line)); line.ink = l.ink; }
          return line;
        });
      }
      return { savedAt: d.savedAt, t: d.t, view: d.view, watch: d.watch, stop: d.stop, answers };
    } catch {
      return null;
    }
  }

  // a 是圓珠、b 是蝴蝶結：不靠顏色也分得出來
  function iconSVG(kind) {
    const shape = kind === 'a'
      ? '<circle cx="10" cy="10" r="7"/>'
      : '<path d="M10 10 2 4v12zM10 10l8-6v12z"/><circle cx="10" cy="10" r="3"/>';
    return `<svg class="kind-icon kind-${kind}" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="currentColor">${shape}</svg>`;
  }

  function pickName(lesson, answers) {
    for (const s of lesson.stops) {
      if (s.type !== 'bins' || !s.pick) continue;
      const bin = s.bins.find((b) => b.id === answers.stops[s.id].pick);
      if (bin) return bin.text;
    }
    return '';
  }

  // 寫學習單時提醒學生選了什麼結尾；還沒選就說兩種都可以
  function pickNote(lesson, answers) {
    const stop = lesson.stops.find((s) => s.pick);
    if (!stop) return '';
    const picked = pickName(lesson, answers);
    return picked ? stop.pick.note.replace('{name}', () => picked) : `${stop.bins.map((b) => b.text).join('和')}兩種都可以。`;
  }

  // 列印和下載用的內容：有寫句子的段都收，目前選的段沒寫也留空行給手寫
  function sheetModel(lesson, answers) {
    const ws = lesson.worksheet;
    const picked = pickName(lesson, answers);
    const blocks = ws.blocks.map((b) => ({
      name: b.name,
      cells: b.cells.map((c) => {
        const key = cellKey(b.id, c.id);
        const ink = cellInk(answers, key);
        return {
          name: c.name,
          kind: c.kind,
          value: ink ? '' : answers.cells[key] || '',
          ink: ink?.length ? ink : null,
          pick: c.usesPick ? picked : '',
        };
      }),
    }));
    const sentences = [];
    const labelled = sheetLabels(lesson).length > 0;
    for (const b of composeBlocks(lesson)) {
      const lines = (answers.lines[b.id] || []).filter(lineFilled)
        .map((l) => ({ text: l.text, label: labelled ? l.label : '', ink: l.mode === 'ink' ? l.ink : null }));
      if (lines.length || answers.block === b.id) sentences.push({ name: b.name, lines });
    }
    return { title: ws.title, blocks, sentences };
  }

  function sheetHTML(lesson, answers) {
    const m = sheetModel(lesson, answers);
    // 不標示的學習單，什麼都不印（連「（a　b）」也沒有）
    const tag = (kind) => {
      if (!sheetLabels(lesson).length) return '';
      const label = sheetLabel(lesson, kind);
      if (!label) return '<span class="ps-tag">（a　b）</span>';
      const icon = labelIcon(label);
      return `<span class="ps-tag">${icon ? iconSVG(icon) : ''}${esc(label.text)}</span>`;
    };
    const blank = '<span class="ps-blank"></span>';
    // 還沒寫就印空白行；一節詩要六行
    const blankRows = `<li>${blank}</li>`.repeat(lesson.worksheet.verse ? LIMITS.verseLines : LIMITS.startLines);
    const blocks = m.blocks.map((b) => `<section class="ps-block"><h3>${esc(b.name)}</h3><ul>${b.cells.map((c) =>
      `<li>${tag(c.kind)}<b>${esc(c.name)}</b>${c.pick ? `（想用：${esc(c.pick)}）` : ''}：${c.ink ? inkSVG(c.ink, INK.cell, `手寫：${c.name}`) : c.value ? `<span class="ps-text">${esc(c.value)}</span>` : blank}</li>`).join('')}</ul></section>`).join('');
    const sentences = m.sentences.map((s) => `<section class="ps-sentences"><h3>${esc(s.name)}</h3><ul>${s.lines.length
      ? s.lines.map((l) => (l.ink
        ? `<li>${tag(l.label)}${inkSVG(l.ink, INK.line, lesson.worksheet.verse ? '手寫的詩行' : '手寫的句子')}</li>`
        : `<li><span class="ps-text">${esc(l.text)}</span> ${tag(l.label)}</li>`)).join('')
      : blankRows}</ul></section>`).join('');
    return `<div class="ps"><p class="ps-name">姓名：＿＿＿＿＿＿　日期：＿＿＿＿＿＿</p><h1>${esc(m.title)}</h1>`
      + `<h2>關鍵詞</h2><div class="ps-blocks">${blocks}</div>`
      + `<h2>${lesson.worksheet.verse ? '寫成詩' : '寫成句子'}</h2>${sentences || `<ul class="ps-sentences">${blankRows}</ul>`}</div>`;
  }

  const SHEET_CSS = `
.ps{color:#000;background:#fff;font:12pt/1.6 "Microsoft JhengHei","PingFang TC","Noto Sans TC",sans-serif;overflow-wrap:anywhere}
.ps h1{font-size:18pt;margin:2mm 0;text-align:center}
.ps h2{font-size:14pt;margin:4mm 0 2mm;border-bottom:1px solid #000}
.ps h3{font-size:12pt;margin:0 0 1mm}
.ps ul{list-style:none;margin:0;padding:0}
.ps li{margin:0 0 2mm;break-inside:avoid}
.ps-name{text-align:right;margin:0}
.ps-blocks{display:grid;grid-template-columns:1fr 1fr;gap:3mm 6mm}
.ps-block{break-inside:avoid;min-width:0}
.ps-sentences{margin-bottom:3mm}
.ps-tag{display:inline-block;margin-right:2mm;font-size:10pt;white-space:nowrap}
.ps-tag svg{width:10pt;height:10pt;vertical-align:-1pt;margin-right:1mm;color:#000}
.ps-text{white-space:pre-wrap}
.ps-ink{display:block;width:100%;height:auto}
.ps-sentences .ps-ink{width:115mm;max-width:100%}
.ps-blank{display:inline-block;width:100%;min-width:30mm;height:7mm;border-bottom:1px solid #000;vertical-align:bottom}
`;

  function downloadHTML(lesson, answers) {
    return '<!doctype html>\n<html lang="zh-Hant">\n<head>\n<meta charset="utf-8">\n'
      + '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
      + `<title>${esc(lesson.worksheet.title)}－學習單</title>\n`
      + `<style>@page{size:A4 portrait;margin:14mm}body{margin:0 auto;max-width:182mm;padding:4mm;background:#fff}@media print{body{padding:0}}${SHEET_CSS}</style>\n`
      + `</head>\n<body>\n${sheetHTML(lesson, answers)}\n</body>\n</html>\n`;
  }

  // 分享用的純文字
  function sheetText(lesson, answers) {
    const m = sheetModel(lesson, answers);
    const out = [m.title];
    for (const b of m.blocks) {
      const cells = b.cells.filter((c) => c.ink || c.value.trim());
      if (cells.length) out.push('', `【${b.name}】`, ...cells.map((c) => `${c.name}：${c.ink ? '（手寫）' : c.value}`));
    }
    for (const s of m.sentences) {
      if (s.lines.length) {
        out.push('', `【${s.name}】`, ...s.lines.map((l) => `${l.ink ? '（手寫）' : l.text}${l.label ? `（${l.label}）` : ''}`));
      }
    }
    return out.join('\n');
  }

  const api = {
    DRAFT_VERSION, DRAFT_MAX, LIMITS, INK, SHEET_CSS,
    seekGate, clock, inkCount, validInk, addInkPoint, inkClear, inkUndo, inkSVG, cellFilled, lineFilled,
    esc, parseCap, segIndex, stopTime, stopList, gate,
    initStop, initAnswers, blankLines, isDone, judge, check, solve, hintFor, splitByClues, moveTo,
    inRankOrder, missingText, feedbackText, echoText, labelIcon, sheetLabels, sheetLabel, composeBlocks, lineUnit, downloadName, pickNote,
    hasEndPunct, cellKey, checkSheet, parseDraft,
    iconSVG, pickName, sheetModel, sheetHTML, downloadHTML, sheetText,
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LearnCore = api;
})(typeof window === 'undefined' ? globalThis : window);
