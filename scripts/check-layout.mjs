// Check column geometry in the production HTML at the widths used by visitors.
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome',
});
try {
  const page = await browser.newPage();
  const cases = [
    ['works', '.archive-group .worksgrid', [2, 2, 3]],
    ['works/dr-tu', '.case-grid.portrait-grid', [2, 3, 4]],
    ['works/wen8', '.case-grid', [2, 3, 3]],
    ['about', '.resume-layout', [1, 2, 2]],
  ];
  for (const [route, selector, expected] of cases) {
    const html = await readFile(resolve('dist', route, 'index.html'), 'utf8');
    for (const [i, width] of [375, 768, 1440].entries()) {
      await page.setViewportSize({ width, height: 900 });
      await page.setContent(html, { waitUntil: 'domcontentloaded' });
      const geometry = await page.locator(selector).first().evaluate(el => {
        const children = Array.from(el.children, child => child.getBoundingClientRect());
        return {
          cols: children.filter(rect => Math.abs(rect.top - children[0].top) < 2).length,
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      assert.deepEqual(geometry, { cols: expected[i], overflow: false }, route + ' at ' + width);
    }
  }
} finally {
  await browser.close();
}
