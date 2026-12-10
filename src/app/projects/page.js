import { pageMetadata } from '../../lib/pageMetadata';
import JsonLd from '../../components/JsonLd';
import { breadcrumbNode, graph, itemListNode } from '../../lib/structuredData';
import { SITE_URL } from '../../lib/siteUrl';
import { getAllPosts } from '../../lib/blog';
import { toShowcaseItem } from '../../lib/showcase';
import { COLLECTIONS } from '../../lib/curation';
import WorkClient from '../../components/projects/WorkClient';

export const metadata = pageMetadata({
  title: 'Work | Michael Lynn',
  description:
    'Mac and iPhone apps, AI systems, developer tools and wellbeing apps built by Michael Lynn, grouped by what they are.',
  path: '/projects',
});

/**
 * The Work page. Projects are grouped by the `collection` in their frontmatter;
 * featured projects lead their group in featuredOrder, the rest follow newest
 * first. Anything with `placement: "archive"` goes in the folded list at the end.
 */
export default async function ProjectsPage() {
  const items = (await getAllPosts('project')).map(toShowcaseItem);

  const rank = (i) => (i.placement === 'featured' ? i.featuredOrder || 50 : 100);
  const collections = COLLECTIONS.map(({ key, label }) => ({
    key,
    label,
    items: items
      .filter((i) => i.placement !== 'archive' && i.collection === key)
      .sort((a, b) => rank(a) - rank(b)),
  })).filter((c) => c.items.length > 0);

  const archive = items.filter((i) => i.placement === 'archive');

  return (
    <>
      <JsonLd
        data={graph(
          itemListNode({
            id: `${SITE_URL}/projects#projects`,
            name: 'Projects by Michael Lynn',
            description: 'Software projects by Michael Lynn, grouped by what they are.',
            urls: items.map((project) => `/projects/${project.slug}`),
          }),
          breadcrumbNode([{ name: 'Work', path: '/projects' }])
        )}
      />
      <WorkClient collections={collections} archive={archive} />
    </>
  );
}
