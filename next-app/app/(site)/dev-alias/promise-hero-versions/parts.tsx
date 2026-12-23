import type { CSSProperties } from 'react';
import DemoButton from '../../../../components/ds/DemoButton';
import Icon from '../../../../components/ds/Icon';

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The four promises shown further down on the page. */
export const PROMISES = ['Drift Detection', 'Reliability', 'Governance', 'Autonomy'];

/** The page's own words. */
export const Badge = () => <p className="ph-badge"><i aria-hidden="true" />New Promise Theory Engine</p>;
export const Heading = () => (<><h1>Exploring Promise Theory?</h1><h2>See How Scout Brings It to Life.</h2></>);
export const Lead = () => <p className="ph-lead">Exploring how to make AI decisions trustworthy? Scout is the only agentic AI platform using Promise Theory for reliability, governance, and autonomous decision integrity. Eliminate <span className="ph-keep">black-box</span> anxiety.</p>;
/** The real page opens a video from the second button; here it leads to the page itself. */
export const Buttons = () => (
  <div className="ph-btns">
    <DemoButton>Book a Demo<Icon name="arrow" /></DemoButton>
    <a className="sc-btn sc-btn-quiet" href="/promise-theory.html"><svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>See It in Action</a>
  </div>
);
export const Points = () => (
  <ul className="ph-points">
    <li style={vars({ '--i': 0 })}><Icon name="shield" />Enterprise Grade</li>
    <li style={vars({ '--i': 1 })}><Icon name="award" />ISO-Aligned Model</li>
    <li style={vars({ '--i': 2 })}><Icon name="check" />AI² Governance</li>
  </ul>
);

const FIELDS = [['text', 'Full Name*', 'name'], ['email', 'Work Email*', 'email'], ['text', 'Company Name', 'organization'], ['text', 'Job Role', 'organization-title']];
/** Looks like the page's form but sends nothing: this is a preview. The real form is used when a version is applied. */
export const Form = () => (
  <form className="ph-form">
    <div className="ph-form-head"><h3>Request a Demo</h3><p>See the Promise Engine in action.</p></div>
    <div className="ph-fields">{FIELDS.map(([type, label, fill]) => <input key={label} type={type} placeholder={label} aria-label={label.replace('*', '')} autoComplete={fill} />)}</div>
    <button type="button" className="sc-btn sc-btn-primary">Submit<Icon name="arrow" /></button>
    <p className="ph-safe">Your data is secure. No spam guarantees.</p>
  </form>
);
/** A tick that draws itself. */
export const Tick = () => <svg className="ph-tick" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path pathLength={10} d="M5.5 12.5l4.2 4.2L18.5 7.8" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
