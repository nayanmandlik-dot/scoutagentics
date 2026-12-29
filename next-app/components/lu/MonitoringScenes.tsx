import './monitoring-scenes.css';
import type { CSSProperties, ReactNode } from 'react';
import Icon, { type IconName } from '../ds/Icon';

/*
 * Product screens of the advert pages, drawn in code in the site's colours. They show the same data as the old
 * screenshots (hero-full.png and Ai-feature-ad.svg, ad1 to ad5.svg). They move only while in view: PlayInView sets data-play.
 */
export const v = (vars: Record<string, number | string>) => vars as CSSProperties;

export function Screen({ label, className = '', children }: { label: string; className?: string; children: ReactNode }) {
  return <div className="ms" role="img" aria-label={label}><div className={`ms-screen ${className}`}>{children}</div></div>;
}

type State = 'Active' | 'Inactive' | 'Critical' | 'Error';
export const Status = ({ is }: { is: State }) => <span className="ms-status" data-is={is}>{is}</span>;

const STATS: { icon: IconName; label: string; value: string }[] = [
  { icon: 'layers', label: 'Total Apps', value: '23' },
  { icon: 'target', label: 'Locations', value: '8' },
  { icon: 'alert', label: 'Current Alerts', value: '152' },
  { icon: 'user', label: 'Users', value: '4' },
];
export const Stats = () => <div className="ms-stats">{STATS.map((s) => <div key={s.label}><Icon name={s.icon} /><span>{s.label}</span><b>{s.value}</b></div>)}</div>;

const TIMES = ['14:59', '15:10', '15:30', '15:45', '16:00', '16:15', '16:45'];
const FLOWS = [
  { name: 'Microsoft Teams', colour: '#38d5f5', values: [58, 86, 88, 74, 104, 105, 101] },
  { name: 'AppNeta Delivery', colour: '#5f9bff', values: [46, 68, 70, 59, 83, 83, 100] },
  { name: 'SSL', colour: '#ff8c96', values: [29, 40, 35, 29, 44, 44, 66] },
  { name: 'Quic', colour: '#b9a2ff', values: [12, 23, 15, 12, 20, 18, 28] },
];
const X = (i: number) => 8 + i * 84;
const Y = (n: number) => 172 - n * 1.5;

