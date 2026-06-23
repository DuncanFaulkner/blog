import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../components/page-header/page-header.component';
import { RecentPostsComponent } from '../components/recent-posts/recent-posts.component';

@Component({
  selector: 'blog-page',
  imports: [PageHeaderComponent, RecentPostsComponent, RouterLink],
  template: `
    <blog-page-header
      eyebrow="Writing"
      lead="Notes, deep-dives and how-tos on Angular, Angular Material, TypeScript and building for the modern web."
      >Blog</blog-page-header
    >

    <div class="blog-list">
      <p class="blog-list__browse">
        Browse by <a routerLink="/tags" class="u-link">topic →</a>
      </p>
      <blog-recent-posts />
    </div>
  `,
  styles: [
    `
      .blog-list {
        margin: 40px 0 24px;
      }
      .blog-list__browse {
        width: var(--max-page-width);
        margin: 0 auto 24px;
        font-family: var(--font-mono);
        font-size: 0.9rem;
        color: var(--fg-muted);
      }
    `,
  ],
})
export default class BlogListComponent {}
