import { ImageResponse } from 'next/og';
import { readFile } from 'fs/promises';
import path from 'path';

// Route-segment metadata file: Next serves this at /opengraph-image and injects
// it as og:image / twitter:image for every page under the root segment that
// does not set its own. Blog and project pages pass explicit images in their
// generateMetadata, so they keep their own covers and only fall back to here.
export const runtime = 'nodejs';
export const alt = 'Michael Lynn — Engineer at SpaceXAI, Developer Advocate & Advisor';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const fontDir = path.join(process.cwd(), 'src/app/_og-fonts');
const loadFont = (file) => readFile(path.join(fontDir, file));

// Night palette, matching the dark theme in src/theme/designSystem.js. The
// yellow reads at about 10.9:1 on this canvas, so it can carry text here.
const CANVAS = '#000000';
const INK = '#f5f5f7';
const MUTED = '#a9a79d';
const ACCENT = '#2997ff';
const RULE = '#333336';

export default async function OpengraphImage() {
  const [interRegular, interSemiBold, interMedium] = await Promise.all([
    loadFont('Inter-Regular.otf'),
    loadFont('InterDisplay-SemiBold.otf'),
    loadFont('Inter-Medium.otf'),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: CANVAS,
          padding: '72px 80px',
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: 'flex',
            fontFamily: 'Inter',
            fontWeight: 500,
            fontSize: 24,
            color: ACCENT,
          }}
        >
          Engineer at SpaceXAI · Developer Advocate · Advisor
        </div>

        {/* Name + line */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Inter',
              fontWeight: 600,
              letterSpacing: -4,
              fontSize: 128,
              lineHeight: 1.02,
              color: INK,
            }}
          >
            Michael Lynn
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 28,
              fontFamily: 'Inter',
              fontSize: 40,
              color: MUTED,
            }}
          >
            I help people build with data &amp; AI.
          </div>
        </div>

        {/* Footer rule */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', height: 2, backgroundColor: RULE, marginBottom: 24 }} />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'Inter',
              fontSize: 26,
              color: MUTED,
            }}
          >
            <span>mlynn.org</span>
            <span>Writing · Projects · Talks</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Inter', data: interRegular, weight: 400, style: 'normal' },
        { name: 'Inter', data: interMedium, weight: 500, style: 'normal' },
        { name: 'Inter', data: interSemiBold, weight: 600, style: 'normal' },
      ],
    }
  );
}
