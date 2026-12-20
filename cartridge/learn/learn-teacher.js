(function (w) {
  'use strict';
  function aggregate(datasets) {
    const rows = [];
    (datasets || []).forEach(data => (data && Array.isArray(data.events) ? data.events : []).forEach(e => rows.push(e)));
    const concepts = w.LEARN_MASTERY.all(rows), byStudent = {};
    rows.forEach(e => {
      const id = e.profileId || '未標示學生', s = byStudent[id] ||= { profileId: id, attempts: 0, correct: 0, concepts: new Set() };
      s.attempts++; if (e.correct) s.correct++; if (e.conceptId) s.concepts.add(e.conceptId);
    });
    return { students: Object.values(byStudent).map(s => ({ profileId: s.profileId, attempts: s.attempts, accuracy: s.attempts ? s.correct / s.attempts : 0, conceptCount: s.concepts.size })), concepts };
  }
  w.LEARN_TEACHER = Object.freeze({ aggregate });
})(window);
