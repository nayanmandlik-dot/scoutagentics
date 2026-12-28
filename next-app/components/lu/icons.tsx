import type { CSSProperties } from 'react';

/** An icon from the page's inline sprite (<symbol id="mc-i-…"> or "rl-i-…"). */
export function Use({ id }: { id: string }) {
  return <svg aria-hidden="true"><use href={`#${id}`} /></svg>;
}

/** Inline style with the --i stagger index the original markup sets (style="--i:2"), plus any other properties. */
export const i = (n: number, extra?: CSSProperties) => ({ '--i': n, ...extra }) as CSSProperties;
