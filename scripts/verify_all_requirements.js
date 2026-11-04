import puppeteer from 'puppeteer-core';

async function verifyAll() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));

  console.log('--- 1. Testing Hero Section & 3D Model Framing ---');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2500));

  await page.screenshot({ path: 'verify_hero_palette_dropin.png' });

  // Check initial nav color
  const heroNavColor = await page.evaluate(() => {
    const el = document.querySelector('.apple-nav-item');
    return el ? window.getComputedStyle(el).color : null;
  });
  console.log('Hero top navbar link color:', heroNavColor);

  // Check 4 milestones rotation & arm/scale bounds
  const totalScrollable = await page.evaluate(() => {
    const el = document.querySelector('section[class*="h-[400vh]"]');
    return el ? el.offsetHeight - window.innerHeight : 2700;
  });
  const step = totalScrollable / 3;

  for (let m = 0; m <= 3; m++) {
    await page.evaluate((y) => {
      window.scrollTo(0, y);
      window.dispatchEvent(new Event('scroll'));
    }, m * step);
    await new Promise(r => setTimeout(r, 1200));

    await page.screenshot({ path: `verify_milestone_${m}.png` });
    console.log(`Milestone ${m} captured at Y=${Math.round(m * step)}`);
  }

  console.log('--- 2. Testing Scroll past Hero into Content ---');
  await page.evaluate(() => {
    window.scrollTo(0, 3800);
    window.dispatchEvent(new Event('scroll'));
  });
  await new Promise(r => setTimeout(r, 1500));

  const contentNavState = await page.evaluate(() => {
    const el = document.querySelector('.apple-nav-item');
    const brand = document.querySelector('header a span');
    return {
      scrollY: window.scrollY,
      linkColor: el ? window.getComputedStyle(el).color : null,
      brandColor: brand ? window.getComputedStyle(brand).color : null
    };
  });
  console.log('Navbar color scrolled in content (scrollY=3800):', contentNavState);
  await page.screenshot({ path: 'verify_content_scrolled.png' });

  console.log('--- 3. Testing Lawyer Photos Grayscale & Hover ---');
  const photoFilter = await page.evaluate(() => {
    const img = document.querySelector('section img[src*="cropped-Kirunda"], section img[src*="1-2.png"]');
    return img ? window.getComputedStyle(img).filter : null;
  });
  console.log('Default lawyer photo filter:', photoFilter);

  console.log('--- 4. Testing Subpages Navbar Contrast ---');
  const subpages = ['/about-us', '/barristers', '/specialties', '/contact'];
  for (const sp of subpages) {
    await page.goto(`http://localhost:4173${sp}`, { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1000));

    const topState = await page.evaluate(() => {
      const el = document.querySelector('.apple-nav-item');
      const brand = document.querySelector('header a span');
      return {
        linkColor: el ? window.getComputedStyle(el).color : null,
        brandColor: brand ? window.getComputedStyle(brand).color : null
      };
    });
    console.log(`Subpage ${sp} top navbar state:`, topState);

    await page.evaluate(() => {
      window.scrollTo(0, 400);
      window.dispatchEvent(new Event('scroll'));
    });
    await new Promise(r => setTimeout(r, 600));

    const scrolledState = await page.evaluate(() => {
      const el = document.querySelector('.apple-nav-item');
      return el ? window.getComputedStyle(el).color : null;
    });
    console.log(`Subpage ${sp} scrolled navbar color:`, scrolledState);
  }

  await browser.close();
  console.log('--- Verification Complete ---');
  console.log('Errors logged:', errors.length === 0 ? 'Clean (0 errors)' : errors);
}

verifyAll().catch(console.error);

