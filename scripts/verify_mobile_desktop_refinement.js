import puppeteer from 'puppeteer-core';
import fs from 'fs';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function runVerification() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  console.log('--- 1. Testing First-Load Ring Loader (0 -> 100) ---');
  const loaderPage = await browser.newPage();
  await loaderPage.setViewport({ width: 1440, height: 900 });

  // Clear sessionStorage to guarantee fresh first visit
  await loaderPage.goto('http://localhost:4173/', { waitUntil: 'domcontentloaded' });
  await loaderPage.evaluate(() => sessionStorage.clear());
  await loaderPage.reload({ waitUntil: 'domcontentloaded' });

  // Wait 1.0 second into the loading ring animation
  await new Promise(r => setTimeout(r, 1000));
  await loaderPage.screenshot({ path: `${ARTIFACT_DIR}/verify_loader_ring_in_progress.png` });
  console.log('Saved verify_loader_ring_in_progress.png');

  // Wait for loader to reach 100% and fade away
  await new Promise(r => setTimeout(r, 2200));
  await loaderPage.screenshot({ path: `${ARTIFACT_DIR}/verify_loader_finished_hero.png` });
  console.log('Saved verify_loader_finished_hero.png');

  console.log('\n--- 2. Testing Desktop Liquid Glass Navbar & Hero ---');
  const desktopPage = await browser.newPage();
  await desktopPage.setViewport({ width: 1440, height: 900 });
  await desktopPage.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 3500));

  // Capture desktop navbar
  await desktopPage.screenshot({ path: `${ARTIFACT_DIR}/verify_desktop_liquid_glass_hero.png` });
  console.log('Saved verify_desktop_liquid_glass_hero.png');

  console.log('\n--- 3. Testing Mobile Portrait (390 x 844 iPhone 14) ---');
  const mobilePage = await browser.newPage();
  await mobilePage.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await mobilePage.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 3500));

  // Capture Mobile Position 1
  await mobilePage.screenshot({ path: `${ARTIFACT_DIR}/verify_mobile_pos1_intro.png` });
  console.log('Saved verify_mobile_pos1_intro.png');

  // Open mobile liquid glass menu expansion
  await mobilePage.evaluate(() => {
    const toggleBtn = document.querySelector('header button[aria-label="Toggle menu"]');
    if (toggleBtn) toggleBtn.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await mobilePage.screenshot({ path: `${ARTIFACT_DIR}/verify_mobile_liquid_glass_menu_expanded.png` });
  console.log('Saved verify_mobile_liquid_glass_menu_expanded.png');

  // Close menu and test scrollytelling positions
  await mobilePage.evaluate(() => {
    const toggleBtn = document.querySelector('header button[aria-label="Toggle menu"]');
    if (toggleBtn) toggleBtn.click();
  });
  await new Promise(r => setTimeout(r, 400));

  // Mobile Position 2 (Scroll progress ~0.35)
  await mobilePage.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(0.35);
  });
  await new Promise(r => setTimeout(r, 500));
  await mobilePage.screenshot({ path: `${ARTIFACT_DIR}/verify_mobile_pos2_pillars.png` });
  console.log('Saved verify_mobile_pos2_pillars.png');

  // Mobile Position 3 (Scroll progress ~0.65)
  await mobilePage.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(0.65);
  });
  await new Promise(r => setTimeout(r, 500));
  await mobilePage.screenshot({ path: `${ARTIFACT_DIR}/verify_mobile_pos3_deepdive.png` });
  console.log('Saved verify_mobile_pos3_deepdive.png');

  // Mobile Position 4 (Scroll progress ~1.0)
  await mobilePage.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(1.0);
  });
  await new Promise(r => setTimeout(r, 500));
  await mobilePage.screenshot({ path: `${ARTIFACT_DIR}/verify_mobile_pos4_cta.png` });
  console.log('Saved verify_mobile_pos4_cta.png');

  console.log('\n--- 4. Testing Subpage Smooth Reveal & Visibility ---');
  const subPage = await browser.newPage();
  await subPage.setViewport({ width: 1440, height: 900 });
  await subPage.goto('http://localhost:4173/barristers', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1200));

  const hiddenCount = await subPage.evaluate(() => {
    const all = Array.from(document.querySelectorAll('main *'));
    let hidden = 0;
    all.forEach(el => {
      const style = window.getComputedStyle(el);
      if (style.opacity === '0' || style.visibility === 'hidden') {
        if (el.innerText && el.innerText.trim().length > 0) {
          hidden++;
        }
      }
    });
    return hidden;
  });
  console.log(`BARRISTERS route hidden text count: ${hiddenCount}`);

  await browser.close();
  console.log('\nAll verifications completed successfully!');
}

runVerification().catch(err => {
  console.error('Verification failed:', err);
  process.exit(1);
});

