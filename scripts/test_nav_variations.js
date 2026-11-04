import puppeteer from 'puppeteer-core';

async function testVariations() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));

  const selector = 'header > div';
  let nav = await page.$(selector);

  // 1. Current
  await nav.screenshot({ path: 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4/nav_current.png' });

  // 2. Hide canvas
  await page.evaluate(() => {
    const canvas = document.querySelector('header canvas');
    if (canvas) canvas.style.display = 'none';
  });
  nav = await page.$(selector);
  await nav.screenshot({ path: 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4/nav_no_canvas.png' });

  // 3. CSS clean blur
  await page.evaluate(() => {
    const headerDiv = document.querySelector('header > div');
    headerDiv.style.backdropFilter = 'blur(24px) saturate(190%) brightness(1.08)';
    headerDiv.style.webkitBackdropFilter = 'blur(24px) saturate(190%) brightness(1.08)';
  });
  nav = await page.$(selector);
  await nav.screenshot({ path: 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4/nav_css_blur_only.png' });

  console.log('Saved nav_current.png, nav_no_canvas.png, nav_css_blur_only.png');
  await browser.close();
}
testVariations();

