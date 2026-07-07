import { Component } from '@angular/core';

/**
 * Site-wide top strip promoting ngbracket. Replaces the old third-party
 * (Bitter Brains) banner that was injected via index.html.
 *
 * The link carries UTM params so the destination can attribute the visit, and
 * we also fire a GA4 event (gtag) on click so clicks are tracked in our own
 * analytics regardless of whether the destination reads the UTM params.
 */
@Component({
  selector: 'blog-promo-banner',
  imports: [],
  template: `
    <aside class="promo" aria-label="ngbracket promotion">
      <a
        class="promo__link"
        [href]="href"
        target="_blank"
        rel="noopener"
        (click)="trackClick()"
      >
        <span class="promo__badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" focusable="false">
            <path
              d="M9 5 3 12l6 7M15 5l6 7-6 7"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linejoin="round"
              stroke-linecap="round"
            />
          </svg>
        </span>
        <span class="promo__text">
          Ship polished Angular UIs faster with the
          <strong>ngbracket component library</strong> — production-ready
          components built for modern Angular.
        </span>
        <span class="promo__cta">Explore ngbracket&nbsp;&rarr;</span>
      </a>
    </aside>
  `,
  styles: [
    `
      /* ngbracket brand palette (Material cyan → orange). */
      .promo {
        --ng-cyan: #22c9e0;
        --ng-orange: #ff9e57;
        --ng-gradient: linear-gradient(135deg, var(--ng-cyan), var(--ng-orange));
        background: linear-gradient(
            90deg,
            rgba(34, 201, 224, 0.14),
            rgba(255, 158, 87, 0.14)
          ),
          var(--surface-2);
        border-top: 1px solid rgba(34, 201, 224, 0.35);
        border-bottom: 1px solid var(--border-strong);
      }
      .promo__link {
        width: var(--max-page-width);
        margin-inline: auto;
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 18px 0;
        color: var(--fg);
        text-decoration: none;
        font-size: 0.95rem;
      }
      .promo__badge {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        color: #06131a;
        background: var(--ng-gradient);
        border-radius: 10px;
        box-shadow: 0 6px 20px -6px rgba(34, 201, 224, 0.55);
      }
      .promo__badge svg {
        display: block;
      }
      .promo__text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .promo__text strong {
        color: var(--fg);
        font-weight: 600;
      }
      .promo__cta {
        flex: none;
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        font-weight: 700;
        color: #fff;
        background: var(--ng-cyan);
        padding: 8px 16px;
        border-radius: 999px;
        white-space: nowrap;
        box-shadow: 0 6px 20px -8px rgba(34, 201, 224, 0.7);
        transition: transform 0.2s var(--ease), background 0.2s var(--ease);
      }
      .promo__link:hover .promo__cta {
        transform: translateX(2px);
        background: color-mix(in srgb, var(--ng-cyan) 88%, #fff);
      }
      @media (max-width: 720px) {
        .promo__text {
          display: none;
        }
        .promo__link {
          justify-content: space-between;
        }
      }
    `,
  ],
})
export class PromoBannerComponent {
  /** Destination with UTM attribution for the promoted project. */
  readonly href =
    'https://ngbracket.com/?utm_source=anglebrackets&utm_medium=banner&utm_campaign=ngbracket-promo';

  /** Fire a GA4 event so the click is tracked in our own analytics. */
  trackClick(): void {
    const gtag = (globalThis as unknown as { gtag?: (...args: unknown[]) => void })
      .gtag;
    gtag?.('event', 'select_promotion', {
      promotion_id: 'ngbracket-banner',
      promotion_name: 'ngbracket top banner',
      link_url: this.href,
    });
  }
}
