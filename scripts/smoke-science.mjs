#!/usr/bin/env node
import http from 'http';
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const SHOTS = process.env.SHOTS_DIR || '/workspace/kid-game-dispatch/shots';

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  try {
    ({ chromium } = require('playwright-core'));
  } catch {
    ({ chromium } = require('/usr/local/lib/pnpm/5/.pnpm/playwright-core@1.59.1/node_modules/playwright-core'));
  }
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, base: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function loadScienceData() {
  const code = fs.readFileSync(path.join(ROOT, 'assets', 'science-data.js'), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window.SCIENCE_ISLES_DATA;
}

function findLesson(data, route, lessonId) {
  const byIsl = data.lessonsByRoute[route] || {};
  for (const k of Object.keys(byIsl)) {
    for (const L of byIsl[k]) {
      if (L.id === lessonId) return L;
    }
  }
  return null;
}

async function checkOverflow(page, label, errors) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));
  if (metrics.scrollWidth > metrics.clientWidth + 1) {
    errors.push(`${label}: horizontal overflow scrollWidth=${metrics.scrollWidth} > clientWidth=${metrics.clientWidth}`);
  }
  return metrics;
}

async function playModeToCompletion(page, lesson, mode, errors) {
  const tab = page.locator(`.mode-tab[data-mode="${mode}"]`);
  await tab.click();
  const pool = lesson.problems.filter((p) => p.kind === mode);
  for (let step = 0; step < pool.length; step++) {
    await page.waitForSelector('.sci-prompt');
    const promptText = (await page.locator('.sci-prompt').textContent() || '').trim();
    const prob = pool.find((p) => p.prompt.trim() === promptText);
    if (!prob) {
      errors.push(`${lesson.id}/${mode}: could not match prompt "${promptText}"`);
      return;
    }
    if (mode === 'choice') {
      await page.locator(`.choice[data-choice="${prob.answer.replace(/"/g, '\\"')}"]`).click();
    } else if (mode === 'tf') {
      await page.locator(`.sci-tf-btn[data-val="${prob.answer ? 'true' : 'false'}"]`).click();
    } else if (mode === 'fill') {
      await page.fill('#ans', String(prob.answer));
      await page.click('#check');
    }
    await page.waitForSelector('.sci-explain');
    await page.click('#sci-next');
  }
  await page.waitForSelector('.result');
}

