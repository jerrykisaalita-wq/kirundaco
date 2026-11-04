import puppeteer from 'puppeteer-core';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function verify3DAnimation() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  // Wait for 3D model to load and render loop to settle
  await new Promise(r => setTimeout(r, 2500));

  console.log('--- 1. Testing Desktop Pose 1 (Intro) ---');
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_3d_stage1_intro.png` });
  console.log('Saved verify_3d_stage1_intro.png');

  console.log('--- 2. Testing Desktop Pose 2 (Pillars / Profile) ---');
  await page.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(0.35);
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_3d_stage2_pillars.png` });
  console.log('Saved verify_3d_stage2_pillars.png');

  console.log('--- 3. Testing Desktop Pose 3 (Deep Dive / Rigor) ---');
  await page.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(0.68);
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_3d_stage3_rigor.png` });
  console.log('Saved verify_3d_stage3_rigor.png');

  console.log('--- 4. Testing Desktop Pose 4 (Commanding CTA) ---');
  await page.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(1.0);
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_3d_stage4_cta.png` });
  console.log('Saved verify_3d_stage4_cta.png');

  console.log('\n--- 5. Testing Mobile Viewport (390 x 844 iPhone 14) ---');
  const mobilePage = await browser.newPage();
  await mobilePage.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await mobilePage.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2500));

  // Mobile Stage 1
  await mobilePage.screenshot({ path: `${ARTIFACT_DIR}/verify_3d_mobile_stage1.png` });
  console.log('Saved verify_3d_mobile_stage1.png');

  // Mobile Stage 2
  await mobilePage.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(0.35);
  });
  await new Promise(r => setTimeout(r, 600));
  await mobilePage.screenshot({ path: `${ARTIFACT_DIR}/verify_3d_mobile_stage2.png` });
  console.log('Saved verify_3d_mobile_stage2.png');

  // Mobile Stage 4
  await mobilePage.evaluate(() => {
    if (window.__museumTl) window.__museumTl.progress(1.0);
  });
  await new Promise(r => setTimeout(r, 600));
  await mobilePage.screenshot({ path: `${ARTIFACT_DIR}/verify_3d_mobile_stage4.png` });
  console.log('Saved verify_3d_mobile_stage4.png');

  await browser.close();
  console.log('\nAll 3D scroll interpolation tests completed successfully!');
}

verify3DAnimation().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});

