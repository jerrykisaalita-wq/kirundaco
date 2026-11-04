import puppeteer from 'puppeteer-core';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function test() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=swiftshader'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', err => {
    console.error('PAGE ERROR:', err.message);
    errors.push(err.message);
  });
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('BROWSER ERROR:', msg.text());
    }
  });

  // 1. Verify Hero Page
  console.log('Navigating to http://localhost:4173/ ...');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 4500));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_hero_pristine_statue_no_red.png') });
  console.log('Saved verify_hero_pristine_statue_no_red.png');

  // Test Hero scrolling across milestones
  console.log('Testing smooth scroll through hero milestones...');
  await page.evaluate(() => {
    window.scrollBy({ top: 1200, behavior: 'smooth' });
  });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_hero_milestone_scroll.png') });
  console.log('Saved verify_hero_milestone_scroll.png');

  // 2. Verify About Us Page Scroll Animations
  console.log('Navigating to http://localhost:4173/about-us ...');
  await page.goto('http://localhost:4173/about-us', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));
  await page.evaluate(() => {
    window.scrollBy({ top: 500, behavior: 'smooth' });
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_about_us_scroll.png') });
  console.log('Saved verify_about_us_scroll.png');

  // 3. Verify Specialties Page Scroll Animations
  console.log('Navigating to http://localhost:4173/specialties ...');
  await page.goto('http://localhost:4173/specialties', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));
  await page.evaluate(() => {
    window.scrollBy({ top: 500, behavior: 'smooth' });
  });
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_specialties_scroll.png') });
  console.log('Saved verify_specialties_scroll.png');

  await browser.close();

  if (errors.length > 0) {
    console.error('Tests failed with errors:', errors);
    process.exit(1);
  } else {
    console.log('All buttery scroll & animation tests completed with 0 errors!');
  }
}

test().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});

