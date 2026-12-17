(function (w) {
  'use strict';
  const C = w.LEARN_CFG.mastery;
  function assess(events) {
    const rows = Array.isArray(events) ? events : [];
    if (!rows.length) return { status: '未接觸', score: 0, evidence: {} };
    const independent = rows.filter(e => !e.assisted), correct = independent.filter(e => e.correct);
    const accuracy = independent.length ? correct.length / independent.length : 0;
    const types = new Set(rows.map(e => e.questionType).filter(Boolean));
    const days = new Set(correct.map(e => (e.at || '').slice(0, 10)));
    const transfer = rows.some(e => /application|transfer|word|two|reverse|cmp/i.test(e.form || '') || e.isTransfer === true);
    const evidence = { attempts: rows.length, noHintAttempts: independent.length, noHintAccuracy: accuracy, questionTypes: types.size, studyDays: days.size, transferQuestion: transfer };
    if (independent.length >= C.minimumAttempts && accuracy >= C.minimumNoHintAccuracy && types.size >= C.minimumQuestionTypes && days.size >= C.minimumStudyDays && (!C.requireTransferQuestion || transfer)) return { status: '已掌握', score: Math.round(accuracy * 100), evidence };
    if (independent.length >= 5 && accuracy >= .75) return { status: '接近掌握', score: Math.round(accuracy * 100), evidence };
    if (rows.some(e => !e.correct)) return { status: '需要補強', score: Math.round(accuracy * 100), evidence };
    if (rows.length < 3) return { status: '初步接觸', score: Math.round(accuracy * 100), evidence };
    return { status: '練習中', score: Math.round(accuracy * 100), evidence };
  }
  function all(events) {
    const groups = {};
    (events || []).forEach(e => { const id = e.conceptId || 'unknown'; (groups[id] ||= []).push(e); });
    return Object.keys(groups).map(id => ({ conceptId: id, concept: groups[id][groups[id].length - 1].concept || id, ...assess(groups[id]) }));
  }
  w.LEARN_MASTERY = Object.freeze({ assess, all });
})(window);
