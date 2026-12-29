import type { ReactNode } from 'react';
import Icon, { type IconName } from '../ds/Icon';
import { BARS, FlowChart, MiniForm, Screen, Stats, Status, v } from './MonitoringScenes';

/*
 * Product screens of the network observability platform page, one per point of its four features. They show the same
 * data as the old screenshots in /Images/Ad-marketing (RPI-ad_db*, dashboard*, alerts*, appmanage*), without the
 * e-mail addresses. Styles: monitoring-scenes.css.
 */

/** A smooth line through evenly spaced values; `limit` draws the threshold. Values are 0 to 100. */
function Trend({ values, limit, times }: { values: number[]; limit?: number; times: string[] }) {
  const x = (i: number) => (i / (values.length - 1)) * 520;
  const y = (n: number) => 172 - n * 1.6;
  const line = values.map((n, i) => (i ? `C${(x(i - 1) + x(i)) / 2} ${y(values[i - 1])} ${(x(i - 1) + x(i)) / 2} ${y(n)} ${x(i)} ${y(n)}` : `M0 ${y(n)}`)).join('');
  return (
    <div className="ms-flow ms-trend">
      <div className="ms-plot">
        <svg viewBox="0 0 520 176" preserveAspectRatio="none">
          {[0, 25, 50, 75, 100].map((n) => <path key={n} className="ms-rule" d={`M0 ${y(n)}H520`} />)}
          <g style={v({ '--c': '#38d5f5' })}><path className="ms-fill" d={`${line}V172H0Z`} /><path className="ms-line" d={line} /></g>
          {limit && <path className="ms-limit" d={`M0 ${y(limit)}H520`} />}
        </svg>
      </div>
      <div className="ms-times">{times.map((t) => <span key={t}>{t}</span>)}</div>
    </div>
  );
}

const DAYS = ['08/06', '08/08', '08/10', '08/12', '08/14', '08/16', '08/18'];

type Tile = { name: string; value: string; note?: string; warn?: boolean };
const Tiles = ({ title, tiles }: { title?: string; tiles: Tile[] }) => (
  <div className="ms-group">
    {title && <span>{title}</span>}
    <div className="ms-tiles">
      {tiles.map(({ name, value, note, warn }, n) => <div key={name + n} data-warn={warn || undefined} style={v({ '--n': n })}><span>{name}</span><b>{value}</b>{note && <small>{note}</small>}</div>)}
    </div>
  </div>
);

/** A list with column names; `cols` are the widths. */
const Table = ({ cols, head, rows }: { cols: string; head: string[]; rows: ReactNode[][] }) => (
  <div className="ms-table" style={v({ '--cols': cols })}>
    <div className="ms-row ms-names">{head.map((h) => <span key={h}>{h}</span>)}</div>
    {rows.map((row, n) => <div key={n} className="ms-row">{row.map((cell, i) => <span key={i}>{cell}</span>)}</div>)}
  </div>
);

/** One thing in the middle left, connected to several on the right. */
function Spread({ icon, name, to }: { icon: IconName; name: string; to: { icon: IconName; name: string }[] }) {
  return (
    <div className="ms-spread">
      <div className="ms-hub"><i><Icon name={icon} /></i><b>{name}</b></div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {to.map((t, i) => {
          const y = ((i + 0.5) / to.length) * 100;
          const d = `M0 50C50 50 45 ${y} 100 ${y}`;
          return <g key={t.name}><path d={d} /><path className="ms-send-dot" pathLength={1} d={d} style={v({ '--n': i })} /></g>;
        })}
      </svg>
      <ul>{to.map((t) => <li key={t.name}><Icon name={t.icon} />{t.name}</li>)}</ul>
    </div>
  );
}

const APP_SCORES: Tile[] = [{ name: 'MS Teams', value: '96.43%' }, { name: 'Zendesk', value: '96.43%', warn: true }, { name: 'Salesforce', value: '96.43%' }, { name: 'Service Now', value: '96.43%' }, { name: 'HubSpot', value: '96.43%' }, { name: 'Zoom', value: '96.43%', warn: true }];

