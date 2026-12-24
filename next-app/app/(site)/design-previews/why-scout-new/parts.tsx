import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The section's own words, unchanged. */
export const Kicker = () => <p className="sc-kicker">Why Scout</p>;
export const Without = () => <span>AI without governance <em className="nw-risk">creates risk.</em></span>;
export const With = () => <span>AI with governance <em className="sc-tint">creates trust.</em></span>;
export const Lead = () => <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>;
export const Framework = () => <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>;
export const More = () => <a className="sc-link" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>;
