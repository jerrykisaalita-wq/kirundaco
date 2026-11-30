// Authentic ProIcons React Components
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
      className={`proicon ${className}`.trim()}
      aria-hidden="true"
      {...props}
    >
      {renderInner(strokeWidth)}
    </svg>
  ));
  Component.displayName = displayName;
  return Component;
}

export const ArrowRight = createIcon('ArrowRight', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M4 12h15.879m-6.129 6.75 5.69-5.69c.292-.292.439-.676.439-1.06M13.75 5.25l5.69 5.69c.292.292.439.676.439 1.06"/>
  </>
));

export const ArrowLeft = createIcon('ArrowLeft', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M20 12H4.121m6.129 6.75-5.69-5.69A1.5 1.5 0 0 1 4.122 12m6.129-6.75-5.69 5.69A1.5 1.5 0 0 0 4.122 12"/>
  </>
));

export const ChevronRight = createIcon('ChevronRight', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m9.75 4.75 6.19 6.19a1.5 1.5 0 0 1 0 2.12l-6.19 6.19"/>
  </>
));

export const ChevronDown = createIcon('ChevronDown', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m4.75 9.75 6.19 6.19a1.5 1.5 0 0 0 2.12 0l6.19-6.19"/>
  </>
));

export const ChevronUp = createIcon('ChevronUp', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m4.75 14.25 6.19-6.19a1.5 1.5 0 0 1 2.12 0l6.19 6.19"/>
  </>
));

export const ChevronLeft = createIcon('ChevronLeft', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m14.25 4.75-6.19 6.19a1.5 1.5 0 0 0 0 2.12l6.19 6.19"/>
  </>
));

export const Search = createIcon('Search', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M15.553 15.553a7.06 7.06 0 1 0-9.985-9.985 7.06 7.06 0 0 0 9.985 9.985m0 0L20 20"/>
  </>
));

export const Filter = createIcon('Filter', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M4.5 7.25h15M7.385 12h9.23m-6.345 4.75h3.46"/>
  </>
));

export const Phone = createIcon('Phone', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M7.829 16.171a20.9 20.9 0 0 1-4.846-7.614c-.573-1.564-.048-3.282 1.13-4.46l.729-.728a2.11 2.11 0 0 1 2.987 0l1.707 1.707a2.11 2.11 0 0 1 0 2.987l-.42.42a1.81 1.81 0 0 0 0 2.56l3.84 3.841a1.81 1.81 0 0 0 2.56 0l.421-.42a2.11 2.11 0 0 1 2.987 0l1.707 1.707a2.11 2.11 0 0 1 0 2.987l-.728.728c-1.178 1.179-2.896 1.704-4.46 1.131a20.9 20.9 0 0 1-7.614-4.846Z"/>
  </>
));

export const Mail = createIcon('Mail', (strokeWidth) => (
  <>
    <rect width="18.5" height="15.5" x="2.75" y="4.25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} rx="3"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m2.75 8 8.415 3.866a2 2 0 0 0 1.67 0L21.25 8"/>
  </>
));

export const MapPin = createIcon('MapPin', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M6.4 4.76a7.92 7.92 0 0 1 11.2 11.2l-4.186 4.186a2 2 0 0 1-2.828 0L6.4 15.96a7.92 7.92 0 0 1 0-11.2Z"/><circle cx="12" cy="10.36" r="3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"}/>
  </>
));

export const CheckCircle2 = createIcon('CheckCircle2', (strokeWidth) => (
  <>
    <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeLinecap="round" strokeWidth={strokeWidth ?? "1.5"}/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m16.375 9.194-5.611 5.612-3.139-3.134"/>
  </>
));

