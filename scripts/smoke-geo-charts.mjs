#!/usr/bin/env node
import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';
import vm from 'vm';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const ART = '/opt/cursor/artifacts';
const BASE = process.env.SMOKE_BASE || 'http://127.0.0.1:8765';
fs.mkdirSync(ART, { recursive: true });

const TARGETS = [
  { route: '3-1', lesson: 'm31-shape2', name: '角、圓與表格報讀', shot: 'math-3-1-angles-circle-desktop.png' },
  { route: '4-2', lesson: 'm42-shape3', name: '垂直平行與長條折線圖', shot: 'math-4-2-parallel-charts-desktop.png' },
  { route: '5-2', lesson: 'm52-shape3', name: '三角形內角、對稱與柱錐', shot: 'math-5-2-triangle-symmetry-desktop.png' },
  { route: '6-1', lesson: 'm61-shape2', name: '放大縮小、扇形與圓形圖', shot: 'math-6-1-scale-sector-desktop.png' }
];

function loadData() {
  const code = fs.readFileSync(path.join(ROOT, 'assets', 'math-data.js'), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window.MATH_ISLES_DATA;
}

function findAnswer(data, route, lessonId, prompt) {
  const islands = data.lessonsByRoute[route] || {};
  let lesson;
  Object.keys(islands).forEach((k) => {
    (islands[k] || []).forEach((L) => { if (L.id === lessonId) lesson = L; });
  });
  if (!lesson) return '1';
  const p = (lesson.problems || []).find((x) => (x.prompt || '') === prompt || (x.expression && prompt && prompt.includes(x.expression)));
  if (p && p.answer != null) return String(p.answer);
  const byPrompt = (lesson.problems || []).find((x) => x.prompt && prompt && prompt.trim() === x.prompt.trim());
  if (byPrompt) return String(byPrompt.answer);
  return '1';
}

async function run() {
  const data = loadData();
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const report = [];

  for (const t of TARGETS) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'zh-TW' });
    const page = await context.newPage();
    await page.addInitScript(() => {
      try {
        localStorage.setItem('english-isles-players', JSON.stringify([{ name: '測試生', grade: 5 }]));
        localStorage.setItem('english-isles-player', '測試生');
      } catch (e) {}
    });
    const consoleErrors = [];
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });

    await page.goto(`${BASE}/math/${t.route}/`, { waitUntil: 'networkidle' });
    const listed = await page.locator(`text=${t.name}`).count();
    if (!listed) errors.push(`${t.route}: missing ${t.name}`);
    await page.locator(`.unit-row[data-lesson="${t.lesson}"]`).click();
    await page.waitForSelector('#ans');
    const hasFigure = await page.locator('.math-figure').count();
    const prompt = (await page.locator('.q-prompt').textContent() || '').trim();
    const ans = findAnswer(data, t.route, t.lesson, prompt);
    await page.fill('#ans', ans);
    await page.click('#check');
    await page.waitForTimeout(600);
    const fb = await page.locator('#fb').textContent().catch(() => '');
    const shotPath = path.join(ART, t.shot);
    await page.screenshot({ path: shotPath, fullPage: false });
    const okFb = /對|算出|真棒|沒錯|過關|真仔細|火眼|正確/.test(fb || '') || /ok/.test(await page.locator('#fb').getAttribute('class').catch(() => '') || '');
    report.push({ ...t, prompt, ans, fb, listed, hasFigure, okFb, consoleErrors, shotPath });
    if (consoleErrors.length) errors.push(`${t.route}: ${consoleErrors.join(' | ')}`);
    if (!okFb) errors.push(`${t.route}: answer mismatch for "${prompt}" -> "${ans}" fb="${fb}"`);
    await context.close();
  }

  for (const mobile of [
    { route: '3-1', lesson: 'm31-shape2', shot: 'math-3-1-angles-circle-mobile.png', grade: 3 },
    { route: '6-1', lesson: 'm61-shape2', shot: 'math-6-1-scale-sector-mobile.png', grade: 6 }
  ]) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-TW'
    });
    const page = await context.newPage();
    await page.addInitScript((g) => {
      try {
        localStorage.setItem('english-isles-players', JSON.stringify([{ name: '測試生', grade: g }]));
        localStorage.setItem('english-isles-player', '測試生');
      } catch (e) {}
    }, mobile.grade);
    const consoleErrors = [];
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    await page.goto(`${BASE}/math/${mobile.route}/`, { waitUntil: 'networkidle' });
    await page.locator(`.unit-row[data-lesson="${mobile.lesson}"]`).click();
    await page.waitForSelector('#ans');
    const prompt = (await page.locator('.q-prompt').textContent() || '').trim();
    const ans = findAnswer(data, mobile.route, mobile.lesson, prompt);
    await page.fill('#ans', ans);
    await page.click('#check');
    await page.waitForTimeout(500);
    const hasFigure = await page.locator('.math-figure svg, .math-figure table').count();
    const box = await page.locator('.math-figure').boundingBox().catch(() => null);
    const overflow = box ? box.width > 400 : false;
    await page.screenshot({ path: path.join(ART, mobile.shot), fullPage: false });
    report.push({ ...mobile, prompt, ans, hasFigure, overflow, consoleErrors });
    if (consoleErrors.length) errors.push(`${mobile.route} mobile: ${consoleErrors.join(' | ')}`);
    if (overflow) errors.push(`${mobile.route} mobile: figure overflow`);
    await context.close();
  }

  await browser.close();
  console.log(JSON.stringify({ ok: errors.length === 0, errors, report }, null, 2));
  if (errors.length) process.exit(1);
}

run().catch((e) => { console.error(e); process.exit(1); });
