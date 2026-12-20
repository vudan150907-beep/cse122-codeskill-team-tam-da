/* ============================================================
   Mưa số nhị phân nhiều lớp (Matrix) — canvas thuần, nhẹ
   3 lớp: xa (nhỏ, mờ, chậm) · giữa · gần (to, sáng, nhanh)
   Dùng destination-out để vệt mờ dần mà không phủ đen lên lớp dưới.
   ============================================================ */
(function () {
  'use strict';

  const host = document.getElementById('matrix');
  if (!host) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const LAYERS = [
    { size: 11, speed: .5, fade: .07, color: 'rgba(0, 255, 102, .4)', head: 'rgba(0, 255, 102, .62)', density: .34, step: 96 },
    { size: 15, speed: .72, fade: .085, color: 'rgba(0, 255, 102, .48)', head: 'rgba(57, 255, 20, .68)', density: .4, step: 72 },
    { size: 20, speed: 1.02, fade: .1, color: 'rgba(57, 255, 20, .54)', head: 'rgba(57, 255, 20, .8)', density: .44, step: 60 }
  ];

  const layers = [];
  let mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0;
  let running = true;

  function build(layer, index) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const state = Object.assign({}, LAYERS[index], { canvas, ctx, cols: 0, drops: [], mult: [], w: 0, h: 0, dpr: 1, acc: 0 });
    const fit = function () {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = window.innerWidth;
      const h = window.innerHeight;
      state.w = w; state.h = h; state.dpr = dpr;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / state.size);
      const drops = [];
      const mult = [];
      for (let i = 0; i < cols; i++) {
        drops[i] = Math.random() < state.density ? -Math.random() * (h / state.size) : 0;
        mult[i] = .55 + Math.random() * .9;
      }
      state.cols = cols;
      state.drops = drops;
      state.mult = mult;
    };
    fit();
    state.fit = fit;
    return state;
  }

  function tick(state, dt) {
    state.acc += dt;
    if (state.acc < state.step) return;
    const steps = Math.min(Math.floor(state.acc / state.step), 3);
    state.acc -= steps * state.step;
    const ctx = state.ctx;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, ' + state.fade + ')';
    ctx.fillRect(0, 0, state.w, state.h);
    ctx.globalCompositeOperation = 'source-over';
    ctx.font = state.size + 'px "JetBrains Mono", Consolas, monospace';
    ctx.textBaseline = 'top';

    for (let s = 0; s < steps; s++) {
      for (let i = 0; i < state.cols; i++) {
        const y = state.drops[i] * state.size;
        if (y > 0 && y < state.h + state.size) {
          const ch = Math.random() < .5 ? '0' : '1';
          ctx.fillStyle = Math.random() < .05 ? state.head : state.color;
          ctx.fillText(ch, i * state.size, y);
        }
        state.drops[i] += state.speed * state.mult[i];
        if (state.drops[i] * state.size > state.h && Math.random() > .972) {
          state.drops[i] = -Math.random() * 12 - 2;
          state.mult[i] = .55 + Math.random() * .9;
        }
      }
    }
  }

  let last = 0;
  function loop(t) {
    if (!running) return;
    if (!last) last = t;
    const dt = Math.min(t - last, 120);
    last = t;
    for (let i = 0; i < layers.length; i++) tick(layers[i], dt);
    raf = requestAnimationFrame(loop);
  }

  function init() {
    host.innerHTML = '';
    layers.length = 0;
    for (let i = 0; i < LAYERS.length; i++) layers.push(build(LAYERS[i], i));
    last = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  let resizeT = 0;
  window.addEventListener('resize', function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () {
      for (let i = 0; i < layers.length; i++) layers[i].fit();
    }, 180);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else if (!mqReduced.matches) {
      running = true;
      raf = requestAnimationFrame(loop);
    }
  });

  mqReduced.addEventListener('change', function () {
    if (mqReduced.matches) {
      running = false;
      cancelAnimationFrame(raf);
    } else {
      running = true;
      raf = requestAnimationFrame(loop);
    }
  });

  init();
})();
