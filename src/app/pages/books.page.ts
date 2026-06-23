import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { of } from 'rxjs';
import { PageHeaderComponent } from '../components/page-header/page-header.component';
import { PillComponent } from '../components/pill/pill.component';
import { PreviewCardComponent } from '../components/preview-card/preview-card.component';
import { SortBooksByDate } from '../operators/sortBooksByDate';
import { BookSlugPipe } from '../pipes/books-slug.pipe';
import { ImagePipe } from '../pipes/image.pipe';
import { ContentService } from '../services/content.service';
import { postTags } from '../utils/tags';

@Component({
  selector: 'book-list',
  imports: [
    PageHeaderComponent,
    AsyncPipe,
    PreviewCardComponent,
    PillComponent,
    ImagePipe,
    BookSlugPipe,
  ],
  template: `
    <blog-page-header
      eyebrow="Bookshelf"
      lead="Short, practical books I've written on Angular and Angular Material."
      >Books</blog-page-header
    >

    <div class="grid books">
      @for (book of books$ | async; track book.slug) {
      <blog-preview-card
        [title]="book.attributes.title"
        [subtitle]="book.attributes.abstract"
        [imageUrl]="book.attributes.image | image"
        [date]="book.attributes.date"
        [linkUrl]="book.slug | bookSlug"
      >
        @for (tag of tagsFor(book.attributes); track tag) {
        <blog-pill>{{ tag }}</blog-pill>
        }
      </blog-preview-card>
      } @empty {
      <p class="empty">No books published yet.</p>
      }
    </div>
  `,
  styles: [
    `
      .books {
        width: var(--max-page-width);
        margin: 40px auto;
      }
      .empty {
        color: var(--fg-muted);
      }
    `,
  ],
})
export default class BooksComponent {
  private content = inject(ContentService);
  books$ = of(this.content.books).pipe(SortBooksByDate());
  readonly tagsFor = postTags;
}
