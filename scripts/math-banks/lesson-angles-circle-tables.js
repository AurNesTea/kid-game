'use strict';

/** 三年級上 — 角、圓與表格報讀（S-3-1、S-3-3、D-3-1） */
module.exports = function (H) {
  var L = H.L, scaffold = H.scaffold, word = H.word, errorP = H.errorP, choiceWhat = H.choiceWhat;
  var F = require('./geo-figures');

  return L('m31-shape2', '角、圓與表格報讀', '直角銳角鈍角・半徑直徑・讀表', 'shape', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '圖中這個角是直角、銳角還是鈍角？', expression: '角的種類',
      answer: '直角', answers: ['直角'],
      hints: ['直角像書本的角。', '剛好 90 度。', '圖中有小方塊記號。', '答案是直角。'],
      figureSvg: F.angleRight(), pitfall: 'misread',
      companionAsk: '角的大小跟邊畫多長無關喔！'
    }),
    scaffold({
      id: 's2', prompt: '圖中這個角比較尖，是什麼角？', expression: '銳角辨識',
      answer: '銳角', answers: ['銳角'],
      hints: ['比直角小的是銳角。', '看起來比較尖。', '答案是銳角。', '答案是銳角。'],
      figureSvg: F.angleAcute(), pitfall: 'misread'
    }),
    scaffold({
      id: 's3', prompt: '圖中這個角比較張開，是什麼角？', expression: '鈍角辨識',
      answer: '鈍角', answers: ['鈍角'],
      hints: ['比直角大、比平角小。', '看起來比較「張開」。', '答案是鈍角。', '答案是鈍角。'],
      figureSvg: F.angleObtuse(), pitfall: 'misread'
    }),
    scaffold({
      id: 's4', prompt: '半徑是 5 公分，直徑是幾公分？', expression: '直徑＝半徑×2',
      answer: '10', answers: ['10', '10公分'],
      hints: ['直徑＝半徑×2。', '5×2=10。', '答案是 10。', '答案是 10。'],
      figureSvg: F.circleRD(), pitfall: 'unit',
      companionAsk: '直徑會穿過圓心，是半徑的 2 倍！'
    }),
    scaffold({
      id: 's5', prompt: '直徑 14 公分，半徑是幾公分？', expression: '半徑＝直徑÷2',
      answer: '7', answers: ['7', '7公分'],
      hints: ['半徑＝直徑÷2。', '14÷2=7。', '答案是 7。', '答案是 7。'],
      figureSvg: F.circleRD(), pitfall: 'unit'
    }),
    scaffold({
      id: 's6', prompt: '價目表：果汁幾元？', expression: '讀表',
      answer: '25', answers: ['25', '25元'],
      hints: ['找到「果汁」那一列。', '單價是 25。', '答案是 25。', '答案是 25。'],
      figureHtml: F.priceTable(), pitfall: 'misread'
    }),
    scaffold({
      id: 's7', prompt: '價目表：買麵包和牛奶一共幾元？', expression: '讀表加減',
      answer: '50', answers: ['50', '50元'],
      hints: ['麵包 18、牛奶 32。', '18+32=50。', '答案是 50。', '答案是 50。'],
      figureHtml: F.priceTable(), pitfall: 'misread'
    }),
    scaffold({
      id: 's8', prompt: '課表：星期二第二節是什麼課？', expression: '讀二維表',
      answer: '體育', answers: ['體育'],
      hints: ['先找「二」那一列。', '再看第二節。', '是體育。', '答案是體育。'],
      figureHtml: F.classTable(), pitfall: 'misread'
    }),
    word({
      id: 'w1',
      story: '小華畫了兩個角，邊長不一樣，但都是直角。邊比較長的那個角比較大嗎？回答「是」或「否」',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('邊長會不會讓直角變大', ['直角幾度', '邊有多長']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('角的大小與邊長無關', ['邊越長角越大', '邊越短角越大']),
      answer: '否', answers: ['否', '不是', '不會', 'no'],
      hints: ['角比的是張開程度。', '跟邊畫多長無關。', '兩個都是直角一樣大。', '答案是否。'],
      figureSvg: F.angleRight(), explain: '角的大小與邊長無關。', pitfall: 'misread'
    }),
    word({
      id: 'w2',
      story: '圓的半徑 8 公分。直徑是幾公分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('直徑幾公分', ['圓周多長', '圓心在哪']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('8 × 2', ['8 ÷ 2', '8 + 2']),
      answer: '16', answers: ['16', '16公分'],
      hints: ['直徑＝半徑×2。', '8×2=16。', '答案是 16。', '答案是 16。'],
      figureSvg: F.circleRD(), explain: '直徑 16 公分。', pitfall: 'unit'
    }),
    word({
      id: 'w3',
      story: '依價目表，小明帶 40 元，只買果汁夠嗎？回答「夠」或「不夠」',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('40 元夠不夠買果汁', ['果汁幾元', '還能買什麼']),
      askOp: '怎麼比？',
      opOptions: choiceWhat('果汁 25 元，40＞25 夠', ['40＜25 不夠', '不用看表']),
      answer: '夠', answers: ['夠', '可以', 'yes'],
      hints: ['表上果汁 25 元。', '40＞25。', '夠。', '答案是夠。'],
      figureHtml: F.priceTable(), explain: '40 元夠買 25 元果汁。', pitfall: 'misread'
    }),
    word({
      id: 'w4',
      story: '課表：星期一第一節是什麼課？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('星期一第一節科目', ['星期二第一節', '有幾節課']),
      askOp: '怎麼查？',
      opOptions: choiceWhat('看「一」列與「第一節」欄交叉', ['只看第一列', '隨便猜']),
      answer: '國語', answers: ['國語', '國文'],
      hints: ['星期一列。', '第一節欄。', '是國語。', '答案是國語。'],
      figureHtml: F.classTable(), explain: '星期一第一節是國語。', pitfall: 'misread'
    }),
    word({
      id: 'w5',
      story: '一個角比直角小一點。這是什麼角？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('這是什麼角', ['直角幾度', '邊多長']),
      askOp: '怎麼分類？',
      opOptions: choiceWhat('比直角小 → 銳角', ['比直角大 → 鈍角', '一定是直角']),
      answer: '銳角', answers: ['銳角'],
      hints: ['小於 90 度是銳角。', '答案是銳角。', '答案是銳角。', '答案是銳角。'],
      figureSvg: F.angleAcute(), explain: '比直角小是銳角。', pitfall: 'misread'
    }),
    word({
      id: 'w6',
      story: '圓的直徑 20 公分，從圓心到圓周的距離是幾公分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('半徑幾公分', ['直徑幾公分', '圓周長']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('20 ÷ 2', ['20 × 2', '20 − 2']),
      answer: '10', answers: ['10', '10公分'],
      hints: ['那就是半徑。', '20÷2=10。', '答案是 10。', '答案是 10。'],
      figureSvg: F.circleRD(), explain: '半徑 10 公分。', pitfall: 'unit'
    }),
    errorP({
      id: 'e1', title: '角與邊長錯哪？', expression: '兩個直角邊長不同',
      correctAnswer: '一樣大',
      figureSvg: F.angleRight(),
      lines: [
        { text: '角的大小看張開程度，不看邊長', ok: true },
        { text: '兩個直角一樣大', ok: true },
        { text: '有人覺得邊比較長角就比較大', ok: false, why: '邊長不影響角度大小。' }
      ],
      wrongIndex: 2, why: '直角都是 90 度，與邊長無關。'
    }),
    errorP({
      id: 'e2', title: '半徑直徑錯哪？', expression: '半徑 5 → 直徑？',
      correctAnswer: '10',
      figureSvg: F.circleRD(),
      lines: [
        { text: '直徑＝半徑×2', ok: true },
        { text: '5×2=10', ok: true },
        { text: '有人做成 5÷2=2.5', ok: false, why: '求直徑要用×2，不是÷2。' }
      ],
      wrongIndex: 2, why: '直徑是 10。'
    }),
    errorP({
      id: 'e3', title: '讀表錯哪？', expression: '果汁單價',
      correctAnswer: '25',
      figureHtml: F.priceTable(),
      lines: [
        { text: '在表中找「果汁」列', ok: true },
        { text: '單價是 25', ok: true },
        { text: '有人看成麵包 18', ok: false, why: '看錯列了；果汁是 25。' }
      ],
      wrongIndex: 2, why: '果汁 25 元。'
    }),
    errorP({
      id: 'e4', title: '角分類錯哪？', expression: '比直角大一點的角',
      correctAnswer: '鈍角',
      figureSvg: F.angleObtuse(),
      lines: [
        { text: '大於直角、小於平角 → 鈍角', ok: true },
        { text: '有人叫做銳角', ok: false, why: '銳角比直角小；比直角大的是鈍角。' }
      ],
      wrongIndex: 1, why: '是鈍角。'
    })
  ]);
};
