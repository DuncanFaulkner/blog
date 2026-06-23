import { MarkdownComponent, injectContent } from '@analogjs/content';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PillComponent } from '../components/pill/pill.component';
import { ImagePipe } from '../pipes/image.pipe';
import { BookAttributes } from '../models';
import { postTags } from '../utils/tags';

@Component({
  selector: 'book-detail',
  imports: [
    AsyncPipe,
    DatePipe,
    PillComponent,
    MarkdownComponent,
    ImagePipe,
    RouterLink,
  ],
  template: `
    @if (book$ | async; as book) {
    <article class="post">
      <div class="post__head">
        <a routerLink="/books" class="post__back">← Back to books</a>
        <p class="eyebrow">{{ book.attributes.date | date : 'MMMM d, yyyy' }}</p>
        <h1>{{ book.attributes.title }}</h1>
        @if (book.attributes.abstract) {
        <p class="post__subtitle">{{ book.attributes.abstract }}</p>
        }
        <div class="post__tags">
          @for (tag of tagsFor(book.attributes); track tag) {
          <blog-pill>{{ tag }}</blog-pill>
          }
        </div>
      </div>

      @if (book.attributes.image) {
      <img class="post__cover" [src]="book.attributes.image | image" alt="" />
      }

      <analog-markdown [content]="book.content" />

      <footer class="post__foot">
        <a routerLink="/books" class="linkbtn btn-ghost">← All books</a>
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
        font-size: 1.15rem;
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
export default class BookDetailComponent {
  readonly book$ = injectContent<BookAttributes>({
    param: 'slug',
    subdirectory: 'books',
  });

  readonly tagsFor = postTags;
}
