'use strict';

/** 四年級下 — 垂直平行、圖形分類與長條／折線圖（S-4-5～8、D-4-1） */
module.exports = function (H) {
  var L = H.L, scaffold = H.scaffold, word = H.word, errorP = H.errorP, choiceWhat = H.choiceWhat;
  var F = require('./geo-figures');

  return L('m42-shape3', '垂直平行與長條折線圖', '垂直平行・三角形四邊形・讀圖', 'shape', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '圖中兩條線的關係是平行還是垂直？', expression: '線的關係',
      answer: '平行', answers: ['平行', '平行線'],
      hints: ['兩線延長也不相交。', '像鐵路雙軌。', '答案是平行。', '答案是平行。'],
      figureSvg: F.parallel(), pitfall: 'misread',
      companionAsk: '平行不相交；垂直相交成直角！'
    }),
    scaffold({
      id: 's2', prompt: '圖中兩條線相交成直角，關係是？', expression: '垂直辨識',
      answer: '垂直', answers: ['垂直'],
      hints: ['相交成直角。', '有小方塊記號。', '答案是垂直。', '答案是垂直。'],
      figureSvg: F.perpendicular(), pitfall: 'misread'
    }),
    scaffold({
      id: 's3', prompt: '三邊相等的三角形叫？', expression: '三角形分類',
      answer: '正三角形', answers: ['正三角形', '等邊三角形'],
      hints: ['三邊都一樣長。', '叫正三角形。', '答案是正三角形。', '答案是正三角形。'],
      figureSvg: F.triangleTypes(), pitfall: 'misread'
    }),
    scaffold({
      id: 's4', prompt: '有一個角是直角的三角形叫？', expression: '三角形分類',
      answer: '直角三角形', answers: ['直角三角形', '直角三角'],
      hints: ['看到直角記號。', '叫直角三角形。', '答案是直角三角形。', '答案是直角三角形。'],
      figureSvg: F.triangleTypes(), pitfall: 'misread'
    }),
    scaffold({
      id: 's5', prompt: '長條圖：星期二人數最多，是幾人？（圖上標示）', expression: '讀長條圖',
      answer: '8', answers: ['8', '8人'],
      hints: ['星期二的長條最高。', '標示是 8。', '答案是 8。', '答案是 8。'],
      figureSvg: F.barChart(), pitfall: 'misread'
    }),
    scaffold({
      id: 's6', prompt: '長條圖：星期一比星期三多幾人？', expression: '長條圖比較',
      answer: '1.5', answers: ['1.5', '1.5人', '3/2'],
      hints: ['星期一 6、星期三 4.5。', '6−4.5=1.5。', '答案是 1.5。', '答案是 1.5。'],
      figureSvg: F.barChart(), pitfall: 'misread'
    }),
    scaffold({
      id: 's7', prompt: '折線圖：從星期二到星期三，氣溫是上升還是下降？', expression: '折線趨勢',
      answer: '下降', answers: ['下降', '變低', '降低'],
      hints: ['看折線往哪走。', '二→三往下。', '是下降。', '答案是下降。'],
      figureSvg: F.lineChart(), pitfall: 'misread'
    }),
    scaffold({
      id: 's8', prompt: '只有一組對邊平行的四邊形叫？', expression: '四邊形分類',
      answer: '梯形', answers: ['梯形'],
      hints: ['一組對邊平行 → 梯形。', '兩組都平行是平行四邊形。', '答案是梯形。', '答案是梯形。'],
      pitfall: 'misread'
    }),
    word({
      id: 'w1',
      story: '兩張全等的三角形，對應邊一樣長。若一邊是 7 公分，對應邊是幾公分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('對應邊多長', ['周長', '面積']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('全等圖形對應邊相等', ['對應邊差 1', '對應邊加倍']),
      answer: '7', answers: ['7', '7公分'],
      hints: ['全等 → 對應邊等長。', '還是 7 公分。', '答案是 7。', '答案是 7。'],
      explain: '全等對應邊相等，仍是 7。', pitfall: 'misread'
    }),
    word({
      id: 'w2',
      story: '長條圖顯示一、二、三班級人數。哪一天人數最多？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('哪一天最多', ['一共幾人', '最少那天']),
      askOp: '怎麼看？',
      opOptions: choiceWhat('看最高的長條：星期二', ['看最低的', '三天一樣多']),
      answer: '星期二', answers: ['星期二', '週二', '二'],
      hints: ['最高長條是星期二。', '答案是星期二。', '答案是星期二。', '答案是星期二。'],
      figureSvg: F.barChart(), explain: '星期二最多。', pitfall: 'misread'
    }),
    word({
      id: 'w3',
      story: '折線圖：四天中最高溫大約在星期幾？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('最高溫在星期幾', ['最低溫', '平均溫']),
      askOp: '怎麼看？',
      opOptions: choiceWhat('折線最高點在星期四', ['在星期一', '在星期三']),
      answer: '星期四', answers: ['星期四', '週四', '四'],
      hints: ['最高點在右邊第四個。', '是星期四。', '答案是星期四。', '答案是星期四。'],
      figureSvg: F.lineChart(), explain: '星期四最高。', pitfall: 'misread'
    }),
    word({
      id: 'w4',
      story: '四邊都相等、對邊平行的四邊形，最精確的名稱是？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('圖形名稱', ['有幾條對稱軸', '面積']),
      askOp: '怎麼分類？',
      opOptions: choiceWhat('菱形（也是特殊平行四邊形）', ['只有梯形', '一定是正方形']),
      answer: '菱形', answers: ['菱形'],
      hints: ['四邊等長且對邊平行 → 菱形。', '若還有直角才是正方形。', '答案是菱形。', '答案是菱形。'],
      explain: '是菱形。', pitfall: 'misread'
    }),
    word({
      id: 'w5',
      story: '兩條線相交成直角。它們的關係是？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('線的關係', ['交點座標', '線有多長']),
      askOp: '怎麼判斷？',
      opOptions: choiceWhat('相交成直角 → 垂直', ['不相交 → 平行', '一定重合']),
      answer: '垂直', answers: ['垂直'],
      hints: ['直角相交就是垂直。', '答案是垂直。', '答案是垂直。', '答案是垂直。'],
      figureSvg: F.perpendicular(), explain: '垂直。', pitfall: 'misread'
    }),
    word({
      id: 'w6',
      story: '長條圖：一、二、三天人數合計多少？（一6、二8、三4.5）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('三天合計', ['平均', '最多那天']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('6+8+4.5', ['6×8×4.5', '8−6']),
      answer: '18.5', answers: ['18.5', '18.5人'],
      hints: ['6+8=14，14+4.5=18.5。', '答案是 18.5。', '答案是 18.5。', '答案是 18.5。'],
      figureSvg: F.barChart(), explain: '合計 18.5。', pitfall: 'misread'
    }),
    errorP({
      id: 'e1', title: '平行垂直搞混？', expression: '兩線不相交',
      correctAnswer: '平行',
      figureSvg: F.parallel(),
      lines: [
        { text: '不相交（同平面）→ 平行', ok: true },
        { text: '有人說一定是垂直', ok: false, why: '垂直是相交成直角；不相交才是平行。' }
      ],
      wrongIndex: 1, why: '是平行。'
    }),
    errorP({
      id: 'e2', title: '讀長條圖錯哪？', expression: '哪天最多',
      correctAnswer: '星期二',
      figureSvg: F.barChart(),
      lines: [
        { text: '最高長條是星期二（8）', ok: true },
        { text: '有人看星期一最高', ok: false, why: '星期一是 6，比星期二 8 矮。' }
      ],
      wrongIndex: 1, why: '星期二最多。'
    }),
    errorP({
      id: 'e3', title: '折線趨勢錯哪？', expression: '二到三的變化',
      correctAnswer: '下降',
      figureSvg: F.lineChart(),
      lines: [
        { text: '折線往下走就是下降', ok: true },
        { text: '有人說上升', ok: false, why: '星期二到星期三折線往下，是下降。' }
      ],
      wrongIndex: 1, why: '是下降。'
    }),
    errorP({
      id: 'e4', title: '四邊形分類錯哪？', expression: '一組對邊平行',
      correctAnswer: '梯形',
      lines: [
        { text: '恰有一組對邊平行 → 梯形', ok: true },
        { text: '有人叫做平行四邊形', ok: false, why: '平行四邊形要兩組對邊都平行。' }
      ],
      wrongIndex: 1, why: '是梯形。'
    })
  ]);
};
