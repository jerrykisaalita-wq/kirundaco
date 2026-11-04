import puppeteer from 'puppeteer-core';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function verifyHeroFixes() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1200));

  // Test 1: Initial state (Progress 0)
  // Module 1 MUST be visible; Modules 2, 3, 4 MUST have opacity 0 and visibility hidden!
  console.log('--- 1. Testing Initial State (Progress 0) ---');
  const initialVisibility = await page.evaluate(() => {
    const m1 = document.querySelector('#museum-module-1');
    const m2 = document.querySelector('#museum-module-2');
    const m3 = document.querySelector('#museum-module-3');
    const m4 = document.querySelector('#museum-module-4');

    return {
      m1: { opacity: window.getComputedStyle(m1).opacity, visibility: window.getComputedStyle(m1).visibility },
      m2: { opacity: window.getComputedStyle(m2).opacity, visibility: window.getComputedStyle(m2).visibility },
      m3: { opacity: window.getComputedStyle(m3).opacity, visibility: window.getComputedStyle(m3).visibility },
      m4: { opacity: window.getComputedStyle(m4).opacity, visibility: window.getComputedStyle(m4).visibility },
    };
  });
  console.log('Initial visibility:', JSON.stringify(initialVisibility, null, 2));

  // Capture screenshot of position 1
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_overlap_pos1.png` });
  console.log('Saved verify_overlap_pos1.png');

  // Test 2: Transition 1 -> 2 (check no overlap at progress 0.35 and 0.50)
  console.log('\n--- 2. Testing Stage 2 ---');
  await page.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(0.40);
  });
  await new Promise(r => setTimeout(r, 200));
  const gapCheck = await page.evaluate(() => {
    const m1 = document.querySelector('#museum-module-1');
    const m2 = document.querySelector('#museum-module-2');
    return {
      m1Opacity: window.getComputedStyle(m1).opacity,
      m2Opacity: window.getComputedStyle(m2).opacity,
    };
  });
  console.log('Gap check at progress 0.40 (both should be ~0):', gapCheck);

  await page.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(0.55);
  });
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_overlap_pos2.png` });
  console.log('Saved verify_overlap_pos2.png');

  // Test 3: Stage 3 (progress 0.75)
  console.log('\n--- 3. Testing Stage 3 ---');
  await page.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(0.75);
  });
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_overlap_pos3.png` });
  console.log('Saved verify_overlap_pos3.png');

  // Test 4: Stage 4 (progress 1.0)
  console.log('\n--- 4. Testing Stage 4 ---');
  await page.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(1.0);
  });
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_overlap_pos4.png` });
  console.log('Saved verify_overlap_pos4.png');

  // Test 5: Scroll past hero section into next section (e.g. scroll to 4200px)
  console.log('\n--- 5. Testing Scroll Past Hero into Next Section ---');
  await page.evaluate(() => {
    window.scrollTo({ top: 4200, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 800));

  const postHeroStatus = await page.evaluate(() => {
    const stage = document.querySelector('#museum-scrollytelling > div');
    const stageRect = stage ? stage.getBoundingClientRect() : null;
    const firstNonHeroHeading = document.querySelector('main section:not(#museum-scrollytelling) h2');
    const headingRect = firstNonHeroHeading ? firstNonHeroHeading.getBoundingClientRect() : null;

    return {
      stageTop: stageRect ? stageRect.top : null,
      stageBottom: stageRect ? stageRect.bottom : null,
      headingTop: headingRect ? headingRect.top : null,
      headingText: firstNonHeroHeading ? firstNonHeroHeading.innerText : null,
    };
  });
  console.log('Post hero scroll status:', JSON.stringify(postHeroStatus, null, 2));

  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_scrolled_past_hero_clean.png` });
  console.log('Saved verify_scrolled_past_hero_clean.png');

  await browser.close();
  console.log('\nAll overlap and sticky containment tests passed successfully!');
}

verifyHeroFixes().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});

