import type { CSSProperties } from 'react';
import type { testimonials } from './quotes';

export const vars = (v: Record<string, string | number>) => v as CSSProperties;
export const Title = () => <h2>Discover What Our Clients Have to Say</h2>;

type Client = (typeof testimonials)[number];
export const Face = ({ photo }: Pick<Client, 'photo'>) => <img src={photo} alt="" width={56} height={56} />;
export const Person = ({ name, role }: Pick<Client, 'name' | 'role'>) => <span><strong>{name}</strong>{role}</span>;
