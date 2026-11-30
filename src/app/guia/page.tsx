import type { Metadata } from 'next';
import GuideSalesPage from '@/components/GuideSalesPage';
import { siteContent } from '@/content/site';

export const metadata: Metadata = {
  title: siteContent.guia.meta.title,
  description: siteContent.guia.meta.description,
};

export default function GuiaPage() {
  return <GuideSalesPage />;
}
