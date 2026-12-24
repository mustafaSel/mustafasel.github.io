'use strict';
// Ses motoru: tüm çalgı sesleri uygulama içinde sentezlenir, örnek dosyası yoktur.
const Sound = (() => {
  let ctx, master, wet, instrument = 'piyano', sustain = false;
  const cache = new Map(), voices = new Map();
  const freq = m => 440 * 2 ** ((m - 69) / 12);

  function init() {
    if (ctx) return;
    ctx = new AudioContext({ latencyHint: 'interactive' });
    master = ctx.createGain();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .2;
    master.connect(comp).connect(ctx.destination);
    const len = Math.floor(ctx.sampleRate * 1.8), ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c); let lp = 0;
      for (let i = 0; i < len; i++) { const x = i / len; lp += (Math.random() * 2 - 1 - lp) * (.5 - .4 * x); d[i] = lp * (1 - x) ** 3; }
    }
    const conv = ctx.createConvolver(); conv.buffer = ir;
    wet = ctx.createGain(); wet.connect(conv).connect(master);
    warm();
  }

  // Her kısmi ses, karmaşık sayı döndürmeyle üretilir (Math.sin çağırmadan).
  function addPartial(out, sr, f, amp, decays, phase) {
    if (f > sr * .45 || amp < 1e-5) return;
    const w = 2 * Math.PI * f / sr, cw = Math.cos(w), sw = Math.sin(w);
    let s = Math.sin(phase), c = Math.cos(phase);
    let a1 = amp * decays[2], a2 = amp * (1 - decays[2]);
    const k1 = Math.exp(-1 / (decays[0] * sr)), k2 = Math.exp(-1 / (decays[1] * sr));
    for (let i = 0; i < out.length; i++) {
      out[i] += s * (a1 + a2); a1 *= k1; a2 *= k2;
      const ns = s * cw + c * sw; c = c * cw - s * sw; s = ns;
    }
  }
  function render(m, inst) {
    const sr = ctx.sampleRate, f0 = freq(m), low = Math.max(0, Math.min(1, (84 - m) / 48));
    const secs = inst === 'piyano' ? 2.2 + 3.6 * low : 3;
    const buf = ctx.createBuffer(2, Math.floor(sr * secs), sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      if (inst === 'piyano') {
        const B = 1.8e-4 * 2 ** ((m - 48) / 11), bright = .1 + .012 * Math.max(0, m - 48);
        for (let n = 1; n <= 26; n++) {
          const f = n * f0 * Math.sqrt(1 + B * n * n);
          const amp = (Math.abs(Math.sin(Math.PI * n * .118)) + .04) / n ** .75 * Math.exp(-n * bright);
          const T = (.5 + 1.5 * low) / (1 + .22 * (n - 1));
          for (const det of [-.45, .5]) addPartial(d, sr, f * 2 ** ((det + ch * .12) / 1200), amp * .5, [T, T * 4, .72], n * 1.7 * (ch + 1) + det);
        }
        let lp = 0; const nn = Math.floor(sr * .05);
        for (let i = 0; i < nn; i++) { lp += (Math.random() * 2 - 1 - lp) * .12; d[i] += lp * .22 * (1 - i / nn) ** 3; }
      } else if (inst === 'elektro') {
        for (let i = 0; i < d.length; i++) {
          const t = i / sr, w = 2 * Math.PI * f0 * t;
          d[i] = Math.exp(-t * 1.5) * Math.sin(w + 1.1 * Math.exp(-t * 3) * Math.sin(w)) + .16 * Math.exp(-t * 9) * Math.sin(w * 14 * (f0 * 14 < sr * .45 ? 1 : 0));
        }
      } else {
        addPartial(d, sr, f0 * 2, 1, [.5, 1.2, .5], 0); addPartial(d, sr, f0 * 5.4, .25, [.12, .2, .5], 0); addPartial(d, sr, f0 * 8.9, .1, [.05, .1, .5], 0);
      }
    }
    let peak = 0;
    for (let ch = 0; ch < 2; ch++) for (const x of buf.getChannelData(ch)) if (Math.abs(x) > peak) peak = Math.abs(x);
    const atk = Math.floor(sr * .0015), fade = Math.floor(sr * .15);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch), g = .8 / (peak || 1);
      for (let i = 0; i < d.length; i++) d[i] *= g * Math.min(1, i / atk, (d.length - i) / fade);
    }
    return buf;
  }
  function buffer(m, inst = instrument) {
    const k = inst + m; if (!cache.has(k)) cache.set(k, render(m, inst)); return cache.get(k);
  }
  // Sesleri arka planda sırayla hazırla; ilk basışta gecikme olmasın.
  let warmId = 0;
  function warm() {
    if (instrument === 'org') return;
    const id = ++warmId, inst = instrument, order = [];
    for (let m = 60; m <= 79; m++) order.push(m);
    for (let m = 48; m < 60; m++) order.push(m);
    (function next() { if (id !== warmId || !order.length) return; buffer(order.shift(), inst); setTimeout(next, 8); })();
  }

  function start(m, vel = .8, when = 0) {
    init(); if (ctx.state === 'suspended') ctx.resume();
    const t = Math.max(when, ctx.currentTime), g = ctx.createGain(); let src;
    if (instrument === 'org') {
      src = ctx.createOscillator();
      src.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(9), new Float32Array([0, 1, .7, .45, .35, 0, .15, 0, .2])));
      src.frequency.value = freq(m);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * .2, t + .012);
      src.connect(g);
    } else {
      src = ctx.createBufferSource(); src.buffer = buffer(m);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900 + 11000 * vel * vel;
      g.gain.value = vel * .5; src.connect(f).connect(g);
    }
    g.connect(master); g.connect(wet); src.start(t);
    const v = { src, g, dead: false };
    src.onended = () => g.disconnect();
    return v;
  }
  function stop(v, when = 0, tau = .07) {
    if (!v || v.dead) return; v.dead = true;
    const t = Math.max(when, ctx.currentTime);
    g0(v, t, tau); v.src.stop(t + tau * 8);
  }
  const g0 = (v, t, tau) => v.g.gain.setTargetAtTime(0, t, tau);

  return {
    init,
    on(m, vel) { const old = voices.get(m); if (old) stop(old, 0, .03); const v = start(m, vel); v.held = true; voices.set(m, v); },
    off(m) { const v = voices.get(m); if (!v) return; v.held = false; if (!sustain) { stop(v); voices.delete(m); } },
    play(m, vel, secs) { const v = start(m, vel); stop(v, ctx.currentTime + secs); return v; },
    kill(v) { if (v && ctx) { v.g.gain.cancelScheduledValues(ctx.currentTime); v.g.gain.setTargetAtTime(0, ctx.currentTime, .03); } },
    allOff() { sustain = false; for (const v of voices.values()) stop(v); voices.clear(); },
    pedal(x) { sustain = x; if (!x) for (const [m, v] of voices) if (!v.held) { stop(v); voices.delete(m); } },
    click(accent, when = 0) {
      init(); if (ctx.state === 'suspended') ctx.resume();
      const t = Math.max(when, ctx.currentTime), o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = accent ? 1760 : 1175;
      g.gain.setValueAtTime(accent ? .32 : .2, t); g.gain.exponentialRampToValueAtTime(.001, t + .06);
      o.connect(g).connect(master); o.start(t); o.stop(t + .07);
    },
    latency: () => (ctx ? ctx.outputLatency || ctx.baseLatency || 0 : 0),
    now: () => { init(); return ctx.currentTime; },
    volume(v) { init(); master.gain.setTargetAtTime(v * 1.1, ctx.currentTime, .02); },
    reverb(v) { init(); wet.gain.value = v * .6; },
    setInstrument(i) { instrument = i; if (ctx) warm(); }
  };
})();
