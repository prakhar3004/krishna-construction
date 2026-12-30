import { Component, signal, ElementRef, ViewChild, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConstructionDataService } from '../../services/construction-data.service';

@Component({
  selector: 'app-renovation-visualizer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="visualizer" class="bg-[var(--bg-canvas)] py-20 sm:py-28 px-5 sm:px-8 lg:px-10">
      <div class="max-w-7xl mx-auto">

        <!-- Section Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div class="max-w-2xl">
            <span class="eyebrow">Real Transformation &middot; Gurugram</span>
            <h2 class="font-serif-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] mt-3 m-0">
              Before &amp; After: <span class="italic font-normal text-[var(--bronze)]">Execution Mastery</span>
            </h2>
            <p class="mt-3 text-sm sm:text-[0.95rem] text-[var(--text-secondary)] font-light leading-relaxed m-0">
              Drag the divider to compare a stripped shell against finished Calacatta marble, walnut panelling, and bespoke lighting.
            </p>
          </div>

          <div class="flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.18em] font-semibold flex-shrink-0">
            <span class="inline-flex items-center gap-2 text-[var(--bronze)]">
              <span class="w-2 h-2 rounded-full bg-[var(--bronze)]"></span>
              After Handover
            </span>
            <span class="inline-flex items-center gap-2 text-[var(--text-muted)]">
              <span class="w-2 h-2 rounded-full bg-[var(--text-muted)]"></span>
              Before Stage
            </span>
          </div>
        </div>

        <!-- Split Slider Showcase -->
        <div
          #sliderContainer
          class="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[580px] rounded-2xl overflow-hidden select-none border border-[var(--border-bronze)] shadow-2xl cursor-ew-resize bg-[#0a0a0a] touch-none"
          (mousedown)="startDrag($event)"
          (touchstart)="startDrag($event)"
        >
          <!-- BEFORE Base Layer -->
          <img
            [src]="project.beforeImg"
            [alt]="project.beforeLabel"
            width="1376"
            height="768"
            loading="lazy"
            decoding="async"
            class="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 pointer-events-none"></div>

          <!-- BEFORE Corner Label -->
          <div class="absolute top-4 right-4 z-10 pointer-events-none">
            <span class="px-3.5 py-1.5 rounded-full text-[0.62rem] font-semibold uppercase tracking-[0.18em] bg-[#0a0a0a]/84 text-[#f7f4ee]/88 border border-[#f7f4ee]/25 backdrop-blur-md">
              Before &middot; {{ project.beforeLabel }}
            </span>
          </div>

          <!-- AFTER Clipped Layer -->
          <div
            class="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
            [style.clip-path]="'polygon(0 0, ' + sliderPosition() + '% 0, ' + sliderPosition() + '% 100%, 0 100%)'"
          >
            <img
              [src]="project.afterImg"
              [alt]="project.afterLabel"
              width="1376"
              height="768"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-center pointer-events-none select-none"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none"></div>
          </div>

          <!-- AFTER Corner Label -->
          <div class="absolute top-4 left-4 z-10 pointer-events-none">
            <span class="px-3.5 py-1.5 rounded-full text-[0.62rem] font-semibold uppercase tracking-[0.18em] bg-[#0a0a0a]/86 text-[#e3cfa8] border border-[#c8a96a]/55 backdrop-blur-md">
              After &middot; {{ project.afterLabel }}
            </span>
          </div>

          <!-- Champagne Bronze Divider Handle -->
          <div
            class="absolute top-0 bottom-0 w-[2px] bg-[#e3cfa8] pointer-events-none z-20 shadow-[0_0_20px_rgba(200,168,112,0.75)]"
            [style.left]="sliderPosition() + '%'"
          >
            <div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#0a0a0a]/95 border border-[#e3cfa8] flex items-center justify-center shadow-2xl text-[#e3cfa8]">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
              </svg>
            </div>
          </div>

          <!-- Keyboard-Accessible Range Input Overlay -->
          <input
            type="range"
            min="5"
            max="95"
            step="1"
            [value]="sliderPosition()"
            (input)="onSliderInput($event)"
            aria-label="Compare before and after renovation photo"
            class="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0"
          />
        </div>

        <!-- Editorial Two-Column Spec Sheet -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div class="arch-card rounded-2xl p-6 sm:p-7 border-l-2 border-l-[var(--bronze)]">
            <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border-subtle)]">
              <h3 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">
                Delivered Handover
              </h3>
              <span class="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--bronze)]">
                {{ project.duration }}
              </span>
            </div>
            <ul class="space-y-2.5 list-none p-0 m-0">
              @for (note of project.afterNotes; track note) {
                <li class="flex items-start gap-3 text-sm text-[var(--text-secondary)] font-light">
                  <svg class="w-4 h-4 text-[var(--bronze)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{{ note }}</span>
                </li>
              }
            </ul>
          </div>

          <div class="rounded-2xl p-6 sm:p-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border-subtle)]">
              <h3 class="font-serif-display text-2xl font-medium text-[var(--text-primary)] m-0">
                Initial Raw Stage
              </h3>
              <span class="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {{ project.location }}
              </span>
            </div>
            <ul class="space-y-2.5 list-none p-0 m-0">
              @for (note of project.beforeNotes; track note) {
                <li class="flex items-start gap-3 text-sm text-[var(--text-secondary)] font-light">
                  <span class="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] mt-2 flex-shrink-0"></span>
                  <span>{{ note }}</span>
                </li>
              }
            </ul>
          </div>
        </div>

        <!-- Subtle CTA -->
        <div class="mt-9 text-center">
          <a
            [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I saw your Before & After living room transformation and would like to discuss a luxury renovation or build.')"
            target="_blank"
            rel="noopener noreferrer"
            class="luxury-btn btn-emerald inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em]"
          >
            <span>Discuss Your Renovation</span>
            <span>&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  `
})
export class RenovationVisualizerComponent {
  readonly dataService = inject(ConstructionDataService);
  @ViewChild('sliderContainer') sliderContainer!: ElementRef<HTMLDivElement>;

  readonly sliderPosition = signal<number>(52);
  private isDragging = false;

  readonly project = {
    title: 'Full Living Hall Transformation',
    location: 'Sector 57, Gurugram',
    duration: 'Turnkey Finish',
    beforeImg: 'images/renovation_before.webp',
    beforeLabel: 'Raw Stripped Room',
    beforeNotes: [
      'Exposed surface conduits, aging plaster & unsealed walls',
      'Flat legacy ceiling with zero recessed lighting or coves',
      'Worn terrazzo floor lacking moisture barrier or polish'
    ],
    afterImg: 'images/renovation_after.webp',
    afterLabel: 'Luxury Handover',
    afterNotes: [
      'Honed Calacatta marble with mirror-grade diamond polish',
      'Fluted walnut wall panelling, brass switches & warm coves',
      'Slim anodized French glazing & sculptural chandelier'
    ]
  };

  onSliderInput(e: Event): void {
    const val = Number((e.target as HTMLInputElement).value);
    if (!Number.isNaN(val)) {
      this.sliderPosition.set(Math.max(5, Math.min(95, val)));
    }
  }

  startDrag(e: MouseEvent | TouchEvent): void {
    this.isDragging = true;
    this.updatePosition(e);
  }

  @HostListener('window:mousemove', ['$event'])
  @HostListener('window:touchmove', ['$event'])
  onDrag(e: MouseEvent | TouchEvent): void {
    if (!this.isDragging) return;
    this.updatePosition(e);
  }

  @HostListener('window:mouseup')
  @HostListener('window:touchend')
  stopDrag(): void {
    this.isDragging = false;
  }

  private updatePosition(e: MouseEvent | TouchEvent): void {
    if (!this.sliderContainer) return;
    const rect = this.sliderContainer.nativeElement.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    this.sliderPosition.set(percentage);
  }
}
