/**
 * Design System
 * Quiet and nearly monochrome so project imagery supplies the colour: white and
 * #f5f5f7 in light mode, black and #161617 in dark, #1d1d1f ink, one blue for
 * links and the single main action. System font stack (SF Pro on Apple
 * devices) with Inter as the fallback. No gradients or glows.
 */

export const colors = {
  // Primary — one blue, used for links and the single filled action per view.
  // 500 is the button fill; text uses accentText (below) so it reads in both modes.
  primary: {
    50: '#e8f2fd',
    100: '#cfe4fb',
    200: '#9ecaf7',
    300: '#62aaf5',
    400: '#2997ff',
    500: '#0071e3', // Main primary (button fill)
    600: '#0077ed',
    700: '#0066cc',
    800: '#0066cc',
    900: '#004f9e',
  },

  // Secondary — neutral grey, for quiet support tones
  secondary: {
    50: '#f5f5f7',
    100: '#e8e8ed',
    200: '#d2d2d7',
    300: '#b0b0b5',
    400: '#86868b',
    500: '#6e6e73',
    600: '#515154',
    700: '#424245',
    800: '#333336',
    900: '#1d1d1f',
  },

  // Accent — the same blue; kept as its own key because components read it
  accent: {
    light: '#62aaf5',
    main: '#0071e3',
    dark: '#0066cc',
    mongodb: '#0071e3', // legacy key retained
    neon: '#2997ff',
    glow: 'rgba(0, 113, 227, 0.3)',
  },

  // Neutral greys — true neutrals, so project imagery supplies the colour
  gray: {
    50: '#f5f5f7',
    100: '#e8e8ed',
    200: '#d2d2d7',
    300: '#b0b0b5',
    400: '#86868b',
    500: '#6e6e73',
    600: '#515154',
    700: '#424245',
    800: '#333336',
    900: '#232325',
    950: '#1d1d1f',
  },

  // Dark mode — true black canvas with near-black bands
  dark: {
    bg: {
      primary: '#000000',
      secondary: '#161617',
      tertiary: '#1c1c1e',   // card backgrounds
      paper: '#161617',
      elevated: '#242426',
    },
    surface: {
      primary: 'rgba(255, 255, 255, 0.04)',
      secondary: 'rgba(255, 255, 255, 0.07)',
      tertiary: 'rgba(255, 255, 255, 0.1)',
    },
    border: {
      subtle: 'rgba(255, 255, 255, 0.1)',
      default: 'rgba(255, 255, 255, 0.16)',
      strong: 'rgba(41, 151, 255, 0.5)',
      glow: 'rgba(41, 151, 255, 0.5)',
    },
  },

  // Light mode — white canvas with #f5f5f7 bands and tiles
  light: {
    bg: {
      primary: '#ffffff',
      secondary: '#f5f5f7',
      tertiary: '#f5f5f7',
      paper: '#f5f5f7',
      elevated: '#ffffff',
    },
    surface: {
      primary: 'rgba(0, 0, 0, 0.03)',
      secondary: 'rgba(0, 0, 0, 0.05)',
      tertiary: 'rgba(0, 0, 0, 0.08)',
    },
    border: {
      subtle: 'rgba(0, 0, 0, 0.1)',
      default: 'rgba(0, 0, 0, 0.16)',
      strong: 'rgba(0, 102, 204, 0.4)',
    },
  },

  // Status colors
  status: {
    success: '#248a3d',
    warning: '#b25000',
    error: '#d70015',
    info: '#0066cc',
  },
};

/**
 * Accent for TEXT and icons, by theme. #0066cc is ~5.6:1 on white and
 * #2997ff ~7:1 on black, so both pass AA for body text.
 */
export const accentText = {
  light: '#0066cc',
  dark: '#2997ff',
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
  '4xl': '96px',
  '5xl': '128px',
};

