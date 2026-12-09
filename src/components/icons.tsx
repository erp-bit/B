import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps): IconProps {
  return {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    ...props,
  };
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="vitara-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="1" stopColor="#0d9488" />
        </linearGradient>
        <linearGradient id="vitara-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#818cf8" />
          <stop offset="1" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      <g transform="rotate(-45 16 16)">
        <path d="M10 16v-2.5a6 6 0 0 1 12 0V16Z" fill="url(#vitara-a)" />
        <path d="M10 16h12v2.5a6 6 0 0 1-12 0Z" fill="url(#vitara-b)" />
      </g>
    </svg>
  );
}

export const IconShield = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3l7 2.8v5.4c0 4.4-2.9 7.9-7 9.8-4.1-1.9-7-5.4-7-9.8V5.8L12 3z" />
    <path d="M9 11.8l2.1 2.1L15.4 9.6" />
  </svg>
);

export const IconBolt = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2z" />
  </svg>
);

export const IconSnow = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 2v20M4 6l16 12M20 6 4 18" />
    <path d="M12 6l-2-2m2 2 2-2M12 18l-2 2m2-2 2 2" />
  </svg>
);

export const IconRefresh = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 12a8 8 0 1 1-2.34-5.66" />
    <path d="M20 3v4h-4" />
  </svg>
);

export const IconCard = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M3 10h18M7 15h4" />
  </svg>
);

export const IconBuilding = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
    <path d="M16 9h3a1 1 0 0 1 1 1v11M2 21h20" />
    <path d="M8 7h2m-2 4h2m-2 4h2m4-8h0" />
  </svg>
);

export const IconStar = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={0}>
    <path
      d="M12 2.5l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.57l-5.9 3.11 1.13-6.58L2.45 9.44l6.6-.96L12 2.5z"
      fill="currentColor"
    />
  </svg>
);

export const IconCheck = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={2.4}>
    <path d="M4.5 12.5l5 5L19.5 7" />
  </svg>
);

export const IconPlus = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconArrowRight = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M4 12h16m-6-6 6 6-6 6" />
  </svg>
);

export const IconArrowLeft = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M20 12H4m6-6-6 6 6 6" />
  </svg>
);

export const IconArrowUp = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M12 20V4m-6 6 6-6 6 6" />
  </svg>
);

export const IconBag = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5.5 8h13l-1 12.5a1.5 1.5 0 0 1-1.5 1.4H8a1.5 1.5 0 0 1-1.5-1.4L5.5 8z" />
    <path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" />
  </svg>
);

export const IconMenu = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const IconX = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={2.2}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconTruck = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M2.5 6h11v10h-11zM13.5 9h4l3 3.5V16h-7" />
    <circle cx="6.5" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);

export const IconChat = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z" />
    <path d="M8.5 11h7M8.5 14h4" />
  </svg>
);

export const IconQuote = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={0}>
    <path
      d="M10.2 5C6.6 6.6 4.5 9.5 4.5 13.4c0 3 1.8 5.1 4.2 5.1 2.1 0 3.7-1.6 3.7-3.7 0-2-1.4-3.4-3.3-3.4-.3 0-.8.1-.9.1.3-1.9 1.9-3.8 3.7-4.7L10.2 5zm9 0c-3.6 1.6-5.7 4.5-5.7 8.4 0 3 1.8 5.1 4.2 5.1 2.1 0 3.7-1.6 3.7-3.7 0-2-1.4-3.4-3.3-3.4-.3 0-.8.1-.9.1.3-1.9 1.9-3.8 3.7-4.7L19.2 5z"
      fill="currentColor"
    />
  </svg>
);

export const IconSparkle = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
  </svg>
);

export const IconLock = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="5" y="10.5" width="14" height="9.5" rx="2.5" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <path d="M12 14.5v2" />
  </svg>
);

export const IconCross = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={0}>
    <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" fill="currentColor" />
  </svg>
);

export const IconXSocial = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={0}>
    <path
      d="M17.7 3H21l-7.3 8.3L22.2 21h-6.8l-5.3-6.2L4 21H.8l7.8-8.9L1.5 3h7l4.8 5.7L17.7 3zm-1.2 16h1.9L6.9 4.9H4.9L16.5 19z"
      fill="currentColor"
    />
  </svg>
);

export const IconLinkedIn = (p: IconProps) => (
  <svg {...base(p)} strokeWidth={0}>
    <path
      d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9z"
      fill="currentColor"
    />
  </svg>
);

export const IconInstagram = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconYoutube = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M22 12s0-3.3-.4-4.9a2.6 2.6 0 0 0-1.8-1.8C18.2 4.8 12 4.8 12 4.8s-6.2 0-7.8.5A2.6 2.6 0 0 0 2.4 7.1C2 8.7 2 12 2 12s0 3.3.4 4.9a2.6 2.6 0 0 0 1.8 1.8c1.6.5 7.8.5 7.8.5s6.2 0 7.8-.5a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.9.4-4.9z" />
    <path d="M10 9.2v5.6l5-2.8-5-2.8z" fill="currentColor" stroke="none" />
  </svg>
);
