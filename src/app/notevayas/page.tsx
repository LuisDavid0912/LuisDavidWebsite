import type { Metadata } from 'next';
import UnsubscribeContent from '@/components/UnsubscribeContent';
import { siteContent } from '@/content/site';

export const metadata: Metadata = {
  title: siteContent.notevayas.meta.title,
  description: siteContent.notevayas.meta.description,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotevayasPage() {
  return <UnsubscribeContent />;
}
