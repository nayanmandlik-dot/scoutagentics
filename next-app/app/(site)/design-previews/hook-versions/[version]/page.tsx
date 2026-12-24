import type { Metadata } from 'next';
import '../../../../../components/ds/scout.css';
import Shell from '../Shell';

export const dynamicParams = false;
export const generateStaticParams = () => ['1', '2', '3', '4', '5', '6', '7'].map((version) => ({ version }));

type Props = { params: Promise<{ version: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Version ${(await params).version}: Take Control of Your AI`, robots: 'noindex, nofollow' };
}

export default async function Page({ params }: Props) {
  return <Shell version={Number((await params).version)} />;
}
