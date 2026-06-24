import { MarkdownComponent, injectContent } from '@analogjs/content';
import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PillComponent } from '../components/pill/pill.component';
import { PortfolioAttributes } from '../models';

@Component({
  selector: 'portfolio-detail',
  imports: [AsyncPipe, PillComponent, MarkdownComponent, RouterLink],
  template: `
    @if (item$ | async; as item) {
    <article class="post">
      <div class="post__head">
        <a routerLink="/portfolio" class="post__back">← Back to portfolio</a>
        @if (item.attributes.type) {
        <p class="eyebrow">{{ item.attributes.type }}</p>
        }
        <h1>{{ item.attributes.title }}</h1>
        @if (item.attributes.subtitle) {
        <p class="post__subtitle">{{ item.attributes.subtitle }}</p>
        }
        @if (item.attributes.url) {
        <div class="post__cta">
          <a class="linkbtn" [href]="item.attributes.url" target="_blank" rel="noopener"
            >View on GitHub →</a
          >
        </div>
        }
      </div>

      <analog-markdown [content]="item.content" />

      <footer class="post__foot">
        <a routerLink="/portfolio" class="linkbtn btn-ghost">← All projects</a>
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
        margin: 0 0 20px;
      }
      .post__cta {
        margin-top: 8px;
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
export default class PortfolioDetailComponent {
  readonly item$ = injectContent<PortfolioAttributes>({
    param: 'slug',
    subdirectory: 'portfolio',
  });
}
