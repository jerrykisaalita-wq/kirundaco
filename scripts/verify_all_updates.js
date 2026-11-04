import puppeteer from 'puppeteer-core';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function run() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=swiftshader'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', err => {
    console.error('BROWSER ERROR:', err.message);
    errors.push(err.message);
  });
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('CONSOLE ERROR:', msg.text());
    }
  });

  // 1. Hero Page
  console.log('Navigating to http://localhost:4173/ ...');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 4500));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_hero_proicons_godrays.png') });
  console.log('Saved verify_hero_proicons_godrays.png');

  // 2. Barristers Page (Test Static Filter Bar & Grayscale Cards)
  console.log('Navigating to http://localhost:4173/barristers ...');
  await page.goto('http://localhost:4173/barristers', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));
  // Scroll down 400px to verify filter bar scrolls naturally and is not sticky
  await page.evaluate(() => window.scrollBy(0, 450));
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_barristers_filter_scroll.png') });
  console.log('Saved verify_barristers_filter_scroll.png');

  // 3. Barrister Detail Page (Test Full Color Portrait)
  console.log('Navigating to http://localhost:4173/barristers/robert-kirunda ...');
  await page.goto('http://localhost:4173/barristers/robert-kirunda', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_barrister_detail_color.png') });
  console.log('Saved verify_barrister_detail_color.png');

  await browser.close();

  if (errors.length > 0) {
    console.error('Errors encountered during tests:', errors);
    process.exit(1);
  } else {
    console.log('All visual verification tests completed with 0 errors!');
  }
}

run().catch(err => {
  console.error('Run failed:', err);
  process.exit(1);
});

