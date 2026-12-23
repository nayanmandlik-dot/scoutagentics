import type { CSSProperties } from 'react';
import DemoButton from '../../../../components/ds/DemoButton';
import Icon from '../../../../components/ds/Icon';

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** The banner's own words and button. */
export const Lead = () => <p className="sc-lead">Transform your organization with governed AI that scales responsibly.</p>;
export const Demo = () => <DemoButton>Schedule a Demo<Icon name="arrow" /></DemoButton>;