export const Shield = createIcon('Shield', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M20.25 10.907V7.272c0-.829-.633-1.521-1.453-1.644-.951-.142-2.18-.376-3.078-.722-.907-.349-1.997-1.007-2.762-1.505a1.76 1.76 0 0 0-1.914 0c-.764.498-1.855 1.156-2.762 1.505-.899.346-2.127.58-3.078.722-.82.123-1.453.815-1.453 1.644v3.635a10.13 10.13 0 0 0 5.363 8.939l.23.123 1.962.946a1.6 1.6 0 0 0 1.39 0l1.961-.946.23-.123a10.13 10.13 0 0 0 5.364-8.939"/>
  </>
));

export const Users = createIcon('Users', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M13.322 7.209c0 .749-.237 1.442-.64 2.009a3.42 3.42 0 0 1-2.796 1.45c-1.898 0-3.436-1.55-3.436-3.46S7.988 3.75 9.886 3.75a3.445 3.445 0 0 1 3.436 3.459M2.75 18.107c0-2.677 3.545-4.774 7.136-4.774 1.432 0 2.857.333 4.053.904 1.803.86 3.084 2.26 3.082 3.87v1.143a1 1 0 0 1-1 1H3.75a1 1 0 0 1-1-1zM15.172 3.75a3.445 3.445 0 0 1 3.435 3.459c0 .749-.236 1.442-.639 2.009a3.42 3.42 0 0 1-2.796 1.45m3.452 2.569c1.536.86 2.628 2.763 2.626 4.373v2.64"/>
  </>
));

export const Award = createIcon('Award', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M16.473 11.75c.493-.8.777-1.742.777-2.75V4.75m-.777 7A5.25 5.25 0 0 1 12 14.25c-1.891 0-3.549-1-4.473-2.5m8.946 0h.777a4 4 0 0 0 4-4v-1.5a1.5 1.5 0 0 0-1.5-1.5h-2.5m-9.723 7H6.75a4 4 0 0 1-4-4v-1.5a1.5 1.5 0 0 1 1.5-1.5h2.5m.777 7A5.23 5.23 0 0 1 6.75 9V4.75m0 0a2 2 0 0 1 2-2h6.5a2 2 0 0 1 2 2m-10 15a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v.5a1 1 0 0 1-1 1h-7.5a1 1 0 0 1-1-1zm4.75-5.5v3.5"/>
  </>
));

export const Download = createIcon('Download', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M12.074 3.25v12.478M6.19 10.465l4.822 4.822c.293.293.677.44 1.06.44m5.883-5.262-4.822 4.822c-.293.293-.677.44-1.06.44m8.677.788v.935a3.3 3.3 0 0 1-3.3 3.3H6.55a3.3 3.3 0 0 1-3.3-3.3v-.935"/>
  </>
));

export const Share2 = createIcon('Share2', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeWidth={strokeWidth ?? "1.5"} d="M14.816 16.408a3 3 0 1 0 5.368 2.684 3 3 0 0 0-5.368-2.684Zm0 0-6.132-3.066m0-2.684a3 3 0 1 0-5.366 2.684 3 3 0 0 0 5.366-2.684Zm0 0 6.132-3.066m0 0a3 3 0 1 0 5.367-2.684 3 3 0 0 0-5.367 2.684Z"/>
  </>
));

export const GraduationCap = createIcon('GraduationCap', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M2.652 14.714V9.78m3.18 2.07 4.049 2.667a4 4 0 0 0 4.402 0l4.049-2.668m-12.5 0L3.099 10.05a.99.99 0 0 1-.45-.815m3.183 2.616v5.061c0 .495.119.987.44 1.364.747.877 2.514 2.39 5.81 2.39s5.063-1.513 5.81-2.39c.32-.377.44-.869.44-1.364V11.85m0 0 2.48-1.634a1.2 1.2 0 0 0 0-2.004l-6.53-4.302a4 4 0 0 0-4.401 0L3.099 8.379a.99.99 0 0 0-.45.855m0 0v.547"/>
  </>
));

export const Clock = createIcon('Clock', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M21.25 12a9.25 9.25 0 1 1-18.5 0 9.25 9.25 0 0 1 18.5 0"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M11.25 6.75v6h4"/>
  </>
));

