import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConstructionDataService } from '../../services/construction-data.service';

@Component({
  selector: 'app-packages-and-models',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- 1. TRUSTED MATERIAL HOUSES MARQUEE STRIP -->
    <div class="bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] py-6 overflow-hidden relative">
      <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mb-3 text-center">
        <p class="text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-[var(--bronze)] m-0">
          Specified Exclusively with Tier-1 Material Houses
        </p>
      </div>

      <div class="relative overflow-hidden">
        <div class="absolute inset-y-0 left-0 w-20 z-10 pointer-events-none" style="background: linear-gradient(90deg, var(--bg-surface), transparent);"></div>
        <div class="absolute inset-y-0 right-0 w-20 z-10 pointer-events-none" style="background: linear-gradient(270deg, var(--bg-surface), transparent);"></div>

        <div class="marquee-track items-center gap-12 sm:gap-16 px-6">
          @for (brand of doubledBrands; track $index) {
            <div class="flex items-baseline gap-2.5 flex-shrink-0">
              <span class="font-serif-display text-xl sm:text-2xl font-medium text-[var(--text-primary)] tracking-tight whitespace-nowrap">
                {{ brand.name }}
              </span>
              <span class="text-[0.6rem] uppercase tracking-[0.18em] text-[var(--text-muted)] whitespace-nowrap">
                {{ brand.category }}
              </span>
            </div>
          }
        </div>
      </div>
    </div>

    <!-- 2. OUR EXPERTISE — EDITORIAL 3-PILLAR SHOWCASE -->
    <section id="services" class="bg-[var(--bg-canvas)] py-20 sm:py-28 px-5 sm:px-8 lg:px-10">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div class="max-w-2xl">
            <span class="eyebrow">Our Expertise</span>
            <h2 class="font-serif-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] mt-3 m-0">
              Comprehensive Residential <span class="italic font-normal text-[var(--bronze)]">Design &amp; Build</span>
            </h2>
          </div>
          <p class="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] max-w-md leading-relaxed font-light m-0">
            Soil study, DTCP approvals, structural RCC, and turnkey interiors — delivered under one accountable principal.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-7">
          @for (item of expertiseCards; track item.num) {
            <article class="arch-card group rounded-2xl overflow-hidden flex flex-col">
              <div class="relative aspect-[4/3] overflow-hidden bg-[#0a0a0a]">
                <img
                  [src]="item.image"
                  [alt]="item.title"
                  width="1152"
                  height="864"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent"></div>
                <span class="absolute top-4 left-4 text-[0.65rem] font-semibold tracking-[0.22em] uppercase text-[#f7f4ee] bg-[#0a0a0a]/75 backdrop-blur-md px-3 py-1 rounded-full border border-[#c8a96a]/35">
                  {{ item.num }} &middot; {{ item.badge }}
                </span>
                <span class="absolute bottom-3 right-3 text-[0.55rem] tracking-[0.16em] uppercase text-[#f7f4ee]/72 bg-[#0a0a0a]/60 backdrop-blur-sm px-2 py-0.5 rounded">
                  Concept Render
                </span>
              </div>

              <div class="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <h3 class="font-serif-display text-2xl sm:text-[1.7rem] font-medium text-[var(--text-primary)] leading-snug m-0">
                    {{ item.title }}
                  </h3>
                  <p class="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed font-light m-0">
                    {{ item.desc }}
                  </p>
                </div>

                <div class="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <span class="text-[0.68rem] uppercase tracking-[0.18em] text-[var(--bronze)] font-semibold">
                    {{ item.footerLabel }}
                  </span>
                  <button
                    type="button"
                    (click)="dataService.openConsultationModal(item.modalTopic)"
                    class="w-9 h-9 rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] flex items-center justify-center group-hover:bg-[var(--emerald)] group-hover:border-[var(--emerald)] group-hover:text-[var(--emerald-ink)] transition-all cursor-pointer"
                    [attr.aria-label]="'Inquire about ' + item.title"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- 3. SIGNATURE DARK BAND — CONTRACT MODELS (COST-PLUS VS LUMP-SUM) -->
    <section id="models" class="bg-[#070707] text-[#f7f4ee] py-20 sm:py-28 px-5 sm:px-8 lg:px-10 arch-grid-dark border-y border-[#c8a96a]/15 relative overflow-hidden">
      <div class="max-w-7xl mx-auto relative z-10">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <span class="eyebrow-dark justify-center">Contract Models</span>
          <h2 class="font-serif-display text-3xl sm:text-5xl font-medium text-[#f6f2ea] leading-[1.08] mt-3 m-0">
            Radical Transparency in <span class="italic font-normal bronze-gradient-text">Every Rupee</span>
          </h2>
          <p class="mt-3 text-sm sm:text-[0.95rem] text-[#f6f2ea]/72 font-light leading-relaxed m-0">
            Select open-book Cost-Plus billing for maximum wholesale savings, or a fixed-price Lump-Sum agreement for guaranteed predictability.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <!-- Cost-Plus Contract (Recommended) -->
          <div class="rounded-2xl border border-[#c8a96a]/45 bg-[#121212] p-7 sm:p-9 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div class="absolute top-0 left-0 right-0 h-[2px]" style="background: linear-gradient(90deg, transparent, #c8a96a, transparent);"></div>

            <div>
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 class="font-serif-display text-3xl font-medium text-[#f7f4ee] m-0">Cost-Plus Contract</h3>
                <span class="px-3.5 py-1 rounded-full text-[0.65rem] font-semibold uppercase tracking-[0.2em] bg-[#c8a96a] text-[#0a0a0a]">
                  Recommended
                </span>
              </div>

              <p class="text-sm text-[#f6f2ea]/75 leading-relaxed font-light mb-7">
                Pay the actual wholesale distributor cost of materials and verified civil labour, paired with a single fixed management fee.
              </p>

              <ul class="space-y-3 list-none p-0 m-0 border-t border-[#f6f2ea]/10 pt-6">
                @for (point of costPlusPoints; track point) {
                  <li class="flex items-start gap-3 text-sm text-[#f6f2ea]/88 font-light">
                    <svg class="w-4 h-4 text-[#c8a870] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{{ point }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="pt-8">
              <a
                [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I would like to explore the Cost-Plus Transparent Contract Model for my home construction.')"
                target="_blank"
                rel="noopener noreferrer"
                class="luxury-btn btn-bronze w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] text-center block"
              >
                Explore Cost-Plus Model &rarr;
              </a>
            </div>
          </div>

          <!-- Lump-Sum Contract (Fixed Price) -->
          <div class="rounded-2xl border border-[#f7f4ee]/14 bg-[#0f0f0f] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 class="font-serif-display text-3xl font-medium text-[#f6f2ea] m-0">Lump-Sum Contract</h3>
                <span class="px-3.5 py-1 rounded-full text-[0.65rem] font-semibold uppercase tracking-[0.2em] border border-[#f6f2ea]/22 text-[#f6f2ea]/78">
                  Fixed Price
                </span>
              </div>

              <p class="text-sm text-[#f6f2ea]/72 leading-relaxed font-light mb-7">
                A predetermined turnkey figure locked before excavation against an exhaustive 80-page Bill of Quantities (BOQ).
              </p>

              <ul class="space-y-3 list-none p-0 m-0 border-t border-[#f6f2ea]/10 pt-6">
                @for (point of lumpSumPoints; track point) {
                  <li class="flex items-start gap-3 text-sm text-[#f6f2ea]/82 font-light">
                    <svg class="w-4 h-4 text-[#cbc5ba] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{{ point }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="pt-8">
              <a
                [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I would like to explore the Lump-Sum Fixed Price Contract for my construction project.')"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full py-3.5 rounded-full border border-[#c8a870]/45 text-[#e3cfa8] hover:bg-[#c8a870]/12 text-xs font-semibold uppercase tracking-[0.16em] text-center block transition-all"
              >
                Explore Lump-Sum Contract &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. CONSTRUCTION PACKAGES (4 TIERED ARCHITECTURAL CARDS) -->
    <section id="packages" class="bg-[var(--bg-canvas)] py-20 sm:py-28 px-5 sm:px-8 lg:px-10">
      <div class="max-w-7xl mx-auto">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <span class="eyebrow eyebrow-center">Turnkey Packages</span>
          <h2 class="font-serif-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] mt-3 m-0">
            Curated Specifications for <span class="italic font-normal text-[var(--bronze)] whitespace-nowrap">Gurugram 2026</span>
          </h2>
          <p class="mt-3 text-sm sm:text-[0.95rem] text-[var(--text-secondary)] font-light leading-relaxed m-0">
            All-inclusive rates covering GST, working drawings, structural vetting, and resident site supervision.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          @for (pkg of dataService.packages; track pkg.id) {
            <div
              class="rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden"
              [class.bg-[#111111]]="pkg.popular"
              [class.text-[#f7f4ee]]="pkg.popular"
              [class.border]="true"
              [class.border-[#c8a96a]/55]="pkg.popular"
              [class.shadow-2xl]="pkg.popular"
              [class.arch-card]="!pkg.popular"
              [class.lg:-translate-y-2]="pkg.popular"
            >
              @if (pkg.popular) {
                <div class="absolute top-0 left-0 right-0 h-[2px]" style="background: linear-gradient(90deg, #9c773e, #e5cfa3, #9c773e);"></div>
              }

              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span
                    class="text-[0.62rem] font-semibold uppercase tracking-[0.2em]"
                    [style.color]="pkg.popular ? '#c8a870' : 'var(--bronze)'"
                  >
                    {{ pkg.tier }}
                  </span>
                  @if (pkg.popular) {
                    <span class="px-2.5 py-0.5 rounded-full text-[0.58rem] font-semibold uppercase tracking-[0.14em] bg-[#c8a96a] text-[#0a0a0a]">
                      Signature
                    </span>
                  }
                </div>

                <h3
                  class="font-serif-display text-2xl font-medium m-0 leading-tight"
                  [style.color]="pkg.popular ? '#f6f2ea' : 'var(--text-primary)'"
                >
                  {{ pkg.name }}
                </h3>
                <p
                  class="text-xs mt-1 font-light"
                  [style.color]="pkg.popular ? 'rgba(246,242,234,0.62)' : 'var(--text-muted)'"
                >
                  Ideal for {{ pkg.bestFor }}
                </p>

                <!-- Price Readout -->
                <div
                  class="my-5 py-4 border-y"
                  [style.border-color]="pkg.popular ? 'rgba(246,242,234,0.12)' : 'var(--border-subtle)'"
                >
                  <span
                    class="text-[0.6rem] uppercase tracking-[0.18em] block mb-1"
                    [style.color]="pkg.popular ? 'rgba(246,242,234,0.55)' : 'var(--text-muted)'"
                  >
                    Starting From
                  </span>
                  <div class="flex items-baseline gap-1">
                    <span
                      class="font-serif-display text-4xl font-medium tabular-nums leading-none"
                      [style.color]="pkg.popular ? '#e3cfa8' : 'var(--text-primary)'"
                    >
                      ₹{{ pkg.ratePerSqFt | number }}
                    </span>
                    <span
                      class="text-xs font-light"
                      [style.color]="pkg.popular ? 'rgba(246,242,234,0.65)' : 'var(--text-muted)'"
                    >
                      / sq.ft*
                    </span>
                  </div>
                </div>

                <p
                  class="text-xs leading-relaxed font-light mb-5"
                  [style.color]="pkg.popular ? 'rgba(246,242,234,0.75)' : 'var(--text-secondary)'"
                >
                  {{ pkg.tagline }}
                </p>

                <ul class="space-y-2.5 list-none p-0 m-0">
                  @for (item of pkg.highlights; track item) {
                    <li
                      class="flex items-start gap-2.5 text-xs font-light"
                      [style.color]="pkg.popular ? 'rgba(246,242,234,0.88)' : 'var(--text-secondary)'"
                    >
                      <span
                        class="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                        [style.background-color]="pkg.popular ? '#c8a870' : 'var(--bronze)'"
                      ></span>
                      <span>{{ item }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="mt-7 pt-5 border-t" [style.border-color]="pkg.popular ? 'rgba(246,242,234,0.12)' : 'var(--border-subtle)'">
                <button
                  type="button"
                  (click)="inquirePackage(pkg.name, pkg.ratePerSqFt)"
                  class="luxury-btn w-full py-3 rounded-full text-[0.7rem] font-semibold uppercase tracking-[0.16em] cursor-pointer transition-all"
                  [class.btn-bronze]="pkg.popular"
                  [class.btn-outline-arch]="!pkg.popular"
                >
                  Select {{ pkg.name.split(' ')[0] }} &rarr;
                </button>
              </div>
            </div>
          }
        </div>

        <!-- Cost-Plus Advantage Strip -->
        <div class="mt-10 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-bronze)] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div class="flex items-start sm:items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-[var(--bronze-soft)] border border-[var(--border-bronze)] text-[var(--bronze)] flex items-center justify-center font-serif-display text-2xl font-medium flex-shrink-0">
              ₹
            </div>
            <div>
              <span class="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[var(--bronze)] block">Cost-Plus Advantage</span>
              <h3 class="font-serif-display text-xl sm:text-2xl font-medium text-[var(--text-primary)] m-0 mt-0.5">
                Save up to 10% across every package with open-book billing
              </h3>
              <p class="text-xs sm:text-sm text-[var(--text-secondary)] font-light m-0 mt-1 max-w-2xl">
                Choose any specification above, then pair it with our Cost-Plus contract for direct wholesale invoicing and weekly cost clarity.
              </p>
            </div>
          </div>

          <a
            [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I want to explore the Cost-Plus model to save on my house construction package.')"
            target="_blank"
            rel="noopener noreferrer"
            class="luxury-btn btn-emerald px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em] whitespace-nowrap flex-shrink-0"
          >
            Explore Cost-Plus &rarr;
          </a>
        </div>

        <p class="mt-4 text-center text-[0.7rem] text-[var(--text-muted)] m-0">
          *Per sq.ft benchmarks reflect 2026 Gurugram turnkey residential standards. Final BOQ is finalized post soil testing &amp; architectural approval.
        </p>
      </div>
    </section>

    <!-- 5. HOW IT WORKS — HORIZONTAL ARCHITECTURAL TIMELINE -->
    <section id="how-it-works" class="bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] py-20 sm:py-24 px-5 sm:px-8 lg:px-10">
      <div class="max-w-7xl mx-auto">
        <div class="text-center max-w-2xl mx-auto mb-14">
          <span class="eyebrow eyebrow-center">The Process</span>
          <h2 class="font-serif-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] mt-3 m-0">
            From Vision to <span class="italic font-normal text-[var(--bronze)]">Griha Pravesh</span>
          </h2>
        </div>

        <div class="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
          <div class="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[1px] bg-[var(--border-bronze)] pointer-events-none"></div>

          @for (step of processSteps; track step.num) {
            <div class="relative text-center lg:text-left">
              <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--bg-card)] border border-[var(--border-bronze)] shadow-sm mb-5 relative z-10">
                <span class="font-serif-display text-2xl font-medium text-[var(--bronze)] tabular-nums">{{ step.num }}</span>
              </div>
              <h3 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">
                {{ step.title }}
              </h3>
              <p class="mt-2 text-sm text-[var(--text-secondary)] font-light leading-relaxed m-0">
                {{ step.desc }}
              </p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- 6. THE KRISHNA ADVANTAGE — 4 CLEAN HAIRLINE PILLARS -->
    <section class="bg-[var(--bg-canvas)] py-16 sm:py-20 px-5 sm:px-8 lg:px-10 border-b border-[var(--border-subtle)]">
      <div class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        @for (adv of advantages; track adv.title) {
          <div class="space-y-2.5 lg:border-l lg:border-[var(--border-subtle)] lg:pl-7 first:border-l-0 first:pl-0">
            <span class="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[var(--bronze)] block">
              {{ adv.kicker }}
            </span>
            <h3 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">
              {{ adv.title }}
            </h3>
            <p class="text-sm text-[var(--text-secondary)] font-light leading-relaxed m-0">
              {{ adv.desc }}
            </p>
          </div>
        }
      </div>
    </section>
  `
})
export class PackagesAndModelsComponent {
  readonly dataService = inject(ConstructionDataService);

  readonly materialBrands = [
    { name: 'UltraTech', category: 'Cement' },
    { name: 'Tata Tiscon', category: 'TMT Steel' },
    { name: 'JSW Steel', category: 'Rebars' },
    { name: 'Asian Paints', category: 'Finishes' },
    { name: 'Jaquar', category: 'Sanitary' },
    { name: 'Kohler', category: 'Bathware' },
    { name: 'Havells', category: 'Electrical' },
    { name: 'Kajaria', category: 'Surfaces' },
    { name: 'Supreme', category: 'Piping' },
    { name: 'Dr. Fixit', category: 'Waterproofing' }
  ];

  readonly doubledBrands = [...this.materialBrands, ...this.materialBrands];

  readonly expertiseCards = [
    {
      num: '01',
      badge: 'Turnkey Build',
      title: 'Bespoke Home Construction',
      desc: 'Luxury villas, kothis, and stilt+4 floors engineered to BIS IS:456 and Seismic Zone IV standards.',
      image: 'images/hero-villa.webp',
      footerLabel: 'Design-Build',
      modalTopic: 'Turnkey Home Construction'
    },
    {
      num: '02',
      badge: 'Architecture',
      title: 'Planning & Vastu Design',
      desc: '2D working plans, 3D elevations, soil reports, and ETABS structural design with DTCP compliance.',
      image: 'images/craft-living.webp',
      footerLabel: 'Studio Architecture',
      modalTopic: 'Architectural & Vastu Design'
    },
    {
      num: '03',
      badge: 'Renovation',
      title: 'Sanctions & Retrofitting',
      desc: 'MCG/HSVP approvals, structural steel modifications, Italian marble finishes, and rooftop terrace lounges.',
      image: 'images/craft-terrace.webp',
      footerLabel: 'Project Management',
      modalTopic: 'Luxury Renovation & Sanctions'
    }
  ];

  readonly costPlusPoints = [
    'Open-book ledger with weekly GST invoices & weighbridge slips',
    'Direct wholesale procurement — save 8–10% on build cost',
    'Upgrade stone, fixtures, or finishes freely mid-project',
    'Live milestone tracking with regular WhatsApp photo logs'
  ];

  readonly lumpSumPoints = [
    'Fixed turnkey price locked upfront against an 80-page BOQ',
    'Zero escalation — commodity price swings absorbed by us',
    'Bank-loan friendly milestone-linked payment schedule',
    'Predictable budgeting from excavation to key handover'
  ];

  readonly processSteps = [
    {
      num: '01',
      title: 'Site Survey',
      desc: 'Consult Naveen Sharma, inspect plot feasibility, and align budget.'
    },
    {
      num: '02',
      title: 'Design & Lock',
      desc: 'Finalize Vastu layouts, 3D elevation, DTCP sanctions, and BOQ.'
    },
    {
      num: '03',
      title: 'Precision Build',
      desc: 'Tier-1 materials, NABL cube tests, and weekly photo updates.'
    },
    {
      num: '04',
      title: 'Key Handover',
      desc: 'Snag-free possession with 10-year structural warranty.'
    }
  ];

  readonly advantages = [
    {
      kicker: 'Integrity',
      title: 'Open-Book Billing',
      desc: 'Weekly weighbridge slips, mill certificates, and zero hidden margins.'
    },
    {
      kicker: 'Savings',
      title: 'Up to 10% Lower',
      desc: 'Direct wholesale tie-ups with Tata, UltraTech, Kohler, and importers.'
    },
    {
      kicker: 'Strength',
      title: 'NABL Lab Vetted',
      desc: '7-day and 28-day cube tests certified on every RCC slab pour.'
    },
    {
      kicker: 'Delivery',
      title: 'Fixed Timelines',
      desc: 'Resident civil engineers and milestone schedules — 9 to 13 months.'
    }
  ];

  inquirePackage(packageName: string, rate: number): void {
    const text = `Hello Naveen Ji, I am interested in the *${packageName}* package (approx ₹${rate.toLocaleString()}/sq.ft) for my Gurugram / Delhi NCR plot. Please share detailed specifications and consultation slots.`;
    window.open(`https://wa.me/91${this.dataService.primaryPhone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }
}
