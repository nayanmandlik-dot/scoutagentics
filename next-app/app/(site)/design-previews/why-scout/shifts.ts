import type { IconName } from '../../../../components/ds/Icon';

/**
 * "Why Scout": each risk and what governance turns it into. `proof` is the Scout capability behind it.
 * `path` is the risk's tangled thread, drawn in its own 280 x 88 row; it may wander into the rows around it.
 */
export const shifts: { risk: string; riskText: string; riskIcon: IconName; trust: string; proof: string; trustIcon: IconName; path: string; stray?: string }[] = [
  { risk: 'Data exposure', riskText: 'Sensitive data goes where it shouldn’t', riskIcon: 'unlock', trust: 'Security', proof: 'Enterprise-grade security', trustIcon: 'shield', path: 'M0 44C60 44 40 215 105 220S150 20 190 14S225 130 248 100S262 44 280 44', stray: 'M0 44C50 40 70 -20 120 -14S170 26 206 -22' },
  { risk: 'Unexplained decisions', riskText: 'No one can say why an agent acted', riskIcon: 'shuffle', trust: 'Transparency', proof: 'Explainable AI', trustIcon: 'bulb', path: 'M0 44C45 44 50 -62 100 -56S120 150 170 160S205 -20 235 -10S258 44 280 44' },
  { risk: 'Lack of visibility', riskText: 'Agents run where nobody is looking', riskIcon: 'eyeOff', trust: 'Visibility', proof: 'Agent traceability', trustIcon: 'eye', path: 'M0 44C70 44 40 -120 95 -110S95 60 135 70S165 -60 205 -40S245 44 280 44', stray: 'M0 44C40 50 60 120 96 96S150 40 176 92' },
  { risk: 'Security gaps', riskText: 'Policies exist, but nothing enforces them', riskIcon: 'alert', trust: 'Compliance', proof: 'Policy enforcement', trustIcon: 'clipboard', path: 'M0 44C55 44 45 150 90 138S115 -80 160 -78S190 118 225 104S255 44 280 44' },
  { risk: 'Uncontrolled AI', riskText: 'Agents act with no one able to step in', riskIcon: 'bolt', trust: 'Control', proof: 'Human-in-the-loop controls', trustIcon: 'user', path: 'M0 44C50 44 60 -150 110 -146S130 84 172 78S200 -70 232 -56S260 44 280 44', stray: 'M0 44C60 48 74 104 124 98S176 60 212 112' },
];

