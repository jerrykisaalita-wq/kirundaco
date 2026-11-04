import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';

const resultsDir = 'g:\\law website\\scripts\\test_results';

function parseColor(str) {
  if (!str) return null;
  str = str.trim();
  const rgbaMatch = str.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/);
  if (rgbaMatch) {
    return {
      r: parseFloat(rgbaMatch[1]),
      g: parseFloat(rgbaMatch[2]),
      b: parseFloat(rgbaMatch[3]),
      a: rgbaMatch[4] !== undefined ? parseFloat(rgbaMatch[4]) : 1.0
    };
  }
  if (str.startsWith('#')) {
    let hex = str.slice(1);
    if (hex.length === 3) {
      hex = hex.split('').map(c => c + c).join('');
    }
    const num = parseInt(hex, 16);
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255,
      a: 1.0
    };
  }
  return null;
}

function composite(fg, bg) {
  const a = fg.a !== undefined ? fg.a : 1.0;
  return {
    r: Math.round(fg.r * a + bg.r * (1 - a)),
    g: Math.round(fg.g * a + bg.g * (1 - a)),
    b: Math.round(fg.b * a + bg.b * (1 - a)),
    a: 1.0
  };
}

function getLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map(val => {
    const s = val / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function getContrastRatio(c1, c2) {
  const l1 = getLuminance(c1);
  const l2 = getLuminance(c2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

async function runEmpiricalStressTest() {
  console.log('=== EMPIRICAL WCAG 2.1 CONTRAST & MOBILE STRESS TEST ===\n');

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=swiftshader'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  const routes = [
    '/about-us',
    '/barristers',
    '/specialties',
    '/contact',
    '/insights',
    '/privacy-statement',
    // Adversarial additional routes
    '/',
    '/international',
    '/clerk',
    '/readership',
    '/barristers/sarah-namubiru',
    '/insights/cross-border-insolvency-ea-framework'
  ];

  const reportData = {
    timestamp: new Date().toISOString(),
    routesTested: [],
    reversalTest: null,
    mobileTests: [],
    clippingTests: [],
    consoleErrors: []
  };

  for (const route of routes) {
    console.log(`\nTesting route: ${route}`);
    await page.goto(`http://localhost:4173${route}`, { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 600));

    // Measure Scroll = 0 (Hero State)
    const topMetrics = await page.evaluate(() => {
      const headerContainer = document.querySelector('header > div');
      const brand = document.querySelector('header a span');
      const navLinks = Array.from(document.querySelectorAll('header nav a'));
      const activeLink = document.querySelector('header nav a.active') || navLinks[0];
      const inactiveLink = navLinks.find(a => !a.classList.contains('active')) || navLinks[1] || navLinks[0];
      const cta = document.querySelector('header .apple-glass-cta');
      const firstSection = document.querySelector('main section, section');

      const headerRect = headerContainer ? headerContainer.getBoundingClientRect() : null;
      const firstSectionRect = firstSection ? firstSection.getBoundingClientRect() : null;

      return {
        scrollY: window.scrollY,
        headerClasses: headerContainer ? headerContainer.className : '',
        headerBg: headerContainer ? window.getComputedStyle(headerContainer).backgroundColor : '',
        brandText: brand ? brand.textContent.trim() : '',
        brandColor: brand ? window.getComputedStyle(brand).color : '',
        activeLinkText: activeLink ? activeLink.textContent.trim() : '',
        activeLinkColor: activeLink ? window.getComputedStyle(activeLink).color : '',
        inactiveLinkText: inactiveLink ? inactiveLink.textContent.trim() : '',
        inactiveLinkColor: inactiveLink ? window.getComputedStyle(inactiveLink).color : '',
        ctaBg: cta ? window.getComputedStyle(cta).backgroundColor : '',
        ctaColor: cta ? window.getComputedStyle(cta).color : '',
        firstSectionBg: firstSection ? window.getComputedStyle(firstSection).backgroundColor : '',
        firstSectionBottom: firstSectionRect ? firstSectionRect.bottom : null,
        headerRect: headerRect ? {
          top: headerRect.top,
          left: headerRect.left,
          right: headerRect.right,
          width: headerRect.width,
          height: headerRect.height
        } : null,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight
      };
    });

    // Compute WCAG 2.1 Contrast at scroll = 0
    const topHeroBg = parseColor(topMetrics.firstSectionBg) || { r: 23, g: 23, b: 23, a: 1 };
    const topCapsuleBgRaw = parseColor(topMetrics.headerBg) || { r: 18, g: 19, b: 23, a: 0.72 };
    const topEffectiveBg = composite(topCapsuleBgRaw, topHeroBg);

    const topBrandColor = parseColor(topMetrics.brandColor);
    const topActiveLinkColor = parseColor(topMetrics.activeLinkColor);
    const topInactiveLinkColor = parseColor(topMetrics.inactiveLinkColor);
    const topCtaBg = parseColor(topMetrics.ctaBg);
    const topCtaColor = parseColor(topMetrics.ctaColor);

    const topBrandContrast = getContrastRatio(topBrandColor, topEffectiveBg);
    const topActiveLinkContrast = getContrastRatio(topActiveLinkColor, topEffectiveBg);
    const topInactiveLinkContrast = getContrastRatio(composite(topInactiveLinkColor, topEffectiveBg), topEffectiveBg);
    const topCtaContrast = getContrastRatio(topCtaColor, topCtaBg);

    const topPassAA = topBrandContrast >= 4.5 && topActiveLinkContrast >= 4.5 && topInactiveLinkContrast >= 4.5 && topCtaContrast >= 4.5;
    const topPassAAA = topBrandContrast >= 7.0 && topActiveLinkContrast >= 7.0 && topInactiveLinkContrast >= 7.0 && topCtaContrast >= 7.0;

    console.log(`  [Scroll = 0]`);
    console.log(`    Capsule classes: ${topMetrics.headerClasses}`);
    console.log(`    Effective Background: rgb(${topEffectiveBg.r}, ${topEffectiveBg.g}, ${topEffectiveBg.b})`);
    console.log(`    Brand text: "${topMetrics.brandText}" (${topMetrics.brandColor}) -> Contrast: ${topBrandContrast.toFixed(2)}:1 (AA: ${topBrandContrast >= 4.5}, AAA: ${topBrandContrast >= 7.0})`);
    console.log(`    Active nav link: "${topMetrics.activeLinkText}" (${topMetrics.activeLinkColor}) -> Contrast: ${topActiveLinkContrast.toFixed(2)}:1 (AA: ${topActiveLinkContrast >= 4.5}, AAA: ${topActiveLinkContrast >= 7.0})`);
    console.log(`    Inactive nav link: "${topMetrics.inactiveLinkText}" (${topMetrics.inactiveLinkColor}) -> Contrast: ${topInactiveLinkContrast.toFixed(2)}:1 (AA: ${topInactiveLinkContrast >= 4.5}, AAA: ${topInactiveLinkContrast >= 7.0})`);
    console.log(`    CTA button: "${topMetrics.ctaColor}" on "${topMetrics.ctaBg}" -> Contrast: ${topCtaContrast.toFixed(2)}:1 (AA: ${topCtaContrast >= 4.5}, AAA: ${topCtaContrast >= 7.0})`);

    const cleanName = route.replace(/[\/]/g, '_') || 'home';
    await page.screenshot({ path: path.join(resultsDir, `route${cleanName}_top.png`) });

    // Scroll deep into content (scrollY = 600, or 4200 for Home)
    const scrollTarget = route === '/' ? 4200 : 600;
    await page.evaluate((target) => {
      window.scrollTo(0, target);
      window.dispatchEvent(new Event('scroll'));
    }, scrollTarget);
    await new Promise(r => setTimeout(r, 600));

    // Measure Scroll > 500 (Scrolled State)
    const scrolledMetrics = await page.evaluate(() => {
      const headerContainer = document.querySelector('header > div');
      const brand = document.querySelector('header a span');
      const navLinks = Array.from(document.querySelectorAll('header nav a'));
      const activeLink = document.querySelector('header nav a.active') || navLinks[0];
      const inactiveLink = navLinks.find(a => !a.classList.contains('active')) || navLinks[1] || navLinks[0];
      const cta = document.querySelector('header .apple-glass-cta');

      const headerRect = headerContainer ? headerContainer.getBoundingClientRect() : null;

      return {
        scrollY: window.scrollY,
        headerClasses: headerContainer ? headerContainer.className : '',
        headerBg: headerContainer ? window.getComputedStyle(headerContainer).backgroundColor : '',
        brandText: brand ? brand.textContent.trim() : '',
        brandColor: brand ? window.getComputedStyle(brand).color : '',
        activeLinkText: activeLink ? activeLink.textContent.trim() : '',
        activeLinkColor: activeLink ? window.getComputedStyle(activeLink).color : '',
        inactiveLinkText: inactiveLink ? inactiveLink.textContent.trim() : '',
        inactiveLinkColor: inactiveLink ? window.getComputedStyle(inactiveLink).color : '',
        ctaBg: cta ? window.getComputedStyle(cta).backgroundColor : '',
        ctaColor: cta ? window.getComputedStyle(cta).color : '',
        headerRect: headerRect ? {
          top: headerRect.top,
          left: headerRect.left,
          right: headerRect.right,
          width: headerRect.width,
          height: headerRect.height
        } : null,
      };
    });

    const scrolledUnderlyingBg = { r: 255, g: 255, b: 255, a: 1 };
    const scrolledCapsuleBgRaw = parseColor(scrolledMetrics.headerBg) || { r: 255, g: 255, b: 255, a: 0.88 };
    const scrolledEffectiveBg = composite(scrolledCapsuleBgRaw, scrolledUnderlyingBg);

    const scrolledBrandColor = parseColor(scrolledMetrics.brandColor);
    const scrolledActiveLinkColor = parseColor(scrolledMetrics.activeLinkColor);
    const scrolledInactiveLinkColor = parseColor(scrolledMetrics.inactiveLinkColor);
    const scrolledCtaBg = parseColor(scrolledMetrics.ctaBg);
    const scrolledCtaColor = parseColor(scrolledMetrics.ctaColor);

    const scrolledBrandContrast = getContrastRatio(scrolledBrandColor, scrolledEffectiveBg);
    const scrolledActiveLinkContrast = getContrastRatio(scrolledActiveLinkColor, scrolledEffectiveBg);
    const scrolledInactiveLinkContrast = getContrastRatio(scrolledInactiveLinkColor, scrolledEffectiveBg);
    const scrolledCtaContrast = getContrastRatio(scrolledCtaColor, scrolledCtaBg);

    const scrolledPassAA = scrolledBrandContrast >= 4.5 && scrolledActiveLinkContrast >= 4.5 && scrolledInactiveLinkContrast >= 4.5 && scrolledCtaContrast >= 4.5;
    const scrolledPassAAA = scrolledBrandContrast >= 7.0 && scrolledActiveLinkContrast >= 7.0 && scrolledInactiveLinkContrast >= 7.0 && scrolledCtaContrast >= 7.0;

    console.log(`  [Scroll = ${scrollTarget}]`);
    console.log(`    Capsule classes: ${scrolledMetrics.headerClasses}`);
    console.log(`    Effective Background: rgb(${scrolledEffectiveBg.r}, ${scrolledEffectiveBg.g}, ${scrolledEffectiveBg.b})`);
    console.log(`    Brand text: "${scrolledMetrics.brandText}" (${scrolledMetrics.brandColor}) -> Contrast: ${scrolledBrandContrast.toFixed(2)}:1 (AA: ${scrolledBrandContrast >= 4.5}, AAA: ${scrolledBrandContrast >= 7.0})`);
    console.log(`    Active nav link: "${scrolledMetrics.activeLinkText}" (${scrolledMetrics.activeLinkColor}) -> Contrast: ${scrolledActiveLinkContrast.toFixed(2)}:1 (AA: ${scrolledActiveLinkContrast >= 4.5}, AAA: ${scrolledActiveLinkContrast >= 7.0})`);
    console.log(`    Inactive nav link: "${scrolledMetrics.inactiveLinkText}" (${scrolledMetrics.inactiveLinkColor}) -> Contrast: ${scrolledInactiveLinkContrast.toFixed(2)}:1 (AA: ${scrolledInactiveLinkContrast >= 4.5}, AAA: ${scrolledInactiveLinkContrast >= 7.0})`);
    console.log(`    CTA button: "${scrolledMetrics.ctaColor}" on "${scrolledMetrics.ctaBg}" -> Contrast: ${scrolledCtaContrast.toFixed(2)}:1 (AA: ${scrolledCtaContrast >= 4.5}, AAA: ${scrolledCtaContrast >= 7.0})`);

    await page.screenshot({ path: path.join(resultsDir, `route${cleanName}_scrolled.png`) });

    // Clipping verification
    const headerRect = topMetrics.headerRect;
    const isClipped = headerRect.left < 0 || headerRect.right > topMetrics.windowWidth || headerRect.top < 0;

    reportData.routesTested.push({
      route,
      top: {
        ...topMetrics,
        brandContrast: topBrandContrast,
        activeLinkContrast: topActiveLinkContrast,
        inactiveLinkContrast: topInactiveLinkContrast,
        ctaContrast: topCtaContrast,
        passAA: topPassAA,
        passAAA: topPassAAA
      },
      scrolled: {
        ...scrolledMetrics,
        brandContrast: scrolledBrandContrast,
        activeLinkContrast: scrolledActiveLinkContrast,
        inactiveLinkContrast: scrolledInactiveLinkContrast,
        ctaContrast: scrolledCtaContrast,
        passAA: scrolledPassAA,
        passAAA: scrolledPassAAA
      },
      clipped: isClipped
    });
  }

  // Adversarial Scroll Reversal Test on /about-us
  console.log('\n--- ADVERSARIAL SCROLL REVERSAL TEST ---');
  await page.goto('http://localhost:4173/about-us', { waitUntil: 'networkidle2' });
  await page.evaluate(() => window.scrollTo(0, 800));
  await new Promise(r => setTimeout(r, 400));
  const midScrollClass = await page.evaluate(() => document.querySelector('header > div')?.className);
  // Scroll back to 0
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('scroll'));
  });
  await new Promise(r => setTimeout(r, 400));
  const returnedClass = await page.evaluate(() => document.querySelector('header > div')?.className);
  const reversalPass = returnedClass.includes('apple-liquid-glass-dark') && !returnedClass.includes('apple-liquid-glass-light');
  console.log(`Reversal test: midScroll includes 'apple-liquid-glass-light': ${midScrollClass.includes('apple-liquid-glass-light')}, returnedToZero includes 'apple-liquid-glass-dark': ${reversalPass}`);
  reportData.reversalTest = {
    pass: reversalPass,
    midScrollClass,
    returnedClass
  };

  // Mobile Drawer Stress Testing on multiple mobile viewports
  const mobileViewports = [
    { name: 'iPhone 14/15', width: 390, height: 844 },
    { name: 'iPhone SE (compact)', width: 375, height: 667 }
  ];

  for (const vp of mobileViewports) {
    console.log(`\n--- MOBILE DRAWER STRESS TEST: ${vp.name} (${vp.width}x${vp.height}) ---`);
    await page.setViewport({ width: vp.width, height: vp.height, isMobile: true, hasTouch: true });
    await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 600));

    // Toggle drawer open
    const toggleBtn = await page.$('header button[aria-label="Toggle menu"]');
    if (!toggleBtn) {
      console.error('FAIL: Mobile toggle menu button not found!');
      reportData.mobileTests.push({ vp: vp.name, pass: false, error: 'Toggle button not found' });
      continue;
    }

    await toggleBtn.click();
    await new Promise(r => setTimeout(r, 500));

    const drawerMetrics = await page.evaluate(() => {
      const overlay = document.querySelector('.animate-fadeIn');
      const drawer = document.querySelector('.animate-fadeIn > div');
      const title = drawer ? drawer.querySelector('.font-luxury.font-bold') : null;
      const closeBtn = drawer ? drawer.querySelector('button[aria-label="Close menu"]') : null;
      const navLinks = Array.from(document.querySelectorAll('.animate-fadeIn nav a'));
      const briefBtn = drawer ? drawer.querySelector('a[href="/contact"]') : null;
      const bodyOverflow = document.body.style.overflow;

      const drawerComputed = drawer ? window.getComputedStyle(drawer) : null;
      const drawerRect = drawer ? drawer.getBoundingClientRect() : null;
      const closeBtnRect = closeBtn ? closeBtn.getBoundingClientRect() : null;
      const briefBtnRect = briefBtn ? briefBtn.getBoundingClientRect() : null;

      const linkDetails = navLinks.map(a => {
        const computed = window.getComputedStyle(a);
        return {
          text: a.textContent.trim(),
          color: computed.color,
          bg: computed.backgroundColor
        };
      });

      return {
        overlayVisible: !!overlay,
        bodyOverflow,
        hasPillClass: drawer ? drawer.classList.contains('apple-liquid-glass') : false,
        borderRadius: drawerComputed ? drawerComputed.borderRadius : null,
        backgroundColor: drawerComputed ? drawerComputed.backgroundColor : null,
        titleText: title ? title.textContent.trim() : null,
        titleColor: title ? window.getComputedStyle(title).color : null,
        closeBtnVisible: !!closeBtn,
        closeBtnRect: closeBtnRect ? { top: closeBtnRect.top, left: closeBtnRect.left, width: closeBtnRect.width, height: closeBtnRect.height } : null,
        linkCount: navLinks.length,
        links: linkDetails,
        briefBtnVisible: !!briefBtn,
        briefBtnText: briefBtn ? briefBtn.textContent.trim() : null,
        briefBtnBg: briefBtn ? window.getComputedStyle(briefBtn).backgroundColor : null,
        briefBtnColor: briefBtn ? window.getComputedStyle(briefBtn).color : null,
        drawerRect: drawerRect ? { top: drawerRect.top, bottom: drawerRect.bottom, width: drawerRect.width, height: drawerRect.height } : null,
        windowHeight: window.innerHeight,
        windowWidth: window.innerWidth
      };
    });

    // Check WCAG Contrast within Drawer
    const drawerBg = parseColor(drawerMetrics.backgroundColor) || { r: 23, g: 23, b: 23, a: 0.95 };
    const drawerEffectiveBg = composite(drawerBg, { r: 0, g: 0, b: 0, a: 1 });
    const drawerTitleColor = parseColor(drawerMetrics.titleColor);
    const drawerTitleContrast = getContrastRatio(drawerTitleColor, drawerEffectiveBg);

    // Links contrast
    let allLinksPassContrast = true;
    for (const l of drawerMetrics.links) {
      const col = parseColor(l.color);
      const cr = getContrastRatio(col, drawerEffectiveBg);
      if (cr < 4.5) allLinksPassContrast = false;
    }

    // Brief CTA button contrast
    const briefBg = parseColor(drawerMetrics.briefBtnBg);
    const briefFg = parseColor(drawerMetrics.briefBtnColor);
    const briefContrast = getContrastRatio(briefFg, briefBg);

    // Close button click test
    const closeBtn = await page.$('button[aria-label="Close menu"]');
    let closeRestoredScroll = false;
    if (closeBtn) {
      await closeBtn.click();
      await new Promise(r => setTimeout(r, 400));
      const bodyOverflowAfterClose = await page.evaluate(() => document.body.style.overflow);
      closeRestoredScroll = (bodyOverflowAfterClose === '');
    }

    const drawerNotPill = !drawerMetrics.hasPillClass && drawerMetrics.borderRadius !== '9999px';
    const drawerScrollLocked = drawerMetrics.bodyOverflow === 'hidden';
    const drawerLinksComplete = drawerMetrics.linkCount === 8;
    const briefContrastPass = briefContrast >= 4.5;

    const mobilePass = drawerNotPill && drawerScrollLocked && drawerLinksComplete && drawerMetrics.closeBtnVisible && closeRestoredScroll && briefContrastPass && allLinksPassContrast;

    console.log(`  Drawer Not Pill (no 9999px): ${drawerNotPill} (border-radius: ${drawerMetrics.borderRadius})`);
    console.log(`  Drawer Scroll Lock Active: ${drawerScrollLocked}`);
    console.log(`  Close Button Visible & Clickable: ${drawerMetrics.closeBtnVisible}`);
    console.log(`  Close Restores Document Scroll: ${closeRestoredScroll}`);
    console.log(`  All 8 Nav Links Present: ${drawerLinksComplete}`);
    console.log(`  Title Contrast: ${drawerTitleContrast.toFixed(2)}:1 (>=4.5: ${drawerTitleContrast >= 4.5})`);
    console.log(`  All Links Pass WCAG AA: ${allLinksPassContrast}`);
    console.log(`  Brief Button Contrast: ${briefContrast.toFixed(2)}:1 (>=4.5: ${briefContrastPass})`);

    const vpClean = vp.name.replace(/[^a-zA-Z0-9]/g, '_');
    await page.screenshot({ path: path.join(resultsDir, `mobile_${vpClean}_drawer.png`) });

    reportData.mobileTests.push({
      viewport: vp.name,
      metrics: drawerMetrics,
      titleContrast: drawerTitleContrast,
      briefContrast: briefContrast,
      closeRestoredScroll,
      pass: mobilePass
    });
  }

  await browser.close();

  reportData.consoleErrors = consoleErrors;
  fs.writeFileSync(path.join(resultsDir, 'empirical_test_results.json'), JSON.stringify(reportData, null, 2));

  console.log('\n=== EMPIRICAL TEST COMPLETE ===');
  console.log(`Detailed results written to ${path.join(resultsDir, 'empirical_test_results.json')}`);

  let overallPass = true;
  for (const r of reportData.routesTested) {
    if (!r.top.passAA || !r.scrolled.passAA || r.clipped) {
      overallPass = false;
    }
  }
  if (!reportData.reversalTest.pass) overallPass = false;
  for (const m of reportData.mobileTests) {
    if (!m.pass) overallPass = false;
  }

  console.log(`OVERALL EMPIRICAL VERDICT: ${overallPass ? 'ALL TESTS PASSED (APPROVE)' : 'TESTS FAILED (REJECT)'}`);
  if (!overallPass) process.exit(1);
}

runEmpiricalStressTest().catch(err => {
  console.error('Fatal error during empirical test:', err);
  process.exit(1);
});
