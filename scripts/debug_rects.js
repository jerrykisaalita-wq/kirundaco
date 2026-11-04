import puppeteer from 'puppeteer-core';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));

  const targetY = await page.evaluate(() => {
    const el = document.getElementById('what-we-do-best');
    return el ? el.offsetTop : null;
  });
  console.log('Target section offsetTop:', targetY);

  await page.evaluate((y) => {
    window.scrollTo(0, y + 100);
    window.dispatchEvent(new Event('scroll'));
  }, targetY);
  await new Promise(r => setTimeout(r, 1000));

  const debug = await page.evaluate(() => {
    const el = document.getElementById('what-we-do-best');
    const navLink = document.querySelector('header nav a');
    const brand = document.querySelector('header a span');
    return {
      windowScrollY: window.scrollY,
      lightOffsetTop: el ? el.offsetTop : null,
      lightRectTop: el ? el.getBoundingClientRect().top : null,
      linkClasses: navLink ? navLink.className : null,
      linkColor: navLink ? window.getComputedStyle(navLink).color : null,
      brandClasses: brand ? brand.className : null,
      brandColor: brand ? window.getComputedStyle(brand).color : null
    };
  });
  console.log(JSON.stringify(debug, null, 2));

  await page.screenshot({ path: 'test_real_scroll_past_hero.png' });
  await browser.close();
}

main().catch(console.error);
