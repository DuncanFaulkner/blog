import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { of } from 'rxjs';
import { PageHeaderComponent } from '../components/page-header/page-header.component';
import { PillComponent } from '../components/pill/pill.component';
import { PreviewCardComponent } from '../components/preview-card/preview-card.component';
import { ImagePipe } from '../pipes/image.pipe';
import { ContentService } from '../services/content.service';

@Component({
  selector: 'portfolio-page',
  imports: [
    AsyncPipe,
    PageHeaderComponent,
    PreviewCardComponent,
    PillComponent,
    ImagePipe,
  ],
  template: `
    <blog-page-header
      eyebrow="Selected work"
      lead="Open-source libraries, side projects and things I've shipped."
      >Portfolio</blog-page-header
    >

    <div class="grid portfolio">
      @for (item of portfolios$ | async; track item.attributes.title) {
      <blog-preview-card
        [title]="item.attributes.title"
        [subtitle]="item.attributes.description"
        [imageUrl]="item.attributes.image | image"
        [linkUrl]="'/portfolio/' + item.slug"
      >
        @if (item.attributes.type) {
        <blog-pill>{{ item.attributes.type }}</blog-pill>
        }
      </blog-preview-card>
      } @empty {
      <p class="empty">Nothing here yet.</p>
      }
    </div>
  `,
  styles: [
    `
      .portfolio {
        width: var(--max-page-width);
        margin: 40px auto;
      }
      .empty {
        color: var(--fg-muted);
      }
    `,
  ],
})
export default class PortfolioComponent {
  private content = inject(ContentService);
  portfolios$ = of(this.content.portfolio);
}
