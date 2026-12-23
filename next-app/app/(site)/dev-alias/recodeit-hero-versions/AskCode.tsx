'use client';

import './ask-code.css';
import { useState, type ReactNode } from 'react';
import PlayInView from '../../../../components/eis/PlayInView';
import { Badge, Buttons, CODE, Lead, Points, Tokens, vars } from './parts';

const Words = ({ children }: { children: string }) => <p className="r5-say">{children.split(' ').map((w, i) => <span key={i} style={vars({ '--i': i })}>{w} </span>)}</p>;

function Links() {
  const ends = [['CALC-TAX', 'Step'], ['TAXRTN', 'Program'], ['WS-OUT', 'Data']];
  return (
    <svg className="r5-links" viewBox="0 0 520 210" role="img" aria-label="PAYROLL is linked to CALC-TAX, TAXRTN and WS-OUT">
      {ends.map(([n], i) => <path key={n} d={`M128 105C210 105 210 ${32 + i * 73} 300 ${32 + i * 73}`} pathLength={100} style={vars({ '--i': i })} />)}
      <circle cx="116" cy="105" r="13" /><text x="0" y="110" className="rv-mono">PAYROLL</text>
      {ends.map(([n, k], i) => <g key={n} style={vars({ '--i': i })}><circle cx="311" cy={32 + i * 73} r="10" /><text x="334" y={37 + i * 73} className="rv-mono">{n}</text><text x="438" y={37 + i * 73} className="r5-kind">{k}</text></g>)}
    </svg>
  );
}
const JAVA: [kind: 'k' | 'n' | 'v', text: string][][] = [
  [['k', 'class'], ['n', 'Payroll {']],
  [['k', '  int'], ['n', 'gross, tax, out;']],
  [['k', '  void'], ['n', 'run() {']],
  [['n', '    calcTax();']],
  [['v', '    Taxrtn'], ['n', '.call();']],
  [['n', '    out = tax;']],
  [['n', '  }']],
  [['n', '}']],
];
const Bars = () => <div className="r5-bars" aria-hidden="true">{[34, 48, 40, 88, 44, 52, 38, 94, 46, 36, 50, 42].map((h, i) => <i key={i} data-hot={h > 80 || undefined} style={vars({ '--h': `${h}%`, '--i': i })} />)}</div>;

/** `lines`: the lines of code the answer is about. */
const ASKS: { ask: string; lines: number[]; answer: ReactNode }[] = [
  { ask: 'What does this program do?', lines: [7, 8, 9], answer: <Words>PAYROLL holds an employee record, works out the tax, calls the TAXRTN program, and copies the tax to the output.</Words> },
  { ask: 'What is it connected to?', lines: [1, 7, 8, 9], answer: <Links /> },
  { ask: 'Could it move to Java?', lines: [4, 5, 7, 8, 9], answer: <pre className="r5-java rv-mono">{JAVA.map((l, i) => <span key={i} style={vars({ '--i': i * 2 })}>{l.map(([k, t], j) => <span key={j} data-k={k}>{j && !t.startsWith('.') ? ' ' : ''}{t}</span>)}</span>)}</pre> },
  { ask: 'Where can it run better?', lines: [7, 8, 9], answer: <><Bars /><Words>Job logs, CPU usage, and database calls show recurring issues and performance improvement opportunities.</Words></> },
];

/** 5. A full-width workbench: the visitor picks a question, the matching lines light up and the answer appears beside them. */
export default function AskCode() {
  const [on, setOn] = useState(0);
  return (
    <section className="rv r5" aria-label="Version 5: Ask your code">
      <PlayInView className="sc-wrap rv-play">
        <div className="r5-top">
          <div><Badge /><h2>Understand your mainframe applications <span>Modernize with confidence.</span></h2></div>
          <div><Lead /><Buttons /></div>
        </div>
        <div className="r5-bench">
          <div className="r5-asks" role="group" aria-label="Ask about PAYROLL.cbl">
            <p>Ask about <b className="rv-mono">PAYROLL.cbl</b></p>
            {ASKS.map((a, i) => <button key={a.ask} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{a.ask}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>)}
          </div>
          <ol className="r5-code rv-mono" aria-label="COBOL program">{CODE.map((l, i) => <li key={i} data-lit={ASKS[on].lines.includes(i) || undefined} style={vars({ '--in': l.indent ? 1 : 0, '--i': i })}><Tokens line={l} /></li>)}</ol>
          <div className="r5-answer" aria-live="polite">
            <p className="r5-who"><i aria-hidden="true" />RecodeIT</p>
            <div key={on}>{ASKS[on].answer}</div>
            <ul><li>Data masked</li><li>Human review</li></ul>
          </div>
        </div>
        <Points />
      </PlayInView>
    </section>
  );
}
