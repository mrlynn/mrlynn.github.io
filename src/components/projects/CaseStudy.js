'use client';

import { Box, Typography, useTheme } from '@mui/material';

/**
 * The case-study summary at the top of a featured project page: the problem,
 * my role, how it's put together, the calls that mattered and what came of it.
 * The MDX body underneath is the long story; this is the part a hiring manager
 * or an event organizer reads in a minute.
 *
 * It reads a `caseStudy` block from the project's frontmatter:
 *
 *   caseStudy:
 *     role: "..."            # one or two sentences
 *     timeline: "..."        # short
 *     status: "..."          # short
 *     problem: "..."         # a paragraph
 *     architecture:          # the flow, in order
 *       - name: "Next.js app"
 *         detail: "..."
 *     decisions: ["..."]     # the calls that shaped it
 *     outcome: ["..."]       # what came of it
 *     questions: ["..."]     # open questions for Michael (dev only)
 *
 * Placeholders: any string that starts with "TBD" is a fact still to be filled
 * in. In development it renders as a dashed, labelled box so it can't be
 * missed; in production it is left out, so an unanswered question never shows
 * up on the live site as a gap or as a guess.
 */

const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== 'production';
const isPlaceholder = (v) => typeof v === 'string' && /^TBD\b/.test(v.trim());
const keep = (v) => v && (!isPlaceholder(v) || SHOW_PLACEHOLDERS);

function Placeholder({ children }) {
  return (
    <Box
      component="span"
      sx={{
        display: 'block',
        border: '1px dashed #b26a00',
        borderRadius: '8px',
        px: 1.5,
        py: 1,
        color: '#b26a00',
        fontSize: '0.9375rem',
      }}
    >
      <strong>Placeholder for Michael · </strong>
      {String(children).replace(/^TBD:?\s*/, '')}
    </Box>
  );
}

function Text({ children }) {
  return isPlaceholder(children) ? <Placeholder>{children}</Placeholder> : children;
}

function SectionTitle({ children, id }) {
  return (
    <Typography
      component="h3"
      id={id}
      sx={{
        fontSize: { xs: '1.375rem', md: '1.5rem' },
        fontWeight: 600,
        letterSpacing: '-0.02em',
        lineHeight: 1.2,
        mb: 2,
        scrollMarginTop: '80px',
      }}
    >
      {children}
    </Typography>
  );
}

function BulletList({ items }) {
  return (
    <Box component="ul" sx={{ m: 0, pl: 2.5, display: 'grid', gap: 1.25 }}>
      {items.map((item, i) => (
        <Typography component="li" key={i} sx={{ fontSize: '1.0625rem', lineHeight: 1.65, pl: 0.5 }}>
          <Text>{item}</Text>
        </Typography>
      ))}
    </Box>
  );
}

export default function CaseStudy({ data }) {
  const theme = useTheme();
  if (!data) return null;

  const line = theme.palette.border?.subtle || theme.palette.divider;
  const secondary = theme.palette.text.secondary;

  const facts = [
    ['My role', data.role],
    ['Timeline', data.timeline],
    ['Status', data.status],
  ].filter(([, v]) => keep(v));

  const architecture = (data.architecture || []).filter((n) => n && n.name);
  const decisions = (data.decisions || []).filter(keep);
  const outcome = (data.outcome || []).filter(keep);
  const questions = SHOW_PLACEHOLDERS ? data.questions || [] : [];

  return (
    <Box
      component="section"
      aria-labelledby="case-study-heading"
      sx={{ mt: { xs: 5, md: 7 }, display: 'grid', gap: { xs: 5, md: 6 } }}
    >
      <Box>
        <Typography
          component="h2"
          id="case-study-heading"
          sx={{ fontSize: '0.9375rem', fontWeight: 600, color: secondary, mb: 2 }}
        >
          Case study
        </Typography>

        {facts.length > 0 && (
          <Box
            component="dl"
            sx={{
              m: 0,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: `repeat(${facts.length}, 1fr)` },
              borderTop: `1px solid ${line}`,
              borderBottom: `1px solid ${line}`,
            }}
          >
            {facts.map(([label, value], i) => (
              <Box
                key={label}
                sx={{
                  py: 2.5,
                  pr: { md: 3 },
                  pl: { md: i === 0 ? 0 : 3 },
                  borderLeft: { md: i === 0 ? 'none' : `1px solid ${line}` },
                  borderTop: { xs: i === 0 ? 'none' : `1px solid ${line}`, md: 'none' },
                }}
              >
                <Typography component="dt" sx={{ fontSize: '0.875rem', fontWeight: 600, color: secondary, mb: 0.75 }}>
                  {label}
                </Typography>
                <Typography component="dd" sx={{ m: 0, fontSize: '1rem', lineHeight: 1.55 }}>
                  <Text>{value}</Text>
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {keep(data.problem) && (
        <Box>
          <SectionTitle>The problem</SectionTitle>
          <Typography component="div" sx={{ fontSize: '1.0625rem', lineHeight: 1.7, maxWidth: '62ch' }}>
            <Text>{data.problem}</Text>
          </Typography>
        </Box>
      )}

      {architecture.length > 0 && (
        <Box>
          <SectionTitle>How it&apos;s put together</SectionTitle>
          <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
            {architecture.map((node, i) => {
              const last = i === architecture.length - 1;
              return (
                <Box
                  component="li"
                  key={node.name}
                  sx={{ display: 'grid', gridTemplateColumns: '32px 1fr', columnGap: 2 }}
                >
                  {/* The step number and the line down to the next step */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }} aria-hidden="true">
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        flexShrink: 0,
                        borderRadius: '50%',
                        border: `1px solid ${theme.palette.border?.default || line}`,
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        color: secondary,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {i + 1}
                    </Box>
                    {!last && <Box sx={{ width: '1px', flex: 1, minHeight: 16, backgroundColor: line }} />}
                  </Box>
                  <Box sx={{ pb: last ? 0 : 3, pt: '4px' }}>
                    <Typography component="h4" sx={{ fontSize: '1.0625rem', fontWeight: 600, lineHeight: 1.4 }}>
                      {node.name}
                    </Typography>
                    {node.detail && (
                      <Typography sx={{ fontSize: '1rem', lineHeight: 1.6, color: secondary, mt: 0.5 }}>
                        <Text>{node.detail}</Text>
                      </Typography>
                    )}
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      )}

      {decisions.length > 0 && (
        <Box>
          <SectionTitle>Decisions that shaped it</SectionTitle>
          <BulletList items={decisions} />
        </Box>
      )}

      {outcome.length > 0 && (
        <Box>
          <SectionTitle>Outcome</SectionTitle>
          <BulletList items={outcome} />
        </Box>
      )}

      {questions.length > 0 && (
        <Box sx={{ border: '1px dashed #b26a00', borderRadius: '12px', p: 2.5 }}>
          <Typography sx={{ fontWeight: 600, color: '#b26a00', mb: 1 }}>
            Open questions for Michael (shown in development only)
          </Typography>
          <BulletList items={questions} />
        </Box>
      )}

      <Typography sx={{ fontSize: '1rem' }}>
        <Box
          component="a"
          href="#story"
          sx={{ color: theme.palette.primary.main, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
        >
          Read the full write-up ↓
        </Box>
      </Typography>
    </Box>
  );
}
