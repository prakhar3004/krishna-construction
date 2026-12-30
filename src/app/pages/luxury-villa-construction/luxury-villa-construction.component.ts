import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConstructionDataService } from '../../services/construction-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-luxury-villa-construction',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <article class="bg-[var(--bg-canvas)] pt-32 pb-20 px-5 sm:px-8 lg:px-10">
      <div class="max-w-5xl mx-auto space-y-14">

        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <a routerLink="/" class="text-[var(--bronze)] hover:underline">Home</a>
          <span>/</span>
          <span>Luxury Villa &amp; Kothi Construction</span>
        </nav>

        <header class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-[var(--border-strong)]">
          <div class="lg:col-span-7 space-y-5">
            <span class="eyebrow">Turnkey Design-Build &middot; Gurugram &amp; Delhi NCR</span>
            <h1 class="font-serif-display text-4xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.06] m-0">
              Luxury Villa &amp; Kothi Construction <span class="italic font-normal text-[var(--bronze)]">Engineered for Zone IV</span>
            </h1>
            <p class="text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed m-0">
              From bare plot soil testing and DTCP/HSVP building sanctions to imported Italian marble interiors, elevator integration, and Griha Pravesh handover in 9 to 13 months — under one principal builder, {{ dataService.founderName }}.
            </p>
            <div class="flex flex-wrap gap-3 pt-1">
              <a [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I want to discuss turnkey luxury villa construction on my plot in Gurugram / Delhi NCR.')" target="_blank" rel="noopener noreferrer" class="luxury-btn btn-emerald px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em]">
                Schedule Site Survey &rarr;
              </a>
              <a routerLink="/construction-cost-gurugram" class="btn-outline-arch px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em]">
                2026 Cost Guide
              </a>
            </div>
          </div>
          <div class="lg:col-span-5">
            <div class="rounded-2xl overflow-hidden border border-[var(--border-bronze)] shadow-2xl">
              <img src="images/hero-villa.webp" alt="Contemporary luxury villa concept in Gurugram" width="1344" height="756" class="w-full aspect-[4/3] object-cover" />
            </div>
          </div>
        </header>

        <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="arch-card rounded-2xl p-6 space-y-2">
            <span class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--bronze)]">Structure</span>
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">Seismic Zone IV Frame</h2>
            <p class="text-sm text-[var(--text-secondary)] font-light m-0">ETABS-vetted RCC raft foundations, Tata Tiscon / JSW Fe-550D steel, and M-30/M-35 batching tested at NABL labs.</p>
          </div>
          <div class="arch-card rounded-2xl p-6 space-y-2">
            <span class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--bronze)]">Approvals</span>
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">DTCP, HSVP &amp; MCG</h2>
            <p class="text-sm text-[var(--text-secondary)] font-light m-0">Complete zoning demarcation, Vastu layout planning, FAR optimization, rainwater harvesting, and Occupancy Certificate support.</p>
          </div>
          <div class="arch-card rounded-2xl p-6 space-y-2">
            <span class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--bronze)]">Assurance</span>
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">10-Year Warranty</h2>
            <p class="text-sm text-[var(--text-secondary)] font-light m-0">Written 10-year structural warranty, 5-year waterproofing coverage, and 12 months complimentary post-handover maintenance.</p>
          </div>
        </section>

        <section class="arch-card rounded-2xl p-7 sm:p-8 space-y-4">
          <h2 class="font-serif-display text-3xl font-medium text-[var(--text-primary)] m-0">Corridors &amp; Sectors Served</h2>
          <p class="text-sm text-[var(--text-secondary)] font-light leading-relaxed m-0">
            Active and completed residential executions across <strong class="font-medium text-[var(--text-primary)]">Golf Course Road, Golf Course Extension Road, Southern Peripheral Road (SPR), Sushant Lok, DLF Phases, South City 2, Sector 49, Sector 50, Sector 54, Sector 57, Sector 67</strong>, as well as <strong class="font-medium text-[var(--text-primary)]">South Delhi, Noida, and Faridabad</strong>.
          </p>
        </section>

      </div>
    </article>
  `
})
export class LuxuryVillaConstructionComponent implements OnInit {
  readonly dataService = inject(ConstructionDataService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Luxury Villa & Kothi Construction in Gurugram & Delhi NCR | Krishna Construction',
      description: 'Turnkey bespoke villa and independent kothi construction by Naveen Sharma. Seismic Zone IV engineering, DTCP/HSVP sanctions, Italian marble finishes, Cost-Plus billing, and 10-year structural warranty.',
      path: '/luxury-villa-construction',
      image: 'images/hero-villa.webp'
    });
  }
}
