import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { PromoBannerComponent } from './components/promo-banner/promo-banner.component';
import { CanonicalService } from './services/canonical.service';

@Component({
    selector: 'blog-root',
    imports: [RouterOutlet, HeaderComponent, FooterComponent, PromoBannerComponent],
    template: `
    <blog-promo-banner />
    <blog-header />
    <router-outlet />
    <blog-footer />
  `
})
export class AppComponent {
  constructor() {
    inject(CanonicalService).init();
  }
}
