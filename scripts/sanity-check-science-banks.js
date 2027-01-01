#!/usr/bin/env node
'use strict';

/**
 * Sanity-check science banks and rebuild assets/science-data.js.
 * Checks:
 *  - All 8 routes (3-1..6-2) present
 *  - 4–6 units per semester
 *  - At least 8–10 questions per unit (>= 8, currently 10)
 *  - Globally unique lesson IDs & globally unique question IDs
 *  - Choice answers strictly inside options[] with no duplicate options
 *  - TF answers strictly boolean
 *  - Fill answers non-empty + answers[] includes answer
 *  - Every question has non-empty kid-friendly explain
 *  - No unsafe script/event markup in inline SVG/HTML figures
 *  - routeMeta.starsAll matches sum of lesson.modes.length
 */
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var ROOT = path.join(__dirname, '..');
var EXPECTED_ROUTES = ['3-1', '3-2', '4-1', '4-2', '5-1', '5-2', '6-1', '6-2'];
var MIN_UNITS_PER_SEM = 4;
var MAX_UNITS_PER_SEM = 6;
var MIN_QUESTIONS_PER_UNIT = 8;

function fail(msg) {
  console.error('FAIL:', msg);
  process.exitCode = 1;
}

function loadData() {
  var code = fs.readFileSync(path.join(ROOT, 'assets', 'science-data.js'), 'utf8');
  var ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window.SCIENCE_ISLES_DATA;
}

function flattenLessons(byIsland) {
  var out = [];
  Object.keys(byIsland).forEach(function (k) {
    (byIsland[k] || []).forEach(function (L) { out.push(L); });
  });
  return out;
}

function checkFigure(tag, raw) {
  if (!raw) return;
  var s = String(raw);
  if (/<script|on\w+\s*=|javascript:/i.test(s)) {
    fail(tag + ' figure contains unsafe markup');
  }
}

function checkProblem(route, lesson, p, globalQIds) {
  var tag = route + '/' + lesson.id + '/' + (p.id || '?');
  if (!p.id) fail(tag + ' missing id');
  else if (globalQIds[p.id]) fail(tag + ' duplicate global question id ' + p.id);
  else globalQIds[p.id] = tag;

  if (!p.kind || ['choice', 'tf', 'fill'].indexOf(p.kind) === -1) {
    fail(tag + ' invalid kind ' + p.kind);
  }
  if (!p.prompt || !String(p.prompt).trim()) fail(tag + ' missing prompt');
  if (!p.explain || String(p.explain).trim().length < 10) fail(tag + ' missing or too-short explain');

  checkFigure(tag, p.figureSvg);
  checkFigure(tag, p.figureHtml);

  if (p.kind === 'choice') {
    if (!Array.isArray(p.options) || p.options.length < 3) {
      fail(tag + ' choice needs >= 3 options');
    } else {
      var optSeen = {};
      p.options.forEach(function (o) {
        if (!o || !String(o).trim()) fail(tag + ' empty option');
        if (optSeen[o]) fail(tag + ' duplicate option "' + o + '"');
        optSeen[o] = true;
      });
      if (p.options.indexOf(p.answer) === -1) {
        fail(tag + ' answer "' + p.answer + '" not in options');
      }
    }
  } else if (p.kind === 'tf') {
    if (typeof p.answer !== 'boolean') {
      fail(tag + ' tf answer must be boolean, got ' + typeof p.answer);
    }
  } else if (p.kind === 'fill') {
    if (p.answer == null || !String(p.answer).trim()) fail(tag + ' fill missing answer');
    if (!Array.isArray(p.answers) || !p.answers.length) {
      fail(tag + ' fill missing answers[]');
    } else if (p.answers.indexOf(p.answer) === -1) {
      fail(tag + ' fill answers[] should include primary answer "' + p.answer + '"');
    }
  }
}

