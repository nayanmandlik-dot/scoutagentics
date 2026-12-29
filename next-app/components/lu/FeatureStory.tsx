'use client';

import { useState, type ReactNode } from 'react';
import PlayInView from '../eis/PlayInView';
import Icon, { type IconName } from '../ds/Icon';

type Props = {
  /** Anchor the feature links lead to. */
  id: string;
  icon: IconName;
  title: string;
  lead: string;
  items: { title: string; text: string }[];
  /** Put the picture on the left (computers only). */
  flip?: boolean;
  /** One picture for the whole feature, or one per point: opening a point then brings up its picture. */
  children: ReactNode | ReactNode[];
};

/** One product feature of an advert page: its four points, opened one at a time, beside a moving picture. */
export default function FeatureStory({ id, icon, title, lead, items, flip, children }: Props) {
  const [open, setOpen] = useState<number | null>(0);
  const [shown, setShown] = useState(0);
  const toggle = (i: number) => {
    setOpen(i === open ? null : i);
    setShown(i);
  };
  return (
    <section className="fst" id={id} aria-labelledby={`${id}-title`} data-flip={flip || undefined}>
      <div className="sc-wrap fst-in">
        <div className="fst-words" data-reveal="">
          <span className="fst-icon"><Icon name={icon} /></span>
          <h2 id={`${id}-title`}>{title}</h2>
          <p className="fst-lead">{lead}</p>
          <div className="fst-list">
            {items.map((item, i) => (
              <div key={item.title} className="fst-item" data-on={i === open || undefined}>
                <h3>
                  <button type="button" aria-expanded={i === open} aria-controls={`${id}-${i}`} onClick={() => toggle(i)}>
                    {item.title}<Icon name="chevron" />
                  </button>
                </h3>
                <div id={`${id}-${i}`} className="fst-text"><div><p>{item.text}</p></div></div>
              </div>
            ))}
          </div>
        </div>
        <PlayInView className="fst-art">
          {Array.isArray(children) ? children.map((picture, i) => <div key={i} className="fst-pic" data-on={i === shown || undefined}>{picture}</div>) : children}
        </PlayInView>
      </div>
    </section>
  );
}
