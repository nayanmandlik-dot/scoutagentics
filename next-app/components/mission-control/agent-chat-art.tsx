import type { ReactNode } from 'react';

/** Drawings for the Agent Chat section: the two pictures and the small icons, redrawn from the product screen. */

export function ModelArt() {
  return (
    <svg className="ac-art" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <defs>
      <linearGradient id="ac-model-a" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#a9d9e5"/></linearGradient>
      <linearGradient id="ac-model-b" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1fa3c4"/><stop offset="1" stopColor="#0a4457"/></linearGradient>
      <linearGradient id="ac-model-c" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#6fe3fa"/><stop offset="1" stopColor="#1b8fae"/></linearGradient>
      </defs>
      <g fill="none" stroke="#8be9fb" strokeWidth="2" opacity=".75"><path d="M108 76H78L62 60H38"/><path d="M108 100H34"/><path d="M108 124H78L62 140H38"/><path d="M212 76h30l16-16h24"/><path d="M212 100h74"/><path d="M212 124h30l16 16h24"/></g>
      <g fill="#0a3344" stroke="#8be9fb" strokeWidth="2.5"><circle cx="33" cy="60" r="5"/><circle cx="29" cy="100" r="5"/><circle cx="33" cy="140" r="5"/><circle cx="287" cy="60" r="5"/><circle cx="291" cy="100" r="5"/><circle cx="287" cy="140" r="5"/></g>
      <rect x="102" y="46" width="116" height="116" rx="32" fill="#03141c" opacity=".35"/>
      <rect x="102" y="41" width="116" height="116" rx="32" fill="url(#ac-model-a)"/>
      <rect x="115" y="54" width="90" height="90" rx="23" fill="url(#ac-model-b)"/>
      <g fill="none" stroke="#c9f5fd" strokeWidth="2.2"><path d="M160 100L160.0 73.0L183.4 86.5"/><path d="M160 100L183.4 86.5L183.4 113.5"/><path d="M160 100L183.4 113.5L160.0 127.0"/><path d="M160 100L160.0 127.0L136.6 113.5"/><path d="M160 100L136.6 113.5L136.6 86.5"/><path d="M160 100L136.6 86.5L160.0 73.0"/></g>
      <g fill="#fff"><circle cx="160.0" cy="73.0" r="5.2"/><circle cx="183.4" cy="86.5" r="5.2"/><circle cx="183.4" cy="113.5" r="5.2"/><circle cx="160.0" cy="127.0" r="5.2"/><circle cx="136.6" cy="113.5" r="5.2"/><circle cx="136.6" cy="86.5" r="5.2"/><circle cx="160.0" cy="100.0" r="5.2"/></g><g>
      <path d="M74 16h42a11 11 0 0 1 11 11v14a11 11 0 0 1-11 11h-8l-9 10V52H74a11 11 0 0 1-11-11V27a11 11 0 0 1 11-11z" fill="url(#ac-model-c)"/>
      <g fill="#fff"><circle cx="82" cy="34" r="3.4"/><circle cx="95" cy="34" r="3.4"/><circle cx="108" cy="34" r="3.4"/></g>
      <path d="M246 142h-42a11 11 0 0 0-11 11v14a11 11 0 0 0 11 11h28l10 10v-10h4a11 11 0 0 0 11-11v-14a11 11 0 0 0-11-11z" fill="url(#ac-model-a)"/>
      <g fill="#1b8fae"><circle cx="212" cy="160" r="3.4"/><circle cx="225" cy="160" r="3.4"/><circle cx="238" cy="160" r="3.4"/></g></g>
      </svg>
  );
}

