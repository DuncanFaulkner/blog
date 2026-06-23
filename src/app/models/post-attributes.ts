export interface PostAttributes {
  date: string;
  title: string;
  subtitle: string;
  image: string;
  categories: string;
  tags: string;
  /** Canonical URL of the original publication (e.g. the Medium post). */
  canonical?: string;
}
