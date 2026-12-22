import EventIcons from './EventIcons';

const EVENTS = [
  { icon: 'metrics', label: 'Metrics', y: 92, colour: '#9cdca8' }, { icon: 'logs', label: 'Logs', y: 196, colour: '#6cc3d6' },
  { icon: 'traces', label: 'Traces', y: 300, colour: '#38d5f5' }, { icon: 'telemetry', label: 'Telemetry', y: 404, colour: '#fcc96e' },
];
/** x and y are the middle of the top of each step; `at` is when the signal reaches it, in seconds of the 7s cycle. */
const STEPS = [
  { icon: 'correlation', label: ['Correlation', 'Engine'], x: 214, y: 388, at: 1.5 },
  { icon: 'intelligence', label: ['Intelligence', 'Layer'], x: 378, y: 290, at: 3.1 },
  { icon: 'action', label: ['Automated', 'Action'], x: 542, y: 192, at: 4.7 },
];
const CLIMBS = ['M256 336C286 336 290 246 336 246', 'M420 238C450 238 454 148 500 148'];
const GROUND = 466;

const after = (seconds: number) => ({ animationDelay: `${seconds}s` });
const Icon = ({ name, x, y, size, at }: { name: string; x: number; y: number; size: number; at: number }) => (
  <g className="ei-pop" style={after(at)}><use href={`#ei-i-${name}`} x={x - size / 2} y={y - size / 2} width={size} height={size} /></g>
);

/** Events on the left climb three 3D steps to Automated Action. Icons and signals move (what-is.css); labels stay still. */
export default function RisingSteps() {
  return (
    <div className="ei-visual">
      <EventIcons />
      <svg className="ei-diagram" viewBox="0 0 660 580" role="img" aria-label="Metrics, logs, traces and telemetry events flow through the Correlation Engine and the Intelligence Layer to Automated Action">
        <defs>
          <linearGradient id="ei-left" x2="0" y2="1"><stop stopColor="#0f5d74" /><stop offset="1" stopColor="#0f5d74" stopOpacity="0" /></linearGradient>
          <linearGradient id="ei-right" x2="0" y2="1"><stop stopColor="#0a4053" /><stop offset="1" stopColor="#0a4053" stopOpacity="0" /></linearGradient>
        </defs>
        {STEPS.map(({ icon, x, y, at }) => {
          const top = `M${x} ${y - 40}L${x + 80} ${y}L${x} ${y + 40}L${x - 80} ${y}Z`;
          return (
            <g key={icon}>
              <path d={`M${x - 80} ${y}L${x} ${y + 40}V${GROUND + 40}L${x - 80} ${GROUND}Z`} fill="url(#ei-left)" />
              <path d={`M${x + 80} ${y}L${x} ${y + 40}V${GROUND + 40}L${x + 80} ${GROUND}Z`} fill="url(#ei-right)" />
              <path className="ei-top" d={top} /><path className="ei-lit" d={top} style={after(at)} />
            </g>
          );
        })}
        {EVENTS.map(({ icon, y, colour }, i) => {
          const d = `M78 ${y}C140 ${y} 120 344 172 344`;
          return <g key={icon}><path className="ei-line" d={d} /><path className="ei-run" pathLength="100" d={d} stroke={colour} style={after(i * 0.12)} /></g>;
        })}
        {CLIMBS.map((d, i) => <g key={d}><path className="ei-line" d={d} /><path className="ei-run" pathLength="100" d={d} stroke="#38d5f5" style={after(2 + 1.6 * i)} /></g>)}
        <text className="ei-group" x="46" y="40">Events</text>
        {EVENTS.map(({ icon, label, y }, i) => <g key={icon}><Icon name={icon} x={46} y={y} size={56} at={i * 0.12} /><text className="ei-small" x="46" y={y + 50}>{label}</text></g>)}
        {STEPS.map(({ icon, label, x, y, at }) => (
          <g key={icon}><Icon name={icon} x={x} y={y - 46} size={88} at={at} /><text className="ei-label"><tspan x={x} y="542">{label[0]}</tspan>{' '}<tspan x={x} y="566">{label[1]}</tspan></text></g>
        ))}
      </svg>
    </div>
  );
}