/* Reliability Path Index */
export const IndexScreen = () => (
  <Screen label="Universal Observability: the reliability score of two locations and six applications, each 96.43 percent.">
    <div className="ms-title">Universal Observability</div>
    <Tiles title="Locations" tiles={[{ name: 'East Coast', value: '96.43%', warn: true }, { name: 'West Coast', value: '96.43%', warn: true }]} />
    <Tiles title="Applications" tiles={APP_SCORES} />
  </Screen>
);
export const TrendScreen = () => (
  <Screen label="Detail metrics of a website over time against its 97 percent line. The site's path reliability index is 89.06 percent.">
    <div className="ms-title">Detail Metrics: ANI Solution Website</div>
    <Trend values={[42, 18, 12, 40, 30, 68, 66, 74, 62, 50, 34, 38]} limit={76} times={DAYS} />
    <div className="ms-result"><span>ANI Solutions Website Path Reliability Index</span><b>89.06%</b></div>
  </Screen>
);
const METRICS = [['Browser Efficiency', 0.23], ['Data Loss on Path', 0], ['Cloud Latency', 0.01], ['Network Wobble', 0.46], ['Application Resilience', 0.44]] as const;
export const CompareScreen = () => (
  <Screen label="Dropbox path reliability index 98.92 percent, compared with 98.86 percent on the West Coast, with the five metrics behind it.">
    <div className="ms-versus"><div><span>Dropbox Path Reliability Index</span><b>98.92%</b></div><div><span>West Coast</span><b>98.86%</b></div></div>
    <div className="ms-scores ms-metrics">
      {METRICS.map(([name, value], n) => <div key={name} style={v({ '--n': n })}><span>{name}</span><div className="ms-bar"><i style={v({ width: `${Math.max(value * 200, 1)}%`, '--c': '#38a9d8' })} /></div><b>{value.toFixed(2)}</b></div>)}
    </div>
  </Screen>
);
export const HistoryScreen = () => (
  <Screen label="Detail metrics over two weeks: the score dips once and then stays steady.">
    <div className="ms-title">Detail Metrics</div>
    <Trend values={[50, 54, 52, 58, 20, 60, 66, 65, 68, 67, 70, 69, 70, 69]} limit={64} times={DAYS} />
    <div className="ms-legend"><span style={v({ '--c': '#38d5f5' })}>RPI</span><span style={v({ '--c': '#fbbf24' })}>Portable User Impact RPI</span></div>
  </Screen>
);

/* Dashboard (the first point uses DashboardScreen) */
const SWATCHES = ['#38d5f5', '#5f9bff', '#ff8c96', '#b9a2ff', '#2dd4bf'];
export const WidgetScreen = () => (
  <Screen label="A chart widget with its settings: the colour of each line can be chosen.">
    <FlowChart />
    <div className="ms-widget">
      <div className="ms-title">Color</div>
      <b>Microsoft Teams<Icon name="chevron" /></b>
      <div>{SWATCHES.map((c, n) => <i key={c} style={v({ '--c': c, '--n': n })} />)}</div>
    </div>
  </Screen>
);
export const ChartScreen = () => (
  <Screen label="Deployments as a bar chart. Pointing at a bar shows its details." className="ms-deploy">
    <div className="ms-head"><div className="ms-title">Deployments</div><div className="ms-switch"><span className="is-on">11:44 am</span></div></div>
    <div className="ms-bars">{BARS.map((h, n) => <i key={n} data-lit={n === 10 || undefined} style={v({ '--h': `${h}%`, '--n': n })} />)}</div>
  </Screen>
);
export const DevicesScreen = () => (
  <Screen label="The same dashboard on a computer and on a phone." className="ms-devices">
    <div className="ms-desk"><Stats /><FlowChart /></div>
    <div className="ms-phone">
      <div className="ms-title">Applications</div>
      {['Zendesk', 'Dropbox', 'MS Teams', 'Zoom'].map((app) => <div key={app} className="ms-row"><span>{app}</span><Status is="Active" /></div>)}
    </div>
  </Screen>
);

