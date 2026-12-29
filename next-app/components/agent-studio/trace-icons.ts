/** 24×24 line icons drawn inside the circuit-trace labels (FirstAgent and the homepage Promise Theory stacks). */
export const ICONS = {
  person: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3.5-6 8-6s8 2 8 6',
  text: 'M5 7h14M5 12h14M5 17h9',
  cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
  plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  shield: 'M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6zM9 12l2 2 4-4',
  route: 'M6 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM18 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8.5 18.5H15a3.25 3.25 0 0 0 0-6.5H9a3.25 3.25 0 0 1 0-6.5h6.5',
  play: 'M8 5l11 7-11 7z',
  chart: 'M4 20h16M7 16v-5M12 16V6M17 16v-8',
  pulse: 'M3 12h4l3-7 4 14 3-7h4',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  plus: 'M12 5v14M5 12h14',
  nodes: 'M12 9.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM5 3.500a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.600zM19 3.500a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.600zM5 17a1.8 1.8 0 1 0 0 3.600A1.8 1.8 0 0 0 5 17zM19 17a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.600zM6.5 6.500l3.5 3.500M17.5 6.500L14 10M6.5 17.500L10 14M17.5 17.500L14 14',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.500a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 11.900v.2',
  sort: 'M4 6.500h16M4 12h11M4 17.500h6',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
};

export type TraceIcon = keyof typeof ICONS;
