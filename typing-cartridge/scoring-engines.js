// =============================================================
// 看打計分引擎（原封不動從學校的看打網頁抄過來，規則一致）
//   英文：look-type.html 的 SCORING-ENGINE（TQC 規則、WPM）
//   中文：chinese-look-type.html 的 diffLine / scoreArticle（中文輸入技能認證規則、每分鐘字數）
// =============================================================
window.LOOKTYPE_EN = (function () {
const LOOKTYPE_RULES = {
  STROKES_PER_WORD: 5,        // 得分 = 總打擊數 ÷ 5（打字界慣例：5 擊 = 1 字）
  PENALTY_PER_ERROR: 10,      // 每個錯誤單字扣 10 分（由 123.txt：2 錯 → 扣 20 反推）
  TAB_STROKES: 5,             // Tab 鍵算 5 擊（段落縮排 5 格）
  DISQUALIFY_ERROR_RATE: 10   // 錯誤率達 10% 以上，這次成績不合格、不予計算
};

function parseArticleLines(rawText) {
  const rawLines = rawText.replace(/\r\n/g, '\n').split('\n');
  const lines = [];
  let isNewParagraph = true;
  for (let i = 0; i < rawLines.length; i++) {
    let content = rawLines[i];
    if (content.trim() === '') { isNewParagraph = true; continue; }
    const isParagraphStart = isNewParagraph;
    isNewParagraph = false;
    // 💡 每段開頭要縮排。原文如果本來就沒有前導空白，補上一個 Tab，
    // 讓畫面上顯示的原文列跟學生照著打的內容是同一份。
    if (isParagraphStart && !/^[\t ]/.test(content)) {
      content = '\t' + content;
    }
    lines.push({ index: lines.length, rawContent: content, isParagraphStart, isParagraphEnd: false });
  }
  for (let i = 0; i < lines.length; i++) {
    const next = lines[i + 1];
    lines[i].isParagraphEnd = !next || next.isParagraphStart;
  }
  return lines;
}

function splitWords(line) { return line.trim().split(/\s+/).filter(w => w.length > 0); }

// 一行字的「打擊數」：每個字元 1 擊，Tab 算 5 擊，換行不算（實際軟體的做法）
function lineStrokes(text) {
  let n = 0;
  const s = text || '';
  for (let i = 0; i < s.length; i++) n += (s[i] === '\t' ? LOOKTYPE_RULES.TAB_STROKES : 1);
  return n;
}

// 逐字比對（單字為單位）。連續兩個單字前後對調（原文 A B、打成 B A）合計只算 1 錯。
// 回傳：errors = 錯誤數；wrong = 被標成錯的單字位置（對調那一對兩個位置都標，但只算 1 錯）
function diffWordErrors(typedWords, originalWords, wordsToScore) {
  const wrong = [];
  let errors = 0;
  let w = 0;
  while (w < wordsToScore) {
    const tw = typedWords[w];
    const ow = originalWords[w];
    if (tw === ow) { w += 1; continue; }
    if (
      w + 1 < wordsToScore &&
      tw !== undefined && typedWords[w + 1] !== undefined &&
      tw === originalWords[w + 1] && typedWords[w + 1] === ow
    ) {
      errors += 1; wrong.push(w, w + 1); w += 2; continue;
    }
    errors += 1; wrong.push(w); w += 1;
  }
  return { errors, wrong };
}

/**
 * 計分主函式。
 *  - originalLines：parseArticleLines() 的結果
 *  - typedLines：學生每一行打的內容（沒打到的行是 undefined）
 *  - isIncomplete：true＝時間到／按「結束測驗」；false＝打完最後一行按 Enter 交卷
 *  - activeLine：結束當下游標在第幾行
 *
 * 「打到哪一行」(stopLine) = 游標所在行 與 最後一個有打字的行 取較後面的那個。
 * （舊版只看游標，學生用滑鼠點回去改字之後，後面打過的行就被整個漏算，這是誤差來源之一）
 *
 * 規則：
 *  - 停止那一行：已經用空白隔開的單字逐一比對；最後一個還沒打完的單字，
 *    只要已打出來的字母跟原文開頭吻合就不算錯，打歪了才算 1 錯。
 *    （如果那行最後一個字元是空白，代表最後一個字已經打完，要完整比對）
 *  - 停止行之前的每一行：整行完整比對，少打、多打都算錯；整行沒打 = 該行每個單字各 1 錯。
 *  - 停止行之後：沒打到，不算對也不算錯。
 */
function scoreLookTypeArticle(originalLines, typedLines, isIncomplete, activeLine) {
  const lastIdxAll = originalLines.length - 1;
  let lastTyped = -1;
  let totalStrokes = 0;
  for (let i = 0; i <= lastIdxAll; i++) {
    const t = typedLines[i];
    if (t === undefined) continue;
    totalStrokes += lineStrokes(t);
    if (t.length > 0) lastTyped = i;
  }
  const stopLine = isIncomplete
    ? Math.max(Math.min(typeof activeLine === 'number' ? activeLine : -1, lastIdxAll), lastTyped)
    : lastIdxAll;

  let errorWords = 0;
  const lineReports = [];
  for (let i = 0; i <= stopLine; i++) {
    const originalWords = splitWords(originalLines[i].rawContent);
    const typedLine = typedLines[i] !== undefined ? typedLines[i] : '';
    const typedWords = splitWords(typedLine);
    const isStop = isIncomplete && i === stopLine;
    const report = { line: i, errors: 0, wrong: [], kind: 'normal', partialIdx: -1 };

    if (isStop) {
      report.kind = 'stop';
      const endsWithSpace = /\s$/.test(typedLine);
      const completeCount = endsWithSpace ? typedWords.length : Math.max(0, typedWords.length - 1);
      const d = diffWordErrors(typedWords, originalWords, completeCount);
      report.errors = d.errors;
      report.wrong = d.wrong;
      if (!endsWithSpace && typedWords.length > 0) {
        const idx = typedWords.length - 1;
        const ow = originalWords[idx];
        report.partialIdx = idx;
        if (ow === undefined || !ow.startsWith(typedWords[idx])) {
          report.errors += 1;
          report.wrong.push(idx);
        }
      }
    } else if (typedWords.length === 0 && originalWords.length > 0) {
      report.kind = 'missing-line';
      report.errors = originalWords.length;
      report.wrong = originalWords.map((_, k) => k);
    } else {
      const d = diffWordErrors(typedWords, originalWords, Math.max(typedWords.length, originalWords.length));
      report.errors = d.errors;
      report.wrong = d.wrong;
    }
    errorWords += report.errors;
    lineReports.push(report);
  }
  return { totalStrokes, errorWords, stopLine, lineReports };
}

function round2(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }

function computeTQCLevel(wpm, disqualified) {
  if (disqualified) return '不合格';
  if (wpm >= 110) return '特優級';
  if (wpm >= 90) return '優級';
  if (wpm >= 70) return '甲級';
  if (wpm >= 50) return '乙級';
  if (wpm >= 30) return '丙級';
  if (wpm >= 12) return '初級';
  return '未達標準';
}

// 由「總打擊數、錯誤字數、考試分鐘數」算出成績單上所有數字（全部都由這三個數字推出來）
function computeLookTypeMetrics(totalStrokes, errorWords, examMinutes) {
  const R = LOOKTYPE_RULES;
  const score = totalStrokes / R.STROKES_PER_WORD;                 // 得分
  const deduction = errorWords * R.PENALTY_PER_ERROR;              // 扣分
  const netScore = Math.max(0, score - deduction);                 // 實得分數
  const minutes = Math.max(examMinutes, 1 / 60);
  const speed = round2(netScore / minutes);                        // 速度
  const rawErrRate = score > 0 ? Math.min(100, errorWords / score * 100) : 0;
  const errorRate = round2(rawErrRate);                            // 錯誤率(%)
  const accuracy = score > 0 ? round2(Math.max(0, 100 - rawErrRate)) : 0; // 正確率(%)
  const disqualified = rawErrRate >= R.DISQUALIFY_ERROR_RATE;
  return {
    totalStrokes, errorWords, score, deduction, netScore,
    examMinutes: minutes, speed, errorRate, accuracy, disqualified,
    obtainedScore: disqualified ? 0 : netScore,
    level: computeTQCLevel(speed, disqualified)
  };
}

  return { parseArticleLines, scoreLookTypeArticle, computeLookTypeMetrics, computeTQCLevel, LOOKTYPE_RULES };
})();
window.LOOKTYPE_ZH = (function () {
const countIndent = true;        // 段落開頭的全形空格一律計分（比照正式檢定）
function stripIndent(line) { return line.replace(/^[\u3000\s]+/, ''); }

// 回傳 { correct, errors, ops }；ops 供「看打稿對照」上色使用
function diffLine(orig, typed) {
  const a = Array.from(orig);
  const b = Array.from(typed);
  const n = a.length, m = b.length;
  const d = [];
  for (let i = 0; i <= n; i++) { d.push(new Array(m + 1).fill(0)); d[i][0] = i; }
  for (let j = 0; j <= m; j++) d[0][j] = j;

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let best = Math.min(
        d[i - 1][j] + 1,        // 漏打（原文有、學生沒打）
        d[i][j - 1] + 1,        // 多打（學生多打了一個字）
        d[i - 1][j - 1] + cost  // 相同或錯打
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        best = Math.min(best, d[i - 2][j - 2] + 1); // 顛倒字：兩個字合計算 1 次
      }
      d[i][j] = best;
    }
  }

  // 回溯，產生每個字的判定結果
  const ops = [];
  let i = n, j = m;
  let correct = 0, errors = 0;
  while (i > 0 || j > 0) {
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && d[i][j] === d[i - 2][j - 2] + 1) {
      // 注意：最後整串 ops 會被 reverse()，所以這裡要先放後面那個字，
      // 翻轉後才會照學生實際輸入的順序顯示。
      ops.push({ type: 'swap', ch: b[j - 1] });
      ops.push({ type: 'swap', ch: b[j - 2] });
      errors += 1;           // 規則五：一對顛倒只算 1 次
      i -= 2; j -= 2;
      continue;
    }
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && d[i][j] === d[i - 1][j - 1]) {
      ops.push({ type: 'ok', ch: b[j - 1] });
      correct += 1;
      i--; j--;
      continue;
    }
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + 1) {
      ops.push({ type: 'sub', ch: b[j - 1], orig: a[i - 1] });  // 錯打字
      errors += 1;
      i--; j--;
      continue;
    }
    if (j > 0 && d[i][j] === d[i][j - 1] + 1) {
      ops.push({ type: 'ins', ch: b[j - 1] });                  // 多打字
      errors += 1;
      j--;
      continue;
    }
    if (i > 0) {
      ops.push({ type: 'del', ch: a[i - 1] });                  // 漏打字
      errors += 1;
      i--;
      continue;
    }
    break;
  }
  ops.reverse();
  return { correct, errors, ops };
}

