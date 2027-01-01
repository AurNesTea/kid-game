/* 國小自然群島 — 自然科：選擇、是非破迷思、填空與圖解；hub／航線殼層見 subject.js */
(function () {
  'use strict';

  var DATA = window.SCIENCE_ISLES_DATA;
  if (!window.IslesSubject) {
    document.body.innerHTML = '<p style="padding:2rem">載入失敗：缺少 subject.js。</p>';
    return;
  }

  function renderGradeNotice(ctx) {
    var box = document.getElementById('science-grade-notice');
    if (!box || !ctx || !ctx.C || !ctx.UI || !ctx.P) return;
    var C = ctx.C, P = ctx.P, UI = ctx.UI;
    var focus = UI.resolvePlayerFocus ? UI.resolvePlayerFocus(0) : { grade: 0, name: '' };
    if (focus.grade === 1 || focus.grade === 2) {
      var gLabel = C.GRADE_LABEL[focus.grade] + '年級';
      var who = focus.name ? (C.escapeHtml(focus.name) + '（' + gLabel + '）') : (gLabel + '的小探險家');
      box.innerHTML =
        '<div class="sci-notice-buddy">' + P.companionSvg('sprout', { size: 58, mood: 'happy' }) + '</div>' +
        '<div class="sci-notice-body">' +
          '<strong>嗨，' + who + '！自然課從三年級開始喔</strong>' +
          '<p>一、二年級在學校是生活課程，自然科學從三年級開始。不會鎖住你，歡迎隨時先挑戰三年級！</p>' +
        '</div>' +
        '<div class="sci-notice-action"><a class="btn primary" href="3-1/index.html">先挑戰三年級 →</a></div>';
      box.hidden = false;
    } else {
      box.hidden = true;
      box.innerHTML = '';
    }
  }

  function sciencePlay(api) {
    var C = api.C;
    var $ = api.$, $$ = api.$$, shuffle = C.shuffle;
    var escapeHtml = api.escapeHtml, escapeAttr = api.escapeAttr;
    var el = api.el;
    var resultHtml = api.resultHtml, bindResult = api.bindResult, awardModeStar = api.awardModeStar;

    /** Trusted static lesson markup only (authored in science banks). */
    function figureBlock(p) {
      if (!p) return '';
      var raw = p.figureSvg || p.figureHtml || '';
      if (!raw) return '';
      raw = String(raw);
      if (/<script|on\w+\s*=|javascript:/i.test(raw)) return '';
      return '<div class="math-figure">' + raw + '</div>';
    }

    function badgesHtml(p) {
      var out = [];
      if (p.misconception) out.push('<span class="sci-badge sci-badge-myth">🔍 迷思大挑戰</span>');
      if (p.safety) out.push('<span class="sci-badge sci-badge-safety">🛡️ 安全實驗</span>');
      return out.length ? '<div class="sci-badges">' + out.join('') + '</div>' : '';
    }

    function explainHtml(p) {
      var text = (p && p.explain) || '觀察生活現象，再多想一想原理喔！';
      var safety = p && p.safety
        ? '<p class="sci-safety-tip">🛡️ 安全提醒：' + escapeHtml(p.safety) + '</p>'
        : '';
      return '<div class="sci-explain">' +
        '<strong>💡 小博士解說</strong>' +
        '<p>' + escapeHtml(text) + '</p>' +
        safety +
      '</div>';
    }

    function showNextButton(slot, isLast, onNext) {
      if (!slot) return;
      slot.innerHTML = '<div class="sci-next-row"><button type="button" class="btn primary" id="sci-next">' +
        (isLast ? '看結果 →' : '下一題 →') + '</button></div>';
      var btn = $('#sci-next', slot);
      if (btn) {
        btn.onclick = onNext;
        btn.focus();
      }
    }

    // ---- 選擇題 ----
    function runChoice(lesson, pool) {
      var list = shuffle(pool);
      var i = 0, correct = 0, locked = false;

      function finish() {
        var pass = list.length > 0 && (correct / list.length) >= 0.6;
        if (pass) awardModeStar(lesson.id, 'choice');
        el.chBody.innerHTML = resultHtml(
          pass,
          pass ? '觀察力超強！' : '再多看一次解說會更懂！',
          '答對 ' + correct + ' / ' + list.length + (pass ? ' · 已記下這顆 ★' : '')
        );
        bindResult(lesson, 'choice');
      }

      function render() {
        if (i >= list.length) return finish();
        locked = false;
        var p = list[i];
        var opts = shuffle((p.options || []).slice());
        el.chBody.innerHTML =
          '<div class="progress-bar" aria-hidden="true"><span style="width:' + (i / list.length) * 100 + '%"></span></div>' +
          '<div class="q-card sci-card">' +
            '<p class="q-sub">選擇題 · 第 ' + (i + 1) + ' / ' + list.length + ' 題</p>' +
            badgesHtml(p) +
            '<p class="sci-prompt">' + escapeHtml(p.prompt) + '</p>' +
            figureBlock(p) +
            '<div class="sci-choices" role="group" aria-label="選項">' +
              opts.map(function (opt) {
                return '<button type="button" class="choice" data-choice="' + escapeAttr(opt) + '">' + escapeHtml(opt) + '</button>';
              }).join('') +
            '</div>' +
            '<p class="feedback" id="fb" aria-live="polite"></p>' +
            '<div id="explain-slot"></div>' +
            '<div id="next-slot"></div>' +
          '</div>';

        el.chBody.onclick = function (e) {
          var btn = e.target.closest('.choice');
          if (!btn || btn.disabled || locked) return;
          locked = true;
          var chosen = btn.dataset.choice;
          var ok = chosen === p.answer;
          $$('.choice', el.chBody).forEach(function (c) {
            c.disabled = true;
            if (c.dataset.choice === p.answer) c.classList.add('correct');
            else if (c === btn && !ok) c.classList.add('wrong');
            else c.classList.add('dim');
          });
          var fb = $('#fb', el.chBody);
          if (ok) {
            correct++;
            fb.textContent = '答對了！你很會動腦思考！';
            fb.className = 'feedback ok';
          } else {
            fb.textContent = '正確答案是「' + p.answer + '」，一起看看為什麼！';
            fb.className = 'feedback no';
          }
          $('#explain-slot', el.chBody).innerHTML = explainHtml(p);
          showNextButton($('#next-slot', el.chBody), i + 1 >= list.length, function () {
            i++;
            render();
          });
        };
      }
      render();
    }

    // ---- 是非破迷思 ----
    function runTF(lesson, pool) {
      var list = shuffle(pool);
      var i = 0, correct = 0, locked = false;

      function finish() {
        var pass = list.length > 0 && (correct / list.length) >= 0.6;
        if (pass) awardModeStar(lesson.id, 'tf');
        el.chBody.innerHTML = resultHtml(
          pass,
          pass ? '迷思破解高手！' : '科學迷思很常騙人，再試一次！',
          '答對 ' + correct + ' / ' + list.length + (pass ? ' · 已記下這顆 ★' : '')
        );
        bindResult(lesson, 'tf');
      }

      function render() {
        if (i >= list.length) return finish();
        locked = false;
        var p = list[i];
        el.chBody.innerHTML =
          '<div class="progress-bar" aria-hidden="true"><span style="width:' + (i / list.length) * 100 + '%"></span></div>' +
          '<div class="q-card sci-card">' +
            '<p class="q-sub">是非破迷思 · 第 ' + (i + 1) + ' / ' + list.length + ' 題</p>' +
            badgesHtml(p) +
            '<p class="sci-prompt">' + escapeHtml(p.prompt) + '</p>' +
            figureBlock(p) +
            '<div class="sci-tf-choices" role="group" aria-label="是非選項">' +
              '<button type="button" class="choice sci-tf-btn" data-val="true">⭕ 對</button>' +
              '<button type="button" class="choice sci-tf-btn" data-val="false">❌ 錯</button>' +
            '</div>' +
            '<p class="feedback" id="fb" aria-live="polite"></p>' +
            '<div id="explain-slot"></div>' +
            '<div id="next-slot"></div>' +
          '</div>';

        el.chBody.onclick = function (e) {
          var btn = e.target.closest('.sci-tf-btn');
          if (!btn || btn.disabled || locked) return;
          locked = true;
          var picked = btn.dataset.val === 'true';
          var ans = Boolean(p.answer);
          var ok = picked === ans;
          $$('.sci-tf-btn', el.chBody).forEach(function (c) {
            c.disabled = true;
            var cv = c.dataset.val === 'true';
            if (cv === ans) c.classList.add('correct');
            else if (c === btn && !ok) c.classList.add('wrong');
            else c.classList.add('dim');
          });
          var fb = $('#fb', el.chBody);
          if (ok) {
            correct++;
            fb.textContent = '判斷正確！沒有被迷思騙到喔！';
            fb.className = 'feedback ok';
          } else {
            fb.textContent = '這題答案是「' + (ans ? '⭕ 對' : '❌ 錯') + '」，來看看原因！';
            fb.className = 'feedback no';
          }
          $('#explain-slot', el.chBody).innerHTML = explainHtml(p);
          showNextButton($('#next-slot', el.chBody), i + 1 >= list.length, function () {
            i++;
            render();
          });
        };
      }
      render();
    }

    // ---- 填空題 ----
    function runFill(lesson, pool) {
      var list = shuffle(pool);
      var i = 0, correct = 0, locked = false, hintShown = false;

      function finish() {
        var pass = list.length > 0 && (correct / list.length) >= 0.6;
        if (pass) awardModeStar(lesson.id, 'fill');
        el.chBody.innerHTML = resultHtml(
          pass,
          pass ? '關鍵觀念記超牢！' : '看看解說再練一次會更熟！',
          '答對 ' + correct + ' / ' + list.length + (pass ? ' · 已記下這顆 ★' : '')
        );
        bindResult(lesson, 'fill');
      }

      function render() {
        if (i >= list.length) return finish();
        locked = false;
        hintShown = false;
        var p = list[i];
        var hintText = p.hint || ('想想看這個單元的關鍵詞（' + String(p.answer || '').length + ' 個字）。');
        el.chBody.innerHTML =
          '<div class="progress-bar" aria-hidden="true"><span style="width:' + (i / list.length) * 100 + '%"></span></div>' +
          '<div class="q-card sci-card">' +
            '<p class="q-sub">填空題 · 第 ' + (i + 1) + ' / ' + list.length + ' 題</p>' +
            badgesHtml(p) +
            '<p class="sci-prompt">' + escapeHtml(p.prompt) + '</p>' +
            figureBlock(p) +
            '<div id="hint-slot"></div>' +
            '<div class="answer-row">' +
              '<input type="text" id="ans" inputmode="text" autocomplete="off" aria-label="你的答案" placeholder="' + escapeAttr(p.placeholder || '輸入答案') + '" />' +
              '<button type="button" class="btn primary" id="check">送出</button>' +
            '</div>' +
            '<div class="hint-actions">' +
              '<button type="button" class="btn secondary" id="more-hint">我需要提示</button>' +
              '<button type="button" class="btn ghost" id="reveal-ans" hidden>看解答</button>' +
            '</div>' +
            '<p class="feedback" id="fb" aria-live="polite"></p>' +
            '<div id="explain-slot"></div>' +
            '<div id="next-slot"></div>' +
          '</div>';

        var input = $('#ans', el.chBody);
        var checkBtn = $('#check', el.chBody);
        var hintBtn = $('#more-hint', el.chBody);
        var revealBtn = $('#reveal-ans', el.chBody);
        var fb = $('#fb', el.chBody);
        var hintSlot = $('#hint-slot', el.chBody);

        function showHint() {
          hintShown = true;
          hintSlot.innerHTML = '<div class="hint-box"><div class="hint-level">小提示</div>' + escapeHtml(hintText) + '</div>';
          if (revealBtn) revealBtn.hidden = false;
        }

        function lockAndAdvance(isCorrect, msg) {
          locked = true;
          input.disabled = true;
          checkBtn.disabled = true;
          if (hintBtn) hintBtn.disabled = true;
          if (revealBtn) revealBtn.hidden = true;
          fb.textContent = msg;
          fb.className = 'feedback ' + (isCorrect ? 'ok' : 'no');
          $('#explain-slot', el.chBody).innerHTML = explainHtml(p);
          showNextButton($('#next-slot', el.chBody), i + 1 >= list.length, function () {
            i++;
            render();
          });
        }

        function submit() {
          if (locked) return;
          var val = input.value;
          var ok = C.answersMatch(val, p.answers || [p.answer]);
          if (ok) {
            correct++;
            lockAndAdvance(true, '答對了！答案就是「' + p.answer + '」！');
          } else {
            fb.textContent = '還差一點，看看提示再試一次！';
            fb.className = 'feedback no';
            if (!hintShown) showHint();
            input.focus();
          }
        }

        hintBtn.onclick = showHint;
        revealBtn.onclick = function () {
          if (locked) return;
          lockAndAdvance(false, '這題的答案是「' + p.answer + '」，記起來下次就會囉！');
        };
        checkBtn.onclick = submit;
        input.onkeydown = function (e) { if (e.key === 'Enter') submit(); };
        input.focus();
      }
      render();
    }

    function problemsFor(lesson, mode) {
      return (lesson.problems || []).filter(function (p) { return p.kind === mode; });
    }

    function startMode(lesson, mode) {
      var pool = problemsFor(lesson, mode);
      if (!pool.length) {
        el.chBody.innerHTML = '<p class="feedback no">這一關還沒有題目。</p>';
        return;
      }
      if (mode === 'tf') runTF(lesson, pool);
      else if (mode === 'fill') runFill(lesson, pool);
      else runChoice(lesson, pool);
    }

    return { startMode: startMode };
  }

  window.IslesSubject.boot({
    subject: 'science',
    data: DATA,
    grades: [3, 4, 5, 6],
    onHubRender: renderGradeNotice,
    loadError: '資料載入失敗，請確認 assets/ 裡的 science-data.js、core.js、companions.js、ui.js、subject.js 都在。',
    titleSuffix: '國小自然群島',
    legacyHash: false,
    sailOnIslandClick: false,
    unitListUsesHash: false,
    gradeBuddy: ['', 'chirp', 'pebble', 'sprout', 'luna', 'drop', 'puff'],
    track: function (g) {
      return g === 6 ? { text: '銜接國中', cls: 'bridge' } : { text: '108 課綱', cls: '' };
    },
    hubMeta: function (rm) {
      var meta = (rm.focus || '').slice(0, 30) + ((rm.focus || '').length > 30 ? '…' : '');
      return window.IslesCore.escapeHtml(meta);
    },
    routeLead: function (rm) {
      return (rm.focus || '觀察現象、破除迷思、安全做科學！') + ' 選一座島，或從下面挑一個單元。';
    },
    lessonIcon: function (L, isl) {
      return L.review ? '🔁' : isl.symbol;
    },
    islandHi: function (buddy) {
      var lines = {
        sprout: '仔細觀察動物、植物和微生物的秘密吧！',
        drop: '水、溶解與物質變化裡藏著好多原理！',
        chirp: '光、電、聲音和熱怎麼跑？一起來探索！',
        pebble: '磁鐵與簡單機械讓生活更省力喔！',
        luna: '抬頭看太陽、月亮，低頭看岩石地形！',
        puff: '看不見的空氣和天氣變化，我最熟了！',
        swirl: '複習一次，迷思通通閃一邊！'
      };
      return lines[buddy.id] || '一起觀察自然界的奧秘！';
    },
    challengeKicker: function () { return '自然探險'; },
    resetButtonLabel: function (label) { return '重置「' + label + '」進度'; },
    resetConfirm: function (label) {
      return '確定要清空「' + label + '」的自然星星嗎？（英文與數學進度不會被清掉）';
    },
    play: sciencePlay
  });
})();
