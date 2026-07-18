import { DOCUMENT, inject, Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

const ORIGIN = 'https://anglebrackets.dev';

/**
 * Keeps a single `<link rel="canonical">` in sync with the current route.
 *
 * - Uses the trailing-slash path form Netlify serves, so the canonical, the
 *   sitemap, and the served URL all agree (no "Page with redirect" in GSC).
 * - Strips the query string and fragment, so referral variants like
 *   `/?source=builtwithangular.dev` consolidate onto the clean URL.
 */
@Injectable({ providedIn: 'root' })
export class CanonicalService {
  private doc = inject(DOCUMENT);
  private router = inject(Router);

  /** Begin syncing the canonical link on every navigation. */
  init(): void {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => this.update());
    // Set it for the initial (already-resolved) route too.
    this.update();
  }

  private update(): void {
    let path = this.router.url.split('#')[0].split('?')[0];
    if (!path.endsWith('/')) path += '/';
    const href = `${ORIGIN}${path}`;

    const head = this.doc.head;
    let link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}