/**
 * 整篇評分。
 * @param origLines  原文每一行
 * @param typed      學生每一行輸入
 * @param lastLine   這次最遠打到第幾行（0 起算）
 * @param incomplete 是否為「時間到／提前結束」（true 時 lastLine 那行只比對已打長度）
 */
function scoreArticle(origLines, typed, lastLine, incomplete) {
  let totalCorrect = 0, totalErrors = 0, totalNet = 0, totalRequired = 0;
  const lineReports = [];

  for (let i = 0; i < origLines.length; i++) {
    if (i > lastLine) {
      lineReports.push({ line: i, type: 'not-reached', correct: 0, errors: 0, net: 0, ops: [] });
      continue; // 還沒打到的行：不算對、不算錯，也不列入分母
    }

    let orig = origLines[i];
    let typedText = typed[i] !== undefined ? typed[i] : '';
    if (!countIndent) { orig = stripIndent(orig); typedText = stripIndent(typedText); }

    // 時間到／提前結束當下正在打的那一行：只比對「已經打出來的長度」，
    // 後面還沒打到的字不算漏打（規則四只罰「該打卻沒打」，不罰「還沒輪到打」）。
    const isStoppedLine = incomplete && i === lastLine;
    if (isStoppedLine) {
      const cut = Math.min(Array.from(orig).length, Array.from(typedText).length);
      orig = Array.from(orig).slice(0, cut).join('');
    }

    const required = Array.from(orig).length;
    if (required === 0 && typedText.length === 0) {
      lineReports.push({ line: i, type: 'blank', correct: 0, errors: 0, net: 0, ops: [] });
      continue;
    }

    const { correct, errors, ops } = diffLine(orig, typedText);
    const net = Math.max(0, correct - 0.5 * errors);   // 規則六＋七

    totalCorrect += correct;
    totalErrors += errors;
    totalNet += net;
    totalRequired += required;
    lineReports.push({ line: i, type: 'normal', correct, errors, net, ops });
  }

  return { totalCorrect, totalErrors, totalNet, totalRequired, lineReports };
}

const LEVEL_TABLE = [
  { min: 80, label: '專業級（乙級）' },
  { min: 30, label: '進階級（丙級）' },
  { min: 15, label: '實用級（初級）' }
];
function computeLevel(speed, disqualified) {
  if (disqualified) return '不合格';
  for (const row of LEVEL_TABLE) if (speed >= row.min) return row.label;
  return '未達標準';
}
  return { diffLine, scoreArticle, computeLevel, LEVEL_TABLE };
})();
