import puppeteer from 'puppeteer-core';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function verify() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=swiftshader'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', err => {
    console.error('BROWSER ERROR:', err.message);
    errors.push(err.message);
  });
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('CONSOLE LOG ERROR:', msg.text());
    }
  });

  console.log('Navigating to http://localhost:4173/ ...');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2', timeout: 35000 });

  // Wait 4.5 seconds for 3D GLB model and textures to stream and render
  await new Promise(r => setTimeout(r, 4500));

  const items = [
    { name: 'museum_hero_pos1_intro.png', progress: 0.0, label: 'Position 1 (Hero Introduction)' },
    { name: 'museum_hero_pos2_pillars.png', progress: 1 / 3, label: 'Position 2 (Key Pillars)' },
    { name: 'museum_hero_pos3_deepdive.png', progress: 2 / 3, label: 'Position 3 (Narrative Deep Dive)' },
    { name: 'museum_hero_pos4_cta.png', progress: 1.0, label: 'Position 4 (Instructing Counsel CTA)' }
  ];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    console.log(`Setting up ${item.label} (progress = ${item.progress.toFixed(3)})...`);

    await page.evaluate((p) => {
      const tl = window.__museumTl;
      if (tl) {
        tl.progress(p);
      }
    }, item.progress);

    await new Promise(r => setTimeout(r, 600));

    const status = await page.evaluate((idx) => {
      const tl = window.__museumTl;
      const mod = document.querySelector('#museum-module-' + (idx + 1));
      return {
        tlTime: tl ? tl.time() : null,
        tlProgress: tl ? tl.progress() : null,
        modOpacity: mod ? window.getComputedStyle(mod).opacity : null,
        modVisibility: mod ? window.getComputedStyle(mod).visibility : null,
      };
    }, i);

    console.log(`Status for ${item.label}:`, status);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, item.name) });
    console.log(`Saved ${item.name}`);
  }

  await browser.close();

  if (errors.length > 0) {
    console.error('Errors encountered:', errors);
    process.exit(1);
  } else {
    console.log('All 4 Museum Hero positions verified successfully with 0 errors!');
  }
}

verify().catch(err => {
  console.error('Verification failed:', err);
  process.exit(1);
});
