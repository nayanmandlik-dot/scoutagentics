import DemoButton from '../ds/DemoButton';
import Icon from '../ds/Icon';
import HookBanner from '../sections/HookBanner';

/** Event Intelligence page, mid-page hook banner. */
export default function GetStarted() {
  return (
    <HookBanner title={<>Ready to transform your infrastructure monitoring with <span>AI-powered</span> insights?</>}>
      <DemoButton className="hkb-main">Get started now<Icon name="arrow" /></DemoButton>
    </HookBanner>
  );
}
