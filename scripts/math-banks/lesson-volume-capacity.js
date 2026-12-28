'use strict';

/**
 * 五年級上 — 體積與容積換算（N-5-14、N-5-15）
 * 1 立方公尺 = 1,000,000 立方公分
 * 1 立方公分 = 1 毫升
 * 1000 立方公分 = 1 公升
 * 1 立方公尺 = 1000 公升（1 度水）
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m51-measure1', '體積與容積換算', '立方公尺・立方公分・公升', 'measure', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '1 立方公分 = 幾毫升？', expression: '換算',
      answer: '1', answers: ['1', '1毫升'],
      hints: ['1 立方公分的水剛好是 1 毫升。', '體積和容量可以對應。', '答案是 1。', '答案是 1。'],
      pitfall: 'unit',
      companionAsk: '想像一個邊長 1 公分的小正方體，裝滿水就是 1 毫升！'
    }),
    scaffold({
      id: 's2', prompt: '1000 立方公分 = 幾公升？', expression: '換算',
      answer: '1', answers: ['1', '1公升'],
      hints: ['1000 毫升＝1 公升。', '1 立方公分＝1 毫升。', '所以 1000 立方公分＝1 公升。', '答案是 1。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's3', prompt: '1 立方公尺 = 幾立方公分？', expression: '換算',
      answer: '1000000', answers: ['1000000', '1,000,000', '1000000立方公分'],
      hints: ['1 公尺＝100 公分。', '體積倍率是 100×100×100。', '100×100×100=1000000。', '答案是 1000000。'],
      pitfall: 'unit',
      companionAsk: '很多人會誤記成 100 或 1000，要記住是一百萬！'
    }),
    scaffold({
      id: 's4', prompt: '1 立方公尺 = 幾公升？', expression: '換算',
      answer: '1000', answers: ['1000', '1,000', '1000公升'],
      hints: ['1 立方公尺＝1000000 立方公分。', '再÷1000 變成公升。', '1000000÷1000=1000。', '答案是 1000。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's5', prompt: '1 立方公尺的水 = 幾度水？', expression: '換算',
      answer: '1', answers: ['1', '1度', '1度水'],
      hints: ['生活上，1 立方公尺的水叫 1 度水。', '也等於 1000 公升。', '答案是 1。', '答案是 1。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's6', prompt: '2500 立方公分 = 幾公升？', expression: '2500÷1000',
      answer: '2.5', answers: ['2.5', '2.5公升'],
      hints: ['1000 立方公分＝1 公升。', '2500÷1000=2.5。', '答案 2.5 公升。', '答案是 2.5。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's7', prompt: '3 公升 = 幾立方公分？', expression: '3×1000',
      answer: '3000', answers: ['3000', '3,000', '3000立方公分'],
      hints: ['1 公升＝1000 立方公分。', '3×1000=3000。', '答案 3000。', '答案是 3000。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's8', prompt: '0.5 立方公尺 = 幾公升？', expression: '0.5×1000',
      answer: '500', answers: ['500', '500公升'],
      hints: ['1 立方公尺＝1000 公升。', '0.5×1000=500。', '答案 500。', '答案是 500。'],
      pitfall: 'unit'
    }),
    word({
      id: 'w1',
      story: '長方體水箱長 50 公分、寬 20 公分、高 10 公分。裝滿水是幾公升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('裝滿幾公升', ['底面積', '高多少']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('先算體積再÷1000', ['只算長×寬', '50+20+10']),
      answer: '10', answers: ['10', '10公升'],
      hints: ['體積＝50×20×10=10000 立方公分。', '10000÷1000=10 公升。', '答案 10。', '答案是 10。'],
      explain: '10000 立方公分＝10 公升。',
      pitfall: 'unit'
    }),
    word({
      id: 'w2',
      story: '泳池大約 2 立方公尺的水。這是幾度水？合幾公升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('幾度水、幾公升', ['泳池多長', '水深多少']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('2 立方公尺＝2 度＝2000 公升', ['2×100', '2×10']),
      answer: '2000', answers: ['2000', '2,000', '2000公升', '2度', '2度水'],
      hints: ['1 立方公尺＝1 度水＝1000 公升。', '2 立方公尺＝2 度＝2000 公升。', '若問公升，答案是 2000。', '答案是 2000。'],
      explain: '2 立方公尺＝2000 公升＝2 度水。',
      pitfall: 'unit'
    }),
    word({
      id: 'w3',
      story: '果汁盒長 10 公分、寬 5 公分、高 20 公分。容積是幾毫升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('容積幾毫升', ['表面積', '盒有多重']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('10×5×20（立方公分＝毫升）', ['10+5+20', '10×5']),
      answer: '1000', answers: ['1000', '1,000', '1000毫升', '1公升'],
      hints: ['長×寬×高＝1000 立方公分。', '1 立方公分＝1 毫升。', '剛好 1000 毫升＝1 公升。', '答案是 1000。'],
      explain: '10×5×20=1000 毫升。',
      pitfall: 'unit'
    }),
    word({
      id: 'w4',
      story: '水塔容量 3.5 立方公尺。滿水位大約是幾公升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('3.5 立方公尺等於幾公升', ['水塔多高', '差幾公升']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('3.5 × 1000', ['3.5 × 100', '3.5 × 10']),
      answer: '3500', answers: ['3500', '3,500', '3500公升'],
      hints: ['1 立方公尺＝1000 公升。', '3.5×1000=3500。', '答案 3500。', '答案是 3500。'],
      explain: '3.5 立方公尺＝3500 公升。',
      pitfall: 'unit'
    }),
    word({
      id: 'w5',
      story: '魚缸裡有水 8000 立方公分。這是幾公升？還差多少公升才滿 12 公升？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('現有幾公升，還差幾公升', ['魚缸多大', '水深多少']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('8000÷1000=8，再 12−8', ['8000−12', '12×1000']),
      answer: '4', answers: ['4', '4公升', '還差4', '還差4公升'],
      hints: ['8000 立方公分＝8 公升。', '還要到 12 公升。', '12−8=4。', '答案是 4。'],
      explain: '還差 4 公升。',
      pitfall: 'unit'
    }),
    word({
      id: 'w6',
      story: '一個正方體容器邊長 1 公尺。裝滿水後，水費單上大約算幾度水？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('幾度水', ['邊長幾公分', '表面積']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('1 立方公尺＝1 度水', ['1 立方公尺＝100 度', '1 立方公尺＝10 度']),
      answer: '1', answers: ['1', '1度', '1度水'],
      hints: ['邊長 1 公尺的正方體體積＝1 立方公尺。', '1 立方公尺的水＝1 度水。', '答案是 1。', '答案是 1。'],
      explain: '1 立方公尺＝1 度水。',
      pitfall: 'unit'
    }),
    errorP({
      id: 'e1', title: '立方公尺換算錯哪？', expression: '1 立方公尺 = ? 立方公分',
      correctAnswer: '1000000',
      lines: [
        { text: '1 公尺＝100 公分，體積要乘三次', ok: true },
        { text: '100×100×100=1000000', ok: true },
        { text: '有人做成 100 或 1000', ok: false, why: '長度×100，體積要×100³＝1000000，不是 100 或 1000。' }
      ],
      wrongIndex: 2,
      why: '1 立方公尺＝1000000 立方公分。'
    }),
    errorP({
      id: 'e2', title: '公升換算錯哪？', expression: '1 立方公尺 = ? 公升',
      correctAnswer: '1000',
      lines: [
        { text: '1 立方公尺＝1000000 立方公分', ok: true },
        { text: '1000 立方公分＝1 公升，所以÷1000 得 1000 公升', ok: true },
        { text: '有人做成 1 立方公尺＝100 公升', ok: false, why: '正確是 1000 公升，也就是 1 度水。' }
      ],
      wrongIndex: 2,
      why: '1 立方公尺＝1000 公升。'
    }),
    errorP({
      id: 'e3', title: '容器容積錯哪？', expression: '長20寬10高5（公分）裝滿幾毫升？',
      correctAnswer: '1000',
      lines: [
        { text: '體積＝20×10×5=1000 立方公分', ok: true },
        { text: '1 立方公分＝1 毫升，所以是 1000 毫升', ok: true },
        { text: '有人只算 20×10=200', ok: false, why: '容積要長×寬×高，漏乘高就不對。' }
      ],
      wrongIndex: 2,
      why: '20×10×5=1000 毫升。'
    }),
    errorP({
      id: 'e4', title: '度水觀念錯哪？', expression: '2 立方公尺的水 = ? 度',
      correctAnswer: '2',
      lines: [
        { text: '1 立方公尺＝1 度水', ok: true },
        { text: '所以 2 立方公尺＝2 度', ok: true },
        { text: '有人做成 2 立方公尺＝2000 度', ok: false, why: '把公升數 2000 誤當成度數了；度數等於立方公尺數。' }
      ],
      wrongIndex: 2,
      why: '2 立方公尺＝2 度水。'
    })
  ]);
};
