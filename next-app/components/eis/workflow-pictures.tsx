import type { CSSProperties, ReactNode } from 'react';

/**
 * One picture per step, following a sample checkout incident from raw events to top priority. Drawn on a
 * 480 x 320 grid; the moving parts are named ew-* and animated in how-it-works.css.
 */
const pictures: ReactNode[] = [
  // ingestion
  <>
    <path d="M130 30C190 30 180 160 232 160" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M130 30C190 30 180 160 232 160" stroke="#8be9fb" strokeWidth="3.5" style={{ animationDelay: '0.0s' }}/>
    <rect x="14" y="11" width="116" height="38" rx="12" fill="#12455a" stroke="#8be9fb" strokeOpacity=".28"/>
    <g transform="translate(26.0 20.0) scale(0.8333333333333334)" stroke="#8be9fb" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <circle cx="12" cy="5" r="2.2"/>
    <circle cx="5" cy="18" r="2.2"/>
    <circle cx="19" cy="18" r="2.2"/>
    <path d="M11 7l-5 9M13 7l5 9M7.5 18h9"/></g>
    <text x="56" y="35" textAnchor="start" className="ew-lt">Network</text>
    <path d="M130 82C190 82 180 160 232 160" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M130 82C190 82 180 160 232 160" stroke="#fbbf24" strokeWidth="3.5" style={{ animationDelay: '0.32s' }}/>
    <rect x="14" y="63" width="116" height="38" rx="12" fill="#12455a" stroke="#8be9fb" strokeOpacity=".28"/>
    <g transform="translate(26.0 72.0) scale(0.8333333333333334)" stroke="#8be9fb" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/>
    <path d="M3.5 9.5h17"/></g>
    <text x="56" y="87" textAnchor="start" className="ew-lt">Apps</text>
    <path d="M130 134C190 134 180 160 232 160" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M130 134C190 134 180 160 232 160" stroke="#9cdca8" strokeWidth="3.5" style={{ animationDelay: '0.64s' }}/>
    <rect x="14" y="115" width="116" height="38" rx="12" fill="#12455a" stroke="#8be9fb" strokeOpacity=".28"/>
    <g transform="translate(26.0 124.0) scale(0.8333333333333334)" stroke="#8be9fb" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M7 18.5a4.3 4.3 0 0 1-.4-8.6 5.6 5.6 0 0 1 10.9 1.2 3.8 3.8 0 0 1-.4 7.4z"/></g>
    <text x="56" y="139" textAnchor="start" className="ew-lt">Cloud</text>
    <path d="M130 186C190 186 180 160 232 160" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M130 186C190 186 180 160 232 160" stroke="#8be9fb" strokeWidth="3.5" style={{ animationDelay: '0.96s' }}/>
    <rect x="14" y="167" width="116" height="38" rx="12" fill="#12455a" stroke="#8be9fb" strokeOpacity=".28"/>
    <g transform="translate(26.0 176.0) scale(0.8333333333333334)" stroke="#8be9fb" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M6 3.5h8.5L19 8v12.5H6zM9.5 12h6M9.5 16h6"/></g>
    <text x="56" y="191" textAnchor="start" className="ew-lt">Logs</text>
    <path d="M130 238C190 238 180 160 232 160" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M130 238C190 238 180 160 232 160" stroke="#fbbf24" strokeWidth="3.5" style={{ animationDelay: '1.28s' }}/>
    <rect x="14" y="219" width="116" height="38" rx="12" fill="#12455a" stroke="#8be9fb" strokeOpacity=".28"/>
    <g transform="translate(26.0 228.0) scale(0.8333333333333334)" stroke="#8be9fb" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="4" y="4" width="16" height="6.5" rx="1.8"/>
    <rect x="4" y="13.5" width="16" height="6.5" rx="1.8"/>
    <path d="M8 7.3v.1M8 16.8v.1"/></g>
    <text x="56" y="243" textAnchor="start" className="ew-lt">Metrics</text>
    <path d="M130 290C190 290 180 160 232 160" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M130 290C190 290 180 160 232 160" stroke="#9cdca8" strokeWidth="3.5" style={{ animationDelay: '1.6s' }}/>
    <rect x="14" y="271" width="116" height="38" rx="12" fill="#12455a" stroke="#8be9fb" strokeOpacity=".28"/>
    <g transform="translate(26.0 280.0) scale(0.8333333333333334)" stroke="#8be9fb" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none"><ellipse cx="12" cy="6" rx="7" ry="2.8"/>
    <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/></g>
    <text x="56" y="295" textAnchor="start" className="ew-lt">Traces</text>
    <rect className="ew-pu" x="224" y="112" width="58" height="96" rx="20" fill="#38d5f5" opacity=".2"/>
    <rect x="232" y="120" width="42" height="80" rx="14" fill="url(#ew-cyan)"/>
    <path d="M243 140H263" stroke="#06384a" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="M243 153H263" stroke="#06384a" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="M243 166H263" stroke="#06384a" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="M243 179H263" stroke="#06384a" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="M274 160C300 160 296 64 326 64" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M274 160C300 160 296 64 326 64" stroke="#8be9fb" strokeWidth="3.5" style={{ animationDelay: '1.6s' }}/>
    <g className="ew-in" style={{ animationDelay: '0.0s' }}>
    <rect x="326" y="49" width="140" height="30" rx="9" fill="#1d5f76"/>
    <circle cx="342" cy="64" r="4.5" fill="#8be9fb"/>
    <path d="M356 64H424M442 64H454" stroke="#a5d8e6" strokeWidth="4" strokeLinecap="round" opacity=".7"/></g>
    <path d="M274 160C300 160 296 112 326 112" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M274 160C300 160 296 112 326 112" stroke="#8be9fb" strokeWidth="3.5" style={{ animationDelay: '1.8s' }}/>
    <g className="ew-in" style={{ animationDelay: '0.2s' }}>
    <rect x="326" y="97" width="140" height="30" rx="9" fill="#1d5f76"/>
    <circle cx="342" cy="112" r="4.5" fill="#8be9fb"/>
    <path d="M356 112H412M442 112H454" stroke="#a5d8e6" strokeWidth="4" strokeLinecap="round" opacity=".7"/></g>
    <path d="M274 160C300 160 296 160 326 160" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M274 160C300 160 296 160 326 160" stroke="#8be9fb" strokeWidth="3.5" style={{ animationDelay: '2.0s' }}/>
    <g className="ew-in" style={{ animationDelay: '0.4s' }}>
    <rect x="326" y="145" width="140" height="30" rx="9" fill="#1d5f76"/>
    <circle cx="342" cy="160" r="4.5" fill="#8be9fb"/>
    <path d="M356 160H432M442 160H454" stroke="#a5d8e6" strokeWidth="4" strokeLinecap="round" opacity=".7"/></g>
    <path d="M274 160C300 160 296 208 326 208" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M274 160C300 160 296 208 326 208" stroke="#8be9fb" strokeWidth="3.5" style={{ animationDelay: '2.2s' }}/>
    <g className="ew-in" style={{ animationDelay: '0.6s' }}>
    <rect x="326" y="193" width="140" height="30" rx="9" fill="#1d5f76"/>
    <circle cx="342" cy="208" r="4.5" fill="#8be9fb"/>
    <path d="M356 208H418M442 208H454" stroke="#a5d8e6" strokeWidth="4" strokeLinecap="round" opacity=".7"/></g>
    <path d="M274 160C300 160 296 256 326 256" stroke="#3f7488" strokeWidth="1.6"/>
    <path className="ew-run" pathLength="100" d="M274 160C300 160 296 256 326 256" stroke="#8be9fb" strokeWidth="3.5" style={{ animationDelay: '2.4s' }}/>
    <g className="ew-in" style={{ animationDelay: '0.8s' }}>
    <rect x="326" y="241" width="140" height="30" rx="9" fill="#1d5f76"/>
    <circle cx="342" cy="256" r="4.5" fill="#8be9fb"/>
    <path d="M356 256H428M442 256H454" stroke="#a5d8e6" strokeWidth="4" strokeLinecap="round" opacity=".7"/></g>
  </>,
  // correlation
  <>
    <path d="M118 104L246 234L362 92" stroke="#5c93a6" strokeWidth="2"/>
    <path className="ew-run" pathLength="100" d="M362 92L246 234" stroke="#ffd2c4" strokeWidth="3.5" style={{ animationDelay: '0.4s' }}/>
    <path className="ew-run" pathLength="100" d="M118 104L246 234" stroke="#c9f5fd" strokeWidth="3.5" style={{ animationDelay: '1.2s' }}/>
    <circle className="ew-pu" style={{ animationDelay: '0.0s' }} cx="118" cy="104" r="66" fill="#8be9fb" opacity=".1"/>
    <path d="M118 104L164 104" stroke="#8be9fb" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-31px', '--dy': '-3px', animationDelay: '0.0s' } as CSSProperties} cx="164" cy="104" r="5.5" fill="#8be9fb"/>
    <path d="M118 104L155 141" stroke="#8be9fb" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-12px', '--dy': '-34px', animationDelay: '0.1s' } as CSSProperties} cx="155" cy="141" r="5.5" fill="#8be9fb"/>
    <path d="M118 104L118 164" stroke="#8be9fb" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-36px', '--dy': '40px', animationDelay: '0.2s' } as CSSProperties} cx="118" cy="164" r="5.5" fill="#8be9fb"/>
    <path d="M118 104L85 137" stroke="#8be9fb" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-55px', '--dy': '-40px', animationDelay: '0.3s' } as CSSProperties} cx="85" cy="137" r="5.5" fill="#8be9fb"/>
    <path d="M118 104L65 104" stroke="#8be9fb" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-43px', '--dy': '-19px', animationDelay: '0.0s' } as CSSProperties} cx="65" cy="104" r="5.5" fill="#8be9fb"/>
    <path d="M118 104L76 62" stroke="#8be9fb" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '43px', '--dy': '14px', animationDelay: '0.1s' } as CSSProperties} cx="76" cy="62" r="5.5" fill="#8be9fb"/>
    <path d="M118 104L118 58" stroke="#8be9fb" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-34px', '--dy': '1px', animationDelay: '0.2s' } as CSSProperties} cx="118" cy="58" r="5.5" fill="#8be9fb"/>
    <path d="M118 104L155 67" stroke="#8be9fb" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '22px', '--dy': '-47px', animationDelay: '0.3s' } as CSSProperties} cx="155" cy="67" r="5.5" fill="#8be9fb"/>
    <circle className="ew-pu" style={{ animationDelay: '0.5s' }} cx="362" cy="92" r="66" fill="#fbbf24" opacity=".1"/>
    <path d="M362 92L406 106" stroke="#fbbf24" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-2px', '--dy': '12px', animationDelay: '0.0s' } as CSSProperties} cx="406" cy="106" r="5.5" fill="#fbbf24"/>
    <path d="M362 92L387 139" stroke="#fbbf24" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-2px', '--dy': '-1px', animationDelay: '0.1s' } as CSSProperties} cx="387" cy="139" r="5.5" fill="#fbbf24"/>
    <path d="M362 92L344 149" stroke="#fbbf24" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '3px', '--dy': '23px', animationDelay: '0.2s' } as CSSProperties} cx="344" cy="149" r="5.5" fill="#fbbf24"/>
    <path d="M362 92L321 113" stroke="#fbbf24" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-36px', '--dy': '1px', animationDelay: '0.3s' } as CSSProperties} cx="321" cy="113" r="5.5" fill="#fbbf24"/>
    <path d="M362 92L311 76" stroke="#fbbf24" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-49px', '--dy': '12px', animationDelay: '0.0s' } as CSSProperties} cx="311" cy="76" r="5.5" fill="#fbbf24"/>
    <path d="M362 92L334 39" stroke="#fbbf24" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-31px', '--dy': '47px', animationDelay: '0.1s' } as CSSProperties} cx="334" cy="39" r="5.5" fill="#fbbf24"/>
    <path d="M362 92L376 48" stroke="#fbbf24" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-58px', '--dy': '39px', animationDelay: '0.2s' } as CSSProperties} cx="376" cy="48" r="5.5" fill="#fbbf24"/>
    <path d="M362 92L409 67" stroke="#fbbf24" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-26px', '--dy': '16px', animationDelay: '0.3s' } as CSSProperties} cx="409" cy="67" r="5.5" fill="#fbbf24"/>
    <circle className="ew-pu" style={{ animationDelay: '1.0s' }} cx="246" cy="234" r="66" fill="#ff8b73" opacity=".1"/>
    <path d="M246 234L284 260" stroke="#ff8b73" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-8px', '--dy': '10px', animationDelay: '0.0s' } as CSSProperties} cx="284" cy="260" r="5.5" fill="#ff8b73"/>
    <path d="M246 234L256 286" stroke="#ff8b73" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '55px', '--dy': '-2px', animationDelay: '0.1s' } as CSSProperties} cx="256" cy="286" r="5.5" fill="#ff8b73"/>
    <path d="M246 234L212 284" stroke="#ff8b73" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '32px', '--dy': '-36px', animationDelay: '0.2s' } as CSSProperties} cx="212" cy="284" r="5.5" fill="#ff8b73"/>
    <path d="M246 234L201 242" stroke="#ff8b73" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '24px', '--dy': '-17px', animationDelay: '0.3s' } as CSSProperties} cx="201" cy="242" r="5.5" fill="#ff8b73"/>
    <path d="M246 234L202 204" stroke="#ff8b73" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-48px', '--dy': '-42px', animationDelay: '0.0s' } as CSSProperties} cx="202" cy="204" r="5.5" fill="#ff8b73"/>
    <path d="M246 234L235 175" stroke="#ff8b73" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-11px', '--dy': '29px', animationDelay: '0.1s' } as CSSProperties} cx="235" cy="175" r="5.5" fill="#ff8b73"/>
    <path d="M246 234L272 196" stroke="#ff8b73" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '46px', '--dy': '-2px', animationDelay: '0.2s' } as CSSProperties} cx="272" cy="196" r="5.5" fill="#ff8b73"/>
    <path d="M246 234L298 224" stroke="#ff8b73" strokeOpacity=".45" strokeWidth="1.5"/>
    <circle className="ew-ga" style={{ '--dx': '-47px', '--dy': '34px', animationDelay: '0.3s' } as CSSProperties} cx="298" cy="224" r="5.5" fill="#ff8b73"/>
    <rect x="96.0" y="82.0" width="44" height="44" rx="12.32" fill="#1a5165"/>
    <g transform="translate(106.12 92.12) scale(0.9900000000000001)" stroke="#a5eefc" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <circle cx="12" cy="5" r="2.2"/>
    <circle cx="5" cy="18" r="2.2"/>
    <circle cx="19" cy="18" r="2.2"/>
    <path d="M11 7l-5 9M13 7l5 9M7.5 18h9"/></g>
    <rect x="340.0" y="70.0" width="44" height="44" rx="12.32" fill="#1a5165"/>
    <g transform="translate(350.12 80.12) scale(0.9900000000000001)" stroke="#a5eefc" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none"><ellipse cx="12" cy="6" rx="7" ry="2.8"/>
    <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/></g>
    <rect x="222.0" y="210.0" width="48" height="48" rx="13.440000000000001" fill="#ff8b73"/>
    <g transform="translate(233.04 221.04) scale(1.08)" stroke="#3a120b" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="3" y="5.5" width="18" height="13" rx="2.5"/>
    <path d="M3 10h18M7 15h3"/></g>
  </>,
  // impact
  <>
    <circle className="ew-bl" style={{ animationDelay: '0.0s' }} cx="240" cy="160" r="144" fill="#ff8b73" opacity="0.09"/>
    <circle className="ew-bl" style={{ animationDelay: '0.35s' }} cx="240" cy="160" r="102" fill="#ff8b73" opacity="0.13"/>
    <circle className="ew-bl" style={{ animationDelay: '0.7s' }} cx="240" cy="160" r="62" fill="#ff8b73" opacity="0.2"/>
    <path d="M240 160L86 76" stroke="#d98d7e" strokeOpacity=".55" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round"/>
    <path className="ew-run" pathLength="100" d="M240 160L86 76" stroke="#ffb3a2" strokeWidth="3.5" style={{ animationDelay: '0.5s' }}/>
    <rect x="63.0" y="53.0" width="46" height="46" rx="12.88" fill="#1a5165"/>
    <g transform="translate(73.58 63.58) scale(1.0350000000000001)" stroke="#a5eefc" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <circle cx="12" cy="8.5" r="3.7"/>
    <path d="M5 20c.6-4 3.3-6 7-6s6.4 2 7 6"/></g>
    <text x="86" y="118.0" textAnchor="middle" className="ew-lt">Customers</text>
    <path d="M240 160L398 92" stroke="#d98d7e" strokeOpacity=".55" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round"/>
    <path className="ew-run" pathLength="100" d="M240 160L398 92" stroke="#ffb3a2" strokeWidth="3.5" style={{ animationDelay: '0.9s' }}/>
    <rect x="375.0" y="69.0" width="46" height="46" rx="12.88" fill="#1a5165"/>
    <g transform="translate(385.58 79.58) scale(1.0350000000000001)" stroke="#a5eefc" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="3" y="5.5" width="18" height="13" rx="2.5"/>
    <path d="M3 10h18M7 15h3"/></g>
    <text x="398" y="134.0" textAnchor="middle" className="ew-lt">Transactions</text>
    <path d="M240 160L372 252" stroke="#d98d7e" strokeOpacity=".55" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round"/>
    <path className="ew-run" pathLength="100" d="M240 160L372 252" stroke="#ffb3a2" strokeWidth="3.5" style={{ animationDelay: '0.7s' }}/>
    <rect x="349.0" y="229.0" width="46" height="46" rx="12.88" fill="#1a5165"/>
    <g transform="translate(359.58 239.57999999999998) scale(1.0350000000000001)" stroke="#a5eefc" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M4 8.5v-3h16v3a3.5 3.5 0 0 0 0 7v3H4v-3a3.5 3.5 0 0 0 0-7z"/></g>
    <text x="372" y="294.0" textAnchor="middle" className="ew-lt">Revenue</text>
    <path d="M240 160L94 248" stroke="#d98d7e" strokeOpacity=".55" strokeWidth="2" strokeDasharray="3 6" strokeLinecap="round"/>
    <path className="ew-run" pathLength="100" d="M240 160L94 248" stroke="#ffb3a2" strokeWidth="3.5" style={{ animationDelay: '1.1s' }}/>
    <rect x="71.0" y="225.0" width="46" height="46" rx="12.88" fill="#1a5165"/>
    <g transform="translate(81.58 235.57999999999998) scale(1.0350000000000001)" stroke="#a5eefc" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M7 18.5a4.3 4.3 0 0 1-.4-8.6 5.6 5.6 0 0 1 10.9 1.2 3.8 3.8 0 0 1-.4 7.4z"/></g>
    <text x="94" y="290.0" textAnchor="middle" className="ew-lt">Services</text>
    <rect x="208.0" y="128.0" width="64" height="64" rx="17.92" fill="#ff8b73"/>
    <g transform="translate(222.72 142.72) scale(1.4400000000000002)" stroke="#3a120b" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/>
    <path d="M3.5 9.5h17"/></g>
    <text x="240" y="215" textAnchor="middle" className="ew-lt ew-hv">Checkout</text>
  </>,
  // prediction
  <>
    <path d="M30 60H450" stroke="#2b5e71" strokeWidth="1"/>
    <path d="M30 115H450" stroke="#2b5e71" strokeWidth="1"/>
    <path d="M30 170H450" stroke="#2b5e71" strokeWidth="1"/>
    <path d="M30 225H450" stroke="#2b5e71" strokeWidth="1"/>
    <path d="M30 280H450" stroke="#2b5e71" strokeWidth="1"/>
    <path d="M30 116H450" stroke="#ff8b73" strokeWidth="2" strokeDasharray="6 6"/>
    <text x="34" y="104" textAnchor="start" className="ew-lt ew-co">Failure level</text>
    <path className="ew-bd" d="M275.0 240.3L282.0 235.8L289.0 230.2L296.0 223.2L303.0 214.9L310.0 205.3L317.0 194.5L324.0 182.8L331.0 170.2L338.0 157.2L345.0 143.9L352.0 130.7L359.0 117.8L366.0 105.5L373.0 93.9L380.0 83.2L387.0 73.4L394.0 64.6L401.0 56.5L408.0 49.1L415.0 42.2L422.0 35.6L429.0 28.9L429.0 130.1L422.0 132.2L415.0 134.2L408.0 136.5L401.0 139.3L394.0 142.8L387.0 147.0L380.0 152.2L373.0 158.3L366.0 165.3L359.0 173.0L352.0 181.3L345.0 189.9L338.0 198.6L331.0 207.0L324.0 215.0L317.0 222.1L310.0 228.3L303.0 233.3L296.0 237.0L289.0 239.4L282.0 240.4L275.0 240.3Z" fill="#fbbf24" opacity=".2"/>
    <path d="M30.0 228.0L37.0 222.5L44.0 217.3L51.0 212.7L58.0 208.8L65.0 205.8L72.0 204.0L79.0 203.2L86.0 203.5L93.0 204.9L100.0 207.0L107.0 209.8L114.0 213.0L121.0 216.4L128.0 219.8L135.0 222.9L142.0 225.7L149.0 227.9L156.0 229.6L163.0 230.7L170.0 231.2L177.0 231.4L184.0 231.3L191.0 231.2L198.0 231.0L205.0 231.1L212.0 231.5L219.0 232.4L226.0 233.7L233.0 235.5L240.0 237.6L247.0 239.5L254.0 240.8L261.0 241.4L268.0 241.3L275.0 240.3" stroke="#8be9fb" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/>
    <path className="ew-fo" pathLength="100" d="M275.0 240.3L282.0 238.1L289.0 234.8L296.0 230.1L303.0 224.1L310.0 216.8L317.0 208.3L324.0 198.9L331.0 188.6L338.0 177.9L345.0 166.9L352.0 156.0L359.0 145.4L366.0 135.4L373.0 126.1L380.0 117.7L387.0 110.2L394.0 103.7L401.0 97.9L408.0 92.8L415.0 88.2L422.0 83.9L429.0 79.5" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round"/>
    <path d="M275 40V286" stroke="#cfe6ee" strokeOpacity=".5" strokeWidth="1.5"/>
    <circle className="ew-pu" cx="275" cy="240" r="8" fill="#fff"/>
    <text x="265.0" y="306" textAnchor="middle" className="ew-lt">Today</text>
    <g className="ew-al">
    <rect x="259" y="26" width="132" height="34" rx="10" fill="#fbbf24"/>
    <text x="325" y="48" textAnchor="middle" className="ew-lt ew-dk">Early warning</text></g>
    <circle cx="387" cy="116" r="7" fill="#fbbf24"/>
  </>,
  // priority
  <>
    <g className="ew-rk" style={{ '--fy': '148px' } as CSSProperties}>
    <rect x="20" y="20" width="440" height="62" rx="16" fill="#5a3a38"/>
    <rect x="32" y="31" width="40" height="40" rx="12" fill="#ff8b73" opacity="1"/>
    <g transform="translate(41.0 40.0) scale(0.9166666666666666)" stroke="#3a120b" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="3" y="5.5" width="18" height="13" rx="2.5"/>
    <path d="M3 10h18M7 15h3"/></g>
    <text x="86" y="57" textAnchor="start" className="ew-lt ew-lg">Checkout</text>
    <rect x="262" y="47" width="96" height="8" rx="4" fill="#fff" opacity=".12"/>
    <rect x="262" y="47" width="96" height="8" rx="4" fill="#ff8b73"/>
    <text x="444" y="57" textAnchor="end" className="ew-lt" style={{ fill: '#ff8b73' }}>Critical</text></g>
    <g className="ew-rk" style={{ '--fy': '-74px' } as CSSProperties}>
    <rect x="20" y="94" width="440" height="62" rx="16" fill="#184b5e"/>
    <rect x="32" y="105" width="40" height="40" rx="12" fill="#fbbf24" opacity="0.2"/>
    <g transform="translate(41.0 114.0) scale(0.9166666666666666)" stroke="#fbbf24" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <circle cx="12" cy="5" r="2.2"/>
    <circle cx="5" cy="18" r="2.2"/>
    <circle cx="19" cy="18" r="2.2"/>
    <path d="M11 7l-5 9M13 7l5 9M7.5 18h9"/></g>
    <text x="86" y="131" textAnchor="start" className="ew-lt ew-lg">Edge network</text>
    <rect x="262" y="121" width="96" height="8" rx="4" fill="#fff" opacity=".12"/>
    <rect x="262" y="121" width="68" height="8" rx="4" fill="#fbbf24"/>
    <text x="444" y="131" textAnchor="end" className="ew-lt" style={{ fill: '#fbbf24' }}>High</text></g>
    <g className="ew-rk" style={{ '--fy': '74px' } as CSSProperties}>
    <rect x="20" y="168" width="440" height="62" rx="16" fill="#184b5e"/>
    <rect x="32" y="179" width="40" height="40" rx="12" fill="#8be9fb" opacity="0.2"/>
    <g transform="translate(41.0 188.0) scale(0.9166666666666666)" stroke="#8be9fb" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none"><ellipse cx="12" cy="6" rx="7" ry="2.8"/>
    <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/></g>
    <text x="86" y="205" textAnchor="start" className="ew-lt ew-lg">Orders database</text>
    <rect x="262" y="195" width="96" height="8" rx="4" fill="#fff" opacity=".12"/>
    <rect x="262" y="195" width="44" height="8" rx="4" fill="#8be9fb"/>
    <text x="444" y="205" textAnchor="end" className="ew-lt" style={{ fill: '#8be9fb' }}>Medium</text></g>
    <g className="ew-rk" style={{ '--fy': '-148px' } as CSSProperties}>
    <rect x="20" y="242" width="440" height="62" rx="16" fill="#184b5e"/>
    <rect x="32" y="253" width="40" height="40" rx="12" fill="#7fa3b3" opacity="0.2"/>
    <g transform="translate(41.0 262.0) scale(0.9166666666666666)" stroke="#7fa3b3" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <rect x="4" y="4" width="16" height="6.5" rx="1.8"/>
    <rect x="4" y="13.5" width="16" height="6.5" rx="1.8"/>
    <path d="M8 7.3v.1M8 16.8v.1"/></g>
    <text x="86" y="279" textAnchor="start" className="ew-lt ew-lg">Test server</text>
    <rect x="262" y="269" width="96" height="8" rx="4" fill="#fff" opacity=".12"/>
    <rect x="262" y="269" width="18" height="8" rx="4" fill="#7fa3b3"/>
    <text x="444" y="279" textAnchor="end" className="ew-lt" style={{ fill: '#7fa3b3' }}>Low</text></g>
  </>
];

export default function WorkflowPicture({ step }: { step: number }) {
  return <svg className="ew-picture" viewBox="0 0 480 320" fill="none" aria-hidden="true">{pictures[step]}</svg>;
}
