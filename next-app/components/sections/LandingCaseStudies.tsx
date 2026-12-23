import { LANDING_STORIES } from '../../data/case-stories';
import LiveProof from './LiveProof';

/** "Success Stories" on the advert landing pages. */
export default function LandingCaseStudies() {
  return (
    <LiveProof
      id="case-study"
      title={<>Success <span>Stories</span></>}
      lead="Check out how Scout has helped Enterprises improve their Business Value"
      stories={LANDING_STORIES}
      ratio="578 / 277"
      more={false}
    />
  );
}
