#!/usr/bin/env node
/**
 * Headless smoke: open grade 3/5 math pages, open new lessons, answer one scaffold, screenshot.
 */
import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const ART = '/opt/cursor/artifacts';
const BASE = process.env.SMOKE_BASE || 'http://127.0.0.1:8765';

fs.mkdirSync(ART, { recursive: true });

const TARGETS = [
  { route: '3-1', lesson: 'm31-measure2', name: '公升與毫升換算', answer: '1000', shot: 'math-3-1-capacity-desktop.png' },
  { route: '3-2', lesson: 'm32-measure2', name: '公斤與公克換算', answer: '1000', shot: 'math-3-2-weight-desktop.png' },
  { route: '5-1', lesson: 'm51-measure1', name: '體積與容積換算', answer: '1', shot: 'math-5-1-volume-desktop.png' },
  { route: '5-2', lesson: 'm52-measure2', name: '公噸與公斤換算', answer: '1000', shot: 'math-5-2-tonne-desktop.png' }
];

async function dismissPlayerModal(page) {
  // If player modal blocks, try closing / setting a name.
  const modal = page.locator('#player-modal:not([hidden])');
  if (await modal.count()) {
    const name = page.locator('#player-name');
    if (await name.count()) {
      await name.fill('測試生');
      const save = page.locator('#player-modal button[type="submit"], #btn-save-player, button:has-text("開始"), button:has-text("存檔"), button:has-text("完成")').first();
      if (await save.count()) await save.click({ force: true }).catch(() => {});
    }
    const close = page.locator('#player-modal [data-close], #btn-close-player, button:has-text("關閉")').first();
    if (await close.count()) await close.click({ force: true }).catch(() => {});
  }
}

async function openLesson(page, lessonId, lessonName) {
  // Prefer unit list button
  const unit = page.locator(`.unit-row[data-lesson="${lessonId}"]`);
  if (await unit.count()) {
    await unit.click();
    return;
  }
  // Fallback: island then lesson
  await page.locator('button:has-text("量測島"), a:has-text("量測島"), .island-card:has-text("量測")').first().click().catch(() => {});
  await page.waitForTimeout(300);
  const lessonBtn = page.locator(`[data-lesson="${lessonId}"], button:has-text("${lessonName}")`).first();
  await lessonBtn.click();
}

async function answerOnce(page, answer) {
  const ans = page.locator('#ans');
  await ans.waitFor({ timeout: 8000 });
  await ans.fill(answer);
  const check = page.locator('#check, button:has-text("試試看")').first();
  await check.click();
  await page.waitForTimeout(400);
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  const report = [];

  for (const t of TARGETS) {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      locale: 'zh-TW'
    });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    const url = `${BASE}/math/${t.route}/`;
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await dismissPlayerModal(page);

    // Ensure new lesson appears on home unit list
    const listed = await page.locator(`text=${t.name}`).count();
    if (!listed) errors.push(`${t.route}: lesson title missing on page`);

    await openLesson(page, t.lesson, t.name);
    await page.waitForTimeout(500);
    await answerOnce(page, t.answer);

    const shotPath = path.join(ART, t.shot);
    await page.screenshot({ path: shotPath, fullPage: false });
    report.push({ ...t, url, consoleErrors, shotPath, listed });

    if (consoleErrors.length) {
      errors.push(`${t.route}: console errors: ${consoleErrors.join(' | ')}`);
    }
    await context.close();
  }

  // Mobile screenshot for 3-1 capacity
  {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      locale: 'zh-TW'
    });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    await page.goto(`${BASE}/math/3-1/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await dismissPlayerModal(page);
    await openLesson(page, 'm31-measure2', '公升與毫升換算');
    await page.waitForTimeout(400);
    const mobileShot = path.join(ART, 'math-3-1-capacity-mobile.png');
    await page.screenshot({ path: mobileShot, fullPage: false });
    report.push({ route: '3-1', shot: 'mobile', shotPath: mobileShot, consoleErrors });
    if (consoleErrors.length) errors.push(`3-1 mobile: ${consoleErrors.join(' | ')}`);
    await context.close();
  }

  // 5-1 mobile home list
  {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      locale: 'zh-TW'
    });
    const page = await context.newPage();
    await page.goto(`${BASE}/math/5-1/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await dismissPlayerModal(page);
    await page.locator('text=體積與容積換算').first().scrollIntoViewIfNeeded();
    const mobileShot = path.join(ART, 'math-5-1-volume-mobile.png');
    await page.screenshot({ path: mobileShot, fullPage: true });
    report.push({ route: '5-1', shot: 'mobile-list', shotPath: mobileShot });
    await context.close();
  }

  await browser.close();
  console.log(JSON.stringify({ ok: errors.length === 0, errors, report }, null, 2));
  if (errors.length) process.exit(1);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