// Typography Scale
export const typography = {
  fontFamily: {
    // System stack first, so Apple devices get SF Pro; Inter everywhere else.
    primary: '-apple-system, BlinkMacSystemFont, "SF Pro Text", var(--font-sans), "Helvetica Neue", Arial, sans-serif',
    display: '-apple-system, BlinkMacSystemFont, "SF Pro Display", var(--font-sans), "Helvetica Neue", Arial, sans-serif',
    mono: 'ui-monospace, "SF Mono", var(--font-mono), Menlo, "Courier New", monospace',
  },
  fontSize: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
    '6xl': '3.75rem',  // 60px
    '7xl': '4.5rem',   // 72px
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    tight: 1.1,
    snug: 1.25,
    normal: 1.5,
    relaxed: 1.7,
    loose: 2,
  },
};

// Border Radius System — soft, generous corners; tiles use 3xl
export const borderRadius = {
  none: '0',
  sm: '6px',
  md: '10px',
  lg: '14px',
  xl: '18px',
  '2xl': '22px',
  '3xl': '28px',
  full: '980px',
};

// Shadow System — understated; no coloured glows
export const shadows = {
  light: {
    xs: '0 1px 2px 0 rgba(0, 0, 0, 0.04)',
    sm: '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px 0 rgba(0, 0, 0, 0.04)',
    md: '0 4px 12px -2px rgba(0, 0, 0, 0.08), 0 2px 6px -2px rgba(0, 0, 0, 0.05)',
    lg: '0 12px 28px -6px rgba(0, 0, 0, 0.10), 0 6px 12px -6px rgba(0, 0, 0, 0.06)',
    xl: '0 24px 48px -12px rgba(0, 0, 0, 0.14), 0 12px 20px -10px rgba(0, 0, 0, 0.08)',
    '2xl': '0 40px 72px -20px rgba(0, 0, 0, 0.18)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
  },
  dark: {
    xs: '0 1px 2px 0 rgba(0, 0, 0, 0.4)',
    sm: '0 2px 6px 0 rgba(0, 0, 0, 0.45)',
    md: '0 6px 16px -2px rgba(0, 0, 0, 0.55)',
    lg: '0 14px 32px -6px rgba(0, 0, 0, 0.6)',
    xl: '0 24px 48px -10px rgba(0, 0, 0, 0.7)',
    '2xl': '0 40px 72px -18px rgba(0, 0, 0, 0.8)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.5)',
  },
  // Glows are retired. The keys stay so existing references resolve to nothing.
  glow: {
    primary: 'none',
    secondary: 'none',
    accent: 'none',
    neon: 'none',
    subtle: 'none',
  },
};

// Gradients — retired in favour of flat fills. Every key still exists because
// components read them as `background` values; each now resolves to a solid
// colour (or `none`), which also works under background-clip: text.
export const gradients = {
  primary: '#0071e3',
  secondary: '#6e6e73',
  accent: '#0071e3',
  neon: '#2997ff',
  hero: {
    light: '#ffffff',
    dark: '#000000',
  },
  mesh: {
    light: 'none',
    dark: 'none',
  },
  text: {
    primary: '#1d1d1f',
    hero: '#1d1d1f',
    accent: '#0066cc',
  },
  card: {
    dark: 'none',
    hover: 'none',
  },
};

// Transitions
export const transitions = {
  fast: '150ms cubic-bezier(0.25, 0.1, 0.25, 1)',
  base: '250ms cubic-bezier(0.25, 0.1, 0.25, 1)',
  slow: '400ms cubic-bezier(0.2, 0.7, 0.2, 1)',
  bounce: '500ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
};

// Breakpoints
export const breakpoints = {
  xs: '0px',
  sm: '600px',
  md: '960px',
  lg: '1280px',
  xl: '1920px',
};

// Z-index scale
export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  tooltip: 1600,
};

export default {
  accentText,
  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
  gradients,
  transitions,
  breakpoints,
  zIndex,
};
