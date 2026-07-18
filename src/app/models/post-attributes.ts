export interface PostAttributes {
  date: string;
  title: string;
  subtitle: string;
  image: string;
  categories: string;
  tags: string;
  /**
   * URL of the original publication (e.g. the Medium post) for attribution.
   * NOTE: this is *not* the SEO canonical — posts self-canonicalise to their
   * anglebrackets.dev URL so this site is the indexable source.
   */
  originalUrl?: string;
}
