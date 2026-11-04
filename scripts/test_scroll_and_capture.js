import puppeteer from 'puppeteer-core';

async function testScrollAndCapture() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=swiftshader'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  page.on('pageerror', err => errors.push(err.message));

  console.log('1. Loading http://localhost:4173/ ...');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 4000));

  // Check initial state (Hero, Milestone 0)
  const initialData = await page.evaluate(() => {
    const navLink = document.querySelector('header nav a');
    return {
      classes: navLink ? navLink.className : null,
      color: navLink ? window.getComputedStyle(navLink).color : null
    };
  });
  console.log('Initial navbar link state over hero:', initialData);
  await page.screenshot({ path: 'test_hero_top.png' });

  // 2. Scroll through hero milestones
  console.log('2. Scrolling halfway through hero...');
  await page.evaluate(() => {
    window.scrollTo(0, 1000);
    window.dispatchEvent(new Event('scroll'));
  });
  await new Promise(r => setTimeout(r, 1000));

  const midHeroData = await page.evaluate(() => {
    const navLink = document.querySelector('header nav a');
    return {
      classes: navLink ? navLink.className : null,
      color: navLink ? window.getComputedStyle(navLink).color : null
    };
  });
  console.log('Navbar link state mid-hero (scrollY=1000):', midHeroData);

  // 3. Scroll past hero into "what-we-do-best"
  console.log('3. Scrolling past hero to #what-we-do-best...');
  const targetY = await page.evaluate(() => {
    const el = document.getElementById('what-we-do-best');
    return el ? el.offsetTop : null;
  });
  console.log('Target section offsetTop:', targetY);

  await page.evaluate((y) => {
    window.scrollTo(0, y + 60);
    window.dispatchEvent(new Event('scroll'));
  }, targetY);
  await new Promise(r => setTimeout(r, 1500));

  const afterHeroData = await page.evaluate(() => {
    const navLink = document.querySelector('header nav a');
    const brand = document.querySelector('header a span');
    return {
      scrollY: window.scrollY,
      linkClasses: navLink ? navLink.className : null,
      linkColor: navLink ? window.getComputedStyle(navLink).color : null,
      brandColor: brand ? window.getComputedStyle(brand).color : null
    };
  });
  console.log('Navbar state after hero (scrolled into white content):', afterHeroData);
  await page.screenshot({ path: 'test_scrolled_past_hero.png' });

  // 4. Scroll deep down into site to verify free, unobstructed scrolling
  console.log('4. Scrolling deep to scrollY = 4000...');
  await page.evaluate(() => {
    window.scrollTo(0, 4000);
    window.dispatchEvent(new Event('scroll'));
  });
  await new Promise(r => setTimeout(r, 1500));
  const finalScrollY = await page.evaluate(() => window.scrollY);
  console.log('Final scroll position after waiting at 4000:', finalScrollY);
  await page.screenshot({ path: 'test_scrolled_deep.png' });

  await browser.close();

  console.log('Test completed.');
  console.log('Logged errors:', errors.length === 0 ? 'None (Clean!)' : errors);
}

testScrollAndCapture().catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
