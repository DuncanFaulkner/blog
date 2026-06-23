import { AsyncPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PillComponent } from '../components/pill/pill.component';
import { PreviewCardComponent } from '../components/preview-card/preview-card.component';
import { BlogSlugPipe } from '../pipes/blog-slug.pipe';
import { ImagePipe } from '../pipes/image.pipe';
import { ContentService } from '../services/content.service';
import { postTags, tagLink, tagSlug } from '../utils/tags';

@Component({
  selector: 'blog-tag-page',
  imports: [
    PreviewCardComponent,
    PillComponent,
    ImagePipe,
    BlogSlugPipe,
    RouterLink,
  ],
  template: `
    <header class="tag-head">
      <div class="tag-head__inner">
        <a routerLink="/tags" class="tag-head__back">← All topics</a>
        <p class="eyebrow">Topic</p>
        <h1>#{{ label() }}</h1>
        <p class="tag-head__count">
          {{ posts().length }}
          {{ posts().length === 1 ? 'post' : 'posts' }}
        </p>
      </div>
    </header>

    <div class="grid tagged">
      @for (post of posts(); track post.slug) {
      <blog-preview-card
        [title]="post.attributes.title"
        [imageUrl]="post.attributes.image | image"
        [subtitle]="post.attributes.subtitle"
        [date]="post.attributes.date"
        [linkUrl]="post.slug | blogSlug"
      >
        @for (tag of tagsFor(post.attributes); track tag) {
        <blog-pill [link]="tagLink(tag)">{{ tag }}</blog-pill>
        }
      </blog-preview-card>
      } @empty {
      <p class="empty">No posts found for this topic.</p>
      }
    </div>
  `,
  styles: [
    `
      .tag-head {
        border-bottom: 1px solid var(--border);
      }
      .tag-head__inner {
        width: var(--max-page-width);
        margin-inline: auto;
        padding: 56px 0 40px;
      }
      .tag-head__back {
        font-family: var(--font-mono);
        font-size: 0.85rem;
        color: var(--fg-muted);
        display: inline-block;
        margin-bottom: 20px;
      }
      .tag-head__back:hover {
        color: var(--fg);
      }
      .tag-head h1 {
        margin: 0;
      }
      .tag-head__count {
        margin: 10px 0 0;
        font-family: var(--font-mono);
        color: var(--fg-muted);
      }
      .tagged {
        width: var(--max-page-width);
        margin: 40px auto;
      }
      .empty {
        color: var(--fg-muted);
      }
    `,
  ],
})
export default class BlogTagComponent {
  private content = inject(ContentService);
  private route = inject(ActivatedRoute);

  readonly slug = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')),
    { initialValue: '' }
  );

  readonly posts = computed(() =>
    this.content.blogs
      .filter((post) =>
        postTags(post.attributes).some((tag) => tagSlug(tag) === this.slug())
      )
      .sort(
        (a, b) =>
          new Date(b.attributes.date).getTime() -
          new Date(a.attributes.date).getTime()
      )
  );

  readonly label = computed(() => {
    for (const post of this.content.blogs) {
      const match = postTags(post.attributes).find(
        (tag) => tagSlug(tag) === this.slug()
      );
      if (match) {
        return match;
      }
    }
    return this.slug();
  });

  readonly tagsFor = postTags;
  readonly tagLink = tagLink;
}
