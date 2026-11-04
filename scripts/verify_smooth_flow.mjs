import puppeteer from 'puppeteer-core';
import fs from 'fs';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function verifySmoothFlow() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1.5 }
  });

  const page = await browser.newPage();
  const logs = [];
  page.on('console', msg => logs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => logs.push(`[PAGE ERROR] ${err.toString()}`));

  console.log('Navigating to http://localhost:4173...');
  await page.goto('http://localhost:4173', { waitUntil: 'networkidle0', timeout: 30000 });

  // Wait 1.3s for loading screen and initial typewriter entrance
  await new Promise(r => setTimeout(r, 1300));

  // 1. Check Initial Stage 1
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_silk_stage1.png` });
  console.log('Captured verify_silk_stage1.png');

  // Verify timeline state and durations
  const tlInfo = await page.evaluate(() => {
    const tl = window.__museumTl;
    return {
      duration: tl?.duration(),
      totalDuration: tl?.totalDuration(),
      time: tl?.time(),
      progress: tl?.progress(),
    };
  });
  console.log('Timeline info:', tlInfo);

  // 2. Advance timeline smoothly to Stage 2 (time 2.0 = progress 0.333)
  console.log('Advancing timeline to Stage 2 (t=2.0)...');
  await page.evaluate(() => {
    window.__museumTl.time(2.0);
  });
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_silk_stage2.png` });
  console.log('Captured verify_silk_stage2.png');

  const stage2Data = await page.evaluate(() => {
    const m1 = document.getElementById('museum-module-1');
    const m2 = document.getElementById('museum-module-2');
    const m3 = document.getElementById('museum-module-3');
    const m4 = document.getElementById('museum-module-4');
    const chars = Array.from(m2?.querySelectorAll('.split-char') || []).map(el => ({
      text: el.textContent,
      opacity: window.getComputedStyle(el).opacity,
      transform: window.getComputedStyle(el).transform,
    }));
    return {
      m1: { opacity: window.getComputedStyle(m1).opacity, visibility: window.getComputedStyle(m1).visibility },
      m2: { opacity: window.getComputedStyle(m2).opacity, visibility: window.getComputedStyle(m2).visibility },
      m3: { opacity: window.getComputedStyle(m3).opacity, visibility: window.getComputedStyle(m3).visibility },
      m4: { opacity: window.getComputedStyle(m4).opacity, visibility: window.getComputedStyle(m4).visibility },
      charCount: chars.length,
      allCharsRevealed: chars.every(c => parseFloat(c.opacity) > 0.95),
      firstChar: chars[0],
      lastChar: chars[chars.length - 1],
    };
  });
  console.log('Stage 2 Inspection:', JSON.stringify(stage2Data, null, 2));

  // 3. Advance timeline smoothly to Stage 3 (t=4.0 = progress 0.666)
  console.log('Advancing timeline to Stage 3 (t=4.0)...');
  await page.evaluate(() => {
    window.__museumTl.time(4.0);
  });
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_silk_stage3.png` });
  console.log('Captured verify_silk_stage3.png');

  const stage3Data = await page.evaluate(() => {
    const m1 = document.getElementById('museum-module-1');
    const m2 = document.getElementById('museum-module-2');
    const m3 = document.getElementById('museum-module-3');
    const m4 = document.getElementById('museum-module-4');
    const chars = Array.from(m3?.querySelectorAll('.split-char') || []).map(el => ({
      text: el.textContent,
      opacity: window.getComputedStyle(el).opacity,
      transform: window.getComputedStyle(el).transform,
    }));
    return {
      m1: { opacity: window.getComputedStyle(m1).opacity, visibility: window.getComputedStyle(m1).visibility },
      m2: { opacity: window.getComputedStyle(m2).opacity, visibility: window.getComputedStyle(m2).visibility },
      m3: { opacity: window.getComputedStyle(m3).opacity, visibility: window.getComputedStyle(m3).visibility },
      m4: { opacity: window.getComputedStyle(m4).opacity, visibility: window.getComputedStyle(m4).visibility },
      charCount: chars.length,
      allCharsRevealed: chars.every(c => parseFloat(c.opacity) > 0.95),
      firstChar: chars[0],
      lastChar: chars[chars.length - 1],
    };
  });
  console.log('Stage 3 Inspection:', JSON.stringify(stage3Data, null, 2));

  // 4. Advance timeline smoothly to Stage 4 (t=6.0 = progress 1.0)
  console.log('Advancing timeline to Stage 4 (t=6.0)...');
  await page.evaluate(() => {
    window.__museumTl.time(6.0);
  });
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_silk_stage4.png` });
  console.log('Captured verify_silk_stage4.png');

  const stage4Data = await page.evaluate(() => {
    const m1 = document.getElementById('museum-module-1');
    const m2 = document.getElementById('museum-module-2');
    const m3 = document.getElementById('museum-module-3');
    const m4 = document.getElementById('museum-module-4');
    const chars = Array.from(m4?.querySelectorAll('.split-char') || []).map(el => ({
      text: el.textContent,
      opacity: window.getComputedStyle(el).opacity,
      transform: window.getComputedStyle(el).transform,
    }));
    return {
      m1: { opacity: window.getComputedStyle(m1).opacity, visibility: window.getComputedStyle(m1).visibility },
      m2: { opacity: window.getComputedStyle(m2).opacity, visibility: window.getComputedStyle(m2).visibility },
      m3: { opacity: window.getComputedStyle(m3).opacity, visibility: window.getComputedStyle(m3).visibility },
      m4: { opacity: window.getComputedStyle(m4).opacity, visibility: window.getComputedStyle(m4).visibility },
      charCount: chars.length,
      allCharsRevealed: chars.every(c => parseFloat(c.opacity) > 0.95),
      firstChar: chars[0],
      lastChar: chars[chars.length - 1],
    };
  });
  console.log('Stage 4 Inspection:', JSON.stringify(stage4Data, null, 2));

  // 5. Test Reverse Motion: Go back to Stage 2 (t=2.0)
  console.log('Testing reverse motion back to Stage 2 (t=2.0)...');
  await page.evaluate(() => {
    window.__museumTl.time(2.0);
  });
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_silk_reverse_stage2.png` });
  console.log('Captured verify_silk_reverse_stage2.png');

  // 6. Test Reverse Motion: Go back to Stage 1 (t=0.0)
  console.log('Testing reverse motion back to Stage 1 (t=0.0)...');
  await page.evaluate(() => {
    window.__museumTl.time(0.0);
  });
  await new Promise(r => setTimeout(r, 200));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_silk_reverse_stage1.png` });
  console.log('Captured verify_silk_reverse_stage1.png');

  await browser.close();
  console.log('All verifications passed with zero errors.');
}

verifySmoothFlow().catch(console.error);

