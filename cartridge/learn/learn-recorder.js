(function (w) {
  'use strict';
  const hash = value => { let h = 2166136261; for (let i = 0; i < value.length; i++) { h ^= value.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
  const clean = value => value == null ? '' : String(value).slice(0, 500);
  function record(session, q, correct, given, seconds) {
    if (!session || !q || !w.LEARN_STORE) return { ok: false, skipped: true };
    const concept = clean(q.concept || '未標記知識點');
    const chapterId = clean(q._ch || (session.ch && session.ch.id)), stageId = clean(q._st || (session.st && session.st.id));
    const packId = clean(session.pack && session.pack.id), questionText = clean(q.q);
    const conceptId = [packId, chapterId, stageId, concept].join('|');
    const priorReview = w.LEARN_STORE.get().reviews[conceptId];
    const event = {
      isReview: !!(priorReview && new Date(priorReview.dueAt).getTime() <= Date.now()),
      id: 'a_' + hash([session.sid, questionText, Date.now(), Math.random()].join('|')),
      at: new Date().toISOString(), profileId: w.LEARN_STORE.get().profileId || 'local-default',
      sessionId: String(session.sid || ''), packId, chapterId, stageId,
      moduleId: clean(session.mod && session.mod.id), mode: clean(session.mode || 'unknown'),
      questionId: 'q_' + hash([packId, chapterId, stageId, concept, questionText].join('|')),
      conceptId, concept, questionType: clean(q.type || 'unknown'), form: clean(q._form || ''),
      difficulty: Number.isFinite(Number(q.difficulty)) ? Number(q.difficulty) : null,
      correct: !!correct, assisted: !!(session.mode === 'teach'),
      hintAvailable: !!(session.m && session.m.hint && q.hint),
      seconds: Math.max(0, Number(seconds) || 0), given: clean(given), answer: clean(q.ans),
      hasExplanation: !!q.explain,
      misconceptionTags: Array.isArray(q.misconceptionTags) ? q.misconceptionTags.map(clean) : []
    };
    const result = w.LEARN_STORE.appendEvent(event);
    if (result.ok && w.LEARN_REVIEW) w.LEARN_REVIEW.onAnswer(event);
    if (!result.ok && w.CART_STATUS) w.CART_STATUS.notify(result.error, 'error');
    return result;
  }
  w.LEARN_RECORDER = Object.freeze({ record, hash });
})(window);
