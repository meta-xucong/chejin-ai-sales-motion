const paths = {
  table: "M3 4h18v16H3zM3 9h18M3 14h18M9 9v11m6-11v11",
  compact: "M4 6h16M4 12h16M4 18h16",
  leads: "M20 12a8 8 0 1 1-8-8m4 8a4 4 0 1 1-4-4m0 4 8-8m-4 4V4l3-3v4h4l-3 3z",
  vehicles: "M3 11l2.3-5.5A2.3 2.3 0 0 1 7.4 4h9.2a2.3 2.3 0 0 1 2.1 1.5L21 11M3 11h18l1 2v5H2v-5zM4 18v2m16-2v2M5 14.5h2m10 0h2M2 9h2m16 0h2",
  sales: "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7a4 4 0 1 0-8 0 4 4 0 1 0 8 0ZM16 3.5a4 4 0 0 1 0 7.2m1.5 3.6A5 5 0 0 1 22 19v2",
  workers: "M4 4h16a2 2 0 0 1 2 2v10H2V6a2 2 0 0 1 2-2Zm4 16h8m-4-4v4M7 8l2 2-2 2m5 0h4",
  tasks: "M15 4h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3m0-2h6v4H9zM8.5 13l2.5 2.5 5-5",
  logs: "M3 11a9 9 0 1 1 2.7 7.6M3 5v6h6m3-4v5l3.5 2",
  plus: "M5 12h14m-7-7v14",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  close: "M6 6l12 12M18 6 6 18",
  panel: "M5 3.5h14A2 2 0 0 1 21 5.5v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Zm4 0v17",
  menu: "M3 5h18M3 12h18M3 19h18",
  pulse: "M2 12h5l3-9 4 18 3-9h5",
  bolt: "M14.5 2 4 14h7l-1 8 10-12h-7z",
  sent: "M21 3 3 10l8 3 3 8 7-18Zm0 0L11 13",
  done: "M21 11.5a9 9 0 1 1-5.5-7.8M8 11.8l3.5 3.5L21 5",
  user: "M20 21v-1a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v1M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",
  lock: "M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM7.5 10V7a4.5 4.5 0 0 1 9 0v3m-4.5 4v3",
  speed: "M4 17a9 9 0 1 1 16 0M12 14l5-6M12 14a1 1 0 1 0 .01 0",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2",
  chevron: "M9 6l6 6-6 6",
};

export type SymbolName = keyof typeof paths;

export function Icon({ name, size = 20 }: { name: SymbolName; size?: number }) {
  return (
    <svg className="glyph" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export function Brand() {
  return <div className="identity"><img src="/mark.svg" width="41" height="32" alt="" /><strong>车金 <i>AI</i></strong></div>;
}
