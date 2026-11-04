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

  await page.evaluate(() => {
    const buttons = document.querySelectorAll('button[aria-label*="Module"]');
    console.log('Found buttons:', buttons.length);
    if (buttons[1]) buttons[1].click();
  });
  await new Promise(r => setTimeout(r, 2000));

  const state = await page.evaluate(() => {
    const mod2 = document.querySelector('#museum-module-2');
    const h2 = document.querySelector('#museum-module-2 h2');
    return {
      scrollY: window.scrollY,
      mod2_style: mod2 ? mod2.getAttribute('style') : null,
      mod2_vis: mod2 ? window.getComputedStyle(mod2).visibility : null,
      mod2_op: mod2 ? window.getComputedStyle(mod2).opacity : null,
      h2_text: h2 ? h2.textContent : null,
      h2_vis: h2 ? window.getComputedStyle(h2).visibility : null,
      h2_op: h2 ? window.getComputedStyle(h2).opacity : null,
      h2_firstChar: h2 && h2.querySelector('.split-char') ? {
        text: h2.querySelector('.split-char').textContent,
        style: h2.querySelector('.split-char').getAttribute('style'),
        vis: window.getComputedStyle(h2.querySelector('.split-char')).visibility,
        op: window.getComputedStyle(h2.querySelector('.split-char')).opacity
      } : null
    };
  });
  console.log('State after clicking tick 1:', JSON.stringify(state, null, 2));
  await browser.close();
}
check();

