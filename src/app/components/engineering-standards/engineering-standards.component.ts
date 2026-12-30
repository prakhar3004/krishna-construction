import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConstructionDataService } from '../../services/construction-data.service';

@Component({
  selector: 'app-engineering-standards',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="standards" class="bg-[var(--bg-surface)] border-y border-[var(--border-subtle)] py-20 sm:py-24 px-5 sm:px-8 lg:px-10">
      <div class="max-w-7xl mx-auto">

        <!-- Header + Principal Builder Assurance -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div class="max-w-2xl">
            <span class="eyebrow">Verified Engineering Standards</span>
            <h2 class="font-serif-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] mt-3 m-0">
              Built to Code, <span class="italic font-normal text-[var(--bronze)]">Certified at Every Pour</span>
            </h2>
          </div>
          <p class="text-sm sm:text-[0.95rem] text-[var(--text-secondary)] max-w-md leading-relaxed font-light m-0">
            Every project supervised by {{ dataService.founderName }} follows statutory Haryana &amp; BIS norms with documented laboratory test certificates.
          </p>
        </div>

        <!-- 6 Standards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          @for (std of dataService.engineeringStandards; track std.id) {
            <article class="arch-card rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[var(--bronze)]">
                    {{ std.authority }}
                  </span>
                  <span class="text-[0.6rem] px-2.5 py-0.5 rounded-full bg-[var(--bronze-soft)] text-[var(--bronze)] font-medium whitespace-nowrap">
                    {{ std.badge }}
                  </span>
                </div>

                <h3 class="font-serif-display text-xl font-medium text-[var(--text-primary)] leading-snug m-0">
                  {{ std.title }}
                </h3>
                <p class="mt-2 text-xs text-[var(--text-secondary)] font-light leading-relaxed m-0">
                  {{ std.description }}
                </p>
              </div>

              <div class="pt-3.5 border-t border-[var(--border-subtle)] space-y-1.5">
                <span class="text-[0.62rem] uppercase tracking-[0.16em] text-[var(--text-muted)] block">
                  {{ std.complianceCode }}
                </span>
                <ul class="space-y-1 list-none p-0 m-0">
                  @for (proto of std.protocols; track proto) {
                    <li class="flex items-start gap-2 text-[0.72rem] text-[var(--text-secondary)] font-light">
                      <span class="w-1 h-1 rounded-full bg-[var(--bronze)] mt-2 flex-shrink-0" aria-hidden="true"></span>
                      <span>{{ proto }}</span>
                    </li>
                  }
                </ul>
              </div>
            </article>
          }
        </div>

      </div>
    </section>
  `
})
export class EngineeringStandardsComponent {
  readonly dataService = inject(ConstructionDataService);
}
