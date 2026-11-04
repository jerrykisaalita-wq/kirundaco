import fs from 'fs';
import path from 'path';

const iconMap = {};
function search(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, f.name);
    if (f.isDirectory() && f.name !== 'node_modules' && f.name !== 'dist' && f.name !== '.git') {
      search(full);
    } else if (f.isFile() && (f.name.endsWith('.tsx') || f.name.endsWith('.ts'))) {
      const code = fs.readFileSync(full, 'utf8');
      const m = code.match(/import\s+\{([^}]+)\}\s+from\s+['"]lucide-react['"]/);
      if (m) {
        iconMap[full] = m[1].split(',').map(s => s.trim()).filter(Boolean);
      }
    }
  }
}
search('src');
console.log(JSON.stringify(iconMap, null, 2));

