import puppeteer from 'puppeteer-core';

async function testMilestones() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));

  const totalScrollable = await page.evaluate(() => {
    const el = document.querySelector('div[class*="h-[400vh]"]');
    return el ? el.offsetHeight - window.innerHeight : 2700;
  });

  const step = totalScrollable / 3;

  for (let i = 0; i <= 3; i++) {
    const scrollTarget = i * step;
    await page.evaluate((y) => {
      window.scrollTo(0, y);
      window.dispatchEvent(new Event('scroll'));
    }, scrollTarget);
    await new Promise(r => setTimeout(r, 1200));

    const state = await page.evaluate((idx) => {
      const title = document.querySelector('h1');
      const navColor = window.getComputedStyle(document.querySelector('.apple-nav-item')).color;
      return {
        milestone: idx,
        titleText: title ? title.innerText.trim() : null,
        navColor: navColor
      };
    }, i);

    console.log(`Milestone ${i}:`, state);
    await page.screenshot({ path: `milestone_${i}.png` });
  }

  await browser.close();
}

testMilestones().catch(console.error);

