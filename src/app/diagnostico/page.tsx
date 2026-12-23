import type { Metadata } from 'next';
import DiagnosticPage from '@/components/DiagnosticPage';
import { siteContent } from '@/content/site';

export const metadata: Metadata = {
  title: siteContent.diagnostic.meta.title,
  description: siteContent.diagnostic.meta.description,
};

export default function DiagnosticoPage() {
  return <DiagnosticPage />;
}
