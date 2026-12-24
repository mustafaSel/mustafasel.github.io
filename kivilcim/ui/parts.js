/* Devre sembolleri */
(function () {
'use strict';
const { Sim, DEF, LEDS } = SimCore, UI = window.UI, mix = UI.SimView.mix, fmt = UI.simFmt;

UI.drawPart = function (view, c) {
  const x = view.cx, C = view.C, t = c.t, v = c.v, D = DEF[t], V = view.sim.V, al = x.globalAlpha;
  const vc = k => c.N.length ? view.vcol(V[c.N[k]]) : C.ink, L = .11, side = c.r % 2;
  x.save(); x.translate(c.x, c.y); x.rotate(c.r * Math.PI / 2); x.lineWidth = L; x.strokeStyle = C.ink; x.fillStyle = C.sur;

  const ln = (...a) => { x.beginPath(); x.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) x.lineTo(a[i], a[i + 1]); x.stroke(); };
  const lead = (k, ...a) => { x.strokeStyle = vc(k); ln(...a); x.strokeStyle = C.ink; };
  const circ = (a, b, r, f) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = f; x.fill(); x.stroke(); };
  const box = (a, b, w, h, f) => { x.beginPath(); x.rect(a, b, w, h); x.fillStyle = f || C.sur; x.fill(); x.stroke(); };
  const arrow = (a, b, ang, s = .32) => { x.save(); x.translate(a, b); x.rotate(ang); x.beginPath(); x.moveTo(0, 0); x.lineTo(-s, -s * .55); x.lineTo(-s, s * .55); x.closePath(); x.fillStyle = C.ink; x.fill(); x.restore(); };
  const tiny = !view.bare && view.z * .62 < 7; // okunamayacak kadar küçük yazılar çizilmez (çok parçalı devrede hız)
  const txt = (s, a, b, sz = .62, col, w = 600, align = 'center') => { if (tiny && sz < .9) return;
    x.save(); x.translate(a, b); x.rotate(-c.r * Math.PI / 2); x.scale(1 / 40, 1 / 40);
    x.font = `${w} ${sz * 40}px "Segoe UI", system-ui, sans-serif`; x.textAlign = align; x.textBaseline = 'middle'; x.fillStyle = col || C.ink; x.fillText(s, 0, 0); x.restore();
  };
  const two = (a, b) => { lead(0, 0, 0, a, 0); lead(1, b, 0, 4, 0); };
  // Değer yazısı: yatayda üstte, dikeyde sağda
  const lab = view.bare ? () => {} : (s, d = 1.05) => txt(s, 2, c.r === 0 || c.r === 1 ? -d : d, .6, C.mut, 500, side ? 'left' : 'center');
  const glow = (r0, r, col, a) => {
    const g = x.createRadialGradient(2, 0, r0, 2, 0, r), hex = Math.round(Math.min(1, a) * 255).toString(16).padStart(2, '0');
    g.addColorStop(0, col + hex); g.addColorStop(1, col + '00'); x.fillStyle = g; x.beginPath(); x.arc(2, 0, r, 0, 7); x.fill();
  };

  if (c === view.sel || c === view.hov) {
    const P = D.pins; x.globalAlpha = al * (c === view.sel ? .17 : .08); x.fillStyle = C.acc; x.beginPath();
    if (t === 'txt') x.roundRect(-.3, -.7, UI.noteText(c).length * .42 + .8, 1.4, .3);
    else if (P.length < 2) x.roundRect(t === 'lin' ? -2.3 : t === 'lout' ? .3 : -1, t === 'gnd' ? 0 : -1, 2, t === 'gnd' ? 1.4 : 2, .3);
    else { const a = P.map(q => q[0]), b = P.map(q => q[1]); x.roundRect(Math.min(...a) - .1, Math.min(...b) - 1.1, Math.max(...a) - Math.min(...a) + .2, Math.max(...b) - Math.min(...b) + 2.2, .3); }
    x.fill(); x.globalAlpha = al;
  }

  switch (t) {
    case 'bat': two(1.8, 2.2); x.lineWidth = .13; ln(1.8, -.85, 1.8, .85); x.lineWidth = .24; ln(2.2, -.42, 2.2, .42); txt('+', 1.25, .6, .75, C.hot, 700); txt('−', 2.75, .6, .75, C.cold, 700); lab(fmt(v.V, 'V'), 1.2); break;
    case 'ac': case 'sq':
      two(1, 3); circ(2, 0, 1, C.sur);
      if (t === 'ac') { x.beginPath(); x.moveTo(1.45, 0); x.bezierCurveTo(1.65, -.75, 1.8, -.55, 2, 0); x.bezierCurveTo(2.2, .55, 2.35, .75, 2.55, 0); x.stroke(); }
      else ln(1.4, .35, 1.4, -.35, 2, -.35, 2, .35, 2.6, .35, 2.6, -.35);
      lab(fmt(v.V, 'V') + ' ' + fmt(v.f, 'Hz'), 1.4); break;
    case 'gnd': lead(0, 0, 0, 0, .5); ln(-.7, .5, .7, .5); ln(-.45, .8, .45, .8); ln(-.18, 1.1, .18, 1.1); break;
    case 'res': two(1, 3); box(1, -.42, 2, .84); lab(fmt(v.R, 'Ω')); break;
    case 'pot': two(1, 3); box(1, -.42, 2, .84); x.fillStyle = C.acc; x.globalAlpha = al * .45; x.fillRect(1.06, -.36, 1.88 * v.k / 100, .72); x.globalAlpha = al; lead(2, 2, 2, 2, .7); arrow(2, .45, -Math.PI / 2); lab(fmt(v.R, 'Ω') + ' · ' + UI.pct(v.k)); break;
    case 'ldr': two(1, 3); circ(2, 0, 1.15, C.sur); box(1.1, -.36, 1.8, .72); x.strokeStyle = C.spark; ln(.6, -1.8, 1.2, -1.1); ln(1.2, -2, 1.7, -1.4); x.strokeStyle = C.ink; txt(fmt(Sim.R(c), 'Ω'), 2, c.r === 1 ? -1.5 : c.r === 2 ? -1.6 : side ? 1.5 : 1.65, .58, C.mut, 500, side ? 'left' : 'center'); break;
    case 'ntc': two(1, 3); box(1, -.42, 2, .84); ln(.9, .75, 1.3, .75, 2.9, -.75); lab(fmt(v.T, '°C') + ' · ' + fmt(Sim.R(c), 'Ω'), 1.2); break;
    case 'cap': two(1.75, 2.25); x.fillStyle = C.spark; x.globalAlpha = al * .75 * Math.min(1, Math.abs(c.u || 0) / Math.max(1, view.vm || 1)); x.fillRect(1.78, -.8, .44, 1.6); x.globalAlpha = al; x.lineWidth = .16; ln(1.75, -.8, 1.75, .8); ln(2.25, -.8, 2.25, .8); lab(fmt(v.C, 'F'), 1.2); break;
    case 'ind': two(.8, 3.2); x.beginPath(); for (let i = 0; i < 4; i++) x.arc(1.1 + i * .6, 0, .3, Math.PI, 0); x.stroke(); lab(fmt(v.L, 'H')); break;
    case 'trafo':
      for (const [a, s, k] of [[0, 1, 0], [4, -1, 2]]) {
        lead(k, a, 0, a + s * 1.2, 0, a + s * 1.2, .5); lead(k + 1, a, 4, a + s * 1.2, 4, a + s * 1.2, 3.5);
        x.beginPath(); for (let i = 0; i < 5; i++) { x.moveTo(a + s * 1.2, .5 + i * .6); x.arc(a + s * 1.2, .8 + i * .6, .3, -Math.PI / 2, Math.PI / 2, s < 0); } x.stroke();
      }
      ln(1.88, .5, 1.88, 3.5); ln(2.12, .5, 2.12, 3.5); txt(UI.t('ui.sim.ratio', { x: UI.q(v.n) }), 2, -.5, .6, C.mut, 500); break;
    case 'sw': case 'btn':
      lead(0, 0, 0, 1, 0); lead(1, 3, 0, 4, 0); circ(1, 0, .14, C.ink); circ(3, 0, .14, C.ink); x.lineWidth = .15;
      if (t === 'sw') { if (c.on) ln(1, 0, 3, 0); else ln(1, 0, 2.8, -.95); }
      else { const y = c.on ? -.12 : -.5; ln(.9, y, 3.1, y); ln(2, y, 2, y - .55); ln(1.6, y - .55, 2.4, y - .55); } break;
    case 'spdt': lead(0, 0, 0, 1, 0); lead(1, 3, -1, 4, -1); lead(2, 3, 1, 4, 1); circ(1, 0, .14, C.ink); circ(3, -1, .14, C.ink); circ(3, 1, .14, C.ink); x.lineWidth = .15; ln(1, 0, 2.95, c.on ? .95 : -.95); break;
    case 'fuse': two(1, 3); box(1, -.38, 2, .76, c.dead ? C.dot : 0); if (c.dead) { ln(1, 0, 1.6, 0); ln(2.4, 0, 3, 0); txt('✕', 2, 0, .8, C.hot); } else ln(1, 0, 3, 0); lab(fmt(v.A, 'A')); break;
    case 'rly':
      lead(0, 0, 0, 0, 1.2); lead(1, 0, 4, 0, 2.8); box(-.7, 1.2, 1.4, 1.6, c.s.on ? C.spark : 0); ln(-.7, 2.6, .7, 1.4);
      lead(2, 3, 4, 3, 2.8); lead(3, 2, 0, 2, 1.2); lead(4, 4, 0, 4, 1.2); circ(3, 2.8, .13, C.ink); circ(2, 1.2, .13, C.ink); circ(4, 1.2, .13, C.ink);
      x.lineWidth = .15; ln(3, 2.8, c.s.on ? 3.95 : 2.05, 1.25); x.setLineDash([.15, .2]); x.lineWidth = .06; ln(.7, 2, 2.6, 2); x.setLineDash([]); break;
    case 'lamp': {
      two(1.1, 2.9); const b = c.dead ? 0 : Math.max(0, Math.min(1.6, c.s.b || 0)); if (b > .01) glow(.4, 2.7, '#ffc400', b * .7);
      circ(2, 0, .9, b > .01 ? mix(C.sur, '#ffd34d', Math.min(1, Math.sqrt(b))) : C.sur);
      if (c.dead) txt('✕', 2, 0, 1, C.hot); else { ln(1.38, -.62, 2.62, .62); ln(1.38, .62, 2.62, -.62); }
      lab(fmt(v.V, 'V') + ' ' + fmt(v.W, 'W'), 1.35); break;
    }
    case 'led': case 'dio': case 'zen': {
      two(1.5, 2.5); const col = t === 'led' ? LEDS[v.c][1] : C.ink, halo = col === '#ffffff' ? '#ffe9a8' : col;
      if (t === 'led' && !c.dead) { const b = Math.min(1, Math.sqrt(Math.max(0, c.s.av || 0) / .02)); if (b > .03) glow(.2, 2.4, halo, b * .8); }
      x.beginPath(); x.moveTo(1.5, -.55); x.lineTo(2.5, 0); x.lineTo(1.5, .55); x.closePath(); x.fillStyle = c.dead ? C.dot : col; x.fill(); x.stroke();
      x.lineWidth = .15; ln(2.5, -.55, 2.5, .55);
      if (t === 'zen') { ln(2.5, -.55, 2.25, -.7); ln(2.5, .55, 2.75, .7); lab(fmt(v.Vz, 'V')); }
      if (t === 'led') { x.lineWidth = .08; ln(2.15, -.65, 2.6, -1.1); arrow(2.72, -1.22, -.785, .28); ln(2.65, -.5, 3.1, -.95); arrow(3.22, -1.07, -.785, .28); if (c.dead) txt('✕', 2, 0, 1.2, C.hot); }
      break;
    }
    case 'motor': two(1, 3); circ(2, 0, 1, C.sur); x.save(); x.translate(2, 0); x.rotate(c.an || 0); x.fillStyle = C.acc; x.globalAlpha = al * .3; for (let i = 0; i < 3; i++) { x.rotate(2.0944); x.beginPath(); x.ellipse(.48, 0, .42, .18, 0, 0, 7); x.fill(); } x.restore(); txt('M', 2, .02, .8); break;
    case 'buz': {
      two(1.2, 2.8); const on = (c.u || 0) > v.V * .4; x.beginPath(); x.arc(2, .3, .85, Math.PI, 0); x.closePath(); x.fillStyle = on ? C.spark : C.sur; x.fill(); x.stroke();
      if (on) { const k = (performance.now() / 300) % 1; x.globalAlpha = al * (1 - k); x.beginPath(); x.arc(2, .1, 1 + k, Math.PI * 1.2, Math.PI * 1.8); x.stroke(); x.globalAlpha = al; } break;
    }
    case 'npn': case 'pnp':
      circ(1.65, 0, 1.15, C.sur); lead(0, 0, 0, 1.1, 0); x.lineWidth = .2; ln(1.1, -.65, 1.1, .65); x.lineWidth = L;
      lead(1, 1.1, -.3, 2, -1, 2, -2); lead(2, 1.1, .3, 2, 1, 2, 2); if (t === 'npn') arrow(1.92, .94, .66, .42); else arrow(1.2, .38, .66 + Math.PI, .42); break;
    case 'nmos':
      lead(0, 0, 0, .8, 0); ln(.8, -.7, .8, .7); x.lineWidth = .16; ln(1.1, -.9, 1.1, -.4); ln(1.1, -.25, 1.1, .25); ln(1.1, .4, 1.1, .9); x.lineWidth = L;
      lead(1, 1.1, -.65, 2, -.65, 2, -2); lead(2, 1.1, .65, 2, .65, 2, 2); lead(2, 1.2, 0, 2, 0, 2, .65); arrow(1.15, 0, Math.PI, .4); break;
    case 'opa': lead(0, 0, -1, .7, -1); lead(1, 0, 1, .7, 1); lead(2, 3.5, 0, 4, 0); x.beginPath(); x.moveTo(.7, -1.9); x.lineTo(3.5, 0); x.lineTo(.7, 1.9); x.closePath(); x.fillStyle = C.sur; x.fill(); x.stroke(); txt('−', 1.2, -1, .8); txt('+', 1.2, 1, .8); break;
    case 't555':
      lead(0, 0, 0, .5, 0); lead(1, 0, 2, .5, 2); lead(2, 0, 4, .5, 4); lead(3, 2, -2, 2, -1); lead(4, 2, 6, 2, 5); lead(5, 4.4, 2, 5, 2); box(.5, -1, 3.9, 6);
      txt('DIS', 1.15, 0, .5); txt('THR', 1.15, 2, .5); txt('TRG', 1.15, 4, .5); txt('VCC', 2.1, -.6, .5); txt('GND', 2.1, 4.6, .5); txt('OUT', 3.8, 2, .5); txt('555', 2.55, 3, .9, C.acc, 700); break;
    case 'lin': lead(0, -.6, 0, 0, 0); box(-2, -.7, 1.4, 1.4, c.on ? C.acc : 0); txt(c.on ? '1' : '0', -1.3, .02, .9, c.on ? C.sur : C.ink, 700); break;
    case 'lout': { const on = c.u > 2.5; lead(0, 0, 0, .6, 0); circ(1.3, 0, .7, on ? C.spark : C.sur); txt(on ? '1' : '0', 1.3, .02, .8, on ? '#1b1b1b' : C.ink, 700); break; }
    case 'vm': case 'am': {
      two(1, 3); const val = t === 'vm' ? c.u : c.i, z = Math.abs(val) < (t === 'vm' ? 5e-5 : 2e-7) ? 0 : val; circ(2, 0, 1.05, C.sur);
      txt(t === 'vm' ? 'V' : 'A', 2 + (side ? (c.r === 1 ? -.38 : .38) : 0), side ? 0 : (c.r ? .38 : -.38), .6, t === 'vm' ? C.acc : C.hot, 700);
      txt(fmt(z, t === 'vm' ? 'V' : 'A'), 2 + (side ? (c.r === 1 ? .3 : -.3) : 0), side ? 0 : (c.r ? -.3 : .3), .43); break;
    }
    case 'txt': txt(UI.noteText(c), 0, 0, .75, C.mut, 600, 'left'); break;
    default:
      if (D.gate) {
        const n = D.pins.length - 1; if (n === 1) lead(0, 0, 0, 1, 0); else { lead(0, 0, -1, 1.1, -1); lead(1, 0, 1, 1.1, 1); }
        lead(n, t === 'not' ? 3.12 : t === 'nand' || t === 'nor' ? 3.6 : 3.2, 0, 4, 0); x.beginPath();
        if (t === 'not') { x.moveTo(1, -.9); x.lineTo(2.7, 0); x.lineTo(1, .9); }
        else if (t === 'and' || t === 'nand') { x.moveTo(.9, -1.5); x.lineTo(1.7, -1.5); x.arc(1.7, 0, 1.5, -Math.PI / 2, Math.PI / 2); x.lineTo(.9, 1.5); }
        else { x.moveTo(.8, -1.5); x.quadraticCurveTo(2.5, -1.5, 3.2, 0); x.quadraticCurveTo(2.5, 1.5, .8, 1.5); x.quadraticCurveTo(1.5, 0, .8, -1.5); }
        x.closePath(); x.fillStyle = C.sur; x.fill(); x.stroke();
        if (t === 'xor') { x.beginPath(); x.moveTo(.45, -1.5); x.quadraticCurveTo(1.15, 0, .45, 1.5); x.stroke(); }
        if (t === 'not') circ(2.92, 0, .2, C.sur); if (t === 'nand' || t === 'nor') circ(3.4, 0, .2, C.sur);
      }
  }
  x.restore();
};
})();
