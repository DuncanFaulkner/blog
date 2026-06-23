import { Component, computed, inject } from '@angular/core';
import { PageHeaderComponent } from '../components/page-header/page-header.component';
import { ContentService } from '../services/content.service';
import { postTags, tagLink, tagSlug } from '../utils/tags';

interface TagCount {
  label: string;
  slug: string;
  link: string;
  count: number;
}

@Component({
  selector: 'tags-page',
  imports: [PageHeaderComponent],
  template: `
    <blog-page-header
      eyebrow="Topics"
      lead="Browse every post by subject."
      >Tags</blog-page-header
    >

    <div class="tags">
      @for (tag of tags(); track tag.slug) {
      <a class="tag-chip" [href]="tag.link">
        <span class="tag-chip__name">{{ tag.label }}</span>
        <span class="tag-chip__count">{{ tag.count }}</span>
      </a>
      } @empty {
      <p class="empty">No tags yet.</p>
      }
    </div>
  `,
  styles: [
    `
      .tags {
        width: var(--max-page-width);
        margin: 48px auto;
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .tag-chip {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-family: var(--font-mono);
        padding: 10px 16px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--fg);
        transition: border-color 0.18s, transform 0.18s, background 0.18s;
      }
      .tag-chip:hover {
        transform: translateY(-2px);
        border-color: var(--accent);
        background: var(--surface-2);
        color: #fff;
      }
      .tag-chip__count {
        font-size: 0.8rem;
        color: var(--accent-ink);
        background: rgba(163, 113, 247, 0.14);
        border-radius: 999px;
        padding: 1px 9px;
      }
      .empty {
        color: var(--fg-muted);
      }
    `,
  ],
})
export default class TagsComponent {
  private content = inject(ContentService);

  readonly tags = computed<TagCount[]>(() => {
    const counts = new Map<string, TagCount>();
    for (const post of this.content.blogs) {
      for (const label of postTags(post.attributes)) {
        const slug = tagSlug(label);
        const existing = counts.get(slug);
        if (existing) {
          existing.count++;
        } else {
          counts.set(slug, { label, slug, link: tagLink(label), count: 1 });
        }
      }
    }
    return [...counts.values()].sort((a, b) => b.count - a.count);
  });
}
