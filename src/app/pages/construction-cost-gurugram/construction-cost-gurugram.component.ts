import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConstructionDataService } from '../../services/construction-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-construction-cost-gurugram',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <article class="bg-[var(--bg-canvas)] pt-32 pb-20 px-5 sm:px-8 lg:px-10">
      <div class="max-w-5xl mx-auto space-y-14">

        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <a routerLink="/" class="text-[var(--bronze)] hover:underline">Home</a>
          <span>/</span>
          <span>Construction Cost Guide Gurugram 2026</span>
        </nav>

        <!-- Hero + Direct Answer Capsule (AEO / AI Overview Snippet) -->
        <header class="space-y-6 pb-10 border-b border-[var(--border-strong)]">
          <span class="eyebrow">2026 Cost Benchmark &middot; Gurugram &amp; Delhi NCR</span>
          <h1 class="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] leading-[1.06] m-0">
            House Construction Cost <span class="italic font-normal text-[var(--bronze)]">in Gurugram (2026 Guide)</span>
          </h1>
          <div class="rounded-2xl bg-[var(--bg-surface)] border-l-2 border-l-[var(--bronze)] border border-[var(--border-subtle)] p-6 space-y-2">
            <span class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--bronze)] block">Quick Answer</span>
            <p class="text-sm sm:text-base text-[var(--text-primary)] font-light leading-relaxed m-0">
              In 2026, turnkey residential construction in Gurugram starts at <strong class="font-semibold">₹1,850/sq.ft</strong> (Silver Essential), <strong class="font-semibold">₹2,150/sq.ft</strong> (Gold Premium), <strong class="font-semibold">₹2,750/sq.ft</strong> (Diamond Luxury with Italian marble), and <strong class="font-semibold">₹3,600/sq.ft</strong> (Platinum Bespoke). For a typical 250 sq. yd stilt-plus-4 home (~6,480 sq.ft built-up), budgets range from <strong class="font-semibold">₹1.20 Crore to ₹2.33 Crore</strong>.
            </p>
          </div>
          <p class="text-xs text-[var(--text-muted)] m-0">
            Authored by {{ dataService.founderName }}, Principal Builder &middot; Last updated December 31, 2026 &middot; Rates include GST, drawings &amp; site supervision.
          </p>
        </header>

        <!-- Plot Size Budget Matrix -->
        <section class="space-y-5">
          <div>
            <span class="eyebrow">Budget Table</span>
            <h2 class="font-serif-display text-3xl sm:text-4xl font-medium text-[var(--text-primary)] mt-2 m-0">
              Estimated Total Cost by Plot Size (Stilt + 4 Floors)
            </h2>
            <p class="text-sm text-[var(--text-secondary)] font-light mt-2 m-0">
              Calculated at 72% typical ground coverage (<code class="text-xs bg-[var(--bg-inset)] px-1.5 py-0.5 rounded">Sq.Yd &times; 9 &times; 0.72 &times; Floors &times; Rate</code>).
            </p>
          </div>

          <div class="overflow-x-auto arch-card rounded-2xl">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="border-b border-[var(--border-strong)] bg-[var(--bg-surface)] text-[0.68rem] uppercase tracking-[0.16em] text-[var(--bronze)]">
                  <th class="py-4 px-5 font-semibold">Plot Size</th>
                  <th class="py-4 px-4 font-semibold">Built-Up</th>
                  <th class="py-4 px-4 font-semibold">Silver (₹1,850)</th>
                  <th class="py-4 px-4 font-semibold">Gold (₹2,150)</th>
                  <th class="py-4 px-4 font-semibold">Diamond (₹2,750)</th>
                  <th class="py-4 px-4 font-semibold">Platinum (₹3,600)</th>
                  <th class="py-4 px-5 font-semibold">Timeline</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)] tabular-nums">
                @for (row of plotMatrix; track row.plot) {
                  <tr class="hover:bg-[var(--bg-surface)]/50 transition-colors">
                    <td class="py-3.5 px-5 font-medium text-[var(--text-primary)] whitespace-nowrap">{{ row.plot }}</td>
                    <td class="py-3.5 px-4 whitespace-nowrap">{{ row.builtUp }}</td>
                    <td class="py-3.5 px-4 whitespace-nowrap">{{ row.silver }}</td>
                    <td class="py-3.5 px-4 whitespace-nowrap">{{ row.gold }}</td>
                    <td class="py-3.5 px-4 font-semibold text-[var(--bronze)] whitespace-nowrap">{{ row.diamond }}</td>
                    <td class="py-3.5 px-4 whitespace-nowrap">{{ row.platinum }}</td>
                    <td class="py-3.5 px-5 whitespace-nowrap">{{ row.time }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </section>

        <!-- Cost-Plus vs Lump-Sum Comparison Table -->
        <section class="space-y-5">
          <div>
            <span class="eyebrow">Contract Selection</span>
            <h2 class="font-serif-display text-3xl sm:text-4xl font-medium text-[var(--text-primary)] mt-2 m-0">
              Cost-Plus vs. Lump-Sum Construction Contracts
            </h2>
          </div>

          <div class="overflow-x-auto arch-card rounded-2xl">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="border-b border-[var(--border-strong)] bg-[var(--bg-surface)] text-[0.68rem] uppercase tracking-[0.16em] text-[var(--bronze)]">
                  <th class="py-4 px-5 font-semibold">Criterion</th>
                  <th class="py-4 px-5 font-semibold">Cost-Plus (Recommended)</th>
                  <th class="py-4 px-5 font-semibold">Lump-Sum (Fixed Price)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)]">
                <tr><td class="py-3.5 px-5 font-medium text-[var(--text-primary)]">Billing Transparency</td><td class="py-3.5 px-5">Actual wholesale GST invoices &amp; weighbridge slips</td><td class="py-3.5 px-5">Single fixed price per 80-page BOQ</td></tr>
                <tr><td class="py-3.5 px-5 font-medium text-[var(--text-primary)]">Typical Savings</td><td class="py-3.5 px-5 text-[var(--bronze)] font-medium">8–10% lower vs. standard markups</td><td class="py-3.5 px-5">Zero escalation guarantee</td></tr>
                <tr><td class="py-3.5 px-5 font-medium text-[var(--text-primary)]">Mid-Build Upgrades</td><td class="py-3.5 px-5">Swap marble, fittings &amp; specs anytime</td><td class="py-3.5 px-5">Handled via signed variation order</td></tr>
                <tr><td class="py-3.5 px-5 font-medium text-[var(--text-primary)]">Best Suited For</td><td class="py-3.5 px-5">Luxury homes, custom villas &amp; end-users</td><td class="py-3.5 px-5">Bank-loan builds &amp; fixed-cap investors</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Cost Allocation & Payment Milestones (100%) -->
        <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="arch-card rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">Where Your Budget Goes</h2>
            <ul class="space-y-2.5 list-none p-0 m-0 text-sm text-[var(--text-secondary)] tabular-nums">
              <li class="flex justify-between border-b border-[var(--border-subtle)] pb-2"><span>Civil Structure &amp; RCC</span><strong class="text-[var(--bronze)]">46%</strong></li>
              <li class="flex justify-between border-b border-[var(--border-subtle)] pb-2"><span>Flooring, Marble &amp; Finishes</span><strong class="text-[var(--bronze)]">24%</strong></li>
              <li class="flex justify-between border-b border-[var(--border-subtle)] pb-2"><span>MEP, Plumbing &amp; Wiring</span><strong class="text-[var(--bronze)]">14%</strong></li>
              <li class="flex justify-between border-b border-[var(--border-subtle)] pb-2"><span>Woodwork, Doors &amp; Glazing</span><strong class="text-[var(--bronze)]">11%</strong></li>
              <li class="flex justify-between"><span>Architectural Plans &amp; Sanctions</span><strong class="text-[var(--bronze)]">5%</strong></li>
            </ul>
          </div>

          <div class="arch-card rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">Payment Milestones (100%)</h2>
            <ul class="space-y-2.5 list-none p-0 m-0 text-sm text-[var(--text-secondary)] tabular-nums">
              <li class="flex justify-between border-b border-[var(--border-subtle)] pb-2"><span>1. Foundation Raft &amp; Demarcation</span><strong class="text-[var(--bronze)]">15%</strong></li>
              <li class="flex justify-between border-b border-[var(--border-subtle)] pb-2"><span>2. Stilt / Ground Slab</span><strong class="text-[var(--bronze)]">15%</strong></li>
              <li class="flex justify-between border-b border-[var(--border-subtle)] pb-2"><span>3. Superstructure Floor Slabs</span><strong class="text-[var(--bronze)]">25%</strong></li>
              <li class="flex justify-between border-b border-[var(--border-subtle)] pb-2"><span>4. Brickwork, Plaster &amp; MEP</span><strong class="text-[var(--bronze)]">20%</strong></li>
              <li class="flex justify-between border-b border-[var(--border-subtle)] pb-2"><span>5. Flooring, Marble &amp; Woodwork</span><strong class="text-[var(--bronze)]">20%</strong></li>
              <li class="flex justify-between"><span>6. Snag Clearance &amp; Handover</span><strong class="text-[var(--bronze)]">5%</strong></li>
            </ul>
          </div>
        </section>

        <!-- Internal Related Guides + CTA -->
        <section class="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-bronze)] p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div class="space-y-2 max-w-xl">
            <h2 class="font-serif-display text-2xl sm:text-3xl font-medium text-[var(--text-primary)] m-0">
              Need an Exact BOQ for Your Plot?
            </h2>
            <p class="text-sm text-[var(--text-secondary)] font-light m-0">
              Use our interactive estimator or connect directly with {{ dataService.founderName }} for a site survey. Also explore
              <a routerLink="/luxury-villa-construction" class="text-[var(--bronze)] underline">Luxury Villa Construction</a> and
              <a routerLink="/home-renovation-gurugram" class="text-[var(--bronze)] underline">Home Renovation</a>.
            </p>
          </div>
          <div class="flex flex-wrap gap-3 flex-shrink-0">
            <a routerLink="/" fragment="calculator" class="luxury-btn btn-emerald px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em]">
              Open Estimator
            </a>
            <a [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I read the 2026 Construction Cost Guide and would like an exact BOQ for my plot.')" target="_blank" rel="noopener noreferrer" class="btn-outline-arch px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em]">
              WhatsApp Desk
            </a>
          </div>
        </section>

      </div>
    </article>
  `
})
export class ConstructionCostGurugramComponent implements OnInit {
  readonly dataService = inject(ConstructionDataService);
  private readonly seo = inject(SeoService);

  readonly plotMatrix = [
    { plot: '150 sq. yd', builtUp: '3,888 sq.ft', silver: '₹71.9 L', gold: '₹83.6 L', diamond: '₹1.07 Cr', platinum: '₹1.40 Cr', time: '~11 mo' },
    { plot: '250 sq. yd', builtUp: '6,480 sq.ft', silver: '₹1.20 Cr', gold: '₹1.39 Cr', diamond: '₹1.78 Cr', platinum: '₹2.33 Cr', time: '~11 mo' },
    { plot: '350 sq. yd', builtUp: '9,072 sq.ft', silver: '₹1.68 Cr', gold: '₹1.95 Cr', diamond: '₹2.49 Cr', platinum: '₹3.27 Cr', time: '~11 mo' },
    { plot: '500 sq. yd', builtUp: '12,960 sq.ft', silver: '₹2.40 Cr', gold: '₹2.79 Cr', diamond: '₹3.56 Cr', platinum: '₹4.67 Cr', time: '~13 mo' }
  ];

  ngOnInit(): void {
    this.seo.update({
      title: 'House Construction Cost in Gurugram 2026 (₹/sq.ft Guide) | Krishna Construction',
      description: 'Complete 2026 house construction cost guide in Gurugram: ₹1,850 to ₹3,600/sq.ft packages, 150–500 sq. yd budget table, Cost-Plus vs Lump-Sum contracts, and 100% milestone payment schedule.',
      path: '/construction-cost-gurugram'
    });
  }
}
