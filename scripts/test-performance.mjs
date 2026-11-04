import puppeteer from 'puppeteer-core';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function testPerformance() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  
  let modelStartTime = 0;
  let modelEndTime = 0;
  let modelSize = 0;

  page.on('request', req => {
    if (req.url().includes('lady_justice.glb')) {
      modelStartTime = performance.now();
    }
  });

  page.on('response', async res => {
    if (res.url().includes('lady_justice.glb')) {
      modelEndTime = performance.now();
      const headers = res.headers();
      modelSize = headers['content-length'] || 0;
    }
  });

  console.log('--- Loading Page & 3D Model ---');
  const t0 = performance.now();
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  const totalLoadTime = performance.now() - t0;

  const modelDuration = modelEndTime - modelStartTime;
  console.log(`Model Content-Length: ${(modelSize / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Model Download Duration: ${modelDuration.toFixed(0)} ms`);
  console.log(`Total Page Network Idle: ${totalLoadTime.toFixed(0)} ms`);

  // Wait 500ms for initial Three.js render
  await new Promise(r => setTimeout(r, 600));

  // Capture desktop screenshot of Stage 1 with optimized model
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_optimized_model_stage1.png` });
  console.log('Saved verify_optimized_model_stage1.png');

  // Measure FPS during smooth scroll across stages
  console.log('\n--- Measuring FPS during Smooth Scroll ---');
  const fpsStats = await page.evaluate(async () => {
    return new Promise((resolve) => {
      let frameCount = 0;
      let lastTime = performance.now();
      const frameTimes = [];

      function countFrames() {
        const now = performance.now();
        const delta = now - lastTime;
        lastTime = now;
        frameTimes.push(delta);
        frameCount++;

        if (frameCount < 120) {
          requestAnimationFrame(countFrames);
        } else {
          const avgDelta = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
          const fps = 1000 / avgDelta;
          resolve({ avgDelta: avgDelta.toFixed(2), fps: fps.toFixed(1), totalFrames: frameCount });
        }
      }

      // Start scrolling while recording frames
      let scrollTarget = 0;
      const scrollInterval = setInterval(() => {
        scrollTarget += 30;
        window.scrollTo(0, scrollTarget);
        if (scrollTarget > 2500) clearInterval(scrollInterval);
      }, 16);

      requestAnimationFrame(countFrames);
    });
  });

  console.log('FPS Stats during scroll:', fpsStats);

  // Capture Stage 2 (profile)
  await page.evaluate(() => {
    window.scrollTo({ top: 900, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: `${ARTIFACT_DIR}/verify_optimized_model_stage2.png` });
  console.log('Saved verify_optimized_model_stage2.png');

  await browser.close();
}

testPerformance();

