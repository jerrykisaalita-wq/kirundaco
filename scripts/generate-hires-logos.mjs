import puppeteer from 'puppeteer-core';
import fs from 'fs';

const ARTIFACT_DIR = 'C:/Users/kisaa/.gemini/antigravity/brain/2de1c107-8722-4155-a53a-a629a4dda2f4';

async function generateHiResLogos() {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1200, height: 700, deviceScaleFactor: 2 }
  });

  const page = await browser.newPage();
  const origB64 = fs.readFileSync('g:/law website/public/images/kirunda-advocates-logo.png').toString('base64');
  
  const results = await page.evaluate(async (base64) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const scale = 3; // 3x super-sampling
        const w = img.width * scale;
        const h = img.height * scale;

        // 1. Dark mode canvas (White letters, red lines)
        const canvasWhite = document.createElement('canvas');
        canvasWhite.width = w;
        canvasWhite.height = h;
        const ctxW = canvasWhite.getContext('2d');
        ctxW.imageSmoothingEnabled = true;
        ctxW.imageSmoothingQuality = 'high';
        ctxW.drawImage(img, 0, 0, w, h);

        const imgDataW = ctxW.getImageData(0, 0, w, h);
        const dataW = imgDataW.data;

        for (let i = 0; i < dataW.length; i += 4) {
          const r = dataW[i];
          const g = dataW[i+1];
          const b = dataW[i+2];
          const a = dataW[i+3];

          if (a > 10) {
            const isRed = (r > 130 && g < 100 && b < 100);
            if (!isRed) {
              // Convert text to pure white
              dataW[i] = 255;
              dataW[i+1] = 255;
              dataW[i+2] = 255;
            }
          }
        }
        ctxW.putImageData(imgDataW, 0, 0);

        // 2. Light mode canvas (Clean crisp dark letters, red lines)
        const canvasDark = document.createElement('canvas');
        canvasDark.width = w;
        canvasDark.height = h;
        const ctxD = canvasDark.getContext('2d');
        ctxD.imageSmoothingEnabled = true;
        ctxD.imageSmoothingQuality = 'high';
        ctxD.drawImage(img, 0, 0, w, h);

        const imgDataD = ctxD.getImageData(0, 0, w, h);
        const dataD = imgDataD.data;

        for (let i = 0; i < dataD.length; i += 4) {
          const r = dataD[i];
          const g = dataD[i+1];
          const b = dataD[i+2];
          const a = dataD[i+3];

          if (a > 10) {
            const isRed = (r > 130 && g < 100 && b < 100);
            if (!isRed) {
              // Ensure uniform luxury dark charcoal #141414
              dataD[i] = 20;
              dataD[i+1] = 20;
              dataD[i+2] = 20;
            }
          }
        }
        ctxD.putImageData(imgDataD, 0, 0);

        resolve({
          white: canvasWhite.toDataURL('image/png'),
          dark: canvasDark.toDataURL('image/png'),
          orig: 'data:image/png;base64,' + base64
        });
      };
      img.src = 'data:image/png;base64,' + base64;
    });
  }, origB64);

  // Write the hi-res versions
  const b64White = results.white.replace(/^data:image\/png;base64,/, '');
  const b64Dark = results.dark.replace(/^data:image\/png;base64,/, '');

  fs.writeFileSync('g:/law website/public/images/kirunda-advocates-logo-white.png', Buffer.from(b64White, 'base64'));
  fs.writeFileSync('g:/law website/public/images/kirunda-advocates-logo-dark.png', Buffer.from(b64Dark, 'base64'));
  fs.writeFileSync('g:/law website/dist/images/kirunda-advocates-logo-white.png', Buffer.from(b64White, 'base64'));
  fs.writeFileSync('g:/law website/dist/images/kirunda-advocates-logo-dark.png', Buffer.from(b64Dark, 'base64'));

  await browser.close();
  console.log('Successfully generated 3x hi-res kirunda-advocates-logo-white.png & kirunda-advocates-logo-dark.png');
}

generateHiResLogos();

