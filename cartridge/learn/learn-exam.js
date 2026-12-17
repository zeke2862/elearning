(function (w) {
  'use strict';
  function makePaper(pack, chapterIds, count, random) {
    const rnd = random || Math.random, chapters = (pack.chapters || []).filter(c => chapterIds.includes(c.id));
    if (!chapters.length) return { ok: false, error: '請至少選擇一個有效章節。' };
    const questions = [], limit = Math.min(w.LEARN_CFG.exam.maxQuestions, Math.max(w.LEARN_CFG.exam.minimumQuestions, Number(count) || w.LEARN_CFG.exam.defaultQuestions));
    let guard = 0;
    while (questions.length < limit && guard++ < limit * 12) {
      const ch = chapters[Math.floor(rnd() * chapters.length)], stages = ch.stages || [];
      if (!stages.length || typeof ch.gen !== 'function') continue;
      const st = stages[Math.floor(rnd() * stages.length)];
      try {
        const q = ch.gen(st, 'battle', { types: ch.types || pack.types || ['choice'] });
        if (!q || q.ans == null || !q.q) continue;
        questions.push({ index: questions.length, chapterId: ch.id, chapterName: ch.name, stageId: st.id, type: q.type || 'unknown', question: q.q, answer: q.ans, choices: ['choice','tf'].includes(q.type) && Array.isArray(q.wrong) ? [q.ans].concat(q.wrong).sort(() => rnd() - .5) : null, explain: q.explain || '', concept: q.concept || '' });
      } catch (_) {}
    }
    if (questions.length < w.LEARN_CFG.exam.minimumQuestions) return { ok: false, error: '所選範圍目前只能產生 ' + questions.length + ' 題，尚不足以組成模擬考。請增加章節或先補足題庫。', available: questions.length };
    return { ok: true, id: 'exam_' + Date.now(), packId: pack.id, createdAt: new Date().toISOString(), questions, answers: {}, submitted: false };
  }
  function answer(paper, index, value) { if (!paper || paper.submitted) return false; paper.answers[index] = value; return true; }
  function submit(paper) {
    if (!paper || paper.submitted) return null;
    paper.submitted = true;
    const details = paper.questions.map(q => ({ index: q.index, correct: String(paper.answers[q.index] ?? '').trim() === String(q.answer).trim(), given: paper.answers[q.index] ?? null, answer: q.answer, explain: q.explain, concept: q.concept, chapterId: q.chapterId }));
    return { total: details.length, correct: details.filter(x => x.correct).length, accuracy: details.length ? details.filter(x => x.correct).length / details.length : 0, details };
  }
  w.LEARN_EXAM = Object.freeze({ makePaper, answer, submit });
})(window);
