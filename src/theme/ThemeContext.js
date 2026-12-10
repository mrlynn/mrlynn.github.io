'use client';

import { createContext, useContext, useState, useEffect, useLayoutEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { accentText, colors, typography, shadows, gradients, borderRadius, transitions } from './designSystem';

const ThemeContext = createContext();

/**
 * Theme resolution, in two steps.
 *
 * 1. The blocking script in app/layout.js resolves the preference (localStorage,
 *    then prefers-color-scheme) and stamps it on <html data-theme> before the
 *    first paint. The rules in globals.css give the page its correct canvas
 *    immediately, so nobody sees a full-viewport dark flash any more.
 *
 * 2. React still renders dark on the server, because the server cannot know the
 *    preference without a cookie (and reading one would make every page dynamic).
 *    We correct it in a layout effect rather than a passive one: MUI's styles are
 *    injected client-side here, so the correction has to happen before paint or
 *    the browser shows a frame of dark chrome. It also has to be a real state
 *    update — without one React keeps the server's class names and the theme
 *    silently sticks dark.
 */
const SERVER_DEFAULT_DARK = true;

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Read window.__INITIAL_THEME__, not <html data-theme>. The effect below writes
 * that attribute back, so reading it here would make the two race — and every
 * double-invocation (Strict Mode, remount) would resolve to dark.
 */
function readResolvedTheme() {
  if (typeof window === 'undefined') return SERVER_DEFAULT_DARK;
  return window.__INITIAL_THEME__ !== 'light';
}

export function ThemeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(SERVER_DEFAULT_DARK);

  useIsomorphicLayoutEffect(() => {
    setIsDarkMode(readResolvedTheme());
  }, []);

  // Follow the OS if the visitor has never made an explicit choice here.
  useEffect(() => {
    if (localStorage.getItem('theme')) return;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event) => setIsDarkMode(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Keep <html> in step so the first-paint CSS stays correct across toggles.
  useEffect(() => {
    const mode = isDarkMode ? 'dark' : 'light';
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((previous) => {
      const next = !previous;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  const theme = createTheme({
    palette: {
      mode: isDarkMode ? 'dark' : 'light',
      primary: {
        // Mode-aware link blue (see accentText in designSystem.js). Contained
        // primary buttons fill with primary.500 in both modes (see MuiButton).
        main: isDarkMode ? accentText.dark : accentText.light,
        light: colors.primary[400],
        dark: colors.primary[700],
      },
      secondary: {
        main: colors.secondary[500],
        light: colors.secondary[400],
        dark: colors.secondary[700],
      },
      accent: {
        main: colors.accent.main,
        light: colors.accent.light,
        dark: colors.accent.dark,
        neon: colors.accent.neon,
        // Readable accent for text and icons. Reach for this instead of the
        // literal per-mode hex pairs copied into components.
        text: isDarkMode ? accentText.dark : accentText.light,
      },
      background: {
        default: isDarkMode ? colors.dark.bg.primary : colors.light.bg.primary,
        paper: isDarkMode ? colors.dark.bg.paper : colors.light.bg.paper,
        card: isDarkMode ? colors.dark.bg.tertiary : colors.light.bg.tertiary,
        elevated: isDarkMode ? colors.dark.bg.elevated : colors.light.bg.elevated,
        gradient: gradients.primary,
        gradientAccent: gradients.accent,
        gradientSecondary: gradients.secondary,
        gradientNeon: gradients.neon,
        gradientText: gradients.text.primary,
        gradientHero: gradients.text.hero,
        mesh: isDarkMode ? gradients.mesh.dark : gradients.mesh.light,
      },
      surface: {
        primary: isDarkMode ? colors.dark.surface.primary : colors.light.surface.primary,
        secondary: isDarkMode ? colors.dark.surface.secondary : colors.light.surface.secondary,
        tertiary: isDarkMode ? colors.dark.surface.tertiary : colors.light.surface.tertiary,
      },
      border: {
        subtle: isDarkMode ? colors.dark.border.subtle : colors.light.border.subtle,
        default: isDarkMode ? colors.dark.border.default : colors.light.border.default,
        strong: isDarkMode ? colors.dark.border.strong : colors.light.border.strong,
        glow: isDarkMode ? colors.dark.border.glow : colors.light.border.strong,
      },
      text: {
        primary: isDarkMode ? '#f5f5f7' : colors.gray[950],
        secondary: isDarkMode ? '#a1a1a6' : colors.gray[500],
        disabled: isDarkMode ? colors.gray[600] : colors.gray[400],
      },
      divider: isDarkMode ? colors.dark.border.subtle : colors.light.border.subtle,
    },
    typography: {
      fontFamily: typography.fontFamily.primary,
      // Four working sizes: headline, section title, body, caption.
      h1: {
        fontFamily: typography.fontFamily.display,
        fontSize: 'clamp(2.75rem, 6vw, 5rem)',
        fontWeight: typography.fontWeight.semibold,
        lineHeight: 1.05,
        marginBottom: '1.5rem',
        letterSpacing: '-0.035em',
      },
      h2: {
        fontFamily: typography.fontFamily.display,
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: typography.fontWeight.semibold,
        lineHeight: 1.08,
        marginBottom: '1.25rem',
        letterSpacing: '-0.03em',
      },
      h3: {
        fontFamily: typography.fontFamily.display,
        fontSize: 'clamp(1.5rem, 2.6vw, 1.75rem)',
        fontWeight: typography.fontWeight.semibold,
        lineHeight: 1.14,
        marginBottom: '1rem',
        letterSpacing: '-0.02em',
      },
      h4: {
        fontFamily: typography.fontFamily.display,
        fontSize: '1.375rem',
        fontWeight: typography.fontWeight.semibold,
        lineHeight: 1.25,
        marginBottom: '0.75rem',
        letterSpacing: '-0.015em',
      },
      h5: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.semibold,
        lineHeight: typography.lineHeight.normal,
        marginBottom: '0.5rem',
      },
      h6: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.semibold,
        lineHeight: typography.lineHeight.normal,
        marginBottom: '0.5rem',
      },
      body1: {
        fontSize: '1.0625rem',
        lineHeight: 1.55,
        letterSpacing: '-0.011em',
        marginBottom: '1rem',
      },
      body2: {
        fontSize: typography.fontSize.sm,
        lineHeight: typography.lineHeight.normal,
        marginBottom: '0.75rem',
      },
      caption: {
        fontSize: typography.fontSize.xs,
        lineHeight: typography.lineHeight.normal,
        letterSpacing: '0.02em',
      },
      // Sentence-case label, not tracked capitals.
      overline: {
        fontFamily: typography.fontFamily.primary,
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.semibold,
        letterSpacing: '-0.005em',
        textTransform: 'none',
        lineHeight: 1.4,
      },
    },
    shape: {
      borderRadius: parseInt(borderRadius.md),
    },
    shadows: isDarkMode ? [
      'none',
      shadows.dark.xs,
      shadows.dark.sm,
      shadows.dark.sm,
      shadows.dark.md,
      shadows.dark.md,
      shadows.dark.lg,
      shadows.dark.lg,
      shadows.dark.xl,
      shadows.dark.xl,
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
      shadows.dark['2xl'],
    ] : [
      'none',
      shadows.light.xs,
      shadows.light.sm,
      shadows.light.sm,
      shadows.light.md,
      shadows.light.md,
      shadows.light.lg,
      shadows.light.lg,
      shadows.light.xl,
      shadows.light.xl,
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
      shadows.light['2xl'],
    ],
    transitions: {
      easing: {
        easeInOut: transitions.base,
        easeOut: transitions.fast,
        easeIn: transitions.slow,
        sharp: transitions.bounce,
      },
    },
    components: {
      MuiTypography: {
        defaultProps: {
          variantMapping: {
            h1: 'h1',
            h2: 'h2',
            h3: 'h3',
            h4: 'h4',
            h5: 'h5',
            h6: 'h6',
            body1: 'p',
            body2: 'p',
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          ':root': {
            '--color-calendar-graph-day-bg': isDarkMode ? colors.dark.bg.secondary : colors.light.bg.secondary,
            '--color-calendar-graph-day-L1-bg': isDarkMode ? '#0b3a6b' : '#cfe4fb',
            '--color-calendar-graph-day-L2-bg': isDarkMode ? '#0058b0' : '#9ecaf7',
            '--color-calendar-graph-day-L3-bg': isDarkMode ? '#0077ed' : '#2997ff',
            '--color-calendar-graph-day-L4-bg': isDarkMode ? '#2997ff' : '#0066cc',
            // Accent glow custom property
            '--glow-color': colors.accent.main,
            '--glow-color-rgb': '0, 113, 227',
          },
          '*': {
            boxSizing: 'border-box',
            margin: 0,
            padding: 0,
          },
          'html, body': {
            scrollBehavior: 'smooth',
          },
          body: {
            backgroundColor: isDarkMode ? colors.dark.bg.primary : colors.light.bg.primary,
            color: isDarkMode ? '#f5f5f7' : colors.gray[950],
            letterSpacing: '-0.011em',
            transition: `background-color ${transitions.base}, color ${transitions.base}`,
            scrollbarWidth: 'thin',
            scrollbarColor: isDarkMode
              ? `${colors.gray[700]} ${colors.dark.bg.primary}`
              : `${colors.gray[400]} ${colors.gray[100]}`,
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            '&::-webkit-scrollbar': {
              width: '8px',
              height: '8px',
            },
            '&::-webkit-scrollbar-track': {
              background: isDarkMode ? colors.dark.bg.primary : colors.gray[100],
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: isDarkMode ? colors.gray[700] : colors.gray[400],
              borderRadius: borderRadius.full,
              border: `2px solid ${isDarkMode ? colors.dark.bg.primary : colors.gray[100]}`,
              '&:hover': {
                backgroundColor: isDarkMode ? colors.gray[600] : colors.gray[500],
              },
            },
          },
          'a': {
            color: isDarkMode ? accentText.dark : accentText.light,
            textDecoration: 'none',
            transition: `color ${transitions.fast}`,
            '&:hover': {
              textDecoration: 'underline',
            },
          },
          'img': {
            maxWidth: '100%',
            height: 'auto',
          },
          '::selection': {
            backgroundColor: isDarkMode
              ? 'rgba(41, 151, 255, 0.35)'
              : 'rgba(0, 113, 227, 0.2)',
            color: isDarkMode ? '#ffffff' : colors.gray[900],
          },
          'code': {
            fontFamily: typography.fontFamily.mono,
            fontSize: '0.875em',
            padding: '0.15em 0.4em',
            borderRadius: borderRadius.sm,
            backgroundColor: isDarkMode
              ? 'rgba(255, 255, 255, 0.08)'
              : 'rgba(0, 0, 0, 0.05)',
            color: 'inherit',
            border: 'none',
          },
          'pre': {
            fontFamily: typography.fontFamily.mono,
            fontSize: typography.fontSize.sm,
            padding: '1.25rem',
            borderRadius: borderRadius.lg,
            overflow: 'auto',
            backgroundColor: isDarkMode
              ? colors.dark.bg.secondary
              : colors.gray[50],
            border: `1px solid ${isDarkMode ? colors.dark.border.subtle : colors.light.border.subtle}`,
            '& code': {
              backgroundColor: 'transparent',
              border: 'none',
              padding: 0,
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: isDarkMode ? colors.dark.bg.paper : colors.light.bg.paper,
            backgroundImage: isDarkMode ? gradients.card.dark : 'none',
            transition: `all ${transitions.base}`,
          },
          elevation1: {
            boxShadow: isDarkMode ? shadows.dark.sm : shadows.light.sm,
          },
          elevation2: {
            boxShadow: isDarkMode ? shadows.dark.md : shadows.light.md,
          },
          elevation3: {
            boxShadow: isDarkMode ? shadows.dark.lg : shadows.light.lg,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: isDarkMode ? colors.dark.bg.paper : colors.light.bg.paper,
            backgroundImage: 'none',
            borderRadius: borderRadius.xl,
            border: 'none',
            boxShadow: 'none',
            transition: `all ${transitions.base}`,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: isDarkMode
              ? 'rgba(22, 22, 23, 0.8)'
              : 'rgba(255, 255, 255, 0.8)',
            backgroundImage: 'none',
            backdropFilter: 'blur(20px) saturate(180%)',
            borderBottom: `1px solid ${isDarkMode ? colors.dark.border.subtle : colors.light.border.subtle}`,
            boxShadow: 'none',
            transition: `all ${transitions.base}`,
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: isDarkMode ? colors.dark.bg.primary : colors.light.bg.paper,
            backgroundImage: 'none',
            borderRight: `1px solid ${isDarkMode ? colors.dark.border.subtle : colors.light.border.subtle}`,
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: { textTransform: 'none', fontWeight: 500, letterSpacing: '-0.01em', fontSize: '1rem' },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 500,
            letterSpacing: '-0.01em',
            paddingLeft: 16,
            paddingRight: 16,
          },
        },
      },
      MuiToggleButtonGroup: {
        styleOverrides: {
          root: { borderRadius: 980 },
          firstButton: { borderTopLeftRadius: 980, borderBottomLeftRadius: 980 },
          lastButton: { borderTopRightRadius: 980, borderBottomRightRadius: 980 },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            // Pill-shaped, like the rest of the system's controls.
            borderRadius: borderRadius.full,
            fontWeight: typography.fontWeight.medium,
            letterSpacing: '-0.01em',
            transition: `background-color ${transitions.fast}, color ${transitions.fast}, border-color ${transitions.fast}`,
          },
          contained: {
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
          },
          // Blue fill with white text in both modes (~4.7:1).
          containedPrimary: {
            background: colors.primary[500],
            color: '#ffffff',
            '&:hover': {
              background: colors.primary[600],
              color: '#ffffff',
            },
          },
          outlined: {
            borderWidth: '1px',
            borderColor: isDarkMode ? colors.dark.border.default : colors.light.border.default,
            '&:hover': {
              borderWidth: '1px',
              borderColor: isDarkMode ? accentText.dark : accentText.light,
              backgroundColor: 'transparent',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            backgroundColor: isDarkMode
              ? 'rgba(255, 255, 255, 0.08)'
              : 'rgba(0, 0, 0, 0.05)',
            color: isDarkMode ? '#f5f5f7' : colors.gray[950],
            borderRadius: borderRadius.full,
            fontWeight: typography.fontWeight.medium,
            fontSize: typography.fontSize.xs,
            border: 'none',
            transition: `background-color ${transitions.fast}`,
            '&:hover': {
              backgroundColor: isDarkMode
                ? 'rgba(255, 255, 255, 0.14)'
                : 'rgba(0, 0, 0, 0.09)',
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            color: isDarkMode ? colors.gray[300] : colors.gray[700],
            transition: `all ${transitions.fast}`,
            '&:hover': {
              backgroundColor: isDarkMode
                ? 'rgba(255, 255, 255, 0.08)'
                : 'rgba(0, 0, 0, 0.05)',
            },
          },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
            color: isDarkMode ? accentText.dark : accentText.light,
            transition: `color ${transitions.fast}`,
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: isDarkMode ? colors.dark.bg.elevated : colors.gray[800],
            color: isDarkMode ? colors.gray[200] : '#ffffff',
            fontSize: typography.fontSize.sm,
            borderRadius: borderRadius.md,
            padding: '8px 14px',
            border: `1px solid ${isDarkMode ? colors.dark.border.subtle : 'transparent'}`,
            boxShadow: isDarkMode ? shadows.dark.md : shadows.light.md,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: borderRadius.md,
              transition: `all ${transitions.fast}`,
              '& fieldset': {
                borderColor: isDarkMode ? colors.dark.border.subtle : colors.light.border.default,
              },
              '&:hover': {
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: isDarkMode ? colors.gray[500] : colors.gray[400],
                },
              },
              '&.Mui-focused': {
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: colors.primary[500],
                  boxShadow: 'none',
                },
              },
            },
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: isDarkMode ? colors.dark.border.subtle : colors.light.border.subtle,
          },
        },
      },
    },
  });

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
