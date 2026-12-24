import './your-form.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Badge, Buttons, Form, Heading, Lead, Points } from './parts';

/** 1. The page's own layout: words left, form card right. A light runs round the card; thin rings turn slowly behind it. */
export default function YourForm() {
  return (
    <section className="ph p1" aria-label="Version 1: Your layout, alive">
      <PlayInView className="sc-wrap ph-play p1-two">
        <div className="ph-rise"><Badge /><Heading /><Lead /><Buttons /><Points /></div>
        <div className="p1-side">
          <svg className="p1-rings" viewBox="-500 -500 1000 1000" fill="none" aria-hidden="true">
            {[326, 382, 438].map((r, i) => <g key={r}><circle r={r} stroke="#38d5f5" strokeOpacity={0.3 - i * 0.08} strokeWidth="1.5" /><circle className="p1-dot" style={{ animationDuration: `${26 + i * 12}s` }} r={r} pathLength={100} strokeDashoffset={-52 - i * 14} /></g>)}
          </svg>
          <div className="p1-form ph-glass"><Form /></div>
        </div>
      </PlayInView>
    </section>
  );
}