export const FileText = createIcon('FileText', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M11.688 3.063a3.5 3.5 0 0 1 1.027.712l5.968 5.97c.3.3.54.647.711 1.026m-7.706-7.708a3.5 3.5 0 0 0-1.448-.313H7.792a3.5 3.5 0 0 0-3.5 3.5v11.5a3.5 3.5 0 0 0 3.5 3.5h8.416a3.5 3.5 0 0 0 3.5-3.5v-5.53c0-.505-.109-.999-.314-1.45m-7.706-7.707V8.77a2 2 0 0 0 2 2h5.706"/><path stroke="currentColor" strokeLinecap="round" strokeWidth={strokeWidth ?? "1.5"} d="M7.29 13.77h9.42m-9.42 3.48h6.42"/>
  </>
));

export const Send = createIcon('Send', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M14.76 12H6.832m0 0c0-.275-.057-.55-.17-.808L4.285 5.814c-.76-1.72 1.058-3.442 2.734-2.591L20.8 10.217c1.46.74 1.46 2.826 0 3.566L7.02 20.777c-1.677.851-3.495-.872-2.735-2.591l2.375-5.378A2 2 0 0 0 6.83 12"/>
  </>
));

export const Sparkles = createIcon('Sparkles', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M11.256 3.567c.266-.675 1.222-.675 1.488 0l2.047 5.19a.8.8 0 0 0 .451.452l5.191 2.047c.675.266.675 1.222 0 1.488l-5.19 2.047a.8.8 0 0 0-.452.451l-2.047 5.191c-.266.675-1.222.675-1.488 0l-2.047-5.19a.8.8 0 0 0-.451-.452l-5.191-2.047c-.675-.266-.675-1.222 0-1.488l5.19-2.047a.8.8 0 0 0 .452-.451z"/><circle cx="5.25" cy="5.25" r="1.25" fill="currentColor"/><circle cx="19" cy="19" r="1" fill="currentColor"/>
  </>
));

export const Compass = createIcon('Compass', (strokeWidth) => (
  <>
    <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"}/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M10.195 10.195q.221-.22.475-.404c.382-.275.835-.456 1.74-.818l2.357-.943c.632-.252.947-.379 1.148-.313.174.058.31.194.368.368.066.2-.06.517-.313 1.148l-.943 2.357c-.362.905-.543 1.358-.818 1.74q-.183.255-.404.475m-3.61-3.61a4 4 0 0 0-.404.475c-.275.382-.456.835-.818 1.74l-.943 2.357c-.252.632-.379.947-.313 1.148.058.174.194.31.368.368.2.066.516-.06 1.148-.313l2.357-.943c.905-.362 1.358-.543 1.74-.818q.255-.183.475-.404m-3.61-3.61 3.61 3.61"/>
  </>
));

export const Calendar = createIcon('Calendar', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M17.25 4.75H6.75a3.5 3.5 0 0 0-3.5 3.5v9.5a3.5 3.5 0 0 0 3.5 3.5h10.5a3.5 3.5 0 0 0 3.5-3.5v-9.5a3.5 3.5 0 0 0-3.5-3.5m-14 4.5h17.5M7.361 4.75v-2m9.25 2v-2"/>
  </>
));

export const Globe = createIcon('Globe', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M21.25 12A9.25 9.25 0 0 0 12 2.75M21.25 12H2.75m18.5 0A9.25 9.25 0 0 1 12 21.25m0-18.5A9.25 9.25 0 0 0 2.75 12M12 2.75c-.5 0-4 4.141-4 9.25s3.5 9.25 4 9.25m0-18.5c.5 0 4 4.141 4 9.25s-3.5 9.25-4 9.25M2.75 12A9.25 9.25 0 0 0 12 21.25"/>
  </>
));

