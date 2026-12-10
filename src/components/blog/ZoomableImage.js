'use client';

import { useState } from 'react';
import { Box, ButtonBase, Dialog, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import Image from 'next/image';

// A post image that opens full size when clicked. Screenshots are shrunk to
// fit a 400px-tall slot in the article, which leaves tall ones unreadable, so
// the dialog shows the original at its full width and scrolls if it's taller
// than the screen. Escape, the close button or a click outside closes it.
export default function ZoomableImage({ src, alt }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ButtonBase
        onClick={() => setOpen(true)}
        aria-label={alt ? `Open larger: ${alt}` : 'Open larger image'}
        sx={{
          my: 4,
          position: 'relative',
          display: 'block',
          height: '400px',
          width: '100%',
          cursor: 'zoom-in',
          borderRadius: 1,
          '& .zoom-hint': { opacity: 0 },
          '&:hover .zoom-hint, &:focus-visible .zoom-hint': { opacity: 1 },
        }}
      >
        <Image src={src} alt={alt || ''} fill style={{ objectFit: 'contain' }} priority />
        <Box
          className="zoom-hint"
          aria-hidden
          sx={{
            position: 'absolute',
            right: 8,
            bottom: 8,
            display: 'flex',
            p: 0.75,
            borderRadius: '50%',
            bgcolor: 'rgba(0,0,0,0.6)',
            color: '#fff',
            transition: 'opacity 150ms',
          }}
        >
          <ZoomInIcon fontSize="small" />
        </Box>
      </ButtonBase>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth={false}
        aria-label={alt || 'Image'}
        PaperProps={{
          sx: {
            m: { xs: 1, sm: 3 },
            maxWidth: 'min(1600px, calc(100vw - 32px))',
            maxHeight: 'calc(100vh - 32px)',
            bgcolor: '#111',
            overflow: 'auto',
          },
        }}
      >
        <IconButton
          onClick={() => setOpen(false)}
          aria-label="Close"
          sx={{
            position: 'fixed',
            top: 12,
            right: 12,
            zIndex: 1,
            bgcolor: 'rgba(0,0,0,0.6)',
            color: '#fff',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
          }}
        >
          <CloseIcon />
        </IconButton>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt || ''}
          onClick={() => setOpen(false)}
          style={{ display: 'block', width: '100%', height: 'auto', cursor: 'zoom-out' }}
        />
      </Dialog>
    </>
  );
}
