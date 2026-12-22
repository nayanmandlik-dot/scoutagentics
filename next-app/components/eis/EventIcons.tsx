import { dollar } from './dollar';

/** Correlation Engine: x, y, radius, colour of each node, then the colour of its line to the centre. */
const NODES: [number, number, number, string, string][] = [
  [245.8, 91.5, 3.6, '#00b1d9', '#19b9de'], [267, 92, 3.2, '#f2fbff', '#14a9cf'], [279, 99.5, 3.8, '#00b9dc', '#0c6f85'], [279, 119.7, 4.7, '#0093cf', '#0aa6dc'],
  [267.9, 134.2, 4, '#8fbcfb', '#8ebcf8'], [247.2, 135.5, 4.5, '#0091c7', '#0a8fc0'], [233, 122.5, 4.3, '#00a1cd', '#14b7de'], [233, 102.8, 3.4, '#2f90b6', '#a9ecfb'],
];
const RING: [string, string][] = [
  ['M235.5 100.300L243 93.7', '#2fd3f5'], ['M251.3 91.300H261', '#0a7f96'], ['M270 93.300L276 97', '#6fe0f5'], ['M280.4 105V115', '#0a9ccc'],
  ['M232.5 106.500V118', '#0a7089'], ['M236.8 127L243 132.5', '#0093c4'], ['M254 136.300L263.3 136', '#0070b0'], ['M271.3 131L276.3 124.3', '#00aee5'],
];
const Gradient = ({ id, stops, tall }: { id: string; stops: string[]; tall?: boolean }) => (
  <linearGradient id={`ei-${id}`} x1="0.15" y1="0" x2={tall ? 0.55 : 0.85} y2="1">{stops.map((c, i) => <stop key={c} offset={i / (stops.length - 1)} stopColor={c} />)}</linearGradient>
);

