import fs from 'fs';
import path from 'path';

const data = JSON.parse(fs.readFileSync('C:/Users/kisaa/.gemini/config/skills/proicons/data/icons.json', 'utf8'));

const iconMap = {
  ArrowRight: 'Arrow Right',
  ArrowLeft: 'Arrow Left',
  ChevronRight: 'Chevron Right',
  ChevronDown: 'Chevron Down',
  ChevronUp: 'Chevron Up',
  ChevronLeft: 'Chevron Left',
  Search: 'Search',
  Filter: 'Filter',
  Phone: 'Call',
  Mail: 'Mail',
  MapPin: 'Location',
  CheckCircle2: 'Checkmark Circle',
  Shield: 'Shield',
  Users: 'Person Multiple',
  Award: 'Trophy',
  Download: 'Arrow Download',
  Share2: 'Share',
  GraduationCap: 'Hat Graduation',
  Clock: 'Clock',
  FileText: 'File Text',
  Send: 'Send',
  Sparkles: 'Sparkle',
  Compass: 'Compass',
  Calendar: 'Calendar',
  Globe: 'Globe',
  Lock: 'Lock',
  Menu: 'Menu',
  X: 'Cancel',
  Twitter: 'X (Twitter)',
  Tag: 'Tag Accent'
};

function convertSvgToJsx(svgString) {
  let inner = svgString.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '').trim();
  inner = inner
    .replace(/stroke-width="[^"]*"/g, 'strokeWidth={strokeWidth ?? "1.5"}')
    .replace(/stroke-linecap=/g, 'strokeLinecap=')
    .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/stroke-dasharray=/g, 'strokeDasharray=')
    .replace(/fill-rule=/g, 'fillRule=')
    .replace(/clip-rule=/g, 'clipRule=');
  return inner;
}

let code = `// Authentic ProIcons React Components
// Generated from ProCode Software ProIcons specifications (24x24 grid, 1.5px minimalist stroke weight)
import React, { forwardRef } from 'react';

export interface ProIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
}

function createIcon(displayName: string, renderInner: (strokeWidth?: number | string) => React.ReactNode) {
  const Component = forwardRef<SVGSVGElement, ProIconProps>(({ size = 24, strokeWidth = 1.5, className = '', ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={\`proicon \${className}\`.trim()}
      aria-hidden="true"
      {...props}
    >
      {renderInner(strokeWidth)}
    </svg>
  ));
  Component.displayName = displayName;
  return Component;
}
`;

for (const [componentName, proKey] of Object.entries(iconMap)) {
  const rawSvg = data[proKey].icon;
  const jsxInner = convertSvgToJsx(rawSvg);
  code += `\nexport const ${componentName} = createIcon('${componentName}', (strokeWidth) => (\n  <>\n    ${jsxInner}\n  </>\n));\n`;
}

// Add Custom Legal / Brand Icons in ProIcon 1.5px stroke weight
code += `
// Custom legal & brand icons aligned with ProIcons 24px grid & 1.5px geometry
export const ArrowUpRight = createIcon('ArrowUpRight', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M7 17L17 7m0 0H8m9 0v9" />
  </>
));

export const Scale = createIcon('Scale', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M7 21h10" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M12 3v18" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
  </>
));

export const Linkedin = createIcon('Linkedin', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} rx="1" />
    <circle cx="4" cy="4" r="2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} />
  </>
));
`;

fs.writeFileSync('src/components/ProIcons.tsx', code);
console.log('Successfully generated src/components/ProIcons.tsx!');

