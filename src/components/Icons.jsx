const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const ArrowUpRight = (p) => (
  <svg className="arrow" viewBox="0 0 24 24" {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowDown = (p) => (
  <svg className="arrow" viewBox="0 0 24 24" {...base} {...p}><path d="M12 5v14M6 13l6 6 6-6" /></svg>
);
export const CopyIcon = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h8" /></svg>
);
export const Tick = (p) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...base} strokeWidth={2.6} {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const Play = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" {...p}><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>
);
export const Close = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} strokeWidth={2.4} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Burst = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M12 0l2.2 7.1L20.5 3.5l-3.6 6.3L24 12l-7.1 2.2 3.6 6.3-6.3-3.6L12 24l-2.2-7.1-6.3 3.6 3.6-6.3L0 12l7.1-2.2L3.5 3.5l6.3 3.6z" />
  </svg>
);
export const Bug = (p) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" {...base} {...p}>
    <path d="M9 7.5a3 3 0 0 1 6 0M8 9h8v6a4 4 0 0 1-8 0zM12 9v10M4 13h4M16 13h4M5 7l3 2M19 7l-3 2M5 20l3-2.5M19 20l-3-2.5" />
  </svg>
);
