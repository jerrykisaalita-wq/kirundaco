import puppeteer from 'puppeteer-core';

async function testMouseWheelScrub() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1.5 }
  });

  const page = await browser.newPage();
  console.log('Navigating to http://localhost:4173...');
  await page.goto('http://localhost:4173', { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1300));

  console.log('Simulating continuous smooth wheel scroll forward across 400vh...');
  const activeHistory = [];
  
  // 30 small wheel steps down
  for (let i = 0; i < 30; i++) {
    await page.mouse.wheel({ deltaY: 90 });
    await new Promise(r => setTimeout(r, 60)); // 60ms between wheel events
    const state = await page.evaluate(() => {
      const progress = window.__museumTl ? window.__museumTl.progress() : 0;
      return { step: progress.toFixed(3) };
    });
    activeHistory.push(state.step);
  }

  console.log('Progress samples during scroll down:', activeHistory.slice(0, 10).join(' -> '), '...', activeHistory.slice(-5).join(' -> '));

  console.log('Simulating continuous smooth wheel scroll back up...');
  const reverseHistory = [];
  for (let i = 0; i < 30; i++) {
    await page.mouse.wheel({ deltaY: -90 });
    await new Promise(r => setTimeout(r, 60));
    const state = await page.evaluate(() => {
      const progress = window.__museumTl ? window.__museumTl.progress() : 0;
      return { step: progress.toFixed(3) };
    });
    reverseHistory.push(state.step);
  }
  console.log('Progress samples during scroll up:', reverseHistory.slice(0, 10).join(' -> '), '...', reverseHistory.slice(-5).join(' -> '));

  await browser.close();
  console.log('Wheel test completed smoothly.');
}

testMouseWheelScrub().catch(console.error);
