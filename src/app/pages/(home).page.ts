import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RecentPostsComponent } from '../components/recent-posts/recent-posts.component';
import { SocialMediaComponent } from '../components/social-media/social-media.component';

@Component({
  selector: 'blog-home',
  imports: [RecentPostsComponent, SocialMediaComponent, RouterLink],
  template: `
    <section class="hero">
      <div class="hero__inner">
        <p class="eyebrow">Angular · TypeScript · Modern web</p>
        <h1 class="hero__title">
          Hi, I'm Duncan — I build applications with
          <span class="grad">Angular</span> and write about it.
        </h1>
        <p class="hero__lead">
          Three decades of software engineering, with the last ten deep in
          Angular and Angular Material. I'm also the maintainer of
          <a
            class="u-link"
            href="https://www.npmjs.com/package/@ngbracket/ngx-layout"
            >&#64;ngbracket/ngx-layout</a
          >
          &nbsp;<small> (formerly &#64;angular/flex-layout)</small>. This is
          where I share what I learn.
        </p>
        <div class="hero__actions">
          <a routerLink="/blog" class="linkbtn">Read the blog →</a>
          <a routerLink="/about" class="linkbtn btn-ghost">About me</a>
        </div>
        <blog-social-media />
      </div>
    </section>

    <section class="latest">
      <div class="latest__head">
        <h2>Latest posts</h2>
        <a routerLink="/blog" class="u-link">See all posts</a>
      </div>
      <blog-recent-posts [count]="3" />
    </section>
  `,
  styles: [
    `
      .hero {
        border-bottom: 1px solid var(--border);
      }
      .hero__inner {
        width: var(--max-page-width);
        margin-inline: auto;
        padding: 96px 0 72px;
        max-width: 860px;
      }
      .hero__title {
        font-size: clamp(2.4rem, 6vw, 4rem);
        margin: 0 0 20px;
      }
      .grad {
        background: var(--brand-gradient);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .hero__lead {
        font-size: 1.2rem;
        color: var(--fg-muted);
        max-width: 640px;
        margin-bottom: 28px;
      }
      .hero__actions {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        margin-bottom: 32px;
      }
      .latest {
        width: var(--max-page-width);
        margin: 64px auto;
      }
      .latest__head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 28px;
      }
      .latest__head h2 {
        margin: 0;
      }
    `,
  ],
})
export default class HomeComponent {}
