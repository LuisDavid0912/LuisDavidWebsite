import type { Metadata } from 'next';
import SessionSalesPage from '@/components/SessionSalesPage';
import { siteContent } from '@/content/site';

export const metadata: Metadata = {
  title: siteContent.sesion.meta.title,
  description: siteContent.sesion.meta.description,
};

export default function SesionPage() {
  return <SessionSalesPage />;
}