export function FlowChart() {
  return (
    <div className="ms-flow">
      <div className="ms-title">Universal Locations Flow</div>
      <div className="ms-plot">
        <svg viewBox="0 0 520 176" preserveAspectRatio="none">
          {[0, 25, 50, 75, 100].map((n) => <path key={n} className="ms-rule" d={`M0 ${Y(n)}H520`} />)}
          {FLOWS.map(({ name, colour, values }) => {
            const line = values.map((n, x) => `${x ? 'L' : 'M'}${X(x)} ${Y(n)}`).join('');
            return (
              <g key={name} style={v({ '--c': colour })}>
                <path className="ms-fill" d={`${line}V172H${X(0)}Z`} />
                <path className="ms-line" d={line} />
              </g>
            );
          })}
        </svg>
        <i className="ms-now" />
      </div>
      <div className="ms-times">{TIMES.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="ms-legend">{FLOWS.map((f) => <span key={f.name} style={v({ '--c': f.colour })}>{f.name}</span>)}</div>
    </div>
  );
}

const APPS = ['Zendesk', 'DX NetOps', 'Dropbox', 'Service Now', 'MS Teams', 'Zoom', 'SAP'];
const AppList = ({ count }: { count: number }) => (
  <div className="ms-apps">
    <div className="ms-title">Applications <small>22 of 22 paths in use</small></div>
    {APPS.slice(0, count).map((app, i) => <div key={app} className="ms-row" style={v({ '--n': i })}><span>{app}</span><Status is="Active" /></div>)}
  </div>
);

/** The dashboard of the first section. */
export function OverviewScreen() {
  return (
    <Screen label="Scout dashboard: 23 apps, 8 locations, 152 current alerts, and network flow by location over time." className="ms-overview">
      <div className="ms-top">
        <img src="/Images/Scout-footer.webp" alt="" width={378} height={125} />
        <span className="is-on">Dashboard</span><span>MonitorIT</span><span>ManageIT</span><span>LearnIT</span>
      </div>
      <Stats />
      <div className="ms-two"><AppList count={5} /><FlowChart /></div>
    </Screen>
  );
}

/** Shares of each bar in percent: network wobble, application lag, browser inefficiency. */
const SCORES: { app: string; parts: [number, number, number]; score: string }[] = [
  { app: 'ServiceNow', parts: [2, 16, 7], score: '99.61%' },
  { app: 'DX NetOps', parts: [5, 6, 9], score: '99.61%' },
  { app: 'SAP', parts: [3, 0, 0], score: '99.61%' },
  { app: 'SharePoint', parts: [3, 0, 0], score: '99.61%' },
  { app: 'Dropbox', parts: [1, 8, 0], score: '99.61%' },
  { app: 'Zendesk', parts: [1, 5, 0], score: '99.61%' },
  { app: 'Hubspot', parts: [2, 5, 0], score: '99.61%' },
  { app: 'Zoom', parts: [12, 5, 16], score: '90.42%' },
];
const PARTS = [['Network Wobble', '#ff8c96'], ['Application Lag', '#2dd4bf'], ['Browser Inefficiency', '#fbbf24']];
const SCORE = '#38a9d8';

/** Automated Monitoring: the score of every application. `score` is the page's name for it. */
export function ScoreScreen({ score: name = 'RI² Score' }: { score?: string }) {
  return (
    <Screen label="Reliability score of eight applications. Seven are at 99.61 percent, Zoom is at 90.42 percent.">
      <div className="ms-head"><div className="ms-title">{name}</div><div className="ms-switch"><span className="is-on">Applications</span><span>Locations</span></div></div>
      <div className="ms-scores">
        {SCORES.map(({ app, parts, score }, n) => (
          <div key={app} style={v({ '--n': n })}>
            <span>{app}</span>
            <div className="ms-bar">{parts.map((p, i) => p > 0 && <i key={i} style={v({ width: `${p}%`, '--c': PARTS[i][1] })} />)}<i style={v({ flex: 1, '--c': SCORE })} /></div>
            <b data-low={score < '95' || undefined}>{score}</b>
          </div>
        ))}
      </div>
      <div className="ms-legend">{[...PARTS, [name, SCORE]].map(([part, colour]) => <span key={part} style={v({ '--c': colour })}>{part}</span>)}</div>
    </Screen>
  );
}

const CLOUD: [State, string, string, string][] = [
  ['Active', 'Latency', '9.85', '03 Oct'], ['Inactive', 'Latency', '30.10', '02 Oct'], ['Active', 'Data Loss', '2.01', '01 Oct'], ['Critical', 'Latency', '2.42', '01 Oct'],
  ['Error', 'Latency', '33.44', '30 Sep'], ['Inactive', 'Data Loss', '20.89', '29 Sep'], ['Active', 'Latency', '3.68', '29 Sep'],
];

/** Automated Solutions: every monitoring point is checked in turn. */
export function CloudScreen() {
  return (
    <Screen label="My Cloud: monitoring points listed with their status, latency and data loss." className="ms-cloud">
      <div className="ms-head"><div className="ms-title">My Cloud <small>Data loss % vs Latency</small></div><div className="ms-switch"><span className="is-on">All Monitoring Points</span></div></div>
      <div className="ms-row ms-names"><span>Status</span><span>MP</span><span>Metric</span><span>Value</span><span>Updated</span></div>
      {CLOUD.map(([status, metric, value, day], n) => (
        <div key={n} className="ms-row" style={v({ '--n': n })}><Status is={status} /><span>QNS-AppNeta-Mobile1</span><span>{metric}</span><b>{value}</b><span>{day}</span></div>
      ))}
    </Screen>
  );
}

const ALERTS: [State, string, string][] = [['Active', 'Zendesk', '03 Oct 2024'], ['Active', 'Dropbox', '02 Oct 2024'], ['Critical', 'DX NetOps', '01 Oct 2024'], ['Active', 'MS Teams', '30 Sep 2024'], ['Inactive', 'Zoom', '29 Sep 2024'], ['Active', 'SAP', '29 Sep 2024']];

/** Intelligent Alerts: one warning stands out from the list. */
export function AlertScreen() {
  return (
    <Screen label="A warning in front of the alert list: network latency on Node 5 exceeded 100 milliseconds, immediate action needed to avoid disruption." className="ms-alerts">
      <div className="ms-head"><div className="ms-title">Alerts</div></div>
      <div className="ms-quiet">
        {ALERTS.map(([status, app, day]) => <div key={app} className="ms-row"><Status is={status} /><span>{app}</span><span>{day}</span></div>)}
      </div>
      <div className="ms-warning">
        <div><Icon name="alert" />Warning!</div>
        <b>Network latency on Node 5 exceeded 100ms.</b>
        <span>Immediate action needed to avoid disruption</span>
        <small>Custom Alert ID: 5678</small>
      </div>
    </Screen>
  );
}

export const BARS = [38, 67, 56, 56, 42, 79, 72, 34, 81, 71, 94, 100];

/** AI-Driven Insights: a question to the assistant and its answer. */
export function AssistantScreen() {
  return (
    <Screen label="The AI assistant answers the question “Is ServiceNow doing better today?” with a short text and a bar chart." className="ms-chat">
      <div className="ms-ask"><i><Icon name="user" /></i>Is ServiceNow doing better today?</div>
      <div className="ms-answer">
        <div className="ms-title"><Icon name="bulb" />Response</div>
        <div className="ms-lines"><i /><i /><i /></div>
        <div className="ms-bars">{BARS.map((h, n) => <i key={n} style={v({ '--h': `${h}%`, '--n': n })} />)}</div>
      </div>
    </Screen>
  );
}

const PLACES = [['Benchmark East', 'Ashburn, VA, USA'], ['Benchmark West', 'Los Angeles, CA']];

/** Dashboards & Analytics: the parts of a dashboard, one panel each. */
export function DashboardScreen() {
  return (
    <Screen label="A dashboard put together from widgets: totals, network flow, applications and locations." className="ms-board">
      <Stats />
      <FlowChart />
      <div className="ms-two">
        <AppList count={3} />
        <div className="ms-apps">
          <div className="ms-title">Locations <small>2 of 8 in use</small></div>
          {PLACES.map(([point, place]) => <div key={point} className="ms-row"><span>{point}<small>{place}</small></span><Status is="Active" /></div>)}
        </div>
      </div>
    </Screen>
  );
}

/** A form of the product: its fields fill in one after the other. */
export function MiniForm({ title, fields, note, action }: { title: string; fields: { label: string; value: string; pick?: boolean }[]; note?: string; action: string }) {
  return (
    <div className="ms-form">
      <div className="ms-title">{title}</div>
      <div className="ms-fields">
        {fields.map(({ label, value, pick }, n) => <div key={label} style={v({ '--n': n })}><span>{label}</span><b>{value}{pick && <Icon name="chevron" />}</b></div>)}
      </div>
      <div className="ms-send">{note && <small>{note}</small>}<span>{action}</span></div>
    </div>
  );
}

/** Quick Onboarding: adding a monitoring point. */
export function OnboardScreen() {
  return (
    <Screen label="Create Monitoring Point: a short form with type, name, time zone and region, in front of the list of active monitoring points." className="ms-onboard">
      <div className="ms-head"><div className="ms-title">Monitoring Points <small>22 of 22 paths in use</small></div><span className="ms-add"><Icon name="plus" />Add Monitoring Point</span></div>
      <div className="ms-row"><span>BNG-AppNeta-MDF</span><span>Binghamton, NY</span><Status is="Active" /></div>
      <MiniForm
        title="Create Monitoring Point"
        fields={[{ label: 'Type', value: 'm70 microAppliance', pick: true }, { label: 'Name', value: 'BNG-AppNeta-MDF' }, { label: 'Time Zone', value: 'Eastern Time', pick: true }, { label: 'Region', value: 'Binghamton, NY', pick: true }]}
        note="Utilization: 11 of 30 in use"
        action="Submit"
      />
    </Screen>
  );
}
