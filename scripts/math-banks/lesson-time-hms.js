'use strict';

/**
 * 三年級下 — 時間單位換算與加減（N-3-17）
 * 1 日 = 24 小時；1 小時 = 60 分鐘；1 分鐘 = 60 秒（60 進位，勿用 100）。
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m32-measure3', '時分秒換算與加減', '1 時＝60 分・60 進位', 'measure', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '1 小時 = 幾分鐘？', expression: '換算',
      answer: '60', answers: ['60', '60分', '60分鐘'],
      hints: ['時針走一格，分針走一圈。', '1 小時＝60 分鐘。', '記住：×60，不是 ×100。', '答案是 60。'],
      pitfall: 'unit',
      companionAsk: '時間是 60 進位喔，不要用 100！'
    }),
    scaffold({
      id: 's2', prompt: '1 分鐘 = 幾秒？', expression: '換算',
      answer: '60', answers: ['60', '60秒'],
      hints: ['1 分鐘＝60 秒。', '也是 ×60。', '答案是 60。', '答案是 60。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's3', prompt: '1 日 = 幾小時？', expression: '換算',
      answer: '24', answers: ['24', '24小時', '24時'],
      hints: ['一天從半夜到半夜。', '1 日＝24 小時。', '答案是 24。', '答案是 24。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's4', prompt: '2 小時 15 分 = 幾分鐘？', expression: '複合→分',
      answer: '135', answers: ['135', '135分', '135分鐘'],
      hints: ['2 小時＝2×60=120 分。', '再加 15。', '120+15=135。', '答案是 135。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's5', prompt: '150 秒 = 幾分幾秒？', expression: '秒→複合',
      answer: '2分30秒', answers: ['2分30秒', '2分鐘30秒', '2分30'],
      hints: ['150÷60＝2 餘 30。', '2 分又 30 秒。', '答案是 2 分 30 秒。', '答案是 2 分 30 秒。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's6', prompt: '3 小時 = 幾分鐘？', expression: '3×60',
      answer: '180', answers: ['180', '180分', '180分鐘'],
      hints: ['×60。', '3×60=180。', '答案 180。', '答案是 180。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's7', prompt: '90 分 = 幾小時幾分？', expression: '分→複合',
      answer: '1小時30分', answers: ['1小時30分', '1時30分', '1小時30分鐘'],
      hints: ['90÷60＝1 餘 30。', '1 小時 30 分。', '答案是 1 小時 30 分。', '答案是 1 小時 30 分。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's8', prompt: '1 小時 20 分 + 50 分 = 幾小時幾分？', expression: '時間加法進位',
      answer: '2小時10分', answers: ['2小時10分', '2時10分', '2小時10分鐘'],
      hints: ['20+50=70 分。', '70 分＝1 小時 10 分。', '1+1=2 小時，再加 10 分。', '答案是 2 小時 10 分。'],
      pitfall: 'unit'
    }),
    word({
      id: 'w1',
      story: '做功課花了 1 小時 40 分，又休息 35 分。一共經過幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('一共幾小時幾分', ['休息幾分', '功課幾分']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('40+35=75 分→進位成 1 時 15 分，再加 1 時', ['直接 1+35', '用 100 進位']),
      answer: '2小時15分', answers: ['2小時15分', '2時15分', '2小時15分鐘'],
      hints: ['分先加：40+35=75。', '75=1 時 15 分。', '1+1=2 時，得 2 時 15 分。', '答案是 2 小時 15 分。'],
      explain: '1 時 40 分 + 35 分＝2 時 15 分。',
      pitfall: 'unit'
    }),
    word({
      id: 'w2',
      story: '影片長 2 小時 10 分，小華已看 45 分。還剩幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('還剩幾小時幾分', ['影片多長', '已看幾分']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('10 分不夠減，向小時借 60 分再減', ['2−45', '用 100 借位']),
      answer: '1小時25分', answers: ['1小時25分', '1時25分', '1小時25分鐘'],
      hints: ['10 分＜45 分，向 2 時借 1 時＝60 分。', '變成 1 時 70 分。', '70−45=25，得 1 時 25 分。', '答案是 1 小時 25 分。'],
      explain: '2 時 10 分 − 45 分＝1 時 25 分。',
      pitfall: 'unit'
    }),
    word({
      id: 'w3',
      story: '跑步熱身 90 秒。這是幾分幾秒？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('90 秒是幾分幾秒', ['跑多遠', '休息幾秒']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('90÷60＝1餘30', ['90÷100', '90×60']),
      answer: '1分30秒', answers: ['1分30秒', '1分鐘30秒', '1分30'],
      hints: ['÷60。', '商 1、餘 30。', '1 分 30 秒。', '答案是 1 分 30 秒。'],
      explain: '90 秒＝1 分 30 秒。',
      pitfall: 'unit'
    }),
    word({
      id: 'w4',
      story: '媽媽煮湯用了 1 小時 5 分，又再煮 55 分。一共幾分鐘？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('一共幾分鐘', ['煮了幾次', '差幾分']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('先合成再換成分：1×60+5+55', ['1+5+55', '用 ×100']),
      answer: '120', answers: ['120', '120分', '120分鐘', '2小時'],
      hints: ['1 時＝60 分。', '60+5+55=120。', '剛好 2 小時。', '答案是 120。'],
      explain: '60+5+55=120 分鐘。',
      pitfall: 'unit'
    }),
    word({
      id: 'w5',
      story: '一節課 40 分，兩節連堂中間休息 10 分。從第一節上課到第二節下課共幾分鐘？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('一共幾分鐘', ['一節幾分', '休息幾分']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('40+10+40', ['40+40', '40×2−10']),
      answer: '90', answers: ['90', '90分', '90分鐘', '1小時30分'],
      hints: ['兩節課＋中間休息。', '40+10+40=90。', '答案 90 分鐘。', '答案是 90。'],
      explain: '40+10+40=90 分鐘。',
      pitfall: 'unit'
    }),
    word({
      id: 'w6',
      story: '計時器顯示 200 秒。換成幾分幾秒？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('200 秒是幾分幾秒', ['計時器壞了嗎', '差幾秒']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('200÷60＝3餘20', ['200÷100', '200×60']),
      answer: '3分20秒', answers: ['3分20秒', '3分鐘20秒', '3分20'],
      hints: ['÷60。', '3×60=180，餘 20。', '3 分 20 秒。', '答案是 3 分 20 秒。'],
      explain: '200 秒＝3 分 20 秒。',
      pitfall: 'unit'
    }),
    errorP({
      id: 'e1', title: '進位錯哪？', expression: '1 小時 = ? 分鐘',
      correctAnswer: '60',
      lines: [
        { text: '1 小時＝60 分鐘', ok: true },
        { text: '有人做成 1 小時＝100 分鐘', ok: false, why: '時間是 60 進位，不是十進位的 100。' }
      ],
      wrongIndex: 1,
      why: '1 小時＝60 分鐘。'
    }),
    errorP({
      id: 'e2', title: '複合換算錯哪？', expression: '2 小時 15 分 = ? 分',
      correctAnswer: '135',
      lines: [
        { text: '2×60=120', ok: true },
        { text: '120+15=135', ok: true },
        { text: '有人做成 2×100+15=215', ok: false, why: '小時換分鐘要用 ×60，不是 ×100。' }
      ],
      wrongIndex: 2,
      why: '2 小時 15 分＝135 分。'
    }),
    errorP({
      id: 'e3', title: '減法借位錯哪？', expression: '2 時 10 分 − 40 分',
      correctAnswer: '1小時30分',
      lines: [
        { text: '10 分不夠減，向小時借 1 時＝60 分', ok: true },
        { text: '變成 1 時 70 分，70−40=30 → 1 時 30 分', ok: true },
        { text: '有人借成 100 分，算成 1 時 110 分−40', ok: false, why: '時間借位是借 60，變成 1 時 70 分；不是借 100 變成 1 時 110 分。' }
      ],
      wrongIndex: 2,
      why: '2 時 10 分 − 40 分＝1 時 30 分。'
    }),
    errorP({
      id: 'e4', title: '秒換分錯哪？', expression: '150 秒 = ? 分 ? 秒',
      correctAnswer: '2分30秒',
      lines: [
        { text: '150÷60＝2 餘 30', ok: true },
        { text: '所以是 2 分 30 秒', ok: true },
        { text: '有人÷100 寫成 1 分 50 秒', ok: false, why: '秒換分要÷60，不是÷100。' }
      ],
      wrongIndex: 2,
      why: '150 秒＝2 分 30 秒。'
    })
  ]);
};
