import type { ReactNode } from 'react';
import { FAQS, type Faq } from '../../data/faqs';
import FaqSplit from '../eis/FaqSplit';

type Props = { items?: Faq[]; title?: string; description?: string; id?: string; action?: ReactNode };

/** FAQ of the product, solution and landing pages, in the homepage's design. */
export default function FaqSection({ items = FAQS, title, description, id, action }: Props) {
  return <FaqSplit id={id} title={title} lead={description} items={items} action={action} />;
}
