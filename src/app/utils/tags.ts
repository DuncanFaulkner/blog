/**
 * Tag helpers. Front-matter stores `categories` and `tags` as comma-separated
 * strings; we treat them as one combined, de-duplicated set of topic tags so a
 * post can carry several and be browsed by any of them.
 */

export function parseTags(value?: string | null): string[] {
  return (value ?? '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export interface TaggableAttributes {
  categories?: string;
  tags?: string;
}

export function postTags(attributes: TaggableAttributes): string[] {
  const all = [
    ...parseTags(attributes.categories),
    ...parseTags(attributes.tags),
  ];
  const seen = new Set<string>();
  return all.filter((tag) => {
    const key = tag.toLowerCase();
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function tagLink(tag: string): string {
  return `/blog/tag/${tagSlug(tag)}`;
}
