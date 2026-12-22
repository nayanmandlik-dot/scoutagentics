import { Fragment, type CSSProperties } from 'react';
import './agent-signals.css';

/**
 * The 12 agents, clockwise from Curt (3 o'clock): where the face sits in the 1298 x 1200 picture, and when
 * its line takes a turn. Turns alternate across the circle so the movement stays balanced.
 */
const AGENTS = [
  [1179, 559, 0], [1106, 839, 5], [923, 1007, 10], [649, 1058, 3], [375, 1007, 8], [175, 839, 1],
  [119, 559, 6], [175, 280, 11], [375, 98, 4], [649, 58, 9], [923, 98, 2], [1106, 280, 7],
];

/**
 * Quiet light behind the Mission Control hero picture: every two seconds the Director sends a soft light
 * down one line, and that agent glows faintly. It sits under the picture, so faces and names are never
 * covered. Decorative only, plain CSS, and off for people who ask their device for less motion.
 */
export default function AgentSignals() {
  return (
    <div className="mf" aria-hidden="true">
      <span className="mf-lead" />
      {AGENTS.map(([x, y, turn], i) => {
        const delay = `${turn * 2 - 24}s`;
        return (
          <Fragment key={i}>
            <span className="mf-line" style={{ '--a': `${i * 30}deg`, '--d': delay } as CSSProperties}>
              <span className="mf-flow" />
            </span>
            <span className="mf-halo" style={{ '--x': x, '--y': y, '--d': delay } as CSSProperties} />
          </Fragment>
        );
      })}
    </div>
  );
}
