'use strict';

/**
 * 五年級下 — 分數除以整數與商為小數（N-5-7、N-5-9）
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m52-frac2', '分數÷整數與商為小數', '分子可整除・改乘倒數・整數÷整數', 'frac', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '6/8 ÷ 2 = ?（寫成最簡 a/b）', expression: '分數÷整數',
      answer: '3/8', answers: ['3/8', '⅜', '3／8', '0.375'],
      hints: ['分子可以÷2：6÷2=3。', '分母不變仍是 8。', '得 3/8。', '答案是 3/8。'],
      pitfall: 'place',
      companionAsk: '答案請寫成分數，例如 3/8。'
    }),
    scaffold({
      id: 's2', prompt: '2/3 ÷ 4 = ?（寫成最簡 a/b）', expression: '改乘倒數',
      answer: '1/6', answers: ['1/6', '⅙', '1／6', '2/12'],
      hints: ['分子 2 不能被 4 整除。', '改成 2/3 × 1/4。', '得 2/12=1/6。', '答案是 1/6。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's3', prompt: '3 ÷ 4 = ?（寫成小數）', expression: '整數÷整數→小數',
      answer: '0.75', answers: ['0.75', '.75'],
      hints: ['3÷4 商不到 1。', '3.00÷4=0.75。', '答案是 0.75。', '答案是 0.75。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's4', prompt: '7 ÷ 5 = ?（寫成小數）', expression: '整數÷整數→小數',
      answer: '1.4', answers: ['1.4', '1.40'],
      hints: ['7÷5=1……餘 2。', '2 再除得 0.4。', '商 1.4。', '答案是 1.4。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's5', prompt: '5 ÷ 8 = ?（寫成小數）', expression: '整數÷整數→小數',
      answer: '0.625', answers: ['0.625', '.625'],
      hints: ['5.000÷8。', '一步步除：0.625。', '答案是 0.625。', '答案是 0.625。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's6', prompt: '3/4 ÷ 3 = ?（寫成最簡 a/b）', expression: '分數÷整數',
      answer: '1/4', answers: ['1/4', '¼', '1／4', '0.25'],
      hints: ['分子 3÷3=1。', '得 1/4。', '也可 3/4 × 1/3。', '答案是 1/4。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's7', prompt: '5/6 ÷ 2 = ?（寫成最簡 a/b）', expression: '改乘倒數',
      answer: '5/12', answers: ['5/12', '5／12'],
      hints: ['5 不能被 2 整除。', '5/6 × 1/2 = 5/12。', '答案是 5/12。', '答案是 5/12。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's8', prompt: '9 ÷ 6 = ?（寫成小數）', expression: '整數÷整數→小數',
      answer: '1.5', answers: ['1.5', '1.50', '3/2', '1.5'],
      hints: ['9÷6=1……餘 3。', '3÷6=0.5。', '商 1.5。', '答案是 1.5。'],
      pitfall: 'place'
    }),
    word({
      id: 'w1',
      story: '披薩 3/4 個，平均分給 3 人。每人分到幾個？（寫成 a/b）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每人分到幾個', ['一共幾個', '有幾人']),
      askOp: '算式？',
      opOptions: choiceWhat('3/4 ÷ 3', ['3/4 × 3', '3 ÷ 3/4']),
      answer: '1/4', answers: ['1/4', '¼', '1／4', '0.25'],
      hints: ['平分 → 除法。', '3/4 ÷ 3 = 1/4。', '答案是 1/4。', '答案是 1/4。'],
      explain: '3/4 ÷ 3 = 1/4。',
      pitfall: 'place'
    }),
    word({
      id: 'w2',
      story: '絲帶長 2/3 公尺，要剪成 4 段一樣長。每段幾公尺？（寫成 a/b）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每段幾公尺', ['絲帶總長', '剪成幾段']),
      askOp: '算式？',
      opOptions: choiceWhat('2/3 ÷ 4', ['2/3 × 4', '4 ÷ 2/3']),
      answer: '1/6', answers: ['1/6', '⅙', '1／6', '2/12'],
      hints: ['2/3 × 1/4 = 2/12 = 1/6。', '每段 1/6 公尺。', '答案是 1/6。', '答案是 1/6。'],
      explain: '2/3 ÷ 4 = 1/6。',
      pitfall: 'place'
    }),
    word({
      id: 'w3',
      story: '3 公升果汁平均倒入 4 杯。每杯幾公升？（寫成小數）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每杯幾公升', ['一共幾杯', '總共幾公升']),
      askOp: '算式？',
      opOptions: choiceWhat('3 ÷ 4', ['4 ÷ 3', '3 × 4']),
      answer: '0.75', answers: ['0.75', '.75', '3/4'],
      hints: ['平均分配 → 3÷4。', '商 0.75。', '答案是 0.75。', '答案是 0.75。'],
      explain: '3 ÷ 4 = 0.75。',
      pitfall: 'place'
    }),
    word({
      id: 'w4',
      story: '7 公尺水管要平均鋸成 5 段。每段幾公尺？（寫成小數）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每段幾公尺', ['鋸成幾段', '總長']),
      askOp: '算式？',
      opOptions: choiceWhat('7 ÷ 5', ['5 ÷ 7', '7 − 5']),
      answer: '1.4', answers: ['1.4', '1.40', '7/5'],
      hints: ['7÷5=1.4。', '答案是 1.4。', '答案是 1.4。', '答案是 1.4。'],
      explain: '7 ÷ 5 = 1.4。',
      pitfall: 'place'
    }),
    word({
      id: 'w5',
      story: '5 公斤麵粉平分裝成 8 袋。每袋幾公斤？（寫成小數）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每袋幾公斤', ['一共幾袋', '總重']),
      askOp: '算式？',
      opOptions: choiceWhat('5 ÷ 8', ['8 ÷ 5', '5 × 8']),
      answer: '0.625', answers: ['0.625', '.625', '5/8'],
      hints: ['5÷8=0.625。', '答案是 0.625。', '答案是 0.625。', '答案是 0.625。'],
      explain: '5 ÷ 8 = 0.625。',
      pitfall: 'place'
    }),
    word({
      id: 'w6',
      story: '蛋糕 5/6，平均分給 2 人。每人分到多少？（寫成 a/b）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每人分到多少', ['蛋糕多大', '有幾人']),
      askOp: '算式？',
      opOptions: choiceWhat('5/6 ÷ 2', ['5/6 × 2', '2 ÷ 5/6']),
      answer: '5/12', answers: ['5/12', '5／12'],
      hints: ['5/6 × 1/2 = 5/12。', '答案是 5/12。', '答案是 5/12。', '答案是 5/12。'],
      explain: '5/6 ÷ 2 = 5/12。',
      pitfall: 'place'
    }),
    errorP({
      id: 'e1', title: '分數÷整數錯哪？', expression: '2/3 ÷ 4',
      correctAnswer: '1/6',
      lines: [
        { text: '可改成 2/3 × 1/4', ok: true },
        { text: '得 2/12=1/6', ok: true },
        { text: '有人做成 2/3 × 4 = 8/3', ok: false, why: '÷4 要乘 4 的倒數 1/4，不是乘 4。' }
      ],
      wrongIndex: 2,
      why: '2/3 ÷ 4 = 1/6。'
    }),
    errorP({
      id: 'e2', title: '小數商錯哪？', expression: '3 ÷ 4',
      correctAnswer: '0.75',
      lines: [
        { text: '3÷4 小於 1，商是小數', ok: true },
        { text: '3.00÷4=0.75', ok: true },
        { text: '有人寫成 1.33… 或 0.34', ok: false, why: '3÷4 的精確小數是 0.75。' }
      ],
      wrongIndex: 2,
      why: '3 ÷ 4 = 0.75。'
    }),
    errorP({
      id: 'e3', title: '分子整除錯哪？', expression: '6/8 ÷ 2',
      correctAnswer: '3/8',
      lines: [
        { text: '分子 6÷2=3，分母不變 → 3/8', ok: true },
        { text: '有人連分母也÷2 做成 3/4', ok: false, why: '÷整數只對分子除（或改乘倒數）；不是上下都÷2。' }
      ],
      wrongIndex: 1,
      why: '6/8 ÷ 2 = 3/8。'
    }),
    errorP({
      id: 'e4', title: '餘數續除錯哪？', expression: '7 ÷ 5',
      correctAnswer: '1.4',
      lines: [
        { text: '7÷5=1 餘 2', ok: true },
        { text: '餘數 2 再除得 0.4，合 1.4', ok: true },
        { text: '有人停在 1 或寫成 1 餘 2', ok: false, why: '題目要小數商；繼續除完得 1.4。' }
      ],
      wrongIndex: 2,
      why: '7 ÷ 5 = 1.4。'
    })
  ]);
};
