/** The healthcare page's own words, unchanged. */
export const LABEL = 'How output moves through review';
export const STEPS = [
  { icon: 'layers', text: 'Agent works from supplied or connected information' },
  { icon: 'alert', text: 'Missing or uncertain details are flagged' },
  { icon: 'clipboard', text: 'Output stays a draft, summary, or recommendation' },
  { icon: 'user', text: 'A clinician or billing professional makes the final decision' },
] as const;

export const Title = () => <><p className="sc-kicker">Governance</p><h2>Healthcare AI governance that <span>makes review part of the workflow</span></h2></>;
export const Words = () => (
  <div className="hr-words">
    <p>Reliable healthcare AI needs visibility into how outputs are produced and where human judgment applies.</p>
    <p>The suite works from supplied or connected information, flags missing details, and keeps outputs as drafts, summaries, or recommendations.</p>
    <p>Scout&apos;s governance relies on <strong>The Critic</strong> and <strong>AI²</strong> to set verifiable commitments for agent behavior and maintain human oversight.</p>
  </div>
);
export const Copy = () => <div><Title /><Words /></div>;
