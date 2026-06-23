import { Component, input } from '@angular/core';

@Component({
  selector: 'blog-pill',
  imports: [],
  template: `
    @if (link()) {
    <a class="tag" [href]="link()"><ng-content /></a>
    } @else {
    <span class="tag"><ng-content /></span>
    }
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
  /** Optional href — when set the pill renders as a link. */
  link = input<string | undefined>();
}
