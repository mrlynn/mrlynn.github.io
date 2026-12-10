'use client';

import { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  useTheme as useMuiTheme,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  LightModeOutlined,
  DarkModeOutlined,
} from '@mui/icons-material';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme as useCustomTheme } from '../theme/ThemeContext';
import { NAV_ITEMS, isNavItemActive } from '../lib/navigation';

/**
 * A slim, translucent bar: the name on the left, four destinations and one
 * action on the right. No logo tile, no underline animation. The active page is
 * marked by full-strength text; the others sit at reduced opacity.
 */
const NAV_HEIGHT = { xs: 56, md: 52 };

const NavigationImproved = () => {
  const pathname = usePathname();
  const theme = useMuiTheme();
  const { isDarkMode, toggleTheme } = useCustomTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const ink = theme.palette.text.primary;

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const themeToggle = (
    <IconButton
      onClick={toggleTheme}
      size="small"
      sx={{ color: ink, opacity: 0.8, '&:hover': { opacity: 1 } }}
      aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {isDarkMode ? <LightModeOutlined sx={{ fontSize: 18 }} /> : <DarkModeOutlined sx={{ fontSize: 18 }} />}
    </IconButton>
  );

  const contactButton = (sx) => (
    <Button
      component={NextLink}
      href="/contact"
      disableElevation
      sx={{
        px: 1.75,
        py: 0.5,
        minHeight: 30,
        fontSize: '0.8125rem',
        fontWeight: 500,
        whiteSpace: 'nowrap',
        background: ink,
        color: theme.palette.background.default,
        '&:hover': { background: ink, opacity: 0.85, textDecoration: 'none' },
        ...sx,
      }}
    >
      Get in touch
    </Button>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: isDarkMode ? 'rgba(22, 22, 23, 0.8)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
          borderBottom: `1px solid ${theme.palette.border.subtle}`,
          color: ink,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{ gap: { xs: 1, md: 3.5 }, minHeight: NAV_HEIGHT, height: NAV_HEIGHT }}
          >
            <Box
              component={NextLink}
              href="/"
              aria-label="Michael Lynn, home"
              sx={{
                mr: 'auto',
                color: ink,
                fontWeight: 600,
                fontSize: '1rem',
                letterSpacing: '-0.015em',
                whiteSpace: 'nowrap',
                '&:hover': { color: ink, textDecoration: 'none' },
              }}
            >
              Michael Lynn
            </Box>

            {/* Desktop */}
            <Box
              component="nav"
              aria-label="Primary"
              sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3.5 }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = isNavItemActive(pathname, item);
                return (
                  <Box
                    key={item.path}
                    component={NextLink}
                    href={item.path}
                    aria-current={isActive ? 'page' : undefined}
                    sx={{
                      color: ink,
                      fontSize: '0.875rem',
                      fontWeight: isActive ? 600 : 400,
                      opacity: isActive ? 1 : 0.78,
                      transition: 'opacity 150ms',
                      '&:hover': { opacity: 1, color: ink, textDecoration: 'none' },
                    }}
                  >
                    {item.label}
                  </Box>
                );
              })}
            </Box>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
              {contactButton()}
              {themeToggle}
            </Box>

            {/* Mobile */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 0.5 }}>
              {themeToggle}
              <IconButton
                onClick={() => setMobileMenuOpen((open) => !open)}
                sx={{ color: ink }}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="top"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            background: theme.palette.background.default,
            borderBottom: `1px solid ${theme.palette.border.subtle}`,
          },
        }}
      >
        <Box sx={{ pt: 8, pb: 4, px: 3 }}>
          <List component="nav" aria-label="Primary" sx={{ px: 0 }}>
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(pathname, item);
              return (
                <ListItemButton
                  key={item.path}
                  component={NextLink}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  sx={{ px: 0, py: 1, '&:hover': { background: 'transparent', textDecoration: 'none' } }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: '1.75rem',
                      fontWeight: 600,
                      letterSpacing: '-0.025em',
                      color: ink,
                      sx: { opacity: isActive ? 1 : 0.85 },
                    }}
                  />
                </ListItemButton>
              );
            })}
          </List>
          {contactButton({ mt: 3, px: 2.5, py: 1, fontSize: '1rem' })}
        </Box>
      </Drawer>
    </>
  );
};

export default NavigationImproved;
