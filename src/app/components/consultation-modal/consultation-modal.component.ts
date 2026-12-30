import { Component, inject, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConstructionDataService } from '../../services/construction-data.service';

@Component({
  selector: 'app-consultation-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (dataService.isModalOpen()) {
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      >
        <!-- Backdrop -->
        <div
          class="absolute inset-0 bg-[#050505]/78 backdrop-blur-md transition-opacity"
          (click)="dataService.closeConsultationModal()"
        ></div>

        <!-- Luxury Modal Dialog -->
        <div class="relative z-10 w-full max-w-lg rounded-2xl bg-[var(--bg-card)] border border-[var(--border-bronze)] p-7 sm:p-9 shadow-2xl overflow-hidden animate-fade-up">
          <div class="h-1 absolute top-0 left-0 right-0" style="background: linear-gradient(90deg, #1a1a1a 0%, #c8a96a 50%, #1a1a1a 100%);"></div>

          <!-- Close Button -->
          <button
            type="button"
            (click)="dataService.closeConsultationModal()"
            class="absolute top-5 right-5 w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--bronze)] transition-all cursor-pointer"
            aria-label="Close modal"
          >
            &times;
          </button>

          <!-- Header -->
          <div class="mb-6 pr-8">
            <span class="text-xs font-hindi text-[var(--bronze)] block mb-1">{{ dataService.invocation }}</span>
            <h3 id="modal-title" class="font-serif-display text-2xl sm:text-3xl font-medium text-[var(--text-primary)] leading-tight m-0">
              {{ dataService.activeModalTopic() }}
            </h3>
            <p class="text-xs text-[var(--text-secondary)] mt-1.5 font-light">
              Direct Desk: {{ dataService.founderName }} &middot; Gurugram &amp; Delhi NCR
            </p>
          </div>

          <!-- Form -->
          <form (ngSubmit)="sendModalInquiry()" class="space-y-4" novalidate>
            <div>
              <label for="modal-name" class="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-1.5">
                Full Name *
              </label>
              <input
                id="modal-name"
                type="text"
                name="mName"
                autocomplete="name"
                [(ngModel)]="name"
                required
                placeholder="e.g. Vikram Singhania"
                class="arch-input"
              />
            </div>

            <div>
              <label for="modal-phone" class="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-1.5">
                WhatsApp Mobile Number *
              </label>
              <input
                id="modal-phone"
                type="tel"
                name="mPhone"
                autocomplete="tel"
                [(ngModel)]="phone"
                required
                placeholder="+91 98100 XXXXX"
                class="arch-input"
              />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label for="modal-location" class="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-1.5">
                  Plot Location
                </label>
                <input
                  id="modal-location"
                  type="text"
                  name="mLoc"
                  [(ngModel)]="location"
                  placeholder="e.g. Sector 57 / South Delhi"
                  class="arch-input"
                />
              </div>

              <div>
                <label for="modal-size" class="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-1.5">
                  Plot / Floor Size
                </label>
                <input
                  id="modal-size"
                  type="text"
                  name="mSize"
                  [(ngModel)]="size"
                  placeholder="e.g. 250 sq. yd"
                  class="arch-input"
                />
              </div>
            </div>

            <fieldset class="border-0 p-0 m-0">
              <legend class="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-1.5">
                Preferred Meeting Mode
              </legend>
              <div class="grid grid-cols-2 gap-2.5 text-xs">
                <label
                  for="modal-mode-office"
                  class="flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all"
                  [style.border-color]="mode === 'Office Visit' ? 'var(--emerald)' : 'var(--border-subtle)'"
                  [style.background-color]="mode === 'Office Visit' ? 'var(--emerald-soft)' : 'var(--bg-inset)'"
                >
                  <input id="modal-mode-office" type="radio" name="mode" value="Office Visit" [(ngModel)]="mode" class="accent-[#c8a96a]" />
                  <span class="font-medium text-[var(--text-primary)]">Soho Tower Visit</span>
                </label>
                <label
                  for="modal-mode-site"
                  class="flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all"
                  [style.border-color]="mode === 'Site Inspection' ? 'var(--emerald)' : 'var(--border-subtle)'"
                  [style.background-color]="mode === 'Site Inspection' ? 'var(--emerald-soft)' : 'var(--bg-inset)'"
                >
                  <input id="modal-mode-site" type="radio" name="mode" value="Site Inspection" [(ngModel)]="mode" class="accent-[#c8a96a]" />
                  <span class="font-medium text-[var(--text-primary)]">On-Site Inspection</span>
                </label>
              </div>
            </fieldset>

            @if (modalError) {
              <p role="alert" class="text-xs text-[var(--bronze)] m-0">{{ modalError }}</p>
            }

            <div class="pt-2 space-y-2.5">
              <button
                type="submit"
                class="luxury-btn btn-emerald w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Send via WhatsApp Concierge</span>
                <span>&rarr;</span>
              </button>

              <button
                type="button"
                (click)="dataService.closeConsultationModal()"
                class="w-full py-2 text-center text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
              >
                Cancel &amp; Return
              </button>
            </div>
          </form>
        </div>
      </div>
    }
  `
})
export class ConsultationModalComponent {
  readonly dataService = inject(ConstructionDataService);

  name = '';
  phone = '';
  location = '';
  size = '';
  mode = 'Office Visit';
  modalError = '';

  @HostListener('window:keydown.escape')
  onEscape() {
    this.dataService.closeConsultationModal();
  }

  sendModalInquiry() {
    this.modalError = '';
    const cleanName = this.name.trim();
    const digits = this.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
    if (!cleanName) {
      this.modalError = 'Please enter your name.';
      return;
    }
    if (digits.length !== 10) {
      this.modalError = 'Please enter a valid 10-digit Indian mobile number.';
      return;
    }
    const msg = `Hello Naveen Ji,
I would like to schedule a ${this.dataService.activeModalTopic()}:
• Name: ${cleanName}
• Phone: +91 ${digits}
• Preferred Meeting: ${this.mode}
• Location: ${this.location || 'Gurugram'}
• Size/Scope: ${this.size || 'To be discussed'}`;

    window.open(`https://wa.me/91${this.dataService.primaryPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    this.dataService.closeConsultationModal();
  }
}
