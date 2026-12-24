// İlerleme kuralları. Saf fonksiyonlar: verilen durumu değiştirmez, yenisini döndürür.
// Kullanım: store.update(s => Progress.answer(s, 'ohm#0', true))
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.Progress = make();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  const pad = n => String(n).padStart(2, '0');
  const date = x => { const d = x === undefined ? new Date() : new Date(x); return isNaN(d) ? new Date() : d; };
  const day = x => { const d = date(x); return `${String(d.getFullYear()).padStart(4, '0')}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }; // yerel gün

  function seen(s, now) {
    const k = day(now), days = s.days || [];
    return days.includes(k) ? days : [...days, k].sort();
  }

  function answer(s, qid, isRight, now) {
    const old = has(s.quiz, qid) ? s.quiz[qid] : { right: 0, wrong: 0 };
    const review = (s.review || []).filter(q => q !== qid);
    if (!isRight) review.push(qid);
    return {
      ...s, review, days: seen(s, now),
      quiz: { ...s.quiz, [qid]: { right: old.right + (isRight ? 1 : 0), wrong: old.wrong + (isRight ? 0 : 1), last: date(now).toISOString() } }
    };
  }
  const mark = (s, field, id, now) => ({ ...s, days: seen(s, now), [field]: has(s[field], id) ? s[field] : { ...s[field], [id]: date(now).toISOString() } });
  const completeLesson = (s, id, now) => ({ ...mark(s, 'done', id, now), lastLesson: id });
  const completeTask = (s, id, now) => mark(s, 'tasks', id, now);
  // Proje adımları: projects[id] = [işaretli adım sıraları]
  const projectSteps = (s, id) => (has(s.projects, id) ? s.projects[id] : []);
  function setStep(s, id, step, on, now) {
    const set = new Set(projectSteps(s, id));
    if (on) set.add(step); else set.delete(step);
    const projects = { ...s.projects, [id]: [...set].sort((a, b) => a - b) };
    if (!set.size) delete projects[id];
    return { ...s, projects, days: on ? seen(s, now) : s.days || [] };
  }

  // Bugün (ya da henüz çalışılmadıysa dün) biten kesintisiz gün sayısı
  function streak(s, today) {
    const days = new Set(s.days || []), d = date(today);
    const back = n => day(new Date(d.getFullYear(), d.getMonth(), d.getDate() - n, 12));
    let i = days.has(back(0)) ? 0 : 1, n = 0;
    while (days.has(back(i))) { i++; n++; }
    return n;
  }

  function count(s, ids) {
    const total = ids.length, done = ids.filter(id => has(s.done, id)).length;
    return { done, total, pct: total ? Math.floor(done / total * 100) : 0 };
  }
  const lessonIds = c => c.units.flatMap(u => u.lessons);
  const unitProgress = (s, unit) => count(s, unit.lessons);
  const overall = (s, c) => count(s, lessonIds(c));

  // Laboratuvar taslağı hangi kayıtlı devreden sürüyor: ad kayıttan okunur, çünkü devre sonradan yeniden adlandırılmış olabilir
  function draftSource(s, d) {
    const from = (d && d.data && d.data.from) || null, c = from && (s.circuits || []).find(q => q.id === from);
    return c ? { id: c.id, name: c.name } : { id: null, name: (d && d.name) || '' };
  }

  // Son açılan derste kaldıysa o; yoksa ondan sonraki ilk bitmemiş ders; hepsi bittiyse null
  function nextLesson(s, c) {
    const ids = lessonIds(c), at = Math.max(0, ids.indexOf(s.lastLesson));
    return [...ids.slice(at), ...ids.slice(0, at)].find(id => !has(s.done, id)) || null;
  }

  function buildExam(ids, n, rng = Math.random) {
    const a = [...new Set(ids)], k = Math.max(0, Math.min(a.length, Math.floor(n) || 0));
    for (let i = 0; i < k; i++) {
      const j = i + Math.min(a.length - i - 1, Math.floor(rng() * (a.length - i)));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, k);
  }
  const addExam = (s, { scope, score, total }, now) => ({ ...s, days: seen(s, now), exams: [...(s.exams || []), { scope, score, total, at: date(now).toISOString() }] });

  return { answer, completeLesson, completeTask, projectSteps, setStep, streak, unitProgress, overall, nextLesson, draftSource, buildExam, addExam, day };
});
