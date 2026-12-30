import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConstructionDataService } from '../../services/construction-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-privacy-policy',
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
          <span class="eyebrow">Legal &middot; Privacy &amp; Data Protection</span>
          <h1 class="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mt-3 m-0">
            Privacy Policy
          </h1>
          <p class="mt-3 text-xs sm:text-sm text-[var(--text-muted)] m-0">
            Effective Date: January 1, 2026 &middot; Applicable to Krishna Construction (Gurugram &amp; Delhi NCR)
          </p>
        </header>

        <div class="space-y-6 text-sm leading-relaxed font-light text-[var(--text-secondary)]">
          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">1. Introduction &amp; Commitment to Privacy</h2>
            <p class="m-0">
              Krishna Construction (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), led by Master Builder {{ dataService.founderName }}, operates as a residential turnkey construction, civil engineering, and general contracting firm headquartered at {{ dataService.fullAddress }}.
            </p>
            <p class="m-0">
              We are committed to maintaining the confidentiality, integrity, and security of all personal, property, and architectural data shared with us by prospective and active homeowners, plot owners, and partners.
            </p>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">2. Information We Collect</h2>
            <p class="m-0">When you request a turnkey quotation, use our Plot Construction Cost Estimator, or book an on-site inspection, we collect only relevant project information:</p>
            <ul class="space-y-2 list-none p-0 m-0 pt-1">
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">Contact Information:</strong> Full name, mobile number, WhatsApp handle, and email address.</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">Project Parameters:</strong> Plot size, sector location in Gurugram / Delhi NCR, floor count, and desired specification tier.</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span><strong class="font-medium text-[var(--text-primary)]">Site &amp; Architectural Records:</strong> Survey details, sanction records, soil reports, and client reference sketches.</span></li>
            </ul>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">3. Purpose of Processing &amp; Data Utilization</h2>
            <ul class="space-y-2 list-none p-0 m-0">
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span>Preparing detailed Bills of Quantities (BOQ) and Cost-Plus transparent estimates.</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span>Scheduling on-site plot topography checks and soil testing with civil engineers.</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span>Facilitating DTCP Haryana, MCG, and HSVP architectural sanction documentation.</span></li>
              <li class="flex items-start gap-2.5"><span class="w-1.5 h-1.5 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0"></span><span>Transmitting photographic site progress reports and weekly weighbridge slips during execution.</span></li>
            </ul>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">4. WhatsApp &amp; Direct Communication Policy</h2>
            <p class="m-0">
              By using any WhatsApp quote trigger, phone dialer, or consultation form, you consent to one-on-one communication from {{ dataService.founderName }} or our technical engineers regarding your project. We never run robocalls, third-party SMS blasts, or unrelated marketing campaigns.
            </p>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">5. Non-Disclosure of Architectural Assets</h2>
            <p class="m-0">
              All structural drawings, AutoCAD plans, 3D BIM models, and title deeds entrusted to Krishna Construction are treated as confidential intellectual property and are never distributed to outside brokers or builders without written consent.
            </p>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-3">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">6. Statutory Disclosures</h2>
            <p class="m-0">
              We do not sell, lease, or trade personal data to advertising networks. Disclosures occur strictly when required for municipal sanctions (DTCP Haryana, MCG, HSVP, DDA) or accredited NABL concrete and soil testing laboratories.
            </p>
          </article>

          <article class="arch-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">7. Grievance Redressal &amp; Contact Desk</h2>
            <p class="m-0">For questions regarding this Privacy Policy or your project records, contact our desk directly:</p>
            <div class="p-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-bronze)] text-xs space-y-1.5 text-[var(--text-secondary)]">
              <div><strong class="text-[var(--text-primary)]">Firm:</strong> {{ dataService.companyName }}</div>
              <div><strong class="text-[var(--text-primary)]">Principal Builder:</strong> {{ dataService.founderName }}</div>
              <div><strong class="text-[var(--text-primary)]">Office:</strong> {{ dataService.fullAddress }}</div>
              <div><strong class="text-[var(--text-primary)]">Phone / WhatsApp:</strong> +91 {{ dataService.primaryPhone }}</div>
              <div><strong class="text-[var(--text-primary)]">Email:</strong> {{ dataService.email }}</div>
            </div>
          </article>
        </div>

        <div class="mt-12 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <a routerLink="/" class="btn-outline-arch px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em]">
            &larr; Back to Main Website
          </a>
          <a
            [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I have a question regarding privacy and project consultation for my plot.')"
            target="_blank"
            rel="noopener noreferrer"
            class="luxury-btn btn-emerald px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em]"
          >
            Contact Naveen Sharma &rarr;
          </a>
        </div>

      </div>
    </div>
  `
})
export class PrivacyPolicyComponent implements OnInit {
  readonly dataService = inject(ConstructionDataService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Privacy Policy | Krishna Construction',
      description: 'Privacy policy and client confidentiality standards for Krishna Construction, Gurugram & Delhi NCR.',
      path: '/privacy-policy'
    });
  }
}
