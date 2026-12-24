// Ders dosyası ayrıştırıcısı (biçim: docs/MIMARI.md). Metni ham bırakır; kaçış ve **kalın** işini arayüz yapar.
// Bozuk satır çökertmez; sorunlar `problems` listesinde { line, code } olarak döner (testler bunu boş ister).
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.Lessons = make();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const MARK = /^\*(?!\*(?!\*))/; // doğru şık '*' ile başlar; '**kalın**' ile başlayan şık karışmaz
  const EMBED = { sim: 'sim', w: 'widget', tool: 'tool', task: 'task' };
  const TEXT = { '> ': 'lead', '## ': 'h', '~ ': 'analogy', 'x: ': 'mistake', '!: ': 'danger' };
  // '|' ayırır, '\|' düz çizgidir
  const cells = s => s.split(/(?<!\\)\|/).map(x => x.replace(/\\\|/g, '|').trim());

  function parse(source) {
    const lines = String(source).replace(/^\ufeff/, '').split(/\r\n|\n|\r/);
    const out = { title: '', minutes: 0, blocks: [], questions: [], problems: [] };
    let open = null; // ardışık satırların biriktiği blok
    const bad = (i, code) => out.problems.push({ line: i + 1, code });
    const add = b => { open = null; out.blocks.push(b); };
    const grow = (type, key, value) => {
      if (!open || open.type !== type) { open = { type, [key]: [] }; out.blocks.push(open); }
      open[key].push(value);
    };

    lines.forEach((rawLine, i) => {
      const line = rawLine.trim();
      if (!line) { open = null; return; }
      if (!out.title && line.startsWith('# ')) {
        const [title, min] = cells(line.slice(2));
        out.title = title; out.minutes = parseInt(min, 10) || 0;
        if (!title || !out.minutes) bad(i, 'title');
        return;
      }
      if (/^c:( |$)/.test(rawLine)) return grow('code', 'lines', rawLine.slice(3).trimEnd());
      const key = Object.keys(TEXT).find(k => line.startsWith(k));
      if (key) return add({ type: TEXT[key], text: line.slice(key.length).trim() });
      if (line.startsWith('- ')) return grow('ul', 'items', line.slice(2).trim());
      const ol = /^\d{1,2}[.)] +(.+)$/.exec(line);
      if (ol) return grow('ol', 'items', ol[1]);
      if (line.startsWith('t: ')) return grow('table', 'rows', cells(line.slice(3)));
      if (line.startsWith('f: ')) {
        const [formula, ...note] = cells(line.slice(3));
        if (!formula) bad(i, 'formula');
        return add({ type: 'formula', formula, note: note.join(' | ') });
      }
      if (line.startsWith('ex: ')) {
        const p = cells(line.slice(4));
        if (p.length < 2 || p.some(x => !x)) bad(i, 'example');
        // Son parça cevaptır; başındaki etiket ("Cevap:", "Answer:") atılır, onu arayüz kendi dilinde yazar
        const answer = p.length > 1 ? p.pop().replace(/^[\p{L}\p{M} ]{2,20}[:：]\s*/u, '') : '';
        return add({ type: 'example', question: p[0], steps: p.slice(1), answer });
      }
      if (line.startsWith('r: ')) return add({ type: 'remember', items: line.slice(3).split(/;\s+/).map(x => x.trim()).filter(Boolean) });
      if (line[0] === '@') {
        const m = /^@(\w+)\s+([\w-]+)$/.exec(line);
        if (!m || !Object.prototype.hasOwnProperty.call(EMBED, m[1])) { bad(i, 'embed'); return; }
        return add({ type: EMBED[m[1]], id: m[2] });
      }
      if (line.startsWith('? ')) {
        open = null;
        const [q, ...rest] = cells(line.slice(2)), options = [], marks = [], why = [];
        for (const p of rest) {
          if (why.length) why.push(p);
          else if (p[0] === ':') why.push(p.slice(1).trim());
          else { if (MARK.test(p)) marks.push(options.length); options.push(p.replace(MARK, '').trim()); }
        }
        if (!q || options.length < 2 || marks.length !== 1 || options.some(o => !o) || !why[0]) bad(i, 'question');
        if (options.length) out.questions.push({ q, options, correct: Math.max(0, marks[0] || 0), why: why.join(' | ') });
        return;
      }
      if (/^(#|[a-z!]{1,2}: ?|[>~?-]$)/.test(line)) bad(i, 'unknown');
      add({ type: 'p', text: line });
    });

    out.blocks = out.blocks.map(b => (b.type === 'code' ? { type: 'code', text: b.lines.join('\n') } : b));
    for (const b of out.blocks) if (b.type === 'table' && b.rows.some(r => r.length !== b.rows[0].length)) out.problems.push({ line: 0, code: 'table' });
    if (!out.title) bad(0, 'title');
    return out;
  }
  return { parse };
});
