// Animated RecodeIT hero illustration (inline SVG). Ids are prefixed with `rch-`
// so they never clash with anything else on the page.
export const RECODEIT_HERO_SVG = `<svg viewBox="40 96 2010 1546" role="img" aria-label="RecodeIT analysing a COBOL file, masking data, and producing a dependency map, auto documentation, COBOL to Java or C++ conversion, and performance insights" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="rch-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a2a36"/><stop offset=".55" stop-color="#072230"/><stop offset="1" stop-color="#06303c"/></linearGradient>
    <radialGradient id="rch-glowbg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0e5263" stop-opacity=".55"/><stop offset="1" stop-color="#0e5263" stop-opacity="0"/></radialGradient>
    <radialGradient id="rch-halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#22d3ee" stop-opacity=".35"/><stop offset=".6" stop-color="#22d3ee" stop-opacity=".08"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>
    <pattern id="rch-dots" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="22" cy="22" r="2" fill="#7fb6c4" fill-opacity=".10"/></pattern>
    <linearGradient id="rch-card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f4250" stop-opacity=".9"/><stop offset="1" stop-color="#0a2f3b" stop-opacity=".9"/></linearGradient>
    <linearGradient id="rch-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d3a48"/><stop offset="1" stop-color="#0a2e3a"/></linearGradient>
    <linearGradient id="rch-scanG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22d3ee" stop-opacity="0"/><stop offset=".5" stop-color="#22d3ee" stop-opacity=".18"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></linearGradient>
    <filter id="rch-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="rch-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>
    <clipPath id="rch-winClip"><rect x="58" y="358" width="740" height="1040" rx="0"/></clipPath>
    <!-- connector paths (reused by the flowing pulses and particles) -->
    <path id="rch-i1" d="M798 740 C 866 740, 872 849, 944 849"/>
    <path id="rch-i2" d="M798 1000 C 866 1000, 872 887, 944 887"/>
    <path id="rch-o1" d="M1180 833 C 1246 793, 1238 280, 1302 280"/>
    <path id="rch-o2" d="M1186 853 C 1250 837, 1238 660, 1302 660"/>
    <path id="rch-o3" d="M1186 885 C 1250 901, 1238 1040, 1302 1040"/>
    <path id="rch-o4" d="M1180 905 C 1246 945, 1238 1420, 1302 1420"/>
  </defs>

  <!-- connectors: glowing base lines -->
  <g class="base" fill="none" stroke="#22d3ee" stroke-width="6" stroke-linecap="round" filter="url(#rch-glow)" opacity=".9">
    <use href="#rch-i1"/><use href="#rch-i2"/><use href="#rch-o1"/><use href="#rch-o2"/><use href="#rch-o3"/><use href="#rch-o4"/>
  </g>
  <!-- connectors: light pulses travelling along them -->
  <g fill="none" stroke="#d9fbff" stroke-width="6" stroke-linecap="round">
    <use href="#rch-i1" class="flow"/><use href="#rch-i2" class="flow d2"/>
    <use href="#rch-o1" class="flow d1"/><use href="#rch-o2" class="flow d2"/><use href="#rch-o3" class="flow d3"/><use href="#rch-o4" class="flow"/>
  </g>
  <!-- highlight copies (shown on hover/focus) -->
  <g class="hlp" fill="none" stroke="#eafdff" stroke-width="9" stroke-linecap="round" filter="url(#rch-glow)">
    <use href="#rch-i1" data-h="src"/><use href="#rch-i2" data-h="src"/>
    <use href="#rch-o1" data-h="c0"/><use href="#rch-o2" data-h="c1"/><use href="#rch-o3" data-h="c2"/><use href="#rch-o4" data-h="c3"/>
  </g>
  <!-- particles -->
  <g fill="#e6fdff" filter="url(#rch-glow)">
    <circle r="7"><animateMotion dur="2.4s" begin="0s" repeatCount="indefinite"><mpath href="#rch-i1"/></animateMotion></circle>
    <circle r="7"><animateMotion dur="2.4s" begin="-1.2s" repeatCount="indefinite"><mpath href="#rch-i2"/></animateMotion></circle>
    <circle r="6"><animateMotion dur="2.8s" begin="-0.3s" repeatCount="indefinite"><mpath href="#rch-o1"/></animateMotion></circle>
    <circle r="6"><animateMotion dur="2.8s" begin="-1.0s" repeatCount="indefinite"><mpath href="#rch-o2"/></animateMotion></circle>
    <circle r="6"><animateMotion dur="2.8s" begin="-1.7s" repeatCount="indefinite"><mpath href="#rch-o3"/></animateMotion></circle>
    <circle r="6"><animateMotion dur="2.8s" begin="-2.4s" repeatCount="indefinite"><mpath href="#rch-o4"/></animateMotion></circle>
  </g>
  <!-- end points on the cards -->
  <g fill="#22d3ee" filter="url(#rch-glow)"><circle cx="1302" cy="280" r="10"/><circle cx="1302" cy="660" r="10"/><circle cx="1302" cy="1040" r="10"/><circle cx="1302" cy="1420" r="10"/></g>

  <!-- ===== COBOL file window ===== -->
  <rect x="58" y="250" width="740" height="1240" rx="34" fill="#22d3ee" opacity=".25" filter="url(#rch-blur)"/>
  <rect x="58" y="250" width="740" height="1240" rx="34" fill="url(#rch-win)" stroke="#22d3ee" stroke-opacity=".7" stroke-width="4"/>
  <line x1="60" y1="358" x2="796" y2="358" stroke="#22d3ee" stroke-opacity=".35" stroke-width="3"/>
  <g fill="#5d7f8c"><circle cx="106" cy="305" r="10"/><circle cx="141" cy="305" r="10"/><circle cx="176" cy="305" r="10"/></g>
  <text x="220" y="320" font-family="Manrope" font-weight="800" font-size="42" fill="#f3fafc">PAYROLL.cbl</text>
  <rect x="588" y="277" width="170" height="56" rx="28" fill="#e3ae4a" fill-opacity=".14" stroke="#e3ae4a" stroke-width="3"/>
  <text x="673" y="317" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="33" letter-spacing="3" fill="#f2c14e">COBOL</text>

  <g clip-path="url(#rch-winClip)">
    <!-- highlighted line -->
    <rect class="hl" x="60" y="1000" width="736" height="72" fill="#11566a" fill-opacity=".75"/>
    <rect x="58" y="1000" width="8" height="72" fill="#22d3ee" filter="url(#rch-glow)"/>
    <!-- scan line -->
    <rect class="scan" x="60" y="238" width="736" height="120" fill="url(#rch-scanG)"/>
  </g>
  <g class="rch-mono" font-family="JetBrains Mono" font-weight="600" font-size="44" fill="#e3f7fb" xml:space="preserve">
    <text x="100" y="448"><tspan fill="#3fd8c3">IDENTIFICATION DIVISION.</tspan></text>
    <text x="100" y="534"><tspan fill="#3fd8c3">PROGRAM-ID.</tspan> PAYROLL.</text>
    <text x="100" y="620"><tspan fill="#3fd8c3">DATA DIVISION.</tspan></text>
    <text x="100" y="706">01 WS-EMP-REC.</text>
    <text x="153" y="792">05 GROSS <tspan fill="#3fd8c3">PIC</tspan> 9(7).</text>
    <text x="153" y="878">05 TAX   <tspan fill="#3fd8c3">PIC</tspan> 9(5).</text>
    <text x="100" y="964"><tspan fill="#3fd8c3">PROCEDURE DIVISION.</tspan></text>
    <text x="160" y="1050"><tspan fill="#3fd8c3">PERFORM</tspan> CALC-TAX</text>
    <text x="153" y="1136"><tspan fill="#3fd8c3">CALL</tspan> <tspan fill="#f7d774">'TAXRTN'</tspan></text>
    <text x="153" y="1222"><tspan fill="#3fd8c3">MOVE</tspan> TAX <tspan fill="#3fd8c3">TO</tspan> WS-OUT</text>
    <text x="153" y="1308"><tspan fill="#3fd8c3">STOP RUN.</tspan></text>
  </g>
  <rect class="caret" x="404" y="1270" width="22" height="46" fill="#22d3ee"/>
  <!-- status bar -->
  <line x1="60" y1="1398" x2="796" y2="1398" stroke="#22d3ee" stroke-opacity=".25" stroke-width="3"/>
  <circle class="breathe" cx="104" cy="1446" r="10" fill="#22d3ee"/>
  <text x="130" y="1458" font-family="Manrope" font-weight="700" font-size="32" fill="#9fc3cf">Analyzing · 3 dependencies found</text>

  <!-- ===== RecodeIT core ===== -->
  <text x="1060" y="571" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="66" fill="#f3fafc">RecodeIT</text>
  <circle class="breathe" cx="1060" cy="869" r="215" fill="url(#rch-halo)"/>
  <circle cx="1060" cy="869" r="148" fill="none" stroke="#22d3ee" stroke-opacity=".28" stroke-width="3"/>
  <circle class="spin" cx="1060" cy="869" r="172" fill="none" stroke="#22d3ee" stroke-opacity=".3" stroke-width="2.5" stroke-dasharray="3 16" stroke-linecap="round"/>
  <circle class="spin rev" cx="1060" cy="869" r="190" fill="none" stroke="#22d3ee" stroke-opacity=".14" stroke-width="2" stroke-dasharray="60 40"/>
  <polygon class="hexglow" points="1060,747 1165.7,808 1165.7,930 1060,991 954.3,930 954.3,808" fill="none" stroke="#22d3ee" stroke-width="16" filter="url(#rch-blur)"/>
  <polygon points="1060,747 1165.7,808 1165.7,930 1060,991 954.3,930 954.3,808" fill="#05303d" stroke="#22d3ee" stroke-width="7" stroke-linejoin="round"/>
  <path d="M1060 813 L1104 830 V871 C1104 897 1086 917 1060 927 C1034 917 1016 897 1016 871 V830 Z" fill="none" stroke="#f3fafc" stroke-width="7" stroke-linejoin="round"/>
  <g stroke="#22d3ee" stroke-width="7" stroke-linecap="round"><line x1="1040" y1="855" x2="1080" y2="855"/><line x1="1040" y1="873" x2="1080" y2="873"/><line x1="1046" y1="891" x2="1074" y2="891"/></g>

  <!-- Data masked -->
  <rect class="lockp" x="862" y="1145" width="395" height="96" rx="28" fill="#04161d" stroke="#2dd4bf" stroke-width="3"/>
  <g fill="none" stroke="#2dd4bf" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="898" y="1187" width="34" height="28" rx="6"/><path d="M905 1187 v-9 a10 10 0 0 1 20 0 v9"/></g>
  <text x="954" y="1207" font-family="Manrope" font-weight="800" font-size="40" fill="#f3fafc">Data masked</text>
  <!-- Human review -->
  <line x1="1059" y1="1241" x2="1059" y2="1269" stroke="#2dd4bf" stroke-opacity=".5" stroke-width="3" stroke-dasharray="6 6"/>
  <rect x="862" y="1269" width="395" height="96" rx="28" fill="#04161d" stroke="#2dd4bf" stroke-opacity=".7" stroke-width="3"/>
  <g fill="none" stroke="#2dd4bf" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="915" cy="1305" r="10"/><path d="M896 1336 c3-12 11-17 19-17 s16 5 19 17"/></g>
  <text x="954" y="1331" font-family="Manrope" font-weight="800" font-size="40" fill="#f3fafc">Human review</text>

  <!-- ===== result cards ===== -->
  <g>
    <rect class="cglow"    x="1302" y="130" width="733" height="300" rx="34" fill="none" stroke="#22d3ee" stroke-width="10" filter="url(#rch-blur)"/>
    <rect class="cglow c2" x="1302" y="510" width="733" height="300" rx="34" fill="none" stroke="#22d3ee" stroke-width="10" filter="url(#rch-blur)"/>
    <rect class="cglow c3" x="1302" y="890" width="733" height="300" rx="34" fill="none" stroke="#22d3ee" stroke-width="10" filter="url(#rch-blur)"/>
    <rect class="cglow c4" x="1302" y="1270" width="733" height="300" rx="34" fill="none" stroke="#22d3ee" stroke-width="10" filter="url(#rch-blur)"/>
  </g>
  <g fill="url(#rch-card)" stroke="#22d3ee" stroke-opacity=".6" stroke-width="4">
    <rect x="1302" y="130" width="733" height="300" rx="34"/>
    <rect x="1302" y="510" width="733" height="300" rx="34"/>
    <rect x="1302" y="890" width="733" height="300" rx="34"/>
    <rect x="1302" y="1270" width="733" height="300" rx="34"/>
  </g>
  <!-- icon tiles -->
  <g fill="#0f5059" stroke="#2dd4bf" stroke-opacity=".45" stroke-width="3">
    <rect x="1342" y="224" width="112" height="112" rx="24"/>
    <rect x="1342" y="604" width="112" height="112" rx="24"/>
    <rect x="1342" y="1364" width="112" height="112" rx="24"/>
  </g>
  <!-- share icon -->
  <g fill="none" stroke="#5eead4" stroke-width="7" stroke-linecap="round"><circle cx="1374" cy="280" r="11"/><circle cx="1420" cy="256" r="11"/><circle cx="1420" cy="304" r="11"/><path d="M1384 274 L1410 261 M1384 286 L1410 299"/></g>
  <!-- doc icon -->
  <g fill="none" stroke="#5eead4" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M1380 633 H1408 L1422 647 V689 H1380 Z"/><path d="M1393 659 H1409 M1393 674 H1409"/></g>
  <!-- chart icon -->
  <g fill="none" stroke="#5eead4" stroke-width="7" stroke-linecap="round"><path d="M1376 1443 H1422 M1384 1431 V1413 M1398 1431 V1401 M1412 1431 V1417"/></g>
  <g font-family="Manrope" font-weight="800" font-size="54" fill="#f3fafc">
    <text x="1490" y="234">Dependency</text><text x="1490" y="296">map</text>
    <text x="1490" y="614">Auto</text><text x="1490" y="676">documentation</text>
    <text x="1490" y="1374">Performance</text><text x="1490" y="1436">insights</text>
  </g>
  <g font-family="Manrope" font-weight="600" font-size="38" fill="#9fc3cf">
    <text x="1490" y="352">Programs &amp; data links</text>
    <text x="1490" y="732">In plain language</text>
    <text x="1335" y="1132">or upgrade on the mainframe</text>
    <text x="1490" y="1492">Job logs, CPU &amp; DB calls</text>
  </g>
  <!-- COBOL -> Java / C++ -->
  <rect x="1335" y="962" width="202" height="82" rx="16" fill="#e3ae4a" fill-opacity=".16" stroke="#e3ae4a" stroke-width="4"/>
  <text x="1436" y="1018" text-anchor="middle" font-family="Manrope" font-weight="800" font-size="44" fill="#f2c14e">COBOL</text>
  <path class="arw" d="M1560 1003 H1606" stroke="#22d3ee" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M1596 991 L1612 1003 L1596 1015" stroke="#22d3ee" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <g fill="#22d3ee" fill-opacity=".1" stroke="#2dd4bf" stroke-opacity=".7" stroke-width="4">
    <rect x="1638" y="962" width="150" height="82" rx="16"/><rect x="1808" y="962" width="140" height="82" rx="16"/>
  </g>
  <g font-family="Manrope" font-weight="800" font-size="44" text-anchor="middle"><text x="1713" y="1018" fill="#5eead4">Java</text><text x="1878" y="1018" fill="#38d5f5">C++</text></g>
  <!-- bars -->
  <g>
    <rect class="bar" x="1880" y="1378" width="22" height="40" rx="3" fill="#0e7490"/>
    <rect class="bar" x="1910" y="1364" width="22" height="54" rx="3" fill="#2dd4bf"/>
    <rect class="bar" x="1940" y="1334" width="22" height="84" rx="3" fill="#facc15"/>
    <rect class="bar" x="1970" y="1368" width="22" height="50" rx="3" fill="#14b8a6"/>
  </g>
</svg>`;