async function run() {
  fs.mkdirSync(SHOTS, { recursive: true });
  const data = loadScienceData();
  const { server, base } = await startServer();
  const executablePath = fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined;
  const browser = await chromium.launch({
    headless: true,
    executablePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const errors = [];
  const report = {};

  function attachErrorTrap(page, tag) {
    page.on('pageerror', (e) => errors.push(`${tag} pageerror: ${e}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`${tag} console.error: ${msg.text()}`);
    });
  }

  // ---- 1. Lobby (desktop + 390px mobile) ----
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'zh-TW' });
    const page = await ctx.newPage();
    attachErrorTrap(page, 'lobby-desktop');
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    const cardTexts = await page.locator('.subject-card h2').allTextContents();
    if (!cardTexts.includes('自然') || !cardTexts.includes('數學') || !cardTexts.includes('英文')) {
      errors.push(`lobby missing subject card: ${JSON.stringify(cardTexts)}`);
    }
    await page.screenshot({ path: path.join(SHOTS, 'lobby-desktop.png'), fullPage: true });
    report.lobbyDesktop = { cardTexts };
    await ctx.close();

    const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-TW' });
    const mpage = await mctx.newPage();
    attachErrorTrap(mpage, 'lobby-mobile');
    await mpage.goto(`${base}/`, { waitUntil: 'networkidle' });
    report.lobbyMobile = await checkOverflow(mpage, 'lobby-mobile', errors);
    await mpage.screenshot({ path: path.join(SHOTS, 'lobby-mobile.png'), fullPage: true });
    await mctx.close();
  }

  // ---- 2. Science Hub with Grade 2 player (friendly notice + native <a> cards) ----
  {
    const seedPlayers = JSON.stringify({ '2': '小寶', '5': '小華' });
    const seedEng = JSON.stringify({ 'e21-1': { stars: 2, modes: { en2zh: true, zh2en: true } } });
    const seedMath = JSON.stringify({ 'm21-count1': { stars: 1, modes: { scaffold: true } } });

    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'zh-TW' });
    const page = await ctx.newPage();
    attachErrorTrap(page, 'science-hub-desktop');
    await page.addInitScript(({ seedPlayers, seedEng, seedMath }) => {
      localStorage.setItem('english-isles-players', seedPlayers);
      localStorage.setItem('isles-active-grade', '2');
      localStorage.setItem('english-isles-g2s1', seedEng);
      localStorage.setItem('math-isles-g2s1', seedMath);
    }, { seedPlayers, seedEng, seedMath });

    await page.goto(`${base}/science/`, { waitUntil: 'networkidle' });
    const noticeVisible = await page.locator('#science-grade-notice').isVisible();
    const noticeText = await page.locator('#science-grade-notice').textContent();
    if (!noticeVisible || !/自然課從三年級開始/.test(noticeText || '')) {
      errors.push(`science-hub: G2 friendly notice missing or wrong: visible=${noticeVisible} text="${noticeText}"`);
    }
    const hrefs = await page.locator('#grade-grid a.sem-btn').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    const expectedHrefs = ['3-1', '3-2', '4-1', '4-2', '5-1', '5-2', '6-1', '6-2'].map((r) => `${r}/index.html`);
    if (JSON.stringify(hrefs) !== JSON.stringify(expectedHrefs)) {
      errors.push(`science-hub: hrefs mismatch ${JSON.stringify(hrefs)}`);
    }
    await page.screenshot({ path: path.join(SHOTS, 'science-hub-desktop.png'), fullPage: true });
    report.scienceHubDesktop = { noticeVisible, semLinks: hrefs.length };
    await ctx.close();

    const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-TW' });
    const mpage = await mctx.newPage();
    attachErrorTrap(mpage, 'science-hub-mobile');
    await mpage.addInitScript(({ seedPlayers, seedEng, seedMath }) => {
      localStorage.setItem('english-isles-players', seedPlayers);
      localStorage.setItem('isles-active-grade', '2');
      localStorage.setItem('english-isles-g2s1', seedEng);
      localStorage.setItem('math-isles-g2s1', seedMath);
    }, { seedPlayers, seedEng, seedMath });
    await mpage.goto(`${base}/science/`, { waitUntil: 'networkidle' });
    report.scienceHubMobile = await checkOverflow(mpage, 'science-hub-mobile', errors);
    await mpage.screenshot({ path: path.join(SHOTS, 'science-hub-mobile.png'), fullPage: true });
    await mctx.close();
  }

  // ---- 3. Science 3-1 full gameplay (choice + tf + fill + star scoring + localStorage isolation) ----
  {
    const seedPlayers = JSON.stringify({ '3': '小明', '5': '小華' });
    const seedEng = JSON.stringify({ 'e31-1': { stars: 3 } });
    const seedMath = JSON.stringify({ 'm31-shape2': { stars: 2 } });

    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'zh-TW' });
    const page = await ctx.newPage();
    attachErrorTrap(page, 'science-3-1-desktop');
    await page.addInitScript(({ seedPlayers, seedEng, seedMath }) => {
      localStorage.setItem('english-isles-players', seedPlayers);
      localStorage.setItem('english-isles-g3s1', seedEng);
      localStorage.setItem('math-isles-g3s1', seedMath);
    }, { seedPlayers, seedEng, seedMath });

    await page.goto(`${base}/science/3-1/`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(SHOTS, 'science-3-1-desktop.png'), fullPage: true });

    const lesson = findLesson(data, '3-1', 's31-plant-body');
    await page.locator('.unit-row[data-lesson="s31-plant-body"]').click();
    await playModeToCompletion(page, lesson, 'choice', errors);
    await playModeToCompletion(page, lesson, 'tf', errors);
    await playModeToCompletion(page, lesson, 'fill', errors);
    await page.click('#close-after');

    const starGot = (await page.locator('#star-got').textContent() || '').trim();
    const starAll = (await page.locator('#star-all').textContent() || '').trim();
    if (starGot !== '3' || starAll !== '15') {
      errors.push(`science-3-1: expected stars 3/15, got ${starGot}/${starAll}`);
    }

    const storageCheck = await page.evaluate(() => ({
      players: localStorage.getItem('english-isles-players'),
      eng: localStorage.getItem('english-isles-g3s1'),
      math: localStorage.getItem('math-isles-g3s1'),
      sci: localStorage.getItem('science-isles-g3s1'),
      sciRoute: localStorage.getItem('science-isles-route'),
      lastSubject: localStorage.getItem('isles-last-subject')
    }));
    if (storageCheck.players !== seedPlayers) errors.push('english-isles-players modified!');
    if (storageCheck.eng !== seedEng) errors.push('english-isles-g3s1 modified!');
    if (storageCheck.math !== seedMath) errors.push('math-isles-g3s1 modified!');
    if (!storageCheck.sci || JSON.parse(storageCheck.sci)['s31-plant-body'].stars !== 3) {
      errors.push(`science-isles-g3s1 invalid: ${storageCheck.sci}`);
    }

    // Verify lobby "繼續上次" points to science/3-1
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    const contVisible = await page.locator('#continue').isVisible();
    const contHref = await page.locator('#continue').getAttribute('href');
    const contText = (await page.locator('#continue').textContent() || '').trim();
    if (!contVisible || contHref !== 'science/3-1/index.html' || !contText.includes('自然')) {
      errors.push(`lobby continue mismatch: visible=${contVisible} href=${contHref} text="${contText}"`);
    }
    report.science31 = { starGot, starAll, contHref, contText, storageIntact: true };
    await ctx.close();

    // 3-1 mobile quiz screenshot (with SVG diagram)
    const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-TW' });
    const mpage = await mctx.newPage();
    attachErrorTrap(mpage, 'science-3-1-mobile');
    await mpage.goto(`${base}/science/3-1/`, { waitUntil: 'networkidle' });
    await mpage.locator('.unit-row[data-lesson="s31-magnet"]').click();
    await mpage.waitForSelector('.sci-prompt');
    await mpage.waitForTimeout(350);
    report.science31Mobile = await checkOverflow(mpage, 'science-3-1-mobile', errors);
    await mpage.screenshot({ path: path.join(SHOTS, 'science-3-1-quiz-mobile.png'), fullPage: false });
    await mctx.close();
  }

  // ---- 4. Science 5-1 (desktop + mobile quiz with SVG/table) ----
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'zh-TW' });
    const page = await ctx.newPage();
    attachErrorTrap(page, 'science-5-1-desktop');
    await page.goto(`${base}/science/5-1/`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(SHOTS, 'science-5-1-desktop.png'), fullPage: true });
    const lesson = findLesson(data, '5-1', 's51-acid-base');
    await page.locator('.unit-row[data-lesson="s51-acid-base"]').click();
    await playModeToCompletion(page, lesson, 'choice', errors);
    const starGot = (await page.locator('#star-got').textContent() || '').trim();
    if (starGot !== '1') errors.push(`science-5-1: expected starGot=1, got ${starGot}`);
    report.science51Desktop = { starGot };
    await ctx.close();

    const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-TW' });
    const mpage = await mctx.newPage();
    attachErrorTrap(mpage, 'science-5-1-mobile');
    await mpage.goto(`${base}/science/5-1/`, { waitUntil: 'networkidle' });
    await mpage.locator('.unit-row[data-lesson="s51-sun-day-season"]').click();
    await mpage.waitForSelector('.sci-prompt');
    await mpage.waitForTimeout(350);
    report.science51Mobile = await checkOverflow(mpage, 'science-5-1-mobile', errors);
    await mpage.screenshot({ path: path.join(SHOTS, 'science-5-1-quiz-mobile.png'), fullPage: false });
    await mctx.close();
  }

  // ---- 5. Science 6-2 (desktop + mobile quiz with lever SVG) ----
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'zh-TW' });
    const page = await ctx.newPage();
    attachErrorTrap(page, 'science-6-2-desktop');
    await page.goto(`${base}/science/6-2/`, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(SHOTS, 'science-6-2-desktop.png'), fullPage: true });
    const lesson = findLesson(data, '6-2', 's62-lever');
    await page.locator('.unit-row[data-lesson="s62-lever"]').click();
    await playModeToCompletion(page, lesson, 'tf', errors);
    const starGot = (await page.locator('#star-got').textContent() || '').trim();
    if (starGot !== '1') errors.push(`science-6-2: expected starGot=1, got ${starGot}`);
    report.science62Desktop = { starGot };
    await ctx.close();

    const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'zh-TW' });
    const mpage = await mctx.newPage();
    attachErrorTrap(mpage, 'science-6-2-mobile');
    await mpage.goto(`${base}/science/6-2/`, { waitUntil: 'networkidle' });
    await mpage.locator('.unit-row[data-lesson="s62-lever"]').click();
    await mpage.waitForSelector('.sci-prompt');
    await mpage.waitForTimeout(350);
    // Step until we see the lever figure or answer one question to capture explanation too
    const firstChoice = mpage.locator('.choice').first();
    await firstChoice.click();
    await mpage.waitForSelector('.sci-explain');
    report.science62Mobile = await checkOverflow(mpage, 'science-6-2-mobile', errors);
    await mpage.screenshot({ path: path.join(SHOTS, 'science-6-2-quiz-mobile.png'), fullPage: false });
    await mctx.close();
  }

  await browser.close();
  server.close();

  console.log(JSON.stringify({ ok: errors.length === 0, shotsDir: SHOTS, errors, report }, null, 2));
  if (errors.length) process.exit(1);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
