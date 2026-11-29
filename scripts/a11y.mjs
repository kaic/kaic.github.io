#!/usr/bin/env node
// Accessibility and layout checks against the static export in ./out.
// Usage: npm run build && npm run a11y [-- --shots <dir>]
// Set CHROMIUM_PATH to use a specific Chromium binary.
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright-core';

const OUT = join(process.cwd(), 'out');
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];
const THEMES = ['light', 'dark'];
const LOCALES = ['en', 'pt-br'];
const MAX_TABS = 80;
const shotsDir = process.argv.includes('--shots')
  ? process.argv[process.argv.indexOf('--shots') + 1]
  : null;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
};

if (!existsSync(OUT)) {
  console.error('out/ not found. Run `npm run build` first.');
  process.exit(1);
}

const server = createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0]);
  let file = normalize(join(OUT, urlPath));
  if (!file.startsWith(OUT)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) {
    file = join(file, 'index.html');
  }
  if (!existsSync(file)) {
    res.writeHead(404).end('not found');
    return;
  }
  res.writeHead(200, {
    'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
  });
  res.end(readFileSync(file));
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
});

let failures = 0;
const fail = message => {
  failures += 1;
  console.error(`  FAIL ${message}`);
};

const open = async (theme, locale, width) => {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
  });
  await context.addInitScript(
    ([t, l]) => {
      localStorage.setItem('mm-theme', t);
      localStorage.setItem('preferred-locale', l);
    },
    [theme, locale]
  );
  // Offline-safe: block analytics and the GitHub API.
  await context.route('**/*', route =>
    route.request().url().startsWith(base) ? route.continue() : route.abort()
  );
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForSelector('h1');
  await page.waitForFunction(
    l => document.documentElement.innerText.length > 200 && !!l,
    locale
  );
  await page.waitForTimeout(300);
  return { context, page };
};

for (const theme of THEMES) {
  for (const locale of LOCALES) {
    console.log(`[${theme} / ${locale}]`);
    const { context, page } = await open(theme, locale, 1280);

    const applied = await page.evaluate(() =>
      document.documentElement.getAttribute('data-theme')
    );
    if (applied !== theme)
      fail(`data-theme is "${applied}", expected "${theme}"`);

    // Fonts: the design-system families must resolve (a broken next/font
    // setup silently falls back to the browser default serif). The
    // "Fallback" face only exists when next/font emitted its CSS.
    const families = await page.evaluate(() => ({
      body: getComputedStyle(document.querySelector('.mm')).fontFamily,
      heading: getComputedStyle(document.querySelector('h1')).fontFamily,
    }));
    if (!/IBM Plex Sans Fallback/.test(families.body)) {
      fail(`body font is not IBM Plex Sans: ${families.body}`);
    }
    if (!/Source Serif 4 Fallback/.test(families.heading)) {
      fail(`heading font is not Source Serif 4: ${families.heading}`);
    }

    const { violations } = await new AxeBuilder({ page })
      .withTags(TAGS)
      .analyze();
    for (const v of violations) {
      fail(`axe ${v.id} (${v.impact}): ${v.help} [${v.nodes.length} nodes]`);
      for (const node of v.nodes.slice(0, 3)) {
        console.error(`       ${node.target.join(' ')}`);
      }
    }

    // Keyboard: every focus stop must show a visible outline of at least 2px.
    let stops = 0;
    for (let i = 0; i < MAX_TABS; i += 1) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const style = getComputedStyle(el);
        const first = !el.hasAttribute('data-a11y-seen');
        el.setAttribute('data-a11y-seen', '');
        return {
          first,
          label: `${el.tagName} ${el.getAttribute('aria-label') ?? el.textContent?.trim().slice(0, 30) ?? ''}`,
          outlineStyle: style.outlineStyle,
          outlineWidth: parseFloat(style.outlineWidth),
        };
      });
      if (!info) continue;
      if (!info.first) break;
      stops += 1;
      if (info.outlineStyle === 'none' || info.outlineWidth < 2) {
        fail(`no visible focus ring on ${info.label}`);
      }
    }
    console.log(`  keyboard: ${stops} focus stops checked`);

    if (shotsDir) {
      mkdirSync(shotsDir, { recursive: true });
      await page.screenshot({
        path: join(shotsDir, `home-${theme}-${locale}.png`),
        fullPage: true,
      });
    }
    await context.close();
  }
}

// Reflow: no horizontal page scroll at 320px.
for (const theme of THEMES) {
  const { context, page } = await open(theme, 'en', 320);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  console.log(`[${theme} / 320px] horizontal overflow: ${overflow}px`);
  if (overflow > 0)
    fail(`page scrolls horizontally at 320px (+${overflow}px, ${theme})`);
  if (shotsDir) {
    await page.screenshot({
      path: join(shotsDir, `home-${theme}-320.png`),
      fullPage: true,
    });
  }
  await context.close();
}

await browser.close();
server.close();

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log('\nAll accessibility and layout checks passed.');
