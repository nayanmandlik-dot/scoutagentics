import type { Metadata } from 'next';
import Confirmation from '@/components/lu/Confirmation';

export const metadata: Metadata = {
  title: 'Thank You! Trial Access Starting Soon',
  description: "Thank you! Your submission is received. We'll be in touch soon.",
  keywords: 'ScoutIT ,scoutitai',
  robots: 'noindex,nofollow',
  alternates: { canonical: 'https://www.scoutitai.com/lu/scheduled-call.html' },
  openGraph: {
    images: { url: 'https://www.scoutitai.com/Images/Ad-marketing/thumbnail.png' },
  },
  other: { title: 'Thank You! Trial Access Starting Soon' },
};

export default function Page() {
  return <Confirmation id="pg-scheduled-call" />;
}
