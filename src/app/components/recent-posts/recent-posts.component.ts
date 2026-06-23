import { AsyncPipe } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { sortPostsByDate, takeArray } from '../../operators';
import { BlogSlugPipe } from '../../pipes/blog-slug.pipe';
import { ImagePipe } from '../../pipes/image.pipe';
import { ContentService } from '../../services/content.service';
import { postTags, tagLink } from '../../utils/tags';
import { PillComponent } from '../pill/pill.component';
import { PreviewCardComponent } from '../preview-card/preview-card.component';

@Component({
  selector: 'blog-recent-posts',
  imports: [AsyncPipe, PreviewCardComponent, ImagePipe, PillComponent, BlogSlugPipe],
  template: `
    <div class="grid">
      @for (post of posts$ | async; track post.slug) {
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
      <p class="empty">No posts yet — check back soon.</p>
      }
    </div>
  `,
  styles: [
    `
      .grid {
        width: var(--max-page-width);
        margin-inline: auto;
      }
      .empty {
        color: var(--fg-muted);
      }
    `,
  ],
})
export class RecentPostsComponent {
  @Input() count = 0;
  private content = inject(ContentService);
  posts$: Observable<any> | undefined;

  readonly tagsFor = postTags;
  readonly tagLink = tagLink;

  ngOnInit() {
    this.posts$ = of(this.content.blogs).pipe(
      sortPostsByDate(),
      takeArray(this.count)
    );
  }
}
