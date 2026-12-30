import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConstructionDataService } from '../../services/construction-data.service';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contact" class="bg-[#070707] text-[#f7f4ee] py-20 sm:py-28 px-5 sm:px-8 lg:px-10 arch-grid-dark border-y border-[#c8a96a]/15 relative overflow-hidden">
      <div class="max-w-7xl mx-auto relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          <!-- Left: Editorial Call to Action -->
          <div class="lg:col-span-7 space-y-6">
            <div>
              <span class="eyebrow-dark">Private Consultation</span>
              <h2 class="font-serif-display text-3xl sm:text-5xl lg:text-[3.5rem] font-medium text-[#f6f2ea] leading-[1.06] mt-3 m-0">
                Begin Your Residence with <span class="italic font-normal bronze-gradient-text">Quiet Confidence.</span>
              </h2>
              <p class="mt-4 text-sm sm:text-base text-[#f6f2ea]/75 font-light leading-relaxed max-w-lg m-0">
                Consult directly with Naveen Sharma for a tailored specification brief, soil-study slot, and stage-wise BOQ estimate.
              </p>
            </div>

            <!-- 3 Trust Hairlines -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#f6f2ea]/12">
              <div class="space-y-1.5">
                <span class="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#c8a870]">01</span>
                <p class="font-serif-display text-xl text-[#f6f2ea] m-0">Tailored Brief</p>
                <p class="text-xs text-[#f6f2ea]/60 font-light m-0">Aligned precisely to your plot &amp; budget.</p>
              </div>
              <div class="space-y-1.5">
                <span class="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#c8a870]">02</span>
                <p class="font-serif-display text-xl text-[#f6f2ea] m-0">24-Hr BOQ Outlook</p>
                <p class="text-xs text-[#f6f2ea]/60 font-light m-0">Clear stage-wise cost breakdown.</p>
              </div>
              <div class="space-y-1.5">
                <span class="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#c8a870]">03</span>
                <p class="font-serif-display text-xl text-[#f6f2ea] m-0">Zero Obligation</p>
                <p class="text-xs text-[#f6f2ea]/60 font-light m-0">Explore options on your own schedule.</p>
              </div>
            </div>

            <!-- Direct Line & Office -->
            <div class="pt-4 flex flex-wrap items-center gap-5">
              <a
                [href]="'tel:+91' + dataService.primaryPhone"
                class="luxury-btn btn-bronze inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] tabular-nums"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+91 97170 77387</span>
              </a>
              <span class="text-xs text-[#f6f2ea]/60 font-light">
                {{ dataService.fullAddress }}
              </span>
            </div>
          </div>

          <!-- Right: Consultation Form -->
          <div class="lg:col-span-5 rounded-2xl border border-[#c8a96a]/30 bg-[#121212]/95 backdrop-blur-xl p-7 sm:p-9 shadow-2xl">
            <div class="mb-6">
              <span class="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#c8a870]">Free Estimate</span>
              <h3 class="font-serif-display text-2xl sm:text-3xl font-medium text-[#f6f2ea] m-0 mt-1">
                Tell Us About Your Plot
              </h3>
              <p class="text-xs text-[#f6f2ea]/62 mt-1.5 font-light m-0">
                Share your contact &amp; scope — our engineering desk will connect directly.
              </p>
            </div>

            @if (isSubmitted()) {
              <div class="py-10 text-center space-y-4">
                <div class="w-14 h-14 rounded-full bg-[#c8a96a]/15 border border-[#c8a96a]/55 flex items-center justify-center mx-auto text-[#e3cfa8]">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 class="font-serif-display text-2xl text-[#f6f2ea] m-0">Consultation Requested</h4>
                <p class="text-xs text-[#f6f2ea]/70 max-w-xs mx-auto font-light leading-relaxed">
                  Thank you. Your inquiry has been prepared for {{ dataService.founderName }}&rsquo;s WhatsApp desk.
                </p>
                @if (lastWhatsAppUrl()) {
                  <div>
                    <a
                      [href]="lastWhatsAppUrl()"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="luxury-btn btn-bronze inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.7rem] font-semibold uppercase tracking-[0.14em]"
                    >
                      Open WhatsApp Desk &rarr;
                    </a>
                  </div>
                }
                <button
                  type="button"
                  (click)="isSubmitted.set(false)"
                  class="text-xs font-semibold uppercase tracking-[0.16em] text-[#c8a870] underline cursor-pointer pt-2 block mx-auto"
                >
                  Submit Another Inquiry
                </button>
              </div>
            } @else {
              <form (ngSubmit)="submitForm()" class="space-y-4" novalidate>
                <div>
                  <label for="contact-name" class="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#e3cfa8]/85 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="clientName"
                    autocomplete="name"
                    [(ngModel)]="clientName"
                    required
                    placeholder="e.g. Rahul Sharma"
                    class="arch-input-dark"
                  />
                </div>

                <div>
                  <label for="contact-phone" class="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#e3cfa8]/85 mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="clientPhone"
                    autocomplete="tel"
                    [(ngModel)]="clientPhone"
                    required
                    placeholder="+91 98100 XXXXX"
                    class="arch-input-dark"
                  />
                </div>

                <div>
                  <label for="contact-service" class="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#e3cfa8]/85 mb-1.5">
                    Service Required *
                  </label>
                  <select
                    id="contact-service"
                    name="serviceType"
                    [(ngModel)]="serviceType"
                    class="arch-input-dark"
                  >
                    <option value="Residential Turnkey Villa">Turnkey Luxury Villa / Kothi</option>
                    <option value="Independent Multi-Storey Floors">Independent Multi-Storey Floors</option>
                    <option value="Luxury Home Renovation">Luxury Home Renovation</option>
                    <option value="Cost-Plus Model Construction">Cost-Plus Model Construction</option>
                  </select>
                </div>

                <div>
                  <label for="contact-location" class="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#e3cfa8]/85 mb-1.5">
                    Plot Location / Sector
                  </label>
                  <input
                    id="contact-location"
                    type="text"
                    name="plotLocation"
                    [(ngModel)]="plotLocation"
                    placeholder="e.g. Sector 57, Golf Course Extension"
                    class="arch-input-dark"
                  />
                </div>

                @if (formError()) {
                  <p role="alert" class="text-xs text-[#f0d399] m-0">{{ formError() }}</p>
                }

                <button
                  type="submit"
                  class="luxury-btn btn-bronze w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer mt-1"
                >
                  Request Private Consultation &rarr;
                </button>

                <p class="text-[0.68rem] text-[#f6f2ea]/50 text-center m-0 pt-1">
                  Quick personal response &middot; Zero spam &middot; Strict confidentiality
                </p>
              </form>
            }
          </div>

        </div>
      </div>
    </section>
  `
})
export class ContactSectionComponent {
  readonly dataService = inject(ConstructionDataService);

  clientName = '';
  clientPhone = '';
  serviceType = 'Residential Turnkey Villa';
  plotLocation = '';

  readonly isSubmitted = signal<boolean>(false);
  readonly formError = signal<string>('');
  readonly lastWhatsAppUrl = signal<string>('');

  submitForm() {
    this.formError.set('');
    const name = this.clientName.trim();
    const digits = this.clientPhone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');

    if (!name) {
      this.formError.set('Please enter your name.');
      return;
    }
    if (digits.length !== 10) {
      this.formError.set('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const text = `Hello Naveen Ji,
I submitted an inquiry via Krishna Construction website:
• Name: ${name}
• Phone: +91 ${digits}
• Requirement: ${this.serviceType}
• Location: ${this.plotLocation || 'Gurugram'}`;

    const url = `https://wa.me/91${this.dataService.primaryPhone}?text=${encodeURIComponent(text)}`;
    this.lastWhatsAppUrl.set(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    this.isSubmitted.set(true);
  }
}
