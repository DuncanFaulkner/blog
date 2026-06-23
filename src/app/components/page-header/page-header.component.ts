import { Component, input } from '@angular/core';

@Component({
  selector: 'blog-page-header',
  imports: [],
  template: `
    <header class="page-header">
      <div class="page-header__inner">
        @if (eyebrow()) {
        <p class="eyebrow">{{ eyebrow() }}</p>
        }
        <h1><ng-content /></h1>
        @if (lead()) {
        <p class="page-header__lead">{{ lead() }}</p>
        }
      </div>
    </header>
  `,
  styleUrl: './page-header.component.scss',
})
export class PageHeaderComponent {
  eyebrow = input<string | undefined>();
  lead = input<string | undefined>();
}
