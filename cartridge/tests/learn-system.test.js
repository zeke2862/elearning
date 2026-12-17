const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const storage = new Map();
const context = {
  window: {},
  localStorage: {
    getItem: key => storage.has(key) ? storage.get(key) : null,
    setItem: (key, value) => storage.set(key, String(value)),
    removeItem: key => storage.delete(key)
  },
  console, Date, Math, Object, Array, String, Number, Set, JSON
};
context.window.window = context.window;
vm.createContext(context);
const load = name => vm.runInContext(fs.readFileSync(path.join(root, 'learn', name), 'utf8'), context, { filename: name });

load('learn-config.js');
load('learn-store.js');
load('learn-mastery.js');
load('learn-review.js');
load('learn-recorder.js');
load('learn-quest.js');
load('learn-exam.js');
load('learn-report.js');
load('learn-cloud.js');
load('learn-teacher.js');

const mastery = context.window.LEARN_MASTERY;
assert.equal(mastery.assess([]).status, '未接觸');
assert.equal(mastery.assess([{ correct: true, assisted: true, at: '2026-01-01', questionType: 'choice' }]).status, '初步接觸');

const events = [];
for (let i = 0; i < 10; i++) events.push({
  correct: true, assisted: false, at: i < 5 ? '2026-01-01T00:00:00Z' : '2026-01-03T00:00:00Z',
  questionType: i % 2 ? 'number' : 'choice', form: i === 9 ? 'transfer' : ''
});
assert.equal(mastery.assess(events).status, '已掌握');
assert.equal(mastery.assess(events.slice(0, 5)).status, '接近掌握');

const store = context.window.LEARN_STORE;
const initial = store.get();
assert.equal(initial.schema, 1);
assert.equal(store.appendEvent({ id: 'test-1', at: '2026-01-01T00:00:00Z', correct: true, conceptId: 'p|c|s|x', concept: '測試', questionType: 'choice', assisted: false }).ok, true);
assert.equal(store.get().events.length, 1);

const review = context.window.LEARN_REVIEW;
review.onAnswer({ conceptId: 'p|c|s|x', at: '2026-01-01T00:00:00Z', correct: false, concept: '測試' });
assert.equal(review.due('2026-01-01T12:00:00Z').length, 0);
assert.equal(review.due('2026-01-02T00:00:00Z').length, 1);
review.onAnswer({ conceptId: 'p|c|s|x', at: '2026-01-02T00:00:00Z', correct: true, concept: '測試' });
assert.equal(review.due('2026-01-02T00:00:00Z').length, 0);

const paper = context.window.LEARN_EXAM.makePaper({
  id: 'pack-test',
  chapters: [{ id: 'c1', name: '測試章', types: ['choice'], stages: [{ id: 's1' }], gen: () => ({ q: '1+1=?', ans: '2', wrong: ['1','3','4'], type: 'choice', explain: '加法' }) }]
}, ['c1'], 10, () => 0.2);
assert.equal(paper.ok, true);
assert.equal(paper.questions.length, 10);
context.window.LEARN_EXAM.answer(paper, 0, '2');
const result = context.window.LEARN_EXAM.submit(paper);
assert.equal(result.correct, 1);
assert.equal(context.window.LEARN_EXAM.submit(paper), null);

const cloud = context.window.LEARN_CLOUD;
assert.equal(cloud.status().mode, 'local-only');
assert.equal(cloud.sync() instanceof Promise, true);

const report = context.window.LEARN_REPORT.summary();
assert.equal(report.attempts, 1);
console.log('PASS: learning store, mastery, spaced review, exam core, report, cloud boundary');
