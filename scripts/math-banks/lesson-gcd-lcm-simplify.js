'use strict';

/**
 * 五年級上 — 公因數、公倍數與約分擴分（N-5-3、N-5-4）
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m51-calc3', '公因數公倍數與約分', '最大公因數・最小公倍數・最簡分數', 'calc', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '12 和 18 的最大公因數是？', expression: 'GCD',
      answer: '6', answers: ['6'],
      hints: ['12 的因數：1,2,3,4,6,12。', '18 的因數：1,2,3,6,9,18。', '共同最大的是 6。', '答案是 6。'],
      pitfall: 'place',
      companionAsk: '最大公因數＝兩數「公有因數」裡最大的那個！'
    }),
    scaffold({
      id: 's2', prompt: '4 和 6 的最小公倍數是？', expression: 'LCM',
      answer: '12', answers: ['12'],
      hints: ['4 的倍數：4,8,12,16…', '6 的倍數：6,12,18…', '共同最小的是 12。', '答案是 12。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's3', prompt: '把 8/12 約成最簡分數（寫成 a/b）', expression: '約分',
      answer: '2/3', answers: ['2/3', '⅔', '2／3'],
      hints: ['8 和 12 的最大公因數是 4。', '上下都÷4。', '得 2/3。', '答案是 2/3。'],
      pitfall: 'place',
      companionAsk: '請寫成像 2/3 這樣的分數格式喔！'
    }),
    scaffold({
      id: 's4', prompt: '把 2/5 擴分成分母是 20 的分數（寫成 a/b）', expression: '擴分',
      answer: '8/20', answers: ['8/20', '8／20'],
      hints: ['分母 5→20 要 ×4。', '分子也 ×4：2×4=8。', '得 8/20。', '答案是 8/20。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's5', prompt: '3/4 和 5/6，哪個比較大？（寫較大的那個分數）', expression: '通分比大小',
      answer: '5/6', answers: ['5/6', '⅚', '5／6'],
      hints: ['通分：分母 12。', '3/4=9/12，5/6=10/12。', '10/12 比較大 → 5/6。', '答案是 5/6。'],
      pitfall: 'compare'
    }),
    scaffold({
      id: 's6', prompt: '15 和 25 的最大公因數是？', expression: 'GCD',
      answer: '5', answers: ['5'],
      hints: ['15：1,3,5,15。', '25：1,5,25。', '最大公因數 5。', '答案是 5。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's7', prompt: '6 和 8 的最小公倍數是？', expression: 'LCM',
      answer: '24', answers: ['24'],
      hints: ['6：6,12,18,24…', '8：8,16,24…', '最小公倍數 24。', '答案是 24。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's8', prompt: '10/15 約成最簡分數（寫成 a/b）', expression: '約分',
      answer: '2/3', answers: ['2/3', '⅔', '2／3'],
      hints: ['10 和 15 的最大公因數是 5。', '上下÷5。', '得 2/3。', '答案是 2/3。'],
      pitfall: 'place'
    }),
    word({
      id: 'w1',
      story: '有彩帶 12 公尺和 18 公尺，要剪成一樣長的小段且不剩料。每段最長可以幾公尺？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每段最長幾公尺（最大公因數）', ['兩條合起來', '最小公倍數']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('求 12 和 18 的最大公因數', ['求最小公倍數', '12+18']),
      answer: '6', answers: ['6', '6公尺'],
      hints: ['要整除兩條長度 → 公因數。', '最長 → 最大公因數。', '是 6。', '答案是 6。'],
      explain: '12 與 18 的最大公因數是 6。',
      pitfall: 'place'
    }),
    word({
      id: 'w2',
      story: '甲公車每 4 分鐘一班，乙公車每 6 分鐘一班。兩車同時發車後，再過幾分鐘又同時發車？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('再過幾分鐘同時發車（最小公倍數）', ['最大公因數', '兩班相差']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('求 4 和 6 的最小公倍數', ['求最大公因數', '4×6 直接當答案不管化簡']),
      answer: '12', answers: ['12', '12分鐘', '12分'],
      hints: ['同時再出發 → 公倍數。', '最早一次 → 最小公倍數。', '4 與 6 → 12。', '答案是 12。'],
      explain: '4 與 6 的最小公倍數是 12。',
      pitfall: 'place'
    }),
    word({
      id: 'w3',
      story: '鋪地板要用邊長整公分的正方形磁磚，剛好鋪滿長 16 公分、寬 12 公分的長方形，磁磚邊長最大幾公分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('磁磚最大邊長（最大公因數）', ['磁磚最少片數用最小公倍數', '面積']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('求 16 和 12 的最大公因數', ['求最小公倍數', '16−12']),
      answer: '4', answers: ['4', '4公分'],
      hints: ['邊長要同時整除長和寬。', '最大邊長＝最大公因數。', '16 與 12 → 4。', '答案是 4。'],
      explain: '16 與 12 的最大公因數是 4。',
      pitfall: 'place'
    }),
    word({
      id: 'w4',
      story: '小華說 6/8 可以約分。約成最簡分數是多少？（寫成 a/b）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('最簡分數是多少', ['分子是幾', '可不可以擴分']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('上下同÷2', ['上下同×2', '只約分子']),
      answer: '3/4', answers: ['3/4', '¾', '3／4'],
      hints: ['6 和 8 的最大公因數是 2。', '6÷2=3，8÷2=4。', '得 3/4。', '答案是 3/4。'],
      explain: '6/8＝3/4。',
      pitfall: 'place'
    }),
    word({
      id: 'w5',
      story: '比較 2/3 和 3/5，哪個比較大？（寫較大的分數）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('哪個分數比較大', ['兩數差多少', '通分後分母']),
      askOp: '怎麼比？',
      opOptions: choiceWhat('通分後比分子', ['看分母小的較大', '看分子大的較大']),
      answer: '2/3', answers: ['2/3', '⅔', '2／3'],
      hints: ['通分分母 15。', '2/3=10/15，3/5=9/15。', '10/15 較大 → 2/3。', '答案是 2/3。'],
      explain: '通分後 2/3 比較大。',
      pitfall: 'compare'
    }),
    word({
      id: 'w6',
      story: '兩盞燈分別每 8 秒、每 12 秒閃一次。同時閃後，再過幾秒又同時閃？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('再過幾秒同時閃（最小公倍數）', ['最大公因數', '相差幾秒']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('求 8 和 12 的最小公倍數', ['求最大公因數', '8+12']),
      answer: '24', answers: ['24', '24秒'],
      hints: ['同時再閃 → 最小公倍數。', '8 與 12 → 24。', '答案是 24。', '答案是 24。'],
      explain: '8 與 12 的最小公倍數是 24。',
      pitfall: 'place'
    }),
    errorP({
      id: 'e1', title: '最大公因數錯哪？', expression: '12 和 18 的最大公因數',
      correctAnswer: '6',
      lines: [
        { text: '公因數有 1,2,3,6', ok: true },
        { text: '最大的是 6', ok: true },
        { text: '有人做成 36（把最小公倍數當最大公因數）', ok: false, why: '36 是最小公倍數，不是最大公因數。' }
      ],
      wrongIndex: 2,
      why: '12 與 18 的最大公因數是 6。'
    }),
    errorP({
      id: 'e2', title: '約分錯哪？', expression: '8/12 約成最簡',
      correctAnswer: '2/3',
      lines: [
        { text: '可先÷4 得 2/3', ok: true },
        { text: '有人只約成 4/6 就停住', ok: false, why: '4/6 還能再÷2；最簡應是 2/3。' }
      ],
      wrongIndex: 1,
      why: '8/12 最簡是 2/3。'
    }),
    errorP({
      id: 'e3', title: '比大小錯哪？', expression: '3/4 和 5/6',
      correctAnswer: '5/6',
      lines: [
        { text: '通分：3/4=9/12，5/6=10/12', ok: true },
        { text: '10/12 較大，所以 5/6 較大', ok: true },
        { text: '有人看分母 6>4 就說 5/6 較小', ok: false, why: '分母大不一定比較小；要通分或化小數再比。' }
      ],
      wrongIndex: 2,
      why: '5/6 比較大。'
    }),
    errorP({
      id: 'e4', title: '應用題選錯工具？', expression: '公車 4 分、6 分同時再發車',
      correctAnswer: '12',
      lines: [
        { text: '同時再發生 → 用最小公倍數', ok: true },
        { text: '4 與 6 的最小公倍數＝12', ok: true },
        { text: '有人做成最大公因數 2', ok: false, why: '「同時再出現」是公倍數問題，不是最大公因數。' }
      ],
      wrongIndex: 2,
      why: '應求最小公倍數 12。'
    })
  ]);
};