export const Lock = createIcon('Lock', (strokeWidth) => (
  <>
    <rect width="14.478" height="12.87" x="4.761" y="8.38" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} rx="3"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M15.217 8.38V5.967A3.217 3.217 0 0 0 12 2.75v0a3.217 3.217 0 0 0-3.217 3.217V8.38"/><circle cx="12" cy="14.815" r="1.5" fill="currentColor"/>
  </>
));

export const Menu = createIcon('Menu', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M2.75 4.75h18.5M2.75 12h18.5m-18.5 7.25h18.5"/>
  </>
));

export const X = createIcon('X', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m5 19 7-7m0 0 7-7m-7 7L5 5m7 7 7 7"/>
  </>
));

export const Twitter = createIcon('Twitter', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="m13.081 10.712-4.786-6.71a.6.6 0 0 0-.489-.252H5.28a.6.6 0 0 0-.488.948l6.127 8.59m2.162-2.576 6.127 8.59a.6.6 0 0 1-.488.948h-2.526a.6.6 0 0 1-.489-.252l-4.786-6.71m2.162-2.576 5.842-6.962m-8.004 9.538L5.077 20.25"/>
  </>
));

export const Tag = createIcon('Tag', (strokeWidth) => (
  <>
    <path fill="currentColor" d="M20.162 10.925 13.716 4.48a2.5 2.5 0 0 0-1.767-.732h-5.2a3 3 0 0 0-3 3v5.2a2.5 2.5 0 0 0 .731 1.768l6.445 6.446a4 4 0 0 0 5.657 0l3.58-3.58a4 4 0 0 0 0-5.657"/>
  </>
));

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

export const Plus = createIcon('Plus', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M12 5v14M5 12h14" />
  </>
));

export const BookOpen = createIcon('BookOpen', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M2.75 6.25A2.5 2.5 0 0 1 5.25 3.75h4.5A2.25 2.25 0 0 1 12 6v13.5a2 2 0 0 0-2-2H5.25a2.5 2.5 0 0 1-2.5-2.5z" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M21.25 6.25a2.5 2.5 0 0 0-2.5-2.5h-4.5A2.25 2.25 0 0 0 12 6v13.5a2 2 0 0 1 2-2h4.75a2.5 2.5 0 0 0 2.5-2.5z" />
  </>
));

export const LayoutGrid = createIcon('LayoutGrid', (strokeWidth) => (
  <>
    <rect width="7" height="7" x="3.5" y="3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} rx="1.5" />
    <rect width="7" height="7" x="13.5" y="3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} rx="1.5" />
    <rect width="7" height="7" x="3.5" y="13.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} rx="1.5" />
    <rect width="7" height="7" x="13.5" y="13.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} rx="1.5" />
  </>
));

export const List = createIcon('List', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M8.5 6.5h11.75M8.5 12h11.75M8.5 17.5h11.75" />
    <circle cx="4.5" cy="6.5" r="0.85" fill="currentColor" />
    <circle cx="4.5" cy="12" r="0.85" fill="currentColor" />
    <circle cx="4.5" cy="17.5" r="0.85" fill="currentColor" />
  </>
));

export const ExternalLink = createIcon('ExternalLink', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M14.5 3.75h5.75v5.75M10.25 13.75l9.75-9.75" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M18.25 13.5v4a2.75 2.75 0 0 1-2.75 2.75h-9A2.75 2.75 0 0 1 3.75 17.5v-9A2.75 2.75 0 0 1 6.5 5.75h4" />
  </>
));

export const Quote = createIcon('Quote', (strokeWidth) => (
  <>
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M10.25 11.25H5.75a2 2 0 0 1-2-2V6.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v5.5c0 3.25-1.5 5.5-4.5 6.5" />
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth ?? "1.5"} d="M20.25 11.25h-4.5a2 2 0 0 1-2-2V6.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v5.5c0 3.25-1.5 5.5-4.5 6.5" />
  </>
));
