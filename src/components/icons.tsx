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
