#!/usr/bin/env node
import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';

const ART = '/opt/cursor/artifacts';
const BASE = process.env.SMOKE_BASE || 'http://127.0.0.1:8765';
fs.mkdirSync(ART, { recursive: true });

const TARGETS = [
  { route: '5-1', lesson: 'm51-calc3', name: '公因數公倍數與約分', shot: 'math-5-1-gcd-lcm-desktop.png' },
  { route: '5-2', lesson: 'm52-frac2', name: '分數÷整數與商為小數', shot: 'math-5-2-frac-div-desktop.png' },
  { route: '6-1', lesson: 'm61-calc1', name: '質數與質因數分解', shot: 'math-6-1-primes-desktop.png' },
  { route: '6-2', lesson: 'm62-frac1', name: '分數除法與小數除法', shot: 'math-6-2-frac-decimal-div-desktop.png' }
];

function guess(prompt) {
  const p = prompt || '';
  if (p.includes('12 和 18 的最大公因數')) return '6';
  if (p.includes('4 和 6 的最小公倍數')) return '12';
  if (p.includes('8/12')) return '2/3';
  if (p.includes('2/5 擴分')) return '8/20';
  if (p.includes('3/4 和 5/6')) return '5/6';
  if (p.includes('15 和 25')) return '5';
  if (p.includes('6 和 8 的最小')) return '24';
  if (p.includes('10/15')) return '2/3';
  if (p.includes('6/8 ÷ 2')) return '3/8';
  if (p.includes('2/3 ÷ 4')) return '1/6';
  if (p.includes('3 ÷ 4')) return '0.75';
  if (p.includes('7 ÷ 5')) return '1.4';
  if (p.includes('5 ÷ 8')) return '0.625';
  if (p.includes('3/4 ÷ 3')) return '1/4';
  if (p.includes('5/6 ÷ 2')) return '5/12';
  if (p.includes('9 ÷ 6')) return '1.5';
  if (p.includes('哪個是質數')) return '2';
  if (p.includes('1 是質數嗎')) return '否';
  if (p.includes('把 12 做質因數')) return '2×2×3';
  if (p.includes('12 和 18 的最大公')) return '6';
  if (p.includes('12 和 18 的最小公')) return '36';
  if (p.includes('8 和 15 互質')) return '是';
  if (p.includes('哪個是合數')) return '4';
  if (p.includes('把 30 做質因數')) return '2×3×5';
  if (p.includes('3/4 ÷ 1/2')) return '3/2';
  if (p.includes('2/3 ÷ 4/5')) return '5/6';
  if (p.includes('1又1/2 ÷ 3/4')) return '2';
  if (p.includes('3.6 ÷ 0.4')) return '9';
  if (p.includes('2.5 ÷ 0.6')) return '4餘0.1';
  if (p.includes('5/6 ÷ 5/6')) return '1';
  if (p.includes('0.8 ÷ 0.2')) return '4';
  if (p.includes('7/8 ÷ 1/4')) return '7/2';
  return '1';
}

async function run() {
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
    const prompt = await page.locator('.q-prompt').textContent();
    const ans = guess(prompt);
    await page.fill('#ans', ans);
    await page.click('#check');
    await page.waitForTimeout(600);
    const fb = await page.locator('#fb').textContent().catch(() => '');
    const shotPath = path.join(ART, t.shot);
    await page.screenshot({ path: shotPath, fullPage: false });
    report.push({ ...t, prompt: (prompt || '').trim(), ans, fb, listed, consoleErrors, shotPath });
    if (consoleErrors.length) errors.push(`${t.route}: ${consoleErrors.join(' | ')}`);
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-TW' });
    const page = await context.newPage();
    await page.addInitScript(() => {
      try {
        localStorage.setItem('english-isles-players', JSON.stringify([{ name: '測試生', grade: 6 }]));
        localStorage.setItem('english-isles-player', '測試生');
      } catch (e) {}
    });
    const consoleErrors = [];
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    await page.goto(`${BASE}/math/6-1/`, { waitUntil: 'networkidle' });
    await page.locator('.unit-row[data-lesson="m61-calc1"]').click();
    await page.waitForSelector('#ans');
    const prompt = await page.locator('.q-prompt').textContent();
    await page.fill('#ans', guess(prompt));
    await page.click('#check');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ART, 'math-6-1-primes-mobile.png'), fullPage: false });
    report.push({ route: '6-1', shot: 'mobile', prompt: (prompt || '').trim(), consoleErrors });
    if (consoleErrors.length) errors.push(`6-1 mobile: ${consoleErrors.join(' | ')}`);
    await context.close();
  }

  await browser.close();
  console.log(JSON.stringify({ ok: errors.length === 0, errors, report }, null, 2));
  if (errors.length) process.exit(1);
}

run().catch((e) => { console.error(e); process.exit(1); });
