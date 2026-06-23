import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'blog-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="site-header">
      <div class="site-header__inner">
        <a class="brand" routerLink="/" aria-label="anglebrackets home">
          <span class="brand__mark">&lt;/&gt;</span>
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
