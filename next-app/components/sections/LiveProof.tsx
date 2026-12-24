import { isValidElement, type ReactNode } from 'react';
import type { CaseStory } from '../../data/proof-stories';
import ProofDeck from './ProofDeck';

export type LiveProofProps = {
  /** Put the coloured part in a <span>. */
  title: ReactNode;
  lead: string;
  /** Three stories from data/proof-stories.ts, first one shown first. */
  stories: CaseStory[];
  /** Show the "Read more case studies" button. */
  more?: boolean;
  id?: string;
};

const textOf = (node: ReactNode): string => Array.isArray(node) ? node.map(textOf).join('') : isValidElement<{ children?: ReactNode }>(node) ? textOf(node.props.children) : typeof node === 'string' ? node : '';

/**
 * "Proof that … works", used on every page with a case study section: words on the left, one story in front on the right
 * and the next one fading off the edge. Stories follow each other until the visitor uses a control; "View all" lays them side by side.
 * Case studies show no result figures; customer quotes and the advert pages, which have no page of their own to link to, do.
 */
export default function LiveProof(props: LiveProofProps) {
  // Longer headings are set smaller, so that they also take two lines. Worked out here, not in ProofDeck: the browser cannot always read a heading that came from the server.
  const length = textOf(props.title).length;
  return <ProofDeck {...props} size={length > 32 ? 'long' : length > 28 ? 'mid' : undefined} />;
}
