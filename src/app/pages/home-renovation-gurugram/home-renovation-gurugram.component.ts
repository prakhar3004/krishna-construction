import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ConstructionDataService } from '../../services/construction-data.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home-renovation-gurugram',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <article class="bg-[var(--bg-canvas)] pt-32 pb-20 px-5 sm:px-8 lg:px-10">
      <div class="max-w-5xl mx-auto space-y-14">

        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <a routerLink="/" class="text-[var(--bronze)] hover:underline">Home</a>
          <span>/</span>
          <span>Luxury Home Renovation Gurugram</span>
        </nav>

        <header class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-[var(--border-strong)]">
          <div class="lg:col-span-7 space-y-5">
            <span class="eyebrow">Retrofitting &amp; Transformation &middot; 45–90 Days</span>
            <h1 class="font-serif-display text-4xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.06] m-0">
              Luxury Home Renovation <span class="italic font-normal text-[var(--bronze)]">in Gurugram &amp; Delhi NCR</span>
            </h1>
            <p class="text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed m-0">
              Transform older kothis, builder floors, and duplex suites with structural steel beam modifications, honed Italian marble, German plumbing retrofits, acoustic glazing, and architectural rooftop terraces.
            </p>
            <div class="flex flex-wrap gap-3 pt-1">
              <a [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I want a consultation for renovating my home / builder floor in Gurugram / Delhi NCR.')" target="_blank" rel="noopener noreferrer" class="luxury-btn btn-emerald px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em]">
                Book Renovation Audit &rarr;
              </a>
              <a routerLink="/" fragment="visualizer" class="btn-outline-arch px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em]">
                See Before &amp; After
              </a>
            </div>
          </div>
          <div class="lg:col-span-5">
            <div class="rounded-2xl overflow-hidden border border-[var(--border-bronze)] shadow-2xl">
              <img src="images/renovation_after.webp" alt="Completed luxury living room renovation in Gurugram" width="1376" height="768" class="w-full aspect-[4/3] object-cover" />
            </div>
          </div>
        </header>

        <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (item of scopes; track item.title) {
            <div class="arch-card rounded-2xl p-6 space-y-2">
              <span class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--bronze)]">{{ item.tag }}</span>
              <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">{{ item.title }}</h2>
              <p class="text-sm text-[var(--text-secondary)] font-light m-0">{{ item.desc }}</p>
            </div>
          }
        </section>

        <section class="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-bronze)] p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">Planning a Full Ground-Up Build Instead?</h2>
            <p class="text-sm text-[var(--text-secondary)] font-light mt-1 m-0">
              Compare rebuild vs. retrofit economics with our <a routerLink="/construction-cost-gurugram" class="text-[var(--bronze)] underline">2026 Construction Cost Guide</a>.
            </p>
          </div>
          <a routerLink="/luxury-villa-construction" class="btn-outline-arch px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap">
            Villa Construction &rarr;
          </a>
        </section>

      </div>
    </article>
  `
})
export class HomeRenovationGurugramComponent implements OnInit {
  readonly dataService = inject(ConstructionDataService);
  private readonly seo = inject(SeoService);

  readonly scopes = [
    { tag: 'Structural', title: 'Open-Plan Steel Beam Retrofitting', desc: 'Load-bearing wall removals and steel beam reinforcement engineered by structural consultants for expansive living layouts.' },
    { tag: 'Surfaces', title: 'Italian Marble & Fluted Joinery', desc: 'Calacatta / Botticino flooring, diamond-grit mirror polishing, custom teak wardrobes, and concealed cove lighting.' },
    { tag: 'MEP & Bath', title: 'Plumbing & Electrical Overhauls', desc: 'Full CPVC SDR-11 re-piping, Grohe / Kohler concealed cisterns, Dr. Fixit waterproofing, and FRLS copper rewiring.' },
    { tag: 'Exterior', title: 'Facades & Terrace Lounges', desc: 'HPL and limestone facade makeovers, DGU 24mm acoustic glazing, bronze railings, and landscaped pergola terraces.' }
  ];

  ngOnInit(): void {
    this.seo.update({
      title: 'Luxury Home Renovation & Retrofitting in Gurugram | Krishna Construction',
      description: 'Complete residential renovation, structural steel retrofitting, Italian marble upgrades, bathroom overhauls, and facade makeovers in Gurugram & Delhi NCR. 45–90 day turnaround.',
      path: '/home-renovation-gurugram',
      image: 'images/renovation_after.webp'
    });
  }
}
