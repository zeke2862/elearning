(function (w) {
  'use strict';
  w.LEARN_CFG = Object.freeze({
    schema: 1, storageKey: 'learn_v1', maxEvents: 5000,
    mastery: { minimumAttempts: 10, minimumNoHintAccuracy: 0.90, minimumQuestionTypes: 2, minimumStudyDays: 2, requireTransferQuestion: true },
    reviewIntervals: [1, 3, 7, 14, 30],
    dailyQuest: { targetAnswers: 10, targetCorrect: 8, targetReview: 3 },
    exam: { defaultQuestions: 20, minimumQuestions: 10, maxQuestions: 60 }
  });
})(window);
