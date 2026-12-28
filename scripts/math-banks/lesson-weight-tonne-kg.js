'use strict';

/**
 * 五年級下 — 重量大單位：公噸與公斤（N-5-13）
 * 1 公噸 = 1000 公斤
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m52-measure2', '公噸與公斤換算', '1 公噸＝1000 公斤', 'measure', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '1 公噸 = 幾公斤？', expression: '換算',
      answer: '1000', answers: ['1000', '1,000', '1000公斤'],
      hints: ['公噸比較大。', '1 公噸＝1000 公斤。', '記住：×1000。', '答案是 1000。'],
      pitfall: 'unit',
      companionAsk: '貨車載重、稻米產量常用公噸喔！'
    }),
    scaffold({
      id: 's2', prompt: '2.5 公噸 = 幾公斤？', expression: '2.5×1000',
      answer: '2500', answers: ['2500', '2,500', '2500公斤'],
      hints: ['1 公噸＝1000 公斤。', '2.5×1000=2500。', '答案 2500。', '答案是 2500。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's3', prompt: '3080 公斤 = 幾公噸幾公斤？', expression: '公斤→複合',
      answer: '3公噸80公斤', answers: ['3公噸80公斤', '3公噸80'],
      hints: ['3080÷1000＝3 餘 80。', '是 3 公噸 80 公斤。', '注意餘數是 80 不是 800。', '答案是 3 公噸 80 公斤。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's4', prompt: '4 公噸 50 公斤 = 幾公斤？', expression: '複合→公斤',
      answer: '4050', answers: ['4050', '4,050', '4050公斤'],
      hints: ['4 公噸＝4000 公斤。', '再加 50。', '4000+50=4050。', '答案是 4050。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's5', prompt: '7250 公斤 = 幾公噸幾公斤？', expression: '公斤→複合',
      answer: '7公噸250公斤', answers: ['7公噸250公斤', '7公噸250'],
      hints: ['7250÷1000＝7 餘 250。', '7 公噸 250 公斤。', '答案是 7 公噸 250 公斤。', '答案是 7 公噸 250 公斤。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's6', prompt: '0.6 公噸 = 幾公斤？', expression: '小數→公斤',
      answer: '600', answers: ['600', '600公斤'],
      hints: ['0.6×1000=600。', '答案 600。', '答案是 600。', '答案是 600。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's7', prompt: '3 公噸 8 公斤 = 幾公斤？', expression: '複合→公斤',
      answer: '3008', answers: ['3008', '3,008', '3008公斤'],
      hints: ['3×1000=3000。', '再加 8。', '3000+8=3008。', '答案是 3008。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's8', prompt: '5.2 公噸 = 幾公斤？', expression: '5.2×1000',
      answer: '5200', answers: ['5200', '5,200', '5200公斤'],
      hints: ['5.2×1000=5200。', '小數點往右移 3 位。', '答案 5200。', '答案是 5200。'],
      pitfall: 'unit'
    }),
    word({
      id: 'w1',
      story: '一台貨車滿載 8 公噸。換成公斤是多少？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('8 公噸等於幾公斤', ['車有幾台', '差幾公斤']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('8 × 1000', ['8 × 100', '8 × 10']),
      answer: '8000', answers: ['8000', '8,000', '8000公斤'],
      hints: ['×1000。', '8×1000=8000。', '答案 8000 公斤。', '答案是 8000。'],
      explain: '8 公噸＝8000 公斤。',
      pitfall: 'unit'
    }),
    word({
      id: 'w2',
      story: '農會收購稻穀 3 公噸 200 公斤，又送來 800 公斤。現在一共幾公斤？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('現在一共幾公斤', ['送來幾公噸', '原來幾公斤']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('3×1000+200+800', ['3200−800', '3+200+800']),
      answer: '4000', answers: ['4000', '4,000', '4000公斤', '4公噸'],
      hints: ['3 公噸＝3000 公斤。', '3000+200+800=4000。', '剛好 4 公噸。', '答案是 4000。'],
      explain: '3000+200+800=4000 公斤。',
      pitfall: 'unit'
    }),
    word({
      id: 'w3',
      story: '電梯限重 1.2 公噸。已經站了總重 950 公斤的人，還能再上幾公斤？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('還能再上幾公斤', ['電梯限重幾公噸', '已站幾公斤']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('1200−950', ['1.2−950', '950−1.2']),
      answer: '250', answers: ['250', '250公斤'],
      hints: ['1.2 公噸＝1200 公斤。', '1200−950=250。', '還能再上 250 公斤。', '答案是 250。'],
      explain: '1200−950=250 公斤。',
      pitfall: 'unit'
    }),
    word({
      id: 'w4',
      story: '甲卡車載 2.8 公噸，乙卡車載 2750 公斤。哪一台載比較重？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('哪一台載比較重', ['兩台一共', '差幾公斤']),
      askOp: '怎麼比？',
      opOptions: choiceWhat('先換成相同單位再比', ['小數比較大就比較重', '不用換算']),
      answer: '甲', answers: ['甲', '甲卡車', '甲比較重', '甲卡車比較重'],
      hints: ['甲 2.8 公噸＝2800 公斤。', '乙是 2750 公斤。', '2800＞2750，甲比較重。', '答案是甲。'],
      explain: '2800＞2750，甲卡車比較重。',
      pitfall: 'unit'
    }),
    word({
      id: 'w5',
      story: '砂石車卸下 4560 公斤砂石。這是幾公噸幾公斤？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('4560 公斤是幾公噸幾公斤', ['車多重', '差幾公斤']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('4560÷1000＝4餘560', ['4560÷100', '4560×1000']),
      answer: '4公噸560公斤', answers: ['4公噸560公斤', '4公噸560'],
      hints: ['÷1000 看商和餘數。', '商 4、餘 560。', '是 4 公噸 560 公斤。', '答案是 4 公噸 560 公斤。'],
      explain: '4560 公斤＝4 公噸 560 公斤。',
      pitfall: 'unit'
    }),
    word({
      id: 'w6',
      story: '倉庫存糧 6 公噸，運出 1.5 公噸後還剩幾公斤？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('還剩幾公斤', ['運出幾公噸', '原來幾公斤']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('(6−1.5)×1000', ['6−1.5', '6×1000−1.5']),
      answer: '4500', answers: ['4500', '4,500', '4500公斤', '4.5公噸'],
      hints: ['先算 6−1.5=4.5 公噸。', '4.5×1000=4500。', '答案 4500 公斤。', '答案是 4500。'],
      explain: '還剩 4.5 公噸＝4500 公斤。',
      pitfall: 'unit'
    }),
    errorP({
      id: 'e1', title: '換算錯哪？', expression: '1 公噸 = ? 公斤',
      correctAnswer: '1000',
      lines: [
        { text: '1 公噸＝1000 公斤', ok: true },
        { text: '有人記成 1 公噸＝100 公斤', ok: false, why: '公噸換公斤是 ×1000，不是 ×100。' }
      ],
      wrongIndex: 1,
      why: '1 公噸＝1000 公斤。'
    }),
    errorP({
      id: 'e2', title: '小數換算錯哪？', expression: '3080 公斤 = ? 公噸',
      correctAnswer: '3.08',
      lines: [
        { text: '公斤÷1000＝公噸', ok: true },
        { text: '3080÷1000=3.08', ok: true },
        { text: '有人寫成 30.8 或 0.308', ok: false, why: '小數點應移 3 位：3080→3.080，也就是 3.08。' }
      ],
      wrongIndex: 2,
      why: '3080 公斤＝3.08 公噸。'
    }),
    errorP({
      id: 'e3', title: '複合換算錯哪？', expression: '4 公噸 50 公斤 = ? 公斤',
      correctAnswer: '4050',
      lines: [
        { text: '4 公噸＝4000 公斤', ok: true },
        { text: '再加 50 → 4050', ok: true },
        { text: '有人寫成 450 或 40050', ok: false, why: '是 4000+50=4050；不要黏成 450，也不要多寫一個 0。' }
      ],
      wrongIndex: 2,
      why: '4 公噸 50 公斤＝4050 公斤。'
    }),
    errorP({
      id: 'e4', title: '比大小錯哪？', expression: '2.5 公噸 和 2400 公斤，誰較重？',
      correctAnswer: '2.5公噸',
      lines: [
        { text: '2.5 公噸＝2500 公斤', ok: true },
        { text: '2500＞2400，所以 2.5 公噸較重', ok: true },
        { text: '有人覺得 2400 數字比較大就比較重', ok: false, why: '單位不同要先換算；2400 公斤小於 2.5 公噸。' }
      ],
      wrongIndex: 2,
      why: '2.5 公噸比較重。'
    })
  ]);
};
