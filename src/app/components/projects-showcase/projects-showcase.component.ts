import { Component, inject, signal, computed, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConstructionDataService } from '../../services/construction-data.service';

interface SitePhoto {
  id: number;
  src: string;
  title: string;
  category: 'living' | 'wardrobe' | 'civil' | 'exterior';
  categoryLabel: string;
  location: string;
  desc: string;
}

@Component({
  selector: 'app-projects-showcase',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="portfolio" class="bg-[var(--bg-canvas)] py-20 sm:py-28 px-5 sm:px-8 lg:px-10">
      <div class="max-w-7xl mx-auto">

        <!-- Section Header -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div class="max-w-2xl">
            <span class="eyebrow">Verified Field Archive</span>
            <h2 class="font-serif-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)] leading-[1.08] mt-3 m-0">
              On-Site Execution <span class="italic font-normal text-[var(--bronze)]">Portfolio</span>
            </h2>
            <p class="mt-3 text-sm sm:text-[0.95rem] text-[var(--text-secondary)] font-light leading-relaxed m-0">
              29 real field photos from active and delivered Gurugram sites — RCC structure, joinery, stone finishes, and handovers.
            </p>
          </div>

          <!-- Minimal Category Filter Pills -->
          <div class="flex flex-wrap gap-2 flex-shrink-0">
            @for (tab of tabs; track tab.key) {
              <button
                type="button"
                (click)="selectTab(tab.key)"
                class="px-4 py-2 rounded-full text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer border"
                [style.background-color]="activeTab() === tab.key ? 'var(--emerald)' : 'transparent'"
                [style.border-color]="activeTab() === tab.key ? 'var(--emerald)' : 'var(--border-strong)'"
                [style.color]="activeTab() === tab.key ? 'var(--emerald-ink)' : 'var(--text-secondary)'"
              >
                {{ tab.label }}
              </button>
            }
          </div>
        </div>

        <!-- Gallery Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          @for (photo of visiblePhotos(); track photo.id) {
            <figure
              (click)="openLightbox(photo.id)"
              class="arch-card group rounded-2xl overflow-hidden m-0 cursor-pointer flex flex-col justify-between"
            >
              <div class="relative aspect-[4/3] overflow-hidden bg-[#0a0a0a]">
                <img
                  [src]="photo.src"
                  [alt]="photo.title"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent opacity-75 group-hover:opacity-50 transition-opacity"></div>

                <span class="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[0.58rem] font-semibold uppercase tracking-[0.16em] bg-[#0a0a0a]/78 text-[#e3cfa8] border border-[#c8a96a]/35 backdrop-blur-md">
                  {{ photo.categoryLabel }}
                </span>

                <div class="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full bg-[#0a0a0a]/85 text-[#e3cfa8] border border-[#c8a96a]/45 flex items-center justify-center">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                  </svg>
                </div>
              </div>

              <figcaption class="p-4 space-y-1.5">
                <h3 class="font-serif-display text-lg font-medium text-[var(--text-primary)] leading-snug group-hover:text-[var(--bronze)] transition-colors m-0">
                  {{ photo.title }}
                </h3>
                <p class="text-[0.72rem] text-[var(--text-muted)] line-clamp-2 font-light m-0 leading-relaxed">
                  {{ photo.desc }}
                </p>
                <div class="pt-2.5 mt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[0.65rem]">
                  <span class="text-[var(--text-muted)] tracking-wide">{{ photo.location }}</span>
                  <span class="font-semibold uppercase tracking-[0.14em] text-[var(--bronze)]">Inspect &rarr;</span>
                </div>
              </figcaption>
            </figure>
          }
        </div>

        <!-- Expand / Collapse Archive Toggle -->
        @if (filteredPhotos().length > 8) {
          <div class="mt-10 text-center">
            <button
              type="button"
              (click)="showAll.set(!showAll())"
              class="btn-outline-arch px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer"
            >
              @if (!showAll()) {
                <span>View All {{ filteredPhotos().length }} Verified Site Photos</span>
              } @else {
                <span>Show Curated Selection (8)</span>
              }
            </button>
          </div>
        }

      </div>

      <!-- Luxury Lightbox Modal -->
      @if (lightboxPhoto(); as current) {
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          (click)="closeLightbox()"
          class="fixed inset-0 z-50 bg-[#050505]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
        >
          <div
            (click)="$event.stopPropagation()"
            class="relative max-w-4xl w-full bg-[#101010] rounded-2xl border border-[#c8a96a]/35 shadow-2xl overflow-hidden flex flex-col"
          >
            <!-- Header -->
            <div class="px-6 py-4 border-b border-[#f6f2ea]/10 flex items-center justify-between gap-4">
              <div>
                <span class="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#c8a870] block">
                  {{ current.categoryLabel }} &middot; {{ current.location }}
                </span>
                <h3 id="lightbox-title" class="font-serif-display text-xl sm:text-2xl text-[#f6f2ea] font-medium m-0 mt-0.5">
                  {{ current.title }}
                </h3>
              </div>
              <button
                type="button"
                (click)="closeLightbox()"
                class="w-9 h-9 rounded-full border border-[#f6f2ea]/20 text-[#f6f2ea]/80 hover:text-[#e3cfa8] hover:border-[#c8a870] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                &times;
              </button>
            </div>

            <!-- Image Stage -->
            <div class="relative bg-[#050505] flex items-center justify-center max-h-[65vh] overflow-hidden">
              <img
                [src]="current.src"
                [alt]="current.title"
                class="max-h-[65vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                (click)="prevLightbox()"
                class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0a0a0a]/85 hover:bg-[#c8a96a] text-[#f7f4ee] hover:text-[#0a0a0a] border border-[#f7f4ee]/20 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Previous photo"
              >
                &#8592;
              </button>
              <button
                type="button"
                (click)="nextLightbox()"
                class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0a0a0a]/85 hover:bg-[#c8a96a] text-[#f7f4ee] hover:text-[#0a0a0a] border border-[#f7f4ee]/20 flex items-center justify-center transition-all cursor-pointer"
                aria-label="Next photo"
              >
                &#8594;
              </button>
            </div>

            <!-- Footer -->
            <div class="px-6 py-4 border-t border-[#f6f2ea]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p class="text-xs text-[#f6f2ea]/72 font-light m-0">{{ current.desc }}</p>

              <div class="flex items-center gap-4 flex-shrink-0">
                <span class="text-xs text-[#c8a870] tabular-nums">
                  {{ current.id }} / {{ photos.length }}
                </span>
                <a
                  [href]="dataService.getWhatsAppUrl('Hello Naveen Ji, I am reviewing site photo #' + current.id + ' (' + current.title + ') and would like to discuss specifications.')"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="luxury-btn btn-bronze text-[0.68rem] font-semibold uppercase tracking-[0.14em] px-4 py-2 rounded-full whitespace-nowrap"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      }
    </section>
  `
})
export class ProjectsShowcaseComponent {
  readonly dataService = inject(ConstructionDataService);

  readonly tabs = [
    { key: 'all', label: 'All (29)' },
    { key: 'living', label: 'Living' },
    { key: 'wardrobe', label: 'Woodwork' },
    { key: 'civil', label: 'Civil' },
    { key: 'exterior', label: 'Exteriors' }
  ];

  readonly activeTab = signal<string>('all');
  readonly showAll = signal<boolean>(false);
  readonly selectedPhotoId = signal<number | null>(null);

  readonly photos: SitePhoto[] = [
    { id: 1, src: 'images/projects/site-1.webp', title: 'Living Hall & Fluted Credenza', category: 'living', categoryLabel: 'Living', location: 'Sector 57, Gurugram', desc: 'Floating wood credenza, feature partition, recessed AC diffusers, and warm cove lighting during final styling.' },
    { id: 5, src: 'images/projects/site-5.webp', title: 'Classical Wall Moulding & Art Wall', category: 'living', categoryLabel: 'Living', location: 'Sector 57, Gurugram', desc: 'Custom European trim panelling with brass sconces and full-length linear AC vents.' },
    { id: 3, src: 'images/projects/site-3.webp', title: 'Master Suite Media Console', category: 'living', categoryLabel: 'Living', location: 'Sector 67, Gurugram', desc: 'Charcoal accent wall with bespoke floating veneer console and concealed storage joinery.' },
    { id: 4, src: 'images/projects/site-4.webp', title: 'Full-Height Teak Wardrobe', category: 'wardrobe', categoryLabel: 'Woodwork', location: 'Sushant Lok, Gurugram', desc: 'Custom veneer and matte-laminate wardrobe with overhead lofts and warm internal strip lighting.' },
    { id: 15, src: 'images/projects/site-15.webp', title: 'Residence Courtyard & Lawn', category: 'exterior', categoryLabel: 'Exteriors', location: 'Gurugram Site', desc: 'Completed front elevation, paved interlock vehicular driveway, and landscaped perimeter lawn.' },
    { id: 25, src: 'images/projects/site-25.webp', title: 'Vertical-Slat Gate & Perimeter', category: 'exterior', categoryLabel: 'Exteriors', location: 'Gurugram Site', desc: 'Charcoal powder-coated modern sliding gate set against granite pillars and finished boundary walls.' },
    { id: 13, src: 'images/projects/site-13.webp', title: 'Large-Format Stone Bath Suite', category: 'living', categoryLabel: 'Living', location: 'Sector 57, Gurugram', desc: 'Floor-to-ceiling stone-look porcelain slabs with floating wood vanity and modern sanitaryware.' },
    { id: 14, src: 'images/projects/site-14.webp', title: 'Finished Residence Hall Flooring', category: 'living', categoryLabel: 'Living', location: 'Sector 57, Gurugram', desc: 'Wide open living layout completed with warm beige stone flooring, recessed LEDs, and solid veneer doors.' },
    { id: 2, src: 'images/projects/site-2.webp', title: 'Accent Wall & Floating Shelves', category: 'living', categoryLabel: 'Living', location: 'Sector 57, Gurugram', desc: 'Textured wallpaper feature panel paired with solid wood open display ledges.' },
    { id: 6, src: 'images/projects/site-6.webp', title: 'Interior Corridor & Veneer Doors', category: 'wardrobe', categoryLabel: 'Woodwork', location: 'Sector 57, Gurugram', desc: 'Heavy flush bedroom doors finished in natural veneer with matching architraves.' },
    { id: 7, src: 'images/projects/site-7.webp', title: 'Hallway Woodwork & AC Diffusers', category: 'living', categoryLabel: 'Living', location: 'Sector 57, Gurugram', desc: 'Concealed linear slot air-conditioning integrated cleanly into dropped false ceilings.' },
    { id: 8, src: 'images/projects/site-8.webp', title: 'Pre-Handover Site Inspection', category: 'living', categoryLabel: 'Living', location: 'Sector 57, Gurugram', desc: 'Snagging walkthrough prior to family possession under Master Builder supervision.' },
    { id: 9, src: 'images/projects/site-9.webp', title: 'Timber Shelving Detail', category: 'living', categoryLabel: 'Living', location: 'Sector 57, Gurugram', desc: 'Concealed bracket floating teak shelving integrated against textured feature finishes.' },
    { id: 10, src: 'images/projects/site-10.webp', title: 'Bedroom Wardrobe Joinery', category: 'wardrobe', categoryLabel: 'Woodwork', location: 'Sector 67, Gurugram', desc: 'Dual-tone laminate and natural veneer wardrobe craft with satin hardware.' },
    { id: 11, src: 'images/projects/site-11.webp', title: 'Wardrobe Interior Architecture', category: 'wardrobe', categoryLabel: 'Woodwork', location: 'Sector 67, Gurugram', desc: 'Organized compartment planning with hanger zones, drawers, and lockable storage.' },
    { id: 12, src: 'images/projects/site-12.webp', title: 'Living-Dining Wood Partition', category: 'living', categoryLabel: 'Living', location: 'Sector 57, Gurugram', desc: 'Architectural wooden screen delineating formal lounge and family dining spaces.' },
    { id: 16, src: 'images/projects/site-16.webp', title: 'Exterior Masonry & Terrace Railings', category: 'exterior', categoryLabel: 'Exteriors', location: 'Gurugram Site', desc: 'Weather-resistant exterior plaster finish and protective steel terrace guardrails.' },
    { id: 17, src: 'images/projects/site-17.webp', title: 'Excavation & Bhoomi Pujan', category: 'civil', categoryLabel: 'Civil', location: 'Gurugram Plot', desc: 'Auspicious site launch with foundation trenching and Fe-550D rebar column cages.' },
    { id: 18, src: 'images/projects/site-18.webp', title: 'RCC Slab Shuttering & Rebar Grid', category: 'civil', categoryLabel: 'Civil', location: 'Gurugram Site', desc: 'Dual-layer steel mesh tying and concealed electrical conduits prior to RMC casting.' },
    { id: 19, src: 'images/projects/site-19.webp', title: 'Slab Casting Level Verification', category: 'civil', categoryLabel: 'Civil', location: 'Gurugram Site', desc: 'Mechanical compaction checks and shuttering alignment for monolithic roof slabs.' },
    { id: 20, src: 'images/projects/site-20.webp', title: 'Column Reinforcement Audit', category: 'civil', categoryLabel: 'Civil', location: 'Gurugram Plot', desc: 'On-site inspection of lap lengths and lateral stirrup spacing per BIS IS:456.' },
    { id: 21, src: 'images/projects/site-21.webp', title: 'Foundation Trench & Brickwork', category: 'civil', categoryLabel: 'Civil', location: 'Gurugram Plot', desc: 'First-class clay brick foundation courses laid over compacted PCC bedding.' },
    { id: 22, src: 'images/projects/site-22.webp', title: 'Superstructure Parapet & Guardrails', category: 'civil', categoryLabel: 'Civil', location: 'Gurugram Site', desc: 'Terrace parapet masonry and sleek steel balcony safety railings.' },
    { id: 23, src: 'images/projects/site-23.webp', title: 'Rooftop Terrace Slab View', category: 'exterior', categoryLabel: 'Exteriors', location: 'Gurugram Site', desc: 'Cured rooftop RCC slab prepped for waterproofing screed and drainage slope.' },
    { id: 24, src: 'images/projects/site-24.webp', title: 'Terrace Drainage Provisions', category: 'civil', categoryLabel: 'Civil', location: 'Gurugram Site', desc: 'Monsoon runoff slope calibration and rainwater harvesting outlet alignment.' },
    { id: 26, src: 'images/projects/site-26.webp', title: 'Driveway Paving & Perimeter Wall', category: 'exterior', categoryLabel: 'Exteriors', location: 'Gurugram Site', desc: 'Heavy-duty interlock driveway paving paired with recessed perimeter lighting niches.' },
    { id: 27, src: 'images/projects/site-27.webp', title: 'Courtyard & Boundary Finishes', category: 'exterior', categoryLabel: 'Exteriors', location: 'Gurugram Site', desc: 'Completed external boundary rendering with protective silicone paint.' },
    { id: 28, src: 'images/projects/site-28.webp', title: 'Security Slat Entrance View', category: 'exterior', categoryLabel: 'Exteriors', location: 'Gurugram Site', desc: 'Powder-coated steel vertical slat gate combining ventilation and visual privacy.' },
    { id: 29, src: 'images/projects/site-29.webp', title: 'Auspicious Entrance Frame Milestone', category: 'exterior', categoryLabel: 'Exteriors', location: 'Gurugram Plot', desc: 'Traditional doorway installation ceremony marking a cherished construction milestone.' }
  ];

  readonly filteredPhotos = computed(() => {
    const tab = this.activeTab();
    if (tab === 'all') return this.photos;
    return this.photos.filter(p => p.category === tab);
  });

  readonly visiblePhotos = computed(() => {
    const list = this.filteredPhotos();
    return this.showAll() ? list : list.slice(0, 8);
  });

  readonly lightboxPhoto = computed(() => {
    const id = this.selectedPhotoId();
    if (id === null) return null;
    return this.photos.find(p => p.id === id) || null;
  });

  selectTab(key: string) {
    this.activeTab.set(key);
    this.showAll.set(false);
  }

  openLightbox(id: number) {
    this.selectedPhotoId.set(id);
  }

  closeLightbox() {
    this.selectedPhotoId.set(null);
  }

  nextLightbox() {
    const current = this.lightboxPhoto();
    if (!current) return;
    const idx = this.photos.findIndex(p => p.id === current.id);
    this.selectedPhotoId.set(this.photos[(idx + 1) % this.photos.length].id);
  }

  prevLightbox() {
    const current = this.lightboxPhoto();
    if (!current) return;
    const idx = this.photos.findIndex(p => p.id === current.id);
    this.selectedPhotoId.set(this.photos[(idx - 1 + this.photos.length) % this.photos.length].id);
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(e: KeyboardEvent) {
    if (this.selectedPhotoId() === null) return;
    if (e.key === 'Escape') this.closeLightbox();
    if (e.key === 'ArrowRight') this.nextLightbox();
    if (e.key === 'ArrowLeft') this.prevLightbox();
  }
}