/** The four tiles around the robot stand for the HR, FinOps, SRE and your own agents. */
export function RobotArt() {
  return (
    <svg className="ac-art ac-robot" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <defs>
      <linearGradient id="ac-robot-a" x1=".2" y1="0" x2=".8" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#9fd3e1"/></linearGradient>
      <linearGradient id="ac-robot-b" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#0b3444"/><stop offset="1" stopColor="#05161f"/></linearGradient>
      <linearGradient id="ac-robot-c" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#38d5f5"/><stop offset="1" stopColor="#0c6983"/></linearGradient>
      </defs>
      <g fill="none" stroke="#8be9fb" strokeWidth="1.8" opacity=".7"><path d="M72 58h26l14 18M72 142h30l14-16M248 58h-26l-14 18M248 142h-30l-14-16"/></g>
      <rect x="30" y="37" width="42" height="42" rx="12" fill="#0b3d50" stroke="#8be9fb" strokeWidth="1.5"/>
      <g transform="translate(39 46)" fill="none" stroke="#c9f5fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3"/><path d="M6.5 19c0-3.5 2.3-5.5 5.5-5.500s5.5 2 5.5 5.5"/><circle cx="5" cy="9.5" r="1.9"/><circle cx="19" cy="9.5" r="1.9"/><path d="M1.5 17c0-2 1.2-3.5 3-3.700M22.5 17c0-2-1.2-3.5-3-3.7"/></g>
      <rect x="30" y="121" width="42" height="42" rx="12" fill="#0b3d50" stroke="#8be9fb" strokeWidth="1.5"/>
      <g transform="translate(39 130)" fill="none" stroke="#c9f5fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h16M7 16.500v-4M12 16.500v-9M17 16.500V4.5"/></g>
      <rect x="248" y="37" width="42" height="42" rx="12" fill="#0b3d50" stroke="#8be9fb" strokeWidth="1.5"/>
      <g transform="translate(257 46)" fill="none" stroke="#c9f5fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 7.300a5 5 0 0 1-6.7 6L7.6 19.500a2.2 2.2 0 0 1-3.1-3.100l6.2-6.200a5 5 0 0 1 6-6.700l-2.9 2.9.6 2.7 2.7.6z"/></g>
      <rect x="248" y="121" width="42" height="42" rx="12" fill="#0b3d50" stroke="#8be9fb" strokeWidth="1.5"/>
      <g transform="translate(257 130)" fill="none" stroke="#c9f5fd" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.4-1.5 1.5-2.2 3-2.200s2.6.7 3 2.200M14.5 10h3.500M14.5 14h3.5"/></g>
      <path d="M112 200c0-34 17-52 48-52s48 18 48 52z" fill="url(#ac-robot-a)"/>
      <path d="M143 143h34v11a17 9 0 0 1-34 0z" fill="#5fa9bd"/><circle cx="160" cy="178" r="11" fill="#0b3444"/><circle cx="160" cy="178" r="6" fill="#38d5f5"/>
      <path d="M107 88c0-34 20-56 53-56s53 22 53 56" fill="none" stroke="url(#ac-robot-c)" strokeWidth="8"/>
      <rect x="110" y="42" width="100" height="100" rx="44" fill="url(#ac-robot-a)"/>
      <rect x="123" y="66" width="74" height="50" rx="23" fill="url(#ac-robot-b)"/>
      <path d="M134 76c8-6 24-7 34-5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".22"/>
      <g className="ac-eyes" fill="#6ff0ff">
      <rect x="139" y="81" width="9" height="19" rx="4.5"/>
      <rect x="172" y="81" width="9" height="19" rx="4.5"/></g>
      <rect x="98" y="74" width="17" height="38" rx="8.5" fill="url(#ac-robot-c)"/>
      <rect x="205" y="74" width="17" height="38" rx="8.5" fill="url(#ac-robot-c)"/>
      <path d="M213 112c0 16-10 22-26 22" fill="none" stroke="#1b8fae" strokeWidth="4" strokeLinecap="round"/><circle cx="185" cy="134" r="5" fill="#38d5f5"/>
      </svg>
  );
}

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{children}</svg>
);

export const ChatIcon = () => <Icon><path d="M8.5 4H18a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-.5M6 8h7.500a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H9.500L6 20v-3a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3z" /><path d="M7 12.500h.01M9.800 12.500h.01M12.600 12.500h.01" strokeWidth="2.200" /></Icon>;
