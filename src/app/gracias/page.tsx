import type { Metadata } from 'next';
import ThankYouContent from '@/components/ThankYouContent';
import { siteContent } from '@/content/site';

export const metadata: Metadata = {
  title: siteContent.guia.gracias.meta.title,
  description: siteContent.guia.gracias.meta.description,
  robots: {
    index: false,
    follow: false,
  },
};

export default function GraciasPage() {
  return <ThankYouContent />;
}
