'use client';

import { Typography, useTheme } from '@mui/material';

/**
 * The small label that opens a section ("About", "Get in touch").
 *
 * Sentence case in the secondary text colour, at body weight 600. It used to be
 * tracked monospace capitals with a rule in front, which read as decoration
 * rather than a label.
 */
export default function Eyebrow({ children, sx }) {
  const theme = useTheme();

  return (
    <Typography
      component="span"
      sx={{
        display: 'inline-block',
        fontSize: '1.0625rem',
        fontWeight: 600,
        letterSpacing: '-0.01em',
        color: theme.palette.text.secondary,
        ...sx,
      }}
    >
      {children}
    </Typography>
  );
}
