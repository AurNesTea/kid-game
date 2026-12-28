'use strict';

/** 六年級上 — 放大縮小、扇形計算與圓形圖（S-6-1、S-6-3、D-6-1） */
module.exports = function (H) {
  var L = H.L, scaffold = H.scaffold, word = H.word, errorP = H.errorP, choiceWhat = H.choiceWhat;
  var F = require('./geo-figures');

  return L('m61-shape2', '放大縮小、扇形與圓形圖', '相似比・扇形・百分率讀圖', 'shape', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '原圖邊長 2，放大 2 倍後對應邊長？', expression: '放大圖',
      answer: '4', answers: ['4', '4公分'],
      hints: ['邊長×倍率。', '2×2=4。', '答案是 4。', '答案是 4。'],
      figureSvg: F.scaleFigs(), pitfall: 'place',
      companionAsk: '放大後角不變，邊長乘倍率；面積要乘倍率的平方！'
    }),
    scaffold({
      id: 's2', prompt: '放大 3 倍後，對應角會變成幾倍？', expression: '對應角',
      answer: '1', answers: ['1', '1倍', '不變', '一樣'],
      hints: ['放大縮小，角的大小不變。', '還是 1 倍（一樣大）。', '答案是 1。', '答案是 1。'],
      figureSvg: F.scaleFigs(), pitfall: 'misread'
    }),
    scaffold({
      id: 's3', prompt: '邊長放大 2 倍，面積變成幾倍？', expression: '面積平方倍',
      answer: '4', answers: ['4', '4倍'],
      hints: ['面積倍率＝邊長倍率²。', '2²=4。', '答案是 4。', '答案是 4。'],
      figureSvg: F.scaleFigs(), pitfall: 'place'
    }),
    scaffold({
      id: 's4', prompt: '半徑 10 的圓，圓心角 90° 的扇形弧長？（圓周率用 3.14）', expression: '扇形弧長',
      answer: '15.7', answers: ['15.7'],
      hints: ['弧長＝2×3.14×r×(圓心角/360)。', '2×3.14×10×(90/360)=62.8×0.25。', '＝15.7。', '答案是 15.7。'],
      figureSvg: F.sector(90), pitfall: 'place'
    }),
    scaffold({
      id: 's5', prompt: '半徑 10、圓心角 90° 的扇形面積？（圓周率用 3.14）', expression: '扇形面積',
      answer: '78.5', answers: ['78.5'],
      hints: ['面積＝3.14×r²×(圓心角/360)。', '3.14×100×0.25。', '＝78.5。', '答案是 78.5。'],
      figureSvg: F.sector(90), pitfall: 'place'
    }),
    scaffold({
      id: 's6', prompt: '圓形圖：佔 25% 的那一塊，在 40 人中是幾人？', expression: '圓形圖換算',
      answer: '10', answers: ['10', '10人'],
      hints: ['40×25%=10。', '答案是 10。', '答案是 10。', '答案是 10。'],
      figureSvg: F.pieChart(), pitfall: 'place',
      companionAsk: '圓形圖看的是「佔全部的幾％」再換成實際人數！'
    }),
    scaffold({
      id: 's7', prompt: '圓形圖中佔一半的那塊是百分之幾？', expression: '讀百分率',
      answer: '50', answers: ['50', '50%', '百分之50'],
      hints: ['一半就是 50%。', '答案是 50。', '答案是 50。', '答案是 50。'],
      figureSvg: F.pieChart(), pitfall: 'misread'
    }),
    scaffold({
      id: 's8', prompt: '原圖面積 9，縮小為邊長 1/3。新面積？', expression: '縮小面積',
      answer: '1', answers: ['1', '1平方單位'],
      hints: ['邊長×1/3，面積×1/9。', '9×(1/9)=1。', '答案是 1。', '答案是 1。'],
      figureSvg: F.scaleFigs(), pitfall: 'place'
    }),
    word({
      id: 'w1',
      story: '地圖上學校到公園 3 公分，實際長度是圖上的 20000 倍。實際大約幾公分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('實際距離幾公分', ['圖上幾公分', '比例尺寫法']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('3 × 20000', ['3 ÷ 20000', '3 + 20000']),
      answer: '60000', answers: ['60000', '60,000', '60000公分'],
      hints: ['邊長乘倍率。', '3×20000=60000。', '答案是 60000。', '答案是 60000。'],
      explain: '實際 60000 公分。', pitfall: 'place'
    }),
    word({
      id: 'w2',
      story: '半徑 7、圓心角 180° 的半圓弧長？（圓周率用 3.14）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('半圓弧長', ['直徑', '面積']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('半圓周＝3.14×半徑', ['3.14×半徑×半徑', '2×3.14×半徑']),
      answer: '21.98', answers: ['21.98', '22'],
      hints: ['半圓弧長＝3.14×半徑。', '3.14×7=21.98。', '答案是 21.98。', '答案是 21.98。'],
      figureSvg: F.sector(180), explain: '弧長 21.98。', pitfall: 'place'
    }),
    word({
      id: 'w3',
      story: '調查 40 人，喜歡蘋果的佔圓形圖 50%。有幾人喜歡蘋果？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('喜歡蘋果的人數', ['百分之多少', '總人數']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('40 × 50%', ['40 ÷ 50', '40 − 50']),
      answer: '20', answers: ['20', '20人'],
      hints: ['40×0.5=20。', '答案是 20。', '答案是 20。', '答案是 20。'],
      figureSvg: F.pieChart(), explain: '20 人。', pitfall: 'place'
    }),
    word({
      id: 'w4',
      story: '正方形邊長放大 4 倍。新面積是原面積的幾倍？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('面積變成幾倍', ['邊長幾倍', '周長幾倍']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('4²＝16 倍', ['4 倍', '8 倍']),
      answer: '16', answers: ['16', '16倍'],
      hints: ['面積倍率＝邊長倍率的平方。', '4×4=16。', '答案是 16。', '答案是 16。'],
      figureSvg: F.scaleFigs(), explain: '面積變 16 倍。', pitfall: 'place'
    }),
    word({
      id: 'w5',
      story: '圓形圖一區 25%，總人數 40。這區幾人？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('該區人數', ['百分比', '其他區']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('40 × 25%', ['40 ÷ 25', '25 − 40']),
      answer: '10', answers: ['10', '10人'],
      hints: ['40×0.25=10。', '答案是 10。', '答案是 10。', '答案是 10。'],
      figureSvg: F.pieChart(), explain: '10 人。', pitfall: 'place'
    }),
    word({
      id: 'w6',
      story: '扇形半徑 10、圓心角 36°。佔整圓幾分之幾？（寫成最簡 a/b）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('佔整圓幾分之幾', ['弧長', '面積']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('36/360 約成 1/10', ['36/180', '10/36']),
      answer: '1/10', answers: ['1/10', '⅒', '1／10'],
      hints: ['36÷36 / 360÷36。', '得 1/10。', '答案是 1/10。', '答案是 1/10。'],
      figureSvg: F.sector(36), explain: '佔 1/10。', pitfall: 'place'
    })
  ].concat([
    errorP({
      id: 'e1', title: '面積倍率錯哪？', expression: '邊長×2 → 面積？',
      correctAnswer: '4倍',
      figureSvg: F.scaleFigs(),
      lines: [
        { text: '面積倍率＝邊長倍率²', ok: true },
        { text: '2²=4', ok: true },
        { text: '有人做成面積也只變 2 倍', ok: false, why: '面積要乘平方倍，不是與邊長同倍。' }
      ],
      wrongIndex: 2, why: '面積變 4 倍。'
    }),
    errorP({
      id: 'e2', title: '對應角錯哪？', expression: '放大後的角',
      correctAnswer: '不變',
      figureSvg: F.scaleFigs(),
      lines: [
        { text: '放大縮小，對應角相等（不變）', ok: true },
        { text: '有人把角也乘上倍率', ok: false, why: '角不變；變的是邊長。' }
      ],
      wrongIndex: 1, why: '對應角不變。'
    }),
    errorP({
      id: 'e3', title: '扇形弧長錯哪？', expression: 'r=10，90°，圓周率 3.14',
      correctAnswer: '15.7',
      figureSvg: F.sector(90),
      lines: [
        { text: '弧長＝2×3.14×r×(90/360)', ok: true },
        { text: '＝62.8×1/4=15.7', ok: true },
        { text: '有人做成整圓周 62.8', ok: false, why: '扇形只要圓心角那一段，不是整圈。' }
      ],
      wrongIndex: 2, why: '弧長 15.7。'
    }),
    errorP({
      id: 'e4', title: '圓形圖換算錯哪？', expression: '40人的 25%',
      correctAnswer: '10',
      figureSvg: F.pieChart(),
      lines: [
        { text: '40×25%=10', ok: true },
        { text: '有人做成 40÷25=1.6', ok: false, why: '百分率要×0.25（或÷4），不是÷25。' }
      ],
      wrongIndex: 1, why: '是 10 人。'
    })
  ]));
};
