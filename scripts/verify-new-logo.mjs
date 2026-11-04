import puppeteer from 'puppeteer-core';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function verifyNewLogo() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 2 }
  });

  const page = await browser.newPage();
  
  // 1. Visit Hero Section
  console.log('--- 1. Testing Dark Hero Section Navbar ---');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  // Wait for initial loader if present
  await new Promise(r => setTimeout(r, 1200));

  // Screenshot navbar in dark mode
  const navElem = await page.$('header > div');
  if (navElem) {
    await navElem.screenshot({ path: `${ARTIFACT_DIR}/verify_logo_navbar_hero.png` });
    console.log('Saved verify_logo_navbar_hero.png');
  }

  // Full page view of hero with new navbar
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_hero_full_page.png` });
  console.log('Saved verify_hero_full_page.png');

  // 2. Scroll past hero into light content
  console.log('\n--- 2. Testing Scrolled Light Navbar ---');
  await page.evaluate(() => {
    window.scrollTo({ top: 3800, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 600));

  if (navElem) {
    await navElem.screenshot({ path: `${ARTIFACT_DIR}/verify_logo_navbar_scrolled.png` });
    console.log('Saved verify_logo_navbar_scrolled.png');
  }

  // 3. Mobile Viewport (iPhone 14 / modern device)
  console.log('\n--- 3. Testing Mobile Navbar ---');
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 3 });
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 600));

  const mobileNav = await page.$('header > div');
  if (mobileNav) {
    await mobileNav.screenshot({ path: `${ARTIFACT_DIR}/verify_logo_navbar_mobile.png` });
    console.log('Saved verify_logo_navbar_mobile.png');
  }

  await browser.close();
  console.log('Finished logo verification!');
}

verifyNewLogo();

