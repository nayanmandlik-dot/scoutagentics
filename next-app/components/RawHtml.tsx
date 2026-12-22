import { createElement, Fragment, type ReactNode } from 'react';
import { parseFragment, serialize, type DefaultTreeAdapterMap } from 'parse5';

type Node = DefaultTreeAdapterMap['childNode'];

const RENAME: Record<string, string> = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', srcset: 'srcSet', colspan: 'colSpan', rowspan: 'rowSpan', crossorigin: 'crossOrigin', fetchpriority: 'fetchPriority', frameborder: 'frameBorder', allowfullscreen: 'allowFullScreen', readonly: 'readOnly', maxlength: 'maxLength', datetime: 'dateTime', referrerpolicy: 'referrerPolicy' };
const VOID = new Set(['area', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

function styleObject(css: string) {
  const out: Record<string, string> = {};
  for (const decl of css.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const key = decl.slice(0, i).trim();
    if (key) out[key.startsWith('--') ? key : key.toLowerCase().replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = decl.slice(i + 1).trim();
  }
  return out;
}

function toReact(node: Node, key: number): ReactNode {
  if (node.nodeName === '#text') return 'value' in node ? node.value : null;
  if (!('tagName' in node)) return null;
  const props: Record<string, unknown> = { key };
  for (const { name, value } of node.attrs) {
    if (/^on/i.test(name)) continue;
    props[name === 'style' ? 'style' : RENAME[name] ?? name] = name === 'style' ? styleObject(value) : value;
  }
  if (!VOID.has(node.tagName)) props.dangerouslySetInnerHTML = { __html: serialize(node as DefaultTreeAdapterMap['parentNode']) };
  return createElement(node.tagName, props);
}

/**
 * Renders stored HTML without adding a wrapper element: each top-level element becomes a
 * real element whose children are set as HTML. Keeps CSS sibling and child selectors intact.
 */
export default function RawHtml({ html }: { html: string }) {
  if (!html) return null;
  return <Fragment>{parseFragment(html).childNodes.map((n, i) => toReact(n, i))}</Fragment>;
}
