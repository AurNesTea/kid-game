#!/usr/bin/env node
'use strict';

/**
 * Unit tests for IslesCore.normalizeAnswer / answersMatch comma handling.
 */
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var ROOT = path.join(__dirname, '..');
var code = fs.readFileSync(path.join(ROOT, 'assets', 'core.js'), 'utf8');

var store = {};
var localStorage = {
  getItem: function (k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
  setItem: function (k, v) { store[k] = String(v); },
  removeItem: function (k) { delete store[k]; }
};

function noop() {}
var sandbox = {
  window: {},
  document: {
    hidden: false,
    addEventListener: noop,
    createElement: function () { return { style: {}, appendChild: noop, click: noop }; },
    body: { appendChild: noop, removeChild: noop },
    querySelector: function () { return null; },
    querySelectorAll: function () { return []; }
  },
  location: { href: '' },
  localStorage: localStorage,
  Date: Date,
  setTimeout: noop,
  console: console
};
sandbox.window = sandbox;
sandbox.window.addEventListener = noop;
sandbox.global = sandbox;
sandbox.self = sandbox;

vm.runInNewContext(code, sandbox);
var normalizeAnswer = sandbox.IslesCore.normalizeAnswer;
var answersMatch = sandbox.IslesCore.answersMatch;

var failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    failed++;
  } else {
    console.log('ok:', msg);
  }
}

// Thousand separators stripped
assert(normalizeAnswer('10,000') === '10000', 'ASCII thousands → 10000');
assert(normalizeAnswer('10，000') === '10000', 'Chinese thousands → 10000');
assert(normalizeAnswer('1,000,000') === '1000000', 'multi thousands');
assert(answersMatch('10000', ['10,000']), '10000 matches 10,000');
assert(answersMatch('1,000', ['1000']), '1,000 matches 1000');

// List / two-part commas preserved
assert(normalizeAnswer('4,0') === '4,0', 'keep two-part 4,0');
assert(normalizeAnswer('4，0') === '4,0', 'Chinese comma → ASCII in two-part');
assert(normalizeAnswer('1,2,3,4,6,12') === '1,2,3,4,6,12', 'keep factor list commas');
assert(!answersMatch('40', ['4,0']), '40 must NOT match 4,0');
assert(!answersMatch('40公升', ['4,0公升']), '40公升 must NOT match 4,0公升');
assert(!answersMatch('1234612', ['1,2,3,4,6,12']), 'concatenated factors rejected');
assert(answersMatch('4,0', ['4,0', '4瓶0']), 'exact two-part match');
assert(answersMatch('1, 2, 3, 4, 6, 12', ['1,2,3,4,6,12']), 'spaced list matches');

// Other normalizations still work
assert(normalizeAnswer('3／4') === '3/4', 'fullwidth slash');
assert(normalizeAnswer('3：2') === '3:2', 'fullwidth colon');
assert(normalizeAnswer('  9  ') === '9', 'trim/spaces');

if (failed) {
  console.error('\n' + failed + ' test(s) failed');
  process.exit(1);
}
console.log('\nAll normalizeAnswer tests passed');
