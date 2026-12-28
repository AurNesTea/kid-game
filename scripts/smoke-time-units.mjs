#!/usr/bin/env node
import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ART = '/opt/cursor/artifacts';
const BASE = process.env.SMOKE_BASE || 'http://127.0.0.1:8765';
fs.mkdirSync(ART, { recursive: true });

const TARGETS = [
  { route: '2-1', lesson: 'm21-measure2', name: '年、月、星期、日', answer: '12', shot: 'math-2-1-calendar-desktop.png' },
  { route: '3-2', lesson: 'm32-measure3', name: '時分秒換算與加減', answer: '60', shot: 'math-3-2-time-hms-desktop.png' },
  { route: '4-2', lesson: 'm42-measure1', name: '24小時制與跨日時間', answer: '14:00', shot: 'math-4-2-time-24h-desktop.png' },
  { route: '5-1', lesson: 'm51-measure2', name: '時間的乘除', answer: '4小時15分', shot: 'math-5-1-time-muldiv-desktop.png' }
];

async function dismissPlayerModal(page) {
  const modal = page.locator('#player-modal:not([hidden])');
  if (await modal.count()) {
    const name = page.locator('#player-name');
    if (await name.count()) {
      await name.fill('測試生');
      const save = page.locator('#btn-save-player').first();
      if (await save.count()) await save.click({ force: true }).catch(() => {});
    }
  }
}

async function openLesson(page, lessonId, lessonName) {
  const unit = page.locator(`.unit-row[data-lesson="${lessonId}"]`);
  if (await unit.count()) {
    await unit.scrollIntoViewIfNeeded();
    await unit.click();
    return;
  }
  await page.locator(`button:has-text("${lessonName}")`).first().click();
}

async function answerOnce(page, answer) {
  const ans = page.locator('#ans');
  await ans.waitFor({ timeout: 8000 });
  // Questions are shuffled; fill and check — may be wrong for non-first items, still validates UI.
  await ans.fill(answer);
  await page.locator('#check').click();
  await page.waitForTimeout(500);
}

async function run() {
  // Ensure playwright is resolvable
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const report = [];

  for (const t of TARGETS) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'zh-TW' });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });

    await page.goto(`${BASE}/math/${t.route}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await dismissPlayerModal(page);

    const listed = await page.locator(`text=${t.name}`).count();
    if (!listed) errors.push(`${t.route}: missing ${t.name}`);

    await openLesson(page, t.lesson, t.name);
    await page.waitForTimeout(400);
    // Prefer answering the known first-scaffold answers only when prompt matches; else just interact.
    const prompt = await page.locator('.q-prompt').textContent().catch(() => '');
    let ans = t.answer;
    if (t.lesson === 'm21-measure2' && prompt && prompt.includes('星期')) ans = '7';
    if (t.lesson === 'm21-measure2' && prompt && prompt.includes('平年一年')) ans = '365';
    if (t.lesson === 'm32-measure3' && prompt && prompt.includes('分鐘 = 幾秒')) ans = '60';
    if (t.lesson === 'm32-measure3' && prompt && prompt.includes('1 日')) ans = '24';
    if (t.lesson === 'm42-measure1' && prompt && prompt.includes('晚上 9')) ans = '21:30';
    if (t.lesson === 'm51-measure2' && prompt && prompt.includes('4 時 30 分')) ans = '1小時30分';
    if (t.lesson === 'm51-measure2' && prompt && prompt.includes('2 日 12')) ans = '12';
    await answerOnce(page, ans);

    const shotPath = path.join(ART, t.shot);
    await page.screenshot({ path: shotPath, fullPage: false });
    report.push({ ...t, prompt, ans, consoleErrors, shotPath, listed });
    if (consoleErrors.length) errors.push(`${t.route}: ${consoleErrors.join(' | ')}`);
    await context.close();
  }

  // Mobile: 3-2 time + 2-1 calendar list
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-TW' });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    await page.goto(`${BASE}/math/3-2/`, { waitUntil: 'networkidle' });
    await dismissPlayerModal(page);
    await openLesson(page, 'm32-measure3', '時分秒換算與加減');
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(ART, 'math-3-2-time-hms-mobile.png'), fullPage: false });
    report.push({ route: '3-2', shot: 'mobile', consoleErrors });
    if (consoleErrors.length) errors.push(`3-2 mobile: ${consoleErrors.join(' | ')}`);
    await context.close();
  }

  await browser.close();
  console.log(JSON.stringify({ ok: errors.length === 0, errors, report }, null, 2));
  if (errors.length) process.exit(1);
}

run().catch((e) => { console.error(e); process.exit(1); });
