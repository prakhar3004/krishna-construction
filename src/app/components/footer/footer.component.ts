import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConstructionDataService } from '../../services/construction-data.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="bg-[#070707] text-[#f7f4ee] border-t border-[#c8a96a]/25 pt-16 pb-10 px-5 sm:px-8 lg:px-10 relative z-10">
      <div class="max-w-7xl mx-auto">

        <!-- Main Footer Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#f6f2ea]/10">

          <!-- Col 1: Brand Identity -->
          <div class="lg:col-span-5 space-y-5">
            <div class="flex items-center gap-3.5">
              <svg
                class="w-11 h-11 flex-shrink-0"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="7" fill="#0d0d0d" stroke="url(#kcGoldFooter)" stroke-width="1.25" />
                <path d="M9 17.5L20 9.5L31 17.5" stroke="url(#kcGoldFooter)" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" />
                <text x="20" y="29.5" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="14.5" font-weight="600" letter-spacing="1.2" fill="url(#kcGoldFooter)">KC</text>
                <defs>
                  <linearGradient id="kcGoldFooter" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#f0e1be" />
                    <stop offset="0.55" stop-color="#c8a96a" />
                    <stop offset="1" stop-color="#9a7b3d" />
                  </linearGradient>
                </defs>
              </svg>
              <div>
                <span class="text-xs font-hindi text-[#c8a96a] block tracking-wide">{{ dataService.invocation }}</span>
                <h3 class="font-serif-display font-semibold text-2xl sm:text-3xl tracking-[0.06em] uppercase text-[#f7f4ee] m-0 leading-none">
                  Krishna <span class="text-[#c8a96a]">Construction</span>
                </h3>
              </div>
            </div>

            <p class="text-xs uppercase tracking-[0.2em] text-[#c8a870] font-medium">
              Luxury Turnkey Homes &middot; Villas &middot; Independent Floors
            </p>

            <p class="text-sm text-[#f7f4ee]/70 font-light leading-relaxed max-w-md m-0">
              Luxury residential design-build led by Naveen Sharma. Custom villas, independent floors, and structural renovations across Gurugram &amp; Delhi NCR with open-book Cost-Plus billing.
            </p>

            <div class="pt-1 space-y-1.5 text-xs text-[#f7f4ee]/65 font-light">
              <p class="m-0"><span class="text-[#e3cfa8] font-medium">Principal:</span> {{ dataService.founderName }}</p>
              <p class="m-0"><span class="text-[#e3cfa8] font-medium">Office:</span> {{ dataService.fullAddress }}</p>
              <p class="m-0 tabular-nums"><span class="text-[#e3cfa8] font-medium">Direct:</span> +91 97170 77387 &middot; +91 79821 00504</p>
            </div>
          </div>

          <!-- Col 2: Navigation -->
          <div class="lg:col-span-2 space-y-4">
            <h4 class="text-[0.68rem] uppercase tracking-[0.22em] text-[#c8a870] font-semibold">Navigation</h4>
            <ul class="space-y-2.5 text-sm text-[#f6f2ea]/72 font-light list-none p-0 m-0">
              <li><a routerLink="/" fragment="services" class="hover:text-[#e3cfa8] transition-colors">Services</a></li>
              <li><a routerLink="/" fragment="packages" class="hover:text-[#e3cfa8] transition-colors">Packages</a></li>
              <li><a routerLink="/" fragment="visualizer" class="hover:text-[#e3cfa8] transition-colors">Before &amp; After</a></li>
              <li><a routerLink="/" fragment="calculator" class="hover:text-[#e3cfa8] transition-colors">Cost Estimator</a></li>
              <li><a routerLink="/" fragment="portfolio" class="hover:text-[#e3cfa8] transition-colors">Site Archive (29)</a></li>
              <li><a routerLink="/" fragment="standards" class="hover:text-[#e3cfa8] transition-colors">Engineering Standards</a></li>
              <li><a routerLink="/" fragment="contact" class="hover:text-[#e3cfa8] transition-colors">Consultation</a></li>
            </ul>
          </div>

          <!-- Col 3: Guides & Specialties (Internal SEO Links) -->
          <div class="lg:col-span-3 space-y-4">
            <h4 class="text-[0.68rem] uppercase tracking-[0.22em] text-[#c8a870] font-semibold">Guides &amp; Specialties</h4>
            <ul class="space-y-2.5 text-sm text-[#f6f2ea]/72 font-light list-none p-0 m-0">
              <li><a routerLink="/construction-cost-gurugram" class="hover:text-[#e3cfa8] transition-colors">2026 Construction Cost Guide</a></li>
              <li><a routerLink="/luxury-villa-construction" class="hover:text-[#e3cfa8] transition-colors">Luxury Villa Construction</a></li>
              <li><a routerLink="/home-renovation-gurugram" class="hover:text-[#e3cfa8] transition-colors">Home Renovation &amp; Retrofit</a></li>
              <li>HSVP &amp; DTCP Haryana Bye-Laws</li>
              <li>BIS IS:456 / IS:1893 Zone IV</li>
              <li>10-Year Structural Warranty</li>
            </ul>
          </div>

          <!-- Col 4: Service Regions -->
          <div class="lg:col-span-2 space-y-4">
            <h4 class="text-[0.68rem] uppercase tracking-[0.22em] text-[#c8a870] font-semibold">Regions Served</h4>
            <ul class="space-y-2.5 text-sm text-[#f6f2ea]/72 font-light list-none p-0 m-0">
              <li>Golf Course Road</li>
              <li>Golf Course Extension</li>
              <li>Sushant Lok &amp; DLF</li>
              <li>South City &amp; Sectors</li>
              <li>South Delhi &amp; Noida</li>
              <li>Faridabad &amp; NCR</li>
            </ul>
          </div>
        </div>

        <!-- Subtle Assurance Note -->
        <p class="pt-7 text-[0.72rem] text-[#f6f2ea]/48 leading-relaxed max-w-4xl m-0">
          Krishna Construction operates as an independent design-build and general contracting firm headquartered in Gurugram, serving the Delhi NCR region. All structural engineering and execution adhere strictly to the Haryana Building Code, Delhi Unified Building Bye-Laws, Bureau of Indian Standards (BIS), and statutory municipal regulations.
        </p>

        <!-- Bottom Bar -->
        <div class="pt-6 mt-6 border-t border-[#f6f2ea]/10 flex flex-col lg:flex-row items-center justify-between gap-5 text-xs text-[#f6f2ea]/55">
          <div class="text-center lg:text-left">&copy; 2026 Krishna Construction &middot; {{ dataService.founderName }} &middot; Gurugram &amp; Delhi NCR.</div>

          <div class="flex items-center gap-6">
            <a routerLink="/privacy-policy" class="hover:text-[#e3cfa8] transition-colors">Privacy Policy</a>
            <a routerLink="/terms-and-conditions" class="hover:text-[#e3cfa8] transition-colors">Terms &amp; Conditions</a>
            <a [href]="dataService.googleMapsUrl" target="_blank" rel="noopener noreferrer" class="hover:text-[#e3cfa8] transition-colors">Office Location</a>
          </div>
        </div>

        <!-- Agency Credit Bar -->
        <div class="pt-5 mt-5 border-t border-[#f6f2ea]/[0.07] flex items-center justify-center">
          <a
            href="https://yourgrowth.digital"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#111111] border border-[#f6f2ea]/10 hover:border-[#c8a96a]/45 transition-all"
          >
            <img
              src="images/yourgrowth-logo.webp"
              alt="yourgrowth.digital logo"
              width="24"
              height="24"
              loading="lazy"
              class="w-6 h-6 rounded-md object-cover flex-shrink-0 ring-1 ring-white/10"
            />
            <span class="text-[0.7rem] tracking-[0.06em] text-[#f6f2ea]/60 group-hover:text-[#f6f2ea]/85 transition-colors">
              Managed &amp; Developed by
              <strong class="font-semibold text-[#f7f4ee] group-hover:text-[#dfc896] transition-colors ml-0.5">yourgrowth.digital</strong>
            </span>
          </a>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  readonly dataService = inject(ConstructionDataService);
}
