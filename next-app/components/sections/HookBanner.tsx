import './hook-banner.css';
import type { ReactNode } from 'react';
import Icon from '../ds/Icon';
import NetworkDots from '../ds/NetworkDots';

type Props = {
  title: ReactNode; lead?: ReactNode;
  /** Small line above the title. */
  kicker?: string;
  /** Short points below the buttons, each with a tick. */
  points?: string[];
  id?: string;
  /** The buttons: className="hkb-main" for the white one, "hkb-more" for a second one. */
  children: ReactNode;
};

/** The site's one "hook banner" (call to action): a low blue panel with drifting dots, a centred title and a glowing white button. */
export default function HookBanner({ title, lead, kicker, points, id, children }: Props) {
  return (
    <section className="hkb" id={id}>
      <div className="sc-wrap" data-reveal="">
        <div className="hkb-box">
          <NetworkDots />
          {kicker && <p className="hkb-kicker">{kicker}</p>}
          <h2>{title}</h2>
          {lead && <p className="hkb-lead">{lead}</p>}
          <div className="hkb-acts">{children}</div>
          {points && points.length > 0 && <ul>{points.map((point) => <li key={point}><Icon name="check" />{point}</li>)}</ul>}
        </div>
      </div>
    </section>
  );
}
