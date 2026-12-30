import { Component, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ConstructionDataService } from '../../services/construction-data.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header
      class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      [class.py-4]="useTransparentHeroNav()"
      [class.py-3]="!useTransparentHeroNav()"
      [class.backdrop-blur-xl]="!useTransparentHeroNav()"
      [class.border-b]="!useTransparentHeroNav()"
      [style.background]="useTransparentHeroNav() ? 'linear-gradient(180deg, rgba(6,6,6,0.78) 0%, rgba(6,6,6,0.18) 72%, transparent 100%)' : 'var(--nav-scrolled-bg)'"
      [style.border-color]="useTransparentHeroNav() ? 'transparent' : 'var(--nav-scrolled-border)'"
    >
      <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-11 flex items-center justify-between gap-6">

        <!-- Left: Minimalist Architectural KC Monogram + Wordmark -->
        <a routerLink="/" class="flex items-center gap-3 group flex-shrink-0">
          <svg
            class="w-9 h-9 flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="7" fill="#0d0d0d" stroke="url(#kcGold)" stroke-width="1.25" />
            <path d="M9 17.5L20 9.5L31 17.5" stroke="url(#kcGold)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
            <text
              x="20"
              y="29.5"
              text-anchor="middle"
              font-family="Cormorant Garamond, Georgia, serif"
              font-size="14.5"
              font-weight="600"
              letter-spacing="1.2"
              fill="url(#kcGold)"
            >KC</text>
            <defs>
              <linearGradient id="kcGold" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop stop-color="#f0e1be" />
                <stop offset="0.55" stop-color="#c8a96a" />
                <stop offset="1" stop-color="#9a7b3d" />
              </linearGradient>
            </defs>
          </svg>

          <div class="flex flex-col leading-none">
            <span
              class="font-serif-display font-semibold text-[1.18rem] tracking-[0.14em] uppercase"
              [style.color]="useTransparentHeroNav() ? '#f7f4ee' : 'var(--text-primary)'"
            >
              Krishna
            </span>
            <span
              class="text-[0.55rem] font-medium tracking-[0.3em] uppercase mt-1"
              [style.color]="useTransparentHeroNav() ? '#c8a96a' : 'var(--bronze)'"
            >
              Construction
            </span>
          </div>
        </a>

        <!-- Center: Clean, Concise Single-Line Navigation -->
        <nav
          aria-label="Primary"
          class="hidden lg:flex items-center gap-7 xl:gap-9 text-[0.8rem] font-normal tracking-[0.03em] whitespace-nowrap"
          [style.color]="useTransparentHeroNav() ? 'rgba(247,244,238,0.84)' : 'var(--text-secondary)'"
        >
          <a routerLink="/" fragment="services" class="hover:text-[var(--bronze)] transition-colors">Services</a>
          <a routerLink="/" fragment="packages" class="hover:text-[var(--bronze)] transition-colors">Packages</a>
          <a routerLink="/" fragment="visualizer" class="hover:text-[var(--bronze)] transition-colors">Work</a>
          <a routerLink="/" fragment="calculator" class="hover:text-[var(--bronze)] transition-colors">Estimator</a>
          <a routerLink="/" fragment="portfolio" class="hover:text-[var(--bronze)] transition-colors inline-flex items-baseline gap-1">
            <span>Gallery</span>
            <sup
              class="text-[0.6rem] font-medium tabular-nums"
              [style.color]="useTransparentHeroNav() ? '#c8a96a' : 'var(--bronze)'"
            >29</sup>
          </a>
        </nav>

        <!-- Right: Balanced Utility & Tailored Action -->
        <div class="flex items-center gap-3 flex-shrink-0">
          <!-- Phone (shown on wide screens with subtle separator) -->
          <a
            [href]="'tel:+91' + dataService.primaryPhone"
            class="hidden 2xl:inline-flex items-center gap-2 text-[0.78rem] font-medium tabular-nums tracking-[0.02em] pr-3 border-r transition-colors hover:text-[var(--bronze)]"
            [style.color]="useTransparentHeroNav() ? 'rgba(247,244,238,0.85)' : 'var(--text-secondary)'"
            [style.border-color]="useTransparentHeroNav() ? 'rgba(247,244,238,0.18)' : 'var(--border-strong)'"
            title="Call Naveen Sharma"
          >
            +91 97170 77387
          </a>

          <!-- Theme Switcher -->
          <button
            type="button"
            (click)="dataService.toggleTheme()"
            class="w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer flex-shrink-0"
            [style.border-color]="useTransparentHeroNav() ? 'rgba(247,244,238,0.22)' : 'var(--border-strong)'"
            [style.color]="useTransparentHeroNav() ? '#dfc896' : 'var(--bronze)'"
            [style.background-color]="useTransparentHeroNav() ? 'rgba(10,10,10,0.40)' : 'transparent'"
            [attr.aria-label]="dataService.isDarkMode() ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
            [title]="dataService.isDarkMode() ? 'Light Mode' : 'Dark Mode'"
          >
            @if (dataService.isDarkMode()) {
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1.5m0 15V21m9-9h-1.5M4.5 12H3m15.36-6.36l-1.06 1.06M6.7 17.3l-1.06 1.06m12.72 0l-1.06-1.06M6.7 6.7L5.64 5.64M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            } @else {
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            }
          </button>

          <!-- Sleek Tailored Primary CTA -->
          <button
            type="button"
            (click)="dataService.openConsultationModal('Private Consultation & Estimate')"
            class="luxury-btn hidden sm:inline-flex items-center justify-center rounded-full px-5 h-9 text-[0.72rem] font-semibold uppercase tracking-[0.12em] cursor-pointer whitespace-nowrap flex-shrink-0"
            [class.btn-bronze]="useTransparentHeroNav()"
            [class.btn-emerald]="!useTransparentHeroNav()"
          >
            Get Quote
          </button>

          <!-- Mobile Drawer Trigger -->
          <button
            type="button"
            (click)="toggleMobileMenu()"
            class="lg:hidden w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer flex-shrink-0"
            [style.border-color]="useTransparentHeroNav() ? 'rgba(247,244,238,0.26)' : 'var(--border-strong)'"
            [style.color]="useTransparentHeroNav() ? '#f7f4ee' : 'var(--text-primary)'"
            [style.background-color]="useTransparentHeroNav() ? 'rgba(10,10,10,0.40)' : 'transparent'"
            aria-label="Toggle Menu"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              @if (!isMobileMenuOpen()) {
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M4 7.5h16M4 12h16M4 16.5h16" />
              } @else {
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M6 18L18 6M6 6l12 12" />
              }
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu Drawer -->
      @if (isMobileMenuOpen()) {
        <div class="lg:hidden mt-3 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-6 py-6 space-y-5 shadow-2xl max-h-[85vh] overflow-y-auto">
          <div class="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
            <span class="font-serif-display text-lg font-semibold tracking-wider uppercase text-[var(--text-primary)]">
              Krishna <span class="text-[var(--bronze)]">Construction</span>
            </span>
            <span class="text-xs font-hindi text-[var(--bronze)]">{{ dataService.invocation }}</span>
          </div>

          <nav class="flex flex-col divide-y divide-[var(--border-subtle)] font-serif-display text-xl text-[var(--text-primary)]">
            <a routerLink="/" fragment="services" (click)="closeMobileMenu()" class="py-3 flex items-center justify-between hover:text-[var(--bronze)]">
              <span>Services</span><span class="text-sm text-[var(--bronze)]">&rarr;</span>
            </a>
            <a routerLink="/" fragment="packages" (click)="closeMobileMenu()" class="py-3 flex items-center justify-between hover:text-[var(--bronze)]">
              <span>Packages</span><span class="text-sm text-[var(--bronze)]">&rarr;</span>
            </a>
            <a routerLink="/" fragment="visualizer" (click)="closeMobileMenu()" class="py-3 flex items-center justify-between hover:text-[var(--bronze)]">
              <span>Before &amp; After</span><span class="text-sm text-[var(--bronze)]">&rarr;</span>
            </a>
            <a routerLink="/" fragment="calculator" (click)="closeMobileMenu()" class="py-3 flex items-center justify-between hover:text-[var(--bronze)]">
              <span>Estimator</span><span class="text-sm text-[var(--bronze)]">&rarr;</span>
            </a>
            <a routerLink="/" fragment="portfolio" (click)="closeMobileMenu()" class="py-3 flex items-center justify-between hover:text-[var(--bronze)]">
              <span>Site Gallery</span>
              <span class="text-xs font-sans font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bronze-soft)] text-[var(--bronze)]">29</span>
            </a>
          </nav>

          <div class="pt-2 flex flex-col gap-2.5">
            <a
              [href]="'tel:+91' + dataService.primaryPhone"
              class="w-full text-center py-3 rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] text-xs font-semibold uppercase tracking-[0.14em] tabular-nums"
            >
              Call +91 97170 77387
            </a>
            <a
              [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I want to discuss bespoke house construction in Gurugram / Delhi NCR.')"
              target="_blank"
              rel="noopener noreferrer"
              class="luxury-btn btn-emerald w-full text-center py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Chat on WhatsApp &rarr;
            </a>
          </div>
        </div>
      }
    </header>
  `
})
export class NavbarComponent {
  readonly dataService = inject(ConstructionDataService);
  private readonly router = inject(Router);

  readonly isScrolled = signal<boolean>(false);
  readonly isHomeRoute = signal<boolean>(true);
  readonly isMobileMenuOpen = signal<boolean>(false);

  constructor() {
    this.isHomeRoute.set(this.router.url === '/' || this.router.url.startsWith('/#'));
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => {
        const clean = e.urlAfterRedirects.split('#')[0];
        this.isHomeRoute.set(clean === '/' || clean === '');
      });
  }

  useTransparentHeroNav(): boolean {
    return this.isHomeRoute() && !this.isScrolled() && !this.isMobileMenuOpen();
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 40);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }
}
