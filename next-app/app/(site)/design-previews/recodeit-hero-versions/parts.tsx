import type { CSSProperties } from 'react';
import DemoButton from '../../../../components/ds/DemoButton';
import Icon from '../../../../components/ds/Icon';

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The page's own words. */
export const Badge = () => <h1 className="rv-badge"><i aria-hidden="true" />RecodeIT<small>Mainframe modernization</small></h1>;
export const Lead = () => <p className="rv-lead">RecodeIT helps your team analyze legacy COBOL applications, uncover improvement opportunities, and plan your next steps—from upgrades and refactoring on the mainframe to language conversion.</p>;
export const Points = () => (
  <ul className="rv-points">
    {['Full legacy visibility', 'Automated docs & mapping', 'Humans in the loop'].map((p) => (
      <li key={p}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6.500L9.500 17 4.500 12" /></svg>{p}</li>
    ))}
  </ul>
);
/** The real page opens a video from the second button; here it leads to the page itself. */
export const Buttons = () => (
  <div className="rv-btns">
    <DemoButton>Schedule a Demo<Icon name="arrow" /></DemoButton>
    <a className="sc-btn sc-btn-quiet" href="/Solutions/recodeIT.html"><svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>See How It Works</a>
  </div>
);

/** The COBOL sample from the page's current picture. k: keyword, n: name, v: value. `plain` says the same in plain language. */
type Token = [kind: 'k' | 'n' | 'v', text: string];
export const CODE: { indent?: true; code: Token[]; plain: string }[] = [
  { code: [['k', 'IDENTIFICATION DIVISION.']], plain: 'About this program' },
  { code: [['k', 'PROGRAM-ID.'], ['n', 'PAYROLL.']], plain: 'It is called Payroll' },
  { code: [['k', 'DATA DIVISION.']], plain: 'The information it uses' },
  { code: [['v', '01'], ['n', 'WS-EMP-REC.']], plain: 'One employee record' },
  { indent: true, code: [['v', '05'], ['n', 'GROSS'], ['k', 'PIC'], ['v', '9(7).']], plain: 'Gross pay' },
  { indent: true, code: [['v', '05'], ['n', 'TAX'], ['k', 'PIC'], ['v', '9(5).']], plain: 'Tax' },
  { code: [['k', 'PROCEDURE DIVISION.']], plain: 'What it does, step by step' },
  { indent: true, code: [['k', 'PERFORM'], ['n', 'CALC-TAX']], plain: 'Work out the tax' },
  { indent: true, code: [['k', 'CALL'], ['v', "'TAXRTN'"]], plain: 'Call the TAXRTN program' },
  { indent: true, code: [['k', 'MOVE'], ['n', 'TAX'], ['k', 'TO'], ['n', 'WS-OUT']], plain: 'Copy the tax to the output' },
  { indent: true, code: [['k', 'STOP RUN.']], plain: 'Finish' },
];
export const Tokens = ({ line }: { line: (typeof CODE)[number] }) => <>{line.code.map(([kind, text], i) => <span key={i} data-k={kind}>{i ? ' ' : ''}<em>{text}</em></span>)}</>;
