import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SocialMediaComponent } from '../social-media/social-media.component';

@Component({
  selector: 'blog-footer',
  imports: [SocialMediaComponent, RouterLink],
  template: `
    <footer class="site-footer">
      <div class="site-footer__inner">
        <div class="site-footer__brand">
          <a class="brand" routerLink="/">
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
            <span>anglebrackets</span>
          </a>
          <p>Articles on Angular, TypeScript &amp; modern web engineering.</p>
        </div>

        <nav class="site-footer__nav" aria-label="Footer">
          <a routerLink="/blog">Blog</a>
          <a routerLink="/books">Books</a>
          <a routerLink="/portfolio">Portfolio</a>
          <a routerLink="/about">About</a>
        </nav>

        <blog-social-media />
      </div>

      <div class="site-footer__base">
        <p>&copy; {{ year }} anglebrackets.dev — built with Angular &amp; Analog.</p>
      </div>
    </footer>
  `,
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  year = new Date().getFullYear();
}
