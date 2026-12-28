'use strict';

/**
 * 四年級下 — 24 小時制與跨午／跨日時間計算（N-4-13）
 */
module.exports = function (H) {
  var L = H.L;
  var scaffold = H.scaffold;
  var word = H.word;
  var errorP = H.errorP;
  var choiceWhat = H.choiceWhat;

  return L('m42-measure1', '24小時制與跨日時間', '上午下午 ↔ 24小時・經過多久', 'measure', ['scaffold', 'word', 'error'], [
    scaffold({
      id: 's1', prompt: '下午 2 點用 24 小時制怎麼寫？（寫成 14:00 或 14）', expression: '12↔24',
      answer: '14:00', answers: ['14:00', '14', '14點', '14時', '1400'],
      hints: ['下午要把小時加 12。', '2+12=14。', '寫成 14:00。', '答案是 14:00。'],
      pitfall: 'unit',
      companionAsk: '火車時刻表常用 24 小時制喔！'
    }),
    scaffold({
      id: 's2', prompt: '晚上 9 點 30 分用 24 小時制？（寫成 21:30）', expression: '12↔24',
      answer: '21:30', answers: ['21:30', '21時30分', '2130'],
      hints: ['晚上＝下午之後，+12。', '9+12=21。', '21:30。', '答案是 21:30。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's3', prompt: '24 小時制 07:15 是上午還是下午？（寫「上午」或「下午」）', expression: '24→12',
      answer: '上午', answers: ['上午', '早上', '早晨'],
      hints: ['小於 12:00 多半是上午。', '07:15 在中午以前。', '答案是上午。', '答案是上午。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's4', prompt: '16:40 用上午／下午制怎麼說？（寫成下午4:40）', expression: '24→12',
      answer: '下午4:40', answers: ['下午4:40', '下午4點40分', '下午四點四十分', '下午4時40分'],
      hints: ['16−12=4。', '是下午 4:40。', '答案是下午4:40。', '答案是下午4:40。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's5', prompt: '上午 9:30 到下午 2:15，經過幾小時幾分？', expression: '跨午經過',
      answer: '4小時45分', answers: ['4小時45分', '4時45分', '4小時45分鐘'],
      hints: ['先到中午 12:00：9:30→12:00＝2 時 30 分。', '再 12:00→14:15＝2 時 15 分。', '2時30分+2時15分＝4時45分。', '答案是 4 小時 45 分。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's6', prompt: '晚上 10:30 到隔天早上 6:45，經過幾小時幾分？', expression: '跨日經過',
      answer: '8小時15分', answers: ['8小時15分', '8時15分', '8小時15分鐘'],
      hints: ['先到午夜：22:30→24:00＝1 時 30 分。', '再 0:00→6:45＝6 時 45 分。', '1時30分+6時45分＝8時15分。', '答案是 8 小時 15 分。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's7', prompt: '中午 12:00 用 24 小時制怎麼寫？', expression: '正午',
      answer: '12:00', answers: ['12:00', '12時', '12點', '中午12:00', '1200'],
      hints: ['中午 12 點在 24 小時制仍是 12:00。', '不要加成 24:00（那是午夜）。', '答案是 12:00。', '答案是 12:00。'],
      pitfall: 'unit'
    }),
    scaffold({
      id: 's8', prompt: '午夜 12 點用 24 小時制通常寫成？', expression: '午夜',
      answer: '00:00', answers: ['00:00', '0:00', '0時', '00時'],
      hints: ['一天從 00:00 開始。', '24:00 多半表示當天結束，午夜常用 00:00。', '答案是 00:00。', '答案是 00:00。'],
      pitfall: 'unit'
    }),
    word({
      id: 'w1',
      story: '高鐵時刻表：列車 09:20 發車，13:05 到達。路上花幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('行駛幾小時幾分', ['幾點發車', '票價多少']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('13:05−09:20', ['13:05+09:20', '只減小時']),
      answer: '3小時45分', answers: ['3小時45分', '3時45分', '3小時45分鐘'],
      hints: ['05 分不夠減 20 分，向小時借 60 分。', '12:65−09:20。', '3 時 45 分。', '答案是 3 小時 45 分。'],
      explain: '13:05−09:20＝3 時 45 分。',
      pitfall: 'unit'
    }),
    word({
      id: 'w2',
      story: '電影 19:40 開演，片長 1 小時 55 分。幾點結束？（24 小時制）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('結束時刻', ['片長多久', '幾點開演']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('19:40+1時55分', ['19:40−1時55分', '只加 55 分']),
      answer: '21:35', answers: ['21:35', '21時35分', '晚上9:35', '晚上9點35分'],
      hints: ['40+55=95 分＝1 時 35 分。', '19+1+1=21 時。', '21:35。', '答案是 21:35。'],
      explain: '19:40+1時55分＝21:35。',
      pitfall: 'unit'
    }),
    word({
      id: 'w3',
      story: '小華晚上 10:15 睡覺，隔天早上 6:30 起床。他睡了幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('睡了幾小時幾分', ['幾點睡覺', '幾點起床']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('先算到午夜再加早上時段', ['6:30−10:15 直接減', '只用小時相減']),
      answer: '8小時15分', answers: ['8小時15分', '8時15分', '8小時15分鐘'],
      hints: ['22:15→24:00＝1 時 45 分。', '0:00→6:30＝6 時 30 分。', '共 8 時 15 分。', '答案是 8 小時 15 分。'],
      explain: '跨日睡眠共 8 時 15 分。',
      pitfall: 'unit'
    }),
    word({
      id: 'w4',
      story: '活動上午 9:00 開始，下午 3:30 結束。全程幾小時幾分？',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('全程幾小時幾分', ['幾點開始', '幾點結束']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('先換成 24 小時制再相減：15:30−09:00', ['3:30−9:00', '9+3']),
      answer: '6小時30分', answers: ['6小時30分', '6時30分', '6小時30分鐘'],
      hints: ['下午 3:30＝15:30。', '15:30−09:00＝6 時 30 分。', '答案是 6 小時 30 分。', '答案是 6 小時 30 分。'],
      explain: '15:30−09:00＝6 時 30 分。',
      pitfall: 'unit'
    }),
    word({
      id: 'w5',
      story: '火車 23:50 出發，行駛 40 分後到達。到達是隔天幾點幾分？（24 小時制）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('到達時刻', ['行駛多久', '出發幾點']),
      askOp: '怎麼算？',
      opOptions: choiceWhat('23:50+40分會跨日到 00:30', ['24:30', '23:90']),
      answer: '00:30', answers: ['00:30', '0:30', '0時30分', '凌晨0:30', '半夜12:30'],
      hints: ['50+40=90 分＝1 時 30 分。', '23+1=24 → 變成隔天 00:30。', '答案是 00:30。', '答案是 00:30。'],
      explain: '23:50+40分＝隔天 00:30。',
      pitfall: 'unit'
    }),
    word({
      id: 'w6',
      story: '下午 1 點用 24 小時制寫成多少？（寫 13:00）',
      askWhat: '求什麼？',
      whatOptions: choiceWhat('24 小時制時刻', ['是上午嗎', '過了幾小時']),
      askOp: '怎麼換？',
      opOptions: choiceWhat('1+12=13', ['1+24', '保持 1:00']),
      answer: '13:00', answers: ['13:00', '13', '13點', '13時', '1300'],
      hints: ['下午加 12。', '1+12=13。', '13:00。', '答案是 13:00。'],
      explain: '下午 1 點＝13:00。',
      pitfall: 'unit'
    }),
    errorP({
      id: 'e1', title: '24小時制錯哪？', expression: '下午 3 點 = ?',
      correctAnswer: '15:00',
      lines: [
        { text: '下午要 +12：3+12=15', ok: true },
        { text: '寫成 15:00', ok: true },
        { text: '有人寫成 3:00 或 27:00', ok: false, why: '下午 3 點是 15:00，不是維持 3，也不能加 24。' }
      ],
      wrongIndex: 2,
      why: '下午 3 點＝15:00。'
    }),
    errorP({
      id: 'e2', title: '跨午計算錯哪？', expression: '上午 9:30 到下午 2:15',
      correctAnswer: '4小時45分',
      lines: [
        { text: '可先算到 12:00，再算到 14:15', ok: true },
        { text: '2時30分+2時15分＝4時45分', ok: true },
        { text: '有人做成 2:15−9:30 得負的或只減小時', ok: false, why: '跨過中午不能直接用下午時刻減上午時刻，要分段或先統一進位。' }
      ],
      wrongIndex: 2,
      why: '經過 4 小時 45 分。'
    }),
    errorP({
      id: 'e3', title: '跨日計算錯哪？', expression: '22:30 到隔天 06:45',
      correctAnswer: '8小時15分',
      lines: [
        { text: '先 22:30→24:00＝1時30分', ok: true },
        { text: '再 0:00→6:45＝6時45分，合計 8時15分', ok: true },
        { text: '有人做成 6:45−22:30', ok: false, why: '跨午夜不能直接後減前；要拆成兩段相加。' }
      ],
      wrongIndex: 2,
      why: '經過 8 小時 15 分。'
    }),
    errorP({
      id: 'e4', title: '正午午夜搞混哪？', expression: '中午 12 點的 24 小時制',
      correctAnswer: '12:00',
      lines: [
        { text: '中午是 12:00', ok: true },
        { text: '有人寫成 00:00 或 24:00', ok: false, why: '00:00／24:00 是午夜；中午仍是 12:00。' }
      ],
      wrongIndex: 1,
      why: '中午 12 點＝12:00。'
    })
  ]);
};
