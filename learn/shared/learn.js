// 互動學習單的畫面與操作。題目文字全部來自 lesson.js，換一集不用改這個檔。
(function () {
  'use strict';

  const Core = window.LearnCore;
  const Ink = window.LearnInk;
  const lesson = window.LESSON;
  const timing = window.LESSON_TIMING;
  const ws = lesson.worksheet;
  const segs = timing.segs;
  const stopPoints = Core.stopList(lesson, timing);
  const stopById = Object.fromEntries(lesson.stops.map((s) => [s.id, s]));
  const sheetLabels = Core.sheetLabels(lesson);
  const composable = Core.composeBlocks(lesson);
  const KEY = `essay-learn:v1:${lesson.id}`;
  const body = document.body;

  let answers = Core.initAnswers(lesson);
  // watch 是切到學習單前的畫面；pending 是重看時要回去的那一題
  const ui = { view: 'intro', watch: 'intro', t: 0, playing: false, stop: null, pending: null, picked: null, selected: null, ready: false };

  // ---------- 小工具 ----------
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'text') el.textContent = v;
      else if (k === 'class') el.className = v;
      else if (k === 'testid') el.setAttribute('data-testid', v);
      else if (k === 'value') el.value = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    el.append(...kids.flat().filter((x) => x !== null && x !== undefined && x !== false));
    return el;
  }
  const button = (testid, label, onclick, extra) => h('button', { type: 'button', testid, onclick, ...extra }, label);
  function icon(kind) {
    const box = document.createElement('span');
    box.innerHTML = Core.iconSVG(kind); // 固定的圖形，不含任何輸入
    return box.firstChild;
  }
  // 標示（a 細節這類）前面的小圖示；不顯示的回傳 null
  function labelIcon(label) {
    const kind = label && Core.labelIcon(label);
    return kind ? icon(kind) : null;
  }
  const kindIcon = (kind) => labelIcon(Core.sheetLabel(lesson, kind));
  const byTestId = (id, scope) => (scope || document).querySelector(`[data-testid="${id}"]`);
  const focusOn = (id) => byTestId(id)?.focus({ preventScroll: true });

  // ---------- 畫面骨架 ----------
  document.title = `${lesson.title}｜互動學習單`;

  const tabWatch = button('tab-watch', '看動畫', showWatch);
  const tabSheet = button('tab-sheet', '學習單', showSheet);
  const noSave = h('p', { class: 'privacy', role: 'status', hidden: true, text: '這台電腦不能存草稿，寫完請列印或下載。' });

  const startBtn = button('start', lesson.intro.start, () => { ui.pending = null; go(0); }, { class: 'primary start', disabled: true });
  const loading = h('p', { text: '動畫準備中，等一下下。' });
  const intro = h('section', { class: 'intro' },
    h('h2', { text: lesson.title }),
    h('p', { class: 'sub', text: lesson.subtitle }),
    h('ol', {}, lesson.intro.lines.map((line) => h('li', { text: line }))),
    startBtn, loading);

  const iframe = h('iframe', { title: `教學動畫：${lesson.title}`, tabindex: '-1' });
  const stage = h('div', { class: 'stage', testid: 'stage' }, iframe);
  const echo = h('p', { class: 'echo', testid: 'echo', role: 'status', hidden: true });
  const ending = h('div', { class: 'ending', hidden: true },
    h('p', { text: ws.ready }),
    button('go-sheet', ws.go, showSheet, { class: 'primary' }));
  const caption = h('p', { class: 'caption', testid: 'caption' });
  const pen = Ink.board(() => curSeg());
  stage.append(pen.canvas);
  const btnPrev = button('btn-prev', '上一段', () => go(segs[Math.max(0, curSeg() - 1)].a));
  const btnPlay = button('btn-play', '播放', togglePlay);
  const btnReplay = button('btn-replay', '重看這一段', () => go(segs[curSeg()].a));
  const btnNext = button('btn-next', '下一段', () => {
    ui.pending = null;
    const i = curSeg() + 1;
    go(i < segs.length ? segs[i].a : timing.duration);
  });
  const btnPen = button('btn-pen', '畫筆', () => { scrubEnd(); setPen(!pen.open); }, { 'aria-pressed': 'false' });
  const scrub = h('input', { type: 'range', class: 'scrub', testid: 'scrub', min: 0, max: timing.duration, step: 0.1, value: '0', 'aria-label': '動畫進度' });
  // 圓鈕寬 26：刻度要對齊圓鈕中心走得到的範圍
  const mark = (el, t) => { el.style.left = `calc(13px + (100% - 26px) * ${t / timing.duration})`; return el; };
  const quizMarks = stopPoints.map((p) => mark(h('span', { class: 'quiz' }), p.time));
  const scrubBox = h('div', { class: 'scrub-box' },
    h('div', { class: 'scrub-marks', 'aria-hidden': 'true' }, segs.slice(1).map((s) => mark(h('i'), s.a)), quizMarks),
    scrub);
  const timeText = h('span', { class: 'time', testid: 'time' });
  // 進度條和畫筆工具疊在同一格，切換時高度不變，黑板大小就不會變
  const slot = h('div', { class: 'bar-slot' }, h('div', { class: 'scrub-row' }, scrubBox, timeText), pen.tools);
  const watch = h('section', { class: 'watch' },
    h('div', { class: 'stage-wrap' }, stage),
    h('div', { class: 'words' }, echo, ending, caption),
    h('div', { class: 'controls' }, h('div', { class: 'btns' }, btnPrev, btnPlay, btnReplay, btnNext, btnPen), slot));

  const recap = h('p', { class: 'recap' });
  const qTitle = h('h2', { testid: 'question-title', tabindex: '-1' });
  const speakBtn = button('btn-speak', '唸給我聽', speak, { hidden: true });
  const prompt = h('p', { class: 'prompt', testid: 'prompt' });
  const qBody = h('div', { class: 'q-body' });
  const feedback = h('div', { class: 'feedback', testid: 'feedback', 'aria-live': 'polite' });
  const pickBox = h('div', { class: 'pick' });
  const qScroll = h('div', { class: 'panel-scroll' },
    recap, h('div', { class: 'title-row' }, qTitle, speakBtn), prompt, qBody, feedback, pickBox);
  const btnCheck = button('btn-check', '對答案', () => {
    const stop = stopById[ui.stop];
    ui.picked = ui.selected = null;
    setStop(stop.id, Core.check(stop, answers.stops[stop.id]), true);
    if (answers.stops[stop.id].solved) focusOn(Core.isDone(stop, answers.stops[stop.id]) ? 'btn-next-seg' : `pick-${stop.bins[0].id}`);
  }, { class: 'primary' });
  const btnReveal = button('btn-reveal', '看解答', () => {
    const stop = stopById[ui.stop];
    ui.picked = ui.selected = null;
    setStop(stop.id, Core.solve(stop, answers.stops[stop.id]), true);
    focusOn(Core.isDone(stop, answers.stops[stop.id]) ? 'btn-next-seg' : `pick-${stop.bins[0].id}`);
  });
  const btnNextSeg = button('btn-next-seg', '', continuePlay, { class: 'primary' });
  const panel = h('section', { class: 'panel', testid: 'panel', 'aria-label': '作答區' },
    qScroll, h('div', { class: 'panel-actions' }, btnCheck, btnReveal, btnNextSeg));

  const sheetInner = h('div', { class: 'sheet-inner' });
  const sheet = h('section', { class: 'sheet', testid: 'sheet' }, sheetInner);
  let checkList = null;

  const animError = h('div', { class: 'anim-error', testid: 'anim-error', role: 'alert', hidden: true },
    h('p', { text: '動畫沒有載入' }), button('anim-retry', '再試一次', loadAnimation));

  const canShare = Boolean(navigator.share) && window.isSecureContext;
  const actions = h('footer', { class: 'actions' },
    button('btn-print', '列印', () => { fillPrint(); window.print(); }, { class: 'primary' }),
    button('btn-download', '下載', download),
    button('btn-share', '分享', share, { hidden: !canShare }),
    button('btn-clear', '清除', async () => {
      if (await ask('要把這張學習單清掉嗎？清掉就找不回來了。', '清掉', '先不要')) resetAll();
    }));

  const printBox = h('div', { id: 'print-sheet', testid: 'print-sheet' });

  body.append(
    h('header', { class: 'top' }, h('h1', { text: lesson.title }), h('nav', { 'aria-label': '切換畫面' }, tabWatch, tabSheet)),
    noSave,
    h('main', { class: 'main' }, intro, watch, panel, sheet, animError),
    actions, printBox);
  document.head.append(h('style', { text: Core.SHEET_CSS }));

  // ---------- 詢問視窗 ----------
  function ask(message, yesText, noText) {
    return new Promise((resolve) => {
      const done = (value) => { box.close(); box.remove(); resolve(value); };
      const box = h('dialog', { oncancel: (e) => { e.preventDefault(); done(false); } },
        h('p', { text: message }),
        h('div', { class: 'btns' },
          button('confirm-no', noText, () => done(false)),
          button('confirm-yes', yesText, () => done(true))));
      body.append(box);
      box.showModal();
    });
  }

  // ---------- 動畫 ----------
  let readyTimer = 0;
  let frame = 0;
  let lastTime = 0;

  function loadAnimation() {
    ui.ready = false;
    animError.hidden = true;
    clearTimeout(readyTimer);
    readyTimer = setTimeout(() => { if (!ui.ready) { animError.hidden = false; updateStage(); } }, 8000);
    iframe.src = lesson.animation;
    updateStage();
  }

  // 雙擊開檔時沒有來源名稱，所以目標用 *；訊息裡只有秒數
  function send() {
    if (ui.ready) iframe.contentWindow.postMessage({ ptt: 1, type: 'seek', t: ui.t }, '*');
  }

  window.addEventListener('message', (e) => {
    if (e.source !== iframe.contentWindow) return;
    const m = e.data;
    if (!m || m.ptt !== 1 || m.type !== 'ready') return;
    clearTimeout(readyTimer);
    ui.ready = true;
    animError.hidden = true;
    send();
    updateStage();
  });

  const curSeg = () => Core.segIndex(segs, ui.t);
  const isStopDone = (id) => id !== ui.pending && Core.isDone(stopById[id], answers.stops[id]);

  function setPen(on) {
    if (on && ui.playing) setPlaying(false);
    pen.setOpen(on);
    slot.classList.toggle('pen', on);
    btnPen.setAttribute('aria-pressed', String(on));
  }

  function setPlaying(on) {
    cancelAnimationFrame(frame);
    ui.playing = on;
    if (on) {
      setPen(false); // 只要開始播，畫筆就收起來
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    } else {
      scheduleSave();
    }
    updateStage();
  }

  function tick(now) {
    if (!ui.playing) return;
    // 電腦太忙、畫面卡住時，每一格最多前進 0.25 秒：寧可慢一點，也不要跳過內容
    const passed = Math.min(0.25, Math.max(0, (now - lastTime) / 1000));
    lastTime = Math.max(lastTime, now);
    if (ui.ready && passed) advance(ui.t + passed);
    if (ui.playing) frame = requestAnimationFrame(tick);
  }

  function advance(target) {
    const next = Core.gate(stopPoints, Math.min(target, timing.duration), isStopDone);
    if (next.stop) { openStop(next.stop); return; }
    const before = curSeg();
    ui.t = next.t;
    send();
    if (ui.t >= timing.duration) setPlaying(false);
    else updateStage();
    if (curSeg() !== before) scheduleSave();
  }

  // 跳到某個時間再繼續播；中間有沒完成的題目就停在那裡
  function go(target) {
    dropGestures();
    stopSpeak();
    setPen(false);
    const next = Core.gate(stopPoints, target, isStopDone);
    if (next.stop) { openStop(next.stop); return; }
    ui.t = next.t;
    ui.stop = null;
    ui.view = 'play';
    setPlaying(ui.t < timing.duration);
    send();
    applyView();
    scheduleSave();
  }

  function togglePlay() {
    if (scrubbing) return; // 還在拖進度條，放開才決定播不播
    if (ui.playing) setPlaying(false);
    else if (ui.t >= timing.duration) go(0);
    else setPlaying(true);
  }

  function openStop(id) {
    cancelDrag();
    const point = stopPoints.find((s) => s.id === id);
    ui.t = point.time;
    ui.stop = id;
    ui.pending = id;
    ui.picked = ui.selected = null;
    ui.view = 'question';
    setPlaying(false);
    send();
    renderPanel();
    qScroll.scrollTop = 0;
    applyView(() => qTitle.focus({ preventScroll: true }));
  }

  function continuePlay() {
    if (ui.view !== 'question') return; // 已經離開題目了（例如很快地連按兩次）
    dropGestures();
    stopSpeak();
    setPen(false);
    ui.t = stopPoints.find((s) => s.id === ui.stop).time; // 進度條可能正被拉到別處，還是從這一題接下去
    ui.pending = null;
    ui.stop = null;
    ui.view = 'play';
    setPlaying(ui.t < timing.duration);
    send();
    applyView(() => btnPlay.focus({ preventScroll: true }));
    scheduleSave();
  }

  // ---------- 進度條 ----------
  // 拖曳中先暫停、畫面跟著動；放開才決定停在題目上，還是繼續播
  let scrubbing = null; // { play, next }
  const held = new Set(); // 正按著進度條的手指；全部放開才算拖完

  // 要跳到別的地方以前，把另一隻手指還沒做完的動作（拖句子、拖進度條）作廢
  function dropGestures() {
    cancelDrag();
    scrubbing = null;
  }

  function scrubStart() {
    if (scrubbing) return;
    cancelDrag(); // 同一時間只做一件事：拉進度條時就不再拖句子
    stopSpeak();
    // 作答中往回拉＝回去重看，放開後要接著播
    scrubbing = { play: ui.playing || ui.view === 'question', next: null };
    setPlaying(false);
  }

  function scrubMove(target) {
    scrubbing.next = Core.seekGate(lesson, stopPoints, answers, target, ui.pending, timing.duration);
    ui.t = scrubbing.next.t;
    send();
    updateStage(); // 超過停頓點時，進度條會被拉回停頓點
  }

  function scrubEnd() {
    if (!scrubbing) return;
    const { play, next } = scrubbing;
    scrubbing = null;
    if (!next) { // 只點一下、沒有移動
      if (ui.view === 'play' && play) setPlaying(ui.t < timing.duration);
      return;
    }
    if (next.stop) {
      if (ui.view === 'question' && ui.stop === next.stop) ui.pending = next.stop;
      else openStop(next.stop);
    } else {
      ui.pending = next.pending;
      ui.stop = null;
      ui.view = 'play';
      setPlaying(play && ui.t < timing.duration);
      applyView();
    }
    scheduleSave();
  }

  scrub.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !ui.ready) return;
    if (e.isPrimary) held.clear(); // 重新開始按，之前沒收到放開的不算
    held.add(e.pointerId);
    if (held.size === 1) scrubStart();
  });
  scrub.addEventListener('input', () => {
    const target = Number(scrub.value);
    if (held.size && !scrubbing) { updateStage(); return; } // 拖到一半已經被別的操作收掉，剩下的不理
    scrubStart();
    scrubMove(target);
    if (!held.size) scrubEnd(); // 不是用手拖（例如讀螢幕軟體調整）就直接生效
  });
  for (const type of ['pointerup', 'pointercancel']) {
    window.addEventListener(type, (e) => {
      if (held.delete(e.pointerId) && !held.size) scrubEnd(); // 別處的手指放開不算
    });
  }
  // 兩指都按在進度條上時，放開一隻瀏覽器就會送出 change；還有手指按著就不算拖完
  scrub.addEventListener('change', () => { if (!held.size) scrubEnd(); });
  scrub.addEventListener('keydown', (e) => {
    const target = {
      ArrowLeft: ui.t - 1, ArrowDown: ui.t - 1, ArrowRight: ui.t + 1, ArrowUp: ui.t + 1,
      PageDown: ui.t - 10, PageUp: ui.t + 10, Home: 0, End: timing.duration,
    }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    if (!ui.ready) return;
    scrubStart();
    scrubMove(target);
    scrubEnd();
  });

  // 字幕、猜的回應、進度條都只看「現在幾秒」和作答狀態
  let shownCap = -1;
  function updateStage() {
    const i = curSeg();
    if (i !== shownCap) {
      shownCap = i;
      caption.replaceChildren(...Core.parseCap(segs[i].cap).map((p) => (p.bold ? h('b', { text: p.text }) : document.createTextNode(p.text))));
    }

    const echoText = Core.echoText(lesson, timing, answers, ui.t, ui.view === 'question' ? ui.stop : null);
    if (echo.textContent !== echoText) echo.textContent = echoText;
    echo.hidden = !echoText;

    const atEnd = ui.t >= timing.duration;
    ending.hidden = !(atEnd && ui.view === 'play');

    scrub.value = ui.t;
    scrub.setAttribute('aria-valuetext', `第 ${i + 1} 段，${Math.floor(ui.t)} 秒`);
    scrubBox.style.setProperty('--p', ui.t / timing.duration);
    timeText.textContent = `${Core.clock(ui.t)}／${Core.clock(timing.duration)}`;
    stopPoints.forEach((p, n) => quizMarks[n].classList.toggle('done', Core.isDone(stopById[p.id], answers.stops[p.id])));
    pen.sync();

    const asking = ui.view === 'question';
    btnPlay.textContent = ui.playing ? '暫停' : '播放';
    btnPlay.hidden = btnNext.hidden = asking;
    btnPrev.disabled = btnPlay.disabled = btnReplay.disabled = btnPen.disabled = scrub.disabled = !ui.ready;
    btnNext.disabled = !ui.ready || atEnd;
    startBtn.disabled = !ui.ready;
    loading.hidden = ui.ready || !animError.hidden;
  }

  // 邏輯狀態先改好，轉場回呼只負責把畫面換過去
  function applyView(after) {
    const apply = () => {
      body.dataset.view = ui.view;
      if (ui.view === 'question') body.dataset.stop = ui.stop;
      else delete body.dataset.stop;
      tabWatch.setAttribute('aria-pressed', String(ui.view !== 'sheet'));
      tabSheet.setAttribute('aria-pressed', String(ui.view === 'sheet'));
      updateStage();
      if (after) after();
    };
    const same = body.dataset.view === ui.view && (ui.view !== 'question' || body.dataset.stop === ui.stop);
    if (same || !document.startViewTransition || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }
    const transition = document.startViewTransition(apply);
    transition.ready.catch(() => {});
    transition.finished.catch(() => {});
  }

  function showSheet() {
    if (ui.view === 'sheet') return;
    cancelDrag();
    scrubEnd(); // 切回來時停在拖到的地方
    ui.watch = ui.view;
    ui.view = 'sheet';
    stopSpeak();
    setPlaying(false);
    renderSheet();
    applyView();
  }

  function showWatch() {
    if (ui.view !== 'sheet') return;
    ui.view = ui.watch;
    applyView();
    scheduleSave();
  }

  // ---------- 題目 ----------
  function setStop(id, patch, checking) {
    const next = { ...answers.stops[id], ...patch };
    if (!checking && next.fb && next.fb.type === 'missing') next.fb = null;
    answers.stops[id] = next;
    renderPanel();
    updateStage(); // 進度條上的「?」可能要換成打勾
    scheduleSave();
  }

  function marked(text, clues, show) {
    return Core.splitByClues(text, show ? clues : []).map((p) => (p.mark ? h('mark', { text: p.text }) : document.createTextNode(p.text)));
  }

  // 讓剛出現的內容捲進看得到的地方
  function reveal(el) {
    requestAnimationFrame(() => {
      const bottom = el.offsetTop + el.offsetHeight;
      if (bottom > qScroll.scrollTop + qScroll.clientHeight) qScroll.scrollTop = bottom - qScroll.clientHeight + 8;
    });
  }

  function renderPanel() {
    const stop = stopById[ui.stop];
    if (!stop) return;
    cancelDrag(); // 重畫會換掉正在拖的句子
    const s = answers.stops[stop.id];
    const focused = panel.contains(document.activeElement) ? document.activeElement.getAttribute('data-testid') : null;

    recap.textContent = stop.recap;
    qTitle.textContent = stop.title;
    prompt.textContent = stop.prompt;
    speakBtn.hidden = !zhVoice();

    const render = { 'order-label': renderOrder, order: renderOrder, choice: renderChoice, bins: renderBins }[stop.type];
    qBody.replaceChildren(...render(stop, s));

    const pickCount = pickBox.childElementCount;
    pickBox.replaceChildren(...(stop.type === 'bins' && stop.pick && s.solved ? renderPick(stop, s) : []));

    const text = Core.feedbackText(stop, s);
    const changed = feedback.textContent !== text;
    if (changed) feedback.textContent = text;
    if (pickBox.childElementCount > pickCount) reveal(pickBox);
    else if (changed && text) reveal(feedback);

    btnCheck.hidden = stop.type === 'choice' || s.solved;
    btnReveal.hidden = stop.type === 'choice' || s.solved || s.wrong < 2;
    btnNextSeg.hidden = !Core.isDone(stop, s);
    btnNextSeg.textContent = stop.next;

    if (focused && focused !== 'question-title') {
      const el = byTestId(focused, panel);
      if (el && !el.disabled && !el.hidden) el.focus({ preventScroll: true });
    }
  }

  // --- 排順序（order-label 另外有分類的按鈕） ---
  function moveCard(id, index) {
    const s = answers.stops[ui.stop];
    setStop(ui.stop, { order: Core.moveTo(s.order, id, index) });
  }

  function renderOrder(stop, s) {
    const picked = s.order.indexOf(ui.picked);
    const showMarks = s.wrong >= 2 || s.revealed;
    const slot = (i) => h('li', { class: 'drop' }, button(`drop-${i}`, '放這裡', () => {
      const id = ui.picked;
      ui.picked = null;
      moveCard(id, i);
      focusOn(`handle-${id}`);
    }));
    const rows = [];
    s.order.forEach((id, i) => {
      const item = stop.items.find((it) => it.id === id);
      if (picked >= 0 && i < picked) rows.push(slot(i));
      const move = (to) => {
        moveCard(id, to);
        const active = document.activeElement;
        if (!active || active === body) focusOn(`handle-${id}`);
      };
      const handle = button(`handle-${id}`, '≡', () => {
        if (swallowClick) return;
        ui.picked = ui.picked === id ? null : id;
        renderPanel();
        focusOn(`handle-${id}`);
      }, {
        class: 'handle', 'data-drag': 'card', 'data-id': id, disabled: s.solved,
        'aria-label': `搬動這句${stop.slots ? `（${stop.slots[i]}）` : ''}：${item.text}`, 'aria-pressed': String(ui.picked === id),
        onkeydown: (e) => {
          const to = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: s.order.length - 1 }[e.key];
          if (to === undefined) return;
          e.preventDefault();
          ui.picked = null;
          moveCard(id, to);
          focusOn(`handle-${id}`);
        },
      });
      const labels = (stop.labels || []).map((lab) => button(`label-${lab.id}-${id}`, [labelIcon(lab), lab.text], () => {
        setStop(stop.id, { labels: { ...answers.stops[stop.id].labels, [id]: lab.id } });
      }, { 'aria-pressed': String(s.labels[id] === lab.id), disabled: s.solved }));
      const classes = ['card', !stop.labels && 'plain', stop.labels?.length === 3 && 'tri', ui.picked === id && 'picked'].filter(Boolean).join(' ');
      rows.push(h('li', { class: classes, testid: `card-${id}`, 'data-card': id },
        stop.slots ? h('span', { class: 'slot', testid: `slot-${i + 1}`, text: stop.slots[i] }) : null, // 名稱看位置 i，不看是哪張卡
        handle,
        h('p', { class: 'text' }, marked(item.text, item.clues, showMarks)),
        h('div', { class: 'card-btns' }, labels,
          button(`up-${id}`, '上移', () => move(i - 1), { disabled: s.solved || i === 0 }),
          button(`down-${id}`, '下移', () => move(i + 1), { disabled: s.solved || i === s.order.length - 1 }))));
      if (picked >= 0 && i > picked) rows.push(slot(i));
    });
    return [h('ol', { class: 'cards' }, rows)];
  }

  // --- 猜一猜 ---
  function renderChoice(stop, s) {
    return [h('div', { class: 'choices' }, stop.options.map((o) =>
      button(`choice-${o.id}`, [['a', 'b'].includes(o.id) ? icon(o.id) : null, o.text], () => setStop(stop.id, { choice: o.id }), { 'aria-pressed': String(s.choice === o.id) })))];
  }

  // --- 分結尾 ---
  function placeItem(id, bin) {
    const place = { ...answers.stops[ui.stop].place };
    if (bin) place[id] = bin;
    else delete place[id];
    ui.selected = null;
    setStop(ui.stop, { place });
    const stop = stopById[ui.stop];
    const waiting = stop.start.find((x) => !place[x]);
    if (waiting) focusOn(`item-${waiting}`);
    else btnCheck.focus({ preventScroll: true });
  }

  function renderBins(stop, s) {
    const showMarks = s.wrong >= 2 || s.revealed;
    const itemButton = (id) => {
      const item = stop.items.find((it) => it.id === id);
      return button(`item-${id}`, marked(item.text, item.clues, showMarks), undefined, {
        class: 'item', 'data-drag': 'item', 'data-id': id, 'aria-pressed': String(ui.selected === id), disabled: s.solved,
      });
    };
    return [
      h('div', { class: 'pool', 'data-bin': '' }, stop.start.filter((id) => !s.place[id]).map(itemButton)),
      h('div', { class: 'bins' }, stop.bins.map((bin) => h('div', { class: 'bin', testid: `bin-${bin.id}`, 'data-bin': bin.id },
        h('button', { type: 'button', class: 'bin-head', disabled: s.solved }, bin.text, h('small', { text: bin.desc })),
        stop.start.filter((id) => s.place[id] === bin.id).map(itemButton)))),
    ];
  }

  // 先點句子、再點框；點到另一個框裡的句子也算點那個框
  qBody.addEventListener('click', (e) => {
    const stop = stopById[ui.stop];
    if (!stop || stop.type !== 'bins' || swallowClick) return;
    const s = answers.stops[stop.id];
    if (s.solved) return;
    const item = e.target.closest('[data-drag="item"]');
    const bin = e.target.closest('[data-bin]');
    if (item) {
      const id = item.dataset.id;
      const here = s.place[id] || '';
      const chosen = ui.selected;
      if (chosen && chosen !== id && here && here !== (s.place[chosen] || '')) { placeItem(chosen, here); return; }
      ui.selected = chosen === id ? null : id;
      renderPanel();
      focusOn(`item-${id}`);
    } else if (bin && ui.selected) {
      placeItem(ui.selected, bin.dataset.bin);
    }
  });

  function renderPick(stop, s) {
    return [
      h('p', { class: 'pick-prompt', text: stop.pick.prompt }),
      h('div', { class: 'choices' }, stop.bins.map((bin) =>
        button(`pick-${bin.id}`, bin.text, () => setStop(stop.id, { pick: bin.id }), { 'aria-pressed': String(s.pick === bin.id) }))),
      s.pick ? h('p', { role: 'status', text: stop.pick.done }) : null,
    ].filter(Boolean);
  }

  // ---------- 拖曳（按住把手或句子） ----------
  let drag = null;
  let swallowClick = false; // 拖完放開時，瀏覽器還會送一次點擊，要忽略

  function clearMarks() {
    for (const el of panel.querySelectorAll('.drop-before,.drop-after,.drop-into')) el.classList.remove('drop-before', 'drop-after', 'drop-into');
  }

  function cancelDrag() {
    const d = drag;
    if (!d) return;
    drag = null;
    d.ghost?.remove();
    d.box.classList.remove('dragging');
    clearMarks();
    if (d.src.hasPointerCapture(d.pointerId)) d.src.releasePointerCapture(d.pointerId);
  }

  // 不讓瀏覽器把拖句子當成滑動，不然拖完馬上按別的按鈕會沒反應
  document.addEventListener('touchmove', (e) => { if (e.target.closest?.('[data-drag]')) e.preventDefault(); }, { passive: false });

  function locateDrop() {
    clearMarks();
    drag.target = null;
    const under = document.elementFromPoint(drag.x, drag.y);
    if (!under || !panel.contains(under)) return;
    if (drag.kind === 'card') {
      const card = under.closest('[data-card]');
      if (!card || card.dataset.card === drag.id) return;
      const r = card.getBoundingClientRect();
      const after = drag.y > r.top + r.height / 2;
      drag.target = { id: card.dataset.card, after };
      card.classList.add(after ? 'drop-after' : 'drop-before');
    } else {
      const bin = under.closest('[data-bin]');
      if (!bin) return;
      drag.target = { bin: bin.dataset.bin };
      bin.classList.add('drop-into');
    }
  }

  const canDrag = () => ui.view === 'question' && !answers.stops[ui.stop].solved;

  document.addEventListener('pointerdown', (e) => {
    swallowClick = false;
    const src = e.target.closest('[data-drag]');
    if (!src || src.disabled || e.button !== 0 || drag || scrubbing) return;
    drag = { id: src.dataset.id, kind: src.dataset.drag, src, box: src.closest('[data-card]') || src, pointerId: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, moved: false, target: null };
    src.focus({ preventScroll: true });
    src.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  document.addEventListener('pointermove', (e) => {
    const d = drag;
    if (!d || d.pointerId !== e.pointerId) return;
    if (!canDrag()) { cancelDrag(); return; }
    d.x = e.clientX;
    d.y = e.clientY;
    if (!d.moved && Math.hypot(d.x - d.x0, d.y - d.y0) > 7) {
      d.moved = true;
      d.box.classList.add('dragging');
      const stop = stopById[ui.stop];
      d.ghost = h('div', { class: 'drag-ghost', 'aria-hidden': 'true', text: stop.items.find((it) => it.id === d.id).text });
      body.append(d.ghost);
    }
    if (!d.moved) return;
    d.ghost.style.left = `${Math.max(0, Math.min(innerWidth - 270, d.x + 12))}px`;
    d.ghost.style.top = `${Math.max(0, d.y - 50)}px`;
    const r = qScroll.getBoundingClientRect();
    if (d.y < r.top + 36) qScroll.scrollTop -= 12;
    else if (d.y > r.bottom - 36) qScroll.scrollTop += 12;
    locateDrop();
  });

  document.addEventListener('pointerup', (e) => {
    const d = drag;
    if (!d || d.pointerId !== e.pointerId) return;
    if (!d.moved || !canDrag()) { cancelDrag(); return; }
    d.x = e.clientX;
    d.y = e.clientY;
    locateDrop();
    const target = d.target;
    swallowClick = true;
    cancelDrag();
    if (!target) return;
    if (d.kind === 'card') {
      const order = answers.stops[ui.stop].order;
      let index = order.indexOf(target.id) + (target.after ? 1 : 0);
      if (order.indexOf(d.id) < index) index--;
      ui.picked = null;
      moveCard(d.id, index);
      focusOn(`handle-${d.id}`);
    } else if ((answers.stops[ui.stop].place[d.id] || '') !== target.bin) {
      placeItem(d.id, target.bin);
    }
  });

  for (const type of ['pointercancel', 'lostpointercapture']) {
    document.addEventListener(type, (e) => { if (drag && drag.pointerId === e.pointerId) cancelDrag(); });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') swallowClick = false; // 拖完改用鍵盤，第一下就要有反應
    if (e.key === 'Escape') {
      if (drag) {
        e.preventDefault();
        swallowClick = true;
        cancelDrag();
      } else if (ui.view === 'question' && (ui.picked || ui.selected)) {
        ui.picked = ui.selected = null;
        renderPanel();
      }
      return;
    }
    if (e.key === ' ' && ui.view === 'play' && (e.target === scrub || !e.target.closest('button,input,textarea,select,a,dialog'))) {
      e.preventDefault();
      if (!e.repeat && ui.ready) togglePlay();
    }
  });

  document.addEventListener('visibilitychange', () => { if (document.hidden && ui.playing) setPlaying(false); });

  // ---------- 朗讀 ----------
  function zhVoice() {
    if (!window.speechSynthesis) return null;
    const voices = speechSynthesis.getVoices().filter((v) => v.localService === true && /^zh/i.test(v.lang));
    return voices.find((v) => /^zh[-_]tw/i.test(v.lang)) || voices[0] || null;
  }
  function speak() {
    const voice = zhVoice();
    if (!voice || !ui.stop) return;
    speechSynthesis.cancel();
    const say = new SpeechSynthesisUtterance(stopById[ui.stop].prompt);
    say.voice = voice;
    say.lang = voice.lang;
    speechSynthesis.speak(say);
  }
  function stopSpeak() { window.speechSynthesis?.cancel(); }
  window.speechSynthesis?.addEventListener?.('voiceschanged', () => { speakBtn.hidden = !zhVoice(); });

  // ---------- 學習單 ----------
  const linesOf = (block) => (answers.lines[block] ||= Core.blankLines());

  function clearCheck() { checkList?.replaceChildren(); }

  // 輸入框和手寫區二選一，兩邊內容各自保留；右邊的鈕寫的是「按下去會變成什麼」。
  // holder 是記著 mode、ink 的那筆資料（一格或一句）
  function writeField({ holder, typed, name, height, ids, onChange }) {
    holder.ink ||= [];
    const paper = Ink.pad({ strokes: holder.ink, height, label: name, ids, onChange });
    const toggle = button(ids.mode, '', () => {
      holder.mode = holder.mode === 'ink' ? 'type' : 'ink';
      show();
      onChange();
    }, { class: 'mode' });
    const show = () => {
      const on = holder.mode === 'ink';
      typed.hidden = on;
      paper.hidden = !on;
      toggle.textContent = on ? '打字' : '手寫';
      toggle.setAttribute('aria-label', `${name}：改用${toggle.textContent}`);
    };
    show();
    return h('div', { class: 'write' }, typed, paper, toggle);
  }

  function cellField(b, c) {
    const key = Core.cellKey(b.id, c.id);
    const id = `cell-${b.id}-${c.id}`;
    const changed = () => {
      if (answers.block === b.id) renderKeywords();
      clearCheck();
      scheduleSave();
    };
    const input = h('input', {
      type: 'text', id, testid: id, maxlength: Core.LIMITS.cell, autocomplete: 'off', value: answers.cells[key] || '',
      'aria-describedby': `tip-${id}`,
      oninput: (e) => { answers.cells[key] = e.target.value; changed(); },
    });
    return h('div', { class: 'cell' },
      h('label', { class: 'cell-name', for: id }, kindIcon(c.kind), h('b', { text: c.name }),
        sheetLabels.length ? h('span', { class: 'tip', text: `（${Core.sheetLabel(lesson, c.kind).text}）` }) : null),
      h('span', { class: 'tip', id: `tip-${id}`, text: c.tip }),
      c.usesPick ? h('span', { class: 'picked-note', text: Core.pickNote(lesson, answers) }) : null,
      writeField({
        holder: (answers.hand[key] ||= { mode: 'type', ink: [] }), typed: input, name: c.name, height: Core.INK.cell, onChange: changed,
        ids: { mode: `mode-${b.id}-${c.id}`, canvas: `ink-${b.id}-${c.id}`, undo: `ink-undo-${b.id}-${c.id}`, clear: `ink-clear-${b.id}-${c.id}`, full: `ink-full-${b.id}-${c.id}` },
      }));
  }

  function renderSheet() {
    const top = sheet.scrollTop;
    const blocks = ws.blocks.map((b) => h('section', { class: 'block' },
      h('h4', { text: b.name }),
      b.cells.map((c) => cellField(b, c))));

    checkList = h('ul', { class: 'check-result', testid: 'check-result', 'aria-live': 'polite' });
    sheetInner.replaceChildren(
      h('h2', { text: ws.title }),
      h('p', { class: 'privacy', testid: 'privacy', text: ws.privacy }),
      h('p', { text: '關掉以後可能會不見，請列印或下載。' }),
      h('h3', { text: ws.keywordsTitle }),
      h('p', { text: ws.keywordsTip }),
      h('div', { class: 'blocks' }, blocks),
      h('h3', { text: ws.composeTitle }),
      h('p', { text: ws.composeTip }),
      h('div', { class: 'block-pick' }, composable.map((b) => button(`pick-block-${b.id}`, b.name, () => {
        answers.block = b.id;
        linesOf(b.id);
        for (const x of composable) byTestId(`pick-block-${x.id}`).setAttribute('aria-pressed', String(x.id === b.id));
        renderCompose();
        clearCheck();
        scheduleSave();
      }, { 'aria-pressed': String(answers.block === b.id) }))),
      compose,
      h('h3', { text: ws.checkTitle }),
      h('div', {}, button('btn-sheet-check', '檢查一下', () => {
        checkList.replaceChildren(...Core.checkSheet(lesson, answers).map((m) => h('li', { text: m.text })));
        sheet.scrollTop = sheet.scrollHeight;
      }, { class: 'primary' })),
      checkList);
    renderCompose();
    sheet.scrollTop = top;
  }

  const keywordBox = h('ul', { class: 'kws' });
  const compose = h('div', { class: 'lines' });

  function renderKeywords() {
    const block = ws.blocks.find((b) => b.id === answers.block);
    if (!block) return;
    const filled = block.cells.filter((c) => Core.cellFilled(answers, Core.cellKey(block.id, c.id)));
    keywordBox.replaceChildren(...(filled.length
      ? filled.map((c) => {
        const key = Core.cellKey(block.id, c.id);
        const hand = answers.hand[key];
        if (!hand || hand.mode !== 'ink') return h('li', {}, kindIcon(c.kind), `${c.name}：${answers.cells[key]}`);
        const small = h('span', { class: 'kw-ink' });
        small.innerHTML = Core.inkSVG(hand.ink, Core.INK.cell, `手寫：${c.name}`); // 筆跡只有整數座標
        return h('li', {}, kindIcon(c.kind), `${c.name}：`, small);
      })
      : [h('li', { text: '這一段還沒寫關鍵詞。' })]));
  }

  function renderCompose() {
    const block = answers.block;
    if (!block) { compose.replaceChildren(h('p', { text: '先按上面的按鈕，選一段。' })); return; }
    const lines = linesOf(block);
    const unit = Core.lineUnit(lesson);
    renderKeywords();
    const rows = lines.map((line, i) => {
      const n = i + 1;
      const labels = sheetLabels.map(({ id: kind, text }) => button(`line-${kind}-${n}`, [kindIcon(kind), text], (e) => {
        line.label = line.label === kind ? '' : kind;
        for (const el of e.currentTarget.parentNode.querySelectorAll('[data-kind]')) el.setAttribute('aria-pressed', String(el.dataset.kind === line.label));
        clearCheck();
        scheduleSave();
      }, { 'data-kind': kind, 'aria-pressed': String(line.label === kind) }));
      const area = h('textarea', {
        testid: `line-${n}`, rows: 2, maxlength: Core.LIMITS.line, autocomplete: 'off', 'aria-label': `第 ${n} ${unit}`, value: line.text,
        oninput: (e) => { line.text = e.target.value; clearCheck(); scheduleSave(); },
      });
      return h('li', { class: 'line' },
        h('span', { class: 'line-n', text: `第 ${n} ${unit}` }),
        writeField({
          holder: line, typed: area, name: `第 ${n} ${unit}`, height: Core.INK.line, onChange: () => { clearCheck(); scheduleSave(); },
          ids: { mode: `line-mode-${n}`, canvas: `line-ink-${n}`, undo: `line-ink-undo-${n}`, clear: `line-ink-clear-${n}`, full: `line-ink-full-${n}` },
        }),
        h('div', { class: 'line-btns' }, labels,
          button(`line-del-${n}`, '刪掉這行', async () => {
            if ((line.text.trim() || line.ink?.length) && !(await ask('要刪掉這一行嗎？寫的字會不見。', '刪掉', '留著'))) return;
            lines.splice(i, 1);
            renderCompose();
            clearCheck();
            scheduleSave();
            focusOn('line-add');
          }, { disabled: lines.length <= 1 })));
    });
    compose.replaceChildren(keywordBox, h('ol', { class: 'lines' }, rows),
      h('div', {}, button('line-add', '加一行', () => {
        lines.push({ text: '', label: '' });
        renderCompose();
        clearCheck();
        scheduleSave();
        focusOn(`line-${lines.length}`);
      }, { disabled: lines.length >= Core.LIMITS.maxLines })));
  }

  // ---------- 列印、下載、分享 ----------
  function fillPrint() { printBox.innerHTML = Core.sheetHTML(lesson, answers); } // 學生的字已在 core 轉義
  window.addEventListener('beforeprint', fillPrint);

  function download() {
    const url = URL.createObjectURL(new Blob([Core.downloadHTML(lesson, answers)], { type: 'text/html;charset=utf-8' }));
    const link = h('a', { href: url, download: Core.downloadName(lesson) });
    body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  function share() {
    navigator.share({ title: ws.title, text: Core.sheetText(lesson, answers) }).catch(() => {});
  }

  // ---------- 草稿 ----------
  let saveTimer = 0;
  let holdSave = false; // 還沒回答「接著寫」之前，不能蓋掉舊草稿
  let wrote = false;

  function hasContent() {
    // 只看動畫、還沒動手，不算有草稿：下一位打開才不會被問要不要接著寫
    return JSON.stringify(answers.stops) !== JSON.stringify(Core.initAnswers(lesson).stops)
      || Object.values(answers.cells).some((v) => v.trim())
      || Object.values(answers.hand).some((c) => c.ink.length)
      || Object.values(answers.lines).some((list) => list.some((l) => l.text.trim() || l.label || l.ink?.length));
  }

  function cannotSave() { noSave.hidden = false; }

  function saveNow() {
    clearTimeout(saveTimer);
    if (holdSave) return;
    try {
      if (hasContent()) {
        localStorage.setItem(KEY, JSON.stringify({
          v: Core.DRAFT_VERSION, savedAt: Date.now(), t: ui.t, view: ui.view,
          watch: ui.view === 'sheet' ? ui.watch : ui.view, stop: ui.stop,
          stops: answers.stops, block: answers.block, cells: answers.cells, hand: answers.hand, lines: answers.lines,
        }));
        wrote = true;
        noSave.hidden = true; // 空間滿過又恢復，就不再提醒
      } else if (wrote) {
        localStorage.removeItem(KEY);
      }
    } catch {
      cannotSave();
    }
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    if (!holdSave) saveTimer = setTimeout(saveNow, 400);
  }

  window.addEventListener('pagehide', saveNow);
  window.addEventListener('beforeunload', saveNow);

  function removeDraft() {
    clearTimeout(saveTimer);
    wrote = false;
    try { localStorage.removeItem(KEY); } catch { cannotSave(); }
  }

  function resetAll() {
    dropGestures();
    stopSpeak();
    removeDraft();
    answers = Core.initAnswers(lesson);
    Object.assign(ui, { view: 'intro', watch: 'intro', t: 0, stop: null, pending: null, picked: null, selected: null });
    setPlaying(false);
    setPen(false);
    pen.reset();
    clearTimeout(saveTimer);
    printBox.replaceChildren();
    send();
    renderSheet();
    applyView();
  }

  function restore(draft) {
    answers = draft.answers;
    ui.t = draft.t;
    ui.watch = draft.watch;
    ui.view = draft.view;
    ui.stop = draft.watch === 'question' ? draft.stop : null;
    ui.pending = ui.stop;
    if (ui.watch === 'question' && !ui.stop) ui.watch = 'play';
    // 不能停在還沒完成的題目後面
    const gated = Core.gate(stopPoints, ui.t, isStopDone);
    if (gated.stop) {
      ui.t = gated.t;
      ui.stop = ui.pending = gated.stop;
      ui.watch = 'question';
    }
    if (ui.view !== 'sheet') ui.view = ui.watch;
    holdSave = false;
    wrote = true;
    renderPanel();
    renderSheet();
    send();
    applyView();
  }

  function askResume(draft) {
    holdSave = true;
    const d = new Date(draft.savedAt);
    const pad = (n) => String(n).padStart(2, '0');
    const when = `${d.getMonth() + 1} 月 ${d.getDate()} 日 ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const close = () => { box.dataset.answered = 'yes'; box.close(); box.remove(); };
    const box = h('dialog', {
      testid: 'resume-dialog',
      oncancel: (e) => e.preventDefault(),
      onclose: () => { if (!box.dataset.answered) box.showModal(); },
    },
      h('p', { text: '這台電腦上有還沒寫完的學習單' }),
      h('p', { text: `儲存時間：${when}` }),
      h('div', { class: 'btns' },
        button('resume-continue', '接著寫', () => { close(); restore(draft); }, { class: 'primary' }),
        button('resume-restart', '重新開始', async () => {
          if (!(await ask('重新開始會把上次寫的清掉，確定嗎？', '清掉，重新開始', '先不要'))) return;
          close();
          holdSave = false;
          removeDraft();
        })));
    body.append(box);
    box.showModal();
  }

  // ---------- 開始 ----------
  let stored = null;
  try { stored = localStorage.getItem(KEY); } catch { cannotSave(); }

  renderSheet();
  applyView();
  loadAnimation();
  const draft = stored ? Core.parseDraft(stored, lesson, timing.duration) : null;
  if (draft) askResume(draft);

  // 只給測試用
  window.__learn = {
    state: () => ({ view: ui.view, t: ui.t, playing: ui.playing, stop: ui.stop, pen: pen.open }),
    jumpTo: (t) => {
      if (!Number.isFinite(t) || holdSave) return;
      ui.pending = null;
      go(Math.max(0, Math.min(timing.duration, t)));
    },
  };
})();
