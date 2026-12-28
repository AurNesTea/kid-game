'use strict';

/**
 * 三年級下 — 重量換算：公斤與公克（N-3-16）
 * 1 公斤 = 1000 公克
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m32-measure2', '公斤與公克換算', '1 公斤＝1000 公克', 'measure', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '1 公斤 = 幾公克？', expression: '換算',
      answer: '1000', answers: ['1000', '1,000', '1000公克'],
      hints: ['公克比較小。', '1 公斤＝1000 公克。', '記住：×1000。', '答案是 1000。'],
      pitfall: 'unit',
      companionAsk: '超市水果秤上的數字常常是公克喔！'
    }),
    scaffold({
      id: 's2', prompt: '4 公斤 = 幾公克？', expression: '4×1000',
      answer: '4000', answers: ['4000', '4,000', '4000公克'],
      hints: ['1 公斤＝1000 公克。', '4×1000=4000。', '答案 4000。', '答案是 4000。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's3', prompt: '6000 公克 = 幾公斤？', expression: '6000÷1000',
      answer: '6', answers: ['6', '6公斤'],
      hints: ['公克換成公斤÷1000。', '6000÷1000=6。', '答案 6 公斤。', '答案是 6。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's4', prompt: '2 公斤 450 公克 = 幾公克？', expression: '複合→公克',
      answer: '2450', answers: ['2450', '2,450', '2450公克'],
      hints: ['2 公斤＝2000 公克。', '再加 450。', '2000+450=2450。', '答案是 2450。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's5', prompt: '1050 公克 = 幾公斤幾公克？', expression: '公克→複合',
      answer: '1公斤50公克', answers: ['1公斤50公克', '1公斤50'],
      hints: ['1050÷1000＝1 餘 50。', '餘數是 50，不是 500。', '寫成 1 公斤 50 公克。', '答案是 1 公斤 50 公克。'],
      pitfall: 'unit',
      companionAsk: '1050 的「050」裡，中間那個 0 很重要！'
    }),
    scaffold({
      id: 's6', prompt: '750 公克 = 幾公斤幾公克？', expression: '公克→複合',
      answer: '0公斤750公克', answers: ['0公斤750公克', '0公斤750', '750公克'],
      hints: ['750＜1000，還不滿 1 公斤。', '是 0 公斤 750 公克。', '也可以只寫 750 公克。', '答案是 0 公斤 750 公克。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's7', prompt: '3 公斤 8 公克 = 幾公克？', expression: '複合→公克',
      answer: '3008', answers: ['3008', '3,008', '3008公克'],
      hints: ['3×1000=3000。', '再加 8。', '3000+8=3008。', '答案是 3008。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's8', prompt: '2 公斤 500 公克 = 幾公克？', expression: '複合→公克',
      answer: '2500', answers: ['2500', '2,500', '2500公克'],
      hints: ['2 公斤＝2000 公克。', '再加 500。', '2000+500=2500。', '答案是 2500。'],
      pitfall: 'unit'
    }),
    word({
      id: 'w1',
      story: '一袋米重 5 公斤。換成公克是多少？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('5 公斤等於幾公克', ['米有幾包', '差幾公克']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('5 × 1000', ['5 × 100', '5 × 10']),
      answer: '5000', answers: ['5000', '5,000', '5000公克'],
      hints: ['×1000。', '5×1000=5000。', '答案 5000 公克。', '答案是 5000。'],
      explain: '5 公斤＝5000 公克。',
      pitfall: 'unit'
    }),
    word({
      id: 'w2',
      story: '蘋果 850 公克，香蕉 1 公斤 20 公克。香蕉比蘋果重幾公克？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('香蕉比蘋果重幾公克', ['兩種一共', '香蕉幾公斤']),
      askOp: '怎麼比？',
      opOptions: choiceWhat('先換成公克再相減：1020−850', ['1−850', '20−850']),
      answer: '170', answers: ['170', '170公克', '香蕉重170', '香蕉重170公克'],
      hints: ['香蕉＝1020 公克。', '1020＞850，香蕉比較重。', '1020−850=170。', '答案是 170。'],
      explain: '香蕉重 170 公克。',
      pitfall: 'unit'
    }),
    word({
      id: 'w3',
      story: '書包本來重 2 公斤 300 公克，又放進 700 公克的書。現在一共幾公克？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('現在一共幾公克', ['書多重', '書包原來幾公斤']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('2×1000+300+700', ['2300−700', '2+300+700']),
      answer: '3000', answers: ['3000', '3,000', '3000公克', '3公斤'],
      hints: ['2 公斤＝2000 公克。', '2000+300+700=3000。', '剛好 3 公斤。', '答案是 3000。'],
      explain: '2000+300+700=3000 公克。',
      pitfall: 'unit'
    }),
    word({
      id: 'w4',
      story: '電子秤顯示 1320 公克。這是幾公斤幾公克？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('1320 公克是幾公斤幾公克', ['秤壞了嗎', '差幾公克']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('1320÷1000＝1餘320', ['1320÷100', '1320×1000']),
      answer: '1公斤320公克', answers: ['1公斤320公克', '1公斤320'],
      hints: ['÷1000 看商和餘數。', '商 1、餘 320。', '是 1 公斤 320 公克。', '答案是 1 公斤 320 公克。'],
      explain: '1320 公克＝1 公斤 320 公克。',
      pitfall: 'unit'
    }),
    word({
      id: 'w5',
      story: '西瓜 3 公斤，切掉 450 公克。還剩幾公克？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('還剩幾公克', ['切掉幾公斤', '原來幾公克']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('3000−450', ['3−450', '450−3']),
      answer: '2550', answers: ['2550', '2,550', '2550公克', '2公斤550公克'],
      hints: ['3 公斤＝3000 公克。', '3000−450=2550。', '也可以寫 2 公斤 550 公克。', '答案是 2550。'],
      explain: '3000−450=2550 公克。',
      pitfall: 'unit'
    }),
    word({
      id: 'w6',
      story: '小明體重 28 公斤，妹妹體重 25500 公克。誰比較重？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('誰比較重', ['兩人差多少', '一共多重']),
      askOp: '怎麼比？',
      opOptions: choiceWhat('先換成相同單位再比', ['數字大的就比較重', '不用換算']),
      answer: '小明', answers: ['小明', '小明重', '小明比較重'],
      hints: ['先換成相同單位。', '小明 28 公斤＝28000 公克。', '28000＞25500，小明較重。', '答案是小明。'],
      explain: '28 公斤＝28000 公克＞25500 公克，小明較重。',
      pitfall: 'unit'
    }),
    errorP({
      id: 'e1', title: '換算錯哪？', expression: '1 公斤 = ? 公克',
      correctAnswer: '1000',
      lines: [
        { text: '1 公斤＝1000 公克', ok: true },
        { text: '有人記成 1 公斤＝100 公克', ok: false, why: '公斤換公克是 ×1000，不是 ×100。' }
      ],
      wrongIndex: 1,
      why: '1 公斤＝1000 公克。'
    }),
    errorP({
      id: 'e2', title: '複合換算錯哪？', expression: '1050 公克 = ? 公斤 ? 公克',
      correctAnswer: '1公斤50公克',
      lines: [
        { text: '1050÷1000＝1 餘 50', ok: true },
        { text: '所以是 1 公斤 50 公克', ok: true },
        { text: '有人漏看中間的 0，做成 150 公克', ok: false, why: '1050＝1 公斤 50 公克；中間的 0 要保留。' }
      ],
      wrongIndex: 2,
      why: '1050 公克＝1 公斤 50 公克。'
    }),
    errorP({
      id: 'e3', title: '複合換算錯哪？', expression: '2 公斤 30 公克 = ? 公克',
      correctAnswer: '2030',
      lines: [
        { text: '2 公斤＝2000 公克', ok: true },
        { text: '再加 30 → 2030', ok: true },
        { text: '有人把數字黏成 230 公克', ok: false, why: '公斤位要先×1000；是 2000+30=2030，不是 230。' }
      ],
      wrongIndex: 2,
      why: '2 公斤 30 公克＝2030 公克。'
    }),
    errorP({
      id: 'e4', title: '比大小錯哪？', expression: '900 公克 和 1 公斤，誰較重？',
      correctAnswer: '1公斤',
      lines: [
        { text: '1 公斤＝1000 公克', ok: true },
        { text: '1000＞900，所以 1 公斤較重', ok: true },
        { text: '有人覺得 900 比較大就比較重', ok: false, why: '單位不同要先換算；900 公克小於 1 公斤。' }
      ],
      wrongIndex: 2,
      why: '1 公斤比較重。'
    })
  ]);
};
