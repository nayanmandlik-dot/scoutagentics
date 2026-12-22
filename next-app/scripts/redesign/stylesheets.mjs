// Prepares the original stylesheets for the new layout: colours stay exactly as they were, only the old
// header and mobile menu rules go (the new header replaces them).
import postcss from 'postcss';

const DEAD = /^(nav\b|\.navbar|\.nav-link|\.dropdown-m|\.mega-|\.offcanvas|\.pf-(panel|card|item|list|links|core)|\.sol-(panel|card|stat|links|core))/;

export function withoutOldHeader(css) {
  const root = postcss.parse(css);
  root.walkRules((rule) => {
    if (rule.parent.type === 'atrule' && /keyframes/.test(rule.parent.name)) return;
    if (rule.selectors.every((s) => DEAD.test(s.trim()))) rule.remove();
  });
  return root.toString();
}
