import type { Metadata } from 'next';
import { Fragment } from 'react';
import { Box, Link, Typography } from '@mui/material';
import { LegalLayout } from '@/components';
import { legalContent } from '@/content/legal';
import { siteContent } from '@/content/site';

export const metadata: Metadata = {
  title: legalContent.purchase.meta.title,
  description: legalContent.purchase.meta.description,
};

const EMAIL_ADDRESS = 'yosoy@luisdavidmag.com';
const WHATSAPP_LABEL = 'WhatsApp';

function renderPurchaseParagraph(paragraph: string) {
  const tokens = paragraph.split(/(yosoy@luisdavidmag\.com|WhatsApp)/g);

  return tokens.map((token, index) => {
    if (token === EMAIL_ADDRESS) {
      return (
        <Link key={index} href={`mailto:${EMAIL_ADDRESS}`}>
          {EMAIL_ADDRESS}
        </Link>
      );
    }
    if (token === WHATSAPP_LABEL) {
      return (
        <Link
          key={index}
          href={siteContent.guia.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          {WHATSAPP_LABEL}
        </Link>
      );
    }
    return <Fragment key={index}>{token}</Fragment>;
  });
}

export default function PurchaseTermsPage() {
  const { title, lastUpdated, sections } = legalContent.purchase;

  return (
    <LegalLayout title={title} lastUpdated={lastUpdated}>
      {sections.map((section, index) => (
        <Box key={index} component="section" sx={{ mb: 4 }}>
          <Typography variant="h3" component="h2">
            {section.heading}
          </Typography>
          {section.content.map((paragraph, pIndex) => (
            <Typography key={pIndex} component="p">
              {renderPurchaseParagraph(paragraph)}
            </Typography>
          ))}
        </Box>
      ))}
    </LegalLayout>
  );
}
