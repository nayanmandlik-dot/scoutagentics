import DemoButton from '../../../../components/ds/DemoButton';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import { Cloud, Integrity, Lock, Through } from './scenes';

/* The healthcare page's own words, unchanged. */
const Ask = () => (
  <div className="hs-ask">
    <p className="sc-kicker">Assess before you adopt</p>
    <h2>Can you evaluate <span>output integrity</span>, not just agent availability?</h2>
    <p>Scout recommends exploring governance and output assessment during a demonstration.</p>
    <DemoButton className="sc-link">See it in a demo<Icon name="arrow" /></DemoButton>
  </div>
);
const Aws = () => (
  <div className="hs-text">
    <p className="sc-kicker">AWS</p>
    <h2>Align healthcare AI with your <span>AWS environment</span></h2>
    <p>Scout offers AIScriber built around Amazon Bedrock for AWS-based organizations.</p>
    <p>Customers start with a defined workflow and confirm data connections, access requirements, and deployment architecture.</p>
    <p>AIScriber can work from transcripts produced by AWS Transcribe Medical.</p>
  </div>
);
const Privacy = () => (
  <div className="hs-text">
    <p className="sc-kicker">Privacy and security</p>
    <h2>Plan for privacy, <span>security, and compliance</span></h2>
    <p>Deployment requires attention to protected health information, access controls, data retention, and review responsibilities.</p>
    <p>Scout&apos;s security team helps evaluate controls, HIPAA requirements, hosting, and business associate agreement needs.</p>
  </div>
);

/** 1. Today's three cards in their places, with movement around and inside them. */
export const KeptCards = () => (
  <>
    <section className="hs hs-back hs1a"><PlayInView className="hs-play"><Through /><div className="sc-wrap"><div className="hs-card"><Ask /></div></div></PlayInView></section>
    <section className="hs"><PlayInView className="sc-wrap hs-pair hs1b"><article className="hs-card"><Cloud /><Aws /></article><article className="hs-card hs-green"><Lock /><Privacy /></article></PlayInView></section>
  </>
);

/** 2. No boxes: a question with its picture, then two open columns. */
export const OpenSpace = () => (
  <>
    <section className="hs hs-back"><PlayInView className="sc-wrap hs-two"><Ask /><Integrity /></PlayInView></section>
    <section className="hs"><PlayInView className="sc-wrap hs-pair hs2b"><article><Cloud /><Aws /></article><article className="hs-green"><Lock /><Privacy /></article></PlayInView></section>
  </>
);

/** 3. Wide boxed cards: words on one side, a large picture on the other. */
export const WideCards = () => (
  <>
    <section className="hs hs-back"><PlayInView className="sc-wrap"><div className="hs-card hs-two"><Ask /><Integrity /></div></PlayInView></section>
    <section className="hs"><PlayInView className="sc-wrap hs3b"><article className="hs-card hs-two"><Aws /><Cloud /></article><article className="hs-card hs-two hs-green"><Lock /><Privacy /></article></PlayInView></section>
  </>
);
