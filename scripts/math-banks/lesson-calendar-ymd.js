'use strict';

/**
 * 二年級上 — 年、月、星期、日（N-2-14）
 * 一年 12 個月；大月 31／小月 30／二月 28 或 29；一星期 7 天；平年 365／閏年 366。
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m21-measure2', '年、月、星期、日', '日曆上的日子', 'measure', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '一年有幾個月？', expression: '年月',
      answer: '12', answers: ['12', '12個月', '十二'],
      hints: ['從一月數到十二月。', '一共 12 個月。', '答案是 12。', '答案是 12。'],
      pitfall: 'unit',
      companionAsk: '月曆翻一翻，數得到 12 個月喔！'
    }),
    scaffold({
      id: 's2', prompt: '一星期有幾天？', expression: '星期',
      answer: '7', answers: ['7', '7天', '七'],
      hints: ['星期一到星期日。', '一共 7 天。', '答案是 7。', '答案是 7。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's3', prompt: '平年一年有幾天？', expression: '平年',
      answer: '365', answers: ['365', '365天'],
      hints: ['平年沒有多出那一天。', '平年＝365 天。', '答案是 365。', '答案是 365。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's4', prompt: '閏年一年有幾天？', expression: '閏年',
      answer: '366', answers: ['366', '366天'],
      hints: ['閏年二月多 1 天。', '365+1=366。', '答案是 366。', '答案是 366。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's5', prompt: '大月有幾天？（例如一月、三月）', expression: '大月',
      answer: '31', answers: ['31', '31天'],
      hints: ['大月比較長。', '大月有 31 天。', '答案是 31。', '答案是 31。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's6', prompt: '小月有幾天？（例如四月、六月，不含二月）', expression: '小月',
      answer: '30', answers: ['30', '30天'],
      hints: ['小月比大月少 1 天。', '小月有 30 天。', '答案是 30。', '答案是 30。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's7', prompt: '平年的二月有幾天？', expression: '二月平年',
      answer: '28', answers: ['28', '28天'],
      hints: ['平年二月最短。', '平年二月＝28 天。', '答案是 28。', '答案是 28。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's8', prompt: '閏年的二月有幾天？', expression: '二月閏年',
      answer: '29', answers: ['29', '29天'],
      hints: ['閏年二月多一天。', '閏年二月＝29 天。', '答案是 29。', '答案是 29。'],
      pitfall: 'unit'
    }),
    word({
      id: 'w1',
      story: '小華從星期一出發旅遊，玩滿 7 天後回家。回家那天是星期幾？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('回家是星期幾', ['玩了幾天', '幾月出發']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('過完整一星期，回到同一天：星期一', ['變成星期日', '變成星期二']),
      answer: '星期一', answers: ['星期一', '周一', '禮拜一'],
      hints: ['一星期＝7 天。', '從星期一再過 7 天。', '又回到星期一。', '答案是星期一。'],
      explain: '過完整一星期，仍是星期一。',
      pitfall: 'unit'
    }),
    word({
      id: 'w2',
      story: '圖書館規定借書 14 天。小美星期三借書，到期日是星期幾？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('到期是星期幾', ['借了幾本', '圖書館幾點開門']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('14 天＝剛好 2 星期，還是星期三', ['變成星期五', '變成星期一']),
      answer: '星期三', answers: ['星期三', '周三', '禮拜三'],
      hints: ['14÷7=2，剛好兩星期。', '星期幾不變。', '還是星期三。', '答案是星期三。'],
      explain: '14 天＝2 星期，到期仍是星期三。',
      pitfall: 'unit'
    }),
    word({
      id: 'w3',
      story: '四月有 30 天。小明 4 月 28 日開始連休 5 天（含 28 日）。最後一天是幾月幾日？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('連休最後一天幾月幾日', ['四月有幾天', '休息幾天']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('28、29、30、再跨到 5 月 1、5 月 2', ['只算到 4 月 30', '5 月 5 日']),
      answer: '5月2日', answers: ['5月2日', '5/2', '五月二日', '5月2號'],
      hints: ['含 28 日共 5 天：28、29、30、1、2。', '四月只有 30 天。', '最後一天是 5 月 2 日。', '答案是 5 月 2 日。'],
      explain: '跨月後最後一天是 5 月 2 日。',
      pitfall: 'unit'
    }),
    word({
      id: 'w4',
      story: '今天是星期五。再過 3 天是星期幾？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('再過 3 天是星期幾', ['一星期幾天', '今天幾號']),
      askOp: '怎麼數？',
      opOptions: choiceWhat('五→六→日→一', ['五→六→日→二', '倒回去數']),
      answer: '星期一', answers: ['星期一', '周一', '禮拜一'],
      hints: ['星期五再過 1 天＝星期六。', '再過 2 天＝星期日。', '再過 3 天＝星期一。', '答案是星期一。'],
      explain: '星期五加 3 天是星期一。',
      pitfall: 'unit'
    }),
    word({
      id: 'w5',
      story: '媽媽說「大月有 31 天」。下列哪一個是大月？寫出月份數字（例如 1 或 7）。',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('哪一個月是大月', ['一年幾個月', '二月幾天']),
      askOp: '怎麼想？',
      opOptions: choiceWhat('一月、三、五、七、八、十、十二月是大月', ['四月是大月', '六月是大月']),
      answer: '7', answers: ['7', '1', '3', '5', '8', '10', '12', '七月', '一月', '三月', '五月', '八月', '十月', '十二月'],
      hints: ['大月：1、3、5、7、8、10、12。', '寫出其中一個數字即可。', '例如 7。', '答案例如 7。'],
      explain: '大月有 1、3、5、7、8、10、12 月。',
      pitfall: 'unit'
    }),
    word({
      id: 'w6',
      story: '平年 2 月有 28 天。從 2 月 26 日再過 5 天是幾月幾日？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('再過 5 天是幾月幾日', ['二月有幾天', '是不是閏年']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('26+5 會超過 28，進到 3 月', ['直接寫 2 月 31 日', '還在 2 月']),
      answer: '3月3日', answers: ['3月3日', '3/3', '三月三日', '3月3號'],
      hints: ['2 月只到 28 日。', '26 再到 28 是 2 天，還剩 3 天。', '3 月 1、2、3 日 → 3 月 3 日。', '答案是 3 月 3 日。'],
      explain: '平年二月只有 28 天，再過 5 天是 3 月 3 日。',
      pitfall: 'unit'
    }),
    errorP({
      id: 'e1', title: '二月天數錯哪？', expression: '平年二月有幾天？',
      correctAnswer: '28',
      lines: [
        { text: '平年二月＝28 天', ok: true },
        { text: '有人做成平年二月＝30 天', ok: false, why: '二月不是小月的 30 天；平年只有 28 天。' }
      ],
      wrongIndex: 1,
      why: '平年二月有 28 天。'
    }),
    errorP({
      id: 'e2', title: '星期推算錯哪？', expression: '星期三再過 7 天？',
      correctAnswer: '星期三',
      lines: [
        { text: '一星期＝7 天', ok: true },
        { text: '再過剛好一星期，星期幾不變', ok: true },
        { text: '有人做成星期四', ok: false, why: '過完整 7 天會回到同一天，不是下一天。' }
      ],
      wrongIndex: 2,
      why: '星期三再過 7 天還是星期三。'
    }),
    errorP({
      id: 'e3', title: '大月小月錯哪？', expression: '四月有幾天？',
      correctAnswer: '30',
      lines: [
        { text: '四月是小月，有 30 天', ok: true },
        { text: '有人記成四月＝31 天', ok: false, why: '四月、六、九、十一月是小月 30 天。' }
      ],
      wrongIndex: 1,
      why: '四月有 30 天。'
    }),
    errorP({
      id: 'e4', title: '平閏年錯哪？', expression: '閏年有幾天？',
      correctAnswer: '366',
      lines: [
        { text: '閏年二月多 1 天', ok: true },
        { text: '365+1=366', ok: true },
        { text: '有人做成閏年＝365 天', ok: false, why: '那是平年；閏年是 366 天。' }
      ],
      wrongIndex: 2,
      why: '閏年有 366 天。'
    })
  ]);
};
