'use client';

import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  Container,
  useMediaQuery,
  useTheme,
  Tooltip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { siteContent } from '@/content/site';
import Image from 'next/image';
import logo from '@/assets/images/logo2.jpg';
import Link from 'next/link';
import { useThemeMode } from '@/theme/ThemeRegistry';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { mode, toggleMode } = useThemeMode();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const ThemeToggleButton = () => (
    <Tooltip title={mode === 'light' ? 'Modo oscuro' : 'Modo claro'}>
      <IconButton
        onClick={toggleMode}
        color="inherit"
        aria-label={mode === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
        sx={{
          transition: 'transform 0.2s ease',
          '&:hover': {
            transform: 'rotate(180deg)',
          },
        }}
      >
        {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
      </IconButton>
    </Tooltip>
  );

  const drawer = (
    <Box
      sx={{
        width: 280,
        height: '100%',
        overflowY: 'auto',
        bgcolor: 'background.default',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
        <ThemeToggleButton />
        <IconButton onClick={handleDrawerToggle} color="inherit" aria-label="Cerrar menú">
          <CloseIcon />
        </IconButton>
      </Box>
      <List sx={{ py: 0 }}>
        {siteContent.navbar.links.map((link) => (
          <ListItem key={link.label} disablePadding>
            <ListItemButton
              component={Link}
              href={link.href}
              onClick={handleDrawerToggle}
              sx={{ py: 1.5, px: 3 }}
            >
              <ListItemText
                primary={link.label}
                primaryTypographyProps={{
                  fontWeight: 500,
                  fontSize: '1.05rem',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky">
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', gap: 1 }}>
            <Box
              component={Link}
              href="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Box sx={{ position: 'relative', width: 40, height: 40, borderRadius: '50%', overflow: 'hidden' }}>
                <Image
                  src={logo}
                  alt="Logo de Luis David"
                  fill
                  sizes="40px"
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </Box>
              <Typography
                variant="h6"
                component="span"
                sx={{
                  fontWeight: 700,
                  color: 'text.primary',
                  whiteSpace: 'nowrap',
                }}
              >
                {siteContent.navbar.logo}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, md: 0.5 } }}>
              {!isMobile && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: { md: 0.25, lg: 0.5 } }}>
                  {siteContent.navbar.links.map((link) => (
                    <Button
                      key={link.label}
                      component={Link}
                      href={link.href}
                      sx={{
                        color: 'text.primary',
                        px: { md: 1, lg: 1.5 },
                        whiteSpace: 'nowrap',
                        '&:hover': {
                          bgcolor: 'action.hover',
                        },
                      }}
                    >
                      {link.label}
                    </Button>
                  ))}
                </Box>
              )}

              {!isMobile && <ThemeToggleButton />}

              {isMobile && (
                <IconButton
                  color="inherit"
                  aria-label="Abrir menú de navegación"
                  edge="end"
                  onClick={handleDrawerToggle}
                >
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