/* Alerts */
export const ThresholdScreen = () => (
  <Screen label="Latency of the app-12 API health check over time, close to its threshold of 24 milliseconds.">
    <div className="ms-title">Latency: app-12 API Healthcheck</div>
    <Trend values={[60, 62, 59, 63, 61, 64, 62, 71, 82, 72, 63, 62]} limit={75} times={['17:05', '17:10', '17:15', '17:20', '17:25', '17:30']} />
    <div className="ms-legend"><span style={v({ '--c': '#38d5f5' })}>Latency</span><span style={v({ '--c': '#fbbf24' })}>Threshold 24 ms</span></div>
  </Screen>
);
export const RulesScreen = () => (
  <Screen label="Alert monitor settings: a caution and a danger threshold for latency, data loss and data jitter, and the alert they send.">
    <div className="ms-head"><div className="ms-title">Alert Monitor Settings</div><span className="ms-add"><Icon name="plus" />Add Alert</span></div>
    <Table cols="1.3fr 1fr 1fr" head={['Alert Monitor Type', 'Caution Threshold', 'Danger Threshold']} rows={[['Latency', <b key="c">18</b>, <b key="d">25</b>], ['Data Loss', <b key="c">1</b>, <b key="d">2</b>], ['Data Jitter', <b key="c">20</b>, <b key="d">40</b>]]} />
    <div className="ms-result ms-notice"><Icon name="alert" /><span><b>Network latency on Node 5 exceeded 100ms.</b>Immediate action needed to avoid disruption</span></div>
  </Screen>
);
export const ChannelsScreen = () => (
  <Screen label="One alert goes out by email, SMS, Slack and in the app.">
    <Spread icon="bell" name="Alert" to={[{ icon: 'mail', name: 'Email' }, { icon: 'phone', name: 'SMS' }, { icon: 'chat', name: 'Slack' }, { icon: 'bell', name: 'In-app' }]} />
  </Screen>
);
export const AlertLogScreen = () => (
  <Screen label="Alert history of the last 24 hours: application, metric and value.">
    <div className="ms-head"><div className="ms-title">Alert History</div><div className="ms-switch"><span className="is-on">Last 24 Hours</span></div></div>
    <Table cols="1.8fr 1fr 0.7fr" head={['Application', 'Metric', 'Value']} rows={[['AppNeta Targets', '41.97'], ['ani.office.m70.test', '42.14'], ['AppNeta Targets', '20.57'], ['app-12 API Health check', '20.99'], ['Google Test', '18.11'], ['AppNeta Targets', '40.73']].map(([app, value]) => [app, 'Latency', <b key="v">{value}</b>])} />
  </Screen>
);

/* Application Management */
export const CatalogScreen = () => (
  <Screen label="App Catalog with Zoom and Office 365 selected, and a short form to create an app." className="ms-catalog">
    <div className="ms-head"><div className="ms-title">App Catalog</div><span className="ms-add"><Icon name="plus" />Add Selected Apps</span></div>
    <div className="ms-chips">{['Zoom', 'Office 365', 'Dropbox', 'Google', 'AWS', 'Salesforce', 'Cloudflare', 'Slack', 'SAP'].map((app, n) => <span key={app} data-on={n < 2 || undefined}>{n < 2 && <Icon name="check" />}{app}</span>)}</div>
    <MiniForm title="Create App" fields={[{ label: 'App Name', value: 'Zoom' }, { label: 'Is Active', value: 'Yes', pick: true }]} action="Add" />
  </Screen>
);
export const ControlScreen = () => (
  <Screen label="One dashboard connected to every application.">
    <Spread icon="gauge" name="Dashboard" to={[{ icon: 'server', name: 'Zoom' }, { icon: 'server', name: 'Office 365' }, { icon: 'server', name: 'Dropbox' }, { icon: 'server', name: 'Salesforce' }]} />
  </Screen>
);
export const HealthScreen = () => (
  <Screen label="Universal Observability: data loss and latency of six monitoring points.">
    <div className="ms-title">Universal Observability</div>
    <Tiles tiles={[{ name: 'Ray-M50', value: '0.00%', note: '0.00ms' }, { name: 'M70-outdoor-Test', value: '0.00%', note: '0.00ms' }, { name: 'Anisolutions-Office', value: '1.18%', note: 'Avg 0.14%' }, { name: 'Ray-M50', value: '8.72%', note: '1.22ms', warn: true }, { name: 'Anisolutions-Office', value: '1.76%', note: '15.00ms' }, { name: 'M70-outdoor-Test', value: '0.00%', note: 'Avg 0.00%' }]} />
  </Screen>
);
export const AccessScreen = () => (
  <Screen label="Users and Permission: each person is an administrator, a co-admin or a guest.">
    <div className="ms-title">Users and Permission</div>
    <Table cols="1.4fr 1fr" head={['Full Name', 'User Permission']} rows={[['Cameron Williamson', 'Administrator'], ['Jacob Jones', 'Co-Admin'], ['Eleanor Pena', 'Guest'], ['Courtney Henry', 'Guest'], ['Jerome Bell', 'Administrator'], ['Robert Fox', 'Administrator']].map(([name, role]) => [name, <i key="r" className="ms-role" data-role={role}>{role}</i>])} />
  </Screen>
);
