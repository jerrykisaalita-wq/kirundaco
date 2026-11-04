import puppeteer from 'puppeteer-core';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function runFinalCheck() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  
  // Test 1: Check loader timing & no 3D asset spinner
  console.log('--- 1. Testing 0.75s Loader & Absence of 3D asset spinner ---');
  await page.goto('http://localhost:4173/', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => sessionStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });

  // 400ms in: should see the loader ring
  await new Promise(r => setTimeout(r, 400));
  const hasLoaderAt400 = await page.evaluate(() => {
    return !!document.querySelector('.font-luxury.text-5xl');
  });
  console.log('Loader active at 400ms:', hasLoaderAt400);

  // 1200ms in: loader should be finished and gone
  await new Promise(r => setTimeout(r, 800));
  const hasSpinnerOrText = await page.evaluate(() => {
    const text = document.body.innerText;
    return text.includes('Rendering 3D Statue') || text.includes('Loading 3D');
  });
  console.log('Contains "Rendering 3D Statue" text anywhere in DOM:', hasSpinnerOrText);

  // Test 2: Check Cursor (must NOT have custom dot or ring in DOM)
  console.log('\n--- 2. Checking Cursor ---');
  const customCursorExists = await page.evaluate(() => {
    return document.querySelectorAll('div[style*="border-radius: 9999px"]').length > 20 ||
           !!document.querySelector('.luxury-cursor') ||
           !!document.querySelector('.custom-cursor');
  });
  console.log('Custom cursor elements detected:', customCursorExists);

  // Test 3: Check Navbar (Capture high-res cropped screenshot to verify no faint black line)
  console.log('\n--- 3. Capturing Final Clean Navbar ---');
  const navElem = await page.$('header > div');
  if (navElem) {
    await navElem.screenshot({ path: `${ARTIFACT_DIR}/final_clean_navbar.png` });
    console.log('Saved final_clean_navbar.png');
  }

  // Also capture full hero screenshot
  await page.screenshot({ path: `${ARTIFACT_DIR}/final_hero_desktop.png` });
  console.log('Saved final_hero_desktop.png');

  await browser.close();
  console.log('\nFinal checks completed successfully!');
}

runFinalCheck().catch(err => {
  console.error('Final check failed:', err);
  process.exit(1);
});

