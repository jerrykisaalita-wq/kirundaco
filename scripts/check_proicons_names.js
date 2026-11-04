import * as Pro from '@proicons/react';

const targets = [
  'ArrowRight', 'ArrowLeft', 'ArrowUpRight', 'ChevronRight', 'Search',
  'Menu', 'Close', 'Cancel', 'X', 'Phone', 'Call', 'Mail', 'Envelope',
  'MapPin', 'Location', 'Pin', 'CheckCircle', 'CheckmarkCircle', 'Check',
  'Shield', 'Scale', 'Balance', 'Award', 'Medal', 'Trophy',
  'Users', 'People', 'User', 'Person', 'FileText', 'Document', 'File',
  'Sparkles', 'Sparkle', 'Clock', 'Time', 'Calendar', 'Globe', 'Lock',
  'GraduationCap', 'Share2', 'Share', 'Download', 'Send', 'Tag', 'Filter',
  'Linkedin', 'Twitter'
];

const available = targets.filter(t => t in Pro);
console.log('Available targets in @proicons/react:', available);

