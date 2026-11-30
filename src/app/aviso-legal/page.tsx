import NextLink from 'next/link';
import { Typography, Box, Link } from '@mui/material';
import { LegalLayout } from '@/components';
import { legalContent } from '@/content/legal';

const PURCHASE_TERMS_TOKEN = 'Términos de compra';

function renderLegalParagraph(paragraph: string) {
  if (!paragraph.includes(PURCHASE_TERMS_TOKEN)) {
    return paragraph;
  }

  const [before, ...rest] = paragraph.split(PURCHASE_TERMS_TOKEN);
  const after = rest.join(PURCHASE_TERMS_TOKEN);

  return (
    <>
      {before}
      <Link component={NextLink} href="/terminos-de-compra/">
        {PURCHASE_TERMS_TOKEN}
      </Link>
      {after}
    </>
  );
}

export default function LegalNoticePage() {
  const { title, lastUpdated, sections } = legalContent.legal;

  return (
    <LegalLayout title={title} lastUpdated={lastUpdated}>
      {sections.map((section, index) => (
        <Box key={index} component="section" sx={{ mb: 4 }}>
          <Typography variant="h3" component="h2">
            {section.heading}
          </Typography>
          {section.content.map((paragraph, pIndex) => (
            <Typography key={pIndex} component="p">
              {renderLegalParagraph(paragraph)}
            </Typography>
          ))}
        </Box>
      ))}
    </LegalLayout>
  );
}
