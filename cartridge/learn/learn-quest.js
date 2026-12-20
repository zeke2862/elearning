(function (w) {
  'use strict';
  function today(now) { return new Date(now || Date.now()).toISOString().slice(0, 10); }
  function get(now) {
    const events = w.LEARN_STORE.get().events.filter(e => (e.at || '').slice(0, 10) === today(now));
    const due = w.LEARN_REVIEW.due(now).length, answers = events.length, correct = events.filter(e => e.correct).length, reviewsDone = events.filter(e => e.isReview).length, cfg = w.LEARN_CFG.dailyQuest;
    return [
      { id: 'answer', title: '完成今日練習', current: answers, target: cfg.targetAnswers, done: answers >= cfg.targetAnswers },
      { id: 'accuracy', title: '累積正確答題', current: correct, target: cfg.targetCorrect, done: correct >= cfg.targetCorrect },
      { id: 'review', title: '完成到期複習', current: reviewsDone, target: cfg.targetReview, due: due, done: due === 0 || reviewsDone >= cfg.targetReview }
    ];
  }
  w.LEARN_QUEST = Object.freeze({ get });
})(window);
