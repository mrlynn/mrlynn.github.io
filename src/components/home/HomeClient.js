'use client';

import { useEffect, useRef } from 'react';
import { Box, Container, Typography, Button, useTheme } from '@mui/material';
import Link from 'next/link';
import Image from 'next/image';
import { MotionBox, revealOnce } from '../common/motion';
import { optimizedUrl, responsiveImgProps } from '../../lib/responsiveImage';

/**
 * The home page, in six parts: a short introduction, seven featured projects as
 * large tiles, a compact list of more work by collection, recent writing,
 * recent talks, and a way to get in touch.
 *
 * What appears where is decided by project frontmatter (src/lib/curation.js),
 * not by this file.
 */

const SECTION_PY = { xs: 9, md: 15 };

function formatMonth(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

function hostOf(url) {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return null;
  }
}

/** A text link that ends in a chevron: the site's secondary action. */
function MoreLink({ href, children, external = false, color, sx }) {
  const theme = useTheme();
  const linkProps = external
    ? { component: 'a', href, target: '_blank', rel: 'noopener noreferrer' }
    : { component: Link, href };
  return (
    <Box
      {...linkProps}
      sx={{
        color: color || theme.palette.primary.main,
        fontSize: '1.0625rem',
        whiteSpace: 'nowrap',
        '&::after': { content: '"\\00a0\\203A"', fontSize: '1.15em', lineHeight: 0 },
        '&:hover': { textDecoration: 'underline', color: color || theme.palette.primary.main },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

/**
 * Footage plays muted, only while the tile is on screen, and not at all for
 * visitors who ask for reduced motion: they get the poster frame.
 */
function TileMedia({ item }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const mediaSx = {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'top center',
  };

  if (item.loop) {
    return (
      <Box
        component="video"
        ref={videoRef}
        src={item.loop}
        poster={optimizedUrl(item.poster || item.image, 1200) || undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${item.name} in use`}
        sx={mediaSx}
      />
    );
  }
  if (item.image) {
    return <Box
        component="img"
        {...responsiveImgProps(item.image, '(max-width: 900px) 100vw, 700px')}
        alt={`${item.name} screenshot`}
        loading="lazy"
        sx={mediaSx}
      />;
  }
  return null;
}

function FeatureTile({ item, wide, index }) {
  const theme = useTheme();
  const dark = item.tone === 'dark';
  const live = item.demoUrl && /^https?:/.test(item.demoUrl) ? item.demoUrl : null;
  const ink = dark ? '#f5f5f7' : theme.palette.text.primary;
  const soft = dark ? '#a1a1a6' : theme.palette.text.secondary;
  const link = dark ? '#2997ff' : theme.palette.primary.main;

  return (
    <MotionBox
      {...revealOnce}
      custom={index % 2}
      component="article"
      sx={{
        gridColumn: wide ? '1 / -1' : 'auto',
        display: 'grid',
        gridTemplateColumns: wide ? { xs: 'minmax(0,1fr)', md: 'minmax(0,5fr) minmax(0,7fr)' } : 'minmax(0,1fr)',
        gridTemplateRows: wide ? 'auto' : 'auto 1fr',
        alignItems: wide ? 'center' : 'stretch',
        borderRadius: '28px',
        overflow: 'hidden',
        background: dark ? '#101012' : theme.palette.background.card,
        color: ink,
        minHeight: wide ? { md: 440 } : 0,
      }}
    >
      <Box sx={{ p: { xs: 3.5, md: 5.5 } }}>
        <Typography sx={{ fontSize: '0.9375rem', fontWeight: 500, color: soft, mb: 0.75 }}>
          {item.platform}
        </Typography>
        <Typography component="h3" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.08, mb: 1.5, color: ink }}>
          {item.name}
        </Typography>
        <Typography sx={{ fontSize: '1.0625rem', lineHeight: 1.5, color: soft, maxWidth: '28em', mb: 2.5 }}>
          {item.summary || item.description}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '8px 24px' }}>
          <MoreLink href={item.href} color={link}>Read the story</MoreLink>
          {live && (
            <MoreLink href={live} external color={link}>
              {hostOf(live)}
            </MoreLink>
          )}
        </Box>
      </Box>
      <Box
        sx={
          wide
            ? { p: { xs: '0 28px', md: '40px 40px 40px 0' }, alignSelf: 'center' }
            : { px: { xs: 2.5, md: 4 }, alignSelf: 'end' }
        }
      >
        <Box
          sx={{
            aspectRatio: wide ? '16 / 9' : '16 / 10',
            borderRadius: wide ? { xs: '14px 14px 0 0', md: '14px' } : '14px 14px 0 0',
            overflow: 'hidden',
            background: dark ? '#000' : theme.palette.background.default,
            boxShadow: `0 0 0 1px ${dark ? 'rgba(255,255,255,0.06)' : theme.palette.border.subtle}`,
          }}
        >
          <TileMedia item={item} />
        </Box>
      </Box>
    </MotionBox>
  );
}

function RowList({ rows }) {
  const theme = useTheme();
  return (
    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, borderTop: `1px solid ${theme.palette.border.subtle}` }}>
      {rows.map((row) => (
        <Box
          component="li"
          key={row.key}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: 'minmax(0,1fr) auto' },
            gap: { xs: 0.25, sm: 2 },
            alignItems: 'baseline',
            py: 2.25,
            borderBottom: `1px solid ${theme.palette.border.subtle}`,
          }}
        >
          <Box
            component={Link}
            href={row.href}
            sx={{
              color: theme.palette.text.primary,
              fontWeight: 500,
              fontSize: '1.125rem',
              letterSpacing: '-0.015em',
              '&:hover': { color: theme.palette.text.primary, textDecoration: 'underline' },
            }}
          >
            {row.title}
          </Box>
          <Typography component="span" sx={{ fontSize: '0.875rem', color: theme.palette.text.secondary, whiteSpace: 'nowrap' }}>
            {row.meta}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

function SectionTitle({ title, sub, id }) {
  const theme = useTheme();
  return (
    <Box sx={{ mb: { xs: 4, md: 5.5 } }}>
      <Typography variant="h2" id={id} sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      {sub && (
        <Typography sx={{ fontSize: { xs: '1.0625rem', md: '1.1875rem' }, color: theme.palette.text.secondary, maxWidth: '36em', m: 0 }}>
          {sub}
        </Typography>
      )}
    </Box>
  );
}

export default function HomeClient({ featured = [], groups = [], essays = [], talks = [] }) {
  const theme = useTheme();
  const band = theme.palette.background.paper;
  const last = featured.length - 1;

  return (
    <Box sx={{ backgroundColor: theme.palette.background.default }}>
      {/* Introduction */}
      <Container maxWidth="lg" component="section" aria-labelledby="intro" sx={{ pt: { xs: 9, md: 18 }, pb: { xs: 8, md: 12 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,1fr) 340px' },
            gap: { xs: 4, md: 8 },
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography variant="h1" id="intro" sx={{ maxWidth: '12.5em', textWrap: 'balance', mb: 3.5 }}>
              I build AI products, and the tools that help people use them.
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: '1.1875rem', md: '1.4375rem' },
                lineHeight: 1.4,
                letterSpacing: '-0.015em',
                color: theme.palette.text.secondary,
                maxWidth: '34em',
                mb: 4.5,
              }}
            >
              <Box component="span" sx={{ color: theme.palette.text.primary, fontWeight: 500 }}>
                Engineer at SpaceXAI.
              </Box>{' '}
              Before that, fifteen years of talks, workshops and open-source projects helping developers adopt modern
              data platforms and AI. Lately, mostly Mac apps and small AI systems I wanted to exist.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 28px' }}>
              <Button component={Link} href="#work" variant="contained" disableElevation sx={{ px: 2.75, py: 1.25, fontSize: '1.0625rem' }}>
                See the work
              </Button>
              <MoreLink href="/blog">Read the writing</MoreLink>
            </Box>
          </Box>
          <Box
            sx={{
              order: { xs: -1, md: 0 },
              position: 'relative',
              width: { xs: 96, md: '100%' },
              aspectRatio: { xs: '1 / 1', md: '4 / 5' },
              borderRadius: { xs: '50%', md: '18px' },
              overflow: 'hidden',
              backgroundColor: theme.palette.background.paper,
            }}
          >
            <Image
              src="/images/profile.jpg"
              alt="Michael Lynn"
              fill
              priority
              sizes="(max-width: 900px) 96px, 340px"
              style={{ objectFit: 'cover', objectPosition: 'center 35%' }}
            />
          </Box>
        </Box>
      </Container>

      {/* Selected work */}
      <Container maxWidth="lg" component="section" id="work" aria-labelledby="work-title" sx={{ pb: SECTION_PY, scrollMarginTop: '72px' }}>
        <SectionTitle id="work-title" title="Selected work" sub="Seven projects that are live today. Each one has a story and something you can try." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'repeat(2, minmax(0,1fr))' }, gap: 2.5 }}>
          {featured.map((item, i) => (
            <FeatureTile key={item.slug} item={item} index={i} wide={i === 0 || (i === last && featured.length % 2 === 0)} />
          ))}
        </Box>
      </Container>

      {/* More work */}
      <Box component="section" aria-labelledby="more-title" sx={{ background: band, py: SECTION_PY }}>
        <Container maxWidth="lg">
          <SectionTitle id="more-title" title="More work" sub="Grouped by what it is, newest first." />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: 'repeat(2, minmax(0,1fr))', md: `repeat(${Math.max(groups.length, 1)}, minmax(0,1fr))` },
              gap: { xs: 4.5, md: 4 },
            }}
          >
            {groups.map((group) => (
              <Box key={group.key}>
                <Typography
                  component="h3"
                  sx={{ fontSize: '0.9375rem', fontWeight: 600, pb: 1.5, mb: 2, borderBottom: `1px solid ${theme.palette.border.default}` }}
                >
                  {group.label}
                </Typography>
                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                  {group.items.map((item) => (
                    <Box component="li" key={item.slug} sx={{ pb: 2 }}>
                      <Box
                        component={Link}
                        href={item.href}
                        sx={{ color: theme.palette.text.primary, fontWeight: 500, '&:hover': { color: theme.palette.text.primary, textDecoration: 'underline' } }}
                      >
                        {item.name}
                      </Box>
                      <Typography sx={{ fontSize: '0.875rem', lineHeight: 1.4, color: theme.palette.text.secondary, mt: 0.25, mb: 0 }}>
                        {item.summary}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: 4 }}>
            <MoreLink href="/projects">All projects, including the archive</MoreLink>
          </Box>
        </Container>
      </Box>

      {/* Writing and speaking */}
      <Container maxWidth="lg" component="section" sx={{ py: SECTION_PY }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'repeat(2, minmax(0,1fr))' }, gap: { xs: 9, md: 12 } }}>
          <Box component="section" aria-labelledby="writing-title">
            <SectionTitle id="writing-title" title="Writing" sub="Notes from building things, mostly with AI." />
            <RowList rows={essays.map((e) => ({ key: e.slug, href: e.href, title: e.title, meta: formatMonth(e.date) }))} />
            <Box sx={{ mt: 3 }}>
              <MoreLink href="/blog">All writing</MoreLink>
            </Box>
          </Box>
          <Box component="section" aria-labelledby="speaking-title">
            <SectionTitle id="speaking-title" title="Speaking" sub="More than 200 talks and workshops. The latest:" />
            <RowList
              rows={talks.map((t) => ({
                key: t.slug,
                href: '/speaking',
                title: t.title,
                meta: t.isUpcoming ? `Upcoming, ${formatMonth(t.date)}` : formatMonth(t.date),
              }))}
            />
            <Box sx={{ mt: 3 }}>
              <MoreLink href="/speaking">All engagements</MoreLink>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Contact */}
      <Box component="section" aria-labelledby="contact-title" sx={{ background: band, py: SECTION_PY }}>
        <Container maxWidth="lg">
          <Typography variant="h2" id="contact-title" sx={{ fontSize: { xs: '2.25rem', md: '4rem' }, maxWidth: '11em', mb: 2 }}>
            Have something to build or talk through?
          </Typography>
          <Typography sx={{ fontSize: { xs: '1.0625rem', md: '1.1875rem' }, color: theme.palette.text.secondary, maxWidth: '34em', mb: 4 }}>
            Book a half hour. A project, a collaboration, or a question about any of the above.
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 28px' }}>
            <Button component={Link} href="/contact" variant="contained" disableElevation sx={{ px: 2.75, py: 1.25, fontSize: '1.0625rem' }}>
              Book a call
            </Button>
            <MoreLink href="/about">About me</MoreLink>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
