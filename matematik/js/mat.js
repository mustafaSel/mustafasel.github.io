/* İfade çözücü: ayrıştırma, hesaplama, sembolik türev, TeX çıktısı. eval kullanılmaz. */
(function (g) {
  const FN = {
    sin: Math.sin, cos: Math.cos, tan: x => Math.abs(Math.cos(x)) < 1e-15 ? NaN : Math.tan(x), cot: x => Math.abs(Math.sin(x)) < 1e-15 ? NaN : Math.cos(x) / Math.sin(x), sec: x => Math.abs(Math.cos(x)) < 1e-15 ? NaN : 1 / Math.cos(x), csc: x => Math.abs(Math.sin(x)) < 1e-15 ? NaN : 1 / Math.sin(x),
    asin: Math.asin, acos: Math.acos, atan: Math.atan, arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
    ln: x => x > 0 ? Math.log(x) : NaN, log: x => x > 0 ? Math.log10(x) : NaN, log2: x => x > 0 ? Math.log2(x) : NaN,
    exp: Math.exp, sqrt: Math.sqrt, karekok: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, mutlak: Math.abs,
    floor: Math.floor, ceil: Math.ceil, sign: Math.sign
  };
  const CONST = { pi: Math.PI, e: Math.E, 'π': Math.PI };
  const N = v => ({ t: 'n', v }), V = v => ({ t: 'v', v }), O = (o, a, b) => ({ t: 'o', o, a, b }), F = (f, a) => ({ t: 'f', f, a });
  const NEG = a => ({ t: 'neg', a });

  function tokenize(s) {
    s = String(s).replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/√/g, 'sqrt').replace(/(\d),(\d)/g, '$1.$2');
    const out = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) { const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)); if (!m) throw Error('Sayı okunamadı: ' + c); out.push({ k: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if (/[a-zA-Zπθ]/.test(c)) {
        const m = /^([a-zA-Z]+2?|π|θ)/.exec(s.slice(i)); let w = m[0];
        if (w !== 'log2' && /2$/.test(w)) w = w.slice(0, -1);
        if (FN[w]) { out.push({ k: 'f', v: w }); i += w.length; continue; }
        // en uzun bilinen önek
        let hit = null;
        for (let L = w.length; L > 0; L--) { const p = w.slice(0, L); if (FN[p] || CONST[p] !== undefined && p.length > 1) { hit = p; break; } }
        if (!hit) hit = w[0];
        if (FN[hit]) out.push({ k: 'f', v: hit }); else if (CONST[hit] !== undefined) out.push({ k: 'c', v: hit }); else out.push({ k: 'v', v: hit });
        i += hit.length; continue;
      }
      if ('+-*/^()!|'.includes(c)) { out.push({ k: c }); i++; continue; }
      throw Error('Bilinmeyen işaret: ' + c);
    }
    return out;
  }
  function parse(s) {
    const T = tokenize(s); let p = 0, inAbs = 0; const pk = () => T[p] ? T[p].k : null;
    if (!T.length) throw Error('Boş ifade');
    function sum() { let a = prod(); while (pk() === '+' || pk() === '-') { const o = T[p++].k; a = O(o, a, prod()); } return a; }
    function prod() {
      let a = un();
      for (;;) {
        const k = pk();
        if (k === '*' || k === '/') { p++; a = O(k, a, un()); }
        else if (k === 'n' || k === 'v' || k === 'c' || k === 'f' || k === '(' || (k === '|' && !inAbs)) a = O('*', a, pow());
        else return a;
      }
    }
    function un() { if (pk() === '-') { p++; return NEG(un()); } if (pk() === '+') { p++; return un(); } return pow(); }
    function pow() { const b = post(); if (pk() === '^') { p++; const e = pk() === '-' ? (p++, NEG(pow())) : pow(); return O('^', b, e); } return b; }
    function post() { let a = atom(); while (pk() === '!') { p++; a = F('!', a); } return a; }
    function atom() {
      const t = T[p++]; if (!t) throw Error('İfade yarım kaldı');
      if (t.k === 'n') return N(t.v);
      if (t.k === 'c') return { t: 'c', v: t.v };
      if (t.k === 'v') return V(t.v);
      if (t.k === '(') { const sv = inAbs; inAbs = 0; const a = sum(); inAbs = sv; if (pk() !== ')') throw Error('Parantez kapanmamış'); p++; return a; }
      if (t.k === '|') { inAbs++; const a = sum(); inAbs--; if (pk() !== '|') throw Error('Mutlak değer çizgisi kapanmamış'); p++; return F('abs', a); }
      if (t.k === 'f') {
        let ex = null; if (pk() === '^') { p++; ex = atom(); }
        let a; if (pk() === '(') { p++; const sv = inAbs; inAbs = 0; a = sum(); inAbs = sv; if (pk() !== ')') throw Error('Parantez kapanmamış'); p++; } else a = pow();
        const r = F(t.v, a); return ex ? O('^', r, ex) : r;
      }
      throw Error('Beklenmeyen işaret: ' + t.k);
    }
    const r = sum(); if (p < T.length) throw Error('Fazladan işaret: ' + (T[p].v || T[p].k)); return r;
  }
  function gammaFact(x) { if (x < 0 || x > 170) return NaN; if (Math.round(x) !== x) return NaN; let r = 1; for (let i = 2; i <= x; i++) r *= i; return r; }
  function rpow(b, e, en) {
    if (b < 0 && en && en.t === 'o' && en.o === '/' && en.a.t === 'n' && en.b.t === 'n' && en.b.v % 2 === 1) { const r = Math.pow(-b, e); return en.a.v % 2 ? -r : r; }
    return Math.pow(b, e);
  }
  function ev(n, s) {
    switch (n.t) {
      case 'n': return n.v; case 'c': return CONST[n.v];
      case 'v': { const v = s && s[n.v]; if (v === undefined) throw Error('Değeri bilinmeyen harf: ' + n.v); return v; }
      case 'neg': return -ev(n.a, s);
      case 'f': { const a = ev(n.a, s); return n.f === '!' ? gammaFact(a) : FN[n.f](a); }
      case 'o': { const a = ev(n.a, s), b = ev(n.b, s); switch (n.o) { case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': return a / b; case '^': return rpow(a, b, n.b); } }
    }
  }
  const cache = {};
  function fn(src) { // (kapsam) => sayı
    const t = cache[src] || (cache[src] = parse(src));
    return s => ev(t, typeof s === 'number' ? { x: s } : s);
  }
  const has = (n, v) => n.t === 'v' ? n.v === v : n.t === 'o' ? has(n.a, v) || has(n.b, v) : (n.t === 'f' || n.t === 'neg') ? has(n.a, v) : false;
  const isN = (n, v) => n.t === 'n' && (v === undefined || n.v === v);
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function S(n) { // sadeleştir
    if (n.t === 'neg') { const a = S(n.a); if (isN(a)) return N(-a.v); if (a.t === 'neg') return a.a; if (a.t === 'o' && a.o === '*' && isN(a.a)) return S(O('*', N(-a.a.v), a.b)); return NEG(a); }
    if (n.t === 'f') { const a = S(n.a); if (n.f === 'ln' && a.t === 'c' && a.v === 'e') return N(1); if (n.f === 'ln' && isN(a, 1)) return N(0); return F(n.f, a); }
    if (n.t !== 'o') return n;
    const a = S(n.a), b = S(n.b);
    if (isN(a) && isN(b)) {
      if (n.o === '+') return N(a.v + b.v); if (n.o === '-') return N(a.v - b.v); if (n.o === '*') return N(a.v * b.v);
      if (n.o === '/' && b.v && Number.isInteger(a.v / b.v)) return N(a.v / b.v);
      if (n.o === '/' && Number.isInteger(a.v) && Number.isInteger(b.v) && b.v) { let x = Math.abs(a.v), y = Math.abs(b.v); while (y) [x, y] = [y, x % y]; const sg = b.v < 0 ? -1 : 1; return O('/', N(sg * a.v / x), N(sg * b.v / x)); }
      if (n.o === '^' && Number.isInteger(b.v) && b.v >= 0 && Math.abs(Math.pow(a.v, b.v)) < 1e9) return N(Math.pow(a.v, b.v));
    }
    switch (n.o) {
      case '+': if (isN(a, 0)) return b; if (isN(b, 0)) return a; if (b.t === 'neg') return S(O('-', a, b.a)); if (isN(b) && b.v < 0) return O('-', a, N(-b.v)); if (b.t === 'o' && b.o === '*' && isN(b.a) && b.a.v < 0) return S(O('-', a, O('*', N(-b.a.v), b.b))); if (eq(a, b)) return S(O('*', N(2), a)); break;
      case '-': if (isN(b, 0)) return a; if (isN(a, 0)) return S(NEG(b)); if (eq(a, b)) return N(0); if (b.t === 'neg') return S(O('+', a, b.a)); if (isN(b) && b.v < 0) return O('+', a, N(-b.v)); if (b.t === 'o' && b.o === '*' && isN(b.a) && b.a.v < 0) return S(O('+', a, O('*', N(-b.a.v), b.b))); break;
      case '*':
        if (isN(a, 0) || isN(b, 0)) return N(0); if (isN(a, 1)) return b; if (isN(b, 1)) return a;
        if (a.t === 'neg') return S(NEG(O('*', a.a, b))); if (b.t === 'neg') return S(NEG(O('*', a, b.a)));
        if (isN(b)) return S(O('*', b, a));
        if (b.t === 'o' && b.o === '*' && isN(b.a)) return S(O('*', isN(a) ? N(a.v * b.a.v) : O('*', b.a, a), b.b));
        if (a.t === 'o' && a.o === '*' && isN(a.a) && !isN(b)) { const r = S(O('*', a.b, b)); return isN(r) || (r.t === 'o' && r.o === '*' && isN(r.a)) ? S(O('*', a.a, r)) : O('*', a.a, r); }
        if (b.t === 'o' && b.o === '/' && isN(b.a, 1)) return S(O('/', a, b.b));
        if (a.t === 'o' && a.o === '/' ) return S(O('/', O('*', a.a, b), a.b));
        if (b.t === 'o' && b.o === '/' && !isN(a)) return S(O('/', O('*', a, b.a), b.b));
        if (eq(a, b)) return S(O('^', a, N(2)));
        { const A = a.t === 'o' && a.o === '^' ? a : O('^', a, N(1)), B = b.t === 'o' && b.o === '^' ? b : O('^', b, N(1)); if (eq(A.a, B.a) && !isN(A.a)) return S(O('^', A.a, O('+', A.b, B.b))); }
        break;
      case '/': if (isN(a, 0)) return N(0); if (isN(b, 1)) return a; if (a.t === 'neg') return S(NEG(O('/', a.a, b))); if (eq(a, b)) return N(1);
        if (a.t === 'o' && a.o === '*' && isN(a.a) && isN(b)) { const q = S(O('/', a.a, b)); if (isN(q)) return S(O('*', q, a.b)); }
        if (isN(a) && a.v < 0) return S(NEG(O('/', N(-a.v), b)));
        break;
      case '^': if (isN(b, 0)) return N(1); if (isN(b, 1)) return a; if (isN(a, 1)) return N(1); if (a.t === 'o' && a.o === '^' && isN(b) && isN(a.b)) return S(O('^', a.a, N(a.b.v * b.v))); break;
    }
    return O(n.o, a, b);
  }
  function D(n, v) {
    if (!has(n, v)) return N(0);
    if (n.t === 'v') return N(1);
    if (n.t === 'neg') return NEG(D(n.a, v));
    if (n.t === 'o') {
      const { a, b } = n, da = D(a, v), db = D(b, v);
      switch (n.o) {
        case '+': case '-': return O(n.o, da, db);
        case '*': return O('+', O('*', da, b), O('*', a, db));
        case '/': return has(b, v) ? O('/', O('-', O('*', da, b), O('*', a, db)), O('^', b, N(2))) : O('/', da, b);
        case '^':
          if (!has(b, v)) return O('*', O('*', b, O('^', a, S(O('-', b, N(1))))), da);
          if (!has(a, v)) return O('*', O('*', n, F('ln', a)), db);
          return O('*', n, O('+', O('*', db, F('ln', a)), O('/', O('*', b, da), a)));
      }
    }
    const u = n.a, du = D(u, v); let d;
    switch (n.f) {
      case 'sin': d = F('cos', u); break; case 'cos': d = NEG(F('sin', u)); break;
      case 'tan': d = O('/', N(1), O('^', F('cos', u), N(2))); break; case 'cot': d = NEG(O('/', N(1), O('^', F('sin', u), N(2)))); break;
      case 'sec': d = O('*', F('sec', u), F('tan', u)); break; case 'csc': d = NEG(O('*', F('csc', u), F('cot', u))); break;
      case 'asin': case 'arcsin': d = O('/', N(1), F('sqrt', O('-', N(1), O('^', u, N(2))))); break;
      case 'acos': case 'arccos': d = NEG(O('/', N(1), F('sqrt', O('-', N(1), O('^', u, N(2)))))); break;
      case 'atan': case 'arctan': d = O('/', N(1), O('+', N(1), O('^', u, N(2)))); break;
      case 'sinh': d = F('cosh', u); break; case 'cosh': d = F('sinh', u); break; case 'tanh': d = O('/', N(1), O('^', F('cosh', u), N(2))); break;
      case 'ln': d = O('/', N(1), u); break; case 'log': d = O('/', N(1), O('*', u, F('ln', N(10)))); break; case 'log2': d = O('/', N(1), O('*', u, F('ln', N(2)))); break;
      case 'exp': d = n; break; case 'sqrt': case 'karekok': d = O('/', N(1), O('*', N(2), F('sqrt', u))); break;
      case 'cbrt': d = O('/', N(1), O('*', N(3), O('^', F('cbrt', u), N(2)))); break;
      case 'abs': case 'mutlak': d = O('/', u, F('abs', u)); break;
      default: throw Error('Bu fonksiyonun türevi alınamıyor: ' + n.f);
    }
    return O('*', d, du);
  }
  const num = v => { if (!isFinite(v)) return '\\text{tanımsız}'; let s = String(Math.round(v * 1e10) / 1e10); if (s.includes('e')) { const [m, x] = s.split('e'); return m.replace('.', '{,}') + '\\cdot 10^{' + (+x) + '}'; } return s.replace('.', '{,}'); };
  const prec = n => n.t === 'o' ? { '+': 1, '-': 1, '*': 2, '/': 5, '^': 4 }[n.o] : n.t === 'neg' || (n.t === 'n' && n.v < 0) ? 1.5 : 6;
  function tex(n) {
    const w = (m, p) => prec(m) < p ? '\\left(' + tex(m) + '\\right)' : tex(m);
    switch (n.t) {
      case 'n': return num(n.v); case 'c': return n.v === 'e' ? 'e' : '\\pi'; case 'v': return n.v === 'θ' ? '\\theta' : n.v;
      case 'neg': return '-' + w(n.a, 2);
      case 'f': {
        if (n.f === 'sqrt' || n.f === 'karekok') return '\\sqrt{' + tex(n.a) + '}'; if (n.f === 'cbrt') return '\\sqrt[3]{' + tex(n.a) + '}';
        if (n.f === 'abs' || n.f === 'mutlak') return '\\left|' + tex(n.a) + '\\right|'; if (n.f === '!') return w(n.a, 6) + '!';
        if (n.f === 'exp') return 'e^{' + tex(n.a) + '}'; if (n.f === 'log2') return '\\log_2\\left(' + tex(n.a) + '\\right)';
        const nm = { asin: 'arcsin', acos: 'arccos', atan: 'arctan' }[n.f] || n.f; return '\\' + (['floor', 'ceil', 'sign'].includes(nm) ? 'operatorname{' + nm + '}' : nm) + '\\left(' + tex(n.a) + '\\right)';
      }
      case 'o': switch (n.o) {
        case '+': return tex(n.a) + '+' + w(n.b, 1.6); case '-': return tex(n.a) + '-' + w(n.b, 1.6);
        case '*': { const R = w(n.b, 2), dot = /^[\d-]/.test(R) || (isN(n.a) && isN(n.b)) || (n.b.t === 'o' && n.b.o === '^' && isN(n.b.a)); return w(n.a, 2) + (dot ? '\\cdot ' : '\\,') + R; }
        case '/': return '\\frac{' + tex(n.a) + '}{' + tex(n.b) + '}'; case '^': return (n.a.t === 'f' && /^(sin|cos|tan|cot|sec|csc|ln)$/.test(n.a.f) ? '\\' + n.a.f + '^{' + tex(n.b) + '}\\left(' + tex(n.a.a) + '\\right)' : w(n.a, 5.5) + '^{' + tex(n.b) + '}');
      }
    }
  }
  const M = {
    parse, ev, fn, tex: s => tex(typeof s === 'string' ? parse(s) : s), simplify: S,
    diff: (s, v = 'x') => { let r = S(D(typeof s === 'string' ? parse(s) : s, v)); for (let i = 0; i < 4; i++) r = S(r); return r; },
    hesap: (s, k = {}) => ev(parse(s), k),
    hesapDerece: s => { const w = n => n.t === 'o' ? O(n.o, w(n.a), w(n.b)) : n.t === 'neg' ? NEG(w(n.a)) : n.t !== 'f' ? n : /^(sin|cos|tan|cot|sec|csc)$/.test(n.f) ? F(n.f, O('/', O('*', w(n.a), { t: 'c', v: 'pi' }), N(180))) : /^(a|arc)(sin|cos|tan)$/.test(n.f) ? O('/', O('*', N(180), F(n.f, w(n.a))), { t: 'c', v: 'pi' }) : F(n.f, w(n.a)); return ev(w(parse(s)), {}); },
    numDiff: (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h),
    integral(f, a, b, n = 2000) { if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; },
    gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; },
    lcm: (a, b) => a && b ? Math.abs(a * b) / M.gcd(a, b) : 0,
    fact: gammaFact,
    C(n, k) { if (k < 0 || k > n) return 0; k = Math.min(k, n - k); let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); },
    P(n, k) { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; },
    mod: (a, n) => ((a % n) + n) % n,
    powmod(b, e, n) { let r = 1n, B = BigInt(M.mod(b, n)), E = BigInt(e), Q = BigInt(n); while (E > 0n) { if (E & 1n) r = r * B % Q; B = B * B % Q; E >>= 1n; } return Number(r % Q); },
    egcd(a, b) { let [r0, r1, s0, s1, t0, t1] = [a, b, 1, 0, 0, 1]; const st = []; while (r1) { const q = Math.floor(r0 / r1); st.push([r0, r1, q, r0 - q * r1]);[r0, r1] = [r1, r0 - q * r1];[s0, s1] = [s1, s0 - q * s1];[t0, t1] = [t1, t0 - q * t1]; } return { g: r0, s: s0, t: t0, st }; },
    inv(a, n) { const r = M.egcd(M.mod(a, n), n); return r.g === 1 ? M.mod(r.s, n) : null; },
    isPrime(n) { if (n < 2 || n % 1) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; },
    factor(n) { const r = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { r.push(p); n /= p; } if (n > 1) r.push(n); return r; },
    phi(n) { let r = n; for (const p of new Set(M.factor(n))) r = r / p * (p - 1); return r; },
    normCdf(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); const p = 1 - d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? p : 1 - p; },
    det(m) { m = m.map(r => r.slice()); let d = 1, n = m.length; for (let i = 0; i < n; i++) { let p = i; for (let j = i; j < n; j++) if (Math.abs(m[j][i]) > Math.abs(m[p][i])) p = j; if (Math.abs(m[p][i]) < 1e-12) return 0; if (p !== i) { [m[p], m[i]] = [m[i], m[p]]; d = -d; } d *= m[i][i]; for (let j = i + 1; j < n; j++) { const f = m[j][i] / m[i][i]; for (let k = i; k < n; k++) m[j][k] -= f * m[i][k]; } } return Math.round(d * 1e10) / 1e10; },
    mul: (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0))),
    // Kesir: [pay, payda]
    fr(a, b = 1) { const g = M.gcd(a, b) || 1; if (b < 0) { a = -a; b = -b; } return [a / g + 0, b / g]; },
    frs: ([a, b]) => b === 1 ? String(a) : a + '/' + b,
    frt: ([a, b]) => b === 1 ? String(a) : (a < 0 ? '-' : '') + '\\frac{' + Math.abs(a) + '}{' + b + '}',
    toFr(x, max = 10000) { if (!isFinite(x)) return null; for (let q = 1; q <= max; q++) { const p = Math.round(x * q); if (Math.abs(x - p / q) < 1e-9) return [p, q]; } return null; },
    fmt(v, d = 4) { if (v === null || v === undefined || Number.isNaN(v)) return 'tanımsız'; if (!isFinite(v)) return v > 0 ? '∞' : '−∞'; if (Math.abs(v) < 1e-12) v = 0; const r = Math.round(v * 10 ** d) / 10 ** d; if (r === 0 && v !== 0 && Math.abs(v) < 10 ** -d || Math.abs(v) >= 1e15) { const [m, e] = v.toExponential(3).split('e'); return m.replace('.', ',') + '·10^' + (+e); } return String(r + 0).replace('.', ',').replace('-', '−'); },
    // Kullanıcının yazdığı cevap -> olası sayısal değerler
    read(s) {
      s = String(s).trim().toLowerCase().replace(/[−–]/g, '-').replace(/½/g, ' 1/2').replace(/¼/g, ' 1/4').replace(/¾/g, ' 3/4').trim().replace(/^\((-?[\d.,/]+)\)$/, '$1');
      const tk = /^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(s); if (tk) return +tk[4] ? [(tk[1] ? -1 : 1) * (+tk[2] + tk[3] / tk[4])] : []; // 3 1/2
      if (/\d\s+\d/.test(s) && !/^-?\d{1,3}(\s\d{3})+(,\d+)?$/.test(s)) return [];
      s = s.replace(/\s+/g, '').replace(/^[a-zçğıöşü]{1,2}=/, '').replace(/^=/, '').replace(/(tl|lira|derece|dakika|saat|gün|cm²|cm³|m²|m³|cm|km|mm|kg|gr|dk|°|%|m|g|l)$/g, '').replace(/^%/, '');
      if (!s) return []; const out = [];
      if (/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s)) out.push(parseFloat(s.replace(/\./g, '').replace(',', '.')));
      if (/^-?\d*[.,]?\d+$/.test(s) || /^-?\d+[.,]?$/.test(s)) out.push(parseFloat(s.replace(',', '.')));
      else if (!out.length) { try { const v = M.hesap(s); if (isFinite(v)) out.push(v); } catch (e) { } }
      return out;
    }
  };
  g.M = M; if (typeof module !== 'undefined') module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
