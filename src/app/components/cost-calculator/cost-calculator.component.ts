import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConstructionDataService } from '../../services/construction-data.service';

@Component({
  selector: 'app-cost-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="calculator" class="bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] arch-grid-light py-20 sm:py-28 px-5 sm:px-8 lg:px-10">
      <div class="max-w-7xl mx-auto">

        <!-- Section Header -->
        <div class="text-center max-w-2xl mx-auto mb-14">
          <span class="eyebrow eyebrow-center">Investment Estimator</span>
          <h2 class="font-serif-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] mt-3 m-0">
            Estimate Your <span class="italic font-normal text-[var(--bronze)]">Turnkey Build</span>
          </h2>
          <p class="mt-3 text-sm sm:text-[0.95rem] text-[var(--text-secondary)] font-light leading-relaxed m-0">
            Calibrated directly to our 2026 Gurugram package rates for an immediate, transparent budget overview.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">

          <!-- LEFT: Controls Panel -->
          <div class="lg:col-span-7 arch-card rounded-2xl p-6 sm:p-9 space-y-8 flex flex-col justify-between">

            <!-- 1. Plot Size -->
            <div>
              <div class="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <label for="calc-plot-range" class="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--bronze)]">
                  01 &middot; Plot Size (Sq. Yards)
                </label>
                <span class="text-sm font-medium text-[var(--text-primary)] tabular-nums">
                  {{ dataService.selectedPlotSqYards() }} Sq. Yds
                  <span class="text-[var(--text-muted)] font-light">({{ (dataService.selectedPlotSqYards() * 9) | number }} sq.ft)</span>
                </span>
              </div>

              <div class="grid grid-cols-5 gap-2 mb-5">
                @for (size of plotPresets; track size) {
                  <button
                    type="button"
                    (click)="dataService.selectedPlotSqYards.set(size)"
                    class="py-2.5 rounded-xl text-xs font-semibold tabular-nums transition-all cursor-pointer border"
                    [style.background-color]="dataService.selectedPlotSqYards() === size ? 'var(--emerald)' : 'var(--bg-inset)'"
                    [style.border-color]="dataService.selectedPlotSqYards() === size ? 'var(--emerald)' : 'var(--border-subtle)'"
                    [style.color]="dataService.selectedPlotSqYards() === size ? 'var(--emerald-ink)' : 'var(--text-secondary)'"
                  >
                    {{ size }}
                  </button>
                }
              </div>

              <input
                id="calc-plot-range"
                type="range"
                min="100"
                max="1000"
                step="25"
                [ngModel]="dataService.selectedPlotSqYards()"
                (ngModelChange)="dataService.selectedPlotSqYards.set($event)"
                class="arch-range"
              />
              <div class="flex justify-between text-[0.65rem] text-[var(--text-muted)] mt-2 tabular-nums">
                <span>100 sq.yd</span>
                <span>500 sq.yd</span>
                <span>1,000 sq.yd</span>
              </div>
            </div>

            <!-- 2. Floors Planned -->
            <div>
              <div class="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <span class="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--bronze)]">
                  02 &middot; Floor Configuration
                </span>
                <span class="text-xs text-[var(--text-muted)]">
                  {{ getFloorLabel(dataService.selectedFloors()) }}
                </span>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                @for (f of floorOptions; track f.count) {
                  <button
                    type="button"
                    (click)="dataService.selectedFloors.set(f.count)"
                    class="p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1"
                    [style.border-color]="dataService.selectedFloors() === f.count ? 'var(--bronze)' : 'var(--border-subtle)'"
                    [style.background-color]="dataService.selectedFloors() === f.count ? 'var(--bronze-soft)' : 'var(--bg-inset)'"
                  >
                    <span
                      class="text-xs font-semibold block"
                      [style.color]="dataService.selectedFloors() === f.count ? 'var(--text-primary)' : 'var(--text-secondary)'"
                    >
                      {{ f.title }}
                    </span>
                    <span class="text-[0.68rem] text-[var(--text-muted)] font-light leading-tight">
                      {{ f.sub }}
                    </span>
                  </button>
                }
              </div>
            </div>

            <!-- 3. Specification Tier (Synced 1:1 with Packages!) -->
            <div>
              <span class="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[var(--bronze)] block mb-4">
                03 &middot; Specification Package
              </span>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                @for (pkg of dataService.packages; track pkg.id) {
                  <button
                    type="button"
                    (click)="dataService.selectedTier.set(pkg.tierKey)"
                    class="p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between relative"
                    [style.border-color]="dataService.selectedTier() === pkg.tierKey ? 'var(--emerald)' : 'var(--border-subtle)'"
                    [style.background-color]="dataService.selectedTier() === pkg.tierKey ? 'var(--emerald-soft)' : 'var(--bg-inset)'"
                  >
                    <div>
                      <span class="text-xs font-semibold text-[var(--text-primary)] block leading-snug">
                        {{ pkg.name.split(' ')[0] }}
                      </span>
                      <span class="text-[0.64rem] text-[var(--text-muted)] block mt-0.5">
                        {{ pkg.name.split(' ')[1] }}
                      </span>
                    </div>
                    <span class="font-serif-display text-lg font-semibold text-[var(--bronze)] tabular-nums mt-2.5 block">
                      ₹{{ pkg.ratePerSqFt | number }}
                    </span>
                  </button>
                }
              </div>
            </div>
          </div>

          <!-- RIGHT: Forest Obsidian Investment Summary -->
          <div class="lg:col-span-5 arch-obsidian rounded-2xl p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
            <div class="absolute top-0 left-0 right-0 h-[2px]" style="background: linear-gradient(90deg, transparent, #c8a870, transparent);"></div>

            <div>
              <div class="flex items-center justify-between gap-2 pb-4 border-b border-[#f6f2ea]/12 mb-6">
                <span class="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#c8a870]">
                  Estimated Investment
                </span>
                <span class="text-[0.62rem] text-[#dfc896] bg-[#c8a96a]/15 px-2.5 py-0.5 rounded-full border border-[#c8a96a]/35">
                  {{ res().tierLabel }}
                </span>
              </div>

              <!-- Hero Price Output -->
              <div class="mb-7">
                <div class="font-serif-display text-5xl sm:text-[3.5rem] font-medium text-[#f6f2ea] tabular-nums leading-none">
                  ₹{{ formatMainAmount(res().totalCost) }}
                  <span class="text-2xl italic font-normal text-[#c8a870] ml-1">
                    {{ res().totalCost >= 10000000 ? 'Crore' : 'Lakhs' }}
                  </span>
                </div>
                <p class="text-xs text-[#f6f2ea]/62 mt-2 m-0 tabular-nums">
                  Approx. ₹{{ res().ratePerSqFt | number }} per sq.ft built-up area
                </p>
              </div>

              <!-- Key Specs -->
              <div class="grid grid-cols-2 gap-3 mb-7">
                <div class="rounded-xl bg-[#f6f2ea]/[0.04] border border-[#f6f2ea]/10 p-3.5">
                  <span class="text-[0.6rem] uppercase tracking-[0.18em] text-[#f6f2ea]/55 block">Built-Up Area</span>
                  <span class="font-serif-display text-xl text-[#f6f2ea] tabular-nums block mt-0.5">
                    {{ res().totalBuiltUpSqFt | number }} sq.ft
                  </span>
                </div>
                <div class="rounded-xl bg-[#f6f2ea]/[0.04] border border-[#f6f2ea]/10 p-3.5">
                  <span class="text-[0.6rem] uppercase tracking-[0.18em] text-[#f6f2ea]/55 block">Timeline</span>
                  <span class="font-serif-display text-xl text-[#e3cfa8] tabular-nums block mt-0.5">
                    ~{{ res().durationMonths }} Months
                  </span>
                </div>
              </div>

              <!-- Visual Allocation Breakdown -->
              <div class="space-y-3 pb-6 border-b border-[#f6f2ea]/12">
                <span class="text-[0.62rem] uppercase tracking-[0.2em] text-[#f6f2ea]/55 block mb-1">
                  Cost Allocation Breakdown
                </span>

                @for (row of allocationRows(); track row.label) {
                  <div class="space-y-1">
                    <div class="flex items-center justify-between text-xs tabular-nums">
                      <span class="text-[#f6f2ea]/76 font-light">{{ row.label }} ({{ row.pct }}%)</span>
                      <span class="text-[#f6f2ea] font-medium">₹{{ formatLakhs(row.value) }} L</span>
                    </div>
                    <div class="h-[3px] w-full rounded-full bg-[#f6f2ea]/10 overflow-hidden">
                      <div class="h-full rounded-full bg-[#c8a870]" [style.width.%]="row.pct"></div>
                    </div>
                  </div>
                }
              </div>
            </div>

            <!-- Actions -->
            <div class="pt-6 space-y-2.5">
              <a
                [href]="dataService.getCalculatorWhatsAppUrl()"
                target="_blank"
                rel="noopener noreferrer"
                class="luxury-btn btn-bronze w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.16em] text-center block"
              >
                Send Estimate on WhatsApp &rarr;
              </a>
              <button
                type="button"
                (click)="dataService.openConsultationModal('On-Site Soil & Plot Inspection')"
                class="w-full py-3 rounded-full border border-[#f6f2ea]/20 hover:border-[#c8a870] text-[#f6f2ea]/85 hover:text-[#e3cfa8] text-xs font-medium uppercase tracking-[0.14em] transition-all cursor-pointer"
              >
                Book On-Site Plot Survey
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class CostCalculatorComponent {
  readonly dataService = inject(ConstructionDataService);
  readonly res = this.dataService.calculationResult;

  readonly plotPresets = [150, 250, 350, 500, 1000];

  readonly floorOptions = [
    { count: 2, title: 'G + 1', sub: 'Duplex Villa' },
    { count: 3, title: 'G + 2', sub: 'Private Kothi' },
    { count: 4, title: 'Stilt + 4', sub: 'Builder Floors' },
    { count: 5, title: 'B + Stilt + 4', sub: 'Full Estate' }
  ];

  allocationRows() {
    const b = this.res().breakdown;
    return [
      { label: 'Civil Structure & RCC', pct: 46, value: b.civilAndStructure },
      { label: 'Flooring & Marble Finishes', pct: 24, value: b.finishingAndFlooring },
      { label: 'MEP, Plumbing & Wiring', pct: 14, value: b.mepAndElectrical },
      { label: 'Woodwork & Glazing', pct: 11, value: b.doorsWindowsWoodwork },
      { label: 'Design & Sanctions', pct: 5, value: b.architecturalAndApprovals }
    ];
  }

  getFloorLabel(count: number): string {
    const found = this.floorOptions.find(f => f.count === count);
    return found ? `${found.title} · ${found.sub}` : `${count} Floors`;
  }

  formatMainAmount(total: number): string {
    return total >= 10000000 ? (total / 10000000).toFixed(2) : (total / 100000).toFixed(1);
  }

  formatLakhs(amount: number): string {
    return (amount / 100000).toFixed(1);
  }
}
