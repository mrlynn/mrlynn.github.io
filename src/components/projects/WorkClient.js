'use client';

import { Box, Container, Typography, useTheme } from '@mui/material';
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import Link from 'next/link';
import { responsiveImgProps } from '../../lib/responsiveImage';

/**
 * Work: one section per collection, each a grid of cards, then the archive
 * folded closed. A row of links at the top jumps to each collection.
 */

function hostOf(url) {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return null;
  }
}

function ProjectCard({ item, eager = false }) {
  const theme = useTheme();
  const cover = item.poster || item.image;
  const live = item.demoUrl && /^https?:/.test(item.demoUrl) ? item.demoUrl : null;

  return (
    <Box
      component="article"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '22px',
        overflow: 'hidden',
        background: theme.palette.background.card,
        height: '100%',
      }}
    >
      <Box
        component={Link}
        href={item.href}
        aria-hidden="true"
        tabIndex={-1}
        sx={{ display: 'block', aspectRatio: '16 / 10', overflow: 'hidden', background: theme.palette.background.default }}
      >
        {cover && (
          <Box
            component="img"
            {...responsiveImgProps(cover, '(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 400px')}
            alt=""
            // The first cards are the page's largest paint on a phone, so they
            // load straight away; the rest wait until they're near the screen.
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top center',
              display: 'block',
              transition: 'transform 400ms cubic-bezier(0.2, 0.7, 0.2, 1)',
              '&:hover': { transform: 'scale(1.02)' },
            }}
          />
        )}
      </Box>
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flex: 1 }}>
        {item.platform && (
          <Typography sx={{ fontSize: '0.875rem', fontWeight: 500, color: theme.palette.text.secondary, mb: 0.5 }}>
            {item.platform}
          </Typography>
        )}
        <Typography component="h3" sx={{ fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.15, mb: 1 }}>
          <Box
            component={Link}
            href={item.href}
            sx={{ color: theme.palette.text.primary, '&:hover': { color: theme.palette.text.primary, textDecoration: 'underline' } }}
          >
            {item.name}
          </Box>
        </Typography>
        <Typography sx={{ fontSize: '1rem', lineHeight: 1.5, color: theme.palette.text.secondary, mb: 2 }}>
          {item.summary || item.description}
        </Typography>
        {live && (
          <Box
            component="a"
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              mt: 'auto',
              fontSize: '1rem',
              color: theme.palette.primary.main,
              '&::after': { content: '"\\00a0\\2197"' },
            }}
          >
            {hostOf(live)}
          </Box>
        )}
      </Box>
    </Box>
  );
}

function ArchiveList({ items }) {
  const theme = useTheme();
  return (
    <Box
      component="details"
      sx={{
        borderTop: `1px solid ${theme.palette.border.subtle}`,
        borderBottom: `1px solid ${theme.palette.border.subtle}`,
        '&[open] .chev': { transform: 'rotate(180deg)' },
      }}
    >
      <Box
        component="summary"
        sx={{
          listStyle: 'none',
          '&::-webkit-details-marker': { display: 'none' },
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          py: 3,
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography component="h2" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, fontWeight: 600, letterSpacing: '-0.025em', m: 0 }}>
            Archive
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary, m: 0 }}>
            {items.length} earlier demos and experiments, mostly from 2024.
          </Typography>
        </Box>
        <ExpandMoreIcon className="chev" sx={{ transition: 'transform 200ms', color: theme.palette.text.secondary }} />
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, pb: 2 }}>
        {items.map((item) => (
          <Box
            component="li"
            key={item.slug}
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: '12em minmax(0,1fr) auto' },
              gap: { xs: 0.25, sm: 3 },
              alignItems: 'baseline',
              py: 1.75,
              borderTop: `1px solid ${theme.palette.border.subtle}`,
            }}
          >
            <Box
              component={Link}
              href={item.href}
              sx={{ color: theme.palette.text.primary, fontWeight: 500, '&:hover': { color: theme.palette.text.primary, textDecoration: 'underline' } }}
            >
              {item.name}
            </Box>
            <Typography sx={{ fontSize: '0.9375rem', color: theme.palette.text.secondary, m: 0 }}>
              {item.description}
            </Typography>
            <Typography sx={{ fontSize: '0.875rem', color: theme.palette.text.secondary, m: 0, whiteSpace: 'nowrap' }}>
              {item.year}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function WorkClient({ collections = [], archive = [] }) {
  const theme = useTheme();
  const total = collections.reduce((n, c) => n + c.items.length, 0) + archive.length;

  return (
    <Box sx={{ pb: { xs: 9, md: 14 } }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 7, md: 12 }, pb: { xs: 5, md: 7 } }}>
        <Typography variant="h1" sx={{ mb: 2.5 }}>
          Work
        </Typography>
        <Typography sx={{ fontSize: { xs: '1.1875rem', md: '1.375rem' }, lineHeight: 1.4, color: theme.palette.text.secondary, maxWidth: '32em', mb: 4 }}>
          {total} projects, grouped by what they are. The ones still running come first; older demos are in the
          archive at the bottom.
        </Typography>
        <Box component="nav" aria-label="Collections" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {[...collections, ...(archive.length ? [{ key: 'archive', label: 'Archive' }] : [])].map((c) => (
            <Box
              key={c.key}
              component="a"
              href={`#${c.key}`}
              sx={{
                px: 2,
                py: 0.75,
                borderRadius: '980px',
                fontSize: '0.9375rem',
                color: theme.palette.text.primary,
                background: theme.palette.background.card,
                '&:hover': { color: theme.palette.text.primary, textDecoration: 'none', background: theme.palette.surface.tertiary },
              }}
            >
              {c.label}
            </Box>
          ))}
        </Box>
      </Container>

      {collections.map((c, ci) => (
        <Container key={c.key} maxWidth="lg" component="section" id={c.key} aria-labelledby={`${c.key}-title`} sx={{ pt: { xs: 5, md: 7 }, scrollMarginTop: '72px' }}>
          <Typography variant="h2" id={`${c.key}-title`} sx={{ fontSize: { xs: '1.75rem', md: '2.25rem' }, mb: 3 }}>
            {c.label}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: 'repeat(2, minmax(0,1fr))', md: 'repeat(3, minmax(0,1fr))' },
              gap: 2.5,
            }}
          >
            {c.items.map((item, i) => (
              <ProjectCard key={item.slug} item={item} eager={ci === 0 && i < 3} />
            ))}
          </Box>
        </Container>
      ))}

      {archive.length > 0 && (
        <Container maxWidth="lg" component="section" id="archive" sx={{ pt: { xs: 7, md: 10 }, scrollMarginTop: '72px' }}>
          <ArchiveList items={archive} />
        </Container>
      )}
    </Box>
  );
}
