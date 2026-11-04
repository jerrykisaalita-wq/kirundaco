import puppeteer from 'puppeteer-core';

async function inspectNav() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));

  const navElem = await page.$('header > div');
  if (navElem) {
    await navElem.screenshot({ path: 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4/crop_navbar.png' });
    console.log('Saved crop_navbar.png');
  }

  const styles = await page.evaluate(() => {
    const el = document.querySelector('header > div');
    const comp = window.getComputedStyle(el);
    const beforeComp = window.getComputedStyle(el, '::before');
    const canvas = el.querySelector('canvas');
    return {
      border: comp.border,
      boxShadow: comp.boxShadow,
      background: comp.background,
      backdropFilter: comp.backdropFilter,
      hasCanvas: !!canvas,
      canvasHeight: canvas ? canvas.clientHeight : null,
      canvasWidth: canvas ? canvas.clientWidth : null,
      beforeBg: beforeComp.background,
      beforeBorder: beforeComp.border,
    };
  });
  console.log('Nav styles:', JSON.stringify(styles, null, 2));
  await browser.close();
}
inspectNav();

