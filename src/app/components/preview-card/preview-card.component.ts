import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'blog-preview-card',
  imports: [DatePipe],
  template: `
    @let link = linkUrl();
    <article class="card">
      @if (imageUrl()) {
      <a
        class="card__media"
        [class.card__media--nolink]="!link"
        [href]="link"
        [style.background-image]="'url(' + imageUrl() + ')'"
        [attr.aria-hidden]="link ? null : true"
        tabindex="-1"
      ></a>
      }
      <div class="card__body">
        @if (date()) {
        <time class="card__date">{{ date() | date : 'MMM d, yyyy' }}</time>
        }

        <h3 class="card__title">
          @if (link) {
          <a [href]="link">{{ title() }}</a>
          } @else {
          {{ title() }}
          }
        </h3>

        @if (subtitle()) {
        <p class="card__excerpt">{{ subtitle() }}</p>
        }

        <div class="card__tags">
          <ng-content />
        </div>
      </div>
    </article>
  `,
  styleUrl: './preview-card.component.scss',
})
export class PreviewCardComponent {
  linkUrl = input<string | undefined>();
  imageUrl = input<string | undefined>();
  title = input.required<string | undefined>();
  subtitle = input<string | undefined | null>();
  date = input<string | undefined | null>();
}
