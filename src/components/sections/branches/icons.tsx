import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const PinIcon = (p: P) => (
  <svg viewBox="0 0 28 36" width="28" height="36" {...p}>
    <defs>
      <linearGradient id="bm-pin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4ff5d6" />
        <stop offset="1" stopColor="#12b394" />
      </linearGradient>
    </defs>
    <path d="M14 1C7 1 1.5 6.4 1.5 13.3c0 9 10.6 19.6 11.6 20.6a1.3 1.3 0 0 0 1.8 0c1-1 11.6-11.6 11.6-20.6C26.5 6.4 21 1 14 1Z" fill="url(#bm-pin)" />
    <circle cx="14" cy="13.2" r="5.6" fill="#063a33" />
    <circle cx="14" cy="13.2" r="2.4" fill="#d9fff7" />
  </svg>
);

export const LogoIcon = (p: P) => (
  <svg viewBox="0 0 40 40" width="34" height="34" {...line} strokeWidth={1.5} {...p}>
    {Array.from({ length: 8 }, (_, i) => (
      <ellipse key={i} cx="20" cy="10.5" rx="5" ry="8.5" transform={`rotate(${i * 45} 20 20)`} />
    ))}
    <circle cx="20" cy="20" r="4.2" />
  </svg>
);

export const CompassIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...p}>
    <path d="M12 4 17 19l-5-3-5 3Z" fill="currentColor" />
  </svg>
);

export const PlusIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...line} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...line} {...p}>
    <path d="M5 12h14" />
  </svg>
);

export const LocateIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...line} {...p}>
    <circle cx="12" cy="12" r="6.5" />
    <circle cx="12" cy="12" r="2" fill="currentColor" />
    <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
  </svg>
);

export const LocationIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...line} {...p}>
    <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
);

export const ChevronIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...line} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ExternalIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="12" height="12" {...line} {...p}>
    <path d="M14 5h5v5M19 5l-8 8M17 14v5H5V7h5" />
  </svg>
);

export const MountainIcon = (p: P) => (
  <svg viewBox="0 0 40 24" width="32" height="20" {...line} strokeWidth={1.3} {...p}>
    <path d="M2 21 14 5l7 9 4-5 13 12Z" />
    <path d="m11 9 3 2 3-2" />
  </svg>
);

export const TreeIcon = (p: P) => (
  <svg viewBox="0 0 24 28" width="18" height="22" {...p}>
    <path d="M12 2 5 11h4l-5 7h5l-4 5h14l-4-5h5l-5-7h4Z" fill="currentColor" />
    <rect x="11" y="23" width="2" height="4" fill="currentColor" />
  </svg>
);

export const HaramIcon = (p: P) => (
  <svg viewBox="0 0 48 44" width="34" height="32" {...line} strokeWidth={1.3} {...p}>
    <path d="M6 42V14M42 42V14M6 14l-2-4h4ZM42 14l-2-4h4ZM6 3v7M42 3v7" />
    <path d="M14 42V24c0-6 4-10 10-14 6 4 10 8 10 14v18" />
    <path d="M24 10V5M2 42h44M20 42v-8a4 4 0 0 1 8 0v8M14 28h20" />
  </svg>
);

export const BuildingIcon = (p: P) => (
  <svg viewBox="0 0 32 32" width="22" height="22" {...line} strokeWidth={1.3} {...p}>
    <path d="M4 30V14l4-4 4 4v16M12 30V8l4-6 4 6v22M20 30V14l4-4 4 4v16M2 30h28" />
    <path d="M15 14h2M15 19h2M15 24h2M7 19h2M23 19h2" />
  </svg>
);
