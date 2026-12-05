import type {SpotIconName} from '../domain/sections';

export const ArrowIcon = () => (
  <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M3 11 11 3M5 3h6v6" />
  </svg>
);

export const CloseIcon = () => (
  <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.8" fill="none">
    <path d="m4 4 10 10M14 4 4 14" />
  </svg>
);

export const BackIcon = () => (
  <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
    <path d="M10 3 5 8l5 5" />
  </svg>
);

const spotIcon = (children: React.ReactNode) => (
  <svg aria-hidden width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/** Marker glyphs for the room's controls, keyed by `Spot.icon`. */
export const SPOT_ICONS: Record<SpotIconName, () => React.ReactElement> = {
  bulb: () => spotIcon(<path d="M8 1.5a4.5 4.5 0 0 0-2.6 8.2c.4.3.6.7.6 1.2v.6h4v-.6c0-.5.2-.9.6-1.2A4.5 4.5 0 0 0 8 1.5ZM6.2 13.5h3.6M7 15h2" />),
  lamp: () => spotIcon(<path d="M9.2 2.8 13 5.3l-1.8 2.9-3.8-2.4ZM6.2 14V9.6l2.2-3M4 14h5" />),
  palette: () =>
    spotIcon(
      <>
        <path d="M8 1.8a6.2 6.2 0 1 0 0 12.4c.9 0 1.3-.6 1.1-1.3-.3-.8.2-1.5 1-1.5h1.3a2.8 2.8 0 0 0 2.8-2.8A6.2 6.2 0 0 0 8 1.8Z" />
        <circle cx="5" cy="7.5" r=".6" />
        <circle cx="8" cy="5" r=".6" />
        <circle cx="11" cy="7" r=".6" />
      </>,
    ),
  window: () => spotIcon(<path d="M2.5 2.5h11v11h-11ZM8 2.5v11M2.5 8h11" />),
  sound: () => spotIcon(<path d="M2.5 6v4h2.5L8.5 13V3L5 6ZM11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.6a6 6 0 0 1 0 8.8" />),
};

export type ContactIconName = 'mail' | 'linkedin' | 'github' | 'site' | 'pin';

const contactIcon = (children: React.ReactNode) => (
  <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

/** Glyphs on the back of the contact card. */
export const CONTACT_ICONS: Record<ContactIconName, () => React.ReactElement> = {
  mail: () => contactIcon(<path d="M2 4h12v8H2ZM2.5 4.5 8 9l5.5-4.5" />),
  linkedin: () => contactIcon(<path d="M3.5 6.5v6M3.5 3.6v.1M6.5 12.5v-6M6.5 9a2.5 2.5 0 0 1 5 0v3.5" />),
  github: () => contactIcon(<path d="m5.5 4.5-3.5 3.5 3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />),
  site: () => contactIcon(<path d="M8 1.8a6.2 6.2 0 1 0 0 12.4A6.2 6.2 0 0 0 8 1.8ZM1.8 8h12.4M8 1.8c2 1.8 2 10.6 0 12.4M8 1.8c-2 1.8-2 10.6 0 12.4" />),
  pin: () => contactIcon(<path d="M8 14.5s4.5-4 4.5-7.5a4.5 4.5 0 0 0-9 0c0 3.5 4.5 7.5 4.5 7.5ZM8 8.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z" />),
};
