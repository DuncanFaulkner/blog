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
            <span class="brand__mark">&lt;/&gt;</span>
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
