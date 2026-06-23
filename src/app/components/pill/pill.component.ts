import { Component, input } from '@angular/core';

@Component({
  selector: 'blog-pill',
  imports: [],
  // Single <ng-content> outlet: rendering it in two @if/@else branches would
  // drop the projected text (content can only project into one outlet). When a
  // link is provided the chip is a real anchor; otherwise href is omitted.
  template: `
    <a class="tag" [attr.href]="link() ?? null"><ng-content /></a>
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }
    `,
  ],
})
export class PillComponent {
  /** Optional href — when set the pill becomes a link to that tag page. */
  link = input<string | undefined>();
}
