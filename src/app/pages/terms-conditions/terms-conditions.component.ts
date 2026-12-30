import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConstructionDataService } from '../../services/construction-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-terms-conditions',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-[var(--bg-canvas)] pt-32 pb-20 px-5 sm:px-8 lg:px-10">
      <div class="max-w-4xl mx-auto">

        <div class="mb-8">
          <a
            routerLink="/"
            class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--bronze)] hover:text-[var(--emerald-text)] transition-colors"
          >
            <span>&larr;</span>
            <span>Return to Home</span>
          </a>
        </div>

        <header class="mb-12 pb-8 border-b border-[var(--border-strong)]">
          <span class="eyebrow">Legal &middot; Engagement &amp; Contracting Terms</span>
          <h1 class="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mt-3 m-0">
            Terms &amp; Conditions
          </h1>
          <p class="mt-3 text-xs sm:text-sm text-[var(--text-muted)] m-0">
            General Conditions of Residential Turnkey Construction &middot; Krishna Construction (Gurugram &amp; Delhi NCR)
          </p>
        </header>

        <div class="space-y-6 text-sm leading-relaxed font-light text-[var(--text-secondary)]">
          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">1. Scope of Engagement &amp; Contract Models</h2>
            <p class="m-0">
              All residential turnkey construction, civil contracting, architectural design, and renovation works are governed by a formal written agreement executed between the property owner (&ldquo;Client&rdquo;) and Krishna Construction (&ldquo;Builder&rdquo;) under either:
            </p>
            <ul class="space-y-2 list-none p-0 m-0 pt-1">
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">Cost-Plus Model (Recommended):</strong> Actual wholesale distributor material costs and verified labour supported by weekly GST invoices &amp; weighbridge slips, plus an agreed fixed management fee.</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">Lump-Sum Model:</strong> A fixed, predetermined turnkey price tied to an agreed 80-page Bill of Quantities (BOQ), with zero contractor escalation guaranteed.</span></li>
            </ul>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">2. Plot Title, Demarcation &amp; Site Possession</h2>
            <p class="m-0">
              The Client warrants clear, marketable title free of legal encumbrances and municipal sanction readiness. Prior to excavation, unhindered site possession, verified boundary demarcation, and temporary water/electricity connections are arranged for civil operations.
            </p>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">3. Regulatory Compliance &amp; Engineering Norms</h2>
            <ul class="space-y-2 list-none p-0 m-0">
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">Seismic Resiliency:</strong> BIS IS:456 (Concrete) and IS:1893 (Earthquake Resistant Design for Seismic Zone IV).</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">Quality Assurance:</strong> Mandatory 7-day and 28-day compressive concrete cube tests via NABL-accredited laboratories.</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">Municipal Approvals:</strong> Sanctions from MCG / DTCP Haryana prior to foundation casting.</span></li>
            </ul>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">4. Milestone-Linked Payments</h2>
            <p class="m-0">Payments are released strictly against verified physical construction milestones:</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
              <div class="p-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex justify-between"><span>1. Foundation Raft</span><strong class="text-[var(--bronze)] tabular-nums">15%</strong></div>
              <div class="p-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex justify-between"><span>2. Stilt / Ground Slab</span><strong class="text-[var(--bronze)] tabular-nums">15%</strong></div>
              <div class="p-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex justify-between"><span>3. Superstructure Slabs</span><strong class="text-[var(--bronze)] tabular-nums">25%</strong></div>
              <div class="p-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex justify-between"><span>4. Brickwork &amp; MEP</span><strong class="text-[var(--bronze)] tabular-nums">20%</strong></div>
              <div class="p-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex justify-between"><span>5. Flooring, Wood &amp; Paint</span><strong class="text-[var(--bronze)] tabular-nums">20%</strong></div>
              <div class="p-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex justify-between"><span>6. Final Snag &amp; Handover</span><strong class="text-[var(--bronze)] tabular-nums">5%</strong></div>
            </div>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">5. Handover &amp; Structural Warranties</h2>
            <ul class="space-y-2 list-none p-0 m-0">
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">10-Year Structural Warranty:</strong> Covering RCC columns, beams, footings, and load-bearing elements.</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">5-Year Waterproofing Warranty:</strong> Protection for sunken slabs, wet areas, and rooftop terraces.</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">12 Months Free Maintenance:</strong> Complimentary civil and MEP snag support post-possession.</span></li>
            </ul>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">6. Force Majeure &amp; CAQM Environmental Bans</h2>
            <p class="m-0">
              Delays caused by events beyond operational control — including statutory construction halts under CAQM GRAP-III / GRAP-IV, pandemics, seismic events, or municipal stoppages — extend the delivery timeline strictly by the duration of the suspension.
            </p>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">7. Governing Law &amp; Dispute Resolution</h2>
            <p class="m-0">
              All construction agreements are governed by the laws of India. Disputes are subject to arbitration in Gurugram under the Arbitration and Conciliation Act, 1996, with exclusive jurisdiction of the courts at Gurugram, Haryana.
            </p>
          </article>
        </div>

        <div class="mt-12 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <a routerLink="/" class="btn-outline-arch px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em]">
            &larr; Back to Main Website
          </a>
          <a
            [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I would like to review the construction terms and schedule a contract discussion for my plot.')"
            target="_blank"
            rel="noopener noreferrer"
            class="luxury-btn btn-emerald px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em]"
          >
            Discuss Terms on WhatsApp &rarr;
          </a>
        </div>

      </div>
    </div>
  `
})
export class TermsConditionsComponent implements OnInit {
  readonly dataService = inject(ConstructionDataService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Terms & Conditions | Krishna Construction',
      description: 'General conditions of turnkey residential construction, Cost-Plus & Lump-Sum contracts, 100% milestone payment schedule, and warranties for Krishna Construction.',
      path: '/terms-and-conditions'
    });
  }
}
