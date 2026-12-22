// HTML (parse5 tree) -> JSX source. Used once by the migration scripts.
import crypto from 'node:crypto';
import { parse, serialize, serializeOuter } from 'parse5';

export { parse, serialize, serializeOuter };

const HOSTS = new Set(['www.scoutagentics.com', 'scoutagentics.com']);
const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const NO_WS = new Set('table thead tbody tfoot tr colgroup select'.split(' '));
const BOOL = new Set('disabled checked required readonly multiple selected autofocus autoplay muted loop controls playsinline allowfullscreen novalidate hidden open defer async itemscope reversed nomodule'.split(' '));
const RENAME = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', colspan: 'colSpan', rowspan: 'rowSpan', readonly: 'readOnly',
  maxlength: 'maxLength', minlength: 'minLength', autocomplete: 'autoComplete', autofocus: 'autoFocus', autoplay: 'autoPlay',
  playsinline: 'playsInline', allowfullscreen: 'allowFullScreen', novalidate: 'noValidate', frameborder: 'frameBorder',
  crossorigin: 'crossOrigin', srcset: 'srcSet', fetchpriority: 'fetchPriority', referrerpolicy: 'referrerPolicy',
  datetime: 'dateTime', accesskey: 'accessKey', enctype: 'encType', itemscope: 'itemScope', itemtype: 'itemType',
  itemprop: 'itemProp', contenteditable: 'contentEditable', spellcheck: 'spellCheck', charset: 'charSet',
  'http-equiv': 'httpEquiv', marginwidth: 'marginWidth', marginheight: 'marginHeight', cellpadding: 'cellPadding',
  cellspacing: 'cellSpacing', usemap: 'useMap', inputmode: 'inputMode', 'accept-charset': 'acceptCharset',
  'xlink:href': 'xlinkHref', 'xmlns:xlink': 'xmlnsXlink', 'xml:space': 'xmlSpace', 'xml:lang': 'xmlLang',
};
const SVG_HYPHEN = /^(stroke|fill|stop|clip|font|text|marker|letter|word|dominant|alignment|shape|color|flood|lighting|vector|paint|pointer|baseline|image|enable|glyph|overline|underline|strikethrough)-/;
const NUMERIC = new Set(['start', 'tabIndex', 'colSpan', 'rowSpan', 'maxLength', 'minLength', 'aria-colspan', 'aria-rowspan', 'aria-level', 'aria-valuemin', 'aria-valuemax', 'aria-valuenow']);
const URL_ATTRS = new Set(['href', 'src', 'poster', 'action', 'data-src', 'xlink:href']);

const hoisted = (n) => n?.tagName === 'title' || n?.tagName === 'meta' || (n?.tagName === 'link' && !/stylesheet/.test(n.attrs.find((a) => a.name === 'rel')?.value || ''));
function besideHoisted(node) {
  const siblings = node.parentNode.childNodes;
  const at = siblings.indexOf(node);
  const near = (step) => {
    for (let i = at + step; siblings[i]; i += step)
      if (siblings[i].tagName || (siblings[i].nodeName === '#text' && siblings[i].value.trim())) return siblings[i];
    return null;
  };
  return hoisted(near(-1)) || hoisted(near(1));
}

export const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;
export const kids = (node) => (node.tagName === 'template' ? node.content.childNodes : node.childNodes) || [];
export function* walk(node) {
  yield node;
  for (const child of kids(node)) yield* walk(child);
}
export const find = (node, test) => {
  for (const n of walk(node)) if (n.tagName && test(n)) return n;
};
export const byId = (node, id) => find(node, (n) => attr(n, 'id') === id);
export const hasClass = (node, cls) => (attr(node, 'class') || '').split(/\s+/).includes(cls);
export const byClass = (node, cls) => find(node, (n) => hasClass(n, cls));
export const allByClass = (node, cls) => [...walk(node)].filter((n) => n.tagName && hasClass(n, cls));
export const textOf = (node) => [...walk(node)].filter((n) => n.nodeName === '#text').map((n) => n.value).join('').trim();

