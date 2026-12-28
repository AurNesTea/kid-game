'use strict';

/**
 * 五年級上 — 時間的乘除計算（N-5-16）
 * 複名數時間 ×／÷ 整數，含 60／24 進位化聚。
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m51-measure2', '時間的乘除', '複名數 ×÷ 整數・化聚', 'measure', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '1 時 25 分 × 3 = 幾小時幾分？', expression: '時間×整數',
      answer: '4小時15分', answers: ['4小時15分', '4時15分', '4小時15分鐘'],
      hints: ['分：25×3=75 分＝1 時 15 分。', '時：1×3=3 時。', '3+1=4 時，再加 15 分。', '答案是 4 小時 15 分。'],
      pitfall: 'unit',
      companionAsk: '先乘再化聚，滿 60 分進 1 小時！'
    }),
    scaffold({
      id: 's2', prompt: '4 時 30 分 ÷ 3 = 幾小時幾分？', expression: '時間÷整數',
      answer: '1小時30分', answers: ['1小時30分', '1時30分', '1小時30分鐘'],
      hints: ['可先全部化成分：4×60+30=270 分。', '270÷3=90 分。', '90 分＝1 時 30 分。', '答案是 1 小時 30 分。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's3', prompt: '2 天 12 小時 ÷ 5 = 幾小時？', expression: '天小時計÷',
      answer: '12', answers: ['12', '12小時', '12時'],
      hints: ['2 天＝2×24=48 小時。', '48+12=60 小時。', '60÷5=12 小時。', '答案是 12。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's4', prompt: '40 分 × 4 = 幾小時幾分？', expression: '分×整數化聚',
      answer: '2小時40分', answers: ['2小時40分', '2時40分', '2小時40分鐘'],
      hints: ['40×4=160 分。', '160÷60＝2 餘 40。', '2 時 40 分。', '答案是 2 小時 40 分。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's5', prompt: '3 時 20 分 × 2 = 幾小時幾分？', expression: '時間×2',
      answer: '6小時40分', answers: ['6小時40分', '6時40分', '6小時40分鐘'],
      hints: ['20×2=40 分。', '3×2=6 時。', '6 時 40 分。', '答案是 6 小時 40 分。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's6', prompt: '5 時 ÷ 2 = 幾小時幾分？', expression: '整時÷',
      answer: '2小時30分', answers: ['2小時30分', '2時30分', '2小時30分鐘', '2.5小時'],
      hints: ['5 時＝300 分。', '300÷2=150 分。', '150＝2 時 30 分。', '答案是 2 小時 30 分。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's7', prompt: '1 日 6 時 × 2 = 幾日幾時？', expression: '日時×',
      answer: '2日12時', answers: ['2日12時', '2天12小時', '2日12小時'],
      hints: ['1×2=2 日。', '6×2=12 時。', '2 日 12 時。', '答案是 2 日 12 時。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's8', prompt: '2 時 10 分 × 6 = 幾小時幾分？', expression: '時間×6',
      answer: '13小時', answers: ['13小時', '13時', '13小時0分', '13時0分'],
      hints: ['10×6=60 分＝1 時。', '2×6=12 時。', '12+1=13 時。', '答案是 13 小時。'],
      pitfall: 'unit'
    }),
    word({
      id: 'w1',
      story: '小華每天練琴 1 時 25 分，連續練 3 天。一共練了幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('三天一共練多久', ['一天練多久', '練了幾天']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('1時25分 × 3，再化聚', ['1時25分 + 3', '只乘小時']),
      answer: '4小時15分', answers: ['4小時15分', '4時15分', '4小時15分鐘'],
      hints: ['25×3=75 分＝1 時 15 分。', '1×3=3 時。', '共 4 時 15 分。', '答案是 4 小時 15 分。'],
      explain: '1時25分×3＝4時15分。',
      pitfall: 'unit'
    }),
    word({
      id: 'w2',
      story: '馬拉松志工輪班，總值班 4 時 30 分，平均分給 3 人。每人值班幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每人幾小時幾分', ['總共多久', '有幾人']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('4時30分 ÷ 3', ['4時30分 × 3', '4÷3 忽略分']),
      answer: '1小時30分', answers: ['1小時30分', '1時30分', '1小時30分鐘'],
      hints: ['化成 270 分再÷3。', '270÷3=90 分。', '1 時 30 分。', '答案是 1 小時 30 分。'],
      explain: '4時30分÷3＝1時30分。',
      pitfall: 'unit'
    }),
    word({
      id: 'w3',
      story: '工廠製作 5 件模型共花 2 日 12 時。平均每件花幾小時？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('平均每件幾小時', ['一共幾件', '總共幾日']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('先化成小時再÷5', ['2÷5', '12÷5']),
      answer: '12', answers: ['12', '12小時', '12時'],
      hints: ['2 日＝48 時，加 12＝60 時。', '60÷5=12。', '每件 12 小時。', '答案是 12。'],
      explain: '2日12時÷5＝12時。',
      pitfall: 'unit'
    }),
    word({
      id: 'w4',
      story: '小明每次跑步 35 分，一週跑 4 次。一週跑步總時間是幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('一週總共幾小時幾分', ['一次幾分', '跑幾次']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('35×4 再化成時分', ['35+4', '35×7']),
      answer: '2小時20分', answers: ['2小時20分', '2時20分', '2小時20分鐘'],
      hints: ['35×4=140 分。', '140＝2 時 20 分。', '答案是 2 小時 20 分。', '答案是 2 小時 20 分。'],
      explain: '35×4=140 分＝2 時 20 分。',
      pitfall: 'unit'
    }),
    word({
      id: 'w5',
      story: '錄影總長 6 時，要剪成 4 段等長影片。每段幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('每段幾小時幾分', ['總長多久', '幾段']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('6時 ÷ 4', ['6時 × 4', '6−4']),
      answer: '1小時30分', answers: ['1小時30分', '1時30分', '1小時30分鐘'],
      hints: ['6 時＝360 分。', '360÷4=90 分。', '1 時 30 分。', '答案是 1 小時 30 分。'],
      explain: '6時÷4＝1時30分。',
      pitfall: 'unit'
    }),
    word({
      id: 'w6',
      story: '烘焙一爐需 50 分，連做 3 爐（中間不休息）。總共幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('三爐一共多久', ['一爐幾分', '做幾爐']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('50×3 再化聚', ['50+3', '50×60']),
      answer: '2小時30分', answers: ['2小時30分', '2時30分', '2小時30分鐘'],
      hints: ['50×3=150 分。', '150＝2 時 30 分。', '答案是 2 小時 30 分。', '答案是 2 小時 30 分。'],
      explain: '50×3=150 分＝2 時 30 分。',
      pitfall: 'unit'
    }),
    errorP({
      id: 'e1', title: '乘法化聚錯哪？', expression: '1時25分 × 3',
      correctAnswer: '4小時15分',
      lines: [
        { text: '25×3=75 分＝1時15分', ok: true },
        { text: '1×3=3 時，合計 4時15分', ok: true },
        { text: '有人做成 3時75分 或用 ×100 進位', ok: false, why: '75 分要化成 1時15分；進位用 60 不是 100。' }
      ],
      wrongIndex: 2,
      why: '1時25分×3＝4時15分。'
    }),
    errorP({
      id: 'e2', title: '除法錯哪？', expression: '4時30分 ÷ 3',
      correctAnswer: '1小時30分',
      lines: [
        { text: '化成 270 分再÷3＝90 分', ok: true },
        { text: '90 分＝1時30分', ok: true },
        { text: '有人做成 1時10分（把 30÷3 後忘記小時）', ok: false, why: '4÷3 不能只看整時；要先化成同一單位再除。' }
      ],
      wrongIndex: 2,
      why: '4時30分÷3＝1時30分。'
    }),
    errorP({
      id: 'e3', title: '日換時錯哪？', expression: '2日12時 ÷ 5',
      correctAnswer: '12小時',
      lines: [
        { text: '2日＝48時，加 12＝60時', ok: true },
        { text: '60÷5=12時', ok: true },
        { text: '有人做成 2日÷5 或用 1日＝100時', ok: false, why: '1 日＝24 小時，要先換成小時再除。' }
      ],
      wrongIndex: 2,
      why: '2日12時÷5＝12時。'
    }),
    errorP({
      id: 'e4', title: '只乘忘記化聚？', expression: '40分 × 4',
      correctAnswer: '2小時40分',
      lines: [
        { text: '40×4=160 分', ok: true },
        { text: '160÷60＝2餘40 → 2時40分', ok: true },
        { text: '有人停在 160 分或寫成 1時60分', ok: false, why: '滿 60 分要進位成小時；160 分＝2時40分。' }
      ],
      wrongIndex: 2,
      why: '40分×4＝2時40分。'
    })
  ]);
};
