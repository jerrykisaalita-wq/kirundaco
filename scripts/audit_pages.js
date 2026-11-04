import puppeteer from 'puppeteer-core';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

const routes = [
  '/about-us',
  '/barristers',
  '/barristers/robert-kirunda',
  '/specialties',
  '/international',
  '/clerk',
  '/readership',
  '/contact',
  '/insights',
  '/privacy-statement'
];

async function audit() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=swiftshader'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();

  for (const route of routes) {
    const url = 'http://localhost:4173' + route;
    console.log(`Auditing ${url} ...`);
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 25000 });
    await new Promise(r => setTimeout(r, 1200));

    // Audit for hidden / 0 opacity text elements inside main
    const report = await page.evaluate(() => {
      const allTextNodes = [];
      const walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_ELEMENT);
      let node;
      while ((node = walker.nextNode())) {
        const text = node.innerText ? node.innerText.trim() : '';
        if (text && node.children.length === 0) { // leaf text element
          const style = window.getComputedStyle(node);
          const rect = node.getBoundingClientRect();
          const opacity = parseFloat(style.opacity);
          const visibility = style.visibility;
          const display = style.display;
          const color = style.color;
          
          // Check if parent has opacity 0
          let parent = node.parentElement;
          let parentOpacity = 1;
          let parentVisibility = 'visible';
          while (parent && parent !== document.body) {
            const pStyle = window.getComputedStyle(parent);
            if (parseFloat(pStyle.opacity) === 0) parentOpacity = 0;
            if (pStyle.visibility === 'hidden') parentVisibility = 'hidden';
            parent = parent.parentElement;
          }

          if (opacity === 0 || parentOpacity === 0 || visibility === 'hidden' || parentVisibility === 'hidden') {
            allTextNodes.push({
              tag: node.tagName,
              class: node.className,
              text: text.slice(0, 60),
              opacity,
              parentOpacity,
              visibility,
              parentVisibility,
              dataAnime: node.getAttribute('data-anime') || (node.parentElement ? node.parentElement.getAttribute('data-anime') : null)
            });
          }
        }
      }
      return {
        hiddenCount: allTextNodes.length,
        sampleHidden: allTextNodes.slice(0, 10)
      };
    });

    console.log(`Route ${route}: ${report.hiddenCount} hidden text elements!`);
    if (report.hiddenCount > 0) {
      console.log('Sample hidden:', JSON.stringify(report.sampleHidden, null, 2));
    }

    const filename = 'audit_' + route.replace(/\//g, '_').replace(/^_/, '') + '.png';
    await page.screenshot({ path: path.join(ARTIFACT_DIR, filename), fullPage: false });
  }

  await browser.close();
}

audit().catch(console.error);

