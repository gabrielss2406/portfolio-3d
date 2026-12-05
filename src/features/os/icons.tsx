type IconProps = {size?: number};

const svg = (size: number) => ({
  'aria-hidden': true,
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export const FolderIcon = ({size = 24}: IconProps) => (
  <svg {...svg(size)}>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);

export const TerminalIcon = ({size = 24}: IconProps) => (
  <svg {...svg(size)}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="m7 9 3 3-3 3M13 15h4" />
  </svg>
);

const CHEVRON = {left: 'm14 6-6 6 6 6', right: 'm10 6 6 6-6 6', up: 'm6 14 6-6 6 6', down: 'm6 10 6 6 6-6'};

export const ChevronIcon = ({size = 18, dir = 'left'}: IconProps & {dir?: keyof typeof CHEVRON}) => (
  <svg {...svg(size)}>
    <path d={CHEVRON[dir]} />
  </svg>
);

export const UserIcon = ({size = 24}: IconProps) => (
  <svg {...svg(size)}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
  </svg>
);

export const MailIcon = ({size = 24}: IconProps) => (
  <svg {...svg(size)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const WifiIcon = ({size = 16}: IconProps) => (
  <svg {...svg(size)}>
    <path d="M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4.5 4.5 0 0 1 6 0" />
    <circle cx="12" cy="19" r="0.8" />
  </svg>
);

export const BatteryIcon = ({size = 16}: IconProps) => (
  <svg {...svg(size)}>
    <rect x="3" y="8" width="16" height="9" rx="2" />
    <path d="M21 11v3M6 11v3M9 11v3M12 11v3" />
  </svg>
);

export const SignalIcon = ({size = 16}: IconProps) => (
  <svg {...svg(size)}>
    <path d="M5 19v-3M10 19v-6M15 19V9M20 19V5" />
  </svg>
);
