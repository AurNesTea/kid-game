'use strict';

/**
 * 六年級上 — 質數、質因數分解與短除法（N-6-1、N-6-2）
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m61-calc1', '質數與質因數分解', '質數合數・短除法・互質', 'calc', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '下列哪個是質數？寫出數字：2、9、15、1', expression: '質數辨識',
      answer: '2', answers: ['2'],
      hints: ['質數只有 1 和自己兩個正因數。', '1 不是質數；9、15 是合數。', '2 是質數（也是唯一偶數質數）。', '答案是 2。'],
      pitfall: 'place',
      companionAsk: '記住：1 既不是質數也不是合數！'
    }),
    scaffold({
      id: 's2', prompt: '1 是質數嗎？回答「是」或「否」', expression: '質數陷阱',
      answer: '否', answers: ['否', '不是', 'no', 'N'],
      hints: ['質數要剛好兩個正因數。', '1 只有一個正因數：1。', '所以 1 不是質數。', '答案是否。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's3', prompt: '把 12 做質因數分解（寫成 2×2×3 或 2²×3）', expression: '質因數分解',
      answer: '2×2×3', answers: ['2×2×3', '2*2*3', '2²×3', '2^2×3', '2²*3', '2x2x3'],
      hints: ['短除：12÷2=6，6÷2=3，3 是質數。', '得 2×2×3。', '也可寫 2²×3。', '答案是 2×2×3。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's4', prompt: '用短除法求 12 和 18 的最大公因數', expression: '短除法GCD',
      answer: '6', answers: ['6'],
      hints: ['兩數都÷2 得 6 和 9。', '再都÷3 得 2 和 3。', '公質因數乘起來：2×3=6。', '答案是 6。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's5', prompt: '用短除法求 12 和 18 的最小公倍數', expression: '短除法LCM',
      answer: '36', answers: ['36'],
      hints: ['短除後把除數與最後商都乘起來。', '2×3×2×3=36。', '答案是 36。', '答案是 36。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's6', prompt: '8 和 15 互質嗎？回答「是」或「否」', expression: '互質',
      answer: '是', answers: ['是', '對', 'yes', 'Y'],
      hints: ['互質＝最大公因數是 1。', '8=2×2×2，15=3×5，沒有共同質因數。', '所以互質。', '答案是是。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's7', prompt: '下列哪個是合數？寫出數字：2、3、4、5', expression: '合數辨識',
      answer: '4', answers: ['4'],
      hints: ['合數有超過兩個正因數。', '4 的因數有 1,2,4。', '答案是 4。', '答案是 4。'],
      pitfall: 'place'
    }),
    scaffold({
      id: 's8', prompt: '把 30 做質因數分解（寫成 2×3×5）', expression: '質因數分解',
      answer: '2×3×5', answers: ['2×3×5', '2*3*5', '2x3x5', '30=2×3×5'],
      hints: ['30÷2=15，15÷3=5。', '得 2×3×5。', '答案是 2×3×5。', '答案是 2×3×5。'],
      pitfall: 'place'
    }),
    word({
      id: 'w1',
      story: '老師說「最小的質數是幾？」請回答。',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('最小的質數是幾', ['最大質數', '1 是不是質數']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('2 是最小也是唯一偶數質數', ['1 是最小質數', '3 是最小質數']),
      answer: '2', answers: ['2'],
      hints: ['從 2 開始檢查。', '2 只有 1 和 2 兩個因數。', '答案是 2。', '答案是 2。'],
      explain: '最小質數是 2。',
      pitfall: 'place'
    }),
    word({
      id: 'w2',
      story: '把 18 個蘋果裝箱，每箱數量要是質數個且盡量多。每箱最多裝幾個？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每箱最多幾個（18 的最大質因數）', ['一共幾箱', '18 是不是質數']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('18=2×3×3，最大質因數是 3', ['選 9', '選 18']),
      answer: '3', answers: ['3', '3個'],
      hints: ['質因數分解 18=2×3×3。', '質因數有 2 和 3。', '較大的是 3。', '答案是 3。'],
      explain: '18 的最大質因數是 3。',
      pitfall: 'place'
    }),
    word({
      id: 'w3',
      story: '用短除法求 8 和 12 的最大公因數是多少？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('最大公因數', ['最小公倍數', '兩數差']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('短除取出共同質因數再相乘', ['兩數相加', '兩數相乘']),
      answer: '4', answers: ['4'],
      hints: ['8 與 12 都÷2 得 4 與 6。', '再都÷2 得 2 與 3。', '2×2=4。', '答案是 4。'],
      explain: '8 與 12 的最大公因數是 4。',
      pitfall: 'place'
    }),
    word({
      id: 'w4',
      story: '用短除法求 8 和 12 的最小公倍數是多少？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('最小公倍數', ['最大公因數', '質因數個數']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('短除的除數與最後兩商相乘', ['只乘共同除數', '兩數相減']),
      answer: '24', answers: ['24'],
      hints: ['短除：÷2、÷2 後剩 2 與 3。', '2×2×2×3=24。', '答案是 24。', '答案是 24。'],
      explain: '8 與 12 的最小公倍數是 24。',
      pitfall: 'place'
    }),
    word({
      id: 'w5',
      story: '9 和 14 的最大公因數是 1。這兩數互質嗎？回答「是」或「否」',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('是否互質', ['最大公因數是幾', '是不是質數']),
      askOp: '怎麼判斷？',
      opOptions: choiceWhat('最大公因數＝1 就是互質', ['兩數都是奇數就互質', '兩數相加是質數就互質']),
      answer: '是', answers: ['是', '對', 'yes', 'Y'],
      hints: ['互質定義：最大公因數為 1。', '題目已給最大公因數是 1。', '所以互質。', '答案是是。'],
      explain: '最大公因數為 1，兩數互質。',
      pitfall: 'place'
    }),
    word({
      id: 'w6',
      story: '小華說「所有偶數都是合數」。這句話對嗎？回答「對」或「錯」',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('這句話對或錯', ['偶數有幾個', '合數定義']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('錯，因為 2 是偶數質數', ['對，偶數都能÷2', '錯，因為 1 是偶數']),
      answer: '錯', answers: ['錯', '不對', '否', 'false'],
      hints: ['2 是偶數，也是質數。', '所以不是所有偶數都是合數。', '答案是錯。', '答案是錯。'],
      explain: '2 是唯一的偶數質數，原句錯誤。',
      pitfall: 'place'
    }),
    errorP({
      id: 'e1', title: '質數判斷錯哪？', expression: '1 是不是質數？',
      correctAnswer: '否',
      lines: [
        { text: '質數要有剛好兩個正因數', ok: true },
        { text: '1 只有一個正因數，所以不是質數', ok: true },
        { text: '有人把 1 當成最小質數', ok: false, why: '1 既不是質數也不是合數。' }
      ],
      wrongIndex: 2,
      why: '1 不是質數。'
    }),
    errorP({
      id: 'e2', title: '分解錯哪？', expression: '12 的質因數分解',
      correctAnswer: '2×2×3',
      lines: [
        { text: '12÷2=6，6÷2=3', ok: true },
        { text: '寫成 2×2×3', ok: true },
        { text: '有人寫成 2×6 就停住', ok: false, why: '6 還是合數，要繼續分解到全部是質數。' }
      ],
      wrongIndex: 2,
      why: '12＝2×2×3。'
    }),
    errorP({
      id: 'e3', title: '短除法用途錯哪？', expression: '求 12、18 的最大公因數',
      correctAnswer: '6',
      lines: [
        { text: '短除取出共同質因數：2 和 3', ok: true },
        { text: '2×3=6', ok: true },
        { text: '有人把所有數字乘完得 36 當最大公因數', ok: false, why: '全部相乘是最小公倍數；最大公因數只乘共同除數。' }
      ],
      wrongIndex: 2,
      why: '最大公因數是 6。'
    }),
    errorP({
      id: 'e4', title: '偶數質數錯哪？', expression: '唯一的偶數質數',
      correctAnswer: '2',
      lines: [
        { text: '大於 2 的偶數都能被 2 整除，是合數', ok: true },
        { text: '所以唯一偶數質數是 2', ok: true },
        { text: '有人說沒有偶數質數', ok: false, why: '2 就是偶數質數。' }
      ],
      wrongIndex: 2,
      why: '唯一偶數質數是 2。'
    })
  ]);
};
