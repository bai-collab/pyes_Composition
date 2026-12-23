// 畫布部分：學習單的手寫區和黑板畫筆。筆跡的資料規則在 learn-core.js；存草稿、換畫面交給 learn.js。
(function () {
  'use strict';

  const Core = window.LearnCore;
  const INK = Core.INK;
  // 黑板畫筆的五個顏色，名稱給讀螢幕的人
  const COLORS = [['#efe9d8', '粉筆白'], ['#f2c14e', '黃色'], ['#e8875b', '橘色'], ['#7fb6d9', '藍色'], ['#8fd18a', '綠色']];

  // 最近 10 秒內用過觸控筆，手寫區就不理會手指（避免手掌誤觸）。
  // 不能一直不理：下一位學生可能沒有筆，用手指寫會完全沒反應
  const PALM_MS = 10000;
  let penAt = -Infinity;
  for (const type of ['pointerover', 'pointerdown', 'pointermove', 'pointerup']) {
    window.addEventListener(type, (e) => { if (e.pointerType === 'pen') penAt = performance.now(); }, true);
  }
  const penInUse = () => performance.now() - penAt < PALM_MS;

  function el(tag, attrs, ...kids) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
    node.append(...kids);
    return node;
  }
  function button(testid, label, onclick) {
    const node = el('button', { type: 'button', 'data-testid': testid }, label);
    node.addEventListener('click', onclick);
    return node;
  }

  // 畫布的解析度跟著它在畫面上的大小，大小變了就重畫
  function autoSize(canvas, draw) {
    new ResizeObserver(() => {
      const d = window.devicePixelRatio || 1;
      const w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
      if (!w || !h) return;
      canvas.width = w;
      canvas.height = h;
      draw();
    }).observe(canvas);
  }

  // pts＝[x1,y1,x2,y2,…]；只有一個點也要畫得出來
  function trace(ctx, pts, sx, sy) {
    ctx.beginPath();
    ctx.moveTo(pts[0] * sx, pts[1] * sy);
    if (pts.length === 2) ctx.lineTo(pts[0] * sx + 0.1, pts[1] * sy);
    for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i] * sx, pts[i + 1] * sy);
    ctx.stroke();
  }

  // 一次只認一個指頭。begin(x, y) 的座標是 0 到 1 的比例，回傳 { move, end, drop } 或 null
  function bindPointer(canvas, palm, begin) {
    let active = null;
    // 不讓瀏覽器把寫字當成滑動，不然寫完馬上按「收回一筆」會沒反應
    canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    const clamp = (v) => (v > 0 ? Math.min(1, v) : 0); // NaN 也當 0，壞座標會讓整份草稿讀不回來
    const at = (e) => {
      const r = canvas.getBoundingClientRect();
      return [clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height)];
    };
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || (palm && e.pointerType === 'touch' && penInUse())) return;
      if (active && !canvas.hasPointerCapture(active.id)) active = null; // 上一筆沒收到放開
      if (active) {
        // 手掌先碰到、筆才落下：丟掉手掌那一筆
        if (!(palm && active.type === 'touch' && e.pointerType === 'pen')) return;
        active.stroke.drop();
        active = null;
      }
      e.preventDefault();
      const stroke = begin(...at(e));
      if (!stroke) return;
      active = { id: e.pointerId, type: e.pointerType, stroke };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => { if (active && active.id === e.pointerId) active.stroke.move(...at(e)); });
    const end = (e) => {
      if (!active || active.id !== e.pointerId) return;
      const { stroke } = active;
      active = null;
      stroke.end();
    };
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(type, end);
  }

  // 一格手寫區：畫布、「收回一筆」「擦掉」、寫滿的提醒。strokes 直接改，改完叫 onChange
  function pad({ strokes, height, label, ids, onChange }) {
    const canvas = el('canvas', { class: height === INK.cell ? 'ink-paper' : 'ink-paper two', role: 'img', 'aria-label': `手寫區：${label}`, 'data-testid': ids.canvas });
    canvas.style.aspectRatio = height === INK.cell ? '4 / 1' : '3 / 1';
    const ctx = canvas.getContext('2d');
    const full = el('p', { class: 'ink-full', role: 'status', 'data-testid': ids.full }, '這一格寫滿了，收回幾筆再寫');
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#14221b';
      ctx.lineWidth = Math.max(2 * (window.devicePixelRatio || 1), canvas.width * 0.007);
      ctx.lineCap = ctx.lineJoin = 'round';
      for (const s of strokes) trace(ctx, s, canvas.width / INK.width, canvas.height / height);
    };
    const showFull = () => { full.hidden = Core.inkCount(strokes) < INK.maxPoints; };
    const changed = () => { draw(); showFull(); onChange(); };

    bindPointer(canvas, true, (x, y) => {
      if (Core.inkCount(strokes) >= INK.maxPoints) { showFull(); return null; }
      const stroke = [];
      strokes.push(stroke);
      const add = (px, py) => {
        const result = Core.addInkPoint(strokes, stroke, px * INK.width, py * height, height);
        if (result === 'added') draw();
        showFull();
      };
      add(x, y);
      return {
        move: add,
        end: changed,
        drop: () => {
          const i = strokes.indexOf(stroke); // 可能已經被「收回一筆」拿掉了，不能誤刪別筆
          if (i >= 0) { strokes.splice(i, 1); changed(); }
        },
      };
    });

    showFull();
    autoSize(canvas, draw);
    return el('div', { class: 'ink' }, canvas,
      el('div', { class: 'ink-tools' },
        button(ids.undo, '收回一筆', () => { Core.inkUndo(strokes); changed(); }),
        button(ids.clear, '擦掉', () => { Core.inkClear(strokes); changed(); })),
      full);
  }

  // 黑板畫筆：畫布疊在黑板上，每一段各記各的，只放在記憶體。segment() 回傳現在第幾段
  function board(segment) {
    const canvas = el('canvas', { class: 'pen-layer', 'data-testid': 'pen-layer', 'aria-label': '黑板畫記' });
    const ctx = canvas.getContext('2d');
    const pages = new Map(); // 第幾段 → [{ color, pts }]，pts 是 0 到 1 的比例
    const page = (n) => {
      if (!pages.has(n)) pages.set(n, []);
      return pages.get(n);
    };
    let shown = 0;
    let color = COLORS[1][0];
    let open = false;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = Math.max(3 * (window.devicePixelRatio || 1), canvas.width * 0.006);
      ctx.lineCap = ctx.lineJoin = 'round';
      for (const s of page(shown)) {
        ctx.strokeStyle = s.color;
        trace(ctx, s.pts, canvas.width, canvas.height);
      }
    };
    const round = (v) => Math.round(v * 10000) / 10000;

    bindPointer(canvas, false, (x, y) => {
      if (!open) return null;
      const strokes = page(shown);
      const stroke = { color, pts: [round(x), round(y)] };
      strokes.push(stroke);
      draw();
      return {
        move(px, py) {
          const p = stroke.pts;
          if (Math.hypot((px - p[p.length - 2]) * canvas.clientWidth, (py - p[p.length - 1]) * canvas.clientHeight) < 2) return;
          p.push(round(px), round(py));
          draw();
        },
        end() {},
        drop() {},
      };
    });

    const swatches = COLORS.map(([value, name], i) => {
      const b = button(`pen-color-${i + 1}`, '', () => {
        color = value;
        swatches.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      });
      b.className = 'swatch';
      b.style.setProperty('--c', value);
      b.setAttribute('aria-label', name);
      b.setAttribute('aria-pressed', String(value === color));
      return b;
    });
    const tools = el('div', { class: 'pen-tools', role: 'group', 'aria-label': '畫筆工具', 'data-testid': 'pen-tools' },
      ...swatches,
      button('pen-undo', '收回一筆', () => { Core.inkUndo(page(shown)); draw(); }),
      button('pen-clear', '清除畫記', () => { Core.inkClear(page(shown)); draw(); }));

    autoSize(canvas, draw);
    return {
      canvas,
      tools,
      get open() { return open; },
      setOpen(on) {
        open = on;
        canvas.classList.toggle('on', on);
      },
      // 換段就換一頁
      sync() {
        if (segment() === shown) return;
        shown = segment();
        draw();
      },
      reset() {
        pages.clear();
        draw();
      },
    };
  }

  window.LearnInk = { pad, board };
})();
