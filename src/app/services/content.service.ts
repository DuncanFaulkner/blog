import {
  injectContentFiles,
  InjectContentFilesFilterFunction,
} from '@analogjs/content';
import { Injectable } from '@angular/core';
import {
  BookAttributes,
  PortfolioAttributes,
  PostAttributes,
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class ContentService {
  // NB: Analog 2.x reports content filenames as `src/content/...` (no leading
  // slash), so match on `content/<dir>/` to stay slash-agnostic.
  private readonly postContentFn: InjectContentFilesFilterFunction<PostAttributes> =
    (contentFile) => contentFile.filename.includes('content/posts/');
  readonly blogs = injectContentFiles<PostAttributes>(this.postContentFn);

  private readonly booksFilterFn: InjectContentFilesFilterFunction<BookAttributes> =
    (contentFile) => contentFile.filename.includes('content/books/');
  readonly books = injectContentFiles<BookAttributes>(this.booksFilterFn);

  private readonly portfolioFilterFn: InjectContentFilesFilterFunction<PortfolioAttributes> =
    (contentFile) => contentFile.filename.includes('content/portfolio/');
  readonly portfolio = injectContentFiles<PortfolioAttributes>(
    this.portfolioFilterFn
  );
}
