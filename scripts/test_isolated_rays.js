import puppeteer from 'puppeteer-core';

async function testRays() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));

  // Hide god rays in console
  await page.evaluate(() => {
    // Find meshes in scene
    // In React component, let's see what is in the DOM
  });
  await browser.close();
}
testRays().catch(console.error);

