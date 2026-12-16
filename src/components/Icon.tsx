import type { CSSProperties, ReactNode } from 'react';

export type IconName =
  | 'wave'
  | 'map-pin'
  | 'shield'
  | 'heart'
  | 'users'
  | 'sparkles'
  | 'chat'
  | 'check'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'lock'
  | 'star'
  | 'crown'
  | 'sliders'
  | 'bolt'
  | 'mail'
  | 'phone'
  | 'undo'
  | 'eye'
  | 'chart'
  | 'flag'
  | 'menu'
  | 'close'
  | 'chevron-down'
  | 'google'
  | 'trash'
  | 'clock'
  | 'location'
  | 'quote'
  | 'download'
  | 'external';

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}

const paths: Record<Exclude<IconName, 'google'>, ReactNode> = {
  wave: (
    <>
      <path d="M7.5 11.2V5.8a1.6 1.6 0 0 1 3.2 0v4.4" />
      <path d="M10.7 10V4.6a1.6 1.6 0 0 1 3.2 0V10" />
      <path d="M13.9 10.2V6a1.6 1.6 0 0 1 3.2 0v5.6" />
      <path d="M17.1 11.6V8.6a1.6 1.6 0 0 1 3.1.5v5.1c0 4-2.7 6.8-6.7 6.8-2.9 0-4.6-1.1-6.1-3.5l-2.8-4.4a1.6 1.6 0 0 1 2.6-1.8l1.8 2" />
    </>
  ),
  'map-pin': (
    <>
      <path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.8 5.8v5.6c0 4.5 3 7.8 7.2 9.6 4.2-1.8 7.2-5.1 7.2-9.6V5.8L12 3Z" />
      <path d="m8.8 11.9 2.2 2.2 4.2-4.4" />
    </>
  ),
  heart: (
    <path d="M12 20.2S4.5 15.7 4.5 9.9a4.2 4.2 0 0 1 7.5-2.6 4.2 4.2 0 0 1 7.5 2.6c0 5.8-7.5 10.3-7.5 10.3Z" />
  ),
  users: (
    <>
      <circle cx="9" cy="8.2" r="3.2" />
      <path d="M3.3 19.2c.6-3.1 2.8-4.9 5.7-4.9s5.1 1.8 5.7 4.9" />
      <path d="M16 5.2a3 3 0 0 1 0 5.9" />
      <path d="M17.2 14.6c2 .5 3.2 2 3.6 4.2" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.5 4.3L18 9l-4.5 1.7L12 15l-1.5-4.3L6 9l4.5-1.7L12 3Z" />
      <path d="m18.6 15 .7 1.8 1.9.7-1.9.7-.7 1.8-.7-1.8-1.9-.7 1.9-.7.7-1.8Z" />
      <path d="m5.4 14.5.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5Z" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5.8h16v10.4H9.2L4 20V5.8Z" />
      <path d="M8 10h8M8 13.2h4.6" />
    </>
  ),
  check: <path d="m5 12.5 4.3 4.3L19 7" />,
  'arrow-right': (
    <>
      <path d="M4 12h15" />
      <path d="m13.2 6 6 6-6 6" />
    </>
  ),
  'arrow-up-right': (
    <>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.4" width="14" height="9.6" rx="2.4" />
      <path d="M8.4 10.4V8.1a3.6 3.6 0 1 1 7.2 0v2.3" />
      <path d="M12 14.4v2" />
    </>
  ),
  star: <path d="m12 3.6 2.5 5.1 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8L12 3.6Z" />,
  crown: (
    <>
      <path d="m4 8 4.2 3.5L12 5l3.8 6.5L20 8l-1.7 10H5.7L4 8Z" />
      <path d="M6.2 15.4h11.6" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </>
  ),
  bolt: <path d="M13.2 3 5 13.2h5.9L10.8 21 19 10.8h-5.9L13.2 3Z" />,
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4.5 7.5 7.5 5.7 7.5-5.7" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="2.8" width="10" height="18.4" rx="2.4" />
      <path d="M11 18.2h2" />
    </>
  ),
  undo: (
    <>
      <path d="M8 7 4 11l4 4" />
      <path d="M4 11h10a5 5 0 0 1 0 10h-3" />
    </>
  ),
  eye: (
    <>
      <path d="M2.8 12S6.2 6.2 12 6.2 21.2 12 21.2 12 17.8 17.8 12 17.8 2.8 12 2.8 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </>
  ),
  flag: (
    <>
      <path d="M5.5 21V4" />
      <path d="M5.5 4.5h11.8l-2.2 4 2.2 4H5.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  trash: (
    <>
      <path d="M4.5 7h15M9.5 7V4.8h5V7M6.8 7l.8 12.2h8.8L17.2 7" />
      <path d="M10.2 11v4.4M13.8 11v4.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.4V12l3.1 1.9" />
    </>
  ),
  location: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="8.2" strokeDasharray="2.4 3.2" />
    </>
  ),
  quote: (
    <>
      <path d="M9.5 6.5c-3 1.1-4.8 3.4-4.8 6.6v4.4h5.6v-5.6H7.4c.2-1.5 1.1-2.6 2.9-3.3l-.8-2.1Z" />
      <path d="M19 6.5c-3 1.1-4.8 3.4-4.8 6.6v4.4h5.6v-5.6h-2.9c.2-1.5 1.1-2.6 2.9-3.3L19 6.5Z" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v10.5" />
      <path d="m7.8 10.4 4.2 4.2 4.2-4.2" />
      <path d="M5 19.2h14" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4 10.5 13.5" />
      <path d="M18 13.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7.5A1.5 1.5 0 0 1 5 6h5.5" />
    </>
  ),
};

export function Icon({ name, size = 20, strokeWidth = 1.8, className, style }: IconProps) {
  if (name === 'google') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className} style={style}>
        <path
          fill="#4285F4"
          d="M21.6 12.23c0-.71-.06-1.4-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.74 2.98-4.31 2.98-7.35Z"
        />
        <path
          fill="#34A853"
          d="M12 22c2.7 0 4.97-.9 6.62-2.42l-3.24-2.5c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.06v2.58A10 10 0 0 0 12 22Z"
        />
        <path
          fill="#FBBC05"
          d="M6.41 13.92A6 6 0 0 1 6.1 12c0-.67.11-1.32.31-1.92V7.5H3.06A10 10 0 0 0 2 12c0 1.61.39 3.14 1.06 4.5l3.35-2.58Z"
        />
        <path
          fill="#EA4335"
          d="M12 5.96c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.96 2.98 14.7 2 12 2a10 10 0 0 0-8.94 5.5l3.35 2.58C7.2 7.72 9.4 5.96 12 5.96Z"
        />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {paths[name]}
    </svg>
  );
}
