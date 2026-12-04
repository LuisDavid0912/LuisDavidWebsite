import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import { brandColors, contenidoColors, contenidoTokens } from '@/theme/tokens';

export interface ResaltadoProps {
  texto: string;
  conPunto?: boolean;
  sx?: SxProps<Theme>;
}

/**
 * Palabra estrella en bloque cian con texto tinta y esquinas de 14 px.
 */
export default function Resaltado({
  texto,
  conPunto = false,
  sx,
}: ResaltadoProps) {
  const pill = (
    <Box
      component="span"
      sx={[
        {
          display: 'inline-block',
          bgcolor: brandColors.secondary,
          color: contenidoColors.tinta,
          borderRadius: `${contenidoTokens.radii.resaltado}px`,
          px: '0.16em',
          pt: '0.16em',
          pb: '0.06em',
          mt: '0.08em',
          lineHeight: 1,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {texto}
    </Box>
  );

  if (!conPunto) {
    return pill;
  }

  return (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        whiteSpace: 'nowrap',
      }}
    >
      {pill}
      <Box
        component="span"
        aria-hidden="true"
        sx={{
          display: 'inline-block',
          width: '0.18em',
          height: '0.18em',
          borderRadius: '50%',
          bgcolor: brandColors.secondary,
          ml: '0.08em',
          verticalAlign: '0.1em',
        }}
      />
    </Box>
  );
}
