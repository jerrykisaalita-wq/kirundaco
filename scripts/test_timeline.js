import puppeteer from 'puppeteer-core';

async function check() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 4500));

  // Let's test scroll offsets 0, 450, 900, 1350, 1800, 2250, 2700
  for (const y of [0, 450, 700, 900, 1350, 1800, 2700]) {
    await page.evaluate((targetY) => {
      window.scrollTo(0, targetY);
      if (window.__lenis) window.__lenis.scrollTo(targetY, { immediate: true });
    }, y);
    // wait a moment for requestAnimationFrame / scrollTrigger
    await new Promise(r => setTimeout(r, 300));

    const state = await page.evaluate(() => {
      const m1 = document.querySelector('#museum-module-1');
      const m2 = document.querySelector('#museum-module-2');
      const m3 = document.querySelector('#museum-module-3');
      const m4 = document.querySelector('#museum-module-4');
      const m2_h2 = document.querySelector('#museum-module-2 h2');
      const m2_char = m2_h2 ? m2_h2.querySelector('.split-char') : null;

      return {
        scrollY: window.scrollY,
        m1_op: m1 ? window.getComputedStyle(m1).opacity : null,
        m2_op: m2 ? window.getComputedStyle(m2).opacity : null,
        m2_vis: m2 ? window.getComputedStyle(m2).visibility : null,
        m2_char_op: m2_char ? window.getComputedStyle(m2_char).opacity : null,
        m2_char_y: m2_char ? window.getComputedStyle(m2_char).transform : null,
        m3_op: m3 ? window.getComputedStyle(m3).opacity : null,
        m4_op: m4 ? window.getComputedStyle(m4).opacity : null,
      };
    });
    console.log(`At targetY=${y}:`, state);
  }
  await browser.close();
}
check();

