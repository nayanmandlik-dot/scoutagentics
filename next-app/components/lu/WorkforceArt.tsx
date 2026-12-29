import type { ReactNode } from 'react';

/** The three animated drawings of the Agent Studio campaign page. Their styles and motion are in public/lu/css/agentic-ai-workforce.css. */
const Art = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 320 120" aria-hidden="true" focusable="false">{children}</svg>;

/** Role, model and tools come together in one agent. */
export const BuildArt = () => (
  <Art>
    <path className="aw-wire" d="M90 28 H119 Q130 28 130 40 V60 H153 M90 60 H153 M90 92 H119 Q130 92 130 80 V60" />
    <path className="aw-flow aw-build-flow" d="M90 28 H119 Q130 28 130 40 V60 H153 M90 60 H153 M90 92 H119 Q130 92 130 80 V60" pathLength="1" />
    <g className="aw-module aw-module-one"><rect className="aw-tile" x="22" y="16" width="68" height="24" rx="5" /><path className="aw-icon" d="M32 24 H41 M32 29 H38 M32 34 H41" /><text className="aw-label" x="48" y="32">Role</text></g>
    <g className="aw-module aw-module-two"><rect className="aw-tile" x="22" y="48" width="68" height="24" rx="5" /><path className="aw-icon" d="M32 56 L37 53 L42 56 V63 L37 66 L32 63 Z" /><text className="aw-label" x="48" y="64">Model</text></g>
    <g className="aw-module aw-module-three"><rect className="aw-tile" x="22" y="80" width="68" height="24" rx="5" /><path className="aw-icon" d="M32 88 H42 M35 85 V91 M32 96 H42 M39 93 V99" /><text className="aw-label" x="48" y="96">Tools</text></g>
    <g className="aw-built-agent"><rect className="aw-tile aw-tile-active" x="153" y="32" width="64" height="56" rx="10" /><path className="aw-icon" d="M185 46 V40 M172 51 H198 V70 H172 Z M180 77 H190 M167 57 V64 M203 57 V64" /><circle className="aw-eye" cx="179" cy="59" r="2" /><circle className="aw-eye" cx="191" cy="59" r="2" /></g>
    <path className="aw-wire" d="M217 60 H258" />
    <path className="aw-flow aw-build-output" d="M217 60 H258" pathLength="1" />
    <g className="aw-build-ready"><circle className="aw-tile" cx="274" cy="60" r="16" /><path className="aw-icon" d="M267 60 L272 65 L281 55" /></g>
  </Art>
);

/** An agent passes policy checks, then a person approves it. */
export const GovernArt = () => (
  <Art>
    <path className="aw-wire" d="M54 60 H103 M217 60 H266" />
    <circle className="aw-tile" cx="38" cy="60" r="16" /><rect className="aw-icon" x="29" y="55" width="18" height="13" rx="3" /><path className="aw-icon" d="M38 55 V49 M34 61 H34.1 M42 61 H42.1" />
    <rect className="aw-tile" x="103" y="14" width="114" height="92" rx="7" />
    <path className="aw-wire" d="M103 34 H217" />
    <circle className="aw-eye" cx="114" cy="24" r="2" /><text className="aw-label" x="124" y="28">Policy checks</text>
    <path className="aw-policy-line" d="M132 49 H201 M132 69 H190 M132 89 H197" />
    <path className="aw-icon aw-policy-check aw-check-one" d="M113 48 L118 53 L125 44" pathLength="1" />
    <path className="aw-icon aw-policy-check aw-check-two" d="M113 68 L118 73 L125 64" pathLength="1" />
    <path className="aw-icon aw-policy-check aw-check-three" d="M113 88 L118 93 L125 84" pathLength="1" />
    <path className="aw-scan" d="M108 40 H212" />
    <g className="aw-approved"><circle className="aw-tile aw-tile-active" cx="282" cy="60" r="18" /><circle className="aw-icon" cx="282" cy="55" r="4" /><path className="aw-icon" d="M273 69 C273 61 291 61 291 69" /><circle className="aw-approval-dot" cx="296" cy="46" r="7" /><path className="aw-approval-tick" d="M293 46 L295 48 L299 44" /></g>
  </Art>
);

/** One deployed agent exchanges work with apps, data and the team. */
export const ConnectArt = () => (
  <Art>
    <path className="aw-wire" d="M84 60 H131 Q151 60 151 40 V24 H240 M84 60 H240 M84 60 H131 Q151 60 151 80 V96 H240" />
    <path className="aw-flow aw-route-one" d="M84 60 H131 Q151 60 151 40 V24 H240" pathLength="1" />
    <path className="aw-flow aw-route-two" d="M84 60 H240" pathLength="1" />
    <path className="aw-flow aw-route-three" d="M84 60 H131 Q151 60 151 80 V96 H240" pathLength="1" />
    <circle className="aw-agent-halo" cx="60" cy="60" r="31" />
    <rect className="aw-tile aw-tile-active" x="36" y="36" width="48" height="48" rx="12" />
    <rect className="aw-icon" x="45" y="51" width="30" height="22" rx="5" /><path className="aw-icon" d="M60 51 V44 M54 67 H66" /><circle className="aw-eye" cx="53" cy="59" r="2" /><circle className="aw-eye" cx="67" cy="59" r="2" />
    <g className="aw-endpoint aw-endpoint-one"><rect className="aw-tile" x="240" y="10" width="60" height="28" rx="5" /><path className="aw-icon" d="M248 19 H258 V29 H248 Z M248 22 H258" /><text className="aw-label" x="264" y="28">Apps</text></g>
    <g className="aw-endpoint aw-endpoint-two"><rect className="aw-tile" x="240" y="46" width="60" height="28" rx="5" /><ellipse className="aw-icon" cx="253" cy="55" rx="6" ry="3" /><path className="aw-icon" d="M247 55 V64 C247 68 259 68 259 64 V55 M247 60 C247 64 259 64 259 60" /><text className="aw-label" x="264" y="64">Data</text></g>
    <g className="aw-endpoint aw-endpoint-three"><rect className="aw-tile" x="240" y="82" width="60" height="28" rx="5" /><circle className="aw-icon" cx="253" cy="91" r="3" /><path className="aw-icon" d="M247 102 C247 94 259 94 259 102" /><text className="aw-label" x="264" y="100">Team</text></g>
  </Art>
);
