import fs from 'fs';
import path from 'path';

// 1. Update index.css
let css = fs.readFileSync('src/index.css', 'utf8');

if (!css.includes('awwwardsHeroDropIn')) {
  const dropInStyles = `
/* ========================================================
   AWWWARDS HERO DROP-IN OPENING CHOREOGRAPHY
   High-inertia physical drop-in with cubic-bezier(0.16, 1, 0.3, 1)
   Applied strictly to the hero section on initial page load
   ======================================================== */
@keyframes awwwardsHeroDropIn {
  0% {
    opacity: 0;
    transform: translate3d(0, -45px, 0);
    filter: blur(6px);
  }
  65% {
    opacity: 0.95;
    filter: blur(0px);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
    filter: blur(0px);
  }
}

.hero-drop-in {
  opacity: 0;
  animation: awwwardsHeroDropIn 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  will-change: transform, opacity, filter;
}

.hero-drop-delay-1 { animation-delay: 0.12s; }
.hero-drop-delay-2 { animation-delay: 0.28s; }
.hero-drop-delay-3 { animation-delay: 0.44s; }
.hero-drop-delay-4 { animation-delay: 0.60s; }
.hero-drop-delay-5 { animation-delay: 0.76s; }
`;
  css += dropInStyles;
}

css = css.replace(/background:\s*#ceac8a;/gi, 'background: #8D3A3C; color: #ffffff;');
css = css.replace(/rgba\(206,\s*172,\s*138/gi, 'rgba(141, 58, 60');
css = css.replace(/#ceac8a/gi, '#C6B39A');

fs.writeFileSync('src/index.css', css, 'utf8');
console.log('1. Updated index.css successfully.');

// 2. Scan and replace #ceac8a with #C6B39A across src/
function replaceInDir(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, f.name);
    if (f.isDirectory() && f.name !== 'node_modules' && f.name !== 'dist' && f.name !== '.git') {
      replaceInDir(full);
    } else if (f.isFile() && (f.name.endsWith('.tsx') || f.name.endsWith('.ts') || f.name.endsWith('.css'))) {
      let code = fs.readFileSync(full, 'utf8');
      if (code.includes('#ceac8a') || code.includes('#CEAC8A')) {
        code = code.replace(/#ceac8a/gi, '#C6B39A');
        fs.writeFileSync(full, code, 'utf8');
        console.log(`Updated colors in ${full}`);
      }
    }
  }
}

replaceInDir('src');
console.log('2. Replaced #ceac8a with Camel Coat #C6B39A across all components.');

