// KING777 SVG icon set — no emoji anywhere, all icons are inline SVG.
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

const base = (cls) => ({
  viewBox: '0 0 24 24',
  className: cls || 'h-5 w-5',
  'aria-hidden': true,
});

export const IconCrown = ({ className }) => (
  <svg {...base(className)} fill="currentColor" stroke="none">
    <path d="M3 8.5l4.2 3.2L12 5l4.8 6.7L21 8.5l-1.7 10.5H4.7L3 8.5zm1.9 12.3h14.2v1.7H4.9v-1.7z" />
  </svg>
);

export const IconDeposit = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M12 3v11m0 0l-4-4m4 4l4-4" />
    <path d="M4 16v3a2 2 0 002 2h12a2 2 0 002-2v-3" />
  </svg>
);

export const IconWithdraw = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M12 20V9m0 0l-4 4m4-4l4 4" />
    <path d="M4 8V5a2 2 0 012-2h12a2 2 0 012 2v3" />
  </svg>
);

export const IconGift = ({ className }) => (
  <svg {...base(className)} {...S}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M5 12v8a1 1 0 001 1h12a1 1 0 001-1v-8M12 8v13" />
    <path d="M12 8c-1.5-3.5-6-4-6-1.5S9.5 8 12 8zm0 0c1.5-3.5 6-4 6-1.5S14.5 8 12 8z" />
  </svg>
);

export const IconTrophy = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M7 4h10v5a5 5 0 01-10 0V4z" />
    <path d="M7 6H4.5a0 0 0 000 0c0 2.5 1.2 4 3 4.5M17 6h2.5c0 2.5-1.2 4-3 4.5" />
    <path d="M12 14v3m-4 3h8m-6.5-3h5l.5 3h-6l.5-3z" />
  </svg>
);

export const IconPercent = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M19 5L5 19" />
    <circle cx="7.5" cy="7.5" r="2.5" />
    <circle cx="16.5" cy="16.5" r="2.5" />
  </svg>
);

export const IconHeadset = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M4 13v-1a8 8 0 0116 0v1" />
    <rect x="3" y="13" width="4" height="6" rx="1.5" />
    <rect x="17" y="13" width="4" height="6" rx="1.5" />
    <path d="M20 19v.5a2.5 2.5 0 01-2.5 2.5H13" />
  </svg>
);

export const IconHome = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M3 10.5L12 3l9 7.5" />
    <path d="M5.5 9.5V20h13V9.5" />
    <path d="M9.5 20v-6h5v6" />
  </svg>
);

export const IconSlot = ({ className }) => (
  <svg {...base(className)} {...S}>
    <rect x="4" y="3" width="14" height="18" rx="2" />
    <rect x="7" y="6" width="8" height="6" rx="1" />
    <path d="M9.5 15.5h3M18 8h2.5a1.5 1.5 0 011.5 1.5V13" />
    <circle cx="21.5" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const IconLive = ({ className }) => (
  <svg {...base(className)} {...S}>
    <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
    <path d="M8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7M5.8 5.8a9 9 0 000 12.4M18.2 5.8a9 9 0 010 12.4" />
  </svg>
);

export const IconCards = ({ className }) => (
  <svg {...base(className)} {...S}>
    <rect x="3" y="6" width="10" height="14" rx="1.5" transform="rotate(-8 8 13)" />
    <rect x="11" y="4" width="10" height="14" rx="1.5" transform="rotate(8 16 11)" />
  </svg>
);

export const IconBall = ({ className }) => (
  <svg {...base(className)} {...S}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4L12 7.5zM12 3v4.5M5.5 9.5L9 12M18.5 9.5L15 12M7 20l2.3-4M17 20l-2.3-4" />
  </svg>
);

export const IconCrash = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M3 20l5.5-7 3.5 3 5-8.5" />
    <path d="M14 7.5h4v4" />
    <path d="M3 4v16h18" opacity=".5" />
  </svg>
);

export const IconFire = ({ className }) => (
  <svg {...base(className)} fill="currentColor" stroke="none">
    <path d="M12 2s1 3-1.5 5.5S7 11 7 14a5 5 0 0010 0c0-2-1-3.5-2-4.5 0 1.5-1 2.5-2 2.5.5-2-.5-5-1-6.5-2 1-3 3.5-3 5.5a3 3 0 006 0c0-2.5-2-4.5-3-6.5-.8 1.3-2.5 2.5-2.5 4.5" />
  </svg>
);

export const IconStar = ({ className, filled }) => (
  <svg {...base(className)} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.8}>
    <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8L12 3.5z" />
  </svg>
);

export const IconHeart = ({ className, filled }) => (
  <svg {...base(className)} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.8}>
    <path d="M12 20s-7.5-4.6-7.5-9.7A4.3 4.3 0 0112 7.6a4.3 4.3 0 017.5 2.7C19.5 15.4 12 20 12 20z" />
  </svg>
);

export const IconUser = ({ className }) => (
  <svg {...base(className)} {...S}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20.5c1.2-3.5 4-5.5 7.5-5.5s6.3 2 7.5 5.5" />
  </svg>
);

export const IconWallet = ({ className }) => (
  <svg {...base(className)} {...S}>
    <rect x="3" y="6" width="18" height="13" rx="2" />
    <path d="M3 10h18" />
    <circle cx="16.5" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const IconTag = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M3 12.5V4.5A1.5 1.5 0 014.5 3h8l8.5 8.5a1.5 1.5 0 010 2.1l-6.4 6.4a1.5 1.5 0 01-2.1 0L3 12.5z" />
    <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

export const IconCoin = ({ className }) => (
  <svg {...base(className)} {...S}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5v9M9.5 9.5h4a1.8 1.8 0 010 3.6h-3a1.8 1.8 0 000 3.6h4" />
  </svg>
);

export const IconBank = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M3 9.5L12 4l9 5.5M5 10v8m4.5-8v8m5-8v8m4.5-8v8M3 21h18" />
  </svg>
);

export const IconCheck = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M4.5 12.5l5 5 10-11" />
  </svg>
);

export const IconClose = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const IconClock = ({ className }) => (
  <svg {...base(className)} {...S}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5.5l3.5 2" />
  </svg>
);

export const IconBell = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M6 9a6 6 0 0112 0c0 5 2 6 2 6H4s2-1 2-6z" />
    <path d="M10 19a2 2 0 004 0" />
  </svg>
);

export const IconLock = ({ className }) => (
  <svg {...base(className)} {...S}>
    <rect x="5" y="10.5" width="14" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 018 0v2.5" />
  </svg>
);

export const IconPhone = ({ className }) => (
  <svg {...base(className)} {...S}>
    <rect x="7" y="2.5" width="10" height="19" rx="2" />
    <path d="M11 18.5h2" />
  </svg>
);

export const IconFlagBD = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className || 'h-5 w-5'} aria-hidden>
    <circle cx="12" cy="12" r="10" fill="#006a4e" />
    <circle cx="10.8" cy="12" r="4.6" fill="#f42a41" />
  </svg>
);

export const IconChevron = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);

export const IconShield = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M12 3l7 2.5v5.5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V5.5L12 3z" />
    <path d="M9 12l2 2 4-4.5" />
  </svg>
);

export const IconLogout = ({ className }) => (
  <svg {...base(className)} {...S}>
    <path d="M14 4H6a2 2 0 00-2 2v12a2 2 0 002 2h8" />
    <path d="M17 8l4 4-4 4M21 12H9" />
  </svg>
);