function main() {
  require(path.join(__dirname, 'build-science-data.js'));
  var DATA = loadData();
  if (!DATA) {
    fail('SCIENCE_ISLES_DATA failed to load');
    process.exit(1);
  }

  var islandSet = {};
  (DATA.islands || []).forEach(function (isl) { islandSet[isl.id] = true; });

  var globalLessonIds = {};
  var globalQIds = {};
  var grandUnits = 0;
  var grandQuestions = 0;
  var grandMisconceptions = 0;
  var grandSafety = 0;
  var grandFigures = 0;

  console.log('\nScience Bank Summary:');
  EXPECTED_ROUTES.forEach(function (route) {
    var byIsland = DATA.lessonsByRoute && DATA.lessonsByRoute[route];
    if (!byIsland) {
      fail(route + ' missing from lessonsByRoute');
      return;
    }
    var lessons = flattenLessons(byIsland);
    if (lessons.length < MIN_UNITS_PER_SEM || lessons.length > MAX_UNITS_PER_SEM) {
      fail(route + ' unit count ' + lessons.length + ' outside ' + MIN_UNITS_PER_SEM + '–' + MAX_UNITS_PER_SEM);
    }

    var routeQ = 0;
    var routeModes = 0;
    var routeMyths = 0;
    var unitDetails = [];

    lessons.forEach(function (L) {
      if (!L.id) fail(route + ' lesson missing id');
      if (globalLessonIds[L.id]) fail(route + ' duplicate lesson id ' + L.id);
      globalLessonIds[L.id] = route;
      if (L.type !== 'science') fail(route + '/' + L.id + ' type must be science');
      if (!islandSet[L.island]) fail(route + '/' + L.id + ' unknown island ' + L.island);

      var probs = L.problems || [];
      if (probs.length < MIN_QUESTIONS_PER_UNIT) {
        fail(route + '/' + L.id + ' has only ' + probs.length + ' questions (< ' + MIN_QUESTIONS_PER_UNIT + ')');
      }

      var kinds = { choice: 0, tf: 0, fill: 0 };
      probs.forEach(function (p) {
        checkProblem(route, L, p, globalQIds);
        kinds[p.kind] = (kinds[p.kind] || 0) + 1;
        if (p.misconception) { routeMyths++; grandMisconceptions++; }
        if (p.safety) grandSafety++;
        if (p.figureSvg || p.figureHtml) grandFigures++;
      });

      (L.modes || []).forEach(function (m) {
        if (!kinds[m]) fail(route + '/' + L.id + ' mode ' + m + ' has 0 questions');
      });

      routeQ += probs.length;
      routeModes += (L.modes || []).length;
      grandUnits++;
      grandQuestions += probs.length;
      unitDetails.push(L.name + '(' + probs.length + ')');
    });

    var rm = DATA.routeMeta[route];
    if (!rm) fail(route + ' missing routeMeta');
    else {
      if (rm.starsAll !== routeModes) fail(route + ' starsAll mismatch ' + rm.starsAll + ' vs ' + routeModes);
      if (rm.questionCount !== routeQ) fail(route + ' questionCount mismatch ' + rm.questionCount + ' vs ' + routeQ);
    }

    // Verify route HTML page exists
    var pagePath = path.join(ROOT, 'science', route, 'index.html');
    if (!fs.existsSync(pagePath)) fail(route + ' missing HTML page ' + pagePath);

    console.log(
      route,
      'units=' + lessons.length,
      'questions=' + routeQ,
      'stars=' + routeModes,
      'myths=' + routeMyths,
      '|',
      unitDetails.join('、')
    );
  });

  // Verify hub page exists
  if (!fs.existsSync(path.join(ROOT, 'science', 'index.html'))) {
    fail('missing science/index.html');
  }

  console.log(
    '\nTotals: routes=' + EXPECTED_ROUTES.length +
    ', units=' + grandUnits +
    ', questions=' + grandQuestions +
    ', misconceptions=' + grandMisconceptions +
    ', safety=' + grandSafety +
    ', figures=' + grandFigures
  );

  if (process.exitCode) {
    console.error('\nScience sanity check FAILED');
    process.exit(1);
  }
  console.log('\nScience sanity check OK');
}

main();
