import puppeteer from 'puppeteer-core';
import fs from 'fs';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function testHeroFlow() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1.5 }
  });

  const page = await browser.newPage();
  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => consoleLogs.push(`[PAGE ERROR] ${err.toString()}`));

  console.log('Navigating to http://localhost:4173...');
  await page.goto('http://localhost:4173', { waitUntil: 'networkidle0', timeout: 30000 });

  // Wait 1.2s for initial loading screen and Module 1 typewriter entrance to complete
  await new Promise(r => setTimeout(r, 1200));

  // 1. Capture Stage 1
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_flow_v2_stage1.png` });
  console.log('Captured Stage 1 (Initial Typewriter)');

  // Verify Module 1 visibility and character opacities
  const stage1State = await page.evaluate(() => {
    const m1 = document.getElementById('museum-module-1');
    const m2 = document.getElementById('museum-module-2');
    const chars = Array.from(m1?.querySelectorAll('.split-char') || []).map(el => {
      const s = window.getComputedStyle(el);
      return { text: el.textContent, opacity: s.opacity, transform: s.transform };
    });
    return {
      m1Visible: window.getComputedStyle(m1).opacity,
      m2Visible: window.getComputedStyle(m2).opacity,
      totalChars: chars.length,
      sampleChars: chars.slice(0, 5),
    };
  });
  console.log('Stage 1 State:', JSON.stringify(stage1State, null, 2));

  // Get total hero track height
  const heroInfo = await page.evaluate(() => {
    const el = document.getElementById('museum-scrollytelling');
    return {
      totalHeight: el ? el.offsetHeight : 0,
      viewportHeight: window.innerHeight,
      scrollable: el ? el.offsetHeight - window.innerHeight : 0
    };
  });
  console.log('Hero Info:', heroInfo);

  // 2. Smoothly scroll to Stage 2 (scroll 33.3% = index 1)
  console.log('Scrolling forward to Stage 2...');
  const stage2ScrollY = (heroInfo.scrollable / 3) * 1;
  await page.evaluate((y) => {
    window.scrollTo({ top: y, behavior: 'auto' });
  }, stage2ScrollY);
  await new Promise(r => setTimeout(r, 900));

  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_flow_v2_stage2.png` });
  console.log('Captured Stage 2');

  const stage2State = await page.evaluate(() => {
    const m1 = document.getElementById('museum-module-1');
    const m2 = document.getElementById('museum-module-2');
    const m3 = document.getElementById('museum-module-3');
    const chars = Array.from(m2?.querySelectorAll('.split-char') || []).map(el => {
      const s = window.getComputedStyle(el);
      return { text: el.textContent, opacity: s.opacity };
    });
    return {
      m1Opacity: window.getComputedStyle(m1).opacity,
      m2Opacity: window.getComputedStyle(m2).opacity,
      m3Opacity: window.getComputedStyle(m3).opacity,
      m2CharsCount: chars.length,
      sampleChars: chars.slice(0, 5),
    };
  });
  console.log('Stage 2 State:', JSON.stringify(stage2State, null, 2));

  // 3. Smoothly scroll to Stage 3 (scroll 66.6% = index 2)
  console.log('Scrolling forward to Stage 3...');
  const stage3ScrollY = (heroInfo.scrollable / 3) * 2;
  await page.evaluate((y) => {
    window.scrollTo({ top: y, behavior: 'auto' });
  }, stage3ScrollY);
  await new Promise(r => setTimeout(r, 900));

  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_flow_v2_stage3.png` });
  console.log('Captured Stage 3');

  // 4. Smoothly scroll to Stage 4 (scroll 100% = index 3)
  console.log('Scrolling forward to Stage 4...');
  const stage4ScrollY = heroInfo.scrollable;
  await page.evaluate((y) => {
    window.scrollTo({ top: y, behavior: 'auto' });
  }, stage4ScrollY);
  await new Promise(r => setTimeout(r, 900));

  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_flow_v2_stage4.png` });
  console.log('Captured Stage 4');

  // 5. Test Reverse Scroll back to Stage 2
  console.log('Reverse scrolling back to Stage 2...');
  await page.evaluate((y) => {
    window.scrollTo({ top: y, behavior: 'auto' });
  }, stage2ScrollY);
  await new Promise(r => setTimeout(r, 900));

  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_flow_v2_reverse_stage2.png` });
  console.log('Captured Reverse Scroll Stage 2');

  const reverseStage2State = await page.evaluate(() => {
    const m1 = document.getElementById('museum-module-1');
    const m2 = document.getElementById('museum-module-2');
    const m3 = document.getElementById('museum-module-3');
    return {
      m1Opacity: window.getComputedStyle(m1).opacity,
      m2Opacity: window.getComputedStyle(m2).opacity,
      m3Opacity: window.getComputedStyle(m3).opacity,
    };
  });
  console.log('Reverse Stage 2 State:', JSON.stringify(reverseStage2State, null, 2));

  console.log('\nAll Console Logs:');
  consoleLogs.forEach(l => console.log('  ', l));

  await browser.close();
  console.log('\nVerification run finished successfully.');
}

testHeroFlow().catch(console.error);

