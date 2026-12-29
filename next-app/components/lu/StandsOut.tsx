import type { CSSProperties } from 'react';
import Icon, { type IconName } from '../ds/Icon';

const reasons = (index: string): { icon: IconName; title: string; text: string }[] => [
  { icon: 'eye', title: 'Comprehensive Monitoring', text: 'Get complete visibility across your network and applications with our all-in-one monitoring solution, ensuring you never miss critical performance data.' },
  { icon: 'gauge', title: 'Advanced Reliability Tracking', text: `Utilize our proprietary ${index} for precise performance measurements and trend analysis, helping you stay ahead of potential issues.` },
  { icon: 'sliders', title: 'Customizable Alerts', text: 'Tailor alert settings to your specific needs, ensuring you receive timely notifications about important events and performance anomalies.' },
  { icon: 'layers', title: 'User-Friendly Dashboard', text: 'Benefit from an intuitive, customizable dashboard that provides a real-time overview and interactive charts for easy data interpretation.' },
  { icon: 'nodes', title: 'Seamless Integrations', text: 'Integrate effortlessly with popular platforms and tools, streamlining your workflow and enhancing your monitoring capabilities.' },
  { icon: 'cube', title: 'Efficient Application Management', text: 'Manage and optimize your applications with features designed to track performance, allocate resources effectively, and quickly resolve issues.' },
];

/** "Why Scout Stands Out" of the monitoring advert pages. `index` is the page's name for the reliability score. */
export default function StandsOut({ index = 'Reliability Path Index® (RPI)' }: { index?: string }) {
  return (
    <section className="adp-why" id="why-choose-scouitIt">
      <div className="sc-wrap">
        <h2>Why Scout <span>Stands Out</span></h2>
        <p>See how Scout excels with cutting-edge features, ease of use, and seamless integrations.</p>
        <ul>
          {reasons(index).map(({ icon, title, text }, i) => (
            <li key={title} data-reveal="" style={{ '--i': i % 3 } as CSSProperties}><i><Icon name={icon} /></i><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
