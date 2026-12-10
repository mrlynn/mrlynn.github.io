'use client';

import { Box } from '@mui/material';
import { MDXRemote } from 'next-mdx-remote';
import ZoomableImage from './ZoomableImage';
import BlogEngagementTracker from './BlogEngagementTracker';
import BlogCTA from '../mdx/includes/BlogCTA';
import BlogPdfDownload from '../mdx/includes/BlogPdfDownload';
import { mdxComponents } from '../mdx/MDXComponents';

export default function BlogPostContent({ post, slug }) {
  if (!post?.content) {
    return null;
  }

  return (
    <Box sx={{ mt: 4 }}>
      <BlogEngagementTracker slug={slug} title={post.title} />
      <MDXRemote
        {...post.content}
        components={{
          ...mdxComponents,
          BlogCTA: (props) => <BlogCTA {...props} slug={slug} />,
          BlogPdfDownload: (props) => <BlogPdfDownload {...props} slug={slug} />,
          img: ({ src, alt }) => <ZoomableImage src={src} alt={alt} />,
        }}
      />
    </Box>
  );
} 