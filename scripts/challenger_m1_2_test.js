import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = 'http://localhost:4173';
const ARTIFACTS_DIR = 'g:\\law website\\test_artifacts_m1_2';

if (!fs.existsSync(ARTIFACTS_DIR)) {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

const VIEWPORTS = [
  { name: 'iPhone_SE_375x667', width: 375, height: 667 },
  { name: 'iPhone_12_390x844', width: 390, height: 844 },
  { name: 'iPhone_XR_414x896', width: 414, height: 896 },
  { name: 'iPhone_5_320x568', width: 320, height: 568 },
  { name: 'iPhone_15ProMax_430x932', width: 430, height: 932 },
];

const NAV_LINKS_EXPECTED = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about-us' },
  { name: 'Advocates', path: '/barristers' },
  { name: 'Practice Areas', path: '/specialties' },
  { name: 'International', path: '/international' },
  { name: 'Administration', path: '/clerk' },
  { name: 'Careers', path: '/readership' },
  { name: 'Insights', path: '/insights' },
];

async function runMobileStressTests() {
  console.log('=== STARTING ADVERSARIAL MOBILE DRAWER & BOUNDARY STRESS TEST ===');
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=swiftshader'],
  });

  const page = await browser.newPage();
  const testResults = [];

  function recordResult(category, testName, passed, details) {
    const res = { category, testName, passed, details };
    testResults.push(res);
    console.log(`[${passed ? 'PASS' : 'FAIL'}] [${category}] ${testName}: ${JSON.stringify(details)}`);
  }

  try {
    // -------------------------------------------------------------
    // TEST SUITE 1: Multi-Viewport Geometry & Boundary Stress Tests
    // -------------------------------------------------------------
    for (const vp of VIEWPORTS) {
      console.log(`\n--- Stress Testing Viewport: ${vp.name} (${vp.width}x${vp.height}) ---`);
      await page.setViewport({ width: vp.width, height: vp.height, isMobile: true, hasTouch: true });
      await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await new Promise(r => setTimeout(r, 600));

      // 1. Initial State Check
      const initialScroll = await page.evaluate(() => ({
        bodyOverflow: document.body.style.overflow,
        htmlScrollWidth: document.documentElement.scrollWidth,
        windowInnerWidth: window.innerWidth,
        hasHorizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
      }));
      recordResult(vp.name, 'initial_state_overflow', 
        initialScroll.bodyOverflow === '' && !initialScroll.hasHorizontalOverflow, 
        initialScroll
      );

      // 2. Open Mobile Drawer
      const toggleBtn = await page.$('header button[aria-label="Toggle menu"]');
      if (!toggleBtn) {
        recordResult(vp.name, 'toggle_button_present', false, { error: 'Toggle button not found' });
        continue;
      }
      await toggleBtn.click();
      await new Promise(r => setTimeout(r, 450));

      // 3. Inspect Open Drawer Geometry and Bounding Rect
      const drawerMetrics = await page.evaluate((vpWidth, vpHeight) => {
        const backdrop = document.querySelector('div.fixed.inset-0.z-50');
        const drawer = backdrop ? backdrop.querySelector('div.rounded-t-3xl') : null;
        const bodyOverflow = document.body.style.overflow;
        const closeBtn = document.querySelector('button[aria-label="Close menu"]');
        const brandTitle = drawer ? drawer.querySelector('span.font-luxury') : null;
        const navLinks = Array.from(document.querySelectorAll('div.fixed.inset-0.z-50 nav a'));
        const briefCta = drawer ? drawer.querySelector('a[href="/contact"]') : null;

        if (!drawer || !backdrop) {
          return { error: 'Drawer or backdrop not found' };
        }

        const drawerRect = drawer.getBoundingClientRect();
        const computed = window.getComputedStyle(drawer);
        const closeBtnRect = closeBtn ? closeBtn.getBoundingClientRect() : null;

        // Check if drawer is distorted by 9999px border radius
        const isDistortedPill = computed.borderRadius === '9999px' || drawer.classList.contains('apple-liquid-glass');

        // Check if drawer overflows viewport boundaries
        const horizontalFit = drawerRect.left >= 0 && drawerRect.right <= (vpWidth + 1);
        const verticalFit = drawerRect.bottom <= (vpHeight + 1);
        const withinMaxHeight = drawerRect.height <= (vpHeight * 0.85 + 5);

        // Check internal scroll if drawer height hits max-h-[85vh]
        const isScrollableInternally = drawer.scrollHeight > drawer.clientHeight;
        const overflowY = computed.overflowY;

        return {
          bodyOverflow,
          drawerRect: {
            left: drawerRect.left,
            right: drawerRect.right,
            top: drawerRect.top,
            bottom: drawerRect.bottom,
            width: drawerRect.width,
            height: drawerRect.height,
          },
          computedStyles: {
            borderRadius: computed.borderRadius,
            backgroundColor: computed.backgroundColor,
            overflowY,
          },
          horizontalFit,
          verticalFit,
          withinMaxHeight,
          isDistortedPill,
          isScrollableInternally,
          brandTitleText: brandTitle ? brandTitle.textContent.trim() : null,
          closeBtnPresent: !!closeBtn,
          closeBtnRect: closeBtnRect ? {
            left: closeBtnRect.left,
            right: closeBtnRect.right,
            top: closeBtnRect.top,
            bottom: closeBtnRect.bottom,
            width: closeBtnRect.width,
            height: closeBtnRect.height,
          } : null,
          closeBtnClickable: closeBtnRect ? (closeBtnRect.top >= 0 && closeBtnRect.bottom <= vpHeight && closeBtnRect.left >= 0 && closeBtnRect.right <= vpWidth) : false,
          navLinkCount: navLinks.length,
          navLinksText: navLinks.map(l => l.textContent.trim()),
          hasBriefCta: !!briefCta,
          briefCtaText: briefCta ? briefCta.textContent.trim() : null,
        };
      }, vp.width, vp.height);

      await page.screenshot({ path: path.join(ARTIFACTS_DIR, `drawer_open_${vp.name}.png`) });

      // Assertions for Open Drawer
      recordResult(vp.name, 'body_overflow_hidden_on_open', drawerMetrics.bodyOverflow === 'hidden', {
        bodyOverflow: drawerMetrics.bodyOverflow
      });

      recordResult(vp.name, 'drawer_shape_and_border_radius', 
        !drawerMetrics.isDistortedPill && drawerMetrics.computedStyles.borderRadius !== '9999px', {
          borderRadius: drawerMetrics.computedStyles.borderRadius,
          isDistortedPill: drawerMetrics.isDistortedPill
      });

      recordResult(vp.name, 'drawer_horizontal_and_vertical_bounds', 
        drawerMetrics.horizontalFit && drawerMetrics.verticalFit && drawerMetrics.withinMaxHeight, {
          drawerRect: drawerMetrics.drawerRect,
          viewport: { width: vp.width, height: vp.height },
          horizontalFit: drawerMetrics.horizontalFit,
          verticalFit: drawerMetrics.verticalFit
      });

      recordResult(vp.name, 'drawer_brand_title_unclipped', 
        drawerMetrics.brandTitleText === 'Kirunda & Co. Advocates', {
          brandTitleText: drawerMetrics.brandTitleText
      });

      recordResult(vp.name, 'close_button_geometry', 
        drawerMetrics.closeBtnPresent && drawerMetrics.closeBtnClickable, {
          closeBtnRect: drawerMetrics.closeBtnRect,
          closeBtnClickable: drawerMetrics.closeBtnClickable
      });

      recordResult(vp.name, 'nav_links_and_cta_presence', 
        drawerMetrics.navLinkCount === 8 && drawerMetrics.hasBriefCta, {
          navLinkCount: drawerMetrics.navLinkCount,
          hasBriefCta: drawerMetrics.hasBriefCta,
          briefCtaText: drawerMetrics.briefCtaText
      });

      // 4. Test Close Button Functionality
      const closeBtn = await page.$('button[aria-label="Close menu"]');
      if (closeBtn) {
        await closeBtn.click();
        await new Promise(r => setTimeout(r, 400));

        const afterCloseState = await page.evaluate(() => {
          const drawer = document.querySelector('button[aria-label="Close menu"]');
          const bodyOverflow = document.body.style.overflow;
          return {
            drawerDismissed: !drawer,
            bodyOverflow,
          };
        });

        recordResult(vp.name, 'close_button_restores_scroll_and_dismisses', 
          afterCloseState.drawerDismissed && afterCloseState.bodyOverflow === '', 
          afterCloseState
        );
        await page.screenshot({ path: path.join(ARTIFACTS_DIR, `drawer_closed_${vp.name}.png`) });
      }

      // 5. Test Backdrop Click Dismissal
      await (await page.$('header button[aria-label="Toggle menu"]')).click();
      await new Promise(r => setTimeout(r, 400));
      
      // Click at top backdrop (x: 20, y: 20)
      await page.mouse.click(20, 20);
      await new Promise(r => setTimeout(r, 400));

      const afterBackdropClick = await page.evaluate(() => ({
        drawerDismissed: !document.querySelector('button[aria-label="Close menu"]'),
        bodyOverflow: document.body.style.overflow,
      }));

      recordResult(vp.name, 'backdrop_click_dismisses_drawer', 
        afterBackdropClick.drawerDismissed && afterBackdropClick.bodyOverflow === '', 
        afterBackdropClick
      );
    }

    // -------------------------------------------------------------
    // TEST SUITE 2: Mobile Drawer Full Link Navigation Routing Test
    // -------------------------------------------------------------
    console.log('\n--- Testing All Drawer Navigation Links on 390x844 ---');
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

    for (const targetLink of NAV_LINKS_EXPECTED) {
      await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await new Promise(r => setTimeout(r, 400));

      const toggleBtn = await page.$('header button[aria-label="Toggle menu"]');
      await toggleBtn.click();
      await new Promise(r => setTimeout(r, 350));

      const linkSelector = `div.fixed.inset-0.z-50 nav a[href="${targetLink.path}"]`;
      const linkEl = await page.$(linkSelector);
      if (!linkEl) {
        recordResult('LinkNavigation', `nav_link_${targetLink.name}`, false, { error: `Selector ${linkSelector} not found` });
        continue;
      }

      await linkEl.click();
      await new Promise(r => setTimeout(r, 600));

      const navState = await page.evaluate((expectedPath) => {
        return {
          currentPathname: window.location.pathname,
          drawerDismissed: !document.querySelector('button[aria-label="Close menu"]'),
          bodyOverflow: document.body.style.overflow,
          matchesExpected: window.location.pathname === expectedPath,
        };
      }, targetLink.path);

      recordResult('LinkNavigation', `nav_to_${targetLink.name}`, 
        navState.matchesExpected && navState.drawerDismissed && navState.bodyOverflow === '', 
        navState
      );
    }

    // Test Contact CTA in drawer
    console.log('\n--- Testing Electronic Brief CTA in Drawer ---');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await new Promise(r => setTimeout(r, 400));
    await (await page.$('header button[aria-label="Toggle menu"]')).click();
    await new Promise(r => setTimeout(r, 350));

    const briefCta = await page.$('div.fixed.inset-0.z-50 a[href="/contact"]');
    if (briefCta) {
      await briefCta.click();
      await new Promise(r => setTimeout(r, 600));

      const ctaNavState = await page.evaluate(() => ({
        pathname: window.location.pathname,
        drawerDismissed: !document.querySelector('button[aria-label="Close menu"]'),
        bodyOverflow: document.body.style.overflow,
      }));

      recordResult('LinkNavigation', 'drawer_cta_brief_to_contact', 
        ctaNavState.pathname === '/contact' && ctaNavState.drawerDismissed && ctaNavState.bodyOverflow === '', 
        ctaNavState
      );
    }

    // -------------------------------------------------------------
    // TEST SUITE 3: Subpage Scrolled Mobile Drawer Stress Test
    // -------------------------------------------------------------
    console.log('\n--- Testing Mobile Drawer on Scrolled Subpage (/barristers) ---');
    await page.goto(`${BASE_URL}/barristers`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await new Promise(r => setTimeout(r, 500));

    await page.evaluate(() => window.scrollTo(0, 800));
    await new Promise(r => setTimeout(r, 500));

    const preDrawerState = await page.evaluate(() => {
      const headerDiv = document.querySelector('header > div');
      return {
        isLight: headerDiv.classList.contains('apple-liquid-glass-light'),
        headerBg: window.getComputedStyle(headerDiv).backgroundColor,
      };
    });

    await (await page.$('header button[aria-label="Toggle menu"]')).click();
    await new Promise(r => setTimeout(r, 400));

    const scrolledDrawerCheck = await page.evaluate(() => {
      const drawer = document.querySelector('div.fixed.inset-0.z-50 div.rounded-t-3xl');
      const bodyOverflow = document.body.style.overflow;
      return {
        drawerPresent: !!drawer,
        bodyOverflow,
        hasDarkBacking: drawer ? window.getComputedStyle(drawer).backgroundColor : null,
      };
    });

    await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'drawer_scrolled_subpage.png') });

    recordResult('SubpageScrolled', 'drawer_opens_on_scrolled_subpage_with_lock', 
      scrolledDrawerCheck.drawerPresent && scrolledDrawerCheck.bodyOverflow === 'hidden', 
      { preDrawerState, scrolledDrawerCheck }
    );

    await (await page.$('button[aria-label="Close menu"]')).click();
    await new Promise(r => setTimeout(r, 400));

    const scrolledRestore = await page.evaluate(() => document.body.style.overflow);
    recordResult('SubpageScrolled', 'scroll_restored_on_scrolled_subpage', 
      scrolledRestore === '', 
      { bodyOverflow: scrolledRestore }
    );

  } catch (err) {
    console.error('Error during test execution:', err);
  }

  // -------------------------------------------------------------
  // Test Summary and Final Verdict Determination
  // -------------------------------------------------------------
  console.log('\n========================================');
  console.log('       TEST EXECUTION SUMMARY');
  console.log('========================================');

  let passedCount = 0;
  let failedCount = 0;
  const failureDetails = [];

  for (const r of testResults) {
    if (r.passed) {
      passedCount++;
    } else {
      failedCount++;
      failureDetails.push(r);
    }
  }

  console.log(`Total assertions: ${testResults.length}`);
  console.log(`Passed: ${passedCount}`);
  console.log(`Failed: ${failedCount}`);

  if (failedCount > 0) {
    console.log('\nFAILED ASSERTIONS:');
    failureDetails.forEach(f => console.log(`- [${f.category}] ${f.testName}:`, f.details));
  }

  const finalVerdict = failedCount === 0 && testResults.length > 0 ? 'APPROVE' : 'REJECT';
  console.log(`\nFINAL CHALLENGER VERDICT: ${finalVerdict}`);

  fs.writeFileSync(
    path.join(ARTIFACTS_DIR, 'stress_test_results.json'),
    JSON.stringify({ verdict: finalVerdict, passedCount, failedCount, total: testResults.length, results: testResults }, null, 2)
  );

  console.log('Results written to', path.join(ARTIFACTS_DIR, 'stress_test_results.json'));

  // Close browser and exit cleanly
  const browserProcess = browser.process();
  if (browserProcess && browserProcess.pid) {
    try {
      process.kill(browserProcess.pid);
    } catch (e) {}
  }
  process.exit(finalVerdict === 'APPROVE' ? 0 : 1);
}

runMobileStressTests().catch(err => {
  console.error('Fatal error during stress test execution:', err);
  process.exit(1);
});