/** Resolve a URL against the page it appeared on; same-site URLs become root-relative. */
export function localUrl(value, base) {
  const v = value.trim();
  if (!v || /^(#|data:|mailto:|tel:|javascript:|\{)/i.test(v)) return value;
  let url;
  try { url = new URL(v, base); } catch { return value; }
  const legacyMedia = url.hostname === 'blog.scoutagentics.com' && url.pathname.startsWith('/wp-content/');
  if (legacyMedia) return `/blog${url.pathname}${url.search}`;
  if (!HOSTS.has(url.hostname)) return value;
  return url.pathname + url.search + url.hash;
}
export const localSrcset = (v, base) => v.split(',').map((part) => {
  const [u, ...rest] = part.trim().split(/\s+/);
  return u ? [localUrl(u, base), ...rest].join(' ') : '';
}).filter(Boolean).join(', ');
export const localCssUrls = (css, base) => css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (_, q, u) => `url(${q}${localUrl(u, base)}${q})`);

/** Rewrite URL attributes in place (canonical, og: and JSON-LD keep absolute URLs). */
export function localizeTree(root, base) {
  for (const node of walk(root)) {
    if (!node.tagName) continue;
    const rel = attr(node, 'rel');
    for (const a of node.attrs) {
      const name = a.prefix ? `${a.prefix}:${a.name}` : a.name;
      if (URL_ATTRS.has(name) && !(node.tagName === 'link' && /canonical|alternate|shortlink/.test(rel || ''))) a.value = localUrl(a.value, base);
      else if (name === 'srcset') a.value = localSrcset(a.value, base);
      else if (name === 'style') a.value = localCssUrls(a.value, base);
    }
  }
}

function styleObject(css) {
  const out = {};
  for (const decl of css.match(/(?:[^;("']|\([^)]*\)|"[^"]*"|'[^']*')+/g) || []) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    let key = decl.slice(0, i).trim();
    const value = decl.slice(i + 1).trim();
    if (!key || !value) continue;
    if (!key.startsWith('--')) key = key.toLowerCase().replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[key] = value;
  }
  return out;
}

const literal = (s) => JSON.stringify(s).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const attrValue = (v) => (/["\\{}\n\r&<>]/.test(v) ? `{${literal(v)}}` : `"${v}"`);

function attrsToJsx(node) {
  const out = [];
  const tag = node.tagName;
  const seen = new Set();
  for (const a of node.attrs) {
    let name = a.prefix ? `${a.prefix}:${a.name}` : a.name;
    let value = a.value;
    if (!/^[A-Za-z_][-\w:.]*$/.test(name)) continue;
    if (/^on[a-z]+$/i.test(name)) name = `data-lx-${name.toLowerCase()}`; // restored by <LegacyRuntime>
    else if (name === 'href' && /^\s*javascript:/i.test(value)) name = 'data-lx-href';
    else if (name === 'style') {
      const style = styleObject(value);
      const cast = Object.keys(style).some((k) => k.startsWith('--')) ? ' as React.CSSProperties' : '';
      out.push(`style={${JSON.stringify(style)}${cast}}`);
      continue;
    } else if (name === 'value' && (tag === 'input' || tag === 'textarea')) {
      if (!/^(hidden|submit|button|checkbox|radio|reset)$/.test(attr(node, 'type') || '')) name = 'defaultValue';
    } else if (name === 'checked') name = 'defaultChecked';
    else if (name === 'selected' && tag === 'option') continue;
    else name = RENAME[name] || (SVG_HYPHEN.test(name) ? name.replace(/-([a-z])/g, (_, c) => c.toUpperCase()) : name);
    if (seen.has(name)) continue;
    seen.add(name);
    if (BOOL.has(a.name) || name === 'defaultChecked') out.push(`${name}={true}`);
    else if (NUMERIC.has(name) && /^-?\d+$/.test(value)) out.push(`${name}={${value}}`);
    else if ((name === 'target' && !/^(a|area|base|form)$/.test(tag)) || name === 'aria-colspan') out.push(`{...({ ${literal(name)}: ${literal(value)} } as object)}`);
    else if (name === 'alt' && !/^(img|input|area)$/.test(tag)) out.push(`{...{ alt: ${literal(value)} }}`); // quirk kept from the source
    else out.push(`${name}=${attrValue(value)}`);
  }
  if (tag === 'select') {
    const selected = find(node, (n) => n.tagName === 'option' && attr(n, 'selected') !== undefined);
    if (selected) out.push(`defaultValue=${attrValue(attr(selected, 'value') ?? textOf(selected))}`);
  }
  return out.length ? ` ${out.join(' ')}` : '';
}

/**
 * Emit JSX for a node. `ctx.replace(node)` may return JSX to substitute;
 * `ctx.shared(node, jsx)` may return a component reference for repeated markup.
 */
export function emit(node, ctx, depth = 0, parentTag = '', pre = false) {
  const pad = '  '.repeat(Math.min(depth, 12));
  if (node.nodeName === '#comment' || node.nodeName === '#documentType') return '';
  if (node.nodeName === '#text') {
    let text = node.value;
    if (!pre) text = text.replace(/[ \t\n\r\f]+/g, ' ');
    if (!text || (NO_WS.has(parentTag) && !text.trim())) return '';
    // React moves these tags into <head>; whitespace left beside them would merge and break hydration.
    if (!text.trim() && node.parentNode && besideHoisted(node)) return '';
    const safe = !pre && text === text.trim() && !/[{}<>&'"\\\u00a0\u2028\u2029]/.test(text);
    return `${pad}${safe ? text : `{${literal(text)}}`}\n`;
  }
  const replaced = ctx.replace?.(node);
  if (replaced !== undefined && replaced !== null) return replaced ? `${pad}${replaced}\n` : '';

  const tag = node.tagName;
  const attrs = attrsToJsx(node);
  let jsx;
  if (tag === 'style' || tag === 'script' || tag === 'noscript') {
    const inner = tag === 'noscript' ? node.childNodes.map((c) => c.value || '').join('') || serialize(node) : serialize(node);
    jsx = `${pad}<${tag}${attrs} dangerouslySetInnerHTML={{ __html: ${literal(inner)} }} />\n`;
  } else if (tag === 'textarea') {
    jsx = `${pad}<textarea${attrs} defaultValue={${literal(textOf(node))}} />\n`;
  } else if (VOID.has(tag)) {
    jsx = `${pad}<${tag}${attrs} />\n`;
  } else {
    const inner = kids(node).map((c) => emit(c, ctx, depth + 1, tag, pre || tag === 'pre')).join('');
    jsx = inner ? `${pad}<${tag}${attrs}>\n${inner}${pad}</${tag}>\n` : `${pad}<${tag}${attrs}></${tag}>\n`;
  }
  const ref = ctx.shared?.(node, jsx);
  return ref ? `${pad}${ref}\n` : jsx;
}

export const signature = (jsx) => crypto.createHash('sha1').update(jsx.replace(/^\s+/gm, '')).digest('hex').slice(0, 16);
export const shortHash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
