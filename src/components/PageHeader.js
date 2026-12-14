'use client';

import { Box, Container, Typography } from '@mui/material';

/**
 * The one page title treatment.
 *
 * Six different h1 sizes used to ship across the site (PageHeader, consulting,
 * art, Resume, the homepage hero and the theme's own h1). This is the size every
 * page-level title uses now; the homepage hero is the single deliberate exception.
 *
 * No entrance animation. The title and subtitle used to fade up from opacity 0,
 * which the server rendered as invisible text, so the page's largest text
 * element couldn't paint until the JavaScript had hydrated. On /speaking that
 * held Largest Contentful Paint back by more than a second on a mid-range phone.
 */
export const PAGE_TITLE_SIZE = { xs: '2.75rem', sm: '3.5rem', md: '4.5rem' };

export default function PageHeader({
  title,
  subtitle,
  align = 'left',
  maxWidth = 'lg',
  nested = false,
}) {
  return (
    <Box sx={{ pt: { xs: 7, md: 12 }, pb: { xs: 4, md: 6 } }}>
      <Container maxWidth={maxWidth} disableGutters={nested}>
        <Typography
          variant="h1"
          component="h1"
          align={align}
          sx={{
            fontSize: PAGE_TITLE_SIZE,
            fontWeight: 600,
            letterSpacing: '-0.035em',
            lineHeight: 1.05,
            mb: 2.5,
            color: 'text.primary',
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            component="p"
            align={align}
            sx={{
              fontSize: { xs: '1.1875rem', md: '1.375rem' },
              lineHeight: 1.4,
              letterSpacing: '-0.015em',
              color: 'text.secondary',
              maxWidth: 680,
              mx: align === 'center' ? 'auto' : 0,
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Container>
    </Box>
  );
}
