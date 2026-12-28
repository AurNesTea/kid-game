'use strict';

/**
 * 三年級上 — 容量換算：公升與毫升（N-3-15）
 * 1 公升 = 1000 毫升
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m31-measure2', '公升與毫升換算', '1 公升＝1000 毫升', 'measure', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '1 公升 = 幾毫升？', expression: '換算',
      answer: '1000', answers: ['1000', '1,000', '1000毫升'],
      hints: ['毫升比較小。', '1 公升＝1000 毫升。', '記住：×1000。', '答案是 1000。'],
      pitfall: 'unit',
      companionAsk: '鮮奶盒側面常寫 1000 毫升，就是 1 公升喔！'
    }),
    scaffold({
      id: 's2', prompt: '3 公升 = 幾毫升？', expression: '3×1000',
      answer: '3000', answers: ['3000', '3,000', '3000毫升'],
      hints: ['1 公升＝1000 毫升。', '3×1000=3000。', '答案 3000。', '答案是 3000。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's3', prompt: '5000 毫升 = 幾公升？', expression: '5000÷1000',
      answer: '5', answers: ['5', '5公升'],
      hints: ['毫升換成公升÷1000。', '5000÷1000=5。', '答案 5 公升。', '答案是 5。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's4', prompt: '2 公升 350 毫升 = 幾毫升？', expression: '複合→毫升',
      answer: '2350', answers: ['2350', '2,350', '2350毫升'],
      hints: ['2 公升＝2000 毫升。', '再加 350。', '2000+350=2350。', '答案是 2350。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's5', prompt: '4080 毫升 = 幾公升幾毫升？', expression: '毫升→複合',
      answer: '4公升80毫升', answers: ['4公升80毫升', '4公升80'],
      hints: ['4080÷1000＝4 餘 80。', '餘數是 80。不要漏看中間的 0 做成 480，也不要寫成 800。', '寫成 4 公升 80 毫升。', '答案是 4 公升 80 毫升。'],
      pitfall: 'unit',
      companionAsk: '4080 的中間 0 要留著；拿掉會變成 480！'
    }),
    scaffold({
      id: 's6', prompt: '250 毫升 = 幾公升幾毫升？', expression: '毫升→複合',
      answer: '0公升250毫升', answers: ['0公升250毫升', '0公升250', '250毫升'],
      hints: ['250＜1000，還不滿 1 公升。', '是 0 公升 250 毫升。', '也可以只寫 250 毫升。', '答案是 0 公升 250 毫升。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's7', prompt: '4 公升 80 毫升 = 幾毫升？', expression: '複合→毫升',
      answer: '4080', answers: ['4080', '4,080', '4080毫升'],
      hints: ['4×1000=4000。', '再加 80。', '4000+80=4080。', '答案是 4080。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's8', prompt: '1 公升 500 毫升 = 幾毫升？', expression: '複合→毫升',
      answer: '1500', answers: ['1500', '1,500', '1500毫升'],
      hints: ['1 公升＝1000 毫升。', '再加 500。', '1000+500=1500。', '答案是 1500。'],
      pitfall: 'unit'
    }),
    word({
      id: 'w1',
      story: '水壺裡有 1 公升 200 毫升的水，又倒入 800 毫升。現在一共幾毫升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('現在一共幾毫升', ['水壺多大', '倒入幾毫升']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('1×1000+200+800', ['1200−800', '1+200+800']),
      answer: '2000', answers: ['2000', '2,000', '2000毫升', '2公升'],
      hints: ['1 公升＝1000 毫升。', '1000+200+800=2000。', '剛好 2 公升。', '答案是 2000。'],
      explain: '1000+200+800=2000 毫升。',
      pitfall: 'unit'
    }),
    word({
      id: 'w2',
      story: '一瓶鮮奶標示 946 毫升。這是幾公升幾毫升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('946 毫升是幾公升幾毫升', ['鮮奶多重', '差幾毫升']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('946＜1000，是 0 公升 946 毫升', ['946×1000', '946÷100']),
      answer: '0公升946毫升', answers: ['0公升946毫升', '0公升946', '946毫升'],
      hints: ['946＜1000，還不滿 1 公升。', '是 0 公升 946 毫升。', '也可以只寫 946 毫升。', '答案是 0 公升 946 毫升。'],
      explain: '946 毫升＝0 公升 946 毫升。',
      pitfall: 'unit'
    }),
    word({
      id: 'w3',
      story: '果汁有 2 公升，小朋友喝掉 350 毫升。還剩幾毫升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('還剩幾毫升', ['喝掉幾公升', '原來幾毫升']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('2000−350', ['2−350', '350−2']),
      answer: '1650', answers: ['1650', '1,650', '1650毫升', '1公升650毫升'],
      hints: ['2 公升＝2000 毫升。', '2000−350=1650。', '也可以寫 1 公升 650 毫升。', '答案是 1650。'],
      explain: '2000−350=1650 毫升。',
      pitfall: 'unit'
    }),
    word({
      id: 'w4',
      story: '甲杯 1 公升 50 毫升，乙杯 900 毫升。甲杯比乙杯多幾毫升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('甲杯比乙杯多幾毫升', ['兩杯一共', '乙杯幾公升']),
      askOp: '怎麼比？',
      opOptions: choiceWhat('先換成毫升再相減：1050−900', ['1−900', '50−900']),
      answer: '150', answers: ['150', '150毫升', '甲多150', '甲杯多150毫升'],
      hints: ['甲＝1050 毫升。', '1050＞900，甲比較多。', '1050−900=150。', '答案是 150。'],
      explain: '甲多 150 毫升。',
      pitfall: 'unit'
    }),
    word({
      id: 'w5',
      story: '媽媽買了 3 公升的礦泉水。換成毫升是多少？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('3 公升等於幾毫升', ['買了幾瓶', '差幾毫升']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('3 × 1000', ['3 × 100', '3 × 10']),
      answer: '3000', answers: ['3000', '3,000', '3000毫升'],
      hints: ['×1000。', '3×1000=3000。', '答案 3000 毫升。', '答案是 3000。'],
      explain: '3 公升＝3000 毫升。',
      pitfall: 'unit'
    }),
    word({
      id: 'w6',
      story: '水桶裝了 2750 毫升的水。這是幾公升幾毫升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('2750 毫升是幾公升幾毫升', ['水桶多大', '差幾毫升']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('2750÷1000＝2餘750', ['2750÷100', '2750×1000']),
      answer: '2公升750毫升', answers: ['2公升750毫升', '2公升750'],
      hints: ['÷1000 看商和餘數。', '商 2、餘 750。', '是 2 公升 750 毫升。', '答案是 2 公升 750 毫升。'],
      explain: '2750 毫升＝2 公升 750 毫升。',
      pitfall: 'unit'
    }),
    errorP({
      id: 'e1', title: '換算錯哪？', expression: '1 公升 = ? 毫升',
      correctAnswer: '1000',
      lines: [
        { text: '1 公升＝1000 毫升', ok: true },
        { text: '有人記成 1 公升＝100 毫升', ok: false, why: '那是公尺換公分的倍率；公升換毫升是 1000。' }
      ],
      wrongIndex: 1,
      why: '1 公升＝1000 毫升。'
    }),
    errorP({
      id: 'e2', title: '複合換算錯哪？', expression: '4080 毫升 = ? 公升 ? 毫升',
      correctAnswer: '4公升80毫升',
      lines: [
        { text: '4080÷1000＝4 餘 80', ok: true },
        { text: '所以是 4 公升 80 毫升', ok: true },
        { text: '有人漏看中間的 0，做成 480 毫升', ok: false, why: '4080＝4 公升 80 毫升；中間的 0 不能拿掉。' }
      ],
      wrongIndex: 2,
      why: '4080 毫升＝4 公升 80 毫升。'
    }),
    errorP({
      id: 'e3', title: '複合換算錯哪？', expression: '3 公升 50 毫升 = ? 毫升',
      correctAnswer: '3050',
      lines: [
        { text: '3 公升＝3000 毫升', ok: true },
        { text: '再加 50 → 3050', ok: true },
        { text: '有人把數字黏成 350 毫升', ok: false, why: '公升位要先×1000；是 3000+50=3050，不是 350。' }
      ],
      wrongIndex: 2,
      why: '3 公升 50 毫升＝3050 毫升。'
    }),
    errorP({
      id: 'e4', title: '加減單位錯哪？', expression: '1 公升 − 200 毫升 = ? 毫升',
      correctAnswer: '800',
      lines: [
        { text: '先換成相同單位：1 公升＝1000 毫升', ok: true },
        { text: '1000−200=800', ok: true },
        { text: '有人用 1 直接減 200，得到不合理的結果', ok: false, why: '單位不同不能直接減；要先都換成毫升。' }
      ],
      wrongIndex: 2,
      why: '1000−200=800 毫升。'
    })
  ]);
};
