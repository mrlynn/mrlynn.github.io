// What goes where on the site. Each project's frontmatter carries:
//
//   placement:     "featured" | "collection" | "archive"
//   featuredOrder: 1-6, the order of the home page's Selected work tiles
//   collection:    one of the COLLECTIONS keys below
//   platform:      short label shown above the name ("Mac app")
//   summary:       one or two sentences for tiles and lists
//
// Moving a project on or off the home page is a one-line frontmatter edit.

export const COLLECTIONS = [
  { key: 'apps', label: 'Apps for Mac, iPhone and TV' },
  { key: 'ai', label: 'AI systems' },
  { key: 'tools', label: 'Developer tools' },
  { key: 'wellbeing', label: 'Wellbeing' },
];

export function featuredProjects(items) {
  return items
    .filter((i) => i.type === 'project' && i.placement === 'featured')
    .sort((a, b) => (a.featuredOrder || 99) - (b.featuredOrder || 99));
}

// Collections for the home page's More work list: projects placed in a
// collection, newest first, at most `perGroup` each. Featured projects are
// left out here because they already have a tile above.
export function collectionGroups(items, perGroup = 4) {
  return COLLECTIONS.map(({ key, label }) => ({
    key,
    label,
    items: items
      .filter((i) => i.type === 'project' && i.placement === 'collection' && i.collection === key)
      .slice(0, perGroup),
  })).filter((g) => g.items.length > 0);
}
