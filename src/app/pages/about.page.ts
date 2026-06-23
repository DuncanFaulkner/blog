import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../components/page-header/page-header.component';
import { SocialMediaComponent } from '../components/social-media/social-media.component';

@Component({
  selector: 'about-page',
  imports: [PageHeaderComponent, SocialMediaComponent, RouterLink],
  template: `
    <blog-page-header eyebrow="About">Hello 👋</blog-page-header>

    <section class="about">
      <p>
        Hi there! I'm Duncan. I've been a software engineer for three decades,
        and for the last ten years I've worked with Angular. I've written
        several short books on Angular and Angular Material — you'll find them
        in the <a class="u-link" routerLink="/books">Books</a> section. I've
        recently published a book called "Modern Web Development with Angular"
        and I'm currently working on a book for Angular Material.
      </p>
      <p>
        I also love sharing what I learn with the Angular community, and have
        written a number of posts you can find them here:
      </p>
      <ul>
        <li>
          <a class="u-link" href=" https://medium.com/@anglebrackets-dev"
            >Anglebrackets</a
          >
        </li>
        <li><a class="u-link" href="https://medium.com/ngconf">ngconf</a></li>
        <li>
          <a class="u-link" href="https://www.angulartraining.com/"
            >Angular Training Company</a
          >.
        </li>
        <li>
          I'm also the maintainer of
          <a
            class="u-link"
            href="https://www.npmjs.com/package/@ngbracket/ngx-layout"
            >&#64;ngbracket/ngx-layout</a
          >
          (formerly &#64;angular/flex-layout).
        </li>
      </ul>

      <p>
        Please feel free to reach out if you'd like to know more about me or
        what I'm working on — I'd love to hear from you.
      </p>

      <div class="about__connect">
        <blog-social-media />
        <a routerLink="/blog" class="linkbtn">Read the blog →</a>
      </div>
    </section>
  `,
  styles: [
    `
      .about {
        width: var(--content-width);
        margin: 48px auto;
        font-size: 1.1rem;
      }
      .about p {
        color: var(--fg);
      }
      .about__connect {
        display: flex;
        align-items: center;
        gap: 24px;
        flex-wrap: wrap;
        margin-top: 40px;
        padding-top: 28px;
        border-top: 1px solid var(--border);
      }
    `,
  ],
})
export default class AboutComponent {}
