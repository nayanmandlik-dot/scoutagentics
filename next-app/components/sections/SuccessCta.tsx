import { BookDemoButton } from '../ds/BookDemo';
import Icon from '../ds/Icon';
import HookBanner from './HookBanner';

/** "Ready to Write Your Success Story?" hook banner. */
export default function SuccessCta({ description }: { description: string }) {
  return (
    <HookBanner title="Ready to Write Your Success Story?" lead={description}>
      <BookDemoButton type="button" className="hkb-main">Schedule a Demo<Icon name="arrow" /></BookDemoButton>
    </HookBanner>
  );
}
