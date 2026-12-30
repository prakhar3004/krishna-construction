import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConstructionDataService } from '../../services/construction-data.service';

interface FAQItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="faq" class="bg-[var(--bg-canvas)] py-20 sm:py-28 px-5 sm:px-8 lg:px-10">
      <div class="max-w-4xl mx-auto">

        <!-- Header -->
        <div class="text-center max-w-2xl mx-auto mb-14">
          <span class="eyebrow eyebrow-center">Frequently Asked</span>
          <h2 class="font-serif-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] mt-3 m-0">
            Clarity Before <span class="italic font-normal text-[var(--bronze)]">We Break Ground</span>
          </h2>
          <p class="mt-3 text-sm sm:text-[0.95rem] text-[var(--text-secondary)] font-light leading-relaxed m-0">
            Essential answers on our pricing, Cost-Plus agreements, building approvals, and structural warranties.
          </p>
        </div>

        <!-- Editorial Hairline Accordion -->
        <div class="border-t border-[var(--border-strong)] divide-y divide-[var(--border-subtle)]">
          @for (item of faqs; track item.question; let i = $index) {
            <div>
              <button
                type="button"
                (click)="toggleFAQ(i)"
                class="w-full py-6 text-left flex items-center justify-between gap-6 cursor-pointer group"
                [attr.aria-expanded]="openIndex() === i"
              >
                <span class="font-serif-display text-xl sm:text-2xl font-medium text-[var(--text-primary)] group-hover:text-[var(--bronze)] transition-colors leading-snug">
                  {{ item.question }}
                </span>
                <span
                  class="w-9 h-9 rounded-full border border-[var(--border-strong)] flex items-center justify-center text-[var(--bronze)] flex-shrink-0 transition-transform duration-300 text-lg leading-none"
                  [class.rotate-45]="openIndex() === i"
                  [style.background-color]="openIndex() === i ? 'var(--bronze-soft)' : 'transparent'"
                  [style.border-color]="openIndex() === i ? 'var(--bronze)' : 'var(--border-strong)'"
                >
                  +
                </span>
              </button>

              @if (openIndex() === i) {
                <div class="pb-6 pr-8 sm:pr-14 animate-fade-up">
                  <p class="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] font-light leading-relaxed m-0">
                    {{ item.answer }}
                  </p>
                </div>
              }
            </div>
          }
        </div>

        <!-- Concierge Strip -->
        <div class="mt-12 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-bronze)] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 class="font-serif-display text-xl sm:text-2xl font-medium text-[var(--text-primary)] m-0">
              Planning a plot in Gurugram or South Delhi?
            </h3>
            <p class="text-xs sm:text-sm text-[var(--text-secondary)] font-light mt-1 m-0">
              Speak directly with {{ dataService.founderName }} for a tailored feasibility review and draft layout.
            </p>
          </div>
          <a
            [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I have a question regarding my residential plot construction in Gurugram / Delhi NCR.')"
            target="_blank"
            rel="noopener noreferrer"
            class="luxury-btn btn-emerald px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em] whitespace-nowrap flex-shrink-0"
          >
            Ask on WhatsApp &rarr;
          </a>
        </div>

      </div>
    </section>
  `
})
export class FaqSectionComponent {
  readonly dataService = inject(ConstructionDataService);
  readonly openIndex = signal<number>(0);

  readonly faqs: FAQItem[] = [
    {
      question: 'What is the turnkey construction cost per sq.ft in Gurugram for 2026?',
      answer: 'Packages start at ₹1,850/sq.ft (Silver Essential), ₹2,150/sq.ft (Gold Premium), ₹2,750/sq.ft (Diamond Luxury with Italian marble), and ₹3,600/sq.ft (Platinum Bespoke). Every package includes architectural working drawings, structural engineering, GST, and certified site supervision.'
    },
    {
      question: 'How much does it cost to build a 250 sq. yd house in Gurugram?',
      answer: 'For a standard stilt-plus-4 build on a 250 sq. yd plot (~6,480 sq.ft built-up at 72% coverage), estimated turnkey budgets range from ₹1.20 Crore (Silver Essential) to ₹1.78 Crore (Diamond Luxury) and ₹2.33 Crore (Platinum Bespoke).'
    },
    {
      question: 'How does your Cost-Plus contract save up to 10%?',
      answer: 'You pay actual wholesale distributor rates for steel, cement, marble, and fittings with original GST invoices and digital weighbridge slips, plus a single fixed management fee. Eliminating hidden contractor markups typically saves 8–10% on total build cost.'
    },
    {
      question: 'How long does turnkey home construction take in Gurugram?',
      answer: 'Standard turnaround is 9 to 13 months depending on plot size and floors: roughly 9 months for smaller 2–3 floor builds, 11 months for up to 400 sq. yd stilt-plus-4 homes, and 13 months for 500+ sq. yd estates. Luxury renovations take 45 to 90 days.'
    },
    {
      question: 'Which types of residential projects do you build?',
      answer: 'We execute bespoke duplex villas, independent luxury kothis, stilt-plus-four builder floors, and full structural renovations across Gurugram & Delhi NCR. All designs strictly follow HSVP / DTCP Haryana bye-laws and Seismic Zone IV structural engineering norms.'
    },
    {
      question: 'How do you guarantee material authenticity on site?',
      answer: 'Procurement happens strictly through authorized primary distributors (Tata Tiscon, UltraTech, JSW, Kohler, Dr. Fixit). Homeowners receive original mill test certificates, weighbridge slips, and independent NABL lab compressive strength reports for every casting.'
    },
    {
      question: 'How is the construction payment schedule structured?',
      answer: 'Payments follow verified physical milestones totaling 100%: Foundation Raft (15%), Stilt Slab (15%), Superstructure Floors (25%), Brickwork & MEP (20%), Flooring, Marble & Woodwork (20%), and Final Handover (5%) — never lump-sum upfront advances.'
    },
    {
      question: 'What warranties are included at handover?',
      answer: 'Every completed residence carries a 10-Year Structural Warranty on columns, beams, footings, and slabs, a 5-Year Waterproofing Warranty for terraces and wet areas, and 12 months of complimentary post-handover snag support.'
    }
  ];

  toggleFAQ(index: number): void {
    this.openIndex.set(this.openIndex() === index ? -1 : index);
  }
}
