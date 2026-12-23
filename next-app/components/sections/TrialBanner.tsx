import type { ReactNode } from 'react';
import { BookDemoButton } from '../ds/BookDemo';
import Icon from '../ds/Icon';
import HookBanner from './HookBanner';

/** Hook banner of the advert landing pages (/lu/): the free trial form and a demo. */
export default function TrialBanner({ title, lead, demo = 'Book Scout Demo', points = ['Cancel Anytime', 'No credit card required'] }: { title: ReactNode; lead: ReactNode; demo?: string; points?: string[] }) {
  return (
    <HookBanner title={title} lead={lead} points={points}>
      <button type="button" className="hkb-main" title="Start your 30-Days Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">30-Days Free Trial<Icon name="arrow" /></button>
      <BookDemoButton type="button" className="hkb-more" title="Schedule a Demo">{demo}</BookDemoButton>
    </HookBanner>
  );
}
