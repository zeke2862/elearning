(function (w) {
  'use strict';
  const intervals = w.LEARN_CFG.reviewIntervals, store = w.LEARN_STORE;
  const addDays = (date, days) => new Date(new Date(date).getTime() + days * 86400000).toISOString();
  function onAnswer(event) {
    const current = store.get().reviews[event.conceptId] || { conceptId: event.conceptId, streak: 0, interval: 0, dueAt: new Date().toISOString(), lapses: 0 };
    const next = Object.assign({}, current);
    if (!event.correct) { next.streak = 0; next.interval = 0; next.lapses = (next.lapses || 0) + 1; next.dueAt = addDays(event.at, 1); }
    else {
      next.streak = (next.streak || 0) + 1;
      next.interval = Math.min(intervals.length - 1, next.interval || 0);
      if (next.streak > 1) next.interval = Math.min(intervals.length - 1, next.interval + 1);
      next.dueAt = addDays(event.at, intervals[next.interval]);
    }
    next.lastAt = event.at; next.lastCorrect = !!event.correct; next.concept = event.concept;
    const result = store.setReview(event.conceptId, next);
    if (!result.ok && w.CART_STATUS) w.CART_STATUS.notify(result.error, 'error');
  }
  function due(now) { const time = new Date(now || Date.now()).getTime(); return Object.values(store.get().reviews).filter(x => new Date(x.dueAt).getTime() <= time).sort((a,b) => new Date(a.dueAt)-new Date(b.dueAt)); }
  w.LEARN_REVIEW = Object.freeze({ onAnswer, due, intervals: intervals.slice() });
})(window);