/** The seven icons of the original Event Intelligence picture, drawn in code. Use them with href="#ei-i-metrics" and so on. */
export default function EventIcons() {
  return (
    <svg width="0" height="0" className="ei-icons" aria-hidden="true">
      <defs>
        <Gradient id="metrics" stops={['#9cdca8', '#72bdac']} />
        <Gradient id="logs" stops={['#58b1c2', '#4a98b8']} tall />
        <Gradient id="traces" stops={['#188a9f', '#147593']} tall />
        <Gradient id="telemetry" stops={['#fcc96e', '#f0a077']} />
        <Gradient id="stage" stops={['#0f6675', '#04405a', '#001a3c']} tall />
      
      </defs>
      <symbol id="ei-i-metrics" viewBox="34.5 35 41.6 43.6">
        <rect x="34.5" y="35" width="41.6" height="43.6" rx="9.5" fill="url(#ei-metrics)" stroke="none" />
        <g fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M42.8 61.500h3.700q2.5 0 2.5-2.800V47.500M51.3 57l2.7-3.4 4.5 8.7 6-9M62.5 61.500h5" />
          <path d="M62.8 51.500l4.4-1.3.2 4.600z" fill="#fff" strokeWidth=".6" /><circle cx="58.5" cy="62.8" r="2.2" fill="#fff" stroke="none" />
        </g>
      </symbol>
      <symbol id="ei-i-logs" viewBox="83.8 34.8 42 43.2">
        <rect x="83.8" y="34.8" width="42" height="43.2" rx="9.5" fill="url(#ei-logs)" stroke="none" />
        <g fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M96.5 46.700h12l5.2 4.900v14.800H96.500zM109 47.200v4.400h4.4" strokeWidth="1.5" /><path d="M99.5 51.400h5.500M99.5 55.200h11M99.5 58.900h11M99.5 62.500h11" strokeWidth="1.3" />
        </g>
      </symbol>
      <symbol id="ei-i-traces" viewBox="132.8 35.2 42.2 43.4">
        <rect x="132.8" y="35.2" width="42.2" height="43.4" rx="9.5" fill="url(#ei-traces)" stroke="none" />
        <g fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M147 57.900h3M151.7 56.700l1.1-4.600M152.8 57.700l6.8-1.900M152.5 59l5.6 4.4" />
          <circle cx="145" cy="57.8" r="3.2" fill="#fff" stroke="none" /><circle cx="152.7" cy="49.1" r="2.4" /><circle cx="162.5" cy="54.9" r="2.4" /><circle cx="160.5" cy="65.5" r="2.4" /><circle cx="151.4" cy="57.9" r="1.3" strokeWidth="1.2" />
        </g>
      </symbol>
      <symbol id="ei-i-telemetry" viewBox="84.8 132.9 39.8 42.6">
        <rect x="84.8" y="132.9" width="39.8" height="42.6" rx="9.5" fill="url(#ei-telemetry)" stroke="none" />
        <g fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M95.5 147.400H115M95 154.400h20M98.5 161.500H112" strokeWidth="1.1" /><path d="M92.3 147.400h1M96.5 149.500v3M99.5 156.500v3" strokeWidth="1" opacity=".55" />
          <g fill="#fff" stroke="none"><circle cx="115" cy="147.4" r="1.6" /><circle cx="95" cy="154.4" r="1.6" /><circle cx="115" cy="154.4" r="1.6" /><circle cx="98.5" cy="161.5" r="1.6" /><circle cx="112" cy="161.5" r="1.6" /></g>
        </g>
      </symbol>
      <symbol id="ei-i-correlation" viewBox="217 75.3 77.3 77.3">
        <rect x="217" y="75.3" width="77.3" height="77.3" rx="15" fill="url(#ei-stage)" stroke="none" />
        <g strokeWidth="1.1" fill="none">{NODES.map(([x, y, , , line]) => <path key={x + y} d={`M256.1 111.500L${x} ${y}`} stroke={line} />)}{RING.map(([d, c]) => <path key={d} d={d} stroke={c} />)}</g>
        {NODES.map(([x, y, r, c]) => <circle key={x + y} cx={x} cy={y} r={r} fill={c} />)}
        <circle cx="256.1" cy="111.5" r="5.3" fill="#5dbbe6" />
      </symbol>
      <symbol id="ei-i-intelligence" viewBox="355.8 75.3 77.3 77.3">
        <rect x="355.8" y="75.3" width="77.3" height="77.3" rx="15" fill="url(#ei-stage)" stroke="none" />
        <g fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M383 95Q388.5 89.3 394 94Q398.5 87.8 403.7 94.800Q411.5 91 411.8 98.500Q420.5 101.5 419.8 111Q425.8 117.5 416.8 122.300Q416.3 131 408 128.500Q405 131 401.8 130.800L400.7 137M398.2 131.500L399.8 137M398.8 131.800Q392 135 391.2 126.800Q384.5 127 382 119.800Q373.5 123.5 373.5 113.800Q366 107.5 373.5 102.300Q372.8 97 376.5 94.8" />
          <path d="M376.5 94.800Q380 93 383 95" stroke="#12cbf5" />
          <path d="M390 99.300L386.3 104M392.3 99.500L397.5 103.300M388.3 107.700L395.8 107.200M387.3 111.300L390.5 114.500M398.3 111L393.8 114.800M403 112L404.8 118.500M396 117.600L403 120.300M393 119L395 124.500M407.5 106.500L412 106" strokeWidth="1" />
          <path d="M407.5 110.500L410 113M401.5 98V100.5" stroke="#5fc3da" strokeWidth=".9" /><circle cx="383.5" cy="107.8" r="4.7" strokeWidth=".9" /><circle cx="401.7" cy="106.5" r="5.7" strokeWidth=".9" />
          <path d="M412 115.300H418.5" strokeWidth="3.3" />
        </g>
        <g fill="#fff"><ellipse cx="378" cy="99" rx="1.9" ry="3.1" transform="rotate(-28 378 99)" /><ellipse cx="378.3" cy="116" rx="2" ry="3.2" transform="rotate(35 378.3 116)" /><ellipse cx="396" cy="127.3" rx="2" ry="3.2" transform="rotate(-25 396 127.3)" /><circle cx="400.3" cy="138.3" r="2.2" /><circle cx="411.3" cy="115.3" r="2.3" /></g>
        {([[391, 97, 2.6, '#fff'], [383.5, 107.8, 2.9, '#fff'], [401.7, 106.5, 3.9, '#fff'], [414.6, 105.3, 2.1, '#2fe6fb'], [392, 116.3, 2.2, '#b5f8fb'], [387.8, 120, 2, '#fff'], [405.5, 121.3, 2.5, '#fff']] as const).map(([x, y, r, c]) => <circle key={x} cx={x} cy={y} r={r} fill={c} />)}
      </symbol>
      <symbol id="ei-i-action" viewBox="494 75.3 77.3 77.3">
        <rect x="494" y="75.3" width="77.3" height="77.3" rx="15" fill="url(#ei-stage)" stroke="none" />
        <path d="M511 120L527.5 108.600L536 114.200L554.6 95.8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M544.5 95H555.400V105.3" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="513" y="129" width="6.4" height="7.6" fill="#0a80ac" /><rect x="522" y="125" width="6.4" height="11.6" fill="#80d1c0" /><rect x="531" y="120" width="6.4" height="16.6" fill="#80d1c0" />
        <circle cx="552.7" cy="130" r="13.4" fill="#fff" /><path d={dollar} fill="#0b4f3e" />
      </symbol>
    </svg>
  );
}
