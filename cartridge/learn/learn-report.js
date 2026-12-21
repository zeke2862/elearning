(function (w) {
  'use strict';
  const DAY = 86400000;
  function summary(now) {
    const current = new Date(now == null ? Date.now() : now);
    const today = new Date(current.getFullYear(), current.getMonth(), current.getDate()).getTime();
    const events = w.LEARN_STORE.get().events || [];
    const independent = events.filter(e => !e.assisted);
    const correct = events.filter(e => e.correct).length;
    const independentCorrect = independent.filter(e => e.correct).length;
    const mastery = w.LEARN_MASTERY.all(events);
    const due = w.LEARN_REVIEW.due(current.getTime());
    const byPack = {};
    events.forEach(e => {
      const k = e.packId || 'unknown';
      (byPack[k] ||= { attempts: 0, correct: 0, independentAttempts: 0, independentCorrect: 0 });
      byPack[k].attempts++;
      if (e.correct) byPack[k].correct++;
      if (!e.assisted) {
        byPack[k].independentAttempts++;
        if (e.correct) byPack[k].independentCorrect++;
      }
    });
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const start = today - (6 - i) * DAY, end = start + DAY;
      const rows = events.filter(e => {
        const t = new Date(e.at).getTime();
        return Number.isFinite(t) && t >= start && t < end;
      });
      return {
        date: new Date(start).toISOString().slice(0, 10),
        attempts: rows.length,
        correct: rows.filter(e => e.correct).length,
        reviews: rows.filter(e => e.isReview).length
      };
    });
    const weakConcepts = mastery
      .filter(x => x.status === '需要補強' || x.status === '接近掌握')
      .sort((a, b) => {
        const aRate = a.evidence.noHintAttempts ? a.evidence.noHintAccuracy : 1;
        const bRate = b.evidence.noHintAttempts ? b.evidence.noHintAccuracy : 1;
        return aRate - bRate || (b.evidence.attempts || 0) - (a.evidence.attempts || 0);
      });
    const mastered = mastery.filter(x => x.status === '已掌握');
    const reviewEvents = events.filter(e => e.isReview);
    const recentEvents = events.filter(e => {
      const t = new Date(e.at).getTime();
      return Number.isFinite(t) && t >= today - 6 * DAY && t < today + DAY;
    });
    return {
      attempts: events.length,
      correct,
      accuracy: events.length ? correct / events.length : 0,
      independentAttempts: independent.length,
      independentCorrect,
      independentAccuracy: independent.length ? independentCorrect / independent.length : 0,
      assistedAttempts: events.length - independent.length,
      mastered: mastered.length,
      strengthening: weakConcepts.length,
      dueReviews: due.length,
      reviewAttempts: reviewEvents.length,
      recentAttempts: recentEvents.length,
      recentCorrect: recentEvents.filter(e => e.correct).length,
      recentReviews: recentEvents.filter(e => e.isReview).length,
      concepts: mastery,
      weakConcepts: weakConcepts.slice(0, 8),
      byPack,
      last7Days
    };
  }
  w.LEARN_REPORT = Object.freeze({ summary });
})(window);
