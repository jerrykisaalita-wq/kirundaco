import fs from 'fs';
import path from 'path';

const files = [
  { path: 'src/components/Footer.tsx', rel: './ProIcons' },
  { path: 'src/components/Header.tsx', rel: './ProIcons' },
  { path: 'src/pages/AboutUs.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/BarristerDetail.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/Barristers.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/Clerk.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/Contact.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/Home.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/InsightDetail.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/Insights.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/International.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/PrivacyStatement.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/Readership.tsx', rel: '../components/ProIcons' },
  { path: 'src/pages/Specialties.tsx', rel: '../components/ProIcons' }
];

for (const { path: filePath, rel } of files) {
  let content = fs.readFileSync(filePath, 'utf8');
  // Match import { ... } from 'lucide-react';
  const updated = content.replace(/from\s+['"]lucide-react['"]/g, `from '${rel}'`);
  if (updated !== content) {
    fs.writeFileSync(filePath, updated, 'utf8');
    console.log(`Updated ${filePath} to use ${rel}`);
  } else {
    console.log(`No lucide-react import found in ${filePath}`);
  }
}

