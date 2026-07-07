import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'blog-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="site-header__inner">
        <a class="brand" routerLink="/" aria-label="anglebrackets home">
          <span class="brand__mark" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              focusable="false"
            >
              <path d="M4 19 H20 M4 19 L17 6" />
              <path d="M10.5 19 A6.5 6.5 0 0 0 8.6 14.4" stroke-width="1.9" />
            </svg>
          </span>
          <span class="brand__name">anglebrackets</span>
        </a>

        <nav class="nav" aria-label="Primary">
          <a
            routerLink="/"
            routerLinkActive="is-active"
            [routerLinkActiveOptions]="{ exact: true }"
            >Home</a
          >
          <a routerLink="/blog" routerLinkActive="is-active">Blog</a>
          <a routerLink="/books" routerLinkActive="is-active">Books</a>
          <a routerLink="/portfolio" routerLinkActive="is-active">Portfolio</a>
          <a routerLink="/about" routerLinkActive="is-active">About</a>
        </nav>
      </div>
    </header>
  `,
  styleUrl: './header.component.scss',
})
export class HeaderComponent {}
