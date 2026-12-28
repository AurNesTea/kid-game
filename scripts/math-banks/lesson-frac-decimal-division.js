'use strict';

/**
 * 六年級下 — 分數除法與小數除法（N-6-3、N-6-4）
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m62-frac1', '分數除法與小數除法', '÷分數＝×倒數・小數點移位', 'frac', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '3/4 ÷ 1/2 = ?（寫成最簡 a/b 或整數）', expression: '分數÷分數',
      answer: '3/2', answers: ['3/2', '1½', '1.5', '1又1/2', '3／2'],
      hints: ['÷分數＝×倒數。', '3/4 × 2/1 = 6/4 = 3/2。', '答案是 3/2。', '答案是 3/2。'],
      pitfall: 'place',
      companionAsk: '分數答案請寫成 3/2 這種格式也可以寫 1.5。'
    }),
    scaffold({
      id: 's2', prompt: '2/3 ÷ 4/5 = ?（寫成最簡 a/b）', expression: '異分母分數除法',
      answer: '5/6', answers: ['5/6', '⅚', '5／6'],
      hints: ['2/3 × 5/4 = 10/12。', '約分成 5/6。', '答案是 5/6。', '答案是 5/6。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's3', prompt: '1又1/2 ÷ 3/4 = ?（先化假分數；寫成最簡 a/b 或整數）', expression: '帶分數÷分數',
      answer: '2', answers: ['2', '2/1'],
      hints: ['1又1/2＝3/2。', '3/2 × 4/3 = 12/6 = 2。', '約成最簡後是 2。', '答案是 2。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's4', prompt: '3.6 ÷ 0.4 = ?', expression: '小數÷小數',
      answer: '9', answers: ['9', '9.0'],
      hints: ['除數、被除數小數點都右移 1 位。', '變成 36 ÷ 4。', '36÷4=9。', '答案是 9。'],
      pitfall: 'place',
      companionAsk: '除數有幾位小數，兩邊就一起移幾位！'
    }),
    scaffold({
      id: 's5', prompt: '2.5 ÷ 0.6 = ?（有餘數時寫「商 餘 餘數」，例如 4 餘 0.1）', expression: '小數除法餘數',
      answer: '4餘0.1', answers: ['4餘0.1', '4 餘 0.1', '4餘0.10', '4...0.1'],
      hints: ['兩邊×10：25 ÷ 6。', '25÷6=4 餘 1。', '餘數要記得小數點：餘 0.1。', '答案是 4 餘 0.1。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's6', prompt: '5/6 ÷ 5/6 = ?（寫成最簡整數或 a/b）', expression: '同分母分數除法',
      answer: '1', answers: ['1', '1/1'],
      hints: ['任何非 0 數除以自己＝1。', '或 5/6 × 6/5 = 1。', '答案是 1。', '答案是 1。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's7', prompt: '0.8 ÷ 0.2 = ?', expression: '小數÷小數',
      answer: '4', answers: ['4', '4.0'],
      hints: ['兩邊×10：8÷2=4。', '答案是 4。', '答案是 4。', '答案是 4。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's8', prompt: '7/8 ÷ 1/4 = ?（寫成最簡 a/b 或整數）', expression: '分數÷分數',
      answer: '7/2', answers: ['7/2', '3½', '3.5', '3又1/2', '7／2'],
      hints: ['7/8 × 4/1 = 28/8 = 7/2。', '答案是 7/2。', '答案是 7/2。', '答案是 7/2。'],
      pitfall: 'place'
    }),
    word({
      id: 'w1',
      story: '果汁每 3/4 公升裝一瓶。現有 3 公升，最多可裝幾瓶？還剩幾公升？（寫成「瓶數,剩餘」，例如 3,1）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('可裝幾瓶與剩餘', ['一共幾公升', '每瓶幾公升']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('3 ÷ 3/4 看商與是否整除', ['3 × 3/4', '3 − 3/4']),
      answer: '4,0', answers: ['4,0', '4,0公升', '4瓶0', '4瓶，0', '4瓶剩0', '4瓶剩餘0'],
      hints: ['3 ÷ 3/4 = 3 × 4/3 = 4。', '剛好整除，剩餘 0。', '格式：瓶數,剩餘。', '答案寫成瓶數,剩餘。'],
      explain: '3 ÷ 3/4 = 4，剩餘 0。',
      pitfall: 'place'
    }),
    word({
      id: 'w2',
      story: '布料 5/6 公尺，做一條手環要 1/3 公尺。最多可做幾條？（整數條）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('最多幾條', ['布料多長', '一條要多少']),
      askOp: '算式？',
      opOptions: choiceWhat('5/6 ÷ 1/3，取整數條', ['5/6 × 1/3', '1/3 ÷ 5/6']),
      answer: '2', answers: ['2', '2條'],
      hints: ['5/6 ÷ 1/3 = 5/2 = 2.5。', '手環要整條，最多 2 條。', '還剩 1/6 公尺不夠再做一條。', '答案是 2。'],
      explain: '5/6 ÷ 1/3 = 2.5，最多可做 2 條。',
      pitfall: 'place'
    }),
    word({
      id: 'w3',
      story: '一條絲帶 2.4 公尺，每段 0.3 公尺。可剪成幾段？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('可剪成幾段', ['絲帶多長', '每段多長']),
      askOp: '算式？',
      opOptions: choiceWhat('2.4 ÷ 0.3', ['2.4 × 0.3', '0.3 ÷ 2.4']),
      answer: '8', answers: ['8', '8段'],
      hints: ['兩邊×10：24÷3=8。', '答案是 8。', '答案是 8。', '答案是 8。'],
      explain: '2.4 ÷ 0.3 = 8。',
      pitfall: 'place'
    }),
    word({
      id: 'w4',
      story: '牛奶 2.5 公升，每杯裝 0.6 公升。最多幾杯？還剩幾公升？（寫成「杯數 餘 剩餘」，例如 3 餘 0.2）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('幾杯與剩餘', ['一共幾公升', '每杯幾公升']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('2.5 ÷ 0.6，注意餘數小數點', ['2.5 × 0.6', '只算商不管餘數']),
      answer: '4餘0.1', answers: ['4餘0.1', '4 餘 0.1', '4餘0.10', '4杯餘0.1', '4杯剩0.1', '4,0.1'],
      hints: ['兩邊×10：25÷6=4 餘 1。', '餘數還原小數點 → 餘 0.1。', '最多 4 杯，剩 0.1 公升。', '寫成「杯數 餘 剩餘」。'],
      explain: '2.5 ÷ 0.6 = 4 餘 0.1。',
      pitfall: 'place'
    }),
    word({
      id: 'w5',
      story: '買 1又1/2 打鉛筆共 12 元。一打多少元？（1 打＝12 枝）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('一打多少元', ['一共幾枝', '買了幾打']),
      askOp: '算式？',
      opOptions: choiceWhat('12 ÷ 1又1/2', ['12 × 1又1/2', '12 − 1又1/2']),
      answer: '8', answers: ['8', '8元'],
      hints: ['1又1/2＝3/2。', '12 ÷ 3/2 = 12 × 2/3 = 8。', '一打 8 元。', '答案是 8。'],
      explain: '12 ÷ 3/2 = 8。',
      pitfall: 'place'
    }),
    word({
      id: 'w6',
      story: '汽車用油 4.5 公升走完某段路，油耗顯示每公里 0.09 公升。這段路大約幾公里？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('大約幾公里', ['用了幾公升', '每公里幾公升']),
      askOp: '算式？',
      opOptions: choiceWhat('4.5 ÷ 0.09', ['4.5 × 0.09', '0.09 ÷ 4.5']),
      answer: '50', answers: ['50', '50公里'],
      hints: ['兩邊×100：450÷9=50。', '答案是 50。', '答案是 50。', '答案是 50。'],
      explain: '4.5 ÷ 0.09 = 50。',
      pitfall: 'place'
    }),
    errorP({
      id: 'e1', title: '分數除法錯哪？', expression: '3/4 ÷ 1/2',
      correctAnswer: '3/2',
      lines: [
        { text: '改成 3/4 × 2/1', ok: true },
        { text: '得 6/4=3/2', ok: true },
        { text: '有人做成 3/4 × 1/2 = 3/8', ok: false, why: '÷分數要乘倒數，不是直接乘原分數。' }
      ],
      wrongIndex: 2,
      why: '3/4 ÷ 1/2 = 3/2。'
    }),
    errorP({
      id: 'e2', title: '小數點移位錯哪？', expression: '3.6 ÷ 0.4',
      correctAnswer: '9',
      lines: [
        { text: '除數、被除數都右移 1 位 → 36÷4', ok: true },
        { text: '36÷4=9', ok: true },
        { text: '有人只移被除數得 36÷0.4 或商小數點亂放', ok: false, why: '兩邊要一起移位，商才正確。' }
      ],
      wrongIndex: 2,
      why: '3.6 ÷ 0.4 = 9。'
    }),
    errorP({
      id: 'e3', title: '餘數小數點錯哪？', expression: '2.5 ÷ 0.6',
      correctAnswer: '4餘0.1',
      lines: [
        { text: '化成 25÷6＝4 餘 1', ok: true },
        { text: '因為×10，餘數也要還原小數點 → 餘 0.1', ok: true },
        { text: '有人寫成 4 餘 1', ok: false, why: '移位後餘數的小數點要跟著還原。' }
      ],
      wrongIndex: 2,
      why: '2.5 ÷ 0.6 = 4 餘 0.1。'
    }),
    errorP({
      id: 'e4', title: '帶分數除法錯哪？', expression: '1又1/2 ÷ 3/4',
      correctAnswer: '2',
      lines: [
        { text: '先化成 3/2', ok: true },
        { text: '3/2 × 4/3 = 2', ok: true },
        { text: '有人直接 1÷3、1/2÷4 分開算', ok: false, why: '帶分數要先化假分數再除。' }
      ],
      wrongIndex: 2,
      why: '1又1/2 ÷ 3/4 = 2。'
    })
  ]);
};
