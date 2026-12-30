import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConstructionDataService } from '../../services/construction-data.service';

@Component({
  selector: 'app-floating-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside aria-label="Quick Contact Actions" class="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <!-- Compact Direct Call Button -->
      <a
        [href]="'tel:+91' + dataService.primaryPhone"
        class="w-11 h-11 rounded-full bg-[#121212]/92 backdrop-blur-xl border border-[#c8a96a]/35 text-[#dfc896] hover:border-[#c8a96a] hover:bg-[#1a1a1a] flex items-center justify-center shadow-2xl transition-all hover:scale-105"
        [attr.aria-label]="'Call ' + dataService.founderName + ' at +91 ' + dataService.primaryPhone"
        [title]="'Call ' + dataService.founderName + ': +91 97170 77387'"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </a>

      <!-- Sleek Compact WhatsApp Trigger -->
      <a
        [href]="dataService.getWhatsAppUrl()"
        target="_blank"
        rel="noopener noreferrer"
        class="luxury-btn btn-bronze h-11 px-4 sm:px-5 rounded-full shadow-2xl flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-all hover:scale-[1.03]"
        aria-label="Chat on WhatsApp"
      >
        <svg class="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.043.072.043.419-.101.824z"/>
        </svg>
        <span class="hidden sm:inline">WhatsApp</span>
      </a>
    </aside>
  `
})
export class FloatingBarComponent {
  readonly dataService = inject(ConstructionDataService);
}
