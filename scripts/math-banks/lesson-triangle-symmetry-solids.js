'use strict';

/** 五年級下 — 三角形內角和、線對稱與柱體錐體（S-5-1、S-5-3、S-5-4、S-5-7） */
module.exports = function (H) {
  var L = H.L, scaffold = H.scaffold, word = H.word, errorP = H.errorP, choiceWhat = H.choiceWhat;
  var F = require('./geo-figures');

  return L('m52-shape3', '三角形內角、對稱與柱錐', '內角和180°・對稱軸・柱錐面數', 'shape', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '三角形兩內角 50°、60°，第三角是幾度？', expression: '內角和180°',
      answer: '70', answers: ['70', '70度', '70°'],
      hints: ['三內角和＝180°。', '180−50−60=70。', '答案是 70。', '答案是 70。'],
      figureSvg: F.triangleAngles(), pitfall: 'place',
      companionAsk: '三角形內角加起來一定是 180 度！'
    }),
    scaffold({
      id: 's2', prompt: '邊長 3、4、8 能圍成三角形嗎？回答「能」或「不能」', expression: '兩邊和＞第三邊',
      answer: '不能', answers: ['不能', '否', '不行', 'no'],
      hints: ['3+4=7，7＜8。', '兩邊和要大於第三邊。', '不能圍成。', '答案是不能。'],
      pitfall: 'misread'
    }),
    scaffold({
      id: 's3', prompt: '邊長 5、5、6 能圍成三角形嗎？回答「能」或「不能」', expression: '兩邊和＞第三邊',
      answer: '能', answers: ['能', '可以', '是', 'yes'],
      hints: ['5+5＞6，5+6＞5。', '可以圍成。', '答案是能。', '答案是能。'],
      pitfall: 'misread'
    }),
    scaffold({
      id: 's4', prompt: '圓的 1/4 是扇形，圓心角是幾度？', expression: '扇形圓心角',
      answer: '90', answers: ['90', '90度', '90°'],
      hints: ['整圓 360°。', '1/4×360=90。', '答案是 90。', '答案是 90。'],
      figureSvg: F.sector(90), pitfall: 'place'
    }),
    scaffold({
      id: 's5', prompt: '圖中正三角形（等邊）有幾條對稱軸？', expression: '線對稱',
      answer: '3', answers: ['3', '3條'],
      hints: ['正三角形每個頂角都可對折。', '有 3 條對稱軸。', '答案是 3。', '答案是 3。'],
      figureSvg: F.symmetry(), pitfall: 'misread',
      companionAsk: '對折後兩邊完全重合，摺痕就是對稱軸！'
    }),
    scaffold({
      id: 's6', prompt: '三角柱有幾個面？', expression: '柱體面數',
      answer: '5', answers: ['5', '5個'],
      hints: ['兩個三角形底＋三個長方形側。', '2+3=5。', '答案是 5。', '答案是 5。'],
      figureSvg: F.prism(), pitfall: 'misread'
    }),
    scaffold({
      id: 's7', prompt: '三角錐有幾個頂點？', expression: '錐體頂點',
      answer: '4', answers: ['4', '4個'],
      hints: ['底三個頂點＋上方一個頂點。', '共 4 個。', '答案是 4。', '答案是 4。'],
      pitfall: 'misread'
    }),
    scaffold({
      id: 's8', prompt: '圓柱有幾個平面？', expression: '圓柱的面',
      answer: '2', answers: ['2', '2個'],
      hints: ['上下兩個圓是平面。', '側面是曲面不算平面。', '答案是 2。', '答案是 2。'],
      pitfall: 'misread'
    }),
    word({
      id: 'w1',
      story: '三角形一個內角 90°，另一個 35°。第三個角幾度？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('第三角幾度', ['是不是直角三角形', '邊多長']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('180−90−35', ['90+35', '90−35']),
      answer: '55', answers: ['55', '55度', '55°'],
      hints: ['內角和 180。', '180−90−35=55。', '答案是 55。', '答案是 55。'],
      explain: '第三角 55°。', pitfall: 'place'
    }),
    word({
      id: 'w2',
      story: '扇形是整圓的 1/6。圓心角幾度？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('圓心角幾度', ['弧長', '半徑']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('360÷6', ['180÷6', '90÷6']),
      answer: '60', answers: ['60', '60度', '60°'],
      hints: ['1/6×360=60。', '答案是 60。', '答案是 60。', '答案是 60。'],
      figureSvg: F.sector(60), explain: '圓心角 60°。', pitfall: 'place'
    }),
    word({
      id: 'w3',
      story: '正方形有幾條對稱軸？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('對稱軸有幾條', ['有幾個直角', '邊長']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('兩條對角線＋兩條中線＝4', ['只有 2 條', '有 8 條']),
      answer: '4', answers: ['4', '4條'],
      hints: ['橫、直各一，對角各一。', '共 4 條。', '答案是 4。', '答案是 4。'],
      explain: '正方形有 4 條對稱軸。', pitfall: 'misread'
    }),
    word({
      id: 'w4',
      story: '四角柱（長方體）有幾個頂點？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('頂點個數', ['面數', '邊數']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('上下各 4 個 → 8', ['6 個', '4 個']),
      answer: '8', answers: ['8', '8個'],
      hints: ['長方體像紙箱。', '8 個角＝8 頂點。', '答案是 8。', '答案是 8。'],
      explain: '四角柱有 8 個頂點。', pitfall: 'misread'
    }),
    word({
      id: 'w5',
      story: '圓錐有幾個頂點？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('頂點個數', ['幾個平面', '高多少']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('只有尖端 1 個頂點', ['2 個', '0 個']),
      answer: '1', answers: ['1', '1個'],
      hints: ['圓錐尖尖的那一點。', '只有 1 個頂點。', '答案是 1。', '答案是 1。'],
      explain: '圓錐有 1 個頂點。', pitfall: 'misread'
    }),
    word({
      id: 'w6',
      story: '想用長度 2、3、10 的三根棒組三角形。可以嗎？回答「可以」或「不行」',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('能不能組成三角形', ['周長多少', '面積多少']),
      askOp: '怎麼判斷？',
      opOptions: choiceWhat('2+3=5＜10，不行', ['可以，任意三邊都行', '10 最大所以一定可以']),
      answer: '不行', answers: ['不行', '不能', '否', 'no'],
      hints: ['兩邊和要大於第三邊。', '2+3＜10。', '不行。', '答案是不行。'],
      explain: '不能組成三角形。', pitfall: 'misread'
    }),
    errorP({
      id: 'e1', title: '內角和錯哪？', expression: '50°+60°+? =180°',
      correctAnswer: '70',
      figureSvg: F.triangleAngles(),
      lines: [
        { text: '三內角和 180°', ok: true },
        { text: '180−50−60=70', ok: true },
        { text: '有人做成 180−50−60=80 或用 360', ok: false, why: '三角形是 180 不是 360；50+60=110，180−110=70。' }
      ],
      wrongIndex: 2, why: '第三角 70°。'
    }),
    errorP({
      id: 'e2', title: '兩邊和錯哪？', expression: '3、4、8',
      correctAnswer: '不能',
      lines: [
        { text: '要檢查較短兩邊和是否＞最長邊', ok: true },
        { text: '3+4=7＜8，不能', ok: true },
        { text: '有人覺得有三條邊就能圍', ok: false, why: '兩邊和小於第三邊會圍不起來。' }
      ],
      wrongIndex: 2, why: '不能圍成三角形。'
    }),
    errorP({
      id: 'e3', title: '圓柱面數錯哪？', expression: '圓柱有幾個平面',
      correctAnswer: '2',
      lines: [
        { text: '上下兩個圓面是平面', ok: true },
        { text: '側面是曲面', ok: true },
        { text: '有人算成 3 個平面', ok: false, why: '曲面不算平面；平面只有 2 個。' }
      ],
      wrongIndex: 2, why: '圓柱有 2 個平面。'
    }),
    errorP({
      id: 'e4', title: '扇形圓心角錯哪？', expression: '1/4 圓',
      correctAnswer: '90',
      figureSvg: F.sector(90),
      lines: [
        { text: '整圓 360°，1/4 → 90°', ok: true },
        { text: '有人做成 45° 或 180°', ok: false, why: '四分之一圓的圓心角是 90°。' }
      ],
      wrongIndex: 1, why: '圓心角 90°。'
    })
  ]);
};
