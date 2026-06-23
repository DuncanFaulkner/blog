import { MarkdownComponent, injectContent } from '@analogjs/content';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, DOCUMENT, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ImagePipe } from '../pipes/image.pipe';
import { PillComponent } from '../components/pill/pill.component';
import { PostAttributes } from '../models';
import { postTags, tagLink } from '../utils/tags';

@Component({
  selector: 'blog-post',
  imports: [
    AsyncPipe,
    DatePipe,
    MarkdownComponent,
    PillComponent,
    ImagePipe,
    RouterLink,
  ],
  template: `
    @if (post$ | async; as post) {
    <article class="post">
      <div class="post__head">
        <a routerLink="/blog" class="post__back">← Back to blog</a>
        <p class="eyebrow">{{ post.attributes.date | date : 'MMMM d, yyyy' }}</p>
        <h1>{{ post.attributes.title }}</h1>
        @if (post.attributes.subtitle) {
        <p class="post__subtitle">{{ post.attributes.subtitle }}</p>
        }
        <div class="post__tags">
          @for (tag of tagsFor(post.attributes); track tag) {
          <blog-pill [link]="tagLink(tag)">{{ tag }}</blog-pill>
          }
        </div>
      </div>

      @if (post.attributes.image) {
      <img class="post__cover" [src]="post.attributes.image | image" alt="" />
      }

      <analog-markdown [content]="post.content" />

      <footer class="post__foot">
        <a routerLink="/blog" class="linkbtn btn-ghost">← All posts</a>
      </footer>
    </article>
    }
  `,
  styles: [
    `
      .post {
        padding: 48px 0 24px;
      }
      .post__head {
        width: var(--content-width);
        margin: 0 auto 32px;
      }
      .post__back {
        font-family: var(--font-mono);
        font-size: 0.85rem;
        color: var(--fg-muted);
        display: inline-block;
        margin-bottom: 24px;
      }
      .post__back:hover {
        color: var(--fg);
      }
      .post__head h1 {
        margin: 0 0 12px;
      }
      .post__subtitle {
        font-size: 1.2rem;
        color: var(--fg-muted);
        margin: 0 0 18px;
      }
      .post__tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .post__cover {
        display: block;
        width: var(--content-width);
        margin: 0 auto 40px;
        border-radius: var(--radius);
        border: 1px solid var(--border);
      }
      .post__foot {
        width: var(--content-width);
        margin: 56px auto 0;
        padding-top: 24px;
        border-top: 1px solid var(--border);
      }
    `,
  ],
})
export default class BlogPostComponent {
  private doc = inject(DOCUMENT);
  private title = inject(Title);

  readonly post$ = injectContent<PostAttributes>({
    param: 'slug',
    subdirectory: 'posts',
  });

  readonly tagsFor = postTags;
  readonly tagLink = tagLink;

  constructor() {
    // Set the page <title> and a canonical link (e.g. to the original Medium
    // post) so prerendered pages carry the right SEO metadata.
    this.post$.pipe(takeUntilDestroyed()).subscribe((post) => {
      this.title.setTitle(`${post.attributes.title} — anglebrackets`);
      this.setCanonical(post.attributes.canonical);
    });
  }

  private setCanonical(href?: string): void {
    const head = this.doc.head;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!href) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}
