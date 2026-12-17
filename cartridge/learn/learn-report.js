(function (w) {
  'use strict';
  function summary() {
    const events = w.LEARN_STORE.get().events, mastery = w.LEARN_MASTERY.all(events), due = w.LEARN_REVIEW.due(), correct = events.filter(e => e.correct).length, byPack = {};
    events.forEach(e => { const k = e.packId || 'unknown'; (byPack[k] ||= { attempts: 0, correct: 0 }); byPack[k].attempts++; if (e.correct) byPack[k].correct++; });
    return { attempts: events.length, correct, accuracy: events.length ? correct / events.length : 0, mastered: mastery.filter(x => x.status === '已掌握').length, strengthening: mastery.filter(x => x.status === '需要補強').length, dueReviews: due.length, concepts: mastery, byPack };
  }
  w.LEARN_REPORT = Object.freeze({ summary });
})(window);
