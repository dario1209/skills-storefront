#!/usr/bin/env node
// Look at a site the way a visitor does: scroll it, take screenshots, and record
// the fonts, colors and motion techniques the browser reports.
//
//   node capture.mjs <url> <output-folder> [--mobile] [--reduced-motion] [--frames 6]
//
// Needs Playwright, looked up from the folder you run this in:
//   npm install playwright && npx playwright install chromium
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const framesAt = args.indexOf('--frames');
const maxFrames = framesAt === -1 ? 6 : Number(args.splice(framesAt, 2)[1]);
const mobile = args.includes('--mobile');
const reducedMotion = args.includes('--reduced-motion');
const [url, out] = args.filter((a) => !a.startsWith('--'));
if (!url || !out || !(maxFrames >= 1)) {
  console.error('Usage: node capture.mjs <url> <output-folder> [--mobile] [--reduced-motion] [--frames 6]');
  process.exit(1);
}

let chromium;
try {
  const require = createRequire(join(process.cwd(), 'package.json'));
  const mod = await import(pathToFileURL(require.resolve('playwright')).href);
  chromium = mod.chromium ?? mod.default.chromium;
} catch {
  console.error('Playwright is not installed here. Run: npm install playwright && npx playwright install chromium');
  process.exit(1);
}

const folder = resolve(out);
await mkdir(folder, { recursive: true });
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: reducedMotion ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

  // Some hosts refuse automated browsers. Report that instead of showing a page full of holes.
  const images = { loaded: 0, refused: 0, refusedBy: new Set() };
  const refuse = (link) => { images.refused++; images.refusedBy.add(new URL(link).host); };
  page.on('response', (r) => {
    if (r.request().resourceType() !== 'image' || !r.url().startsWith('http')) return;
    if (r.status() >= 400) refuse(r.url());
    else images.loaded++;
  });
  page.on('requestfailed', (r) => {
    const reason = r.failure()?.errorText ?? '';
    if (r.resourceType() === 'image' && r.url().startsWith('http') && !reason.includes('ABORTED')) refuse(r.url());
  });

  const response = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
  const status = response?.status() ?? null;
  await page.waitForTimeout(3000); // intros and web fonts

  const prefix = mobile ? 'mobile' : 'desktop';
  const height = page.viewportSize().height;
  let frames = 0;
  let last = -1;
  for (; frames < maxFrames; frames++) {
    await page.screenshot({ path: join(folder, `${prefix}-${frames + 1}.png`) });
    // Real wheel events, so that smooth-scroll libraries and scroll effects respond.
    if (mobile) await page.evaluate((y) => window.scrollBy(0, y), height * 0.85);
    else {
      await page.mouse.move(720, 450);
      for (let i = 0; i < 8; i++) {
        await page.mouse.wheel(0, (height * 0.85) / 8);
        await page.waitForTimeout(40);
      }
    }
    await page.waitForTimeout(1100);
    const y = await page.evaluate(() => Math.round(window.scrollY));
    if (y === last) { frames++; break; }
    last = y;
  }

  const facts = await page.evaluate(() => {
    const fonts = {}, colors = {}, sizes = {};
    const add = (o, k, n) => { o[k] = (o[k] ?? 0) + n; };
    const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k]) => k);
    let animated = 0;
    const elements = [];
    const walk = (root) => {
      for (const el of root.querySelectorAll('*')) {
        if (el.checkVisibility?.() !== false) elements.push(el);
        if (el.shadowRoot) walk(el.shadowRoot);
      }
    };
    walk(document);
    for (const el of elements) {
      const s = getComputedStyle(el);
      if (s.animationName !== 'none' || (s.transitionDuration !== '0s' && s.transitionProperty !== 'none')) animated++;
      const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join('');
      if (text) {
        add(fonts, s.fontFamily.split(',')[0].replace(/["']/g, ''), text.length);
        add(sizes, s.fontSize, text.length);
        add(colors, `text ${s.color}`, text.length);
      }
      if (!['rgba(0, 0, 0, 0)', 'transparent'].includes(s.backgroundColor)) {
        add(colors, `background ${s.backgroundColor}`, (el.offsetWidth * el.offsetHeight) / 1000);
      }
    }
    return {
      title: document.title,
      fonts: top(fonts, 6),
      largestText: Object.keys(sizes).sort((a, b) => parseFloat(b) - parseFloat(a)).slice(0, 4),
      mostUsedTextSizes: top(sizes, 4),
      colors: top(colors, 10),
      canvases: document.querySelectorAll('canvas').length,
      videos: document.querySelectorAll('video').length,
      animatedElements: animated,
      libraries: ['gsap', 'ScrollTrigger', 'Lenis', 'THREE', 'barba'].filter((n) => n in window),
      overflowsSideways: document.documentElement.scrollWidth > window.innerWidth + 1,
      links: [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.href).filter((h) => h.startsWith('http')))].slice(0, 500),
    };
  });

  const report = { url, finalUrl: page.url(), status, frames, ...facts, images: { ...images, refusedBy: [...images.refusedBy] }, errors: errors.slice(0, 10) };
  await writeFile(join(folder, `${prefix}-facts.json`), JSON.stringify(report, null, 2));
  const { links, ...summary } = report;
  console.log(JSON.stringify({ ...summary, links: links.length }, null, 2));
  if (images.refused > images.loaded) console.error('WARNING: most images were refused, so these screenshots are incomplete. Do not judge imagery from them.');
  if (status >= 400) process.exitCode = 2;
} finally {
  await browser.close();
}
