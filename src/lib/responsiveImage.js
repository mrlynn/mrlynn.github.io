/**
 * Responsive src/srcSet for a plain <img> or a <video poster>, served through
 * Next's image optimizer (/_next/image), which resizes and re-encodes to WebP
 * or AVIF for the browsers that take them.
 *
 * Used where next/image doesn't fit: the Work cards and home tiles are styled
 * <img> elements inside layouts that size them by aspect ratio, and a <video>
 * poster can't be a next/image at all. Before this they loaded the original
 * files, up to 1920px wide and 280 KB, into cards about 400px wide on a phone.
 *
 * Widths must be in Next's default deviceSizes/imageSizes or the optimizer
 * rejects the request with a 400.
 */

const WIDTHS = [640, 828, 1200, 1920];

const isLocal = (src) => typeof src === 'string' && src.startsWith('/') && !src.startsWith('//');

export function optimizedUrl(src, width = 1200, quality = 75) {
  if (!isLocal(src)) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;
}

/** Props to spread on an <img>: src, srcSet and sizes. */
export function responsiveImgProps(src, sizes = '100vw') {
  if (!isLocal(src)) return { src };
  return {
    src: optimizedUrl(src, 1200),
    srcSet: WIDTHS.map((w) => `${optimizedUrl(src, w)} ${w}w`).join(', '),
    sizes,
  };
}
